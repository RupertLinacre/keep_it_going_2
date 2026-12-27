import * as T from 'three'
import {leadOffset} from './train.ts'
import {globe,cave} from './tour.ts'

// Reflect the vault in a long ribbon of ice under the track. Fine veins
// light up as the sleigh approaches and fade back to a softer blue.
export const enchantedIce=/* glsl */`
uniform bool iceMirror;
vec3 caveFloor(vec3 ground,vec2 a,vec2 uv,vec3 eye){
  vec2 p=a-vec2(${cave.x.toFixed(2)},${cave.z.toFixed(2)});
  if(dot(p,p)>256.)return ground;
  vec2 q=mat2(${Math.cos(cave.yaw)},${Math.sin(cave.yaw)},${-Math.sin(cave.yaw)},${Math.cos(cave.yaw)})*p;
  float edge=length(max(abs(q)-vec2(9.,1.4),0.))-4.;
  float grain=hash(floor(a*26.));
  vec3 col=ground*vec3(.21,.56,.88)+vec3(.004,.022,.084)*ambient;
  if(iceMirror){
    vec2 t=vec2(1.-uv.x,uv.y)+.0009*vec2(grain-.5,sin(29.*a.y+8.*a.x));
    vec3 image=texture2D(mirror,t).rgb*.56;
    vec2 delta=vec2(.0008,.0026);
    image+=.22*(texture2D(mirror,t+delta).rgb+texture2D(mirror,t-delta).rgb);
    col+=image*vec3(.27,.42,.54)*(.66+.92*(1.-eye.y));
  }
  float wake=winterCue.x+q.x;
  float wave=exp(-abs(wake)*.36);
  float lit=smoothstep(-3.,1.,wake);
  float seam=abs(sin(q.x*1.72+abs(q.y*.8+sin(q.x*2.1))+.16*sin(q.y*6.)));
  col+=vec3(.014,.27,.78)*(wave+.12*lit+.34*wave*exp(-seam*9.));
  col+=vec3(.44,.84,1.)*(wave+.34*lit)*step(.982,grain);
  return mix(col,ground,smoothstep(-.64,.25,edge+.15*grain));
}
`

