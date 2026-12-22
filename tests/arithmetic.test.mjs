import test from 'node:test'
import assert from 'node:assert/strict'
import {MathsRide,allTables,chimePitch,levels,questions,tablesFor} from '../src/arithmetic.ts'
import {Journey,randomFor,stationTime,tourSeed,tourStats} from '../src/journey.ts'

// A fixed shuffle starts with 12 × 12, 11 × 12, 10 × 12.
const fixedRide=(level=2)=>new MathsRide([2,12],level,()=>.99999)
function type(game,sequence){
  for(const key of sequence)game.input(key)
}

test('selection keeps only unique tables and the shuffle covers every selected fact once per bag',()=>{
  assert.deepEqual(tablesFor([9,9,-1,1,'2',3.3,13,5]),[1,5,9])
  assert.deepEqual(tablesFor(null),allTables.slice(1))
  for(const tables of [[],[2,5,10],[12],[1],[1,12],allTables]){
    const draw=questions(tables,randomFor('maths',1,'questions'))
    const expected=tablesFor(tables).flatMap(table=>allTables
      .filter(n=>n!==1||tables.includes(1)).map(n=>n+'×'+table))
    for(let bag=0;bag<3;bag++){
      const facts=Array.from({length:expected.length},()=>draw().join('×'))
      assert.deepEqual(facts.sort(),expected.sort())
    }
  }
})

test('selecting a single table opens at its first allowed multiplier',()=>{
  for(const table of allTables){
    const g=new MathsRide([table],2)
    assert.deepEqual(g.shown,[table===1?1:2,table])
  }
  const g=new MathsRide([12],2)
  type(g,'24')
  assert.equal(g.correct,1)
})

test('the train waits at the station through idle time, partial answers and retries',()=>{
  const g=fixedRide()
  assert.equal(g.advance(60),0)
  type(g,'14')
  assert.equal(g.advance(20),0)
  assert.equal(g.input('Enter'),'retry')
  assert.equal(g.advance(1),0)
  assert.equal(g.feedback,'')
  assert.equal(g.momentum,0)
  assert.equal(g.state,'ready')
  type(g,'144')
  assert.ok(g.advance(.05)>0)
})

test('the first correct answer launches, stays visible for 350 ms and never swallows the next digit',()=>{
  const g=fixedRide()
  type(g,'14')
  assert.equal(g.correct,0)
  assert.equal(g.input('4'),'correct')
  assert.equal(g.state,'riding')
  assert.equal(g.digits,'144')
  assert.deepEqual(g.shown,[12,12])
  assert.equal(g.score,100)
  const launch=g.speed
  g.advance(.34)
  assert.equal(g.digits,'144')
  g.input('Enter')
  assert.equal(g.correct,1)
  g.input('1')
  assert.equal(g.digits,'1')
  assert.deepEqual(g.shown,[11,12])
  type(g,'32')
  assert.equal(g.correct,2)
  assert.equal(g.score,210)
  assert.ok(g.speed>launch&&g.momentum<1)
  g.advance(.36)
  assert.equal(g.digits,'')
  assert.deepEqual(g.shown,[10,12])
})

test('typos can be edited, explicit wrong guesses reset the streak and retry the same sum',()=>{
  const g=fixedRide()
  type(g,'144')
  type(g,'107')
  g.input('Backspace')
  assert.equal(g.digits,'10')
  assert.equal(g.streak,1)
  g.input('Escape')
  assert.equal(g.digits,'')
  type(g,'132')
  assert.equal(g.streak,2)
  const charge=g.momentum
  type(g,'99')
  assert.equal(g.input('Enter'),'retry')
  assert.equal(g.streak,0)
  assert.equal(g.quick,0)
  assert.equal(g.bestStreak,2)
  assert.equal(g.momentum,charge)
  assert.equal(g.digits,'')
  assert.deepEqual(g.shown,[10,12])
  type(g,'120')
  assert.equal(g.streak,1)
  assert.equal(g.score,310)
})

test('difficulty changes coasting time, pausing freezes answers and momentum, and stopping ends input',()=>{
  let previous=Infinity
  for(const i of levels.keys()){
    const g=fixedRide(i)
    type(g,'144')
    const coast=g.coastingTime()
    assert.ok(coast<previous)
    previous=coast
    g.pause()
    type(g,'132')
    assert.equal(g.advance(20),0)
    assert.equal(g.coastingTime(),coast)
    assert.equal(g.correct,1)
    g.resume()
    g.advance(coast-1)
    assert.ok(g.coastingTime()<3)
    assert.equal(g.state,'riding')
    assert.ok(g.advance(2)>0)
    assert.equal(g.momentum,0)
    assert.equal(g.state,'over')
    type(g,'132')
    assert.equal(g.correct,1)
    assert.equal(g.advance(1),0)
  }
})

test('boosting changes actual travel, with the same stopping point independent of frame rate',()=>{
  function coast(hz,boost){
    const g=fixedRide()
    type(g,'144')
    let distance=0
    for(let i=0;i<hz*20;i++){
      if(i===hz*4&&boost)type(g,'132')
      distance+=g.advance(1/hz)
    }
    return distance
  }
  const slow=coast(15,true)
  assert.ok(Math.abs(coast(144,true)-slow)<1e-8)
  assert.ok(slow>coast(15,false)+3)
})

