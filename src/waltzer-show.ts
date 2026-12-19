import * as T from 'three'
import {tau} from './motion.ts'
import {sampleField} from './irradiance.ts'

// Metres travelled drive the tubs, the lamps and the smoke. A show can be
// sampled at any instant, including after a pause or an entire world change.
export const nozzle={x:5.85,y:2.36,z:6.4}
const {smoothstep}=T.MathUtils
type Spots={
  spotPos:{value:T.Vector3[]},spotDir:{value:T.Vector3[]},spotColor:{value:T.Vector3[]}
}
export function sweepWaltzer(u:Spots,platform:T.Matrix4,phase:number){
  if(phase<=0||phase>=1.18)return 0
  // The Waltzer starts before the district boundary. Fade the previous
  // two lamps out before handing their light slots to the smoke machines.
  const handover=.045
  if(phase<=handover){
    const fade=1-smoothstep(phase,0,handover)
    u.spotColor.value[1].multiplyScalar(fade)
    u.spotColor.value[2].multiplyScalar(fade)
    return 0
  }
  const gain=smoothstep(phase,handover,.14)*(1-smoothstep(phase,.96,1.18))
  const beat=phase*tau
  for(let i=1;i<=2;i++){
    const side=i===1?-1:1
    const pan=Math.sin(beat*2+side*.48)
    const lift=Math.cos(beat*3+side*.85)
    u.spotPos.value[i].set(side*nozzle.x,nozzle.y,nozzle.z).applyMatrix4(platform)
    u.spotDir.value[i].set(-side*(6.7+4.2*pan),3.05+1.7*lift,-7.4).normalize()
    const colour=u.spotColor.value[i]
    if(i===1)colour.set(1,.016,.32+.19*lift)
    else colour.set(.054+.048*lift,.32+.14*pan,1)
    colour.multiplyScalar(gain*(1.04+.27*Math.cos(beat*4+side)))
  }
  return gain
}

// Bake a seamless turbulence tile once. Each expanding puff samples it
// at a different angle and speed instead of evaluating noise per fragment.
function turbulence(){
  const size=128,data=new Uint8Array(size*size),field=new Float32Array(size*size)
  let seed=319
  for(let n=4;n<=64;n*=2){
    const grid=Float32Array.from({length:n*n},()=>((seed=seed*16807%2147483647)/2147483647-.5))
    const amplitude=1.25*Math.pow(4/n,.77)
    for(let i=0;i<data.length;i++){
      const x=(i%size)*n/size,y=Math.floor(i/size)*n/size
      const a=Math.floor(x),b=Math.floor(y),c=(a+1)%n,d=(b+1)%n
      const f=smoothstep(x-a,0,1),g=smoothstep(y-b,0,1)
      field[i]+=amplitude*T.MathUtils.lerp(
        T.MathUtils.lerp(grid[b*n+a],grid[b*n+c],f),
        T.MathUtils.lerp(grid[d*n+a],grid[d*n+c],f),g)
    }
  }
  for(let i=0;i<data.length;i++)data[i]=T.MathUtils.clamp(128+field[i]*170,0,255)
  const tex=new T.DataTexture(data,size,size,T.RedFormat)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipMapLinearFilter
  tex.generateMipmaps=true
  tex.needsUpdate=true
  return tex
}

