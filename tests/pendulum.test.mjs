import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {pendulum,posePendulum} from '../src/pendulum.ts'

test('pendulum lights follow the frame, boom and spinning seats',()=>{
  const k=new Kit()
  pendulum(k)
  assert.equal(k.zone,0)
  assert.equal(k.joint,0)
  const lit=new Set()
  k.kinds.forEach((kind,i)=>{
    assert.equal(k.sources.properties[i*4+3],10)
    if(kind==='bulb')lit.add(k.sources.properties[i*4])
  })
  assert.deepEqual(lit,new Set([28,29,30]))
})

test('pendulum clears the deck and returns to the same dock after each pass',()=>{
  const k=new Kit()
  const x=26,z=-19
  posePendulum(k,x,z,0)
  const start=k.joints[30].clone()
  const pivot=new Vector3().setFromMatrixPosition(k.joints[29])
  const length=pivot.distanceTo(new Vector3().setFromMatrixPosition(start))
  const hub=new Vector3(),rim=new Vector3()
  let left=0,right=0
  for(let i=0;i<=200;i++){
    posePendulum(k,x,z,i/200)
    hub.setFromMatrixPosition(k.joints[30])
    assert.ok(Math.abs(hub.distanceTo(pivot)-length)<1e-6)
    left=Math.min(left,hub.x-x)
    right=Math.max(right,hub.x-x)
    // Sample a conservative envelope outside the seats and footlights.
    for(let j=0;j<24;j++){
      const a=Math.PI*j/12
      rim.set(3.35*Math.cos(a),-.5,3.35*Math.sin(a)).applyMatrix4(k.joints[30])
      assert.ok(rim.y>.34 && rim.y<14)
      assert.ok(Math.abs(rim.z-z)<3.8)
    }
  }
  assert.ok(left < -7.5 && right > 7.5)
  k.joints[30].elements.forEach((n,i)=>assert.ok(Math.abs(n-start.elements[i])<1e-6))
})
