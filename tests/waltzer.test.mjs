import test from 'node:test'
import assert from 'node:assert/strict'
import {Frustum,Matrix4,Texture,Vector2,Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {waltzer,poseWaltzer} from '../src/waltzer.ts'
import {rideSmoke,smokeLights} from '../src/ride-smoke.ts'
import {centre,districts,stops} from '../src/tour.ts'
import {nozzle,sweepWaltzer} from '../src/waltzer-show.ts'

test('the Waltzer borrows only the show lamps and replays the same beams at the same distance',()=>{
  const k=new Kit()
  poseWaltzer(k,-3,-14,.32,true)
  const slots=()=>({value:[new Vector3(1,2,3),new Vector3(1,1,1),new Vector3(1,1,1)]})
  const u={spotPos:slots(),spotDir:slots(),spotColor:slots()}
  const show=t=>sweepWaltzer(u,k.joints[31],t)
  assert.equal(show(0),0)
  assert.equal(show(.045),0)
  assert.equal(u.spotColor.value[1].length(),0)
  assert.equal(show(.32),1)
  for(const i of [1,2]){
    const p=new Vector3(-3+(i===1?-1:1)*nozzle.x,nozzle.y,-14+nozzle.z)
    assert.ok(p.distanceTo(u.spotPos.value[i])<1e-6)
    assert.ok(Math.abs(u.spotDir.value[i].length()-1)<1e-6)
  }
  const first=u.spotDir.value[1].clone()
  show(.56)
  assert.ok(first.distanceTo(u.spotDir.value[1])>.1)
  assert.equal(show(1.2),0)
  show(.32)
  assert.deepEqual(first,u.spotDir.value[1])
  for(const slot of Object.values(u))assert.deepEqual(slot.value[0].toArray(),[1,2,3])
})

function smokeRig(){
  const u={
    viewToWorld:{value:new Matrix4().makeTranslation(0,55,90)},
    surfaceOrigin:{value:new Vector2()},power:{value:0},swingPower:{value:0},
    shows:{value:Array.from({length:5},()=>new Vector2())}
  }
  const {mesh,update}=rideSmoke(u,new Texture())
  const view=new Frustum().setFromProjectionMatrix(new Matrix4().makeOrthographic(-100,100,100,-100,-100,100))
  return {mesh,u,view,update:(distance,quality)=>update(distance,quality,view)}
}

const smokeRides=new Set(['sizzler','surf','pendulum'])
test('only the three smoke shows follow the ride power, move with the park and replay exactly',()=>{
  const {mesh,u,view,update}=smokeRig()
  const {source,count,clock}=mesh.material.uniforms
  assert.equal(update(0,2),false)
  const snapshot=()=>[clock.value,...source.value.slice(0,mesh.geometry.instanceCount/count.value).flatMap(p=>p.toArray())]
  let rides=0
  for(const [i,district] of districts(false).entries()){
    const origin=centre(false,i)
    for(const ride of stops(district)){
      const set=v=>{
        if(ride.zone===3)u.power.value=v
        else if(ride.zone===9)u.swingPower.value=v
        else u.shows.value[ride.zone-10].y=v
      }
      set(1)
      u.surfaceOrigin.value.set(origin.x+ride.x,origin.z+ride.z)
      if(!smokeRides.has(ride.name)){
        assert.equal(update(70,2),false,ride.name)
        set(0)
        continue
      }
      assert.equal(update(70,2),true)
      assert.equal(mesh.geometry.instanceCount,6*count.value)
      const first=snapshot()
      for(const p of source.value.slice(0,6))assert.ok(Math.hypot(p.x,p.z)<12&&p.w>0)
      u.surfaceOrigin.value.x+=9
      update(99,2)
      assert.notDeepEqual(snapshot(),first)
      u.surfaceOrigin.value.x-=9
      update(70,2)
      assert.deepEqual(snapshot(),first)
      set(0)
      assert.equal(update(0,2),false)
      rides++
    }
  }
  assert.equal(rides,3)
  u.power.value=1
  view.setFromProjectionMatrix(new Matrix4().makeOrthographic(500,600,100,-100,-100,100))
  assert.equal(update(14,2),false)
  assert.equal(mesh.geometry.instanceCount,0)
})

test('the wheel, Waltzer and swing stay clear while active smoke rigs scale with quality',()=>{
  const {mesh,u,update}=smokeRig()
  u.shows.value[1].set(1.5,1)
  u.shows.value[4].set(1.5,1)
  u.swingPower.value=1
  assert.equal(update(450,2),false)
  u.power.value=1
  const counts=[]
  for(const quality of [0,1,2]){
    update(450,quality)
    counts.push(mesh.geometry.instanceCount)
  }
  assert.deepEqual(counts,[24,54,78])
  assert.equal(mesh.material.depthWrite,false)
  u.power.value=u.swingPower.value=1
  for(const show of u.shows.value)show.y=1
  update(450,2)
  assert.equal(mesh.geometry.instanceCount,3*counts[2])
})

test('each new smoke rig has paired platform lights with the correct activation zone',()=>{
  const kit=new Kit()
  for(const district of districts(false))for(const ride of stops(district)){
    const start=kit.kinds.length
    smokeLights(kit,ride)
    assert.equal(kit.zone,0)
    assert.equal(kit.kinds.length-start,smokeRides.has(ride.name)?2:0)
    for(let i=start;i<kit.kinds.length;i++){
      assert.equal(kit.kinds[i],'area')
      assert.equal(kit.sources.properties[4*i+3],ride.zone)
    }
  }
})

test('Waltzer lights chase around the track, hub and all ten cars',()=>{
  const k=new Kit()
  waltzer(k)
  assert.equal(k.zone,0)
  assert.equal(k.joint,0)
  const lit=new Set()
  k.kinds.forEach((kind,i)=>{
    const [joint,,phase,zone]=k.sources.properties.slice(i*4,i*4+4)
    assert.equal(zone,11)
    if(kind==='bulb'){
      assert.ok(phase>=0&&phase<2*Math.PI)
      lit.add(joint)
    }
  })
  assert.deepEqual([...lit],Array.from({length:12},(_,i)=>31+i))
})

test('Waltzer car axles stay normal to the hills and return to their docks',()=>{
  const k=new Kit(),x=-8,z=-21
  poseWaltzer(k,x,z,0)
  const cars=k.joints.slice(33,43),start=cars.map(m=>m.clone())
  const previous=new Vector3(),next=new Vector3(),normal=new Vector3()
  for(let i=1;i<100;i++){
    const t=i/100
    poseWaltzer(k,x,z,t-.00001)
    const before=cars.map(m=>new Vector3().setFromMatrixPosition(m))
    poseWaltzer(k,x,z,t+.00001)
    const after=cars.map(m=>new Vector3().setFromMatrixPosition(m))
    poseWaltzer(k,x,z,t)
    cars.forEach((m,j)=>{
      const tangent=next.copy(after[j]).sub(before[j]).normalize()
      normal.setFromMatrixColumn(m,1)
      assert.ok(Math.abs(tangent.dot(normal))<1e-5)
      const p=previous.setFromMatrixPosition(m)
      assert.ok(Math.abs(Math.hypot(p.x-x,p.z-z)-5.92)<1e-6)
      assert.ok(Math.abs(m.determinant()-1)<1e-7)
    })
  }
  poseWaltzer(k,x,z,1)
  assert.deepEqual(cars,start)
})

test('the smoke mesh covers the entire puff with less transparent overdraw',()=>{
  const {mesh}=rideSmoke({},new Texture())
  const {index,attributes:{position:p}}=mesh.geometry
  let area=0
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i),b=index.getX(i+1)
    const cross=p.getX(a)*p.getY(b)-p.getX(b)*p.getY(a)
    const edge=Math.hypot(p.getX(a)-p.getX(b),p.getY(a)-p.getY(b))
    // Every outer edge lies outside or tangent to the unit circle.
    assert.ok(cross/edge>=1-1e-6)
    area+=cross*.5
  }
  assert.ok(area>=Math.PI&&area<4*.84)
})
