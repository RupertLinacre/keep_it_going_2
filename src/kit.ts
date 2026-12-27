import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {tau} from './motion.ts'

export type V = [number,number,number]
export const origin:V=[0,0,0]
export const pink=0xff2266, rose=0xff64b0, blue=0x2564ff, aqua=0x12edff, gold=0xffb213,
  lemon=0xffe473, cream=0xfff2cc, navy=0x211852, plum=0x6525ce, mint=0x00e8b2
export const star = (n=5, r=.52) => {
  const shape=new T.Shape()
  for(let i=0;i<2*n;i++){
    const a=tau*i/(2*n), l=i%2?r:1
    shape[i?'lineTo':'moveTo'](Math.sin(a)*l,Math.cos(a)*l)
  }
  shape.closePath()
  return new T.ExtrudeGeometry(shape,{depth:.16,bevelSegments:2,bevelSize:.052,bevelThickness:.055}).translate(0,0,-.08)
}
export const shapes = {
  box: new T.BoxGeometry(), round:new RoundedBoxGeometry(1,1,1,2,.21),
  soft:new RoundedBoxGeometry(1,1,1,1,.13),
  ball:new T.SphereGeometry(1,20,14), bead:new T.SphereGeometry(1,10,7),
  bulb:new T.IcosahedronGeometry(1,0),
  pole:new T.CylinderGeometry(1,1,1,10), drum:new T.CylinderGeometry(1,1,1,40),
  disc:new T.CylinderGeometry(1,1,1,96), cone:new T.ConeGeometry(1,1,14),
  taper:new T.CylinderGeometry(.62,1,1,20),
  star:star(), spark:star(4,.34),
}
// The model shaders use position and normal only. Share vertices across
// UV seams and cylinder caps while preserving every hard normal and face.
const indexed=new Map<T.BufferGeometry,T.BufferGeometry>()
for(const source of Object.values(shapes)){
  const g=source.clone()
  g.deleteAttribute('uv')
  indexed.set(source,mergeVertices(g,1e-7))
}
export type Shape=keyof typeof shapes | T.BufferGeometry
export const matrix = (p:V=origin,r:V=origin,s:V=[1,1,1]) =>
  new T.Matrix4().compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r,'YXZ')),new T.Vector3(...s))
type Batch = { matrices:T.Matrix4[], data:number[], paint:number[], bulb:number[] }

// Split only expensive batches. Keep the instances of a moving attraction
// together even though its parts can be in different local coordinate frames.
function sectors(geo:T.BufferGeometry,b:Batch,root:number){
  const cellSize=24
  const triangles=(geo.index?.count??geo.attributes.position.count)/3
  if(triangles*b.matrices.length<20000)return [b]
  const cells=new Map<string,Batch>()
  b.matrices.forEach((matrix,i)=>{
    const m=matrix.elements
    const key=b.data[i*4]===root?`${Math.floor(m[12]/cellSize)},${Math.floor(m[14]/cellSize)}`:`ride:${b.data[i*4+3]}`
    let cell=cells.get(key)
    if(!cell)cells.set(key,cell={matrices:[],data:[],paint:[],bulb:[]})
    cell.matrices.push(matrix)
    for(let j=0;j<4;j++)cell.data.push(b.data[4*i+j])
    for(let j=0;j<3;j++)cell.paint.push(b.paint[3*i+j])
    cell.bulb.push(b.bulb[2*i],b.bulb[2*i+1])
  })
  return cells.values()
}