// A moving front of floating ice dust, punctuated with larger six-ray
// glints. The local coordinate of each point sets its own ignition time.
export function caveGlitter(uniforms:Record<string,T.IUniform>){
  const geometry=new T.BufferGeometry()
  const points=[]
  for(let i=1;i<=1150;i++)points.push(i*.61803399%1,i*.75487767%1,i*.41421356%1)
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.boundingSphere=new T.Sphere(new T.Vector3(),17)
  const mesh=new T.Points(geometry,new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      uniform vec2 size,winterCue;
      varying float flash;
      varying vec3 tint;
      void main(){
        float t=winterCue.x;
        float x=26.*position.x-13.;
        float age=t+x;
        float ignite=smoothstep(-3.,.7,age);
        float burst=1.-smoothstep(.4,10.,abs(age-2.));
        float v=fract(position.y+.044*age);
        float y=.18+v*(6.55-2.2*pow(abs(x)/13.,3.));
        vec3 p=vec3(x+.23*sin(age*1.1+position.z*60.),y,6.9*position.z-2.);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        float peak=pow(.5+.5*sin(position.z*373.+t*(1.5+position.x)),9.);
        flash=peak*step(.78,fract(position.x*54.67));
        tint=mix(vec3(.08,.49,1.),vec3(.82,1.,1.),position.z);
        tint*=ignite*(.23+burst)*(.4+peak*3.2+flash*4.)*sin(v*3.14159);
        gl_PointSize=clamp(size.y*(.21+.24*position.x+flash*1.94)/-eye.z,1.,62.);
      }`,
    fragmentShader:/* glsl */`
      varying float flash;
      varying vec3 tint;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=length(p);
        float ray=min(abs(p.x),abs(abs(p.x)*.5-abs(p.y)*.866));
        float star=exp(-35.*ray)*max(0.,1.-r);
        gl_FragColor=vec4(tint*(exp(-13.*r*r)+flash*star),1.);
      }`
  }))
  mesh.rotation.y=cave.yaw
  return mesh
}

// A second, contained snowfall. Height follows the shake of the globe,
// and the allowed orbit narrows towards the top of the spherical shell.
export function globeEffects(u:Record<string,T.IUniform>,background:T.Texture){
  const uniforms={...u,backdrop:{value:background}}
  const snowGeometry=new T.BufferGeometry()
  const seeds=[]
  for(let i=1;i<=780;i++)seeds.push(i*.618034%1,i*.7548777%1,i*.41421356%1)
  // A short spray of powder under Santa's runners and hooves. Keep it
  // in the same point batch as the swirling snow, tagged by a negative Z.
  for(let i=1;i<=88;i++)seeds.push(i*.618034%1,i*.7548777%1,-(i*.41421356%1))
  snowGeometry.boundingSphere=new T.Sphere(new T.Vector3(),globe.radius)
  snowGeometry.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const flakes=new T.Points(snowGeometry,new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
    uniform vec2 winterCue,size;
    uniform float globeExit;
    varying vec3 light;
    void main(){
      if(position.z<0.){
        float age=(globeExit-${leadOffset}+1.1-2.*position.x)/7.;
        if(age<=0.||age>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        float drift=age*(position.y-.5);
        float h=4.*age*(1.-age)*(.18-position.z*.82);
        vec3 puff=vec3(-3.55+6.25*position.x+drift,${globe.deck-globe.y}+.04+h,2.93+1.7*drift);
        vec4 eye=modelViewMatrix*vec4(puff,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=max(1.,size.y*(.59-.53*position.z)/-eye.z);
        light=vec3(.63,.89,1.)*(1.-age)*3.5;
        return;
      }
      float d=winterCue.y;
      float shake=smoothstep(-11.,1.,d)*(1.-smoothstep(-13.,17.,globeExit));
      float rise=fract(position.x+.026*d);
      float star=step(.944,position.y);
      float y=-6.7+(15.9*rise)*(.18+.82*shake);
      float r=sqrt(92.-y*y)*sqrt(position.z);
      float a=position.y*6.283185+d*(.117+.106*position.z)+.32*sin(y);
      vec3 p=vec3(r*cos(a),y,r*sin(a));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float glint=pow(.5+.5*sin(114.*position.y+d*2.08),9.);
      float fade=smoothstep(0.,.1,rise)*smoothstep(0.,.1,1.-rise);
      light=mix(vec3(.4,.77,1.),vec3(1.,.57,.13),step(.82,position.z))
        *fade*(.13+shake)*(.58+glint*2.65+star*.38);
      gl_PointSize=max(1.,size.y*(.14+.32*position.y+.25*glint+.67*star)/-eye.z);
    }`,
    fragmentShader:/* glsl */`
    varying vec3 light;
    void main(){
      vec2 p=abs(2.*gl_PointCoord-1.);
      float r=length(p);
      float rays=exp(-13.*min(p.x,p.y));
      gl_FragColor=vec4(light*(exp(-10.*r*r)+rays*max(0.,1.-r)),1.);
    }`
  }))
  const shell=new T.Mesh(new T.SphereGeometry(globe.radius,96,64),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:/* glsl */`
    varying vec3 local,n,ray;
    void main(){
      local=position;
      n=normalMatrix*normal;
      ray=(modelViewMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*vec4(ray,1.);
    }`,
    fragmentShader:/* glsl */`
    uniform vec2 size,winterCue;
    uniform sampler2D backdrop;
    uniform int quality;
    varying vec3 local,n,ray;
    void main(){
      if(local.y<${globe.deck-globe.y})discard;
      vec3 normal=normalize(n),v=normalize(-ray);
      float face=clamp(dot(normal,v),0.,1.);
      float edge=pow(1.-face,2.5);
      vec2 uv=gl_FragCoord.xy/size;
      vec2 off=normal.xy*vec2(size.y/size.x,1.)*(.006+.028*edge);
      vec3 glass=vec3(0.),env=vec3(0.);
      if(quality>0){
        glass=texture2D(backdrop,uv-off).rgb;
        env=texture2D(backdrop,uv-normal.xy*.28).rgb;
      }
      // Curved softbox highlights across the shoulders of the glass.
      vec2 h=normal.xy;
      float arc=length(h+vec2(.037,-.018));
      float left=smoothstep(.17,.64,h.y-h.x*.33)*smoothstep(.15,.67,-h.x);
      float right=smoothstep(.29,.77,h.x)*(1.-smoothstep(.08,.55,abs(h.y-.16)));
      float band=exp(-52.*abs(arc-.83))+.36*exp(-94.*abs(arc-.76));
      float gloss=band*(2.4*left+.72*right);
      float sparkle=pow(max(0.,dot(normal,normalize(vec3(-.62,.52,.55)))),190.);
      float wake=smoothstep(-12.,-2.,winterCue.y);
      vec3 blue=vec3(.32,.68,1.);
      vec3 col=glass*vec3(.94,1.,1.04)+env*(.029+.15*edge);
      col+=blue*(.027+edge*(.71+.36*wake)+.08*left);
      col+=vec3(.84,.94,1.)*(gloss+sparkle*.71);
      gl_FragColor=vec4(col,min(1.,(quality>0?.22:.045)+edge*2.+gloss+sparkle));
    }`
  }))
  return {shell,flakes}
}
