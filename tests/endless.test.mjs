import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Journey,section,slot,width} from '../src/journey.ts'
import {districts} from '../src/tour.ts'
import {Quality} from '../src/quality.ts'
import {stream} from '../src/stream.ts'
import {clusterUniforms} from '../src/clusters.ts'
import {Kit} from '../src/kit.ts'
import {landscape} from '../src/tiles.ts'
import {advance} from '../src/train.ts'
import {fir} from '../src/tree-climb.ts'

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
      assert.ok(f.p.y>=1.44&&f.p.y<(a.kind==='topHat'||a.flight?20:a.tree?17.1:15.1))
      assert.ok(f.t.clone().cross(f.up).dot(f.right)>.99999)
      if(f.up.y<-.95)upsideDown=true
    }
    assert.equal(upsideDown,['loop','double','heartline','stall','batwing'].includes(a.kind))
  }
  assert.deepEqual([...seen].sort(),['batwing','climb','double','flight','heartline','helix','hills','loop','nonInverting','slalom','stall','topHat'])
  assert.notEqual(section('night',1).length,section('day',1).length)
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

test('the fairground interleaves attractions and shared elements and replays their moving lights',()=>{
  const u={...clusterUniforms(),rideCenter:{value:new T.Vector2()},swingCenter:{value:new T.Vector2()}}
  const route=stream('night',false,new T.ShaderMaterial(),u)
  const order=['wheel','swing','pendulum','waltzer','helter','surf','sizzler']
  const zones=[14,9,10,11,12,13,3]
  function sample(time){
    const p=route.journey.at(time)
    const {kit}=route.update(p)
    const {current,gain,riders}=route.animate(p,kit)
    assert.equal(current.name,p.piece.element?'track':order[p.piece.plot%order.length])
    assert.equal(gain,1)
    const visible=new Set()
    const position=new T.Vector3()
    const points=[]
    kit.kinds.forEach((kind,i)=>{
      if(kind!=='bulb')return
      const joint=kit.sources.properties[4*i],zone=kit.sources.properties[4*i+3]
      if(!zones.includes(zone))return
      visible.add(zone)
      position.fromArray(kit.sources.point,3*i).applyMatrix4(kit.joints[joint])
      const tile=Math.round((position.x+p.x)/width)
      assert.ok(Math.abs(tile)<=1)
      const neighbor=route.journey.get(p.id+tile)
      assert.equal(neighbor.element,null)
      assert.equal(zone,zones[(neighbor.plot+zones.length)%zones.length])
      if(!tile)points.push(...position.toArray())
    })
    assert.equal(visible.size,p.id===0?3:2)
    if(p.piece.element)assert.equal(points.length,0)
    else assert.ok(points.length>300)
    if(current.name==='helter')assert.ok(riders.toArray().every(v=>v>0&&v<1))
    return points
  }
  let start=0
  const times=Array.from({length:12},(_,id)=>{
    const duration=section('night',id,true).duration
    start+=duration
    return start-duration/2
  })
  const first=times.map(sample)
  assert.deepEqual(times.slice(0,4).map(sample),first.slice(0,4))
  route.dispose()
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

test('banking rolls into the bends, reverses through the slalom and levels at both joins',()=>{
  for(const seed of ['night','orchard','dawn']){
    for(const id of [0,1,3,4,6,13,19]){
      const part=section(seed,id)
      let prev=part.frame(0),min=0,max=0
      assert.equal(prev.bank,0)
      assert.equal(part.frame(part.length).bank,0)
      for(let d=.1;d<part.length;d+=.1){
        const f=part.frame(d)
        assert.ok(f.up.dot(prev.up)>.998)
        assert.ok(Math.abs(f.bank-prev.bank)<.025)
        assert.ok(f.up.clone().cross(f.right).dot(f.t)>.999999)
        if(part.kind==='helix'&&Math.abs(f.bank)>.7){
          const inward=new T.Vector3(-f.p.x,0,(part.tree?fir.z:0)-f.p.z).normalize()
          assert.ok(f.up.dot(inward)>.55)
        }
        min=Math.min(min,f.bank)
        max=Math.max(max,f.bank)
        prev=f
      }
      if(part.kind==='helix')assert.ok(min<-.9)
      if(part.kind==='slalom')assert.ok(min<-.6&&max>.6)
      if(part.kind==='loop'||part.kind==='double')assert.ok(Math.max(-min,max)>.35)
    }
  }
})

test('each coach takes the local bank of its own stretch of rail',()=>{
  const part=section('night',6),kit=new Kit()
  advance(kit,part.length*.5,part)
  const angles=[]
  for(let i=0;i<5;i++){
    const frame=part.frame(part.length*.5+(2-i)*1.275)
    const axis=new T.Vector3().setFromMatrixColumn(kit.joints[5+i],1).normalize()
    assert.ok(axis.dot(frame.up)>.999999)
    angles.push(frame.bank)
  }
  assert.ok(angles[0]*angles[4]<0)
})

test('support columns and braces clear riders on both passes of a crossing',()=>{
  const midway=[0,1,2,3,4,5,6,8,10,11,13,14,19].map(id=>section('night',id,true))
  const routes=[...midway,section('night',0)].map(part=>[part])
  for(const snow of [false,true])routes.push(districts(snow).map((_,id)=>section('tour',id,!snow,true)))
  for(const parts of routes){
    const scene=new T.Group()
    const snow=!!parts[0].tree||parts[0].district==='village'
    const offsets=new Map()
    for(const part of parts){
      offsets.set(part.joint,part.origin)
      landscape('night',part,snow,undefined,parts).k.finish(scene,new T.ShaderMaterial())
    }
    const supports=[]
    for(const mesh of scene.children){
      const m=new T.Matrix4(),scale=new T.Vector3()
      for(let i=0;i<mesh.count;i++){
        if(mesh.geometry.attributes.info.getW(i)!==1)continue
        mesh.getMatrixAt(i,m)
        scale.setFromMatrixScale(m)
        if(scale.y<.45||![.073,.064,.046].some(r=>Math.abs(r-scale.x)<1e-5))continue
        const origin=offsets.get(mesh.geometry.attributes.info.getX(i))
        supports.push(new T.Line3(...[-.5,.5].map(y=>new T.Vector3(0,y,0).applyMatrix4(m).add(origin))))
      }
    }
    assert.ok(supports.length>20)
    const nearest=new T.Vector3()
    for(const part of parts)for(let d=.05;d<part.length;d+=.14){
      const {p,up}=part.frame(d)
      p.add(part.origin)
      for(const h of [.36,.63,.98,1.27,1.66]){
        const rider=p.clone().addScaledVector(up,h)
        for(const post of supports){
          if(Math.abs(post.start.x-rider.x)>6||Math.abs(post.start.z-rider.z)>6)continue
          post.closestPointToPoint(rider,true,nearest)
          if(nearest.distanceTo(rider)<=.58)assert.fail(JSON.stringify({district:part.district,d,rider,post}))
        }
      }
    }
  }
})
