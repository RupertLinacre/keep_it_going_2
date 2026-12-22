import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Journey,tourStats,tourSeed} from '../src/journey.ts'
import {bonfireSeed,fairySeed,stops} from '../src/tour.ts'
import {decodeVisibility,decodeTour} from '../src/tour-format.ts'
import {fairyDust} from '../src/fairy-dust.ts'
import {openLily} from '../src/fairy-garden.ts'
import {flashUniforms} from '../src/fire-show.ts'
import {Kit} from '../src/kit.ts'
import {fairyTree} from '../src/fairy-tree.ts'
import {guideJoint,guides} from '../src/fairy-train.ts'
import {guidePose,samples} from '../src/fairy-flight.ts'
import {Lightmap} from '../src/lightmap.ts'
import {Group,Matrix4,ShaderMaterial,Vector3} from 'three'

const route=new Journey(fairySeed,true,true)
const part=route.get(0),c=part.magic
const at=d=>route.at(part.timeAt(d))

test('Fairyglow Hollow connects Bonfire Night to Lapland without a change of speed or heading',()=>{
  assert.deepEqual(stops(part.district),[])
  assert.equal(part.district,'fairy')
  assert.equal(part.cues,null)
  assert.equal(tourStats(false,fairySeed).length,part.length)
  const previous=new Journey(bonfireSeed,true,true).get(0)
  const next=new Journey(tourSeed,false,true).get(0)
  for(const [a,b] of [[previous,part],[part,next],[route.get(-1),part],[part,route.get(1)]]){
    const left=a.frame(a.length),right=b.frame(0)
    assert.ok(left.t.dot(right.t)>.99999&&left.up.dot(right.up)>.99999)
    assert.ok(Math.abs(a.speed(left.p)-b.speed(right.p))<1e-6)
    if(a.kind==='tunnel'||b.kind==='tunnel')
      assert.ok(left.p.add(a.origin).distanceTo(right.p.add(b.origin))<1e-6)
  }
})

test('both inversions go fully upside down and the fairy train clears the other passes',()=>{
  for(const [start,end] of [[c.moon,c.ridge],[c.roll,c.lotus]])
    assert.ok(part.frame((start+end)/2).up.y<-.96)
  const sweep=[]
  let last=part.frame(0)
  for(let s=0;s<part.length;s+=.25){
    const frame=part.frame(s),{p,up}=frame
    assert.ok(last.up.dot(up)>.98&&last.t.dot(frame.t)>.98,'jump at '+s)
    last=frame
    const body=[0,.85,1.7].map(h=>p.clone().addScaledVector(up,h))
    for(let i=0;i<sweep.length-20;i++){
      if(sweep[i][0].distanceToSquared(p)>25)continue
      for(const a of sweep[i])for(const b of body)
        assert.ok(a.distanceTo(b)>1.25,'overlap at '+s+' with '+i*.25)
    }
    sweep.push(body)
  }
})

test('lily and travelling lights replay at the same positions at every quality',()=>{
  const k=new Kit()
  const u={...flashUniforms(),answerBoost:{value:0}}
  const dust=fairyDust(u)
  function pose(d,quality){
    const pass=at(d)
    openLily(k,pass)
    dust.update(pass,quality)
    return {
      blossom:k.joints[12].toArray(),
      centre:k.joints[21].elements[13],
      lights:u.flashPos.value.map(v=>v.toArray())
    }
  }
  const before=pose(c.lotus,2)
  const count=dust.mesh.geometry.drawRange.count
  const open=pose(c.lotus+55,1)
  assert.ok(open.centre>before.centre+1)
  assert.notDeepEqual(open.blossom,before.blossom)
  assert.notDeepEqual(open.lights,before.lights)
  assert.deepEqual(pose(c.lotus,0),before)
  assert.ok(dust.mesh.geometry.drawRange.count<count)
})

test('both fairy lighting atlases match the open track',()=>{
  for(const [name,decode] of [['tour',decodeTour],['visibility',decodeVisibility]]){
    const data=gunzipSync(readFileSync(new URL('../src/gi/'+name+'-fairy.bin',import.meta.url)))
    assert.throws(()=>decode(data,false,tourStats(false,bonfireSeed).length),/route/)
    assert.ok(decode(data,false,part.length).some(value=>value>0))
  }
})

test('blossom sprays start bare and open in successive waves up the tree',()=>{
  const k=new Kit(),group=new Group()
  fairyTree(k,new Lightmap(144,10,128))
  k.finish(group,new ShaderMaterial())
  const flowers=[]
  const matrix=new Matrix4()
  for(const mesh of group.children){
    const {info}=mesh.geometry.attributes
    for(let i=0;i<mesh.count;i++){
      if(info.getW(i)!==8||info.getZ(i)<4)continue
      mesh.getMatrixAt(i,matrix)
      flowers.push({birth:info.getZ(i)-4,height:matrix.elements[13]})
    }
  }
  assert.ok(flowers.length>500)
  assert.ok(flowers.every(f=>f.birth>=0&&f.birth<1))
  const band=t=>flowers.filter(f=>f.birth>=t&&f.birth<t+.2)
  const mean=wave=>wave.reduce((sum,f)=>sum+f.height,0)/wave.length
  for(let i=0;i<5;i++)assert.ok(band(i/5).length>20)
  assert.ok(mean(band(.8))>mean(band(0))+5)
})

test('winged guides clear the rails and each trail starts at its own moving wand',()=>{
  const kit=new Kit(),u={...flashUniforms(),answerBoost:{value:0}}
  const dust=fairyDust(u),tip=new Vector3(),matrix=new Matrix4()
  const rail=Array.from({length:Math.floor(part.length*3)},(_,i)=>part.point(i/3))
  for(let d=5;d<part.length-5;d+=.5){
    const pass=at(d)
    for(const i of guides.keys()){
      guidePose(pass,d,i,matrix)
      const centre=tip.set(0,.75,0).applyMatrix4(matrix)
      centre.x+=pass.x;centre.z+=pass.z
      assert.ok(!rail.some(v=>v.distanceToSquared(centre)<.75**2),'rail contact at '+d)
    }
  }
  for(const d of [c.blossom,c.moon,c.crystals,c.lotus+45,c.blossom]){
    dust.update(at(d),2,kit)
    const path=dust.mesh.material.uniforms.wand.value
    for(const [i,style] of guides.entries()){
      tip.set(.447,1.274,style%2?.655:-.655).applyMatrix4(kit.joints[guideJoint+i])
      assert.ok(tip.distanceTo(path[i*samples])<1e-5)
      assert.deepEqual(u.flashPos.value[i].toArray().slice(0,3),tip.toArray())
    }
  }
})
