import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Kit,SceneBounds} from '../src/kit.ts'
import {clusteredLights,clusterUniforms} from '../src/clusters.ts'
import {lightField} from '../src/irradiance.ts'

test('moving an offscreen light across the view edge keeps its whole pool until it clears',()=>{
  const kit=new Kit()
  kit.joint=1
  kit.dot(0xffcc00,[0,0,0],.05,4)
  const field=lightField(kit,{})
  const lights=clusteredLights(kit,field.mesh.geometry,clusterUniforms())
  const camera=new T.OrthographicCamera(-2,2,2,-2,.1,10)
  const view=new T.Frustum().setFromProjectionMatrix(camera.projectionMatrix)
  const radius=lights.grid.radii[0]
  for(const x of [0,2+radius-.01,2+radius+.01,0]){
    kit.joints[1].makeTranslation(x,0,-4)
    lights.update(true,false,view)
    assert.equal(lights.grid.ranges.at(-1)>0,x<2+radius)
  }
})

test('the compact field retains only broad emitters and their exact animation inputs',()=>{
  const kit=new Kit()
  for(const [i,kind] of ['bulb','area','glitter','treeFill','dust','tree','area'].entries()){
    kit.joint=i
    kit.spill([i,i+1,2*i],0xffcc00,i+1,kind)
  }
  const {mesh,diffuse}=lightField(kit,{},true)
  const full=mesh.geometry,compact=diffuse.geometry
  assert.equal(compact.attributes.point.count,3)
  assert.equal(compact.instanceCount,3*compact.attributes.point.meshPerAttribute)
  for(const key of ['point','properties','flux','bulb','weights']){
    const original=full.attributes[key],packed=compact.attributes[key]
    for(const [j,i] of [1,3,6].entries()){
      for(let c=0;c<original.itemSize;c++)assert.equal(packed.getComponent(j,c),original.getComponent(i,c))
    }
  }
})

test('scenery sectors and moving parts remain inside their bounds after changing pose',()=>{
  const kit=new Kit(),group=new T.Group(),bounds=new SceneBounds()
  for(let i=0;i<40;i++)kit.part('ball',0xffffff,[i%2?50:-50,i*.1,0],[1,2,1])
  for(const joint of [1,2]){
    kit.joint=joint
    kit.part('ball',0xffffff,[1,0,0],[.5,.3,2])
  }
  kit.finish(group,new T.ShaderMaterial(),bounds)
  assert.ok(group.children.length>=3)
  assert.equal(group.children.reduce((n,m)=>n+m.count,0),42)
  const pose=new T.Matrix4(),box=new T.Box3()
  for(const shift of [-50,10,50]){
    kit.joints[0].makeTranslation(shift,0,0)
    kit.joints[1].makeRotationZ(shift).setPosition(shift,7,0)
    kit.joints[2].makeTranslation(-shift,3,2)
    bounds.update(kit.joints)
    for(const mesh of group.children){
      assert.ok(mesh.frustumCulled)
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,pose)
        pose.premultiply(kit.joints[mesh.geometry.attributes.info.getX(i)])
        box.copy(mesh.geometry.boundingBox).applyMatrix4(pose)
        for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])
          assert.ok(mesh.boundingSphere.distanceToPoint(new T.Vector3(x,y,z))<1e-5)
      }
    }
  }
})
