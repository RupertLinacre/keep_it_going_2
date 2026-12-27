import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {groundExtent,groundFillsView} from '../src/ground-view.ts'

test('sky culling respects the phone zoom, finite ground edges and both clip planes',()=>{
  const camera=new T.PerspectiveCamera(16,.8,10,230)
  const floor=new T.Plane(new T.Vector3(0,1,0),0)
  const ray=new T.Raycaster(),hit=new T.Vector3()
  function check(x,y,z,expected){
    camera.position.set(x,y,z)
    camera.lookAt(x,0,0)
    camera.updateMatrixWorld()
    assert.equal(groundFillsView(camera),expected)
    if(!expected)return
    for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
      ray.setFromCamera(new T.Vector2(i/5,j/5),camera)
      assert.ok(ray.ray.intersectPlane(floor,hit))
      assert.ok(Math.max(Math.abs(hit.x),Math.abs(hit.z))<groundExtent*.5)
      assert.ok(Math.abs(hit.project(camera).z)<1)
    }
  }
  check(0,54,80,true)
  check(-60,45,70,true)
  check(0,9,80,false)
  check(0,1,5,false)
  check(155,54,80,false)
  check(0,215,80,false)
  camera.aspect=4
  camera.updateProjectionMatrix()
  check(-110,54,80,false)
})
