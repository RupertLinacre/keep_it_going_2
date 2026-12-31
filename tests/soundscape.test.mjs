import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {tourStats} from '../src/journey.ts'
import {passage,soundscape} from '../src/soundscape.ts'

const winter=tourStats(true),midway=tourStats(false),festival=tourStats(false,'bonfire')

test('each world has all its continuous sounds ready at departure',()=>{
  for(const route of [winter,midway,festival]){
    const initial=soundscape(route,route.start,0)
    for(const name of Object.keys(initial)){
      assert.ok(existsSync(new URL('../public/audio/'+name+'.wav',import.meta.url)))
    }
    for(let d=0;d<=route.length;d+=2){
      for(const [name,{level,rate=1,pan=0}] of Object.entries(soundscape(route,d,25))){
        assert.ok(name in initial)
        assert.ok(level>=0&&level<1)
        assert.ok(Math.abs(pan)<=1)
        assert.ok(rate>0&&rate<=2)
      }
    }
  }
})

test('midway loudspeakers change in level and brightness across plots without changing tempo',()=>{
  const samples=[]
  for(let d=midway.start;d<midway.length;d+=2){
    const slow=soundscape(midway,d,6),fast=soundscape(midway,d,25)
    assert.deepEqual(slow.pulse,fast.pulse)
    assert.equal(slow.pulse.rate??1,1)
    assert.ok(fast.rails.rate>slow.rails.rate)
    samples.push(slow.pulse)
  }
  samples.sort((a,b)=>a.level-b.level)
  assert.ok(samples[0].level>0)
  assert.ok(samples.at(-1).level>samples[0].level*1.8)
  assert.ok(samples.at(-1).cutoff>samples[0].cutoff*4)
  let join=0
  for(const part of midway.parts.slice(0,-1)){
    join+=part.length
    const a=soundscape(midway,join-.01,20),b=soundscape(midway,join+.01,20)
    assert.ok(Math.abs(a.pulse.level-b.pulse.level)<.01)
    assert.ok(Math.abs(a.crowd.pan-b.crowd.pan)<.01)
  }
})

test('fire moves across the stereo field on the spiral and recedes by the lakeside',()=>{
  const {spiral,village,lakeLoop,returnBend}=festival.parts[0].cues
  const at=d=>soundscape(festival,d,18)
  const turn=(village-spiral)/1.5
  const a=at(spiral+turn*.25),b=at(spiral+turn*.75)
  assert.ok(a.embers.pan<-.2&&b.embers.pan>.2)
  assert.ok(at(spiral).hearth.level>at(village).hearth.level)
  assert.ok(a.embers.level>at(lakeLoop).embers.level*3)
  assert.ok(at(lakeLoop).water.level>a.water.level*3)
  assert.ok(at(lakeLoop).water.level>at((lakeLoop+returnBend)/2).water.level)
})

test('runners lift clear of the track during sleigh flight and return at landing',()=>{
  assert.ok(soundscape(winter,winter.start,16).runner)
  const air=soundscape(winter,winter.liftStart+1,16)
  assert.ok(!air.runner&&!air.rails&&!air.pulse&&!air.embers)
  const ground=soundscape(winter,winter.length-6,16)
  assert.ok(ground.runner&&ground.breeze.level<air.breeze.level)
})

test('crossing the station changes neither the gain nor pitch at the join',()=>{
  for(const [from,to] of [[winter,midway],[midway,festival],[festival,winter]]){
    const enter=passage(from,from.length-23,19,undefined,to)
    const a=passage(from,from.length,19,undefined,to),b=passage(to,0,19,from)
    const leave=passage(to,23,19,from)
    assert.ok(a.canopy.level>.25&&enter.canopy.level===0&&leave.canopy.level===0)
    assert.deepEqual(Object.keys(a).sort(),Object.keys(b).sort())
    for(const name in a){
      for(const prop of ['level','pan','rate','cutoff']){
        assert.ok(Math.abs((a[name][prop]??0)-(b[name][prop]??0))<1e-8,name+' '+prop)
      }
    }
    assert.equal(passage(to,to.start,19).canopy.level,0)
    if(to===midway){
      assert.ok(enter.pulse.level<a.pulse.level&&a.pulse.level<leave.pulse.level)
      assert.ok(enter.pulse.cutoff<leave.pulse.cutoff)
    }
  }
})

test('wind rises with fast descents and falls away on a slow pass',()=>{
  for(const route of [winter,midway,festival]){
    let strong=0
    for(let d=0;d<route.length;d+=2){
      const fast=soundscape(route,d,23).dive
      if(fast.level>.2){
        strong++
        assert.ok(route.grade(d+23*.06)<-.3)
        assert.equal(soundscape(route,d,7).dive.level,0)
      }
    }
    assert.ok(strong>0)
  }
})

test('the cave shelters the train, and jets follow their visual runs',()=>{
  const [village,tree]=winter.parts
  const cave=village.length+tree.crossings.cave
  assert.ok(soundscape(winter,cave,18).grove.level<soundscape(winter,cave-30,18).grove.level*.35)
  const [opening,wheel]=midway.parts
  const fireAt=d=>soundscape(midway,opening.length+d,18).fountain.level
  assert.equal(fireAt(wheel.feature.entry-5),0)
  assert.ok(fireAt((wheel.feature.entry+wheel.feature.exit)/2)>.1)
  assert.equal(fireAt(wheel.feature.exit+16),0)
  assert.equal(soundscape(festival,festival.start,18).fountain.level,0)
  assert.ok(soundscape(festival,festival.parts[0].cues.spiral+12,18).fountain.level>0)
})
