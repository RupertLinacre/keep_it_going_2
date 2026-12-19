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
