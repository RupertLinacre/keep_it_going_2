import './style.css'
import {Quality,SceneFrames} from './quality'
import {bonfireSeed} from './tour'
import {tourStats,tourSeed} from './journey'
import {mathsUI} from './maths-ui'
import {viewport} from './viewport'
import type {Frame,Start} from './game-render'

const find=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
let canvas=document.querySelector('canvas')!
const status=find('status')
const ambient=find<HTMLInputElement>('ambient')
const quality=find<HTMLSelectElement>('quality')
const adaptive=new Quality()
const frames=new SceneFrames()

const params=new URLSearchParams(location.search)
const worlds=[
  {id:'lapland',name:'Twilight Lapland',label:'A Christmas sleigh coaster in a snowy village'},
  {id:'fairground',name:'Midnight Midway',label:'A toy rollercoaster at a night fairground'},
  {id:bonfireSeed,name:'Bonfire Night',label:'A toy train setting off fireworks above a lakeside bonfire festival'}
]
const first=Math.max(0,worlds.findIndex(w=>w.id===params.get('start')))
let index=first
const approach=250
const next=()=>(index+1)%worlds.length
const seed=(i:number)=>worlds[i].id===bonfireSeed?bonfireSeed:tourSeed
const snowy=(i:number)=>worlds[i].id==='lapland'
const stats=(i:number)=>tourStats(snowy(i),seed(i))
const tours=worlds.map((_,i)=>({snow:snowy(i),seed:seed(i)}))
let position=0,previousMetres=0,last=0
function syncWorld(){
  document.title='Keep it going! · '+worlds[index].name
  canvas.setAttribute('aria-label',worlds[index].label)
}
function resetTrack(){
  index=first
  position=stats(index).start
  previousMetres=-position
  last=0
  frames.request()
  syncWorld()
}
function grade(ahead:number){
  const world=stats(index),d=position+ahead
  return d<world.length?world.grade(d):stats(next()).grade(d-world.length)
}
const maths=mathsUI(resetTrack,grade)
resetTrack()

const full=find<HTMLButtonElement>('full')
async function fullscreen(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()
  }catch{full.title='Full screen unavailable in this browser'}
}
full.onclick=fullscreen
full.hidden=!document.fullscreenEnabled
document.onfullscreenchange=()=>{
  find('fullLabel').textContent=document.fullscreenElement?'Exit full screen':'Full screen'
}
window.addEventListener('keydown',e=>{
  if(!maths.waiting&&e.code==='KeyF'&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.repeat)void fullscreen()
})
const lighting=params.get('lighting')
let resize=true,local=false
let draw:((frame:Frame)=>void)|undefined
function redraw(){frames.request()}
function drawn(end=0,cost=0){
  frames.finish(end,cost)
  status.hidden=true
}
function resetClock(){last=0;frames.resetClock()}
function measure(){
  resetClock()
  resize=true
  redraw()
}
const observer=new ResizeObserver(measure)
observer.observe(canvas)
document.onvisibilitychange=resetClock

function failure(error:unknown){
  draw=undefined
  status.hidden=false
  status.textContent='This game needs WebGL 2 with HDR. Enable graphics acceleration and reload.'
  console.error(error)
}

async function localRenderer(){
  // A canvas transferred to a failed worker cannot be reclaimed.
  if(transferred){
    observer.disconnect()
    const replacement=canvas.cloneNode(false) as HTMLCanvasElement
    canvas.replaceWith(replacement)
    canvas=replacement
    observer.observe(canvas)
  }
  local=true
  frames.finish()
  draw=undefined
  measure()
  try{
    const {gameRenderer}=await import('./game-render')
    const render=gameRenderer(canvas,lighting,redraw)
    draw=frame=>{
      try{
        const start=performance.now()
        render(frame)
        const end=performance.now()
        drawn(end,end-start)
      }catch(error){failure(error)}
    }
  }catch(error){failure(error)}
}

let transferred=false
function startRenderer(){
  if(!canvas.transferControlToOffscreen||typeof Worker==='undefined')return void localRenderer()
  let worker:Worker|undefined
  function fallback(error:unknown){
    console.warn('Using the in-page renderer.',error)
    worker?.terminate()
    void localRenderer()
  }
  try{
    worker=new Worker(new URL('./render-worker.ts',import.meta.url),{type:'module'})
    worker.onerror=e=>{e.preventDefault();fallback(e.message)}
    worker.onmessage=({data})=>{if(data==='drawn')drawn();else redraw()}
    const surface=canvas.transferControlToOffscreen()
    transferred=true
    worker.postMessage({canvas:surface,lighting} satisfies Start,[surface])
    draw=frame=>worker!.postMessage(frame)
  }catch(error){fallback(error)}
}
startRenderer()

function setQuality(){
  adaptive.reset(quality.value==='auto'?(document.body.classList.contains('touch')?1:2):Number(quality.value))
  redraw()
}
quality.onchange=setQuality
setQuality()
function setAmbient(){
  const text=ambient.value+'%'
  find<HTMLOutputElement>('level').value=text
  ambient.setAttribute('aria-valuetext',text)
  redraw()
}
ambient.oninput=setAmbient
setAmbient()

function tick(now:number){
  if(!maths.waiting){
    const dt=last?(now-last)/1000:0
    const delta=maths.advance(dt)
    if(delta>0){
      position+=delta
      const world=stats(index)
      if(position>=world.length){
        previousMetres+=world.length
        position-=world.length
        index=next()
        syncWorld()
      }
      const current=stats(index)
      maths.move(previousMetres+position,current,position,position>=current.length-approach?stats(next()):undefined)
      redraw()
    }
  }
  last=maths.waiting?0:now
  const elapsed=draw?frames.begin(now,maths.consumeInput()&&local):null
  if(draw&&elapsed!==null){
    if(quality.value==='auto')adaptive.observe(elapsed)
    const world=stats(index)
    const frame:Frame={
      ...tours[index],time:world.timeAt(position),quality:adaptive.level,
      boost:maths.boost,ambient:ambient.valueAsNumber/100,
      resize:resize?viewport(canvas):undefined,
      next:position>=world.length-approach?tours[next()]:undefined
    }
    resize=false
    draw(frame)
    const label='Auto · '+['Eco','Balanced','High'][adaptive.level]
    if(quality.options[0].text!==label)quality.options[0].text=label
  }
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
