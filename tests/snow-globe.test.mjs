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

test('Santa and the moving toys stay inside the glass for a full circuit',()=>{
  const {kit,points}=model()
  const centre=new T.Vector3(0,globe.y,0),p=new T.Vector3()
  for(let d=0;d<=48;d+=.5){
    poseVillage(kit,-globe.x,-globe.z,d)
    for(let joint=1;joint<=4;joint++){
      let max=0
      for(const local of points.get(joint)){
        p.copy(local).applyMatrix4(kit.joints[joint])
        max=Math.max(max,p.distanceToSquared(centre))
      }
      assert.ok(max<globe.radius**2,'joint '+joint+' at '+d)
    }
  }
})

test('the moving town follows the world offset and rewinds with the ride',()=>{
  const k=new Kit()
  function pose(d,x=0,z=0){
    poseVillage(k,x,z,d)
    return k.joints.slice(1,5).map(m=>m.clone())
  }
  const start=pose(441),later=pose(446),shifted=pose(441,-17,26)
  start.forEach((m,i)=>{
    assert.ok(!m.equals(later[i]))
    const translated=new T.Matrix4().makeTranslation(-17,0,26).multiply(m)
    translated.elements.forEach((v,j)=>assert.ok(Math.abs(v-shifted[i].elements[j])<1e-10))
  })
  assert.deepEqual(pose(441),start)
})

test('the scenery clears both the ride and the tiny railway around the clock',()=>{
  const {kit,points}=model()
  poseVillage(kit,-globe.x,-globe.z,0)
  const pivot=new T.Vector3().setFromMatrixPosition(kit.joints[1])
  let inner=Infinity,outer=0,top=0
  for(const p of points.get(1)){
    const r=Math.hypot(p.x,p.z)
    inner=Math.min(inner,r)
    outer=Math.max(outer,r)
    top=Math.max(top,p.y)
  }
  for(const {x,y,z} of points.get(24)){
    if(y>globe.railY-.05&&y<globe.railY+1.85)assert.ok(Math.abs(z-globe.railZ)>.54)
    if(y>pivot.y+.03&&y<pivot.y+top){
      const r=Math.hypot(x-pivot.x,z-pivot.z)
      assert.ok(r<inner||r>outer)
    }
  }
})
