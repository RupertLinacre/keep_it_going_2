import * as T from 'three'
import {type Kit,origin,gold,cream,type V} from './kit.ts'
import {tau,winter} from './motion.ts'
import {glintFragment} from './glints.ts'
import {poseCoach,cars,type Rail} from './train.ts'

const wrap=(t:number)=>t-Math.floor(t)
export function christmasTrain(k:Kit){
  for(let i=0;i<cars.length;i++){
    k.joint=5+i
    k.local([0,.19,0],origin,()=>{
      k.base.scale(new T.Vector3(.75,1,1))
      sleigh(k,i)
    })
    for(const s of [-1,1])for(const x of [-.71,.71]){
      k.part('drum',0x302342,[x,.159,s*.66],[.157,.13,.157],[Math.PI/2,0,0])
      k.dot(gold,[x,.159,s*.747],.086)
    }
    if(i<cars.length-1)k.bar(gold,[-.83,.45,0],[-1.7,.45,0],.065)
    if(!i){
      k.bar(gold,[.87,.85,0],[1.22,1.21,0],.096)
      k.dot(cream,[1.27,1.15,0],.22,9)
    }
  }
  k.joint=0
}
function sleigh(k:Kit,i:number){
  const red=i%2?0x009369:0xf21534
  k.part('round',red,[0,.54,0],[2.5,.56,1.35])
  k.part('soft',0x871836,[-.14,.86,0],[1.78,.13,1.23])
  k.part('round',red,[-1.09,1.04,0],[.35,1.29,1.42],[0,0,.24])
  k.part('round',red,[1.06,.83,0],[.31,.91,1.42],[0,0,-.31])
  for(const s of [-1,1]){
    const rail=(x:number,y:number):V=>[x,y,.57*s]
    k.bar(gold,rail(-1.47,0),rail(1.17,0),.076,1.38)
    for(const x of [-.85,.79])k.bar(gold,rail(x,0),rail(x*.83,.4),.063,.42)
    const curl=(a:number)=>rail(1.17+.434*Math.sin(a),.434-.434*Math.cos(a))
    for(let j=0;j<11;j++)k.bar(gold,curl(j*.36),curl(j*.36+.36),.077,.38)
    k.dot(cream,curl(3.96),.085,4)
    k.dot(0xffbc45,rail(-1.47,0),.093,6)
    k.part('round',red,[0,.756,.65*s],[2.39,.6,.18])
    const rim:V[]=[[-1.25,1.61,s*.69],[-.89,1.24,s*.69],[-.52,1.05,s*.69],
      [.57,1.05,s*.69],[1.23,1.26,s*.69]]
    for(let i=1;i<rim.length;i++)k.bar(gold,rim[i-1],rim[i],.057,.74)
    k.part('star',gold,[0,.746,.764*s],[.24,.24,.26],origin,2.4)
    for(const x of [-.87,-.56,.56,.87])k.dot(cream,[x,.74,.747*s],.044,3)
  }
  k.bar(gold,[-1.25,1.61,-.67],[-1.25,1.61,.67],.091,.63)
  if(i===0){
    // A little polar bear at the front of the sleigh train.
    k.part('bead',0x08a77d,[-.21,1.27,0],[.59,.63,.54])
    k.dot(cream,[-.22,2.02,0],.68)
    k.part('drum',red,[-.21,1.57,0],[.59,.18,.59],origin,.23)
    for(const side of [-1,1]){
      k.dot(cream,[-.38,2.49,.51*side],.213)
      k.dot(0x201436,[.23,2.087,.442*side],.085)
      k.dot(cream,[.334,1.34,.51*side],.195)
    }
    k.part('bead',0xffdb97,[.397,1.93,0],[.27,.23,.31])
    k.dot(0x231632,[.641,1.99,0],.117)
    k.part('cone',red,[-.42,2.89,0],[.51,.89,.51],[0,0,.41],.19)
    k.dot(cream,[-.61,3.33,0],.16,2)
  }else for(const [x,y,z,w,c] of [[-.55,1.29,-.18,.85,0x0ac89b],[.35,1.2,.17,.69,0xff8b21],
    [-.45,1.92,-.16,.51,0xd22d74],[.48,1.71,.15,.37,0x2795ff]]){
    k.local([x,y,z],[0,.22*x,0],()=>{
      k.part('soft',[c,0xf23b69,0xff8c17,0x12bbeb,0x8f49ef][(i+Math.round(y*10))%5],origin,[w,w,w],origin,.35)
      k.part('box',cream,origin,[w*1.02,w*1.02,.095],origin,.39)
      k.part('box',gold,origin,[.095,w*1.03,w*1.03],origin,.51)
      for(const a of [-1,1])k.part('bead',gold,[a*.1,w*.5+.05,0],[.12,.054,.05],[0,0,a*.46],.7)
    })
  }
  k.spill([0,-.31,0],0xffad32,1.92)
  k.spill([.04,.64,.95],0xff5c26,.58)
  k.spill([.04,.64,-.95],0xff5c26,.58)
}

