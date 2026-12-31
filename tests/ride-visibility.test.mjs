import assert from 'node:assert/strict'
import test from 'node:test'
import {RideAudio} from '../src/ride-audio.ts'
import {tourStats} from '../src/journey.ts'

// A running loop with a four-second sample, about to wrap at 1.5× speed.
function playing(t){
  let timer
  globalThis.window={
    setTimeout(fn){timer=fn;return 1},
    clearTimeout(){timer=undefined}
  }
  t.after(()=>{delete globalThis.window})
  const audio=new RideAudio(true)
  const gain={value:.25,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}}
  const source={context:{currentTime:3},loop:true,buffer:{duration:4},
    playbackRate:{value:1.5},stop(time){this.stopped=time}}
  const loop={source,gain:{gain},start:0,updated:2,offset:3}
  audio.loops.set('rails',loop)
  audio.live.add(loop)
  return {audio,source,get timer(){return timer}}
}

test('hiding during a settings fade saves the current playhead without waiting for timers',t=>{
  const game=playing(t),{audio,source}=game
  audio.quiet('settings')
  assert.ok(game.timer)
  audio.quiet('hidden')
  assert.equal(game.timer,undefined)
  assert.equal(source.stopped,3.032)
  assert.equal(audio.loops.size,0)
  assert.equal(audio.offsets.get('rails'),.5)
  audio.reset()
  assert.equal(audio.offsets.size,0)
})

test('hiding a paused game preserves saved positions until the player mutes',t=>{
  const game=playing(t),{audio,source}=game
  audio.quiet('pause')
  source.context.currentTime=3.25
  game.timer()
  source.context.currentTime=7
  audio.quiet('hidden')
  assert.equal(audio.offsets.get('rails'),.875)
  audio.setEnabled(false)
  assert.equal(audio.offsets.size,0)
})

test('a hidden page holds the queue and the first landmark has priority on return',t=>{
  globalThis.document={hidden:true}
  t.after(()=>{delete globalThis.document})
  const audio=new RideAudio(true),requested=[]
  // Keep every request in flight so the loader reaches its concurrency limit.
  audio.load=(_,name)=>{requested.push(name);return new Promise(()=>{})}
  const route=tourStats(true)
  audio.prepare({},route)
  assert.deepEqual(requested,[])
  document.hidden=false
  audio.pump({})
  assert.equal(requested.length,4)
  assert.deepEqual(requested.slice(0,3),['sleigh','skates','tock'])
})

test('a boost that overtakes a launch fades the whistle on the burst',t=>{
  const {audio,source}=playing(t)
  const voice=audio.loops.get('rails')
  source.loop=false
  const route=tourStats(false,'bonfire')
  const cue=audio.score(route).find(c=>c.sound==='launch')
  audio.route=route
  audio.emitters.set(voice,{spot:cue.spot,route})
  audio.time=audio.score(route).find(c=>c.sound==='bloom').time
  audio.positionSources({},source.context.currentTime)
  assert.equal(source.stopped,3.045)
})
