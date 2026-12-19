import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {section} from '../src/journey.ts'
import {Kit} from '../src/kit.ts'
import {wheelHeight,wheelLoop,swingClimb} from '../src/midway-layout.ts'
import {loopFountains,loopSparks} from '../src/loop-sparks.ts'
import {wheel,poseWheel,wheelProgress} from '../src/wheel.ts'
import {spiralDrive} from '../src/waveswinger.ts'
import {tau} from '../src/motion.ts'

test('ride sections repeat in the fairground and preserve both track sockets',()=>{
  for(const id of [0,1,10,12,105,106]){
    const part=section('night',id,true)
    assert.equal(part.feature.name,part.plot%7===0?'wheel':'swing')
    assert.equal(section('night',id,false).feature,null)
    for(const d of [0,part.length]){
      const {p,t,bank}=part.frame(d)
      assert.deepEqual(p.toArray(),[d?28:-28,1.45,6])
      assert.equal(t.x,1)
      assert.equal(bank,0)
    }
    let previous=-Infinity
    for(let j=0;j<=300;j++){
      const d=part.distance(part.duration*j/300)
      assert.ok(Number.isFinite(d)&&part.follow(d)>=previous-1e-7)
      previous=part.follow(d)
    }
  }
})

// Sample the outside edges of a coach up to the tallest passenger's hat.
function sweep(part,check){
  for(let d=0;d<part.length;d+=.08){
    const {p,up,right}=part.frame(d)
    for(const y of [.14,.85,1.55])for(const z of [-.48,.48])
      check(p.clone().addScaledVector(up,y).addScaledVector(right,z))
  }
}

test('the wheel loop clears the tumbling cars and threads both sides of the frame',()=>{
  const part=section('night',0,true),{entry,exit,depth}=part.feature
  const kit=new Kit(),scene=new T.Group()
  wheel(kit,0,depth)
  kit.finish(scene,new T.ShaderMaterial())
  const legs=[]
  for(const mesh of scene.children){
    const m=new T.Matrix4()
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,m)
      if(new T.Vector3().setFromMatrixScale(m).y<10)continue
      legs.push(new T.Line3(...[-.5,.5].map(y=>new T.Vector3(0,y,0).applyMatrix4(m))))
    }
  }
  assert.equal(legs.length,8)
  const near=new T.Vector3()
  sweep(part,q=>{
    assert.ok(Math.hypot(q.x,q.y-wheelHeight)>5.83+1.7)
    for(const leg of legs){
      leg.closestPointToPoint(q,true,near)
      assert.ok(q.distanceTo(near)>.55)
    }
  })
  assert.ok(Math.abs(part.point(entry).z-part.point(exit).z-2*wheelLoop.lane)<.001)
  const crown=(entry+exit)/2
  const {p,up}=part.frame(crown)
  poseWheel(kit,0,depth,wheelProgress(crown,entry,exit))
  const car=kit.joints[51]
  assert.ok(up.y<-.98&&car.elements[5]<-.98)
  assert.ok(Math.abs(p.x-car.elements[12])<.001)
  assert.ok(p.y>car.elements[13]+4)
})

test('two climbing turns surround the extended swing chairs and drive four rotations',()=>{
  const part=section('night',1,true),{entry,exit,depth}=part.feature
  sweep(part,q=>assert.ok(Math.hypot(q.x,q.z-depth)>9))
  const start=part.point(entry),mid=part.point((entry+exit)/2),end=part.point(exit)
  assert.ok(mid.y-start.y>4.7&&end.y-mid.y>4.7)
  let previous=0
  for(let i=0;i<=200;i++){
    const d=entry+(exit-entry)*i/200
    const {p,up}=part.frame(d)
    const inward=new T.Vector3(-p.x,0,depth-p.z)
    assert.ok(Math.abs(inward.length()-swingClimb.radius)<.001)
    if(i>8&&i<192)assert.ok(inward.normalize().dot(up)>.4)
    const pose=spiralDrive(d,10,entry,exit)
    assert.ok(pose.angle>previous&&pose.tilt>.6)
    previous=pose.angle
  }
  const dock=spiralDrive(part.length,10,entry,exit)
  assert.equal(dock.angle,4*tau)
  assert.equal(dock.power,0)
  assert.equal(dock.tilt,0)
})

test('wheel fountains follow the outer rail with matching light cues and a burst at the star',()=>{
  const k=new Kit(),part=section('tour',1,true,true)
  const {entry,exit}=part.feature
  assert.equal(loopFountains(k,section('tour',2,true,true)),null)
  const jets=loopFountains(k,part)
  assert.equal(k.zone,0)
  assert.equal(k.lightCue,-1)
  assert.equal(jets.length,23)
  jets.forEach(({x,y,z,w},i)=>{
    assert.ok(w>0&&w<exit-entry&&(!i||w>jets[i-1].w))
    const {p,up}=part.frame(entry+w)
    assert.ok(new T.Vector3(x,y,z).sub(p).dot(up)<-.46)
    assert.deepEqual(k.sources.point.slice(i*3,i*3+3),[x,y,z])
    assert.deepEqual(k.sources.properties.slice(i*4+2,i*4+4),[-2-w,14])
  })
  const top=jets[(jets.length-1)/2]
  assert.ok(Math.abs(top.x)<.01&&top.y>wheelHeight+wheelLoop.radius+2)
  assert.ok(Math.abs(top.w-(exit-entry)/2)<.01)
})

test('sparkler draw skips idle outlets, scales with quality and rewinds across the crown',()=>{
  const jets=loopFountains(new Kit(),section('tour',1,true,true))
  const {mesh,focus,update}=loopSparks({})
  const geo=mesh.geometry,{firstJet}=mesh.material.uniforms
  const sample=(travel,q=2)=>{
    const active=update(jets,travel,q)
    if(!active)return null
    const first=firstJet.value,last=first+geo.instanceCount-1
    assert.ok(jets[first].w>=travel-15&&jets[last].w<=travel)
    assert.ok(!jets[last+1]||jets[last+1].w>travel)
    return [first,last,geo.drawRange.count,focus.value]
  }
  assert.equal(sample(0),null)
  const crown=sample(jets[11].w)
  assert.equal(crown[1],11)
  assert.equal(crown[3],1)
  assert.ok(sample(32,0)[2]<sample(32,1)[2]&&sample(32,1)[2]<crown[2])
  assert.equal(sample(jets.at(-1).w+16),null)
  assert.deepEqual(sample(jets[11].w),crown)
  assert.equal(update(null,32,2),false)
  assert.equal(focus.value,0)
  assert.equal(geo.instanceCount,0)
})
