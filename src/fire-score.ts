import {Vector3} from 'three'
import type {Section} from './journey.ts'
import {leadOffset} from './train.ts'
import {hearth,pinwheel,fireStops,type FireStop} from './bonfire-route.ts'
import {tau} from './motion.ts'

export const ascent=.85
// The rising trail, point light and launch whistle share one trajectory.
export const drag=1.8,fall=9.81/drag,range=1-Math.exp(-drag*ascent)
export function rocketPosition({p,axis}:Cue,age:number,out=new Vector3()){
  const t=Math.max(0,Math.min(ascent,age))
  const f=(1-Math.exp(-drag*t))/range
  out.copy(p).addScaledVector(axis,f)
  out.y+=fall*(ascent*f-t)
  return out
}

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
// The GPU and score share the effect IDs. Each part of the ride keeps
// one family of shells, including its launch lamps and track fountains.
export const shellType={
  chrysanthemum:0,peony:1,palm:2,willow:3,cracklingRain:4,strobe:5,
  dahlia:6,pistil:7,horsetail:8,crossette:9,brocade:10
} as const
type Display={shell:typeof shellType[keyof typeof shellType],colours:readonly number[]}
const firelight={shell:shellType.chrysanthemum,colours:[0xff641b,0xffad25,0xff8133]}
export const displays:Record<FireStop,Display>={
  welcome:firelight,spiral:firelight,
  village:{shell:shellType.peony,colours:[0xff3279,0xe152ff,0xa785ff]},
  wheel:{shell:shellType.palm,colours:[0xffb342,0xffea97]},
  ridge:{shell:shellType.willow,colours:[0xffbd51,0xffd685]},
  forge:{shell:shellType.cracklingRain,colours:[0xff4117,0xff861f]},
  roll:{shell:shellType.strobe,colours:[0xffefbe,0xffcb84]},
  shore:{shell:shellType.dahlia,colours:[0x28ffbd,0x6affed]},
  lakeLoop:{shell:shellType.pistil,colours:[0x389aff,0x4cdfff,0x598aff]},
  returnBend:{shell:shellType.horsetail,colours:[0xef78ff,0xff81b2]},
  corkscrew:{shell:shellType.crossette,colours:[0xff1b41,0xff4461]},
  finale:{shell:shellType.brocade,colours:[0xffb339,0xffdd85,0xffc452]}
}
export type Cue={at:number,time:number,p:Vector3,axis:Vector3,colour:number,
  type:'shower'|'flare'|'cascade'|'wheel'|'shell',style:number}

// Author in metres, then convert ONCE to the ride clock for continuous
// ballistic motion over changes in slope, through a stop or on a seek.
export function fireScore(part:Section){
  const c=part.cues!
  const events:Cue[]=[]
  function display(d:number){
    for(let i=fireStops.length-1;i>0;i--){
      const name=fireStops[i]
      if(d>=c[name])return displays[name]
    }
    return displays.welcome
  }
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
        const {colours}=display(d)
        const colour=type==='cascade'?0xffda76:type==='flare'?0xff6814:
          colours[Math.floor(i/4)%colours.length]
        cue(d,pos,axis.multiplyScalar(reach),colour,type)
      }
    }
  }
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
  row(c.shore+28,c.lakeLoop-3,7,'shower',8)
  row(c.returnBend+16,c.corkscrew-10,15,'cascade',4)
  row(c.finale+3,part.length-9,11,'shower',10)
  for(let i=0;i<5;i++){
    const a=tau*i/5
    cue(c.wheel-12,new Vector3(pinwheel.x,pinwheel.y,pinwheel.z+.35),
      new Vector3(Math.cos(a),Math.sin(a),0),i%2?0xff579a:0xffc047,'wheel',a)
  }
  // The mouth of each mortar is fixed to the moving frame of the track.
  // Its shot fires as the nose passes that exact distance, including when
  // the train is upside down. Shots going down burst before the surface.
  function rocket(at:number,side:number,vector:Vector3,i:number){
    const {p,right,up}=part.frame(at)
    p.addScaledVector(right,side*.97).addScaledVector(up,-.18)
    const {shell,colours}=display(at)
    vector.y=Math.max(5.4-p.y,vector.y)
    cue(at,p,vector,colours[i%colours.length],'shell',shell)
  }
  function salute(at:number,i:number,side=i%2?1:-1){
    const height=part.point(at).y
    rocket(at,side,new Vector3(side*(4.2+i%4*1.8),Math.max(5,14-height*.68+i%3),-5-i%4),i)
  }
  // Leave the gate and first climb to the firelight. The first two
  // isolated launches teach the connection before the shots come in pairs.
  salute(c.spiral-1,1)
  salute(c.spiral+16,2)
  for(let i=0;i<6;i++)salute(c.spiral+30+12*i,i)
  for(let i=0;i<8;i++)salute(c.village+6+i*10,i)
  for(let i=0;i<6;i++)salute(c.wheel+.2+i*9,i+1,i<3?1:-1)
  // Crossed pairs over the ridge.
  for(let i=0;i<7;i++)for(const s of [-1,1])
    salute(c.ridge+6+i*9,s<0?i:i+3,s)
  for(let i=0;i<7;i++)salute(c.forge+2+i*9,i+3)
  for(let i=0;i<3;i++)salute(c.roll+i*9,i+2)
  for(let i=0;i<4;i++)salute(c.shore+5+i*10,i)
  // The westbound loop draws a sunburst around the rails. Cant low
  // shots out over the lake and let the crown fire directly upwards.
  for(let i=0;i<17;i++){
    const u=(i+1)/18,a=tau*u
    const d=c.lakeLoop+(c.returnBend-c.lakeLoop)*u
    const side=i%2?1:-1
    const pitch=-Math.cos(a)*8-6*Math.sin(a)**6
    rocket(d,side,new Vector3(-Math.sin(a)*10,pitch,side*5-3),i)
  }
  for(let i=0;i<5;i++)salute(c.returnBend+6+i*11,i+1)
  // The launch rack rotates with the helix. The two sides trace
  // opposing spirals in depth, sweeping from forward to aft.
  for(let i=0;i<12;i++){
    const d=c.corkscrew+(c.finale-c.corkscrew)*(i+.5)/12
    const {right}=part.frame(d)
    for(const side of [-1,1]){
      const v=right.clone().multiplyScalar(10*side)
      v.x=side*11+2*side*right.x
      // Split each pair above and below the rolling train.
      v.y+=v.y<0?-3:7.5
      rocket(d,side,v,2*i+(side>0?1:0))
    }
  }
  for(let i=0;i<7;i++){
    const d=c.finale+1+i*4.1
    for(const s of [-1,1])salute(d,2*i+(s>0?1:0),s)
  }
  return events.sort((a,b)=>a.time-b.time)
}
