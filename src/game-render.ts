import {createRenderer} from './renderer'
import {tourStats} from './journey'
import {loadTourLighting,type TourLighting} from './tour-light'
import type {Viewport} from './viewport'

type World={snow:boolean,seed:string}
export type Frame=World&{
  time:number,quality:number,boost:number,ambient:number,resize?:Viewport,next?:World
}
export type Start={canvas:OffscreenCanvas,lighting:string|null}

// Both rendering paths own their textures locally. Only the pose and display
// settings cross the worker boundary, never geometry or completed pixels.
export function gameRenderer(canvas:HTMLCanvasElement|OffscreenCanvas,lighting:string|null,redraw:()=>void){
  const fast=lighting!=='live'&&lighting!=='hybrid'
  let scene:ReturnType<typeof createRenderer>
  const compiled=new Map<string,{light:TourLighting,ready:number}>()
  const requested=new Set<string>()
  function prepare({snow,seed}:World){
    const key=snow?'lapland':seed
    if(!requested.has(key)&&lighting!=='live'){
      requested.add(key)
      loadTourLighting(snow,tourStats(snow,seed).length,fast,seed).then(light=>{
        compiled.set(key,{light,ready:performance.now()})
        redraw()
      }).catch(error=>console.warn('Using live lighting for this tour.',error))
    }
    return compiled.get(key)
  }
  return (frame:Frame)=>{
    if(!scene)scene=createRenderer(canvas,fast,undefined,frame.resize)
    else if(frame.resize)scene.resize(frame.resize)
    const data=prepare(frame)
    if(frame.next)prepare(frame.next)
    const blend=data?Math.min(1,(performance.now()-data.ready)/450):0
    scene.ambient.value=frame.ambient
    scene.boost.value=frame.boost
    scene.render(frame.time,frame.snow,2,undefined,frame.seed,frame.quality,true,data?.light,blend)
    if(data&&blend<1)redraw()
  }
}
