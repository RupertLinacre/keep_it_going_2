import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Journey,tourDuration,tourSeed} from '../src/journey.ts'
import {districts,stops,cave,globe} from '../src/tour.ts'
import {leadOffset} from '../src/train.ts'
import {clusterUniforms} from '../src/clusters.ts'
import {poseReindeer} from '../src/reindeer.ts'
import {stream} from '../src/stream.ts'

for(const snow of [false,true]){
  const world=snow?'Lapland':'Fairground'
  test(world+' has a continuous open route right through to the other world',()=>{
    const tour=new Journey(tourSeed,!snow,true)
    const next=new Journey(tourSeed,snow,true)
    let time=0
    const plan=districts(snow)
    for(const [id,district] of plan.entries()){
      const part=tour.at(time).piece
      assert.equal(part.district,district)
      const other=id+1===plan.length?next.get(0):tour.get(id+1)
      const end=part.frame(part.length),start=other.frame(0)
      const socket=tour.get(id+1)
      assert.ok(end.p.clone().add(part.origin).distanceTo(socket.point(0).add(socket.origin))<1e-6)
      assert.ok(Math.abs(end.p.y-start.p.y)<1e-6)
      assert.ok(end.up.dot(start.up)>.99999&&end.t.dot(start.t)>.99999)
      assert.ok(Math.abs(part.speed(end.p)-other.speed(start.p))<1e-6)
      time+=part.duration
      if(id+1<plan.length){
        const before=tour.at(time-.0001),after=tour.at(time)
        for(const offset of [-3,0,3])
          assert.ok(before.point(before.d+offset).distanceTo(after.point(offset))<.01)
        assert.ok(Math.abs(before.view.y-after.view.y)<.01)
        assert.ok(Math.abs(before.view.zoom-after.view.zoom)<.01)
      }
    }
    assert.equal(time,tourDuration(snow))
    assert.equal(tour.at(time-.001).piece.district,plan.at(-1))
    assert.equal(tour.at(0).piece.district,plan[0])
    if(snow){
      assert.ok(tour.get(1).tree)
      assert.equal(tour.get(2).flight,'takeoff')
      assert.equal(tour.get(3).flight,'landing')
    }
  })
  test(world+' rolls through a corkscrew and a vertical loop with continuous carriage orientation',()=>{
    const route=new Journey(tourSeed,!snow,true)
    for(const [id,kind] of ['corkscrew','loop'].entries()){
      const part=route.get(id)
      const {entry,exit}=part.inversion
      assert.equal(part.inversion.kind,kind)
      const a=part.frame(entry),b=part.frame(exit),top=part.frame((entry+exit)/2)
      assert.ok(a.up.y>.99&&b.up.y>.99&&top.up.y<-.99)
      assert.ok(a.t.dot(b.t)>.999)
      if(kind==='loop'){
        assert.ok(top.t.dot(a.t)<-.95&&top.p.y-a.p.y>13)
        assert.ok(a.p.distanceTo(b.p)>3)
        if(snow)assert.ok(part.crossings.cave<entry&&exit<part.crossings.globe)
        else assert.ok(exit<part.feature.entry)
      }else{
        assert.ok(top.t.dot(a.t)>0&&top.p.y-a.p.y>7)
        assert.ok(b.p.x-a.p.x>20)
      }
      let last=part.frame(entry-1)
      for(let d=entry-1;d<=exit+1;d+=.1){
        const f=part.frame(d)
        assert.ok(last.right.dot(f.right)>.99&&last.up.dot(f.up)>.99&&last.t.dot(f.t)>.99)
        last=f
      }
    }
  })

  test(world+' uses the full depth of the model and clears tracks in other districts',()=>{
    const route=new Journey(tourSeed,!snow,true)
    const previous=[],bounds=new T.Box3()
    let dx=0,dz=0,furthest=-Infinity,backtrack=0
    for(const [id,name] of districts(snow).entries()){
      const part=route.get(id)
      for(let d=0;d<part.length;d+=.25){
        const {p,up}=part.frame(d)
        p.add(part.origin)
        bounds.expandByPoint(p)
        furthest=Math.max(furthest,p.x)
        backtrack=Math.max(backtrack,furthest-p.x)
        if(previous.length){
          const last=previous.at(-1)[0]
          dx+=Math.abs(p.x-last.x)
          dz+=Math.abs(p.z-last.z)
        }
        const body=[0,.85,1.7].map(h=>p.clone().addScaledVector(up,h))
        for(let j=0;j<previous.length-20;j++){
          const other=previous[j]
          if(other[0].distanceToSquared(p)>25)continue
          for(const a of other)for(const b of body)
            assert.ok(a.distanceTo(b)>1.25,name+' at '+d+' and '+j*.25)
        }
        previous.push(body)
      }
    }
    const size=bounds.getSize(new T.Vector3())
    assert.ok(size.z>70&&size.z>size.x*.65)
    assert.ok(dz>dx*.7)
    assert.ok(backtrack>size.x*.35)
  })
}

