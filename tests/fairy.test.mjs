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
