import * as T from 'three'
import {Kit} from './kit.ts'
import {Journey,slot,width,type Passage} from './journey.ts'
import {landscape,rideDepth} from './tiles.ts'
import {Lightmap} from './lightmap.ts'
import {rideX,rideZ,drive} from './motion.ts'
import {sizzler,poseRide,marquee} from './sizzler.ts'
import {swingBase,waveswinger,poseSwing,swingDrive,swingX,swingZ} from './waveswinger.ts'
import {train} from './train.ts'
import {christmasTrain,glitter} from './sleigh.ts'
import {clusteredLights} from './clusters.ts'
import {lightField} from './irradiance.ts'
import {glints} from './glints.ts'

function clearModels(group:T.Group){
  for(const mesh of group.children as T.InstancedMesh[]){
    mesh.geometry.dispose()
    mesh.dispose()
  }
  group.removeFromParent()
}
type Uniforms=Record<string,T.IUniform>
function tile(journey:Journey,id:number,snow:boolean,material:T.ShaderMaterial){
  const data=landscape(journey.seed,journey.get(id),snow)
  const group=new T.Group()
  data.k.finish(group,material)
  return {...data,group}
}
function lightWindow(parts:ReturnType<typeof tile>[],actors:Kit,snow:boolean,u:Uniforms){
  const kit=new Kit()
  kit.appendLights(actors)
  for(const part of parts)kit.appendLights(part.k)
  const magic=snow?glitter(kit,u):null
  const field=lightField(kit,u)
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

export function stream(seed:string,snow:boolean,material:T.ShaderMaterial,u:Uniforms){
  const journey=new Journey(seed),models=new T.Scene()
  const parts=new Map<number,ReturnType<typeof tile>>()
  const actors=new Kit(),group=new T.Group()
  actors.zone=2
  if(snow)christmasTrain(actors)
  else{
    train(actors)
    actors.joint=26
    sizzler(actors)
    marquee(actors)
    actors.joint=27
    swingBase(actors)
    waveswinger(actors)
  }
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
    const next=p.id+(p.x<0?-1:1)
    const a=p.id%2?next:p.id,b=p.id%2?p.id:next
    const ax=(a-p.id)*width-p.x,bx=(b-p.id)*width-p.x
    const az=rideDepth(journey.get(a)),bz=rideDepth(journey.get(b))
    const t=p.d/p.piece.length
    const spin=drive(a===p.id?t*96-25:-25)
    // Map section speed to the clutch coordinate. One revolution on an
    // ordinary pass, two across extended stunts.
    const revolutions=p.piece.length>90?2:1
    const speed=101*revolutions*.5*p.speed/p.piece.length
    const swing=swingDrive(b===p.id?60+t*101:60,speed)
    const angle=spin.angle*.5
    poseRide(k,angle)
    swing.angle*=.5*revolutions
    poseSwing(k,swing)
    k.joints[11].identity()
    k.joints[26].identity()
    k.joints[27].identity()
    for(const i of [1,2,3,4,11,26]){
      k.joints[i].elements[12]+=ax-rideX
      k.joints[i].elements[14]+=az-rideZ
    }
    for(let i=12;i<=22;i++){
      k.joints[i].elements[12]+=bx-swingX
      k.joints[i].elements[14]+=bz-swingZ
    }
    k.joints[27].makeTranslation(bx-swingX,0,bz-swingZ)
    u.rideCenter.value.set(ax,az)
    u.swingCenter.value.set(bx,bz)
    return {swing,power:spin.power,angle}
  }
  function dispose(){
    active?.dispose()
    clearModels(group)
    for(const part of parts.values())clearModels(part.group)
    parts.clear()
  }
  return {seed,snow,journey,update,animate,dispose}
}