test('all seven attractions take their turn and can be revisited by seeking',()=>{
  const u={...clusterUniforms(),rideCenter:{value:new T.Vector2()},swingCenter:{value:new T.Vector2()}}
  const route=stream(tourSeed,false,new T.ShaderMaterial(),u,true)
  const order=[]
  let start=0
  for(const [id,name] of districts(false).entries()){
    const part=route.journey.get(id)
    const rides=stops(name)
    let last=0
    for(const ride of rides){
      assert.equal(ride.start,last)
      const sample=route.journey.at(start+part.duration*(ride.start+ride.end)*.5)
      assert.equal(sample.id,id)
      const {kit}=route.update(sample)
      const {current,gain}=route.animate(sample,kit)
      assert.equal(current.name,ride.name)
      assert.equal(gain,1)
      assert.ok(kit.sources.properties.some((n,i)=>i%4===3&&n===current.zone))
      order.push(current.name)
      last=ride.end
    }
    assert.equal(last,1)
    start+=part.duration
  }
  assert.deepEqual(order,['sizzler','helter','surf','wheel','pendulum','waltzer','swing'])
  const first=route.journey.at(1)
  assert.equal(route.animate(first,route.update(first).kit).current.name,'sizzler')
  route.dispose()
})

test('all seven rides keep running to the exit and rewind with the train',()=>{
  const u={...clusterUniforms(),rideCenter:{value:new T.Vector2()},swingCenter:{value:new T.Vector2()}}
  const route=stream(tourSeed,false,new T.ShaderMaterial(),u,true)
  const joints={sizzler:1,surf:48,wheel:50,pendulum:29,waltzer:32,swing:12}
  function sample(seconds){
    const p=route.journey.at(seconds)
    const {kit}=route.update(p)
    const {shows,power,swing,riders}=route.animate(p,kit)
    // Ignore translations from the moving camera.
    const rotations=Object.values(joints).map(id=>kit.joints[id].toArray().slice(0,12))
    return {rotations,riders:riders.toArray(),lights:[power,swing.power,...shows.map(s=>s.y)]}
  }
  const end=tourDuration(false)
  const a=sample(end-1.85),b=sample(end-1.37)
  assert.deepEqual(a.lights,Array(7).fill(1))
  for(const [i,name] of Object.keys(joints).entries())
    assert.notDeepEqual(a.rotations[i],b.rotations[i],name)
  assert.ok(a.riders.some(v=>v>0))
  assert.notDeepEqual(a.riders,b.riders,'helter-skelter')
  const start=sample(0)
  assert.deepEqual(start.lights,Array(7).fill(0))
  assert.deepEqual(start.riders,Array(4).fill(-1))
  assert.deepEqual(sample(end-1.85),a)
  route.dispose()
})