// The shader applies joint matrices outside Three's scene graph. Cache
// bounds per joint in local space so all views can cull the same batch
// independently, even when a ride rotates or the world origin shifts.
export class SceneBounds {
  // Optional extra volume for a scissored draw. Keep the camera projection
  // unchanged so both triangle coverage and Three's sort order stay fixed.
  clip?:T.Frustum
  private batches:{mesh:T.InstancedMesh,box:T.Box3,parts:Map<number,T.Box3>}[]=[]
  private scratch=new T.Box3()
  private volume=new T.Frustum()
  private projection=new T.Matrix4()
  add(mesh:T.InstancedMesh,b:Batch){
    const boxes=new Map<number,T.Box3>(),box=new T.Box3()
    const geo=mesh.geometry
    if(!geo.boundingBox)geo.computeBoundingBox()
    b.matrices.forEach((m,i)=>{
      const joint=b.data[4*i]
      if(!boxes.has(joint))boxes.set(joint,new T.Box3())
      boxes.get(joint)!.union(box.copy(geo.boundingBox!).applyMatrix4(m))
    })
    // Three still sorts by bounding sphere. The visibility test uses the
    // much tighter box, especially for long, thin sections of track.
    mesh.boundingSphere=new T.Sphere()
    mesh.frustumCulled=false
    // The shader moves these models through the joint palette. Their
    // scene-graph transforms stay at identity in every pass.
    mesh.matrixAutoUpdate=mesh.matrixWorldAutoUpdate=false
    this.batches.push({mesh,box:new T.Box3(),parts:boxes})
  }
  update(joints:T.Matrix4[]){
    for(const {mesh,box,parts} of this.batches){
      box.makeEmpty()
      for(const [joint,part] of parts)box.union(this.scratch.copy(part).applyMatrix4(joints[joint]))
      box.getBoundingSphere(mesh.boundingSphere!)
    }
  }
  cull(camera:T.Camera){
    this.volume.setFromProjectionMatrix(this.projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    for(const {mesh,box} of this.batches)
      mesh.visible=this.volume.intersectsBox(box)&&(!this.clip||this.clip.intersectsBox(box))
  }
}

export type LightKind='area'|'bulb'|'tree'|'smallTree'|'treeFill'|'downlight'|'glitter'|'dust'

// The instance transform describes the fixed part. A second transform in the
// shader animates its parent, so the CPU only updates a few matrices per frame.
export const jointCount=59
export class Kit {
  readonly kinds:LightKind[]=[]
  readonly joints=Array.from({length:jointCount},()=>new T.Matrix4())
  private batches=new Map<T.BufferGeometry,Batch>()
  joint=0
  zone=0
  lightCue=-1
  readonly sources:{point:number[],properties:number[],flux:number[],bulb:number[]}={point:[],properties:[],flux:[],bulb:[]}
  base=new T.Matrix4()
  local(p:V,r:V,build:()=>void) {
    const saved=this.base
    this.base=saved.clone().multiply(matrix(p,r))
    build()
    this.base=saved
  }
  // Diffuse spill below shaded lamps and awnings. Place the secondary
  // source in the downlit area, where the shade directs most of the flux.
  spill(p:V,color:number,strength:number,kind:LightKind='area'){
    this.kinds.push(kind)
    this.sources.point.push(...new T.Vector3(...p).applyMatrix4(this.base).toArray())
    this.sources.bulb.push(0,0)
    this.sources.properties.push(this.joint,1,this.lightCue,this.zone)
    this.sources.flux.push(...new T.Color(color).multiplyScalar(strength).toArray())
  }
  part(shape:Shape, color:number, p:V,s:V,r:V=origin,glow=0,phase=-1,kind?:LightKind){
    if(glow>0&&phase===-1)phase=this.lightCue
    const g=typeof shape==='string'?shapes[shape]:shape
    if(!this.batches.has(g)) this.batches.set(g,{matrices:[],data:[],paint:[],bulb:[]})
    const b=this.batches.get(g)!
    const pose=matrix(p,r,s).premultiply(this.base)
    const rgb=new T.Color(color)
    b.matrices.push(pose)
    b.data.push(this.joint,glow,phase,this.zone)
    b.paint.push(...rgb.toArray())
    // The same radius and stable phase follow a bulb into all three passes.
    const radius=glow>=2&&(shape==='bulb'||shape==='bead')?s[0]:0
    const seed=(this.sources.point.length*.20601133)%1
    b.bulb.push(radius,seed)
    if(glow<.5||shape==='disc') return
    // Split long strips into a line of small sources. Estimate emitted power
    // from luminous area, so a row of tiny bulbs behaves like a larger lamp.
    const strip=shape==='pole'
    const count=strip ? Math.ceil(s[1]/.7) : 1
    const area=strip ? s[0]*s[1]*.7 : s[0]*s[0]
    const flux=rgb.multiplyScalar(Math.min(.43,area)*1.62/count*(this.zone===2?.25:1))
    for(let j=0;j<count;j++){
      const q=new T.Vector3(0,(j+.5)/count-.5,0).applyMatrix4(pose)
      this.kinds.push(kind??(radius?'bulb':'area'))
      this.sources.point.push(...q.toArray())
      this.sources.properties.push(this.joint,glow,phase,this.zone)
      this.sources.bulb.push(radius,seed)
      this.sources.flux.push(...flux.toArray())
    }
  }
  dot(c:number,p:V,r:number,glow=0,phase=-1,kind?:LightKind){
    this.part(r<.105?'bulb':'bead',c,p,[r,r,r],origin,glow,phase,kind)
  }
  bar(c:number,p:V,q:V,r:number,glow=0,phase=-1){
    const a=new T.Vector3(...p), b=new T.Vector3(...q)
    const axis=b.clone().sub(a), l=axis.length()
    const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()),'YXZ')
    this.part('pole',c,a.lerp(b,.5).toArray(),[r,l,r],[rot.x,rot.y,rot.z],glow,phase)
  }
  ring(c:number,p:V,r:number,w:number,glow=0,n=64){
    for(let i=0;i<n;i++){
      const at=(j:number):V=>[p[0]+r*Math.cos(tau*j/n),p[1],p[2]+r*Math.sin(tau*j/n)]
      this.bar(c,at(i),at(i+1),w,glow)
    }
  }
  // Stamp a posed model into a single joint. Its tiny windows still glow,
  // but the diorama supplies its own lights instead of duplicating the
  // parent's entire light field. Simplify the smallest rounded surfaces.
  miniature(model:Kit,phase:number,{fill=0,simplify=true}={}){
    for(const [geometry,parts] of model.batches){
      const g=!simplify?geometry:geometry===shapes.bead?shapes.bulb:
        geometry===shapes.round||geometry===shapes.soft?shapes.box:geometry
      if(!this.batches.has(g))this.batches.set(g,{matrices:[],data:[],paint:[],bulb:[]})
      const b=this.batches.get(g)!
      parts.matrices.forEach((pose,i)=>{
        const joint=model.joints[parts.data[4*i]]
        b.matrices.push(pose.clone().premultiply(joint).premultiply(this.base))
        b.data.push(this.joint,parts.data[4*i+1]+fill,phase,this.zone)
        b.paint.push(parts.paint[3*i],parts.paint[3*i+1],parts.paint[3*i+2])
        b.bulb.push(0,0)
      })
    }
  }
  appendLights(tile:Kit){
    this.kinds.push(...tile.kinds)
    for(const key of Object.keys(this.sources) as (keyof Kit['sources'])[])
      this.sources[key].push(...tile.sources[key])
  }
  finish(scene:T.Object3D,material:T.ShaderMaterial,bounds?:SceneBounds,root=0){
    for(const [geo,batch] of this.batches)for(const b of bounds?sectors(geo,batch,root):[batch]){
      const g=(indexed.get(geo)??geo).clone()
      g.setAttribute('paint',new T.InstancedBufferAttribute(new Float32Array(b.paint),3))
      g.setAttribute('bulb',new T.InstancedBufferAttribute(new Float32Array(b.bulb),2))
      g.setAttribute('info',new T.InstancedBufferAttribute(new Float32Array(b.data),4))
      const mesh=new T.InstancedMesh(g,material,b.matrices.length)
      b.matrices.forEach((m,i)=>mesh.setMatrixAt(i,m))
      if(bounds)bounds.add(mesh,b)
      else mesh.frustumCulled=false
      scene.add(mesh)
    }
    this.batches.clear()
  }
}
