import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {waltzer,poseWaltzer} from '../src/waltzer.ts'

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
