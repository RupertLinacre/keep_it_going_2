import './style.css'
import {Quality} from './quality'
import {bonfireSeed} from './tour'
import {tourStats,tourSeed} from './journey'
import {mathsUI} from './maths-ui'
import {createRenderer} from './renderer'
import {loadTourLighting,type TourLighting} from './tour-light'

const find=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const canvas=document.querySelector('canvas')!
const status=find('status')
const ambient=find<HTMLInputElement>('ambient')
const quality=find<HTMLSelectElement>('quality')
const adaptive=new Quality()

const params=new URLSearchParams(location.search)
const worlds=[
  {id:'lapland',name:'Twilight Lapland',label:'A Christmas sleigh coaster in a snowy village'},
  {id:'fairground',name:'Midnight Midway',label:'A toy rollercoaster at a night fairground'},
  {id:bonfireSeed,name:'Bonfire Night',label:'A toy train setting off fireworks above a lakeside bonfire festival'}
]
const first=Math.max(0,worlds.findIndex(w=>w.id===params.get('start')))
let index=first
const next=()=>(index+1)%worlds.length
const seed=(i:number)=>worlds[i].id===bonfireSeed?bonfireSeed:tourSeed
const snowy=(i:number)=>worlds[i].id==='lapland'
const stats=(i:number)=>tourStats(snowy(i),seed(i))
let position=0,previousMetres=0,last=0,dirty=true
function syncWorld(){
  document.title='Keep it going! · '+worlds[index].name
  canvas.setAttribute('aria-label',worlds[index].label)
}
function resetTrack(){
  index=first
  position=stats(index).start
  previousMetres=-position
  last=0
  dirty=true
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
document.onvisibilitychange=()=>{last=0}

try{
  const lighting=params.get('lighting')
  const fast=lighting!=='live'&&lighting!=='hybrid'
  const scene=createRenderer(canvas,fast)
  // Render immediately with live lighting. Fetch each tour at most once,
  // and prepare the next one as we approach the covered station.
  const compiled=new Map<number,{light:TourLighting,ready:number}>()
  const requested=new Set<number>()
  function prepare(world:number){
    if(requested.has(world)||lighting==='live')return
    requested.add(world)
    loadTourLighting(snowy(world),stats(world).length,fast,seed(world)).then(light=>{
      compiled.set(world,{light,ready:performance.now()})
      if(index===world)dirty=true
    }).catch(error=>console.warn('Using live lighting for this tour.',error))
  }
  prepare(index)
  function setQuality(){
    adaptive.reset(quality.value==='auto'?(document.body.classList.contains('touch')?1:2):Number(quality.value))
    dirty=true
  }
  setQuality()
  quality.onchange=setQuality
  function setAmbient(){
    scene.ambient.value=ambient.valueAsNumber/100
    const text=ambient.value+'%'
    find<HTMLOutputElement>('level').value=text
    ambient.setAttribute('aria-valuetext',text)
    dirty=true
  }
  ambient.oninput=setAmbient
  setAmbient()

  // Mobile controls occupy their own part of the viewport. Resizing the
  // stage must also refresh a stationary train, without changing its clock.
  new ResizeObserver(()=>{
    scene.resize()
    last=0
    dirty=true
  }).observe(canvas)
  function tick(now:number){
    if(!maths.waiting){
      const dt=last?(now-last)/1000:0
      const delta=maths.advance(dt)
      if(delta>0){
        if(quality.value==='auto')adaptive.observe(now-last)
        position+=delta
        const world=stats(index)
        if(position>=world.length-250)prepare(next())
        if(position>=world.length){
          previousMetres+=world.length
          position-=world.length
          index=next()
          syncWorld()
        }
        dirty=true
      }
    }
    last=maths.waiting?0:now
    if(dirty){
      scene.boost.value=maths.boost
      const data=compiled.get(index)
      const blend=data?Math.max(0,Math.min(1,(now-data.ready)/450)):0
      scene.render(stats(index).timeAt(position),snowy(index),2,undefined,seed(index),adaptive.level,true,data?.light,blend)
      maths.update(previousMetres+position)
      const label='Auto · '+['Eco','Balanced','High'][adaptive.level]
      if(quality.options[0].text!==label)quality.options[0].text=label
      status.hidden=true
      dirty=!!data&&blend<1
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}catch(error){
  status.textContent='This game needs WebGL 2 with HDR. Enable graphics acceleration and reload.'
  console.error(error)
}
