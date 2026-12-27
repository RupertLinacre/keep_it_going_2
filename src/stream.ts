import {poseSkaters} from './snow-lanes.ts'
import * as T from 'three'
import {poseVillage} from './winter-landmarks.ts'
import {poseClock} from './clock-tower.ts'
import {Kit,SceneBounds} from './kit.ts'
import {Journey,type Passage} from './journey.ts'
import type {VillageFir} from './tour-scenery.ts'
import {landscape,attraction} from './tiles.ts'
import {Lightmap} from './lightmap.ts'
import {rideX,rideZ,drive} from './motion.ts'
import {sizzler,poseRide,marquee} from './sizzler.ts'
import {swingBase,waveswinger,poseSwing,spiralDrive,swingDrive,swingX,swingZ} from './waveswinger.ts'
import {surf,poseSurf} from './surf.ts'
import {wheel,poseWheel,wheelProgress,wheelTurn} from './wheel.ts'
import {pendulum,posePendulum} from './pendulum.ts'
import {loopFountains} from './loop-sparks.ts'
import {smokeLights} from './ride-smoke.ts'
import {waltzer,poseWaltzer} from './waltzer.ts'
import {helter,poseHelter} from './helter.ts'
import {pinwheel} from './bonfire-route.ts'
import {wheelAngle} from './fire-score.ts'
import {train,leadOffset} from './train.ts'
import {christmasTrain,glitter} from './sleigh.ts'
import {reindeer,poseReindeer} from './reindeer.ts'
import {clusteredLights} from './clusters.ts'
import {lanternFestival} from './lanterns.ts'
import {lightField} from './irradiance.ts'
import {glints} from './glints.ts'
import {districts,stops} from './tour.ts'

function clearModels(group:T.Group){
  for(const mesh of group.children as T.InstancedMesh[]){
    mesh.geometry.dispose()
    mesh.dispose()
  }
  group.removeFromParent()
}
type Uniforms=Record<string,T.IUniform>
function tile(journey:Journey,id:number,snow:boolean,material:T.ShaderMaterial,map?:Lightmap,bounds?:SceneBounds,decorate?:VillageFir|null){
  const section=journey.get(id)
  const layout=journey.tour?districts(snow,journey.seed).map((_,j)=>journey.get(j)):[]
  const data=landscape(journey.seed,section,snow,map,layout,decorate)
  const rides=snow?[]:section.district?stops(section.district):[{...attraction(section),start:0,end:1,offset:0}]
  const {k}=data
  // The takeoff tile stays in the window through the landing. Batch
  // the team once so there is no handoff of animals at the crest.
  if(section.flight==='takeoff')reindeer(k)
  // Batch each attraction with its scenery so its meshes and light sources
  // enter and leave the rolling window together.
  for(const ride of rides){
    k.joint=section.joint
    switch(ride.name){
      case 'surf':surf(k,ride.x,ride.z);break
      case 'wheel':wheel(k,ride.x,ride.z);break
      case 'pendulum':pendulum(k);break
      case 'waltzer':waltzer(k);break
      case 'helter':helter(k);break
      case 'sizzler':k.joint=26;sizzler(k);marquee(k);break
      case 'swing':k.joint=27;swingBase(k);waveswinger(k);break
    }
  }
  // Append after the ride bulbs so their twinkle seeds stay stable.
  k.joint=section.joint
  if(!snow&&section.district){
    for(const ride of stops(section.district))smokeLights(k,ride)
  }
  const fountains=loopFountains(k,section)
  const group=new T.Group()
  k.finish(group,material,bounds,section.joint)
  return {...data,section,group,rides,fountains,tall:section.boost,team:section.flight==='takeoff'}
}
function lightWindow(models:T.Scene,parts:ReturnType<typeof tile>[],actors:Kit,snow:boolean,u:Uniforms){
  const kit=new Kit()
  kit.appendLights(actors)
  for(const part of parts)kit.appendLights(part.k)
  const magic=snow?glitter(kit,u):null
  const tree=parts.find(p=>p.section.district==='tree')
  const lanterns=tree?lanternFestival(kit,tree.section):null
  const field=lightField(kit,u,parts.some(p=>p.tall))
  // Preloaded worlds use the compiled lamp profiles from their first
  // frame. Build the large fallback grid only if a draw actually needs it.
  let clusters:ReturnType<typeof clusteredLights>|undefined
  const stars=glints(kit,u)
  const windows=parts[0].map.windowTexture()
  const pavement=parts[0].map.pavementTexture()
  const baked=parts[0].section.district?parts[0].map.texture():Lightmap.join(parts.map(p=>p.map))
  function dispose(){
    for(const mesh of [stars,field.mesh,clusters?.mesh,magic?.mesh,lanterns?.mesh]){
      mesh?.geometry.dispose()
      mesh?.material.dispose()
    }
    field.fast.material.dispose()
    field.diffuse.geometry.dispose()
    field.volume.dispose()
    clusters?.lights.dispose()
    clusters?.ordered.dispose()
    clusters?.gather.dispose()
    clusters?.grid.table.dispose()
    clusters?.grid.list.dispose()
    windows?.dispose()
    pavement?.dispose()
    baked.dispose()
  }
  return {
    kit,field,stars,magic,lanterns,baked,pavement,windows,direct:null,dispose,models,fountains:parts[0].fountains,
    get clusters(){return clusters??=clusteredLights(kit,field.mesh.geometry,u)}
  }
}

