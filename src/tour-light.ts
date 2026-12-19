import * as T from 'three'
import {groundSize,scenerySize,poseSize,poseColumns,poseCount,texels,payloadSize} from './tour-format.ts'
import {volume} from './transport.ts'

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
  return {snow,length,frames,scenery,ground,train}
}
export type TourLighting=ReturnType<typeof tourTextures>

export function loadTourLighting(snow:boolean,length:number){
  const url=snow?new URL('./gi/tour-lapland.bin',import.meta.url):new URL('./gi/tour-fairground.bin',import.meta.url)
  return new Promise<TourLighting>((resolve,reject)=>{
    const worker=new Worker(new URL('./tour-worker.ts',import.meta.url),{type:'module'})
    worker.onerror=event=>{worker.terminate();reject(Error(event.message))}
    worker.onmessage=({data})=>{
      worker.terminate()
      try{
        if(!(data instanceof Uint8Array))throw Error(String(data))
        resolve(tourTextures(data,snow,length))
      }catch(error){reject(error)}
    }
    worker.postMessage({url:url.href,snow,length})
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
