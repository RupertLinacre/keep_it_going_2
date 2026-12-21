import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Kit} from '../src/kit.ts'
import {Lightmap} from '../src/lightmap.ts'
import {Journey,tourSeed} from '../src/journey.ts'
import {stream} from '../src/stream.ts'
import {clusterUniforms} from '../src/clusters.ts'
import {midnight} from '../src/clock-tower.ts'
import {iceCave} from '../src/ice-cave.ts'

test('all 24 doorsteps connect to clock square, with the skating pond left clear',t=>{
  const stacks=Array.from({length:24},()=>new T.Vector3())
  const route=stream(tourSeed,true,new T.ShaderMaterial(),{...clusterUniforms(),stacks:{value:stacks}},true)
  t.after(()=>route.dispose())
  const {pavement}=route.update(route.journey.at(1))
  const {data,width,height}=pavement.image
  const index=(x,z)=>Math.floor((z+72)*height/128)*width+Math.floor((x+72)*width/144)
  const square=index(12,-1)
  const reached=new Set([square])
  // Flood the actual snow-line contour, including joins between districts.
  for(const i of reached){
    for(const j of [i+1,i-1,i+width,i-width])if(data[j]>=128)reached.add(j)
  }
  assert.equal(reached.size,data.filter(x=>x>=128).length)
  assert.ok(data[index(-9,3.6)]<128)
  for(const [x,z] of [
    [-14.9,-1.1],[-3.8,-4.4],[-9.6,-6.6],[-15.5,6.9],[-4.1,6.9],[17.8,-12.1],[5.9,-13.1],
    [-15.3,-33.2],[13.8,-33.6],[-10,-39.8],[10,-39.8],[-35.6,-38.9],[-31,-17.1],[27.5,-14.3],
    [57.5,-19.7],[49.6,-37.5],[-37.5,6.7],[-39.4,17.1],[-35.7,25.6],[-25.2,29.8],
    [-8.6,28.4],[16,28],[26.1,24.8],[26.6,1.5]
  ])assert.ok(reached.has(index(x,z)),`door at ${x}, ${z}`)

  function skaters(seconds){
    const p=route.journey.at(seconds)
    const {kit}=route.update(p)
    return kit.joints.slice(57,59).map(m=>new T.Vector3().setFromMatrixPosition(m)
      .add(p.piece.origin).add(new T.Vector3(p.x,0,p.z)))
  }
  const start=skaters(1)
  for(const sec of [2,12,39,84,98,104]){
    const [a,b]=skaters(sec)
    assert.ok(a.distanceTo(b)>3)
    assert.ok(a.distanceTo(start[0])>.01)
    for(const {x,z} of [a,b])assert.ok(((x+9)/3.92)**2+((z-3.6)/3.19)**2<1)
  }
  assert.deepEqual(skaters(1),start)
})

