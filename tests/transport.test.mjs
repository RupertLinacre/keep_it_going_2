import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fair,winter} from '../src/motion.ts'
import {sampleTransport,transportUniforms,unpackTransport} from '../src/transport.ts'

function load(name){
  const bytes=gunzipSync(readFileSync(new URL('../src/gi/'+name+'.bin',import.meta.url)))
  return unpackTransport(bytes,name==='lapland')
}

function checkAnimation({image:{data,width,height,depth}},side,count){
  assert.equal(width,16*side)
  assert.equal(depth,side)
  assert.equal(height,12*count/16)
  // Each pose should contain bounced light. Ignore alpha, which stores direction.
  const energy=new Array(count).fill(0)
  for(let i=0;i<data.length;i+=4){
    const x=i/4%width,y=Math.floor(i/4/width)%height
    energy[Math.floor(x/side)+16*Math.floor(y/12)]+=data[i]+data[i+1]+data[i+2]
  }
  assert.ok(energy.every(v=>v>0))
  assert.ok(Math.max(...energy)>Math.min(...energy))
}

for(const [name,course] of [['lapland',winter],['fairground',fair]]){
  test(name+' lighting matches the motion through the last pose and back to zero',()=>{
    const data=load(name)
    checkAnimation(data.train,24,240)
    if(course===fair)checkAnimation(data.ride,32,96)
    assert.ok(data.scenery.image.data.some((v,i)=>i%4!==3&&v>0))
    const u=transportUniforms()
    sampleTransport(u,data,course,-course.length/480)
    assert.equal(u.fromPose.value.w,239)
    assert.equal(u.toPose.value.w,0)
    assert.ok(Math.abs(u.trainMix.value-.5)<1e-8)
    const seam=u.toPose.value.clone()
    sampleTransport(u,data,course,0)
    assert.ok(u.fromPose.value.equals(seam))
    assert.equal(u.trainMix.value,0)
    sampleTransport(u,data,course,course.length/2)
    const angle=u.ridePose.value
    sampleTransport(u,data,course,-course.length/2)
    assert.ok(Math.abs(angle-u.ridePose.value-192)<1e-7)
    assert.equal(u.fromPose.value.w,120)
  })
}

test('the snow outside the main chalet receives warm direct and reflected light',()=>{
  const {sky,ground}=load('lapland')
  for(const texture of [sky,ground]){
    function sample(x,z){
      const i=4*8*((z+36)*640+x+40)
      return texture.image.data.subarray(i,i+3)
    }
    const [r,g,b]=sample(-8,-2)
    assert.ok(r>g&&g>b)
    assert.ok(r>3*sample(-32,10)[0])
  }
})

test('incomplete lighting data cannot be uploaded to the GPU',()=>{
  assert.throws(()=>unpackTransport(new Uint8Array(20),false),/volume size/)
})
