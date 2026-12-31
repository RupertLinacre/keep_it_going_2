import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {tourStats} from '../src/journey.ts'
import {soundscape} from '../src/soundscape.ts'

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
