import {ascent,fireScore,rocketPosition,shellType,type Cue} from './fire-score.ts'
import type {tourStats} from './journey.ts'
import {skaterPosition} from './festive.ts'
import {hearth,pinwheel} from './bonfire-route.ts'
import {chute,slideProgress,pendulumAngle,pendulumHeight,pendulumLength} from './midway-layout.ts'
import type {Spot} from './listener.ts'
import {cave,clockSite,globe,midnight,stops} from './tour.ts'
import {fir} from './tree-climb.ts'
import {leadOffset} from './train.ts'

export type Route=ReturnType<typeof tourStats>
type Rocket='launch'|'whizz'|'zipper'
type Burst='bloom'|'willow'|'thunder'|'crackle'|'finale'
export type Accent=Rocket|Burst|'sparks'|'station'|'swoop'|'ratchet'|'rattle'|
  'grotto'|'flurry'|'glee'|'gasps'|'tokens'|
  'tock'|'tiny'|'finch'|'lantern'|'arcade'|'chains'|'tins'|'flare'|'whirligig'|'rowboat'|
  'thaw'|'touchdown'|'windup'|'mat'|'balloons'|'airbrake'|'logfall'|'cascade'|
  'clock'|'skates'|'crystal'|'sleigh'|'snowfall'|'owl'|'hooves'|'motor'|'prize'|'scream'|'whoop'
export type SoundPoint=Spot|{skater:number}|{rocket:Cue,start:number}|
  {pendulum:Spot,from:number}|{slide:Spot,from:number}
type FastBurst='peony'|'chatterjet'
export type RideCue={time:number,sound:Accent,rate:number,pan:number,spot?:SoundPoint,fastBurst?:FastBurst}

// A faster pass brings the close mechanisms forward, while the crowd gets
// a smaller lift. Keep the clock, prize bell and station in tune. Variation
// uses the encounter and visit, independent of the maths question shuffle.
export function cueMix(cue:RideCue,speed:number,visit:number,festival:boolean){
  const {sound,rate,time}=cue
  const pace=Math.min(1,Math.max(0,(speed-6)/18))
  const variation=Math.sin(time*4.7+visit*2.4)
  const sample=cue.fastBurst&&pace>.5+.16*variation?cue.fastBurst:sound
  let pitch=1,gain=1
  switch(sound){
    case 'ratchet':case 'hooves':case 'rattle':case 'chains':case 'mat':
      pitch=.73+.49*pace+.035*variation
      gain=.58+.55*pace
      break
    case 'swoop':case 'flurry':case 'touchdown':case 'flare':case 'sparks':
      pitch=.8+.39*pace+.04*variation
      gain=.46+.72*pace
      break
    case 'scream':case 'glee':case 'whoop':case 'gasps':
      pitch=.95+.095*pace+.028*variation
      gain=.72+.36*pace
      break
    case 'launch':case 'zipper':case 'whizz':
      pitch=.9+.26*pace+.045*variation
      break
    case 'crackle':case 'thunder':case 'willow':case 'bloom':
      pitch=1+.063*variation
      if(!festival&&sound==='bloom')gain=.53
      break
    case 'finch':case 'owl':case 'logfall':case 'tins':case 'rowboat':
      pitch=1+.06*variation
      break
  }
  return {sample,rate:rate*pitch,gain}
}

// Read only the moving objects that are currently audible. The skaters
// and rides follow distance, while the rockets use the fireworks clock.
export function sourcePosition(source:SoundPoint,d:number,time:number):Spot{
  if('skater' in source)return skaterPosition(d,source.skater)
  if('rocket' in source)return rocketPosition(source.rocket,time-source.start)
  if('pendulum' in source){
    const a=pendulumAngle(Math.max(0,d-source.from)/63,true)
    return {x:source.pendulum.x+pendulumLength*Math.sin(a),
      y:pendulumHeight-pendulumLength*Math.cos(a),z:source.pendulum.z}
  }
  if('slide' in source){
    const v=Math.min(1,Math.max(0,((d-source.from)/56-.03)/.55))
    const [x,y,z]=chute(slideProgress(v))
    return {x:source.slide.x+x,y,z:source.slide.z+z}
  }
  return source
}

