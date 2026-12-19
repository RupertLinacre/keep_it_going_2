import {openSync,writeSync,closeSync} from 'node:fs'
import * as T from 'three'

// The compiler consumes linear colour, emitted radiance and one joint ID
// per triangle. Each exporter chooses which transforms to freeze.
export function triangles(path,meshes,prepare){
  const fd=openSync(path+'.tri','w')
  const block=new Float32Array(16*8192)
  let cursor=0,count=0
  const flush=()=>{writeSync(fd,block.subarray(0,cursor));cursor=0}
  for(const mesh of meshes){
    const {index,attributes:{position,paint,info}}=mesh.geometry
    const mat=new T.Matrix4(),v=new T.Vector3()
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,mat)
      const {joint,emission}=prepare(info,i,mat)
      if(joint<0)continue
      const verts=new Float32Array(3*position.count)
      for(let j=0;j<position.count;j++)v.fromBufferAttribute(position,j).applyMatrix4(mat).toArray(verts,3*j)
      const rgb=[paint.getX(i),paint.getY(i),paint.getZ(i)]
      for(let j=0;j<(index?.count??position.count);j+=3){
        for(let k=0;k<3;k++){
          const p=3*(index?index.getX(j+k):j+k)
          for(let a=0;a<3;a++)block[cursor++]=verts[p+a]
        }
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
  return count
}