// Sample only the rear sleigh at each point along the glitter trail.
const steps=1600,span=1/11
const rearPose=new T.Matrix4()
function runnerTips(pair:T.Vector3[],d:number,rail:Rail){
  poseCoach(rearPose,cars.length-1,d,rail)
  pair[0].set(-1.47*.75,.19,-.57).applyMatrix4(rearPose)
  pair[1].set(-1.47*.75,.19,.57).applyMatrix4(rearPose)
  return pair
}
const runnerPair=()=>[new T.Vector3(),new T.Vector3()]
// Only the original closed loop needs a full-lap cache.
let runners:T.Vector3[][]|undefined
function loopRunners(){
  return runners??=Array.from({length:steps},(_,i)=>
    runnerTips(runnerPair(),winter.position(winter.duration*i/steps),winter))
}
const lights=56,count=650
const palette=[0xffbe35,0xffed90,0xff7621,0xff3680,0xc449ff,0x33dfff,0xffdc4c].map(c=>new T.Color(c))
export function glitter(k:Kit,uniforms:Record<string,T.IUniform>){
  k.zone=7
  const start=k.sources.flux.length/3
  for(let i=0;i<count;i++)k.spill(origin,0,0,i<lights?'glitter':'dust')
  k.zone=0
  const geo=new T.BufferGeometry()
  function buffer(name:string,n:number){
    const attr=new T.BufferAttribute(new Float32Array(count*n),n).setUsage(T.DynamicDrawUsage)
    geo.setAttribute(name,attr)
    return attr
  }
  const point=buffer('position',3),flux=buffer('flux',3),rays=buffer('rays',3)
  const mat=new T.ShaderMaterial({
    uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:/* glsl */`
      attribute vec3 flux,rays;
      uniform vec2 size;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        float scale=size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
        gl_PointSize=max(2.,rays.x*scale);
        glint=vec4(rays.y,rays.y>.01?92.:14.,cos(rays.z),sin(rays.z));
        tint=flux;
      }
    `,fragmentShader:glintFragment
  })
  const mesh=new T.Points(geo,mat)
  mesh.frustumCulled=false
  let seed=23
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const flakes=Array.from({length:count},(_,i)=>({
    phase:i<lights?(i+.3)/lights:random(),spin:random()*tau,
    cloud:random()**2,side:random()<.5?0:1,rate:1+Math.floor(5*random()),
    size:random(),hue:random()
  }))
  const p=new T.Vector3(),rgb=new T.Color()
  // A short ribbon sampled along the current generated rail, including the
  // preceding section. Reconstruct it from distance so replay is deterministic.
  const ribbon=Array.from({length:81},runnerPair)
  function update(cycle:number,field:T.InstancedBufferGeometry,enabled:boolean,rail?:Rail & {d:number}){
    const centers=field.getAttribute('point') as T.InstancedBufferAttribute
    const energy=field.getAttribute('flux') as T.InstancedBufferAttribute
    if(!enabled){
      energy.array.fill(0,start*3,(start+count)*3)
      energy.needsUpdate=true
      return
    }
    if(rail)for(let j=0;j<ribbon.length;j++)runnerTips(ribbon[j],rail.d-j*.22,rail)
    const path=rail?ribbon:loopRunners()
    for(let i=0;i<count;i++){
      const f=flakes[i],age=wrap(cycle/span+f.phase)
      const at=rail?age*80:wrap(cycle-age*span)*steps,j=Math.floor(at)
      p.lerpVectors(path[j][f.side],path[(j+1)%path.length][f.side],at-j)
      const swirl=age*11+tau*cycle*3+f.side*Math.PI
      const spread=Math.sqrt(age)*(.18+f.cloud*1.34),curl=.55*Math.sin(Math.PI*age)
      p.x+=spread*Math.cos(f.spin)
      p.z+=spread*Math.sin(f.spin)+curl*Math.cos(swirl)
      p.y+=spread*Math.sin(f.spin*3)+curl*Math.sin(swirl)+age*(1.72-2.16*age)
      p.y=Math.max(.05,p.y)
      const pulse=(.5+.5*Math.cos(f.spin+age*tau*f.rate))**6
      const envelope=Math.min(1,age*17)*(1-age*age)**2
      const hue=Math.min(5.99,age*5.6+f.hue*1.19)
      rgb.copy(palette[Math.floor(hue)]).lerp(palette[Math.floor(hue)+1],hue%1)
      const star=i<lights
      const brightness=envelope*(star?1.74+5*pulse:.64+4.2*pulse)
      point.setXYZ(i,p.x,p.y,p.z)
      flux.setXYZ(i,rgb.r*brightness,rgb.g*brightness,rgb.b*brightness)
      rays.setXYZ(i,star?.31+f.size*.23+pulse*.86:.105+.205*f.size,star?.3+pulse*2.7:0,f.spin+age*1.2)
      const gain=brightness*(star?.27:.011)
      centers.setXYZ(start+i,p.x,p.y,p.z)
      energy.setXYZ(start+i,rgb.r*gain,rgb.g*gain,rgb.b*gain)
    }
    for(const attr of [centers,energy]){
      // The isolated view skips the field draw. Only the latest pose matters.
      attr.clearUpdateRanges()
      attr.addUpdateRange(start*3,count*3)
      attr.needsUpdate=true
    }
    for(const attr of [point,flux,rays])attr.needsUpdate=true
  }
  return {mesh,update}
}
