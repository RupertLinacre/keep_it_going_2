import test from 'node:test'
import assert from 'node:assert/strict'
import {Color,ShaderMaterial,Vector3} from 'three'
import {stream} from '../src/stream.ts'
import {stationTime,tourSeed,tourStats} from '../src/journey.ts'
import {buildingPhase,firePhase,firPhase,firStyles,wiring,wireFir} from '../src/festive.ts'
import {auroraColour,auroraPeriod} from '../src/aurora.ts'
import {crystalGeometry} from '../src/crystals.ts'
import {makeFir} from '../src/study/trees.ts'
import {sapphire} from '../src/sapphire.ts'
import {Kit} from '../src/kit.ts'
import {Lightmap} from '../src/lightmap.ts'

test('village windows and their projections wait for departure and light in stages',t=>{
  const route=stream(tourSeed,true,new ShaderMaterial(),{stacks:{value:[]}},true)
  t.after(()=>route.dispose())
  const station=route.journey.at(stationTime)
  const {kit,windows}=route.update(station)
  const cues=new Set(),trees=new Set(),fires=new Set()
  const {properties,flux}=kit.sources
  kit.kinds.forEach((kind,i)=>{
    if(properties[i*4+3]!==4)return
    const phase=properties[i*4+2]
    if(phase>=firePhase){
      if(flux[i*3]>5)fires.add(phase)
    }else if(phase>=buildingPhase)cues.add(phase-buildingPhase)
    else if(kind==='smallTree'||kind==='treeFill'){
      const at=firPhase-phase
      assert.ok(at>station.metres&&at<tourStats(true).length)
      trees.add(Math.floor(at))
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
  assert.ok(trees.size>100)
  assert.ok(Math.max(...trees)>900)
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

test('each fir switches its spill, garlands and star on in that order',()=>{
  const k=new Kit(),map=new Lightmap(40,1),build=makeFir(sapphire)
  k.zone=4
  const palette=sapphire.bulbs.map(c=>new Color(c))
  wireFir(k,45,()=>build(k,map,0,0,6))
  assert.equal(k.lightCue,-1)
  const {flux,properties}=k.sources
  const bulbs=[],stars=[]
  k.kinds.forEach((kind,i)=>{
    const at=firPhase-properties[i*4+2]
    if(kind==='area')return stars.push(at)
    const [r,g,b]=flux.slice(3*i,3*i+3)
    assert.ok(palette.some(c=>Math.abs(g/r-c.g/c.r)<1e-6&&Math.abs(b/r-c.b/c.r)<1e-6))
    if(kind==='treeFill')assert.equal(at,45)
    else bulbs.push(at)
  })
  assert.equal(stars.length,2)
  assert.equal(Math.min(...bulbs),45)
  assert.ok(Math.max(...bulbs)>48)
  assert.ok(Math.min(...stars)>Math.max(...bulbs))
})

test('the sleigh cycles smoothly through green, blue, violet and pink by distance',()=>{
  const at=d=>auroraColour(new Vector3(),d)
  assert.ok(at(0).y>1&&at(38).z>1&&at(76).x>1)
  assert.ok(at(76).z>.5&&at(76).y<.1)
  for(let d=0;d<tourStats(true).length;d+=.5){
    assert.ok(at(d).distanceTo(at(d+auroraPeriod))<1e-10)
    assert.ok(at(d).distanceTo(at(d+.5))<.065)
  }
})

test('blue crystals keep their slow rhythms across visits and yield to the gold garlands',()=>{
  const kit=new Kit(),map=new Lightmap(40,1),build=makeFir(sapphire)
  kit.zone=4
  kit.joint=23
  wireFir(kit,53,()=>build(kit,map,3,4,6))
  build(kit,map,-3,4,6) // Unstaged gallery fir
  const initial=crystalGeometry(kit),again=crystalGeometry(kit)
  const {anchor,rhythm}=initial.attributes
  assert.deepEqual(again.attributes.anchor.array,anchor.array)
  assert.deepEqual(again.attributes.rhythm.array,rhythm.array)
  const periods=new Set(),cues=new Set()
  let ground=0
  for(let i=0;i<initial.instanceCount;i++){
    const period=rhythm.getY(i),cue=rhythm.getW(i)
    assert.ok(period>=7.5&&period<=12.5)
    periods.add(Math.floor(period))
    if(anchor.getW(i)<0){
      assert.equal(cue,0)
      assert.ok(anchor.getY(i)>0&&anchor.getY(i)<1)
      ground++
    }else{
      assert.equal(anchor.getW(i),23)
      assert.ok(anchor.getX(i)>0)
      assert.ok(cue>=53&&cue<57)
      cues.add(cue)
    }
  }
  assert.ok(ground>0&&cues.size>3&&periods.size>=5)
})
