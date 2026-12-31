import {ascent,fireScore,shellType} from './fire-score.ts'
import type {tourStats} from './journey.ts'
import {skating} from './festive.ts'
import {pinwheel} from './bonfire-route.ts'
import type {Spot} from './listener.ts'
import {clockSite,globe,midnight,stops} from './tour.ts'
import {leadOffset} from './train.ts'

export type Route=ReturnType<typeof tourStats>
type Rocket='launch'|'whizz'|'zipper'
type Burst='bloom'|'willow'|'thunder'|'crackle'|'finale'
export type Accent=Rocket|Burst|'sparks'|'station'|'swoop'|'ratchet'|
  'grotto'|'flurry'|'glee'|'gasps'|'tokens'|
  'tock'|'tiny'|'finch'|'lantern'|'arcade'|'chains'|'tins'|'flare'|'whirligig'|'rowboat'|
  'clock'|'skates'|'crystal'|'sleigh'|'snowfall'|'owl'|'hooves'|'motor'|'prize'|'scream'|'whoop'
export type RideCue={time:number,sound:Accent,rate:number,pan:number,spot?:Spot}

// Use the same authored clock as the scenery. No wall-clock timers: slowing
// down between a launch and its burst slows the wait for the sound too.
export function rideCues(route:Route){
  const events:RideCue[]=[]
  let start=0
  for(const part of route.parts){
    const at=(time:number,sound:Accent,rate=1,pan=0,spot?:Spot)=>events.push({time:start+time,sound,rate,pan,spot})
    const pass=(d:number,sound:Accent,rate=1,pan=0)=>at(part.timeAt(d),sound,rate,pan)
    const place=(d:number,sound:Accent,spot:Spot,rate=1)=>at(part.timeAt(d),sound,rate,0,spot)
    const {district,tree,crossings,feature,inversion,cues}=part
    if(district==='village'){
      const tower={x:clockSite.x,y:7.47,z:clockSite.z+part.origin.z}
      place(20,'skates',{x:skating.x,y:.2,z:skating.z+part.origin.z})
      place(65,'tock',tower)
      place(midnight,'clock',tower)
      place(153,'finch',{x:-22,y:10,z:-7})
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
      // A second, smaller train runs on its own track inside the glass.
      place(crossings.globe+.58*(crossings.globeExit-crossings.globe),'tiny',globe)
      pass(crossings.globeExit-leadOffset,'sleigh',1.08,.22)
      pass(tree.entry,'crystal',.86)
      pass((tree.entry+tree.exit)*.5,'owl',1,-.38)
      at(tree.summit,'bloom')
      at(tree.summit+.45,'sparks',1.1)
      at(part.duration-15,'lantern',1,0,{x:-60,y:6,z:8})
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
      place(89-leadOffset,'arcade',{x:-28,y:1.5,z:-30})
      pass(feature.entry-leadOffset,'sparks')
      pass((feature.entry+feature.exit)*.5,'prize')
      pass(feature.exit-leadOffset-12,'sparks',1.12)
    }
    if(feature?.name==='swing'){
      const turn=feature.exit-feature.entry
      place(feature.entry-10,'chains',{x:30,y:7,z:part.origin.z+feature.depth})
      place(79.5-leadOffset,'tins',{x:45,y:1.5,z:14})
      pass(feature.entry+.1*turn,'ratchet',1.08)
      pass(feature.entry+.75*turn,'glee',.94,-.56)
    }
    for(const ride of stops(district??'tunnel')){
      const d=part.length*ride.start+ride.offset
      const base={x:ride.x+part.origin.x,y:2,z:ride.z+part.origin.z}
      switch(ride.name){
        case 'sizzler':place(25,'motor',base,1.12);break
        // Match the distance-driven poses in stream.animate. Ring for
        // the first mat landing, then catch the surf bench on its return.
        case 'helter':
          place(d+56*(.03+.55),'prize',base,.83)
          place(d+56*(.03+.55)+6,'tokens',base,.96)
          break
        case 'surf':place(d+52*.8,'swoop',base,.92);break
        // First full-height release from the right, above the promenade.
        case 'pendulum':pass(d+63*.5,'scream',1.06,.63);break
        case 'waltzer':place(d+50*.2,'motor',base,.93);break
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
        // The burst stays at the actual shell apex as the train passes.
        const apex=shot.p.clone().add(shot.axis)
        at(shot.time+ascent,burst,rate,pan,burst==='finale'?undefined:apex)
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
      place(cues.ridge-9,'whirligig',pinwheel)
      const hoop=cues.roll+7
      place(hoop-leadOffset,'flare',part.point(hoop))
      place(cues.lakeLoop-12-leadOffset,'rowboat',{x:30,y:.5,z:19})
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
