import * as T from 'three'
import {glintFragment} from './glints.ts'

// Linear RGB. Come back through violet so the fade from pink to green
// never passes through white. The light travels with the sleigh, even on
// a replay or a reindeer flight, and holds its colour when the ride stops.
const ribbon=[
  [.012,1.05,.44],[.008,.83,1.29],[.095,.25,1.92],
  [.69,.073,1.55],[1.52,.024,.76],[1.6,.06,.38],
  [.76,.115,1.67],[.042,.51,1.64],[.01,1.03,.94]
].map(rgb=>new T.Vector3(...rgb))
export const auroraPeriod=171
export function auroraColour(target:T.Vector3,metres:number){
  const t=(metres%auroraPeriod)*ribbon.length/auroraPeriod
  const i=Math.floor(t)
  return target.lerpVectors(ribbon[i],ribbon[(i+1)%ribbon.length],T.MathUtils.smoothstep(t-i,0,1))
}

// One depth-tested point batch. Sample the already shaded ground once
// per flashing crystal so pools of warm light naturally suppress the ice.
export function snowCrystals(uniforms:Record<string,T.IUniform>,floor:T.Texture){
  const geometry=new T.BufferGeometry()
  const positions=new Float32Array(2200*3)
  let seed=7821
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<positions.length;i+=3){
    positions[i]=random()*96
    positions[i+1]=random()
    positions[i+2]=random()*84
  }
  geometry.setAttribute('position',new T.BufferAttribute(positions,3))
  const material=new T.ShaderMaterial({
    uniforms:{...uniforms,snowLight:{value:floor}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      uniform sampler2D snowLight;
      uniform vec2 surfaceOrigin,size;
      uniform float cycle;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        float seed=position.y;
        float age=fract(cycle*(3.+floor(seed*5.))+position.x);
        float pulse=1.-smoothstep(0.,.105,abs(age-.5));
        vec2 q=mod(position.xz-surfaceOrigin+vec2(48.,54.),vec2(96.,84.))-vec2(48.,54.);
        pulse*=1.-smoothstep(32.,46.,length(q));
        gl_Position=vec4(2.,2.,2.,1.);
        if(pulse<.01)return;
        vec4 clip=projectionMatrix*viewMatrix*vec4(q.x,.055+seed*seed*.29,q.y,1.);
        if(any(greaterThan(abs(clip.xy),vec2(clip.w))))return;
        vec3 light=texture2D(snowLight,.5+.5*clip.xy/clip.w).rgb;
        float dark=1.-smoothstep(.056,.25,dot(light,vec3(.36,.55,.09)));
        if(dark<.01)return;
        gl_Position=clip;
        float scale=size.y*projectionMatrix[1][1]/clip.w;
        gl_PointSize=clamp(scale*(.22+.48*seed)*(.53+.47*pulse),5.,34.);
        tint=vec3(.39,1.48,2.65)*pulse*dark;
        float a=seed*3.+age*1.4;
        glint=vec4(2.3*pulse,114.,cos(a),sin(a));
      }`,
    fragmentShader:glintFragment
  })
  const points=new T.Points(geometry,material)
  points.frustumCulled=false
  return points
}
