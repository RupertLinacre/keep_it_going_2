// Emit a triangle soup in model space and the exact joint matrices for
// each pose. All colours sent to the path tracer are linear.
import {writeFileSync,openSync,writeSync,closeSync,mkdirSync} from 'node:fs'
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
  const fd=openSync(path+'.tri','w')
  const block=new Float32Array(16*8192)
  let cursor=0,count=0
  const flush=()=>{writeSync(fd,block.subarray(0,cursor));cursor=0}
  for(const mesh of scene.children){
    const {index,attributes:{position,paint,info}}=mesh.geometry
    const mat=new T.Matrix4(),v=new T.Vector3()
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,mat)
      const joint=info.getX(i),glow=info.getY(i),zone=info.getW(i)
      // Flatten the low snowdrifts into the receiver, otherwise they hide
      // their own footprint in the sky visibility and floor photon maps.
      if(zone===5)continue
      // Treat thin strips painted down the track as trim. The lamps underneath
      // are the actual emitters. Daylight and sky are evaluated separately.
      const emission=glow<.5?0:glow*(zone===1?.38:zone===3?.83:zone===4?.8:1)
      const verts=new Float32Array(3*position.count)
      for(let j=0;j<position.count;j++)v.fromBufferAttribute(position,j).applyMatrix4(mat).toArray(verts,3*j)
      for(let j=0;j<(index?.count??position.count);j+=3){
        for(let k=0;k<3;k++){
          const p=3*(index?index.getX(j+k):j+k)
          for(let a=0;a<3;a++)block[cursor++]=verts[p+a]
        }
        const rgb=[paint.getX(i),paint.getY(i),paint.getZ(i)]
        for(const c of rgb)block[cursor++]=c
        for(const c of rgb)block[cursor++]=c*emission
        block[cursor++]=joint
        count++
        if(cursor===block.length)flush()
      }
    }
  }
  flush()
  closeSync(fd)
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
