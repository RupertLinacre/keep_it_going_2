import {Vector3} from 'three'
import type {Section} from './journey.ts'
import {leadOffset} from './train.ts'
import {hearth,pinwheel} from './bonfire-route.ts'
import {tau} from './motion.ts'

export function portals(part:Section){
  const c=part.cues!
  return [[c.roll,c.shore,7],[c.forge+5,c.forge+28,5]].flatMap(([start,end,n])=>
    Array.from({length:n},(_,j)=>{
      const d=start+(end-start)*j/(n-1),{p,right,up}=part.frame(d)
      const rim=Array.from({length:32},(_,i)=>{
        const a=tau*i/32
        return p.clone().addScaledVector(right,1.96*Math.cos(a)).addScaledVector(up,.63+1.96*Math.sin(a))
      })
      return {rim,d,j,time:part.timeAt(d-leadOffset)}
    }))
}

export function wheelAngle(t:number){
  return 2.7*Math.max(0,t)**2/(Math.max(0,t)+1)
}

export const fires=[
  [hearth.x,hearth.z,1],[ -43,13,.35],[-37,-18,.52],[-21,-28,.39],
  [23,-32,.46],[37,-10,.37],[6,-7,.55],[33,11,.38],[-9,29,.4],[34,42,.38]
]
export const shellPalette=[0xff2759,0x22ffe1,0xffb531,0x9981ff,0xff40c3,0x4cbcff,0xffeb83]
export const fireGold=0xff9b24
export type Cue={at:number,time:number,p:Vector3,axis:Vector3,colour:number,
  type:'shower'|'flare'|'cascade'|'wheel'|'shell',style:number}

// Author in metres, then convert ONCE to the ride clock for continuous
// ballistic motion over changes in slope, through a stop or on a seek.
export function fireScore(part:Section){
  const c=part.cues!
  const events:Cue[]=[]
  function cue(at:number,p:Vector3,axis:Vector3,colour:number,type:Cue['type'],style=0){
    events.push({at,time:part.timeAt(at-leadOffset),p,axis,colour,type,style})
  }
  function row(first:number,last:number,n:number,type:'shower'|'flare'|'cascade',reach:number){
    for(let i=0;i<n;i++){
      const d=first+(last-first)*i/(n-1)
      const {p,right,up}=part.frame(d)
      for(const side of [-1,1]){
        const pos=p.clone().addScaledVector(right,side*.64).addScaledVector(up,-.29)
        const axis=type==='cascade'?new Vector3(side*.2,-1,0):
          right.clone().multiplyScalar(side).addScaledVector(up,type==='flare'?1.35:.68).normalize()
        const colour=type==='cascade'?0xffda76:type==='flare'?0xff6814:
          [fireGold,0xffe3a0,0xff547a,0x4dfff7][Math.floor(i/4)%4]
        cue(d,pos,axis.multiplyScalar(reach),colour,type)
      }
    }
  }
  row(14,c.spiral,10,'shower',9)
  row(c.spiral+6,c.spiral+56,11,'flare',7)
  row(c.spiral+67,c.village,16,'shower',9)
  row(c.village+10,c.village+26,9,'cascade',4)
  row(c.village+46,c.wheel-7,13,'shower',11)
  row(c.wheel+3,c.ridge-3,23,'shower',13)
  row(c.ridge+16,c.ridge+52,16,'cascade',5)
  row(c.ridge+62,c.forge-4,7,'flare',9)
  row(c.forge+5,c.forge+28,10,'flare',8)
  row(c.forge+37,c.roll-4,11,'shower',10)
  row(c.roll,c.shore,20,'shower',12)
  row(c.shore+10,c.shore+24,7,'flare',9)
  row(c.shore+28,c.shore+60,13,'shower',8)
  row(c.shore+70,c.finale-10,15,'cascade',4)
  row(c.finale+3,part.length-9,24,'shower',10)
  for(let i=0;i<5;i++){
    const a=tau*i/5
    cue(c.wheel-12,new Vector3(pinwheel.x,pinwheel.y,pinwheel.z+.35),
      new Vector3(Math.cos(a),Math.sin(a),0),i%2?0xff579a:0xffc047,'wheel',a)
  }
  function shell(at:number,x:number,z:number,h:number,drift:number,i:number){
    cue(at,new Vector3(x,.65,z),new Vector3(drift,h,-1),shellPalette[i%7],'shell',i%4)
  }
  // Welcome salutes, then alternating colours on each pass of the fire.
  // The welcome salute is already overhead at the direct start.
  shell(0,-44,11,12,1,3)
  events[events.length-1].time=-.55
  shell(5,-39,9,12,-2,0)
  shell(12,-28,-4,13,3,1)
  for(let i=0;i<11;i++)shell(24+i*10,-34+10*(i%3),-6,11+i%3,(i%2?1:-1)*3,i+2)
  for(let i=0;i<8;i++){
    const d=c.village+4+i*10,p=part.point(d)
    shell(d,p.x+(i%2?8:-9),p.z-10,11+i%4,i%2?2:-3,i)
  }
  for(let i=0;i<6;i++)shell(c.wheel-7+i*10,-6+(i%2?13:-13),-47,13+i%3,i%2?2:-2,i+1)
  // High, overlapping chrysanthemum and willow shells over the ridge.
  for(let i=0;i<13;i++)shell(c.ridge+3+i*5.3,6+3.25*i,-54+3*Math.sin(i),14+i%4*2,6*Math.cos(i*3),i+3)
  for(let i=0;i<11;i++){
    const d=c.forge+i*8.5,p=part.point(d)
    shell(d,p.x,-26+Math.max(0,p.z+16),12+i%3,i%2?4:-4,i+3)
  }
  for(let i=0;i<9;i++)shell(c.shore+6+i*10,40-6*i,12,10+i%3,3*Math.sin(i*4),i)
  for(let i=0;i<18;i++)shell(c.finale-13+i*3.7,-11+i*3.35,12+3*Math.cos(i*3),11+(i%3)*2.3,6*Math.cos(i*3),i+1)
  return events.sort((a,b)=>a.time-b.time)
}