const minOpacity=.002
export function waltzerMist(u:Record<string,T.IUniform>,surfaces:T.Texture,compact=false){
  // Circumscribe the visible disc. A square spends its corners shading
  // transparent pixels on every overlapping puff.
  const disc=new T.CircleGeometry(1/Math.cos(Math.PI/8),8)
  const geo=new T.InstancedBufferGeometry()
  geo.setAttribute('position',disc.attributes.position)
  geo.setIndex(disc.index)
  const count={value:0},cue={value:new T.Vector2()}
  const mat=new T.ShaderMaterial({
    uniforms:{...u,surfaces:{value:surfaces},billows:{value:turbulence()},count,cue},
    transparent:true,depthWrite:false,
    vertexShader:sampleField+/* glsl */`
      uniform vec2 cue;
      uniform float count;
      uniform vec3 spotPos[3],spotColor[3];
      uniform int quality;
      uniform mat4 viewToWorld;
      varying vec2 disc,noiseUV;
      varying vec3 world,tint;
      varying float radius,density;
      void main(){
        // Draw the oldest wisps first. A pulse travels up the column,
        // then rolls outwards into the cooler air under the canopy.
        float side=gl_InstanceID%2==0?-1.:1.;
        float index=float(gl_InstanceID/2);
        bool low=index>=count;
        float steps=low?count*.5:count;
        if(low)index-=count;
        float t=cue.x;
        float age=1.-(index+1.-fract(t*steps))/steps;
        float birth=t-age;
        float seed=floor(birth*steps+.5)*2.4+side*13.;
        float pulse=.5+.5*cos(6.2831853*(birth*1.45-.19)+side*.36);
        float burst=pulse*pulse*pulse;
        float lift=1.-(1.-age)*(1.-age);
        int lamp=gl_InstanceID%2+1;
        vec3 p=spotPos[lamp];
        float turn=seed+age*4.;
        if(low){
          // A short second burst hugs the ground and rolls across the rail.
          p+=vec3(-side*2.8*age,-1.25*lift,8.8*lift);
        }else{
          p+=vec3(-side*(2.15*lift-1.65*age*age),4.85*lift,-4.95*age);
        }
        p+=vec3(sin(turn)*.8,cos(seed)*.76,sin(seed*4.1))*age;
        radius=.65+age*(3.15+.6*sin(seed*1.8));
        density=cue.y*(.18+1.05*burst)*smoothstep(0.,.16,birth)
                *smoothstep(0.,.075,age)*(1.-smoothstep(.37,1.,age))*12./count;
        // A hot white core gives way to saturated uplight as the jet expands.
        tint=mix(vec3(1.55,1.35,1.7),spotColor[lamp]*.61+vec3(.22,.024,.46),
                 smoothstep(.01,.35,age));
        if(low){
          density*=.66*(1.-smoothstep(.83,1.76,t));
          tint=mix(spotColor[lamp],vec3(.28,.16,.5),age);
        }
        // The cloud mask never exceeds one. At radius r its envelope
        // is (1-r²)²(1+2r²) <= 3(1-r²)². Bound the footprint before
        // rasterisation with the same minimum opacity as the fragment.
        if(density<${minOpacity}){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        float theta=seed+side*age*1.85;
        disc=position.xy*sqrt(1.-sqrt(${minOpacity}/(3.*density)));
        noiseUV=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*disc*.41
                +vec2(seed*.45,.22*age);
        world=p+mat3(viewToWorld)*vec3(disc*radius,0.);
        // Catch moving pools of indirect light from the ride's light grid.
        if(quality==2){
          vec3 v=viewToWorld[2].xyz;
          tint+=min(field(p,v,v,vec3(.5)),vec3(.26));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader:/* glsl */`
      uniform sampler2D billows;
      uniform highp sampler2D surfaces;
      uniform int quality;
      uniform vec3 spotPos[3],spotDir[3],spotColor[3];
      varying vec2 disc,noiseUV;
      varying vec3 world,tint;
      varying float radius,density;
      void main(){
        float r2=dot(disc,disc);
        float cloud=texture2D(billows,noiseUV).r;
        if(quality>0)cloud+=.42*(texture2D(billows,noiseUV*2.36+disc*.18).r-.5);
        float alpha=density*(1.-smoothstep(.0,1.,r2))*smoothstep(.035,.77,cloud-.24*r2);
        if(alpha<${minOpacity})discard;
        vec3 colour=tint;
        if(quality>0){
          // The opaque pass already recorded depth. Soften intersections
          // without copying the framebuffer or reading the active depth target.
          float z=texelFetch(surfaces,ivec2(gl_FragCoord.xy),0).${compact?'r':'g'};
          if(z>0.)alpha*=smoothstep(0.,radius*.76,2300./(230.-220.*z)-1./gl_FragCoord.w);
          for(int i=0;i<=2;i++){
            vec3 path=world-spotPos[i];
            float along=max(0.,dot(path,spotDir[i]));
            vec3 delta=path-spotDir[i]*along;
            float width=.46+.21*along;
            float gain=2.85*exp(-dot(delta,delta)/(width*width));
            if(i==0)gain*=1.-smoothstep(3.,9.,along);
            colour+=spotColor[i]*gain;
          }
        }
        gl_FragColor=vec4(colour,min(.72,alpha));
      }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  function update(phase:number,gain:number,quality:number){
    cue.value.set(phase*2.6,gain)
    count.value=quality===0?8:quality===1?14:22
    geo.instanceCount=count.value*(cue.value.x<1.76?3:2)
  }
  return {mesh,update}
}
