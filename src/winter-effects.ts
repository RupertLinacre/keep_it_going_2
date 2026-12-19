import * as T from 'three'
import {globe,lake} from './tour.ts'

// Reflect the visible village in the ice. Fold the coordinates into one
// twelfth of a snowflake so that each new branch grows in all six arms.
export const enchantedIce=/* glsl */`
uniform bool iceMirror;
float branch(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));
}
vec3 frozenLake(vec3 ground,vec2 a,vec2 uv,vec3 eye){
  vec2 p=a-vec2(${lake.x.toFixed(2)},${lake.z.toFixed(2)});
  float r=length(p);
  if(r>${lake.radius}+.25)return ground;
  float edge=${lake.radius}-r;
  float grain=hash(floor(a*22.));
  vec3 col=ground*vec3(.23,.48,.69)+vec3(.008,.059,.102)*ambient;
  if(iceMirror){
    vec2 q=vec2(1.-uv.x,uv.y)+.0013*vec2(grain-.5,sin(29.*a.y+8.*a.x));
    vec3 image=texture2D(mirror,q).rgb*.56;
    vec2 delta=vec2(.0008,.0026);
    image+=.22*(texture2D(mirror,q+delta).rgb+texture2D(mirror,q-delta).rgb);
    col+=image*vec3(.28,.37,.46)*(.66+.92*(1.-eye.y));
  }
  float theta=abs(mod(atan(p.y,p.x)+.845,1.04719755)-.52359878);
  vec2 q=r*vec2(cos(theta),sin(theta));
  float line=branch(q,vec2(0.),vec2(11.25,0.));
  line=min(line,branch(q,vec2(3.5,0.),vec2(2.64,1.55)));
  line=min(line,branch(q,vec2(4.85,0.),vec2(7.36,3.68)));
  line=min(line,branch(q,vec2(6.53,2.45),vec2(8.08,2.53)));
  line=min(line,branch(q,vec2(7.6,0.),vec2(9.13,2.15)));
  line=min(line,branch(q,vec2(9.34,0.),vec2(10.48,1.13)));
  line=min(line,branch(q,vec2(2.07,0.),vec2(1.53,.92)));
  float gem=min(length(q-vec2(11.37,0.)),length(q-vec2(7.48,3.86)));
  line=min(line,max(gem-.13,0.));
  float t=winterCue.x;
  float wake=t+.53*p.x+.85*p.y;
  float wave=exp(-abs(wake)*.7);
  float age=t+1.35-r*.89;
  float live=smoothstep(-1.6,.35,age);
  float pulse=1.-smoothstep(0.,3.,abs(age));
  float shine=pow(max(0.,cos(2.1*r-3.14*t+grain*.44)),8.);
  float width=max(.055,fwidth(r)*.53);
  float cut=1.-smoothstep(.028,.045+width,line);
  vec3 frost=mix(vec3(.045,.55,1.),vec3(.52,.94,1.),pulse);
  col+=frost*(.05+.7*live+1.52*pulse)*(cut+.31*exp(-line*3.));
  col+=vec3(.19,.45,.74)*(.53*wave+.34*pulse+.28*live*shine*exp(-line));
  col+=vec3(.63,.84,1.)*live*step(.975,grain)*shine;
  col+=vec3(.1,.33,.55)*exp(-max(0.,edge)*1.4)*(.43+live);
  return mix(ground,col,smoothstep(-.15,.28,edge+.055*grain));
}
`

// A second, contained snowfall. Height follows the shake of the globe,
// and the allowed orbit narrows towards the top of the spherical shell.
export function globeEffects(u:Record<string,T.IUniform>,background:T.Texture){
  const uniforms={...u,backdrop:{value:background}}
  const snowGeometry=new T.BufferGeometry()
  const seeds=[]
  for(let i=1;i<=780;i++)seeds.push(i*.618034%1,i*.7548777%1,i*.41421356%1)
  snowGeometry.boundingSphere=new T.Sphere(new T.Vector3(),globe.radius)
  snowGeometry.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const flakes=new T.Points(snowGeometry,new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
    uniform vec2 winterCue,size;
    varying vec3 light;
    void main(){
      float d=winterCue.y;
      float shake=smoothstep(-11.,1.,d)*(1.-smoothstep(9.,41.,d));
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
      if(length(local.yz-vec2(${globe.railY+globe.portalHeight-globe.y},${globe.railZ}))<${globe.portalRadius})discard;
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
