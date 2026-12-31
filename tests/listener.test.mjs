import test from 'node:test'
import assert from 'node:assert/strict'
import {MathUtils,PerspectiveCamera,Vector3} from 'three'
import {Journey,tourSeed,tourStats} from '../src/journey.ts'
import {localise,listener} from '../src/listener.ts'
import {cameraOffset} from '../src/tour-view.ts'

test('stereo right follows the rendered camera through each tour and flight',()=>{
  const camera=new PerspectiveCamera()
  const right=new Vector3()
  for(const [snow,seed] of [[true,tourSeed],[false,tourSeed],[false,'bonfire']]){
    const route=tourStats(snow,seed),journey=new Journey(seed,!snow,true)
    for(let d=0;d<route.length;d+=4){
      const pass=journey.at(route.timeAt(d))
      const flight=pass.flightX===null?0:1-MathUtils.smoothstep(Math.abs(pass.flightX),39,56)
      const teamY=flight?(pass.point(pass.d).y+pass.point(pass.d+9).y)*.5+1.6:0
      const {side,tilt,depth}=cameraOffset(pass.view,true,seed==='bonfire',flight,teamY)
      camera.position.set(-side,tilt,depth)
      camera.lookAt(0,0,0)
      right.set(1,0,0).applyQuaternion(camera.quaternion)
      const ear=listener(route,d)
      assert.ok(Math.abs(ear.rightX-right.x)<1e-9&&Math.abs(ear.rightZ-right.z)<1e-9)
      const train=pass.piece.point(pass.d).add(pass.piece.origin)
      assert.ok(train.distanceTo(ear)<1e-8)
    }
  }
})

test('a source on the far side of the train crosses the stereo field as the camera swings',()=>{
  const park=tourStats(false),[midway,wheel]=park.parts
  const crown=midway.length+(wheel.inversion.entry+wheel.inversion.exit)*.5
  assert.ok(listener(park,park.start).rightZ>0)
  assert.ok(listener(park,crown).rightZ<-.4)
  const winter=tourStats(true),[village,tree]=winter.parts
  assert.ok(listener(winter,village.length+tree.crossings.cave).rightZ>.5)
  assert.ok(listener(winter,village.length+tree.crossings.globe).rightZ<-.2)
})

test('distance softens high frequencies and level without flipping stereo sides',()=>{
  const ear={x:5,y:2,z:-8,rightX:.8,rightZ:.6}
  const point=r=>localise(ear,{x:ear.x+.8*r,y:2,z:ear.z+.6*r})
  const centre=point(0),left=point(-8),right=point(8),far=point(37)
  assert.equal(centre.pan,0)
  assert.equal(centre.gain,1)
  assert.ok(right.pan>.6&&Math.abs(right.pan+left.pan)<1e-9)
  assert.ok(far.gain<right.gain&&far.cutoff<right.cutoff)
  assert.ok(far.pan<1&&far.pan>right.pan)
  const overhead=localise(ear,{x:ear.x,y:30,z:ear.z})
  assert.equal(overhead.pan,0)
  assert.ok(overhead.gain<right.gain)
})

test('the dock passes from left to right as the train enters the lake loop',()=>{
  const route=tourStats(false,'bonfire')
  const d=route.parts[0].cues.lakeLoop-12
  const boat={x:30,y:.5,z:19}
  const hear=offset=>localise(listener(route,d+offset),boat)
  assert.ok(hear(-5).pan<-.3&&hear(6).pan>.4)
  assert.ok(hear(0).gain>hear(12).gain)
})
