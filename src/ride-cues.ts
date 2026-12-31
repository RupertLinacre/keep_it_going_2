import {ascent,fireScore,shellType} from './fire-score.ts'
import type {tourStats} from './journey.ts'
import {midnight,stops} from './tour.ts'
import {leadOffset} from './train.ts'

export type Route=ReturnType<typeof tourStats>
type Rocket='launch'|'whizz'|'zipper'
type Burst='bloom'|'willow'|'thunder'|'crackle'|'finale'
export type Accent=Rocket|Burst|'sparks'|'station'|'swoop'|'ratchet'|
  'grotto'|'flurry'|'glee'|'gasps'|'tokens'|
  'clock'|'skates'|'crystal'|'sleigh'|'snowfall'|'owl'|'hooves'|'motor'|'prize'|'scream'|'whoop'
export type RideCue={time:number,sound:Accent,rate:number,pan:number}

// Use the same authored clock as the scenery. No wall-clock timers: slowing
// down between a launch and its burst slows the wait for the sound too.
export function rideCues(route:Route){
  const events:RideCue[]=[]
  let start=0
  for(const part of route.parts){
    const at=(time:number,sound:Accent,rate=1,pan=0)=>events.push({time:start+time,sound,rate,pan})
    const pass=(d:number,sound:Accent,rate=1,pan=0)=>at(part.timeAt(d),sound,rate,pan)
    const {district,tree,crossings,feature,inversion,cues}=part
    if(district==='village'){
      pass(20,'skates',1,-.25)
      pass(midnight,'clock',1,.2)
    }
    if(inversion){
      // Start on the side the train is leaving as it tips over the crown.
      const crown=(inversion.entry+inversion.exit)*.5
      if(district==='midway')pass(crown,'whoop',1.04,-.48)
      else if(district==='wheel')pass(crown,'scream',.97,.52)
      else pass(crown,'swoop',1.08)
    }
    if(crossings&&tree){
      pass(crossings.cave-leadOffset-9,'grotto',1,-.28)
      pass(crossings.cave-leadOffset,'crystal')
      pass(crossings.globe-leadOffset,'snowfall',1,-.2)
      pass(crossings.globeExit-leadOffset,'sleigh',1.08,.22)
      pass(tree.entry,'crystal',.86)
      pass((tree.entry+tree.exit)*.5,'owl',1,-.38)
      at(tree.summit,'bloom')
      at(tree.summit+.45,'sparks',1.1)
      at(part.duration-11,'snowfall',.87,.15)
    }
    if(district==='takeoff'){
      pass(0,'sleigh',.95)
      // The team flies in at the joint. Wait until it reaches the runway
      // at flight phase -41, as in poseReindeer, before sounding the feet.
      let d=0
      while(d<part.length&&part.flightPhase(part.point(d).x)<-41)d+=.25
      pass(d,'hooves',1,.22)
      pass(part.length-6,'flurry',.96,-.23)
    }
    if(district==='landing')pass(0,'swoop',.8)
    if(feature?.name==='wheel'){
      pass(7,'ratchet',.91)
      pass(feature.entry-leadOffset,'sparks')
      pass((feature.entry+feature.exit)*.5,'prize')
      pass(feature.exit-leadOffset-12,'sparks',1.12)
    }
    if(feature?.name==='swing'){
      const turn=feature.exit-feature.entry
      pass(feature.entry+.1*turn,'ratchet',1.08)
      pass(feature.entry+.75*turn,'glee',.94,-.56)
    }
    for(const ride of stops(district??'tunnel')){
      const d=part.length*ride.start+ride.offset
      switch(ride.name){
        case 'sizzler':pass(25,'motor',1.12,-.22);break
        // Match the distance-driven poses in stream.animate. Ring for
        // the first mat landing, then catch the surf bench on its return.
        case 'helter':
          pass(d+56*(.03+.55),'prize',.83,.23)
          pass(d+56*(.03+.55)+6,'tokens',.96,.33)
          break
        case 'surf':pass(d+52*.8,'swoop',.92,.23);break
        // First full-height release from the right, above the promenade.
        case 'pendulum':pass(d+63*.5,'scream',1.06,.63);break
        case 'waltzer':pass(d+50*.2,'motor',.93,.2);break
      }
    }
    if(cues){
      const score=fireScore(part)
      // Pick a single shell from each family, with a second answer on
      // the long opening spiral. The middle pistil shoots straight up
      // from the lake loop. One wide burst covers all seven final pairs.
      function salute(style:number,index:number,rocket:Rocket,burst:Burst,rate=1){
        const shot=score.filter(e=>e.type==='shell'&&e.style===style).at(index)
        if(!shot)return
        const pan=burst==='finale'?0:Math.max(-.36,Math.min(.36,shot.axis.x*.04))
        at(shot.time,rocket,rate,pan)
        at(shot.time+ascent,burst,rate,pan)
        if(style===shellType.pistil)at(shot.time+ascent+.45,'gasps',1,-.22)
      }
      salute(shellType.chrysanthemum,0,'launch','bloom',.93)
      salute(shellType.chrysanthemum,-2,'whizz','bloom',1.08)
      salute(shellType.peony,2,'launch','bloom')
      salute(shellType.palm,2,'launch','thunder',1.07)
      salute(shellType.willow,7,'whizz','willow',.95)
      salute(shellType.cracklingRain,1,'launch','crackle',.9)
      salute(shellType.strobe,0,'zipper','crackle',1.12)
      salute(shellType.dahlia,1,'launch','bloom',1.04)
      salute(shellType.pistil,8,'launch','thunder',.92)
      salute(shellType.horsetail,1,'zipper','willow',1.08)
      salute(shellType.crossette,0,'launch','crackle')
      salute(shellType.brocade,0,'whizz','finale')
      pass(cues.spiral+(cues.village-cues.spiral)/3,'ratchet',.98)
      const wheel=score.find(e=>e.type==='wheel')
      const shower=score.find(e=>e.type==='shower'&&e.at>cues.forge)
      if(wheel)at(wheel.time,'sparks')
      if(shower)at(shower.time,'sparks',.84)
    }
    start+=part.duration
  }
  events.push({time:route.timeAt(route.length-10),sound:'station',rate:1,pan:0})
  return events.sort((a,b)=>a.time-b.time)
}
