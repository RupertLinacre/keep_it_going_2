import * as T from 'three'
import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {stream} from '../src/stream.ts'
import {tourSeed,tourStats} from '../src/journey.ts'
import {advance} from '../src/train.ts'
import {poseCount} from '../src/tour-format.ts'
import {triangles} from './triangles.mjs'
import {gzipSync} from 'node:zlib'
import {buildingPhase} from '../src/festive.ts'
import {kernels} from './kernels.mjs'
import {pack} from './pack-tour.mjs'

const run=(cmd,args)=>execFileSync(cmd,args,{stdio:'inherit'})
mkdirSync('output/bake',{recursive:true})
const binary='output/bake/tours'
const fastOnly=process.argv.includes('--fast-only')
for(const target of fastOnly?['visibility']:['tours','visibility']){
  run(process.env.CXX||'c++',['-std=c++17','-O3','-ffp-contract=off','bake/'+target+'.cpp','-o','output/bake/'+target])
}
const worlds=['lapland','fairground','bonfire','fairy']
const selected=worlds.filter(name=>process.argv.includes('--'+name))
for(const name of selected.length?selected:worlds){
  const single=name==='bonfire'||name==='fairy'
  const snow=name==='lapland',seed=single?name:tourSeed,path='output/bake/tour-'+name
  const vector=()=>({value:new T.Vector2()})
  const route=stream(seed,snow,new T.ShaderMaterial(),{
    stacks:{value:[]},rideCenter:vector(),swingCenter:vector()
  },true)
  const {journey}=route
  const p=journey.at(0)
  const {kit,models}=route.update(p)
  if(name==='fairground')route.animate(p,kit)
  const origin=new T.Matrix4().makeTranslation(p.piece.origin.x+p.x,0,p.piece.origin.z+p.z)
  // Include stationary architecture, track, ride frames and platforms.
  // Leave rotating parts, skaters and reindeer out of the static BVH.
  const fixed=new Set(single?[23]:snow?[10,23,24,25]:[11,23,24,25,26,27,28,31,43])
  const count=triangles(path,models.children.flatMap(group=>group.children),(info,i,mat)=>{
    const joint=info.getX(i),glow=info.getY(i),phase=info.getZ(i),zone=info.getW(i)
    if(joint>=5&&joint<=9)return {joint,emission:glow>=.5?glow:0}
    if(!fixed.has(joint)||(name==='fairy'?zone===8:zone===5))return {joint:-1}
    mat.premultiply(kit.joints[joint]).premultiply(origin)
    // Bake the steady part only. No ghost illumination from the staged
    // tree, cave, clock, ride chases or strings that wake up on approach.
    const gain=zone===0?.72:zone===1?.28:zone===4&&phase>=-1&&phase<buildingPhase?.74:0
    return {joint:0,emission:glow>=.5?glow*gain:0}
  })
  // Parameterise by distance so a paused, boosted or restarted train
  // always gets the same lighting. Both endpoints are independent.
  const {length,duration}=tourStats(snow,seed)
  const frames=poseCount(snow)
  const poses=new Float32Array(frames*5*16)
  const matrix=new T.Matrix4()
  for(let i=0;i<frames;i++){
    const metres=length*i/(frames-1)
    let lo=0,hi=duration
    for(let k=0;k<24;k++){
      const mid=(lo+hi)/2
      if(journey.at(mid).metres<metres)lo=mid
      else hi=mid
    }
    const pose=journey.at(lo)
    advance(kit,pose.d,pose)
    const {x,z}=pose.piece.origin
    for(let j=0;j<5;j++){
      matrix.makeTranslation(pose.x+x,0,pose.z+z).multiply(kit.joints[5+j])
      matrix.toArray(poses,(i*5+j)*16)
    }
  }
  writeFileSync(path+'.poses',poses)
  const profiles=kernels(kit)
  route.dispose()
  console.log(name,count,'triangles,',frames,'poses over',length.toFixed(2),'metres')
  if(!fastOnly){
    run(binary,[name,'6'])
    pack(name,frames,length)
  }
  run('output/bake/visibility',[path])
  const header=Buffer.alloc(16)
  header.write('KIV1')
  header.writeUInt32LE(+snow,4)
  header.writeUInt32LE(frames,8)
  header.writeFloatLE(length,12)
  const data=readFileSync(path+'.visibility')
  writeFileSync('src/gi/visibility-'+name+'.bin',gzipSync(Buffer.concat([header,data,...profiles]),{level:9}))
}
