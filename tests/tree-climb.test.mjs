import test from 'node:test'
import assert from 'node:assert/strict'
import {Journey,section} from '../src/journey.ts'
import {leadOffset} from '../src/train.ts'
import {fir,spiral} from '../src/tree-climb.ts'
import {landscape} from '../src/tiles.ts'

test('the Lapland spiral returns between the shared elements in place of wheel plots',()=>{
  for(const id of [0,10,21,105]){
    const part=section('night',id)
    assert.ok(part.tree&&part.boost)
    assert.equal(part.element,null)
    assert.equal(section('night',id,true).tree,null)
    assert.equal(section('night',id+1).tree,null)
  }
  assert.equal(section('thrills',0).element,'heartline')
  assert.ok(section('thrills',5).tree)
})

test('each successive turn climbs, tightens and clears the decorated branches',()=>{
  const part=section('night',0)
  const {entry,exit,turn}=part.tree
  assert.equal(turn(entry),0)
  assert.equal(turn(exit),3)
  let radius=Infinity,y=0
  for(let d=entry;d<exit;d+=.08){
    const {p,up,right}=part.frame(d)
    const r=Math.hypot(p.x,p.z-fir.z)
    // The sampled rail follows chords, up to 0.26 mm inside the arc.
    assert.ok(r<radius+.00026&&p.y>y)
    assert.ok(p.distanceTo(spiral(turn(d)/fir.turns))<.001)
    radius=r
    y=p.y
    // Sweep both sides up to the top of the bear's hat against a
    // conservative cylinder around each tier including its ornaments.
    for(const h of [.12,.72,1.27,1.77])for(const side of [-.5,.5]){
      const q=p.clone().addScaledVector(up,h).addScaledVector(right,side)
      for(let i=0;i<6;i++){
        const dy=q.y-(1.99+2.55*i)
        if(dy<-.9||dy>3.85)continue
        assert.ok(Math.hypot(q.x,q.z-fir.z)>(7.35-1.06*i)*1.07+.4)
      }
    }
  }
})

test('summit ignition follows the front runner and replays on the same tick',()=>{
  const route=new Journey('night'),part=route.get(0)
  const {summit,exit}=part.tree
  const cue=route.at(summit)
  assert.ok(Math.abs(cue.d+leadOffset-exit)<1e-6)
  assert.ok(Math.abs(cue.lights.turn-fir.turns)<1e-6)
  assert.equal(cue.lights.age,0)
  assert.ok(route.at(summit+.8).lights.age>.79)
  assert.equal(route.at(part.duration+.1).lights,null)
  assert.ok(route.at(summit-.1).lights.turn<fir.turns)
  assert.deepEqual(route.at(summit).lights,cue.lights)
})

test('garlands, rails and the topper have separate light sources across the climb',()=>{
  const {k}=landscape('night',section('night',0),true)
  const garlands=[0,0,0],rail=[0,0,0]
  let topper=0
  k.kinds.forEach((kind,i)=>{
    const [,glow,phase,zone]=k.sources.properties.slice(i*4,i*4+4)
    if(zone!==6||glow<2)return
    if(phase<0){topper++;return}
    assert.ok(phase<fir.turns)
    if(kind==='tree')garlands[Math.floor(phase)]++
    else if(kind==='bulb')rail[Math.floor(phase)]++
  })
  assert.ok(topper>=11)
  assert.ok(garlands.every(n=>n>40))
  assert.ok(rail.every(n=>n>40))
})
