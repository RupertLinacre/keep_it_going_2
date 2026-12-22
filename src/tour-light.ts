import {bonfireSeed,fairySeed} from './tour.ts'
import * as T from 'three'
import {moonSize,beamSize,kernelSize,profileCount,groundSize,scenerySize,poseSize,poseColumns,poseCount,texels,payloadSize} from './tour-format.ts'
import {volume} from './transport.ts'

export function visibilityTextures(data:Uint8Array,snow:boolean){
  const moon=new T.DataTexture(data.subarray(0,moonSize**2),moonSize,moonSize,T.RedFormat)
  const end=moonSize**2+beamSize**2*poseCount(snow)
  const kernels=new T.DataTexture(data.subarray(end,end+kernelSize**2),kernelSize,kernelSize,T.RedFormat)
  kernels.minFilter=kernels.magFilter=T.LinearFilter
  kernels.needsUpdate=true
  const profiles=new Float32Array(data.buffer,data.byteOffset+end+kernelSize**2,profileCount*3)
  const beam=new T.DataTexture(data.subarray(moonSize**2,end),beamSize*poseColumns,beamSize*poseCount(snow)/poseColumns,T.RedFormat)
  moon.needsUpdate=beam.needsUpdate=true
  return {moon,beam,kernels,profiles}
}

export function tourTextures(data:Uint8Array,snow:boolean,length:number){
  const frames=poseCount(snow)
  if(data.length!==payloadSize(frames))throw Error('Invalid tour texture data')
  const offset=4*texels(scenerySize),end=offset+4*texels(groundSize)
  const scenery=volume(data.subarray(0,offset),scenerySize)
  const ground=new T.DataTexture(data.subarray(offset,end),...groundSize)
  ground.minFilter=ground.magFilter=T.LinearFilter
  ground.needsUpdate=true
  const [x,y,z]=poseSize
  const train=volume(data.subarray(end),[x*poseColumns,y*frames/poseColumns,z])
  return {snow,length,frames,scenery,ground,train,visibility:undefined as ReturnType<typeof visibilityTextures>|undefined}
}
export type TourLighting=ReturnType<typeof tourTextures>

// Keep each pair of URLs explicit so the static build fingerprints both
// files. Only the current world and its approaching neighbour are fetched.
const maps={
  lapland:[new URL('./gi/tour-lapland.bin',import.meta.url),new URL('./gi/visibility-lapland.bin',import.meta.url)],
  fairground:[new URL('./gi/tour-fairground.bin',import.meta.url),new URL('./gi/visibility-fairground.bin',import.meta.url)],
  [bonfireSeed]:[new URL('./gi/tour-bonfire.bin',import.meta.url),new URL('./gi/visibility-bonfire.bin',import.meta.url)],
  [fairySeed]:[new URL('./gi/tour-fairy.bin',import.meta.url),new URL('./gi/visibility-fairy.bin',import.meta.url)]
}
export async function loadTourLighting(snow:boolean,length:number,fast=true,seed?:string){
  const name=snow?'lapland':seed===bonfireSeed||seed===fairySeed?seed:'fairground'
  const [url,extra]=maps[name]
  const [base,shadows]=await Promise.all([
    load(url,snow,length,false),
    fast?load(extra,snow,length,true).catch(error=>{console.warn('Using live shadows.',error)}):undefined,
  ])
  const light=tourTextures(base,snow,length)
  if(shadows)light.visibility=visibilityTextures(shadows,snow)
  return light
}

function load(url:URL,snow:boolean,length:number,visibility:boolean){
  return new Promise<Uint8Array>((resolve,reject)=>{
    const worker=new Worker(new URL('./tour-worker.ts',import.meta.url),{type:'module'})
    worker.onerror=event=>{worker.terminate();reject(Error(event.message))}
    worker.onmessage=({data})=>{
      worker.terminate()
      if(data instanceof Uint8Array)resolve(data)
      else reject(Error(String(data)))
    }
    worker.postMessage({url:url.href,snow,length,visibility})
  })
}

// Select two neighbouring probe tiles in distance order. This is an open
// route, so clamp the last pose rather than blending back to the entrance.
export function sampleTour(tiles:T.Vector4,light:Pick<TourLighting,'frames'|'length'>,metres:number){
  const s=T.MathUtils.clamp(metres/light.length,0,1)*(light.frames-1)
  const a=Math.floor(s),b=Math.min(a+1,light.frames-1)
  tiles.set(a%poseColumns,Math.floor(a/poseColumns),b%poseColumns,Math.floor(b/poseColumns))
  return s-a
}
