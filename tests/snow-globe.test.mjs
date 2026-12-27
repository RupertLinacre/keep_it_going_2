import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Kit} from '../src/kit.ts'
import {globe} from '../src/tour.ts'
import {Lightmap} from '../src/lightmap.ts'
import {poseVillage,snowGlobe} from '../src/winter-landmarks.ts'

function model(){
  const kit=new Kit(),map=new Lightmap(2,1,2),scene=new T.Group()
  map.offset.set(globe.x,0,globe.z)
  kit.zone=4
  kit.joint=24
  snowGlobe(kit,map)
  assert.equal(kit.joint,24)
  kit.finish(scene,new T.ShaderMaterial())
  const points=new Map(),m=new T.Matrix4()
  for(const mesh of scene.children){
    const {position,info}=mesh.geometry.attributes
    for(let i=0;i<mesh.count;i++){
      const joint=info.getX(i)
      if(!points.has(joint))points.set(joint,[])
      mesh.getMatrixAt(i,m)
      for(let j=0;j<position.count;j++){
        points.get(joint).push(new T.Vector3().fromBufferAttribute(position,j).applyMatrix4(m))
      }
    }
  }
  return {kit,points}
}

test('Santa, his trail and the moving toys stay inside the glass throughout the descent',()=>{
  const {kit,points}=model()
  const centre=new T.Vector3(0,globe.y,0),p=new T.Vector3()
  // Include a complete pre-arrival orbit and the stationary landing.
  for(let step=-72;step<=102;step++){
    poseVillage(kit,-globe.x,-globe.z,step,step/100)
    for(const joint of [1,2,3,4,11]){
      let max=0
      for(const local of points.get(joint)){
        p.copy(local).applyMatrix4(kit.joints[joint])
        max=Math.max(max,p.distanceToSquared(centre))
      }
      assert.ok(max<globe.radius**2,'joint '+joint+' at '+step)
    }
  }
})

test('Santa turns above the rooftops and lands on the snow as the railway levels out',()=>{
  const {kit,points}=model()
  const p=new T.Vector3(),last=new T.Vector3()
  // A height map of the actual town catches low passes through a roof
  // or treetop and makes sure the last glide has a clear landing lane.
  const cell=(x,z)=>Math.round(x*10)*1000+Math.round(z*10)
  const roofs=new Map()
  for(const {x,y,z} of points.get(24)){
    const key=cell(x,z)
    roofs.set(key,Math.max(roofs.get(key)??0,y))
  }
  let turn=0
  for(let step=0;step<=100;step++){
    poseVillage(kit,-globe.x,-globe.z,step,step/100)
    const pose=kit.joints[4]
    const at=new T.Vector3().setFromMatrixPosition(pose)
    if(step===0)assert.ok(at.y>globe.y+4)
    else{
      assert.ok(at.y<last.y)
      turn+=Math.atan2(at.x*last.z-at.z*last.x,at.x*last.x+at.z*last.z)
    }
    last.copy(at)
    let bottom=Infinity
    for(const local of points.get(4)){
      p.copy(local).applyMatrix4(pose)
      bottom=Math.min(bottom,p.y)
      assert.ok(p.y>=(roofs.get(cell(p.x,p.z))??globe.deck)-1e-5)
    }
    if(step===100)assert.ok(Math.abs(bottom-globe.deck)<.005)
    else assert.ok(bottom>globe.deck)
  }
  assert.ok(turn>2*Math.PI)
  const landed=kit.joints[4].clone()
  poseVillage(kit,-globe.x,-globe.z,120,1.2)
  assert.deepEqual(kit.joints[4],landed)
})

test('the moving town follows the world offset and rewinds with the ride',()=>{
  const k=new Kit()
  function pose(d,x=0,z=0){
    poseVillage(k,x,z,d,(d-400)/100)
    return [1,2,3,4,11].map(i=>k.joints[i].clone())
  }
  const start=pose(441),later=pose(446),shifted=pose(441,-17,26)
  start.forEach((m,i)=>{
    assert.ok(!m.equals(later[i]))
    const translated=new T.Matrix4().makeTranslation(-17,0,26).multiply(m)
    translated.elements.forEach((v,j)=>assert.ok(Math.abs(v-shifted[i].elements[j])<1e-10))
  })
  assert.deepEqual(pose(441),start)
})

test('the scenery clears the tiny railway around the clock',()=>{
  const {kit,points}=model()
  poseVillage(kit,-globe.x,-globe.z,0,0)
  const pivot=new T.Vector3().setFromMatrixPosition(kit.joints[1])
  let inner=Infinity,outer=0,top=0
  for(const p of points.get(1)){
    const r=Math.hypot(p.x,p.z)
    inner=Math.min(inner,r)
    outer=Math.max(outer,r)
    top=Math.max(top,p.y)
  }
  for(const {x,y,z} of points.get(24)){
    if(y>pivot.y+.03&&y<pivot.y+top){
      const r=Math.hypot(x-pivot.x,z-pivot.z)
      assert.ok(r<inner||r>outer)
    }
  }
})
