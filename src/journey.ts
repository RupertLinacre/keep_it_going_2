import {Vector3} from 'three'
import {tau} from './motion.ts'

// Each section has identical sockets. Distance along the rail is independent
// of its horizontal extent (and keeps increasing through an inversion).
export const width=56
export const slot=(i:number)=>23+(i%3+3)%3
export function randomFor(seed:string,id:number,stream:string){
  let h=2166136261
  for(const c of JSON.stringify([seed,id,stream]))h=Math.imul(h^c.charCodeAt(0),16777619)
  return ()=>{
    h=(h+0x6d2b79f5)|0
    let x=Math.imul(h^h>>>15,1|h)
    x^=x+Math.imul(x^x>>>7,61|x)
    return ((x^x>>>14)>>>0)/4294967296
  }
}
type Kind='hills'|'climb'|'loop'|'helix'|'double'
const ease=(u:number)=>u*u*(3-2*u)
export function section(seed:string,id:number){
  const rand=randomFor(seed,id,'rail')
  const kind:Kind=id<=0?'hills':id===1?'climb':id===2?'loop':id===3?'helix':
    id%2===0?(rand()<.5?'hills':'climb'):id>=7&&(id%12===9||rand()<.36)?'double':rand()<.5?'loop':'helix'
  const radius=4.35+rand()*.73+Math.min(1.25,Math.max(0,id-2)*.13)
  const hand=rand()<.5?1:-1
  const waves=rand()<.5?2:3
  const height=kind==='climb'?5+rand()*2.6:1.9+rand()*1.25
  const points:Vector3[]=[]
  const stunts:{first:number,last:number,x:number}[]=[]
  function wind(x:number,n:number,fn:(u:number)=>Vector3){
    const first=points.length-1
    line(n,fn)
    stunts.push({first,last:points.length-1,x})
  }
  function line(n:number,fn:(u:number)=>Vector3){
    for(let i=points.length?1:0;i<=n;i++)points.push(fn(i/n))
  }
  const base=1.45
  if(kind==='hills'||kind==='climb'){
    line(420,u=>new Vector3(width*(u-.5),base+height*Math.sin(Math.PI*u*waves)**2*
      (.73+.27*Math.sin(Math.PI*u)),6+hand*2.2*Math.sin(Math.PI*u)**2*Math.sin(tau*u)))
  }else if(kind==='helix'){
    const turns=id>=9?2:1, rise=turns*4.6
    line(200,u=>new Vector3(28*(u-1),base+1.6*Math.sin(Math.PI*u)**2,6))
    wind(0,300*turns,u=>new Vector3(6*Math.sin(tau*turns*u),base+rise*(u-Math.sin(tau*u)/tau),6*Math.cos(tau*turns*u)))
    line(200,u=>new Vector3(28*u,base+rise*(1-ease(u)),6))
  }else{
    // Offset the bottom of each loop in depth so the two passes clear.
    const centers=kind==='double'?[-11,11]:[0]
    let x=-28,z=6
    for(const center of centers){
      const dz=hand*(center>0?-1.9:1.9), entry=6-dz
      line(170,u=>new Vector3(x+(center-x)*u,base+1.3*Math.sin(Math.PI*u)**2,z+(entry-z)*ease(u)))
      wind(center,360,u=>new Vector3(center+radius*Math.sin(tau*u),base+radius*(1-Math.cos(tau*u)),entry+2*dz*ease(u)))
      x=center;z=6+dz
    }
    line(170,u=>new Vector3(x+(28-x)*u,base+1.3*Math.sin(Math.PI*u)**2,z+(6-z)*ease(u)))
  }
  const lengths=[0],times=[0]
  for(let i=1;i<points.length;i++){
    const ds=points[i].distanceTo(points[i-1])
    lengths.push(lengths[i-1]+ds)
    times.push(times[i-1]+ds/Math.sqrt(145-7.4*points[i].y))
  }
  function locate(a:number[],v:number){
    let lo=0,hi=a.length-1
    while(hi>lo+1){const m=lo+hi>>1;if(a[m]<=v)lo=m;else hi=m}
    return lo
  }
  const length=lengths.at(-1)!,duration=times.at(-1)!
  function distance(t:number){
    const i=locate(times,t)
    return lengths[i]+(lengths[i+1]-lengths[i])*(t-times[i])/(times[i+1]-times[i])
  }
  function point(s:number){
    if(s<=0)return new Vector3(s-28,base,6)
    if(s>=length)return new Vector3(28+s-length,base,6)
    const i=locate(lengths,s)
    return points[i].clone().lerp(points[i+1],(s-lengths[i])/(lengths[i+1]-lengths[i]))
  }
  function frame(s:number){
    const p=point(s)
    const t=s<=0||s>=length?new Vector3(1,0,0):point(s+.12).sub(point(s-.12)).normalize()
    // The usual yaw/pitch frame flips at a vertical tangent.
    const right=kind==='helix'?new Vector3(-t.z,0,t.x).normalize():
      new Vector3(0,0,1).addScaledVector(t,-t.z).normalize()
    const up=right.clone().cross(t)
    return {p,t,right,up}
  }
  // Project onto the forward route, then smooth over the entry/exit.
  // The train can reverse on screen without reversing the whole landscape.
  function follow(d:number){
    const offset=Math.min(6,d,length-d)
    let sum=0
    for(let i=-4;i<=4;i++){
      const s=d+offset*i/4
      const stunt=stunts.find(v=>s>=lengths[v.first]&&s<=lengths[v.last])
      sum+=stunt?.x??point(s).x
    }
    return sum/9
  }
  return {id,kind,length,duration,point,frame,distance,follow}
}
export type Section=ReturnType<typeof section>

export class Journey {
  readonly seed:string
  private pieces=new Map<number,Section>()
  id=0
  start=0
  metres=0
  constructor(seed:string){this.seed=seed}
  get(id:number){
    if(!this.pieces.has(id))this.pieces.set(id,section(this.seed,id))
    return this.pieces.get(id)!
  }
  at(seconds:number){
    if(seconds<this.start){this.id=0;this.start=this.metres=0;this.pieces.clear()}
    while(seconds>=this.start+this.get(this.id).duration){
      const old=this.get(this.id++)
      this.metres+=old.length
      this.start+=old.duration
      this.pieces.delete(this.id-2)
    }
    const piece=this.get(this.id)
    const d=piece.distance(seconds-this.start),x=piece.follow(d)
    const sample=(s:number)=>{
      let part=piece
      while(s<0){part=this.get(part.id-1);s+=part.length}
      while(s>part.length){s-=part.length;part=this.get(part.id+1)}
      const f=part.frame(s)
      f.p.x+=(part.id-piece.id)*width-x
      return f
    }
    const speed=Math.sqrt(145-7.4*piece.point(d).y)
    return {id:piece.id,piece,x,d,speed,metres:this.metres+d,frame:sample,point:(s:number)=>sample(s).p}
  }
}
export type Passage=ReturnType<Journey['at']>
