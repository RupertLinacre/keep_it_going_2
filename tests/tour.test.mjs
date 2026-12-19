import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Journey,tourDuration,tourSeed,width} from '../src/journey.ts'
import {districts,stops} from '../src/tour.ts'
import {clusterUniforms} from '../src/clusters.ts'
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
      assert.ok(end.p.distanceTo(start.p.clone().add(new T.Vector3(width,0,0)))<1e-6)
      assert.ok(end.up.dot(start.up)>.99999&&end.t.dot(start.t)>.99999)
      assert.ok(Math.abs(part.speed(end.p)-other.speed(start.p))<1e-6)
      time+=part.duration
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
  test(world+' doubles back and keeps the carriages clear on stacked passes',()=>{
    const route=new Journey(tourSeed,!snow,true)
    for(const [id,name] of districts(snow).entries()){
      const part=route.get(id)
      if(part.kind!=='circuit'&&name!=='swing')continue
      let furthest=-Infinity,backtrack=0
      const previous=[]
      for(let d=0;d<part.length;d+=.25){
        const {p,up}=part.frame(d)
        furthest=Math.max(furthest,p.x)
        backtrack=Math.max(backtrack,furthest-p.x)
        const body=[0,.85,1.7].map(h=>p.clone().addScaledVector(up,h))
        for(let j=0;j<previous.length-20;j++){
          const other=previous[j]
          if(other[0].distanceToSquared(p)>25)continue
          for(const a of other)for(const b of body)
            assert.ok(a.distanceTo(b)>1.25,name+' at '+d+' and '+j*.25)
        }
        previous.push(body)
      }
      assert.ok(backtrack>(id===0?32:15))
    }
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
