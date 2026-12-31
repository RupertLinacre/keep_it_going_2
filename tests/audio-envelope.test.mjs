import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import test from 'node:test'
import {envelope,fade} from '../src/audio-envelope.ts'

// Record the automation points so a fade can be checked without speakers.
function gain(value){
  const events=[]
  return {
    value,events,
    cancelScheduledValues:time=>events.push(['cancel',time]),
    setValueAtTime:(level,time)=>events.push(['set',level,time]),
    linearRampToValueAtTime:(level,time)=>events.push(['ramp',level,time])
  }
}

test('an interrupted fade starts at the current gain, including on older browsers',()=>{
  for(const nativeHold of [true,false]){
    const p=gain(.27)
    if(nativeHold)p.cancelAndHoldAtTime=time=>p.events.push(['hold',time])
    fade(p,4,.14)
    assert.deepEqual(p.events[0],[nativeHold?'hold':'cancel',4])
    // An explicit anchor avoids a step when the previous event was setTargetAtTime.
    assert.deepEqual(p.events[1],['set',.27,4])
    const points=p.events.slice(1)
    for(let i=1;i<points.length;i++){
      assert.ok(points[i][1]<points[i-1][1])
      assert.ok(points[i][2]>points[i-1][2])
    }
    assert.deepEqual(points.at(-1),['ramp',0,4.14])
  }
})

test('even a short pitched-up sample has a distinct attack and a silent end',()=>{
  const p=gain(0)
  envelope(p,1,.05,.32,.14,.58)
  assert.deepEqual(p.events.map(e=>e[1]),[0,.32,.32,0])
  assert.equal(p.events[0][2],1)
  assert.equal(p.events.at(-1)[2],1.05)
  for(let i=1;i<p.events.length;i++)assert.ok(p.events[i][2]>p.events[i-1][2])
})

test('no loop has an outlying sample step where it repeats',()=>{
  const audio=new URL('../public/audio/',import.meta.url)
  for(const name of readdirSync(audio).filter(name=>name.endsWith('.wav'))){
    const file=readFileSync(new URL(name,audio))
    assert.equal(file.readUInt16LE(22),1)
    assert.equal(file.readUInt16LE(34),16)
    const start=file.indexOf('data')+8
    const end=start+file.readUInt32LE(start-4)
    let sum=0
    for(let i=start+2;i<end;i+=2){
      sum+=(file.readInt16LE(i)-file.readInt16LE(i-2))**2
    }
    const rms=Math.sqrt(sum/((end-start)/2-1))
    const seam=Math.abs(file.readInt16LE(start)-file.readInt16LE(end-2))
    assert.ok(rms>0&&seam<3*rms,name)
  }
})
