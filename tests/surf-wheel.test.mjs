import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {poseSurf} from '../src/surf.ts'
import {poseWheel} from '../src/wheel.ts'

const up=new Vector3(0,1,0)

test('both Miami Surf crank pins stay aligned with the level bench through the reversal',()=>{
  const k=new Kit()
  poseSurf(k,8,-9,0)
  const start=k.joints[10].clone()
  let left=Infinity,right=-Infinity
  for(let i=0;i<=200;i++){
    poseSurf(k,8,-9,i/200)
    const bench=k.joints[10]
    assert.ok(new Vector3().setFromMatrixColumn(bench,1).equals(up))
    for(const s of [-1,1]){
      const pin=new Vector3(0,-3.42,1.54).applyMatrix4(k.joints[s<0?48:49])
      const bearing=new Vector3(s*4.05,0,0).applyMatrix4(bench)
      assert.ok(pin.distanceTo(bearing)<1e-6)
    }
    left=Math.min(left,bench.elements[12])
    right=Math.max(right,bench.elements[12])
    assert.ok(bench.elements[13]>1.6)
    if(i===100)assert.ok(bench.elements[13]>8.5)
  }
  assert.ok(right-left>6.8)
  assert.deepEqual(k.joints[10],start)
})

test('wheel pods stay on their axles, invert independently and return upright',()=>{
  const k=new Kit()
  poseWheel(k,-6,-10,0)
  const pods=k.joints.slice(51,59),start=pods.map(m=>m.clone())
  const flipped=new Set()
  let mixed=false
  for(let step=0;step<=400;step++){
    poseWheel(k,-6,-10,step/400)
    let upright=false,inverted=false
    pods.forEach((m,i)=>{
      const a=i*Math.PI/4
      const pin=new Vector3(5.83*Math.sin(a),-5.83*Math.cos(a),0).applyMatrix4(k.joints[50])
      const center=new Vector3().setFromMatrixPosition(m)
      assert.ok(pin.distanceTo(center)<1e-6)
      assert.ok(center.y-1.7>.43)
      const y=new Vector3().setFromMatrixColumn(m,1).dot(up)
      if(y<-.94){inverted=true;flipped.add(i)}
      if(y>.94)upright=true
    })
    if(inverted&&upright)mixed=true
  }
  assert.ok(mixed)
  assert.equal(flipped.size,8)
  pods.forEach((m,i)=>m.elements.forEach((v,j)=>assert.ok(Math.abs(v-start[i].elements[j])<1e-6)))
})
