import test from 'node:test'
import assert from 'node:assert/strict'
import {MathsRide,allTables,levels,questions,tablesFor} from '../src/arithmetic.ts'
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
  assert.equal(g.momentum,1)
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
    const coast=g.remaining
    assert.ok(coast<previous)
    previous=coast
    g.pause()
    type(g,'132')
    assert.equal(g.advance(20),0)
    assert.equal(g.remaining,coast)
    assert.equal(g.correct,1)
    g.resume()
    g.advance(coast-1)
    assert.ok(g.remaining<3)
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
    let time=0
    for(let i=0;i<hz*20;i++){
      if(i===hz*4&&boost)type(g,'132')
      time+=g.advance(1/hz)
    }
    return time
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
