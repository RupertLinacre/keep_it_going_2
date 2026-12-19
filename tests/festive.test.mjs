import test from 'node:test'
import assert from 'node:assert/strict'
import {Color,ShaderMaterial} from 'three'
import {stream} from '../src/stream.ts'
import {stationTime,tourSeed} from '../src/journey.ts'
import {buildingPhase,firePhase,firStyles,wiring} from '../src/festive.ts'
import {sapphire} from '../src/sapphire.ts'
import {Kit} from '../src/kit.ts'
import {Lightmap} from '../src/lightmap.ts'

test('village windows and their projections wait for departure and light in stages',t=>{
  const route=stream(tourSeed,true,new ShaderMaterial(),{stacks:{value:[]}},true)
  t.after(()=>route.dispose())
  const station=route.journey.at(stationTime)
  const {kit,windows}=route.update(station)
  const cues=new Set(),trees=new Set(),fires=new Set()
  const palette=sapphire.bulbs.map(c=>new Color(c))
  const {properties,flux}=kit.sources
  kit.kinds.forEach((kind,i)=>{
    if(properties[i*4+3]!==4)return
    const phase=properties[i*4+2]
    if(phase>=firePhase){
      if(flux[i*3]>5)fires.add(phase)
    }else if(phase>=buildingPhase)cues.add(phase-buildingPhase)
    else if(kind==='smallTree'&&phase>=100){
      trees.add(Math.floor(phase/100))
      const [r,g,b]=flux.slice(3*i,3*i+3)
      assert.ok(palette.some(c=>Math.abs(g/r-c.g/c.r)<1e-6&&Math.abs(b/r-c.b/c.r)<1e-6))
    }
  })
  assert.ok(cues.size>=20)
  assert.ok(Math.min(...cues)>station.metres)
  assert.ok(Math.max(...cues)>800)
  const projected=new Set()
  const {data}=windows.image
  for(let i=0;i<data.length;i+=2)if(data[i])projected.add(data[i+1]*4)
  assert.ok(projected.size>=20)
  for(const d of projected)assert.ok(cues.has(d),'missing building at '+d)
  assert.deepEqual(trees,new Set([1]))
  assert.equal(fires.size,2)
})

test('overlapping windows keep separate arrival times and leave the unlit snow dark',()=>{
  const map=new Lightmap(12,10,32),kit=new Kit()
  const wire=wiring(kit,map,x=>x<0?12:84)
  for(const x of [-.2,.2])wire(x,0,()=>{
    map.window(x,0,0,1)
    kit.spill([x,1,0],0xffbb66,1)
  })
  assert.equal(kit.lightCue,-1)
  assert.equal(map.windowAt,0)
  assert.deepEqual(kit.sources.properties.filter((_,i)=>i%4===2),[buildingPhase+12,buildingPhase+84])
  assert.ok(map.texture().image.data.every((v,i)=>i%4===3||v===0))
  const {data}=map.windowTexture().image
  assert.ok(data.some((v,i)=>i%4===0&&v>0&&data[i+1]===3&&data[i+2]>0&&data[i+3]===21))
})

test('the gallery can still show the original multicoloured firs',t=>{
  const route=stream(tourSeed,true,new ShaderMaterial(),{stacks:{value:[]}},true,null)
  t.after(()=>route.dispose())
  const {kit}=route.update(route.journey.at(stationTime))
  const styles=new Set()
  kit.kinds.forEach((kind,i)=>{
    const phase=kit.sources.properties[i*4+2]
    if(kind==='smallTree'&&phase>=100)styles.add(Math.floor(phase/100))
  })
  assert.deepEqual(styles,new Set(firStyles.map((_,i)=>i+1)))
})
