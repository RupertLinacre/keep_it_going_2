import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Journey,section} from '../src/journey.ts'
import {railBase} from '../src/midway-layout.ts'
import {Kit} from '../src/kit.ts'
import {advance} from '../src/train.ts'
import {poseReindeer} from '../src/reindeer.ts'
import {landscape} from '../src/tiles.ts'

test('the flight always occupies a matched pair and preserves shared elements',()=>{
  for(const seed of ['night','flight','thrills']){
    let previous=null,flights=0
    for(let id=0;id<48;id++){
      const snow=section(seed,id),fair=section(seed,id,true)
      assert.equal(fair.flight,null)
      assert.equal(snow.element,fair.element)
      assert.equal(snow.flight==='landing',previous==='takeoff')
      if(snow.flight==='takeoff')flights++
      previous=snow.flight
    }
    assert.ok(flights>=4)
  }
  assert.equal(section('flight',0).flight,'takeoff')
  assert.ok(section('night',0).tree)
})

test('the track stays at snow level while the sleigh clears the village',()=>{
  const route=new Journey('flight')
  for(const id of [0,1]){
    const part=route.get(id)
    const {k}=landscape(route.seed,part,true)
    const scene=new T.Group()
    k.finish(scene,new T.ShaderMaterial())
    const m=new T.Matrix4()
    let rails=0
    for(const mesh of scene.children)for(let j=0;j<mesh.count;j++){
      if(mesh.geometry.attributes.info.getW(j)!==1)continue
      mesh.getMatrixAt(j,m)
      assert.ok(m.elements[13]<railBase+1)
      const scale=new T.Vector3().setFromMatrixScale(m)
      if(Math.abs(scale.x-.056)>.0001)continue
      assert.ok(Math.abs(m.elements[13]-railBase+.05)<1e-6)
      rails++
    }
    assert.ok(rails>300)
  }
  const high=route.at(route.get(0).duration)
  for(let i=-2;i<=2;i++)assert.ok(high.point(high.d+1.275*i).y>17)
})

test('the reins stay attached until the last runner is back on the rails',()=>{
  const route=new Journey('flight'),kit=new Kit()
  const at=(i,x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(kit.joints[i])
  let attached=0
  for(let t=0;t<14.4;t+=.025){
    const p=route.at(t)
    poseReindeer(kit,p)
    advance(kit,p.d,p)
    // At either socket the train can straddle a hill on the next plot.
    const airborne=Math.abs(p.flightX)<53&&kit.joints.slice(5,10).some(m=>m.elements[13]>railBase+.0001)
    if(p.flightX< -42||p.flightX>36){
      assert.equal(airborne,false)
      assert.ok(kit.joints[12].elements[13]<-50)
    }
    if(!airborne)continue
    for(let i=0;i<3;i++)for(const s of [-1,1]){
      const rein=12+2*i+Number(s===1)
      const buckle=at(26+10*i,-.04,.03,.415*s)
      const hitch=i?at(16+10*i,-.04,.03,.415*s):at(5,1.06,1.02,.56*s)
      assert.ok(at(rein,0,0,0).distanceTo(hitch)<1e-6)
      assert.ok(at(rein,1,0,0).distanceTo(buckle)<1e-6)
    }
    attached++
  }
  assert.ok(attached>260)
})

test('the team crosses the streaming boundary continuously and replays exactly',()=>{
  const route=new Journey('flight'),k=new Kit()
  function pose(t){
    const p=route.at(t)
    poseReindeer(k,p)
    advance(k,p.d,p)
    return k.joints.flatMap(m=>m.toArray())
  }
  const first=pose(1.3)
  const crest=route.get(0).duration
  const before=pose(crest-.000001),after=pose(crest+.000001)
  assert.ok(before.every((v,i)=>Math.abs(v-after[i])<.0001))
  pose(12.3)
  assert.deepEqual(pose(1.3),first)
})
