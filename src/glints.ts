import * as T from 'three'
import {jointCount,type Kit} from './kit.ts'
import {driveLight} from './irradiance.ts'

// Render into the linear HDR target so small glints also drive the bloom
// chain. The four rays are narrow near the core and fall off independently
// of the coloured halo. A soft pixel footprint keeps faint dust stable.
export const glintFragment=/* glsl */`
varying vec3 tint;
varying vec4 glint;
void main(){
  vec2 v=2.*gl_PointCoord-1.;
  float d=length(v);
  if(d>=1.)discard;
  vec2 q=abs(mat2(glint.z,glint.w,-glint.w,glint.z)*v);
  float ray=exp(-min(q.x,q.y)*(24.+52.*d))*pow(1.-d,2.);
  float halo=exp(-5.6*d)*(1.-d);
  float core=exp(-d*d*glint.y);
  vec3 color=tint*(.42*halo+glint.x*ray+core);
  color+=sqrt(tint)*glint.x*(.28*core+.095*ray);
  gl_FragColor=vec4(color,1.);
}`

export function glints(kit:Kit,uniforms:Record<string,T.IUniform>){
  const geo=new T.BufferGeometry()
  const {point,flux,properties,bulb}=kit.sources
  const locations=[],colors=[],lamps=[],beads=[]
  for(let i=0;i<bulb.length/2;i++){
    if(!bulb[2*i])continue
    locations.push(...point.slice(i*3,i*3+3))
    const rgb=flux.slice(i*3,i*3+3)
    const peak=Math.max(...rgb)
    colors.push(...rgb.map(c=>c/peak))
    lamps.push(...properties.slice(i*4,i*4+4))
    beads.push(bulb[2*i],bulb[2*i+1])
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(locations,3))
  geo.setAttribute('paint',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('info',new T.Float32BufferAttribute(lamps,4))
  geo.setAttribute('bulb',new T.Float32BufferAttribute(beads,2))
  const mat=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:driveLight+/* glsl */`
      attribute vec4 info;
      attribute vec3 paint;
      attribute vec2 bulb;
      uniform mat4 joints[${jointCount}];
      uniform vec2 size;
      varying vec4 glint;
      varying vec3 tint;
      void main(){
        mat4 joint=joints[int(info.x)];
        vec3 p=(joint*vec4(position,1.)).xyz;
        vec4 eye=viewMatrix*vec4(p,1.);
        float radius=bulb.x*length(joint[0].xyz);
        // Move the disc to the front of the glass, keeping depth testing
        // against cars, branches and buildings between the lens and bulb.
        eye.xyz*=1.-1.17*radius/length(eye.xyz);
        gl_Position=projectionMatrix*eye;
        float flash;
        vec3 rgb=bulbLight(paint,info,bulb,flash);
        float gain=intensity(p,info.yzw);
        float diameter=radius*projectionMatrix[1][1]*size.y/-eye.z;
        float flare=info.w==3.?.92:1.;
        gl_PointSize=max(3.,diameter*(3.1+flash*4.*flare));
        tint=rgb*gain*.145*flare;
        // A few cold glints catch the unlit glass. These never feed the
        // warm light volume, and fade as the gold chase reaches each tier.
        if(info.w==4.&&info.z<=firPhase){
          float cold=1.-smoothstep(0.,1.25,villageDistance-(firPhase-info.z));
          float peak=smoothstep(.5,1.,flash)*cold;
          tint+=vec3(.47,1.86,3.1)*peak;
          gl_PointSize+=peak*4.;
        }
        float a=bulb.y*.67-.32;
        glint=vec4(flash*flare*3.,145.,cos(a),sin(a));
      }`,
    fragmentShader:glintFragment,
  })
  const points=new T.Points(geo,mat)
  points.frustumCulled=false
  return points
}
