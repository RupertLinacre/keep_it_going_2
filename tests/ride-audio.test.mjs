import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {ascent,fireScore} from '../src/fire-score.ts'
import {tourStats} from '../src/journey.ts'
import {midnight} from '../src/clock-tower.ts'
import {leadOffset} from '../src/train.ts'
import {rideCues} from '../src/ride-cues.ts'

const winter=tourStats(true),midway=tourStats(false),festival=tourStats(false,'bonfire')

test('scenery cues stay on the ride clock from departure to station',()=>{
  for(const route of [winter,midway,festival]){
    const events=rideCues(route)
    assert.deepEqual(rideCues(route),events)
    assert.equal(events.at(-1).sound,'station')
    let time=route.timeAt(route.start)
    for(const cue of events){
      assert.ok(cue.time>=time&&cue.time<route.duration)
      assert.ok(existsSync(new URL('../public/audio/'+cue.sound+'.mp3',import.meta.url)))
      time=cue.time
    }
  }
})

test('clock, ice, globe and tree sounds follow the same landmarks as the lights',()=>{
  const [village,tree]=winter.parts
  const cues=rideCues(winter)
  const first=name=>cues.find(c=>c.sound===name).time
  assert.equal(first('clock'),village.timeAt(midnight))
  assert.equal(first('crystal'),village.duration+tree.timeAt(tree.crossings.cave-leadOffset))
  assert.equal(first('snowfall'),village.duration+tree.timeAt(tree.crossings.globe-leadOffset))
  assert.equal(first('bloom'),village.duration+tree.tree.summit)
  assert.ok(cues.some(c=>c.sound==='sleigh'&&c.time===winter.timeAt(winter.liftStart)))
})

test('the fairground prize bell follows the wheel crown between two spark fountains',()=>{
  const [opening,wheel]=midway.parts
  const {entry,exit}=wheel.feature
  const crown=opening.duration+wheel.timeAt((entry+exit)*.5)
  const events=rideCues(midway)
  const i=events.findIndex(c=>c.time===crown&&c.sound==='prize')
  assert.equal(events[i-1].sound,'sparks')
  assert.equal(events[i+1].sound,'sparks')
})

test('fireworks share the graphical launch and burst times without sounding every rocket',()=>{
  const shells=fireScore(festival.parts[0]).filter(e=>e.type==='shell')
  const cues=rideCues(festival)
  const launches=cues.filter(c=>c.sound==='launch')
  const bursts=cues.filter(c=>c.sound==='bloom'||c.sound==='willow')
  assert.ok(launches.length>1&&launches.length<shells.length/2)
  assert.equal(launches[0].time,shells[0].time)
  assert.equal(launches.length,bursts.length)
  launches.forEach((cue,i)=>{
    assert.ok(shells.some(e=>e.time===cue.time))
    assert.equal(bursts[i].time,cue.time+ascent)
    assert.equal(bursts[i].pan,cue.pan)
  })
})
