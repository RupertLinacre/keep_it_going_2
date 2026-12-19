import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {looks,views} from '../src/study/looks.ts'
import {moonlight} from '../src/moonlight.ts'
import {sapphire} from '../src/sapphire.ts'
import {makeFir} from '../src/study/trees.ts'
import {Color} from 'three'
import {Kit} from '../src/kit.ts'
import {Lightmap} from '../src/lightmap.ts'

test('every gallery view has nine distinct renders and a matching original',()=>{
  assert.equal(looks.length,9)
  assert.equal(new Set(looks.map(look=>look.tree)).size,9)
  assert.equal(new Set(looks.map(look=>look.moon.join())).size,9)
  for(const view of views){
    const images=['original',...looks.map(look=>look.id)].map(id=>{
      const file=new URL('../public/lighting/'+view.id+'-'+id+'.webp',import.meta.url)
      const bytes=readFileSync(file)
      assert.equal(bytes.toString('ascii',8,12),'WEBP')
      return bytes
    })
    images.forEach((image,i)=>assert.ok(!images.slice(0,i).some(other=>image.equals(other))))
  }
})

test('each tree style emits its own consistent palette on the boughs and on the snow',()=>{
  for(const look of looks){
    const kit=new Kit()
    kit.zone=4
    const fir=makeFir(look)
    fir(kit,new Lightmap(40,1),1,2,6)
    const {flux,point,properties}=kit.sources
    assert.ok(point.every(Number.isFinite))
    assert.ok(kit.kinds.includes('smallTree'))
    assert.ok(kit.kinds.includes('treeFill'))
    const palette=look.bulbs.map(c=>new Color(c))
    kit.kinds.forEach((kind,i)=>{
      if(kind!=='smallTree'&&kind!=='treeFill')return
      const [r,g,b]=flux.slice(i*3,i*3+3)
      const phase=properties[4*i+2]
      assert.ok(r+g+b>0)
      if(kind==='smallTree')assert.ok(phase>=100&&phase<600)
      if(kind==='treeFill'){
        assert.ok(palette.some(c=>Math.abs(g/r-c.g/c.r)<1e-6&&Math.abs(b/r-c.b/c.r)<1e-6))
      }
      assert.equal(properties[4*i+3],4)
    })
  }
})

test('Sapphire moon shares the gallery palette and resets between worlds',()=>{
  assert.equal(looks.find(l=>l.id==='sapphire'),sapphire)
  const {select,uniforms}=moonlight()
  for(let lap=0;lap<2;lap++){
    select(sapphire)
    assert.ok(uniforms.moonlitActive.value)
    assert.deepEqual(uniforms.moonKey.value,sapphire.moon)
    assert.deepEqual(uniforms.moonlitTone.value,sapphire.grade)
    assert.equal(uniforms.moonlitWeather.value,0)
    select()
    assert.equal(uniforms.moonlitActive.value,false)
  }
})
