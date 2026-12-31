import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {tourStats} from '../src/journey.ts'
import {bendAt} from '../src/track-bend.ts'

test('passenger right is positive and a wider bend is gentler',()=>{
  function arc(radius){
    const length=30
    const point=d=>new Vector3(radius*Math.sin(d/radius),0,radius*(1-Math.cos(d/radius)))
    return {length,parts:[{length,point,origin:new Vector3()}]}
  }
  for(const radius of [7,-7,14,-14]){
    const route=arc(radius)
    assert.ok(Math.abs(bendAt(route,15)-7/radius)<.04)
    route.parts[0].point=()=>assert.fail('a prepared route must not resample the track')
    assert.equal(Math.sign(bendAt(route,12.3)),Math.sign(radius))
  }
})

test('turns stay continuous across all sections and centred at both station ends',()=>{
  for(const route of [tourStats(true),tourStats(false),tourStats(false,'bonfire')]){
    assert.equal(bendAt(route,-1),0)
    assert.equal(bendAt(route,route.length+1),0)
    let previous=0
    for(let d=0;d<=route.length;d+=.25){
      const turn=bendAt(route,d)
      assert.ok(Math.abs(turn)<=1)
      assert.ok(Math.abs(turn-previous)<.12)
      previous=turn
    }
  }
})

test('the bonfire spiral pulls left while the vertical loops have little lateral motion',()=>{
  const route=tourStats(false,'bonfire')
  const {spiral,village,wheel,ridge,lakeLoop,returnBend}=route.parts[0].cues
  for(let d=spiral+6;d<village-6;d++)assert.ok(bendAt(route,d)<-.55)
  for(const [from,to] of [[wheel,ridge],[lakeLoop,returnBend]]){
    for(let d=from;d<to;d+=.25)assert.ok(Math.abs(bendAt(route,d))<.15)
  }
})
