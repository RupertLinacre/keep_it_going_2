import * as T from 'three'
import {sampleField} from './irradiance.ts'
import {centre,districts,stops} from './tour.ts'
import type {Kit} from './kit.ts'
import {nozzle} from './waltzer-show.ts'

const {smoothstep}=T.MathUtils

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
// Each row describes a mirrored pair of outlets in platform coordinates.
// The first pair fires upwards, the second spills along the floor and the
// third catches the backlight behind the ride. Keep the centre lane clear.
type Pair=[x:number,y:number,z:number,dx:number,dy:number,dz:number,spread:number,strength:number]
type Rig={colours:[number,number],jets:[Pair,Pair,Pair]}
type Ride=ReturnType<typeof stops>[number]
const rigs:Record<Ride['name'],Rig>={
  sizzler:{colours:[0xff3885,0x29ddff],jets:[
    [9,.6,-1,1.6,5.9,-2,3.8,1.25],[7,.65,6,-6,.9,1.6,3.6,.94],[3,.5,-8,3.2,4,-1,3.8,1],
  ]},
  helter:{colours:[0xff8845,0xff428a],jets:[
    [4.6,.6,0,1.1,6.5,-2,3.3,1],[4,.6,3,-3,.65,2.6,3,.78],[2.8,9.4,-1,1.8,3.1,-2,2.9,.75],
  ]},
  surf:{colours:[0x18ecff,0xff279d],jets:[
    [9,.9,2,1.7,10,-1,4.1,1.4],[7,1,3,-6,.8,2.3,3.7,1],[6,8,-2,3.4,4.8,-1,3.2,1],
  ]},
  wheel:{colours:[0x965cff,0x24deff],jets:[
    [7,.55,.5,1.6,12,-1,4.2,1.45],[5,.7,3.6,-4,.9,2,4.1,1],[4,.7,-3,-1.5,8,-1,4.4,1.2],
  ]},
  pendulum:{colours:[0xff3d67,0x568aff],jets:[
    [5.5,1,4.2,3.7,8.4,-1,4.1,1.45],[8,.65,3,-6,1,2,3.7,.95],[5.5,1,-4.2,-2,7.5,1,4,1.15],
  ]},
  waltzer:{colours:[0xff248c,0x25bfff],jets:[
    [nozzle.x,nozzle.y,nozzle.z,-1.3,6,-4,4.6,1.65],[nozzle.x,nozzle.y,nozzle.z,-3,-1.2,7,4.2,1.1],[8,1,2,1.7,7,-2,4,1.35],
  ]},
  swing:{colours:[0x33ffdc,0xff4db7],jets:[
    [6.9,.5,-2,1.1,8.3,-2,3.8,1.3],[6,.65,4,-4.4,.7,2,3.4,.95],[3,.5,-6,-2,5,-1,4,1.1],
  ]},
}

// The Waltzer already has physical spotlights. Give the other six pairs
// of main jets matching uplights that spill onto the pad and passing cars.
export function smokeLights(k:Kit,ride:Ride){
  if(ride.name==='waltzer')return
  const {colours,jets}=rigs[ride.name]
  const [x,y,z]=jets[0]
  const previous=k.zone
  k.zone=ride.zone
  for(const side of [-1,1]){
    k.spill([ride.x+side*x,y+.55,ride.z+z],colours[side<0?0:1],1.75)
  }
  k.zone=previous
}

// Put the outlets in the same fixed world frame as the ride pads. Their
// seed and local clock never depend on the order of visible attractions.
const outlets=districts(false).flatMap((district,i)=>{
  const origin=centre(false,i)
  return stops(district).flatMap(({x,z,zone,name})=>{
    const {colours,jets}=rigs[name]
    return jets.flatMap(([px,py,pz,dx,dy,dz,spread,strength],bank)=>[-1,1].map(side=>{
      const start=new T.Vector3(origin.x+x+side*px,py,origin.z+z+pz)
      const drift=new T.Vector3(side*dx,dy,dz)
      const middle=start.clone().addScaledVector(drift,.5)
      const reach=drift.length()*.5+spread+6
      const colour=new T.Color(colours[(bank===2?-side:side)<0?0:1])
      return {start,drift,middle,reach,colour,zone,bank,spread,strength,seed:zone*13+bank*3+side*.23}
    }))
  })
})

