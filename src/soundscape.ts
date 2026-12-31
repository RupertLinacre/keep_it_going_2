import {lake} from './bonfire-route.ts'
import {fires} from './fire-score.ts'
import type {Route} from './ride-cues.ts'
import {stops} from './tour.ts'

export type Texture='runner'|'breeze'|'rails'|'pulse'|'crowd'|'hearth'|'embers'|'water'
type Layer={level:number,rate?:number,pan?:number,cutoff?:number}
type Mix=Partial<Record<Texture,Layer>>

// Approach gently, then fall away quickly beyond the attraction.
const near=(distance:number,radius:number)=>1/(1+(distance/radius)**4)
const side=(dx:number)=>.54*Math.tanh(dx/10)

function midway(mix:Mix,route:Route,d:number){
  // Section coordinates are local. Listen across the joins so a sound
  // system on the next plot can be heard before we round the bend.
  let part=route.parts[0]
  for(part of route.parts){
    if(d<=part.length)break
    d-=part.length
  }
  const p=part.point(d).add(part.origin)
  let music=0,crowd=0,pan=0
  for(const area of route.parts){
    for(const ride of stops(area.district??'tunnel')){
      const x=ride.x+area.origin.x-p.x,z=ride.z+area.origin.z-p.z
      const distance=Math.hypot(x,p.y-2,z)
      const weight=near(distance,19)
      crowd+=weight
      pan+=weight*side(x)
      if(ride.name==='sizzler'||ride.name==='surf'||ride.name==='waltzer'){
        music=Math.max(music,near(distance,24))
      }
    }
  }
  // Bass travels further than the hats. Keep one centre channel and
  // a fixed tempo, even when the train accelerates past a loudspeaker.
  mix.pulse={level:.265+.32*music,cutoff:245+3700*music**2}
  mix.crowd={level:.074+.156*Math.min(1,crowd),pan:pan/(crowd+.18)}
}

function bonfire(mix:Mix,route:Route,d:number){
  const p=route.parts[0].point(d)
  let heat=0,pan=0
  for(const [x,z,size] of fires){
    const distance=Math.hypot(x-p.x,p.y-2,z-p.z)
    const weight=size*near(distance,5+10*size)
    heat+=weight
    pan+=weight*side(x-p.x)
  }
  // Two independent loops keep the close log snaps irregular as we
  // circle the main fire. Smaller braziers stay audible on the return.
  pan/=heat+.05
  mix.embers={level:.51*Math.min(1,heat),pan}
  mix.hearth={level:.38*Math.min(1,heat),pan}
  const shore=Math.hypot((lake.x-p.x)/lake.rx,(lake.z-p.z)/lake.rz,p.y/12)
  mix.water={level:.24*near(shore,1.35),pan:side(lake.x-p.x)}
}

export function soundscape(route:Route,position:number,speed:number):Mix{
  const district=route.parts[0].district
  const pace=Math.min(1,Math.max(0,speed/26)),volume=Math.sqrt(pace)
  const flying=position>=route.liftStart&&position<route.length-12
  const mix:Mix={breeze:{level:.135*pace**2+(flying ? .09 : 0),rate:.56+.42*pace}}
  if(district==='village'){
    if(!flying)mix.runner={level:volume*.135,rate:.58+pace*.75}
  }else{
    mix.rails={level:volume*.18,rate:.42+pace*1.05}
    if(district==='midway')midway(mix,route,position)
    if(district==='bonfire')bonfire(mix,route,position)
  }
  return mix
}