test('the sleigh runs low through the cave and spirals down the outside of the globe',()=>{
  const journey=new Journey(tourSeed,false,true)
  const part=journey.get(1)
  const {cave:ice,globe:glass,globeExit:exit}=part.crossings
  assert.ok(ice<glass&&glass<exit&&exit<part.tree.entry)
  const world=d=>part.point(d).add(part.origin)
  const centre=world(ice)
  assert.ok(Math.hypot(centre.x-cave.x,centre.z-cave.z)<.12)
  for(let d=ice-9;d<ice+9;d+=.25){
    assert.ok(world(d).y>.6&&world(d).y<1.15)
  }
  const pivot=new T.Vector3(globe.x,globe.y,globe.z)
  assert.ok(world(glass).y>globe.y+globe.radius-1)
  assert.ok(Math.abs(world(exit).y-globe.deck)<.5)
  let sweep=0,last=world(glass).sub(pivot)
  for(let i=1;i<=500;i++){
    const d=glass+(exit-glass)*i/500
    const p=world(d).sub(pivot)
    assert.ok(p.y<last.y)
    const angle=Math.atan2(last.x*p.z-last.z*p.x,last.x*p.x+last.z*p.z)
    assert.ok(angle>0&&angle<.04)
    sweep+=angle
    last=p
  }
  assert.ok(sweep>2*Math.PI)
  // Sweep the banked carriage corners including the two tangent joins.
  for(let d=glass-15;d<=exit+15;d+=.1){
    const {p,t,up,right}=part.frame(d)
    p.add(part.origin)
    for(const h of [-.48,1.8])for(const w of [-.7,.7])for(const l of [-.7,.7]){
      const q=p.clone().addScaledVector(up,h).addScaledVector(right,w).addScaledVector(t,l)
      assert.ok(q.distanceTo(pivot)>globe.radius+.4)
    }
  }
  for(const fraction of [0,.25,.5,.75,1]){
    const time=journey.get(0).duration+part.timeAt(glass+(exit-glass)*fraction)
    assert.ok(Math.abs(journey.at(time).winter.descent-fraction)<1e-6)
  }
  for(const [name,dist] of Object.entries(part.crossings)){
    let lo=0,hi=part.duration
    for(let i=0;i<32;i++){
      const t=(lo+hi)/2
      if(part.distance(t)+leadOffset<dist)lo=t
      else hi=t
    }
    const t=journey.get(0).duration+hi
    const cue=journey.at(t).winter
    assert.ok(Math.abs(cue[name])<1e-5)
    assert.ok(journey.at(t+1).winter[name]>0)
    assert.ok(journey.at(t-1).winter[name]<0)
    assert.deepEqual(journey.at(t).winter,cue)
  }
})

test('the Lapland train returns to the same village and the team clears the exit roof',()=>{
  const stacks=Array.from({length:24},()=>new T.Vector3())
  const u={...clusterUniforms(),stacks:{value:stacks}}
  const route=stream(tourSeed,true,new T.ShaderMaterial(),u,true)
  const {journey}=route
  const start=journey.at(1)
  const {kit,baked}=route.update(start)
  const chimneys=p=>stacks.filter(v=>v.y>0).map(v=>
    v.clone().add(p.piece.origin).add(new T.Vector3(p.x,0,p.z)))
  const village=chimneys(start)
  assert.equal(village.length,24)
  const end=tourDuration(true)
  const landing=journey.at(end-4)
  assert.equal(route.update(landing).baked,baked)
  chimneys(landing).forEach((p,i)=>assert.ok(p.distanceTo(village[i])<1e-6))
  const station=landing.piece.point(landing.piece.length)
  let overhead=false
  for(let t=end-4;t<end;t+=.02){
    const p=journey.at(t)
    poseReindeer(kit,p)
    for(const id of [26,36,46]){
      const deer=new T.Vector3().setFromMatrixPosition(kit.joints[id])
      if(Math.abs(deer.x+p.x-station.x)>6)continue
      assert.ok(deer.y>7)
      overhead=true
    }
  }
  assert.ok(overhead)
  route.dispose()
})

test('the midway corkscrew keeps the helter-skelter camera angle and zoom',()=>{
  const route=new Journey(tourSeed,true,true)
  const part=route.get(0)
  const {entry,exit}=part.inversion
  const slide=route.at(part.timeAt(exit+20)).view
  for(let d=0;d<=exit+16;d+=.5){
    const view=route.at(part.timeAt(d)).view
    assert.equal(view.sideOffset,0)
    assert.equal(view.rollView,0)
    assert.equal(view.zoom,slide.zoom)
  }
})
