import * as T from 'three'
import {Kit} from './kit.ts'
import {Journey,slot,width,type Passage} from './journey.ts'
import {landscape,attraction} from './tiles.ts'
import {Lightmap} from './lightmap.ts'
import {rideX,rideZ,drive} from './motion.ts'
import {sizzler,poseRide,marquee} from './sizzler.ts'
import {swingBase,waveswinger,poseSwing,spiralDrive,swingDrive,swingX,swingZ} from './waveswinger.ts'
import {surf,poseSurf} from './surf.ts'
import {wheel,poseWheel,wheelProgress,wheelTurn} from './wheel.ts'
import {pendulum,posePendulum} from './pendulum.ts'
import {waltzer,poseWaltzer} from './waltzer.ts'
import {helter,poseHelter} from './helter.ts'
import {train} from './train.ts'
import {christmasTrain,glitter} from './sleigh.ts'
import {reindeer,poseReindeer} from './reindeer.ts'
import {clusteredLights} from './clusters.ts'
import {lightField} from './irradiance.ts'
import {glints} from './glints.ts'
import {stops} from './tour.ts'

function clearModels(group:T.Group){
  for(const mesh of group.children as T.InstancedMesh[]){
    mesh.geometry.dispose()
    mesh.dispose()
  }
  group.removeFromParent()
}
type Uniforms=Record<string,T.IUniform>
function tile(journey:Journey,id:number,snow:boolean,material:T.ShaderMaterial){
  const section=journey.get(id)
  const data=landscape(journey.seed,section,snow)
  const rides=snow?[]:section.district?stops(section.district):[{...attraction(section),start:0,end:1}]
  const {k}=data
  // The takeoff tile stays in the window through the landing. Batch
  // the team once so there is no handoff of animals at the crest.
  if(section.flight==='takeoff')reindeer(k)
  // Batch each attraction with its scenery so its meshes and light sources
  // enter and leave the rolling window together.
  for(const ride of rides){
    k.joint=slot(id)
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
  const group=new T.Group()
  k.finish(group,material)
  return {...data,group,rides,tall:section.boost,team:section.flight==='takeoff'}
}
function lightWindow(parts:ReturnType<typeof tile>[],actors:Kit,snow:boolean,u:Uniforms){
  const kit=new Kit()
  kit.appendLights(actors)
  for(const part of parts)kit.appendLights(part.k)
  const magic=snow?glitter(kit,u):null
  const field=lightField(kit,u,parts.some(p=>p.tall))
  const clusters=clusteredLights(kit,field.mesh.geometry,u)
  const stars=glints(kit,u)
  const baked=Lightmap.join(parts.map(p=>p.map))
  function dispose(){
    for(const mesh of [stars,field.mesh,clusters.mesh,magic?.mesh]){
      mesh?.geometry.dispose()
      mesh?.material.dispose()
    }
    field.volume.dispose()
    clusters.lights.dispose()
    clusters.ordered.dispose()
    clusters.gather.dispose()
    clusters.grid.table.dispose()
    clusters.grid.list.dispose()
    baked.dispose()
  }
  return {kit,field,stars,clusters,magic,baked,direct:null,dispose}
}

export function stream(seed:string,snow:boolean,material:T.ShaderMaterial,u:Uniforms,tour=false){
  const journey=new Journey(seed,!snow,tour),models=new T.Scene()
  const riders=new T.Vector4()
  const parts=new Map<number,ReturnType<typeof tile>>()
  const actors=new Kit(),group=new T.Group()
  actors.zone=2
  if(snow)christmasTrain(actors)
  else train(actors)
  actors.finish(group,material)
  models.add(group)
  let active:ReturnType<typeof lightWindow>|undefined,center=NaN
  function ensure(id:number){
    if(!parts.has(id))parts.set(id,tile(journey,id,snow,material))
    return parts.get(id)!
  }
  function update(p:Passage){
    if(!active||center!==p.id){
      center=p.id
      active?.dispose()
      for(const [id,part] of parts)if(Math.abs(id-center)>1){
        clearModels(part.group)
        parts.delete(id)
      }
      const window=[-1,0,1].map(i=>ensure(center+i))
      for(const part of window)if(!part.group.parent)models.add(part.group)
      active=lightWindow(window,actors,snow,u)
    }
    // Prepare the incoming geometry while it is still beyond the camera.
    if(p.d>p.piece.length*.55)ensure(center+2)
    const k=active.kit
    for(let i=-1;i<=1;i++){
      const id=center+i, offset=width*i-p.x
      k.joints[slot(id)].makeTranslation(offset,0,0)
      const part=parts.get(id)!
      if(snow){
        if(part.team)poseReindeer(k,p)
        const stacks=u.stacks.value as T.Vector3[]
        part.stacks.forEach((pos,j)=>{
          const v=stacks[(slot(id)-23)*7+j]
          v.copy(pos);v.x+=offset
        })
        for(let j=part.stacks.length;j<7;j++)stacks[(slot(id)-23)*7+j].set(0,-100,0)
      }
    }
    return {...active,models}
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
    const t=progressFor(current)
    const spin=drive(current.name==='sizzler'?t*96-25:-25)
    const angle=spin.angle*.5
    const swing=feature?.name==='swing'?spiralDrive(p.d,p.speed,feature.entry,feature.exit):swingDrive(60,0)
    let wheelDistance=Infinity
    u.rideCenter.value.set(-200,0)
    u.swingCenter.value.set(-200,0)
    for(let i=-1;i<=1;i++){
      for(const ride of parts.get(p.id+i)!.rides){
        const {name,z}=ride
        const x=i*width-p.x+ride.x
        const progress=i===0?progressFor(ride):i<0?1:0
        switch(name){
          case 'surf':poseSurf(k,x,z,progress);break
          case 'wheel':
            wheelDistance=Math.abs(x)
            poseWheel(k,x,z,progress)
            break
          case 'pendulum':posePendulum(k,x,z,progress);break
          case 'waltzer':poseWaltzer(k,x,z,progress);break
          case 'helter':poseHelter(k,x,z,progress,riders);break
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
    const gain=T.MathUtils.smoothstep(Math.min(fraction-current.start,current.end-fraction)/(current.end-current.start),0,.2)
    return {swing,power:spin.power,angle,current,wheelDistance,t:current.name==='wheel'?wheelTurn(t):t,gain,riders}
  }
  function dispose(){
    active?.dispose()
    clearModels(group)
    for(const part of parts.values())clearModels(part.group)
    parts.clear()
  }
  return {seed,snow,journey,update,animate,dispose}
}
