import test from 'node:test'
import assert from 'node:assert/strict'
import {makeWorld} from '../src/world.ts'
import {marquee,turn} from '../src/sizzler.ts'
import {poseSwing,swingDrive,waveswinger} from '../src/waveswinger.ts'
import {advance} from '../src/train.ts'
import {glitter} from '../src/sleigh.ts'
import {lightField} from '../src/irradiance.ts'
import {clusteredLights,clusterUniforms,ClusterGrid} from '../src/clusters.ts'

// Independent of the binning code, use the layout read by the fragment shader.
function at(grid,x,y,z){
  const i=Math.floor((x+48)/1.5),j=Math.floor((y+1.5)/1.5),k=Math.floor((z+37.5)/1.5)
  assert.ok(i>=0&&i<64&&j>=0&&j<18&&k>=0&&k<40)
  const address=2*(i+64*(j+18*k))
  return grid.indices.subarray(grid.ranges[address],grid.ranges[address+1])
}

test('cell lists match sphere intersections, including corners and moving lights',()=>{
  const grid=new ClusterGrid(Float32Array.of(.5,1,2,.1,0))
  const points=Float32Array.of(-.26,-.26,-.26, 1,1,1, -47,0,0, 0,0,0, 0,0,0)
  for(const shift of [0,2.1,-52]){
    points[0]=shift-.26
    grid.rebuild(points)
    for(let x=-48;x<6;x+=1.5)for(let y=-1.5;y<3;y+=1.5)for(let z=-3;z<3;z+=1.5){
      const expected=[]
      grid.radii.forEach((r,id)=>{
        const ds=[x,y,z].map((lo,axis)=>{
          const p=points[3*id+axis]
          return p-Math.max(lo,Math.min(lo+1.5,p))
        })
        if(Math.hypot(...ds)<r)expected.push(id)
      })
      assert.deepEqual([...at(grid,x,y,z)],expected)
    }
  }
  assert.equal(grid.rebuild(points.fill(200)),0)
  assert.equal(grid.ranges.at(-1),0)
})

test('4096 overlapping emitters all survive across texture row boundaries',()=>{
  const grid=new ClusterGrid(new Float32Array(4096).fill(.25))
  grid.rebuild(new Float32Array(4096*3))
  const ids=at(grid,0,0,0)
  assert.equal(ids.length,4096)
  assert.ok(ids.every((id,i)=>id===i))
})

for(const snow of [false,true])test((snow?'Christmas':'Fairground')+' lamps follow their geometry and never double up in the diffuse grid',()=>{
  const {kit,course}=makeWorld(snow)
  if(!snow){marquee(kit);waveswinger(kit)}
  const magic=snow?glitter(kit,{}):null
  const field=lightField(kit,{}).mesh.geometry
  const uniforms=clusterUniforms()
  const lights=clusteredLights(kit,field,uniforms)
  const {grid}=lights
  const {point,weights}=field.attributes
  assert.equal(kit.kinds.length,point.count)
  const ids=kit.kinds.flatMap((kind,i)=>kind==='area'||kind==='treeFill'?[]:[i])
  assert.ok(ids.length>=1000)
  assert.equal(grid.radii.length,ids.length)
  const centers=lights.mesh.geometry.attributes.position.array
  for(const cycle of [0,.15,.44,.78,.995]){
    const d=course.position(course.duration*cycle)
    if(magic)magic.update(cycle,field,true)
    else {turn(kit,d);poseSwing(kit,swingDrive(d))}
    advance(kit,d,course)
    lights.update(true)
    // A gather draw covers the final partial row, but never reads past
    // the list allocation, even as the ride changes the number of hits.
    const {ordered,gather}=lights
    assert.equal(ordered.viewport.w,Math.ceil(grid.ranges.at(-1)/ordered.width))
    assert.ok(ordered.viewport.w<=ordered.height)
    assert.equal(gather.uniforms.ids.value,grid.list)
    assert.equal(uniforms.lightPositions.value,ordered.textures[0])
    assert.equal(uniforms.lightEnergy.value,ordered.textures[1])
    for(const [j,id] of ids.entries()){
      assert.equal(weights.getY(id),0)
      assert.ok(at(grid,...centers.subarray(3*j,3*j+3)).includes(j))
    }
    if(magic){
      const trail=magic.mesh.geometry.attributes.position.array
      assert.equal(trail.length,650*3)
      assert.deepEqual(centers.slice(-trail.length),trail)
    }
  }
})