test('lanterns lift in waves, carry their lights across the snow and reset on rewind',t=>{
  const stacks=Array.from({length:24},()=>new T.Vector3())
  const route=stream(tourSeed,true,new T.ShaderMaterial(),{...clusterUniforms(),stacks:{value:stacks}},true)
  t.after(()=>route.dispose())
  function sample(seconds,clustered=false){
    const p=route.journey.at(seconds)
    const {lanterns,field}=route.update(p)
    const probes=clustered?field.diffuse:field.mesh
    lanterns.update(p,probes.geometry)
    const {pose}=lanterns.mesh.geometry.attributes
    const {point,flux}=probes.geometry.attributes
    const first=flux.count-pose.count
    if(!lanterns.mesh.visible){
      assert.ok(flux.array.subarray(first*3).every(x=>x===0))
      return []
    }
    return Array.from({length:pose.count},(_,i)=>{
      const j=first+i
      const r=flux.getX(j)
      if(r>0){
        assert.ok(r>flux.getY(j)&&flux.getY(j)>flux.getZ(j))
        assert.equal(point.getX(j),pose.getX(i))
        assert.equal(point.getZ(j),pose.getZ(i))
        assert.ok(Math.abs(point.getY(j)-pose.getY(i)+.24*pose.getW(i))<1e-5)
      }
      const x=point.getX(j)+p.piece.origin.x+p.x,z=point.getZ(j)+p.piece.origin.z+p.z
      return {x,y:point.getY(j),z,r}
    })
  }
  const seam=route.journey.get(0).duration+route.journey.get(1).duration
  const festival=seam-10
  const wave=sample(festival),later=sample(festival+.5)
  assert.equal(wave.length,256)
  assert.ok(wave.some(l=>l.r===0))
  assert.ok(wave.filter(l=>l.y>3).length>40)
  assert.ok(wave.filter(({x,y,z,r},i)=>r>.5&&y<3&&later[i].y>y&&
    Math.hypot(x-later[i].x,z-later[i].z)>.1).length>20)
  const before=sample(seam-.001),after=sample(seam+.001)
  assert.equal(after.length,256)
  for(const [i,l] of after.entries()){
    assert.ok(l.r>0&&l.y>2)
    assert.ok(l.y>before[i].y&&l.y-before[i].y<.01)
    assert.ok(Math.hypot(l.x-before[i].x,l.z-before[i].z)<.01)
  }
  // Switch quality mid-flight and rewind both buffers independently.
  assert.deepEqual(sample(festival,true),wave)
  assert.deepEqual(sample(5),[])
  assert.deepEqual(sample(5,true),[])
  assert.deepEqual(sample(festival),wave)
  assert.deepEqual(sample(festival,true),wave)
})

test('both dials reach midnight together and the bell swings independently of the pendulum',()=>{
  const stacks=Array.from({length:24},()=>new T.Vector3())
  const route=stream(tourSeed,true,new T.ShaderMaterial(),{...clusterUniforms(),stacks:{value:stacks}},true)
  const {journey}=route
  function sample(t){
    const p=journey.at(t)
    const {kit}=route.update(p)
    return [18,19,20,21,22,56].map(i=>new T.Vector3(0,1,0).transformDirection(kit.joints[i]))
  }
  const up=new T.Vector3(0,1,0)
  const before=sample(1)
  for(const hand of before.slice(0,4))assert.ok(hand.y<.8)
  const t=10.6
  assert.ok(journey.at(t).metres>midnight)
  const chime=sample(t)
  for(const hand of chime.slice(0,4))assert.ok(hand.distanceTo(up)<1e-6)
  assert.ok(chime[5].distanceTo(up)>.1)
  const later=sample(29)
  assert.ok(later[5].distanceTo(up)<1e-6)
  assert.ok(later[4].distanceTo(chime[4])>.01)
  assert.deepEqual(sample(1),before)
  assert.deepEqual(sample(t),chime)
  route.dispose()
})

test('both ice portals and the hanging crystals clear the swept sleigh',()=>{
  const part=new Journey(tourSeed,false,true).get(1)
  const k=new Kit(),group=new T.Group(),map=new Lightmap(144,1,128)
  map.offset.copy(part.origin)
  iceCave(k,map)
  k.finish(group,new T.ShaderMaterial())
  const path=[]
  for(let d=-16;d<=16;d+=.125){
    const {p,up}=part.frame(part.crossings.cave+d)
    for(const h of [.12,.57,1.1,1.67])path.push(p.clone().addScaledVector(up,h))
  }
  const matrix=new T.Matrix4(),tri=new T.Triangle(),near=new T.Vector3()
  for(const mesh of group.children){
    const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry
    const a=g.attributes.position
    g.computeBoundingBox()
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,matrix)
      const bounds=g.boundingBox.clone().applyMatrix4(matrix).expandByScalar(.68)
      const check=path.filter(p=>bounds.containsPoint(p))
      if(!check.length)continue
      for(let j=0;j<a.count;j+=3){
        tri.a.fromBufferAttribute(a,j).applyMatrix4(matrix)
        tri.b.fromBufferAttribute(a,j+1).applyMatrix4(matrix)
        tri.c.fromBufferAttribute(a,j+2).applyMatrix4(matrix)
        for(const p of check)
          assert.ok(tri.closestPointToPoint(p,near).distanceTo(p)>.68,'cave at '+p.toArray())
      }
    }
  }
})