test('tour distance excludes the initial station and remains continuous at both world changes',()=>{
  for(const snow of [true,false]){
    const route=new Journey(tourSeed,!snow,true)
    const {start,length,duration}=tourStats(snow)
    assert.equal(route.at(stationTime).metres,start)
    assert.ok(Math.abs(route.at(duration-.0001).metres-length)<.01)
    assert.equal(new Journey(tourSeed,snow,true).at(0).metres,0)
  }
})

function solve(game){
  type(game,String(game.shown[0]*game.shown[1]))
}

test('quick answers add energy and keep raising pitch beyond the fifth note',()=>{
  const g=fixedRide()
  for(let i=1;i<=12;i++){
    if(i>1)g.advance(1)
    const before=g.speed
    solve(g)
    assert.equal(g.quick,i)
    assert.equal(g.bonus,Math.min(80,(i-1)*20))
    if(i===2)assert.ok(Math.abs((g.speed**2-before**2)/2-90*1.2)<1e-8)
  }
  assert.equal(g.speed,23)
  for(let i=2;i<=1000;i++)assert.ok(chimePitch(i)>chimePitch(i-1))
  g.advance(2.5)
  assert.equal(g.quick,0)
  assert.equal(g.bonus,0)
  const before=g.speed
  solve(g)
  assert.equal(g.quick,1)
  assert.equal(g.streak,13)
  assert.ok(g.speed>=before)
})

test('the quick window counts active time including slow frames and survives a pause',()=>{
  const g=fixedRide()
  solve(g)
  g.advance(2.4)
  g.pause()
  g.advance(30)
  g.resume()
  g.advance(.09)
  solve(g)
  assert.equal(g.quick,2)
  g.advance(.1,undefined,2.6)
  solve(g)
  assert.equal(g.quick,1)
  assert.equal(g.streak,3)
})

test('the stopping warning anticipates hills and a drop can exceed powered top speed',()=>{
  const uphill=()=>.75,downhill=()=>-.75
  const g=fixedRide()
  solve(g)
  assert.equal(g.coastingTime(uphill,3),3)
  assert.equal(g.coastingTime(downhill,3),3)
  const launch=g.speed
  g.advance(1,uphill)
  assert.ok(g.speed<launch)
  assert.ok(g.coastingTime(uphill,3)<3)
  g.advance(6,downhill)
  assert.ok(g.speed>23)
  const fast=g.speed
  solve(g)
  assert.equal(g.speed,fast)
  g.advance(1,uphill)
  assert.ok(g.speed<fast)
  assert.equal(g.peakSpeed,fast)
  assert.ok(g.advance(10,uphill)>0)
  assert.equal(g.state,'over')
  assert.equal(g.advance(2,downhill),0)
})

test('a steady three-second cadence clears each route, with cues and motion independent of frame rate',()=>{
  for(const [snow,seed] of [[true,tourSeed],[false,tourSeed],[false,'bonfire'],[false,'fairy']]){
    const track=tourStats(snow,seed)
    const route=new Journey(seed,!snow,true)
    function run(hz){
      const g=fixedRide()
      let position=track.start
      const grade=ahead=>track.grade(position+ahead)
      for(let frame=0;frame<hz*90&&position<track.length;frame++){
        if(frame%(hz*3)===0)solve(g)
        if(frame%hz===0)assert.ok(Math.abs(route.at(track.timeAt(position)).metres-position)<1e-6)
        position+=g.advance(1/hz,grade)
        assert.equal(g.state,'riding')
      }
      assert.ok(position>=track.length)
      return g.peakSpeed
    }
    assert.ok(Math.abs(run(15)-run(144))<1e-6)
  }
})

test('reindeer carry even a nearly stopped sleigh to the crest without another answer',()=>{
  const route=new Journey(tourSeed,false,true),track=tourStats(true)
  const runway=route.get(0).length+route.get(1).length
  const summit=runway+route.get(2).length
  assert.equal(typeof track.grade(runway-.1),'number')
  assert.equal(typeof track.grade(summit),'number')
  assert.ok(track.grade(summit+10)<0)
  for(const initialSpeed of [.2,26]){
    const g=fixedRide(levels.length-1)
    solve(g)
    g.speed=initialSpeed
    let position=runway
    const grade=ahead=>track.grade(position+ahead)
    assert.equal(g.coastingTime(grade,3),3)
    for(let i=0;i<60*8&&position<summit;i++){
      assert.equal(grade(0),'lift')
      assert.ok(g.speed>=initialSpeed)
      position+=g.advance(1/60,grade)
    }
    assert.ok(position>=summit)
    assert.ok(g.speed>13)
    assert.equal(g.correct,1)
    assert.equal(g.state,'riding')
  }
})

test('Medium gives time for uneven four-second answers across a full tour, but long gaps still cost the ride',()=>{
  const tracks=[tourStats(true),tourStats(false),tourStats(false,'bonfire'),tourStats(false,'fairy')]
  function completes(seconds,trial){
    const timing=randomFor('play',trial,'timing')
    const g=fixedRide()
    let position=tracks[0].start
    for(const [i,track] of tracks.entries()){
      const grade=ahead=>{
        const d=position+ahead
        return d<track.length?track.grade(d):tracks[(i+1)%tracks.length].grade(d-track.length)
      }
      while(position<track.length){
        solve(g)
        // Vary the gaps by ±40% and carry unused distance across stations.
        position+=g.advance(seconds*(.6+.8*timing()),grade)
        if(g.state==='over')return false
      }
      position-=track.length
    }
    return true
  }
  const runs=Array.from({length:50},(_,i)=>i)
  assert.ok(runs.filter(i=>completes(4,i)).length>=48)
  assert.ok(runs.filter(i=>completes(8,i)).length<10)
})