// Use the same authored clock as the scenery. No wall-clock timers: slowing
// down between a launch and its burst slows the wait for the sound too.
export function rideCues(route:Route){
  const events:RideCue[]=[]
  let start=0,metres=0
  for(const part of route.parts){
    const at=(time:number,sound:Accent,rate=1,pan=0,spot?:SoundPoint,fastBurst?:FastBurst)=>
      events.push({time:start+time,sound,rate,pan,spot,fastBurst})
    const pass=(d:number,sound:Accent,rate=1,pan=0)=>at(part.timeAt(d),sound,rate,pan)
    const place=(d:number,sound:Accent,spot:SoundPoint,rate=1)=>at(part.timeAt(d),sound,rate,0,spot)
    const {district,tree,crossings,feature,inversion,cues}=part
    if(district==='village'){
      const tower={x:clockSite.x,y:7.47,z:clockSite.z+part.origin.z}
      place(20,'skates',{skater:0})
      place(65,'tock',tower)
      place(midnight,'clock',{...tower,y:13.76})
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
      place(crossings.cave+9,'thaw',{x:cave.x-5,y:3,z:cave.z-8})
      pass(crossings.globe-leadOffset,'snowfall',1,-.2)
      // A second, smaller train runs on its own track inside the glass.
      place(crossings.globe+.58*(crossings.globeExit-crossings.globe),'tiny',globe)
      pass(crossings.globeExit-leadOffset,'sleigh',1.08,.22)
      pass(tree.entry,'crystal',.86)
      pass((tree.entry+tree.exit)*.5,'owl',1,-.38)
      const star={x:part.origin.x,y:fir.starY,z:part.origin.z+fir.z}
      at(tree.summit,'bloom',1,0,star)
      at(tree.summit+.45,'sparks',1.1,0,star)
      place(tree.exit+80,'windup',{x:-31,y:2,z:part.origin.z+5})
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
    if(district==='landing'){
      pass(0,'swoop',.8)
      // The flight arc is back at rail height at phase +29.
      let d=0
      while(d<part.length&&part.flightPhase(part.point(d).x)<29)d+=.25
      pass(d,'touchdown')
    }
    if(district==='midway')place(part.length-29,'balloons',{x:-23,y:3,z:11})
    if(feature?.name==='wheel'){
      pass(7,'ratchet',.91)
      place(89-leadOffset,'arcade',{x:-28,y:1.5,z:-30})
      pass(feature.entry-leadOffset,'sparks')
      pass((feature.entry+feature.exit)*.5,'prize')
      pass(feature.exit-leadOffset-12,'sparks',1.12)
      pass(feature.exit,'rattle',1.04,.19)
    }
    if(feature?.name==='swing'){
      const turn=feature.exit-feature.entry
      place(feature.entry-10,'chains',{x:30,y:7,z:part.origin.z+feature.depth})
      place(79.5-leadOffset,'tins',{x:45,y:1.5,z:14})
      pass(feature.entry+.1*turn,'ratchet',1.08)
      pass(feature.entry+.75*turn,'glee',.94,-.56)
      pass(feature.exit,'rattle',.96,-.16)
    }
    for(const ride of stops(district??'tunnel')){
      const d=part.length*ride.start+ride.offset
      const base={x:ride.x+part.origin.x,y:2,z:ride.z+part.origin.z}
      switch(ride.name){
        case 'sizzler':place(25,'motor',base,1.12);break
        // Match the distance-driven poses in stream.animate. Ring for
        // the first mat landing, then catch the surf bench on its return.
        case 'helter':{
          const slide={slide:base,from:metres+d}
          place(d+56*(.03+.55*.2),'mat',slide)
          place(d+56*(.03+.55),'prize',slide,.83)
          place(d+56*(.03+.55)+6,'tokens',base,.96)
          break
        }
        case 'surf':place(d+52*.8,'swoop',base,.92);break
        // First full-height release from the right, above the promenade.
        case 'pendulum':
          place(d+17,'airbrake',{x:base.x-5.5,y:1,z:base.z+4.2})
          at(part.timeAt(d+63*.5),'scream',1.06,.63,{pendulum:base,from:metres+d})
          break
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
        at(shot.time,rocket,rate,pan,{rocket:shot,start:start+shot.time})
        // The burst stays at the actual shell apex as the train passes.
        const apex=shot.p.clone().add(shot.axis)
        const fast=style===shellType.peony||style===shellType.dahlia?'peony':
          style===shellType.strobe||style===shellType.crossette?'chatterjet':undefined
        at(shot.time+ascent,burst,rate,pan,burst==='finale'?undefined:apex,fast)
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
      place((cues.spiral+cues.village)/2,'logfall',{x:hearth.x,y:3,z:hearth.z})
      place(cues.ridge-9,'whirligig',pinwheel)
      const cascade=score.find(e=>e.type==='cascade'&&e.at>cues.ridge)
      if(cascade)at(cascade.time,'cascade',1,0,cascade.p)
      // Fifth of seven hoops, clear of the first strobe burst.
      const hoop=cues.roll+(cues.shore-cues.roll)*4/6
      place(hoop-leadOffset,'flare',part.point(hoop))
      place(cues.lakeLoop-12-leadOffset,'rowboat',{x:30,y:.5,z:19})
      pass(cues.shore,'rattle',.94,-.18)
      const wheel=score.find(e=>e.type==='wheel')
      const shower=score.find(e=>e.type==='shower'&&e.at>cues.forge)
      if(wheel)at(wheel.time,'sparks')
      if(shower)at(shower.time,'sparks',.84)
    }
    start+=part.duration
    metres+=part.length
  }
  events.push({time:route.timeAt(route.length-10),sound:'station',rate:1,pan:0})
  return events.sort((a,b)=>a.time-b.time)
}
