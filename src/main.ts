import './style.css'
import {Quality} from './quality'
import {tourStats,stationTime} from './journey'
import {mathsUI} from './maths-ui'
import {createRenderer} from './renderer'

const find=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const canvas=document.querySelector('canvas')!
const status=find('status')
const worlds=document.querySelectorAll<HTMLButtonElement>('[data-world]')
const subtitle=document.querySelector('small')!
const ambient=find<HTMLInputElement>('ambient')
const quality=find<HTMLSelectElement>('quality')
const adaptive=new Quality()

let snow=location.hash==='#lapland'
let time=stationTime,previousMetres=0,last=0,dirty=true
function syncWorld(){
  const name=snow?'Twilight Lapland':'Midnight Midway'
  worlds.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.world==='lapland')===snow)))
  subtitle.textContent=name
  document.title='Keep it going! · '+name
  canvas.setAttribute('aria-label',snow?
    'A Christmas sleigh coaster in a snowy village':'A toy rollercoaster at a night fairground')
}
function resetTrack(){
  snow=location.hash==='#lapland'
  time=stationTime
  previousMetres=-tourStats(snow).start
  last=0
  dirty=true
  syncWorld()
}
const maths=mathsUI(resetTrack)
resetTrack()
worlds.forEach(b=>b.onclick=()=>{location.hash=b.dataset.world!})
window.addEventListener('hashchange',maths.reset)

const full=find<HTMLButtonElement>('full')
async function fullscreen(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()
  }catch{full.title='Full screen unavailable in this browser'}
}
full.onclick=fullscreen
full.hidden=!document.fullscreenEnabled
document.onfullscreenchange=()=>full.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen')
window.addEventListener('keydown',e=>{
  if(!maths.waiting&&e.code==='KeyF'&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.repeat)void fullscreen()
})
document.onvisibilitychange=()=>{last=0}

try{
  const scene=createRenderer(canvas)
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
      const dt=last?Math.min(.1,(now-last)/1000):0
      const delta=maths.advance(dt)
      if(delta>0){
        if(quality.value==='auto')adaptive.observe(now-last)
        time+=delta
        const world=tourStats(snow)
        if(time>=world.duration){
          previousMetres+=world.length
          time-=world.duration
          snow=!snow
          history.replaceState(null,'',snow?'#lapland':'#fairground')
          syncWorld()
        }
        dirty=true
      }
    }
    last=maths.waiting?0:now
    if(dirty){
      scene.boost.value=maths.boost
      const pass=scene.render(time,snow,2,undefined,undefined,adaptive.level,true)!
      maths.update(previousMetres+pass.metres)
      const name=pass.piece.flight?'Reindeer flight':pass.piece.tree?'Starlight spiral':
        snow?'Twilight Lapland':'Midnight Midway'
      if(subtitle.textContent!==name)subtitle.textContent=name
      const label='Auto · '+['Eco','Balanced','High'][adaptive.level]
      if(quality.options[0].text!==label)quality.options[0].text=label
      status.hidden=true
      dirty=false
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}catch(error){
  status.textContent='This game needs WebGL 2 with HDR. Enable graphics acceleration and reload.'
  console.error(error)
}
