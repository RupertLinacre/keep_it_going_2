import {listener,bearing,type Listener} from './listener.ts'
import {lake} from './bonfire-route.ts'
import {leadOffset} from './train.ts'
import {fireScore,fires} from './fire-score.ts'
import type {Route} from './ride-cues.ts'
import {stops} from './tour.ts'

export type Texture='runner'|'breeze'|'rails'|'pulse'|'crowd'|'hearth'|'embers'|'water'|
  'dive'|'canopy'|'grove'|'spin'|'fountain'
export type Layer={level:number,rate?:number,pan?:number,cutoff?:number}
export type Mix=Partial<Record<Texture,Layer>>

// Approach gently, then fall away quickly beyond the attraction.
const near=(distance:number,radius:number)=>1/(1+(distance/radius)**4)

function smooth(x:number,from:number,to:number){
  const t=Math.min(1,Math.max(0,(x-from)/(to-from)))
  return t*t*(3-2*t)
}

function midway(mix:Mix,route:Route,d:number,p:Listener){
  // Section coordinates are local. Listen across the joins so a sound
  // system on the next plot can be heard before we round the bend.
  let part=route.parts[0]
  for(part of route.parts){
    if(d<=part.length)break
    d-=part.length
  }
  let music=0,crowd=0,pan=0,spin=0,spinPan=0
  for(const area of route.parts){
    for(const ride of stops(area.district??'tunnel')){
      const x=ride.x+area.origin.x-p.x,z=ride.z+area.origin.z-p.z
      const distance=Math.sqrt(x*x+(p.y-2)**2+z*z)
      const side=bearing(p,x,2-p.y,z)
      const weight=near(distance,19)
      crowd+=weight
      pan+=weight*side
      if(ride.name==='sizzler'||ride.name==='swing'||ride.name==='waltzer'){
        const motor=near(distance,16)
        spinPan+=motor*side
        spin+=motor
      }
      if(ride.name==='sizzler'||ride.name==='surf'||ride.name==='waltzer'){
        music=Math.max(music,near(distance,24))
      }
    }
  }
  // Bass travels further than the hats. Keep one centre channel and
  // a fixed tempo, even when the train accelerates past a loudspeaker.
  mix.pulse={level:.265+.32*music,cutoff:245+3700*music**2}
  mix.crowd={level:.07+.14*Math.min(1,crowd),pan:pan/(crowd+.18)}
  mix.spin={level:.145*Math.min(1,spin),pan:spinPan/(spin+.1),rate:.79+.28*Math.min(1,spin)}
  // The first and last jets sit one outlet spacing inside the wheel loop.
  const wheel=part.feature
  let jets=0
  if(wheel?.name==='wheel'){
    const step=(wheel.exit-wheel.entry)/24,front=d+leadOffset
    jets=smooth(front-wheel.entry-step,0,2)*(1-smooth(front-wheel.exit+step,7,15))
  }
  mix.fountain={level:.112*jets,rate:1.12}
}

// Each pair of nozzles opens together. Take the strongest active jet
// instead of stacking hundreds of identical hisses on the same frame.
const fountains=new WeakMap<Route,ReturnType<typeof fireScore>>()
function spray(route:Route,time:number){
  let jets=fountains.get(route)
  if(!jets){
    jets=fireScore(route.parts[0]).filter((e,i,all)=>e.type!=='shell'&&e.time!==all[i-1]?.time)
    fountains.set(route,jets)
  }
  let level=0
  for(const jet of jets){
    if(jet.time>time)break
    const age=time-jet.time
    const life=jet.type==='wheel'?13:jet.type==='shower'?1.65:2.45
    if(age>=life)continue
    const intensity=jet.type==='wheel' ? .127 : jet.type==='flare' ? .083 : .055
    level=Math.max(level,intensity*(1-smooth(age/life,.18,1)))
  }
  return level
}

