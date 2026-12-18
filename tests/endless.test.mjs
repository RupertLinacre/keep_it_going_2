import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Journey,section,slot,width} from '../src/journey.ts'
import {Quality} from '../src/quality.ts'
import {stream} from '../src/stream.ts'
import {clusterUniforms} from '../src/clusters.ts'
import {advance} from '../src/train.ts'

test('seeded sections join with a common tangent and progress through inversions',()=>{
  const seen=new Set()
  for(let i=0;i<80;i++){
    const a=section('night',i),b=section('night',i+1)
    seen.add(a.kind)
    assert.equal(a.length,section('night',i).length)
    assert.ok(a.frame(a.length).p.distanceTo(b.point(0).add(new T.Vector3(width,0,0)))<1e-7)
    assert.ok(a.frame(a.length).t.dot(b.frame(0).t)>.99999)
    assert.ok(a.frame(a.length).right.dot(b.frame(0).right)>.99999)
    let prev=-Infinity,upsideDown=false
    for(let j=0;j<=180;j++){
      const s=a.distance(j*a.duration/180),f=a.frame(s)
      assert.ok(a.follow(s)>=prev-1e-8,'camera reversed')
      prev=a.follow(s)
      assert.ok(f.p.y>=1.44&&f.p.y<15)
      assert.ok(f.t.clone().cross(f.up).dot(f.right)>.99999)
      if(f.up.y<-.95)upsideDown=true
    }
    assert.equal(upsideDown,['loop','double'].includes(a.kind))
  }
  assert.deepEqual([...seen].sort(),['climb','double','helix','hills','loop'])
  assert.notEqual(section('night',0).length,section('day',0).length)
})

test('a long run retires old sections and rewinds to the identical seed',()=>{
  const route=new Journey('midnight')
  const first=route.at(1.45)
  const x=first.x
  let previous=0
  for(let i=0;i<1200;i++){
    const p=route.at(route.start+route.get(i).duration-.00001)
    const next=route.at(route.start+p.piece.duration+.00001)
    assert.equal(p.id,i)
    assert.ok(next.metres>previous)
    previous=next.metres
    assert.ok(Math.abs(next.x+width-p.x)<.001)
    for(const offset of [-21,-2.55,0,2.55]){
      assert.ok(p.point(p.d+offset).distanceTo(next.point(next.d+offset))<.001)
    }
    assert.ok(route.pieces.size<=4)
  }
  assert.ok(previous>80000)
  assert.equal(route.at(1.45).x,x)
})

test('quality steps down after sustained pressure, recovers gradually and ignores isolated stalls',()=>{
  const quality=new Quality()
  const run=(count,dt)=>{for(let i=0;i<count;i++)quality.observe(dt)}
  run(100,16);run(1,90);run(100,16)
  assert.equal(quality.level,2)
  run(100,34)
  assert.equal(quality.level,1)
  run(100,34)
  assert.equal(quality.level,0)
  run(720,16)
  assert.equal(quality.level,0)
  run(120,16)
  assert.equal(quality.level,1)
  run(760,16)
  assert.equal(quality.level,2)
})

for(const snow of [false,true])test((snow?'Christmas':'Fairground')+' reuses scenery, lights and track across section changes',()=>{
  const u={...clusterUniforms(),stacks:{value:Array.from({length:21},()=>new T.Vector3())},
    rideCenter:{value:new T.Vector2()},swingCenter:{value:new T.Vector2()}}
  const route=stream('night',snow,new T.ShaderMaterial(),u)
  let last,disposed=0
  for(let i=0;i<16;i++){
    const time=route.journey.start+(i?route.journey.get(i-1).duration:0)+.01
    const p=route.journey.at(time)
    const world=route.update(p)
    const {models,kit,clusters,magic,field,baked}=world
    assert.equal(models.children.length,4)
    assert.equal(disposed,i)
    baked.addEventListener('dispose',()=>disposed++)
    assert.equal(p.id,i)
    if(last)assert.ok(models.children.includes(last))
    last=models.children.at(-1)
    assert.equal(kit.joints[slot(i)].elements[12],-p.x)
    if(!snow)route.animate(p,kit)
    advance(kit,p.d,p)
    magic?.update(time/20,field.mesh.geometry,true,p)
    if(magic){
      const trail=magic.mesh.geometry.attributes.position.array
      assert.ok(trail.every(Number.isFinite))
      assert.ok(trail.some((v,j)=>j%3===0&&v< -6))
    }
    clusters.update(true)
    const full=clusters.grid.ranges.at(-1)
    clusters.update(true,true)
    assert.ok(clusters.grid.ranges.at(-1)<full)
    clusters.update(true)
    assert.equal(clusters.grid.ranges.at(-1),full)
    const peek=route.journey.at(route.journey.start+p.piece.duration*.85)
    assert.equal(route.update(peek).baked,baked)
  }
  route.dispose()
  assert.equal(disposed,16)
})
