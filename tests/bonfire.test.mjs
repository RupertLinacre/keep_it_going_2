import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Journey,tourStats,tourSeed,stationTime} from '../src/journey.ts'
import {bonfireSeed,stops} from '../src/tour.ts'
import {decodeVisibility,decodeTour} from '../src/tour-format.ts'
import {leadOffset} from '../src/train.ts'
import {fireScore,portals,wheelAngle,shellType,displays} from '../src/fire-score.ts'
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
  for(const [start,end] of [[c.wheel,c.ridge],[c.roll,c.shore],[c.lakeLoop,c.returnBend],[c.corkscrew,c.finale]])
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
    assert.ok(event.time>stationTime+2.5)
    assert.ok(Math.abs(part.distance(event.time)+leadOffset-(event.at??event.d))<1e-6)
  }
  assert.equal(wheelAngle(-1),0)
  assert.ok(wheelAngle(3)>Math.PI)
})

test('the show rewinds with the train and uses fewer particles on Eco',()=>{
  const u=flashUniforms(),show=fireShow(u,part)
  function snapshot(time,level){
    show.update(route.at(time),level)
    return [show.rockets,show.shells,show.flames,show.jets,show.smoke].map(({geometry:g})=>({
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
  for(const layer of snapshot(stationTime,2).slice(0,2))assert.equal(layer.events.length,0)
})

test('the festival light and visibility bakes match this route and reject the midway',()=>{
  for(const [name,decode] of [['tour',decodeTour],['visibility',decodeVisibility]]){
    const data=gunzipSync(readFileSync(new URL('../src/gi/'+name+'-bonfire.bin',import.meta.url)))
    assert.throws(()=>decode(data,false,tourStats(false).length),/route/)
    assert.ok(decode(data,false,part.length).length>0)
  }
})

test('rockets leave both sides of the rails and fan out on the lake loop and corkscrew',()=>{
  const shots=fireScore(part).filter(e=>e.type==='shell')
  assert.ok(new Set(shots.map(e=>e.style)).size>=9)
  for(const {at,p,axis} of shots){
    const frame=part.frame(at)
    const delta=p.clone().sub(frame.p)
    assert.ok(Math.abs(delta.dot(frame.t))<1e-6)
    assert.ok(Math.abs(Math.abs(delta.dot(frame.right))-.97)<1e-6)
    assert.ok(Math.abs(delta.dot(frame.up)+.18)<1e-6)
    assert.ok(p.y+axis.y>=4.19)
  }
  for(const [start,end] of [[c.lakeLoop,c.returnBend],[c.corkscrew,c.finale]]){
    const fan=shots.filter(e=>e.at>=start&&e.at<end)
    assert.ok(fan.length>=16)
    for(const key of ['x','z']){
      assert.ok(fan.some(e=>e.axis[key]>1)&&fan.some(e=>e.axis[key]<-1))
    }
    assert.ok(fan.some(e=>e.axis.y>6)&&fan.some(e=>e.axis.y< -4))
  }
})

test('each section keeps one display family and colour palette throughout',()=>{
  const shots=fireScore(part).filter(e=>e.type==='shell')
  for(const [i,name] of fireStops.entries()){
    const end=c[fireStops[i+1]]??part.length
    const group=shots.filter(e=>e.at>=c[name]&&e.at<end)
    assert.ok(group.length,name)
    assert.deepEqual([...new Set(group.map(e=>e.style))],[displays[name].shell],name)
    assert.ok(group.every(e=>displays[name].colours.includes(e.colour)),name)
  }
  assert.equal(displays.lakeLoop.shell,shellType.pistil)
  assert.equal(displays.corkscrew.shell,shellType.crossette)
  assert.equal(displays.finale.shell,shellType.brocade)
  assert.equal(new Set(shots.map(e=>e.style)).size,Object.keys(shellType).length)
  assert.equal(new Set(['wheel','lakeLoop','corkscrew','roll'].map(s=>displays[s].shell)).size,4)
})

test('the comet leaves before the burst and the busiest volleys fit on Eco',()=>{
  const shots=fireScore(part).filter(e=>e.type==='shell')
  const show=fireShow(flashUniforms(),part)
  for(const {time} of shots){
    show.update(route.at(time+.01),0)
    const visible=shots.filter(e=>time+.01>=e.time&&time+.01-e.time<2.02)
    assert.equal(show.rockets.geometry.instanceCount,visible.length)
    const bursts=shots.filter(e=>{
      const end=e.style===shellType.willow?5:e.style===shellType.brocade?4.2:4
      return time+.01-e.time>=.85&&time+.01-e.time<=end
    })
    assert.equal(show.shells.geometry.instanceCount,bursts.length)
  }
  show.update(route.at(shots[0].time+.35),2)
  assert.equal(show.rockets.geometry.instanceCount,1)
  assert.equal(show.shells.geometry.instanceCount,0)
  show.update(route.at(shots[0].time+1),2)
  assert.equal(show.shells.geometry.instanceCount,1)
})

test('the travelling light arcs above the launch chord and reaches the burst without a jump',()=>{
  const u=flashUniforms(),show=fireShow(u,part)
  const {time,p,axis}=fireScore(part).find(e=>e.type==='shell')
  function lightAt(age,index){
    const pass=route.at(time+age)
    show.update(pass,2)
    const v=u.flashPos.value[index]
    return p.clone().set(v.x+pass.x,v.y,v.z+pass.z)
  }
  assert.ok(lightAt(0,2).distanceTo(p)<1e-5)
  const halfway=lightAt(.425,2).sub(p)
  const progress=halfway.x/axis.x
  assert.ok(progress>.5&&progress<1)
  assert.ok(halfway.y>progress*axis.y)
  const burst=lightAt(.85001,3)
  assert.ok(burst.distanceTo(p.clone().add(axis))<1e-5)
  assert.ok(lightAt(.84999,2).distanceTo(burst)<.001)
})