export function stream(seed:string,snow:boolean,material:T.ShaderMaterial,u:Uniforms,tour=false,decorate?:VillageFir|null){
  const journey=new Journey(seed,!snow,tour),models=new T.Scene()
  const riders=new T.Vector4()
  // Light chases for the five stage rides have independent clocks.
  const shows=Array.from({length:5},()=>new T.Vector2())
  const parts=new Map<number,ReturnType<typeof tile>>()
  const actors=new Kit(),group=new T.Group()
  actors.zone=2
  if(snow)christmasTrain(actors)
  else train(actors)
  const bounds=tour?new SceneBounds():undefined
  // Called before Three builds the draw list for each shadow, reflection
  // and camera pass, after updating that view's matrices.
  if(bounds)models.onBeforeRender=(_renderer,_scene,camera)=>bounds.cull(camera)
  actors.finish(group,material,bounds)
  models.add(group)
  let active:ReturnType<typeof lightWindow>|undefined,center=NaN
  // All parts of a tabletop can be visible on a return pass. Keep them
  // together with a single ground map for the duration of this world.
  const map=tour?new Lightmap(144,10,128):undefined
  let window:ReturnType<typeof tile>[]=[]
  function ensure(id:number){
    if(!parts.has(id))parts.set(id,tile(journey,id,snow,material,map,bounds,decorate))
    return parts.get(id)!
  }
  function update(p:Passage){
    if(!active||(!tour&&center!==p.id)){
      center=p.id
      active?.dispose()
      for(const [id,part] of parts)if(Math.abs(id-center)>1){
        clearModels(part.group)
        parts.delete(id)
      }
      window=tour?districts(snow,journey.seed).map((_,j)=>ensure(j)):[-1,0,1].map(i=>ensure(center+i))
      for(const part of window)if(!part.group.parent)models.add(part.group)
      active=lightWindow(models,window,actors,snow,u)
    }
    // Prepare the incoming geometry while it is still beyond the camera.
    if(!tour&&p.d>p.piece.length*.55)ensure(center+2)
    const k=active.kit
    let chimney=0
    for(const part of window){
      const {origin}=part.section
      const offset=origin.x-p.piece.origin.x-p.x
      const depth=origin.z-p.piece.origin.z-p.z
      k.joints[part.section.joint].makeTranslation(offset,0,depth)
      if(part.section.cues){
        const age=p.seconds-part.section.timeAt(part.section.cues.wheel-12-leadOffset)
        k.joints[12].makeRotationZ(wheelAngle(age)).setPosition(pinwheel.x+offset,pinwheel.y,pinwheel.z+depth)
      }
      if(snow){
        if(part.team)poseReindeer(k,p)
        if(part.section.district==='tree'){
          const descent=p.winter?.descent??(p.id<part.section.id?-1:1)
          poseVillage(k,offset-origin.x,depth-origin.z,p.metres,descent)
        }
        if(part.section.district==='village'){
          poseClock(k,offset,depth,p.metres)
          poseSkaters(k,offset,depth-origin.z,p.metres)
        }
        const stacks=u.stacks.value as T.Vector3[]
        for(const pos of part.stacks){
          if(chimney>=stacks.length)break
          const v=stacks[chimney++]
          v.copy(pos);v.x+=offset;v.z+=depth
        }
      }
    }
    if(snow){
      const stacks=u.stacks.value as T.Vector3[]
      while(chimney<stacks.length)stacks[chimney++].set(0,-100,0)
    }
    active.fountains=parts.get(p.id)!.fountains
    return active
  }
  // Each attraction has its own local frame and clutch. Pass distance
  // advances monotonically even when world X reverses in a loop.
  function animate(p:Passage,k:Kit){
    const rides=parts.get(p.id)!.rides
    const fraction=p.d/p.piece.length
    const current=rides.find(r=>fraction<r.end)??rides.at(-1)!
    const feature=p.piece.feature
    const progressFor=(ride:typeof current)=>ride.name==='wheel'&&feature?.name==='wheel'?
      wheelProgress(p.d,feature.entry,feature.exit):T.MathUtils.clamp((fraction-ride.start)/(ride.end-ride.start),0,1)
    const gain=T.MathUtils.smoothstep(Math.min(fraction-current.start,current.end-fraction)/(current.end-current.start),0,.2)
    const t=progressFor(current)
    const spin=drive(tour?p.metres-25:current.name==='sizzler'?t*96-25:-25,tour)
    const angle=spin.angle*.5
    const swing=feature?.name==='swing'?spiralDrive(p.d,p.speed,feature.entry,feature.exit,tour):swingDrive(60,0)
    let wheelDistance=Infinity
    u.rideCenter.value.set(-200,0)
    u.swingCenter.value.set(-200,0)
    let start=0
    for(const show of shows)show.set(0,0)
    for(const part of window){
      const i=part.section.id-p.id
      const d=p.metres-start
      start+=part.section.length
      for(const ride of part.rides){
        const {name}=ride
        const x=part.section.origin.x-p.piece.origin.x-p.x+ride.x
        const z=part.section.origin.z-p.piece.origin.z-p.z+ride.z
        // Absolute distance since the approach gives the same moving
        // park on a seek, a replay or a change in playback speed.
        const age=Math.max(0,d-part.section.length*ride.start-ride.offset)
        let progress=i===0?progressFor(ride):i<0?1:0
        if(tour){
          const loop=part.section.feature
          if(name==='wheel'&&loop)progress=Math.max(0,.1+.8*(d-loop.entry)/(loop.exit-loop.entry))
          else if(name==='surf')progress=(age/52)%1
          else progress=age/(name==='waltzer'?50:name==='helter'?56:63)
        }
        if(ride.zone>=10){
          const phase=name==='wheel'?wheelTurn(progress,tour):progress
          shows[ride.zone-10].set(phase,tour?T.MathUtils.smoothstep(age,0,10):i===0?gain:0)
        }
        switch(name){
          case 'surf':poseSurf(k,x,z,progress);break
          case 'wheel':
            wheelDistance=Math.abs(x)
            poseWheel(k,x,z,progress,tour)
            break
          case 'pendulum':posePendulum(k,x,z,progress,tour);break
          case 'waltzer':poseWaltzer(k,x,z,progress,tour);break
          case 'helter':poseHelter(k,x,z,progress,riders,tour);break
          case 'sizzler':
            poseRide(k,angle)
            k.joints[11].makeTranslation(x-rideX,0,z-rideZ)
            k.joints[26].copy(k.joints[11])
            for(let j=1;j<=4;j++)k.joints[j].premultiply(k.joints[26])
            u.rideCenter.value.set(x,z)
            break
          case 'swing':
            poseSwing(k,swing)
            k.joints[27].makeTranslation(x-swingX,0,z-swingZ)
            for(let j=12;j<=22;j++)k.joints[j].premultiply(k.joints[27])
            u.swingCenter.value.set(x,z)
            break
        }
      }
    }
    return {shows,swing,power:spin.power,angle,current,wheelDistance,t:current.name==='wheel'?wheelTurn(t):t,gain,riders}
  }
  function dispose(){
    active?.dispose()
    clearModels(group)
    for(const part of parts.values())clearModels(part.group)
    parts.clear()
  }
  return {seed,snow,decorate,journey,update,animate,bounds,dispose}
}