function bonfire(mix:Mix,route:Route,d:number,p:Listener){
  let heat=0,pan=0
  for(const [x,z,size] of fires){
    const distance=Math.hypot(x-p.x,p.y-2,z-p.z)
    const weight=size*near(distance,5+10*size)
    heat+=weight
    pan+=weight*bearing(p,x-p.x,2-p.y,z-p.z)
  }
  // Two independent loops keep the close log snaps irregular as we
  // circle the main fire. Smaller braziers stay audible on the return.
  pan/=heat+.05
  mix.embers={level:.51*Math.min(1,heat),pan}
  mix.hearth={level:.38*Math.min(1,heat),pan}
  mix.fountain={level:spray(route,route.timeAt(d)),rate:.9}
  const shore=Math.hypot((lake.x-p.x)/lake.rx,(lake.z-p.z)/lake.rz,p.y/12)
  mix.water={level:.24*near(shore,1.35),pan:bearing(p,lake.x-p.x,-p.y,lake.z-p.z)}
}

export function soundscape(route:Route,position:number,speed:number,ear=listener(route,position)):Mix{
  const district=route.parts[0].district
  const pace=Math.min(1,Math.max(0,speed/26)),volume=Math.sqrt(pace)
  const flying=position>=route.liftStart&&position<route.length-12
  const grade=route.grade(position+speed*.06)
  const descent=grade==='lift'?0:smooth(-grade,.31,.88)
  const mix:Mix={
    breeze:{level:.106*pace**2+(flying ? .09 : 0),rate:.56+.42*pace},
    dive:{level:.31*descent*smooth(speed,8,22),rate:.69+.53*pace},
  }
  if(district==='village'){
    const [village,tree]=route.parts
    const cave=near(position-village.length-tree.crossings!.cave,13)
    const flight=smooth(position-route.liftStart,-8,0)*(1-smooth(position-route.length,-12,-4))
    mix.grove={level:(.14+.06*volume)*(1-.8*cave)*(1-.85*flight),pan:-.24}
    mix.breeze!.level*=1-.76*cave
    if(!flying)mix.runner={level:volume*.113*(1-flight)*(1-.48*cave),rate:.58+pace*.75}
  }else{
    mix.rails={level:volume*.18,rate:.42+pace*1.05}
    if(district==='midway')midway(mix,route,position,ear)
    if(district==='bonfire')bonfire(mix,route,position,ear)
  }
  return mix
}

export function textures(mix:Mix){return Object.keys(mix) as Texture[]}

// A single, continuous passage through two joined half-stations. Carry
// the neighbouring soundscape across the seam for about one second on
// either side at cruising speed, even if we slow down under the roof.
export function passage(route:Route,d:number,speed:number,previous?:Route,next?:Route,ear=listener(route,d)):Mix{
  const here=soundscape(route,d,speed,ear)
  const entering=d<24&&previous,leaving=route.length-d<24&&next
  const other=entering||leaving
  const edge=entering?d:route.length-d
  const roof=other?1-smooth(edge,4.47-leadOffset,4.47+leadOffset):0
  if(other){
    const beyond=soundscape(other,entering?other.length:0,speed)
    const angle=(1-smooth(edge,-24,24))*Math.PI/2
    const a=Math.cos(angle),b=Math.sin(angle),open=1-.65*roof
    for(const name of textures({...here,...beyond})){
      const x=here[name],y=beyond[name]
      // A shared layer (such as rails) keeps running on a single source.
      const layer=x&&y?{
        level:Math.hypot(a*x.level,b*y.level),
        rate:(x.rate??1)*a*a+(y.rate??1)*b*b,
      }:x?{...x,level:x.level*a}:{...y!,level:y!.level*b}
      if(name!=='rails')layer.level*=open
      if(layer.cutoff)layer.cutoff=180+(layer.cutoff-180)*smooth(name in here?edge:-edge,-6,24)
      here[name]=layer
    }
  }
  here.canopy={level:.35*roof*Math.min(1,speed/14),rate:.55+.029*speed}
  return here
}
