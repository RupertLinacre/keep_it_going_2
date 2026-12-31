import {ascent,fireScore,shellType} from './fire-score.ts'
import type {tourStats} from './journey.ts'
import {midnight,stops} from './tour.ts'
import {leadOffset} from './train.ts'

export type Route=ReturnType<typeof tourStats>
export type Accent='clock'|'skates'|'crystal'|'sleigh'|'snowfall'|'motor'|'swoop'|'prize'|'sparks'|'launch'|'bloom'|'willow'|'station'
export type RideCue={time:number,sound:Accent,rate:number,pan:number}

// Use the same authored clock as the scenery. No wall-clock timers: slowing
// down between a launch and its burst slows the wait for the sound too.
export function rideCues(route:Route){
  const events:RideCue[]=[]
  let start=0
  for(const part of route.parts){
    const at=(time:number,sound:Accent,rate=1,pan=0)=>events.push({time:start+time,sound,rate,pan})
    const pass=(d:number,sound:Accent,rate=1,pan=0)=>at(part.timeAt(d),sound,rate,pan)
    const {district,tree,crossings,feature,inversion}=part
    if(district==='village'){
      pass(20,'skates',1,-.25)
      pass(midnight,'clock',1,.2)
    }
    if(inversion)pass((inversion.entry+inversion.exit)*.5,'swoop',1.08)
    if(crossings&&tree){
      pass(crossings.cave-leadOffset,'crystal')
      pass(crossings.globe-leadOffset,'snowfall',1,-.2)
      pass(crossings.globeExit-leadOffset,'sleigh',1.08,.22)
      pass(tree.entry,'crystal',.86)
      at(tree.summit,'bloom')
      at(tree.summit+.45,'sparks',1.1)
      at(part.duration-11,'snowfall',.87,.15)
    }
    if(district==='takeoff')pass(0,'sleigh',.95)
    if(district==='landing')pass(0,'swoop',.8)
    if(feature?.name==='wheel'){
      pass(feature.entry-leadOffset,'sparks')
      pass((feature.entry+feature.exit)*.5,'prize')
      pass(feature.exit-leadOffset-12,'sparks',1.12)
    }
    if(feature?.name==='swing')pass(feature.entry,'swoop',.86)
    for(const ride of stops(district??'tunnel')){
      const d=part.length*ride.start+ride.offset
      switch(ride.name){
        case 'sizzler':pass(25,'motor',1.12,-.22);break
        case 'helter':pass(d,'prize',.83,.23);break
        case 'surf':pass(d,'swoop',.92,.23);break
        case 'pendulum':pass(d,'swoop',.79,-.22);break
        case 'waltzer':pass(d,'motor',.93,.2);break
      }
    }
    if(part.cues){
      // One launch per pair. Pick out the larger shells in dense volleys
      // so the rapid finale leaves space for answering the next question.
      let lastShell=-Infinity,lastJet=-Infinity
      for(const e of fireScore(part)){
        if(e.type==='shell'){
          if(e.time-lastShell<(e.at>=part.cues.finale?1.8:4))continue
          lastShell=e.time
          const pan=Math.max(-.36,Math.min(.36,e.axis.x*.04))
          const rate=.9+(e.style%5)*.05
          at(e.time,'launch',rate,pan)
          const trailing=e.style===shellType.willow||e.style===shellType.brocade||e.style===shellType.cracklingRain
          at(e.time+ascent,trailing?'willow':'bloom',rate,pan)
        }else if(e.type==='wheel'||e.time-lastJet>=9){
          if(e.time===lastJet)continue
          lastJet=e.time
          at(e.time,'sparks',e.type==='cascade' ? .8 : 1)
        }
      }
    }
    start+=part.duration
  }
  events.push({time:route.timeAt(route.length-10),sound:'station',rate:1,pan:0})
  return events.sort((a,b)=>a.time-b.time)
}
