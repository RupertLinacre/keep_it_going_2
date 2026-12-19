import type {Look} from './looks.ts'
import {createRenderer,type LightingStudy} from '../renderer.ts'
import {loadTourLighting} from '../tour-light.ts'
import {tourStats} from '../journey.ts'
import {makeFir} from './trees.ts'

export async function preview(canvas:HTMLCanvasElement){
  const study:LightingStudy={zoom:1,decorate:null}
  const scene=createRenderer(canvas,true,study)
  scene.ambient.value=.35
  const compiled=await loadTourLighting(true,tourStats(true).length).catch(()=>undefined)
  function select(look?:Look){
    if(study.look===look)return
    study.look=look
    study.decorate=look?makeFir(look):null
  }
  function resize(zoom:number){
    study.zoom=zoom
    scene.resize()
  }
  function render(time:number){
    scene.render(time,true,2,undefined,undefined,2,true,compiled)
  }
  return {select,resize,render}
}
