// Emit a triangle soup in model space and the exact joint matrices for
// each pose. All colours sent to the path tracer are linear.
import {triangles} from './triangles.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
import * as T from 'three'
import {makeWorld} from '../src/world.ts'
import {advance} from '../src/train.ts'
import {poseRide} from '../src/sizzler.ts'
import {tau} from '../src/motion.ts'

mkdirSync('output/bake',{recursive:true})
mkdirSync('src/gi',{recursive:true})
for(const snow of [true,false]){
  const name=snow?'lapland':'fairground'
  const {kit,course}=makeWorld(snow)
  const scene=new T.Scene()
  kit.finish(scene,new T.ShaderMaterial())
  const path='output/bake/'+name
  const count=triangles(path,scene.children,(info,i)=>{
    const zone=info.getW(i),glow=info.getY(i)
    const emission=glow<.5?0:glow*(zone===1?.38:zone===3?.83:zone===4?.8:1)
    return {joint:zone===5?-1:info.getX(i),emission}
  })
  // First joint group contains everything attached to the train. The second
  // group is the Sizzler. Their radiance adds linearly.
  const poses=[]
  const writePose=(start,end)=>{
    for(let j=start;j<=end;j++)poses.push(...kit.joints[j].elements)
  }
  for(let i=0;i<240;i++){
    advance(kit,course.length*i/240,course)
    writePose(5,9)
  }
  if(!snow)for(let i=0;i<96;i++){
    poseRide(kit,tau*i/96)
    writePose(1,4)
  }
  writeFileSync(path+'.poses',new Float32Array(poses))
  console.log(name,count,'triangles')
}
