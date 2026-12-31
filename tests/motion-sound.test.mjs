import test from 'node:test'
import assert from 'node:assert/strict'
import {tourStats} from '../src/journey.ts'
import {soundscape} from '../src/soundscape.ts'
import {doppler,localise} from '../src/listener.ts'
import {rideCues,cueMix} from '../src/ride-cues.ts'
import {RideAudio} from '../src/ride-audio.ts'

const winter=tourStats(true),park=tourStats(false),lake=tourStats(false,'bonfire')

test('approaches sharpen and departures flatten in proportion to speed, independent of update frequency',()=>{
  assert.ok(doppler(-1,1,21)>doppler(-1,1,7))
  assert.ok(doppler(1,1,21)<doppler(1,1,7))
  assert.equal(doppler(1,1.5,18),doppler(2,3,18))
  assert.equal(doppler(0,1,25),1)
  assert.equal(doppler(-1,0,25),1)
  assert.equal(doppler(1,1,0),1)
  assert.ok(doppler(-80,.1,35)<1.09&&doppler(80,.1,35)>.92)
})

test('the foreground is brighter without changing a source’s stereo side or distance',()=>{
  const ear={x:0,y:0,z:0,rightX:1,rightZ:0}
  const point=z=>localise(ear,{x:3,y:0,z})
  const near=point(10),far=point(-10)
  assert.equal(near.pan,far.pan)
  assert.equal(near.distance,far.distance)
  assert.ok(near.cutoff>far.cutoff)
})

test('fast bends load the outside edge and move wind the other way',()=>{
  for(const route of [winter,park,lake]){
    const layer=route===winter?'powder':'flange'
    const sides=new Set()
    for(let d=0;d<route.length;d+=2){
      const slow=soundscape(route,d,6),fast=soundscape(route,d,22)
      assert.ok(slow[layer].level<.009)
      if(fast[layer].level>.075){
        assert.ok(fast.breeze.pan*fast[layer].pan<0)
        assert.ok(fast[layer].rate>slow[layer].rate)
        sides.add(Math.sign(fast[layer].pan))
      }
      if(route===winter&&d>winter.liftStart&&d<winter.length-12)assert.equal(fast.powder.level,0)
    }
    assert.equal(sides.size,2)
  }
  const d=lake.parts[0].cues.spiral+18
  assert.ok(soundscape(lake,d,21).rails.cutoff>soundscape(lake,d,9).rails.cutoff)
})

test('boost air follows actual energy gained, leaving the answer chime and rescue clear',()=>{
  function trigger(delta,quick=2,rescue=false){
    const audio=new RideAudio(true),log=[]
    audio.context={currentTime:1}
    audio.scenery={gain:{value:1,cancelScheduledValues(){},setValueAtTime(){},setTargetAtTime(){}}}
    audio.unlock=()=>{}
    audio.play=(...args)=>log.push(args)
    audio.answer(quick,rescue,delta)
    return log
  }
  const easy=trigger(0),hard=trigger(9)
  assert.deepEqual(easy.map(x=>x[0]),['pearl','pearl'])
  assert.equal(hard[0][0],'slipstream')
  assert.deepEqual(hard.slice(1),easy)
  assert.ok(hard[0][4]>trigger(5)[0][4])
  for(const call of [trigger(8,5),trigger(8,2,true)])assert.deepEqual(call.map(x=>x[0]),['booster','pearl','pearl'])
})

test('fast shells have a shorter second take without replacing an entire display',()=>{
  const cues=rideCues(lake)
  for(const [original,alternative] of [['bloom','peony'],['crackle','chatterjet']]){
    const family=cues.filter(c=>c.sound===original)
    assert.ok(family.every(c=>cueMix(c,7,1,true).sample===original))
    const fast=new Set(family.map(c=>cueMix(c,23,1,true).sample))
    assert.deepEqual(fast,new Set([original,alternative]))
  }
})

test('the nearest active jets travel to both sides on the wheel and firework courses',()=>{
  for(const route of [park,lake]){
    const sides=new Set()
    for(let d=0;d<route.length;d++){
      const {fountain}=soundscape(route,d,19)
      if(fountain.level>.04&&Math.abs(fountain.pan)>.15)sides.add(Math.sign(fountain.pan))
    }
    assert.equal(sides.size,2)
  }
})

test('distant firework reflections arrive later from the opposite side',t=>{
  globalThis.document={hidden:false}
  t.after(()=>{delete globalThis.document})
  const audio=new RideAudio(true)
  audio.context={}
  audio.route=lake
  audio.ear={x:0,y:0,z:0,rightX:1,rightZ:0}
  function bounce(x){
    const events=[]
    audio.play=(...args)=>events.push(args)
    audio.cue({sound:'thunder',time:3,rate:1,pan:0,spot:{x,y:5,z:0}})
    return events[1]
  }
  const left=bounce(-8),right=bounce(21)
  assert.ok(left[2]>0&&right[2]<0)
  assert.ok(right[3]>left[3])
})

test('mechanisms respond to speed while timed bells and cue positions stay fixed',()=>{
  const events=[winter,park,lake].flatMap(rideCues)
  for(const cue of events){
    const slow=cueMix(cue,6,1,false),fast=cueMix(cue,24,1,false)
    if(['clock','prize','station'].includes(cue.sound))assert.equal(slow.rate,fast.rate)
    if(['chains','hooves','touchdown','swoop','rattle'].includes(cue.sound)){
      assert.ok(fast.rate>slow.rate&&fast.gain>slow.gain)
      assert.notEqual(fast.rate,cueMix(cue,24,2,false).rate)
    }
    assert.deepEqual(fast,cueMix(cue,24,1,false))
  }
})
