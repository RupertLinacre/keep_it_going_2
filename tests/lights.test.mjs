import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Kit} from '../src/kit.ts'
import {fair,winter,tau} from '../src/motion.ts'
import {advance,cars,leadOffset,scale} from '../src/train.ts'
import {Journey,tourSeed} from '../src/journey.ts'
import {christmasTrain,glitter} from '../src/sleigh.ts'
import {lightField} from '../src/irradiance.ts'
import {arm,chain,poseSwing,seats,swingDrive,swingX,swingZ} from '../src/waveswinger.ts'

test('Waveswinger lifts on approach, swings out twice around the mast and docks',()=>{
  const kit=new Kit()
  let widest=0
  for(let d=0;d<=fair.length;d+=.25){
    const drive=swingDrive(fair.wrap(d))
    poseSwing(kit,drive)
    const p=fair.point(d)
    assert.ok(Math.hypot(p.x-swingX,p.z-swingZ)>8.5)
    const stopped=d<60||d>161
    if(stopped){
      assert.equal(drive.power,0)
      assert.ok(Math.abs(drive.angle-(d<60?0:2*tau))<1e-7)
    }
    for(let i=0;i<seats;i++){
      const a=i*tau/seats
      const mount=new T.Vector3(arm*Math.sin(a),0,arm*Math.cos(a)).applyMatrix4(kit.joints[12])
      const chair=new T.Vector3(0,-chain,0).applyMatrix4(kit.joints[13+i])
      assert.ok(Math.abs(chair.distanceTo(mount)-chain)<1e-6)
      assert.ok(chair.y>1)
      if(stopped)assert.ok(Math.hypot(chair.x-mount.x,chair.z-mount.z)<1e-7)
      widest=Math.max(widest,Math.hypot(chair.x-swingX,chair.z-swingZ))
    }
  }
  assert.ok(widest>6&&widest<6.6)
})

test('sleighs, lamps and wheels all travel on the train joints',()=>{
  const kit=new Kit(),scene=new T.Scene()
  christmasTrain(kit)
  kit.finish(scene,new T.ShaderMaterial())
  for(const mesh of scene.children){
    const info=mesh.geometry.attributes.info
    for(let i=0;i<mesh.count;i++)assert.ok(info.getX(i)>=5&&info.getX(i)<5+cars.length)
  }
  const {properties,point,bulb,flux}=kit.sources
  assert.equal(point.length,flux.length)
  assert.equal(properties.length/4,bulb.length/2)
  assert.equal(point.length/3,bulb.length/2)
})

test('the glitter ribbon samples just the rear sleigh through inversions, joins and seeks',()=>{
  const journey=new Journey(tourSeed,false,true),kit=new Kit()
  const trail=glitter(kit,{}),field=lightField(kit,{}).mesh.geometry
  const village=journey.get(0),tree=journey.get(1)
  const loop=tree.timeAt((tree.inversion.entry+tree.inversion.exit)/2)
  const samples=seconds=>{
    const pass=journey.at(seconds),distances=[]
    trail.update((seconds%20)/20,field,true,{...pass,frame:d=>{
      distances.push(d)
      return pass.frame(d)
    }})
    const rear=(cars.length-1)*2.55*scale
    assert.deepEqual(distances,Array.from({length:81},(_,j)=>pass.d-j*.22+leadOffset-rear))
    const positions=trail.mesh.geometry.attributes.position.array
    assert.deepEqual(field.attributes.point.array,positions)
    return positions.slice()
  }
  const first=samples(village.duration+.1)
  samples(village.duration+loop)
  samples(village.duration+tree.duration+.1)
  assert.deepEqual(samples(village.duration+.1),first)
})

test('glitter follows the last runners, lights the same positions and repeats after seeking',()=>{
  const k=new Kit()
  const trail=glitter(k,{}),field=lightField(k,{}).mesh.geometry
  const {position,flux}=trail.mesh.geometry.attributes
  const {point,flux:energy}=field.attributes
  const frame=cycle=>{
    trail.update(cycle,field,true)
    return [...position.array,...flux.array,...energy.array]
  }
  const first=frame(0)
  for(const cycle of [.04,.125,.51,.88]){
    frame(cycle)
    advance(k,winter.position(cycle*winter.duration),winter)
    const tail=new T.Vector3(-1.47*.75,.19,0).applyMatrix4(k.joints[9])
    let nearest=Infinity
    for(let i=0;i<point.count;i++){
      const p=new T.Vector3().fromBufferAttribute(position,i)
      nearest=Math.min(nearest,tail.distanceTo(p))
      assert.ok(p.equals(new T.Vector3().fromBufferAttribute(point,i)))
    }
    assert.ok(nearest<.8)
    assert.ok(energy.array.some(v=>v>.5))
  }
  assert.deepEqual(frame(0),first)
  assert.deepEqual(frame(1),first)
  trail.update(.5,field,false)
  assert.ok(energy.array.every(v=>v===0))
})
