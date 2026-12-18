import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Kit} from '../src/kit.ts'
import {helter,poseHelter} from '../src/helter.ts'

test('helter-skelter rail lights chase from the top to the landing',()=>{
  const k=new Kit()
  helter(k)
  assert.equal(k.zone,0)
  assert.equal(k.joint,0)
  const rail=[]
  k.kinds.forEach((kind,i)=>{
    const [joint,,phase,zone]=k.sources.properties.slice(4*i,4*i+4)
    assert.equal(zone,12)
    if(kind==='bulb'){
      assert.equal(joint,43)
      const h=k.sources.point[3*i+1]
      if(h>.8&&h<10.2)rail.push({h,phase})
    }
  })
  assert.ok(rail.length>=150)
  assert.equal(rail[0].phase,0)
  assert.equal(rail.at(-1).phase,2*Math.PI)
  for(let i=1;i<rail.length;i++){
    assert.ok(rail[i].phase>rail[i-1].phase)
    assert.ok(rail[i].h<rail[i-1].h)
  }
})

test('four riders descend the same spiral in sequence and clear the landing',()=>{
  const k=new Kit(),x=3,z=-17
  poseHelter(k,x,z,0)
  const rest=k.joints.slice(43).map(m=>m.clone())
  const tracks=[[],[],[],[]]
  const launches=[]
  for(let i=0;i<=1000;i++){
    poseHelter(k,x,z,i/1000)
    tracks.forEach((track,j)=>{
      const mat=k.joints[44+j]
      const p=new Vector3().setFromMatrixPosition(mat)
      if(p.y<0)return
      assert.ok(Math.abs(mat.determinant()-1)<1e-8)
      assert.ok(Math.hypot(p.x-x,p.z-z)<6)
      const last=track.at(-1)
      if(last)assert.ok(last.y>p.y&&last.distanceTo(p)<.2)
      else launches.push(j)
      track.push(p)
    })
  }
  assert.deepEqual(launches,[0,1,2,3])
  tracks.forEach(track=>{
    assert.ok(track[0].y>9.5)
    assert.ok(track.at(-1).y<.36)
    assert.ok(track[Math.floor(track.length/2)].distanceTo(tracks[0][Math.floor(tracks[0].length/2)])<.2)
  })
  assert.deepEqual(k.joints.slice(43),rest)
})
