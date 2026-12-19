import test from 'node:test'
import assert from 'node:assert/strict'
import {section} from '../src/journey.ts'
import {elements} from '../src/elements.ts'

test('both worlds deal the same five elements once per deck between regular plots',()=>{
  for(const seed of ['night','orchard','dawn']){
    for(let round=0;round<3;round++){
      const seen=new Set()
      for(let i=0;i<15;i++){
        const id=round*15+i
        const fair=section(seed,id,true),snow=section(seed,id)
        assert.equal(fair.element,snow.element)
        if(i%3!==2){
          assert.equal(fair.element,null)
          assert.equal(fair.plot,id-Math.floor(id/3))
          continue
        }
        assert.equal(fair.feature,null)
        assert.equal(fair.duration,snow.duration)
        for(let d=0;d<fair.length;d+=2)assert.deepEqual(fair.frame(d),snow.frame(d))
        seen.add(fair.element)
      }
      assert.deepEqual(seen,new Set(elements))
    }
  }
})

test('the preview opens with each signature manoeuvre and then rejoins the normal midway',()=>{
  const pieces=elements.map((name,i)=>{
    const part=section('thrills',i,true)
    assert.equal(part.kind,name)
    return part
  })
  const [roll,stall,hat,loop,batwing]=pieces
  const middle=part=>part.frame(part.length/2)
  assert.ok(Math.abs(middle(roll).bank)>3.14)
  assert.ok(Math.abs(roll.frame(roll.length).bank)>6.28)
  for(let s=-7;s<=7;s++)assert.ok(stall.frame(stall.length/2+s).up.y<-.98)
  assert.ok(middle(hat).p.y>19&&hat.boost)
  assert.ok(middle(loop).t.x<-.97&&middle(loop).up.y>.99)
  assert.ok(middle(batwing).t.x<-.99&&middle(batwing).up.y>.99)
  for(const part of pieces){
    let previous=part.frame(0),inversions=0,vertical=0
    for(let s=.1;s<part.length;s+=.1){
      const frame=part.frame(s)
      if(frame.up.y<-.95&&previous.up.y>=-.95)inversions++
      if(Math.abs(frame.t.y)>.99999)vertical+=.1
      assert.ok(frame.up.dot(previous.up)>.998,part.kind)
      assert.ok(frame.t.dot(previous.t)>.998,part.kind)
      previous=frame
    }
    if(part===hat)assert.ok(vertical>2)
    assert.equal(inversions,part===batwing?2:part===roll||part===stall?1:0)
  }
  assert.equal(section('thrills',5,true).feature.name,'wheel')
  assert.equal(section('thrills',6,true).feature.name,'swing')
})

test('the crossover lanes leave room for the cars and riders on every pass',()=>{
  for(const id of [3,4]){
    const part=section('thrills',id)
    const sections=[]
    for(let d=0;d<part.length;d+=.2){
      const {p,up}=part.frame(d)
      const line=[-.84,0,.8,1.55].map(h=>p.clone().addScaledVector(up,h))
      for(let j=0;j<sections.length-25;j++){
        const other=sections[j]
        if(p.distanceToSquared(other[1])>36)continue
        for(const a of line)for(const b of other)assert.ok(a.distanceTo(b)>1.5,part.kind+' at '+d)
      }
      sections.push(line)
    }
  }
})
