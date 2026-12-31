import type {Section} from './journey.ts'
import type {Kit} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {leadOffset} from './train.ts'

// Within the winter light zone, negative phases belong to the clock,
// cave and globe. Building phases store metres from the station.
// Below all the relative landmark cues, firs encode absolute route metres.
export const firPhase=-1000
export const buildingPhase=1000
export const firePhase=2000
export const icePhase=600
export const skating={x:-9,z:3.6,rx:2.74,rz:1.94,rate:.061,offset:3.21}
export function skaterPosition(metres:number,index:number){
  const {x,z,rx,rz,rate,offset}=skating
  const t=metres*rate+index*offset
  return {x:x+rx*Math.sin(t),y:.194,z:z+rz*Math.cos(t),t}
}

export function villageCues(parts:Section[]){
  const track:{x:number,z:number,d:number}[]=[]
  let start=0
  for(const part of parts){
    for(let d=0;d<part.length;d++){
      const {x,z}=part.point(d).add(part.origin)
      track.push({x,z,d:start+d})
    }
    start+=part.length
  }
  // Choose the first close pass, even if a later flyover is nearer.
  // For a remote cottage on the hillside use the nearest point instead.
  return (x:number,z:number,fir=false)=>{
    let best=Infinity,at=0
    for(const point of track){
      // The first ten metres are inside the station. A tree behind it
      // should wait for the return through the western snowfield.
      if(fir&&point.d<10)continue
      const r2=(point.x-x)**2+(point.z-z)**2
      if(r2<best){best=r2;at=point.d}
      if(best<(fir?8:12)**2&&point.d-at>3)break
    }
    // Keep sub-tile timing for firs so neighbouring trees ignite in sequence.
    if(fir)return Math.max(12,at-leadOffset-1.8)
    // The projection map stores four metres per step. Start just before
    // the front runner passes. The station opens at roughly ten metres,
    // so even the nearest buildings wait for the first correct answer.
    return Math.max(12,4*Math.round((at-leadOffset-3)/4))
  }
}

// One turn of the string per metre. Each tier starts just before the
// previous one finishes. Passing the tier count gives the star its cue.
export function firStep(k:Kit,tier:number,turn=0){
  return k.lightCue<=firPhase?k.lightCue-tier*.95-turn:undefined
}

export function wireFir(k:Kit,metres:number,build:()=>void){
  const previous=k.lightCue
  k.lightCue=firPhase-metres
  try{build()}finally{k.lightCue=previous}
}

export type WireBuilding=(x:number,z:number,build:()=>void)=>void
export function wiring(k:Kit,map:Lightmap,arrival:ReturnType<typeof villageCues>):WireBuilding{
  return (x,z,build)=>{
    const cue=arrival(x+map.offset.x,z+map.offset.z)
    const previousLight=k.lightCue,previousWindow=map.windowAt
    k.lightCue=buildingPhase+cue
    map.windowAt=cue
    try{build()}finally{
      map.windowAt=previousWindow
      k.lightCue=previousLight
    }
  }
}

// Five distinct silhouettes and garlands, with a shared colour for the
// needles, lights and the reflected fill at the foot of each tree.
export const firStyles=[
  {tiers:3,width:.29,needles:0x176455,lights:[0xff3043,0xffbc39,0x36ffbf,0xffa51d,0x52aeff]},
  {tiers:4,width:.235,needles:0x205180,lights:[0x39aaff,0x79edff,0xf6fcff,0x666bff]},
  {tiers:3,width:.31,needles:0x124f35,lights:[0xff1b32,0xff3146,0xffbb2c,0xfff1ac]},
  {tiers:4,width:.27,needles:0x245469,lights:[0xff60c6,0xb15dff,0x4fffff,0xffc8fe]},
  {tiers:3,width:.25,needles:0x086763,lights:[0xffa922,0xffe49a,0xfffaf0,0xffbb35]},
]
