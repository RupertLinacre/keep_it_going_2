import test from 'node:test'
import assert from 'node:assert/strict'
import {SceneFrames} from '../src/quality.ts'

test('a slow worker keeps only the latest redraw and measures actual draw intervals',()=>{
  const frames=new SceneFrames()
  assert.equal(frames.begin(100),0)
  for(let t=116;t<200;t+=16){
    frames.request()
    assert.equal(frames.begin(t),null)
  }
  frames.finish()
  assert.equal(frames.begin(200),100)
  frames.finish()
  assert.equal(frames.begin(216),null)
  frames.resetClock()
  frames.request()
  assert.equal(frames.begin(3000),0)
})

test('the local renderer yields to the answer board without losing a stationary redraw',()=>{
  const frames=new SceneFrames()
  assert.equal(frames.begin(100,true),null)
  assert.equal(frames.begin(116),0)
  frames.finish(121,5)
  frames.request()
  assert.equal(frames.begin(132,true),null)
  assert.equal(frames.begin(148),32)
})

test('after a slow draw, rapid input gets priority while animations keep making progress',()=>{
  const frames=new SceneFrames()
  assert.equal(frames.begin(100),0)
  frames.finish(180,80)
  frames.request()
  assert.equal(frames.begin(184),null)
  assert.equal(frames.begin(200,true),null)
  assert.equal(frames.begin(240,true),null)
  assert.equal(frames.begin(264),null)
  assert.equal(frames.begin(280,true),180)
})
