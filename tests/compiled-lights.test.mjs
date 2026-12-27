import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {bonfireSeed} from '../src/tour.ts'
import {tourStats,tourSeed} from '../src/journey.ts'
import {decodeVisibility,poseCount,beamSize,poseColumns} from '../src/tour-format.ts'
import {visibilityTextures} from '../src/tour-light.ts'
import {stream} from '../src/stream.ts'

for(const name of ['lapland','fairground','bonfire']){
  const snow=name==='lapland',seed=name==='bonfire'?bonfireSeed:tourSeed
  const {length}=tourStats(snow,seed)
  const bytes=gunzipSync(readFileSync(new URL('../src/gi/visibility-'+name+'.bin',import.meta.url)))
  const maps=visibilityTextures(decodeVisibility(bytes,snow,length),snow)
  test(name+' validates shadow textures and covers each headlamp pose',()=>{
    assert.throws(()=>decodeVisibility(bytes.subarray(1),snow,length),/size/)
    assert.throws(()=>decodeVisibility(bytes,snow,length+1),/route/)
    const {moon,beam}=maps
    assert.ok(moon.image.data.some(v=>v>100)&&moon.image.data.some(v=>v===0))
    const {width,height,data}=beam.image
    assert.equal(width,beamSize*poseColumns)
    assert.equal(height,beamSize*poseCount(snow)/poseColumns)
    assert.ok(data.some(v=>v<100)&&data.some(v=>v===255))
    const occupied=new Set()
    data.forEach((v,i)=>{
      if(v)occupied.add(Math.floor(i%width/beamSize)+poseColumns*Math.floor(i/(width*beamSize)))
    })
    assert.equal(occupied.size,poseCount(snow))
  })
  test(name+' has compatible volume tiles for all lamps including the live effects',()=>{
    const route=stream(seed,snow,new T.ShaderMaterial(),{
      stacks:{value:[]},rideCenter:{value:new T.Vector2()},swingCenter:{value:new T.Vector2()},
    },true)
    try{
      const {field,kit}=route.update(route.journey.at(0))
      assert.equal(field.bindKernels(new Float32Array(maps.profiles.length)),false)
      assert.equal(field.bindKernels(maps.profiles),true)
      assert.equal(field.fast.geometry,field.mesh.geometry)
      const attr=field.fast.geometry.attributes.kernel
      assert.equal(attr.count,kit.kinds.length)
      const used=new Set()
      kit.kinds.forEach((kind,i)=>{
        const tile=attr.getY(i)
        if(kind==='area'||kind==='treeFill')assert.equal(tile,0)
        else{
          assert.ok(attr.getX(i)>0&&tile!==0)
          assert.equal(tile<0,kind==='downlight')
          used.add(Math.abs(tile)-1)
        }
      })
      // Bonfire has fewer bulb types. Every compiled tile must be used.
      const compiled=maps.profiles.filter((radius,i)=>i%3===0&&radius>0).length
      assert.ok(compiled>=(name==='bonfire'?12:20))
      assert.equal(used.size,compiled)
      for(const tile of used){
        const at=(tile%8)*32+Math.floor(tile/8)*32*256
        const data=maps.kernels.image.data
        assert.ok(data[at+256*4]>0)
        assert.ok(data[at+31+256*31]===0)
      }
    }finally{route.dispose()}
  })
}
