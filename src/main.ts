import './style.css'
import {fair,winter} from './motion'
import {createRenderer} from './renderer'

const find=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T
const status=find('status')
const slider=find<HTMLInputElement>('seek')
const toggle=find('toggle')
const speeds=document.querySelectorAll<HTMLButtonElement>('[data-speed]')
const worlds=document.querySelectorAll<HTMLButtonElement>('[data-world]')
let snow=false, duration=fair.duration
function selectWorld(){
  snow=location.hash==='#lapland'
  duration=snow?winter.duration:fair.duration
  worlds.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.world==='lapland')===snow)))
  const name=snow?'Twilight Lapland':'Midnight Midway'
  document.querySelector('small')!.textContent=name
  document.title='Keep it going! · '+name
  document.querySelector('canvas')!.setAttribute('aria-label',snow?'A Christmas train in a snowy village':'A toy rollercoaster powers the Sizzler at a night fairground')
  time=0;last=0;dirty=true
}
let time=0, speed=1, paused=false, seeking=false, last=0, dirty=true
worlds.forEach(b=>b.onclick=()=>{location.hash=b.dataset.world!})
window.addEventListener('hashchange',selectWorld)
selectWorld()
function setPause(value:boolean){
  paused=value
  const label=paused?'Play':'Pause'
  toggle.setAttribute('aria-label',label)
  toggle.title=label+' (Space)'
  last=0
}
function replay(){time=0; dirty=true; setPause(false)}
toggle.onclick=()=>setPause(!paused)
find('replay').onclick=replay
speeds.forEach(button=>button.onclick=()=>{
  speed=Number(button.dataset.speed)
  speeds.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
})
slider.onpointerdown=()=>{seeking=true}
function release(){seeking=false;last=0}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
slider.oninput=()=>{time=duration*slider.valueAsNumber/1000;dirty=true}
function full(){
  if(document.fullscreenElement) void document.exitFullscreen()
  else if(document.fullscreenEnabled) void document.documentElement.requestFullscreen()
}
find('full').onclick=full
if(!document.fullscreenEnabled)find('full').style.display='none'
document.onfullscreenchange=()=>find('full').setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen')
window.onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
  if(e.code==='Space'){e.preventDefault();setPause(!paused)}
  if(e.code==='KeyR')replay()
  if(e.code==='KeyF')full()
}
document.onvisibilitychange=()=>{last=0}
try{
  const scene=createRenderer(document.querySelector('canvas')!)
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
    const option=e.code==='KeyG'?scene.lighting:e.code==='KeyD'?scene.defocus:null
    if(option){
      option.value=!option.value
      dirty=true
    }
  })
  window.onresize=()=>{scene.resize();dirty=true}
  function tick(now:number){
    if(!paused&&!seeking){
      if(last) time=(time+speed*Math.min(.1,(now-last)/1000))%duration
      dirty=true
    }
    last=now
    if(dirty){
      scene.render(time,snow)
      if(!seeking)slider.value=String(1000*time/duration)
      slider.style.setProperty('--at',time*100/duration+'%')
      status.hidden=true
      dirty=false
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}catch(error){
  status.textContent='This showcase needs WebGL 2 with HDR. Enable graphics acceleration and reload.'
  console.error(error)
}