export function rideSmoke(u:Record<string,T.IUniform>,surfaces:T.Texture,compact=false){
  const disc=new T.CircleGeometry(1/Math.cos(Math.PI/8),8)
  const geo=new T.InstancedBufferGeometry()
  geo.setAttribute('position',disc.attributes.position)
  geo.setIndex(disc.index)
  const count={value:0},clock={value:0}
  const array=()=>outlets.map(()=>new T.Vector4())
  const source=array(),flow=array(),dye=array()
  const mat=new T.ShaderMaterial({
    uniforms:{...u,surfaces:{value:surfaces},billows:{value:turbulence()},count,clock,
      source:{value:source},flow:{value:flow},dye:{value:dye}},
    transparent:true,depthWrite:false,
    vertexShader:sampleField+/* glsl */`
      uniform vec4 source[${outlets.length}],flow[${outlets.length}],dye[${outlets.length}];
      uniform float clock;
      uniform int count,quality;
      uniform mat4 viewToWorld;
      varying vec2 disc,noiseUV;
      varying vec3 world,tint;
      varying float radius,density;
      void main(){
        int jet=gl_InstanceID/count;
        vec4 outlet=source[jet],velocity=flow[jet],ink=dye[jet];
        bool low=velocity.w<0.;
        float steps=float(count);
        float t=clock*(low?.71:1.)+ink.w;
        float age=1.-(float(gl_InstanceID%count)+1.-fract(t*steps))/steps;
        float birth=t-age;
        float seed=floor(birth*steps+.5)*2.4+ink.w;
        float pulse=.5+.5*cos(6.2831853*(birth*1.21+ink.w*.71));
        float lift=age*(1.68-.68*age);
        float wind=sin(birth*3.2+ink.w);
        float turn=seed+age*4.;
        vec3 p=outlet.xyz+velocity.xyz*lift;
        // The jet slows as it rises, then breaks into eddies in the breeze.
        p+=vec3(sin(turn)+age*(2.1+1.2*wind),cos(seed)*.72,sin(seed*4.1)+wind*.82)*age;
        radius=(low?1.1:.54)+age*(abs(velocity.w)+.69*sin(seed*1.8)+.58*age);
        density=outlet.w*(low?.68+.46*pulse:.29+1.28*pulse*pulse*pulse)
               *smoothstep(0.,.09,age)*(1.-smoothstep(.39,1.,age))*11./steps;
        if(density<${minOpacity}){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        // Bound the disc by the maximum possible opacity of its outer edge.
        float theta=seed+age*1.85*sign(velocity.x);
        disc=position.xy*sqrt(1.-sqrt(${minOpacity}/(3.*density)));
        noiseUV=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*disc*.42
                +vec2(seed*.45,.26*age);
        vec2 size=vec2(radius)*(low?vec2(1.35,.64):vec2(.94,1.1));
        // Stretch the first wisps along the jet to close gaps between
        // emission times, especially on the tall wheel at lower quality.
        if(!low)size.y+=abs(velocity.y)*1.45/steps*(1.-smoothstep(.0,.28,age));
        world=p+mat3(viewToWorld)*vec3(disc*size,0.);
        // White at the outlet, saturated in the uplight, cool at the edges.
        tint=mix(vec3(1.38,1.28,1.54),ink.rgb*1.18+vec3(.085,.062,.15),
                 smoothstep(.0,.22,age));
        tint=mix(tint,vec3(.12,.11,.21),smoothstep(.21,.8,age))*(low?.52:1.);
        if(quality==2){
          vec3 v=viewToWorld[2].xyz;
          tint+=min(field(p,v,v,vec3(.5)),vec3(.35));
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
        // Darker folds and an illuminated lip give the denser plumes relief.
        vec3 colour=tint*(.58+.64*cloud);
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
  const bounds=new T.Sphere()
  const active:typeof outlets=[]
  const eye=new T.Vector3()
  function power(zone:number):number{
    return zone===3?u.power.value:zone===9?u.swingPower.value:u.shows.value[zone-10].y
  }
  function update(metres:number,quality:number,view:T.Frustum){
    const origin=u.surfaceOrigin.value as T.Vector2
    clock.value=metres/16
    count.value=[6,9,13][quality]
    active.length=0
    for(const jet of outlets){
      if(quality===0&&jet.bank===2)continue
      if(power(jet.zone)<=0)continue
      bounds.center.copy(jet.middle)
      bounds.center.x-=origin.x
      bounds.center.z-=origin.y
      bounds.radius=jet.reach
      if(view.intersectsSphere(bounds))active.push(jet)
    }
    // Back to front for alpha blending. A single draw covers every ride.
    eye.setFromMatrixPosition(u.viewToWorld.value)
    eye.x+=origin.x
    eye.z+=origin.y
    active.sort((a,b)=>eye.distanceToSquared(b.middle)-eye.distanceToSquared(a.middle))
    active.forEach(({start,drift,colour,zone,strength,spread,bank,seed},i)=>{
      source[i].set(start.x-origin.x,start.y,start.z-origin.y,strength*power(zone))
      flow[i].set(drift.x,drift.y,drift.z,bank===1?-spread:spread)
      dye[i].set(colour.r,colour.g,colour.b,seed)
    })
    geo.instanceCount=active.length*count.value
    return active.length>0
  }
  return {mesh,update}
}
