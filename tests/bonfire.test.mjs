import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Journey,tourStats,tourSeed} from '../src/journey.ts'
import {bonfireSeed,stops} from '../src/tour.ts'
import {decodeVisibility,decodeTour} from '../src/tour-format.ts'
import {leadOffset} from '../src/train.ts'
import {fireScore,portals,wheelAngle} from '../src/fire-score.ts'
import {flashUniforms,fireShow} from '../src/fire-show.ts'
import {fireStops} from '../src/bonfire-route.ts'

const route=new Journey(bonfireSeed,true,true)
const part=route.get(0),c=part.cues

test('Bonfire Night connects the midway exit to Lapland through matching station sockets',()=>{
  assert.equal(part.district,'bonfire')
  assert.deepEqual(stops(part.district),[])
  assert.equal(tourStats(false,bonfireSeed).duration,part.duration)
  assert.equal(new Journey(bonfireSeed,false,true).get(0).district,'village')
  const midway=new Journey(tourSeed,true,true).get(2)
  const village=new Journey(tourSeed,false,true).get(0)
  for(const [left,right] of [[midway,part],[part,village],[route.get(-1),part],[part,route.get(1)]]){
    const a=left.frame(left.length),b=right.frame(0)
    assert.ok(Math.abs(a.p.y-b.p.y)<1e-6)
    assert.ok(a.t.dot(b.t)>.99999&&a.up.dot(b.up)>.99999)
    assert.ok(Math.abs(left.speed(a.p)-right.speed(b.p))<1e-6)
    if(left.kind==='tunnel'||right.kind==='tunnel')
      assert.ok(a.p.add(left.origin).distanceTo(b.p.add(right.origin))<1e-6)
  }
})

test('the spiral, wheel loop and rolling arches clear the other passes of the train',()=>{
  for(const [start,end] of [[c.wheel,c.ridge],[c.roll,c.shore]])
    assert.ok(part.frame((start+end)/2).up.y<-.96)
  const sweep=[]
  let last=part.frame(0)
  for(let s=0;s<part.length;s+=.25){
    const frame=part.frame(s),{p,up}=frame
    assert.ok(last.up.dot(up)>.98,'sudden bank at '+s)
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

test('every leg has effects timed to the lead car, including the inverted hoops',()=>{
  const cues=fireScore(part)
  assert.ok(cues.filter(e=>e.type==='shell').length>=70)
  for(const [i,name] of fireStops.entries()){
    const end=c[fireStops[i+1]]??part.length
    assert.ok(cues.some(e=>e.at>=c[name]&&e.at<end),name)
  }
  assert.equal(portals(part).length,12)
  for(const event of [...cues,...portals(part)]){
    if(event.time<0)continue // The welcome salute precedes the station.
    assert.ok(Math.abs(part.distance(event.time)+leadOffset-(event.at??event.d))<1e-6)
  }
  assert.equal(wheelAngle(-1),0)
  assert.ok(wheelAngle(3)>Math.PI)
})

test('the show rewinds with the train and uses fewer particles on Eco',()=>{
  const u=flashUniforms(),show=fireShow(u,part)
  function snapshot(time,level){
    show.update(route.at(time),level)
    return [show.shells,show.flames,show.jets,show.smoke].map(({geometry:g})=>({
      count:g.drawRange.count,
      events:g.attributes.source.array.slice(0,g.instanceCount*4)
    }))
  }
  const t=part.timeAt(c.finale+22)
  const high=snapshot(t,2)
  assert.ok(high.every(layer=>layer.events.length>0))
  const eco=snapshot(t,0)
  assert.ok(eco.every((layer,i)=>layer.count<high[i].count))
  snapshot(part.timeAt(c.wheel),1)
  assert.deepEqual(snapshot(t,2),high)
  assert.equal(snapshot(0,2)[0].events.length,4)
})

test('the festival light and visibility bakes match this route and reject the midway',()=>{
  for(const [name,decode] of [['tour',decodeTour],['visibility',decodeVisibility]]){
    const data=gunzipSync(readFileSync(new URL('../src/gi/'+name+'-bonfire.bin',import.meta.url)))
    assert.throws(()=>decode(data,false,tourStats(false).length),/route/)
    assert.ok(decode(data,false,part.length).length>0)
  }
})
