import test from 'node:test'
import assert from 'node:assert/strict'
import {Texture,Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {waltzer,poseWaltzer} from '../src/waltzer.ts'
import {nozzle,sweepWaltzer,waltzerMist} from '../src/waltzer-show.ts'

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

test('smoke scales within one batch, with extra low mist only during the approach',()=>{
  const {mesh,update}=waltzerMist({},new Texture())
  const counts=[]
  for(const quality of [0,1,2]){
    update(.31,1,quality)
    const peak=mesh.geometry.instanceCount
    counts.push(peak)
    update(.85,1,quality)
    assert.ok(mesh.geometry.instanceCount<peak)
    update(.31,1,quality)
    assert.equal(mesh.geometry.instanceCount,peak)
  }
  assert.ok(counts[0]<counts[1]&&counts[1]<counts[2]&&counts[2]<=66)
  assert.equal(mesh.material.depthWrite,false)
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
  const {mesh}=waltzerMist({},new Texture())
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
