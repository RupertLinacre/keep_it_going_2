import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Vector4} from 'three'
import {tourStats} from '../src/journey.ts'
import {decodeTour,poseColumns,poseCount,poseSize} from '../src/tour-format.ts'
import {sampleTour,tourTextures} from '../src/tour-light.ts'

function raw(snow){
  const name=snow?'lapland':'fairground'
  return gunzipSync(readFileSync(new URL('../src/gi/tour-'+name+'.bin',import.meta.url)))
}

for(const snow of [true,false]){
  const world=snow?'Lapland':'Midway'
  const {length}=tourStats(snow)
  const frames=poseCount(snow)
  test(world+' reconstructs both sides of each atlas row without wrapping at the exit',()=>{
    const tiles=new Vector4()
    const at=index=>sampleTour(tiles,{length,frames},index*length/(frames-1))
    assert.equal(at(-1),0)
    assert.deepEqual(tiles.toArray(),[0,0,1,0])
    for(let i=poseColumns;i<frames;i+=poseColumns){
      assert.ok(Math.abs(at(i-.25)-.75)<1e-8)
      assert.deepEqual(tiles.toArray(),[poseColumns-1,i/poseColumns-1,0,i/poseColumns])
    }
    assert.equal(at(frames),0)
    assert.deepEqual(tiles.toArray(),[15,frames/poseColumns-1,15,frames/poseColumns-1])
    assert.ok(Math.abs(at(.25)-.25)<1e-8)
    assert.deepEqual(tiles.toArray(),[0,0,1,0])
  })
  test(world+' has reflected light in every train pose and occlusion on the ground',()=>{
    const bytes=raw(snow)
    assert.throws(()=>decodeTour(bytes.subarray(0,-1),snow,length),/size/)
    assert.throws(()=>decodeTour(bytes,snow,length+1),/route/)
    const data=decodeTour(bytes,snow,length)
    const {scenery,train,ground}=tourTextures(data,snow,length)
    assert.ok(scenery.image.data.some((v,i)=>i%4===0&&v>20))
    assert.ok(ground.image.data.some((v,i)=>i%4===3&&v<125))
    assert.ok(ground.image.data.some((v,i)=>i%4===3&&v>245))
    const energy=new Float64Array(frames)
    const {width,height,depth,data:light}=train.image
    assert.ok(Math.max(width,height,depth)<=256)
    for(let j=0;j<light.length;j+=4){
      const x=j/4%width,y=Math.floor(j/4/width)%height
      const pose=Math.floor(x/poseSize[0])+poseColumns*Math.floor(y/poseSize[1])
      energy[pose]+=light[j]**2+light[j+1]**2+light[j+2]**2
    }
    assert.ok(energy.every(v=>v>0))
    assert.ok(Math.max(...energy)>Math.min(...energy)*1.5)
    if(snow){
      const sample=(x,z)=>{
        const i=4*6*((z+72)*ground.image.width+(x+72))
        return ground.image.data.subarray(i,i+3)
      }
      // The permanent lantern beside the rink still warms open snow.
      const [r,g,b]=sample(-11,9)
      assert.ok(r>g&&g>b&&r>45)
      // The fir at (7,-2) and snow near the chalet must wait for the
      // real-time garlands. Baking them in leaves a permanent gold pool.
      assert.ok(sample(7,-2)[0]<25)
      assert.ok(sample(-8,-2)[0]<45)
    }
  })
}

test('stale and wrong-world data are refused before decoding',()=>{
  const bytes=raw(true)
  const {length}=tourStats(true)
  bytes[4]=0
  assert.throws(()=>decodeTour(bytes,true,length),/route/)
  bytes[4]=1
  bytes[3]++
  assert.throws(()=>decodeTour(bytes,true,length),/route/)
})
