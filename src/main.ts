import {loadTransport,type Transport} from './transport'
import './style.css'
import {fair,winter} from './motion'
import {createRenderer} from './renderer'

const find=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T
const status=find('status')
const slider=find<HTMLInputElement>('seek')
const ambient=find<HTMLInputElement>('ambient')
const level=find<HTMLOutputElement>('level')
const compare=find<HTMLButtonElement>('compare')
const toggle=find('toggle')
const speeds=document.querySelectorAll<HTMLButtonElement>('[data-speed]')
const worlds=document.querySelectorAll<HTMLButtonElement>('[data-world]')
const lighting=find<HTMLSelectElement>('lighting')
const cache=new Map<boolean,Promise<Transport>>()
let transport:Transport|undefined
let notice:number|undefined
let preference=lighting.value, beforeSpill=2
function changeMode(mode:number){
  if(mode===4&&preference!=='4')beforeSpill=Number(preference)
  lighting.value=preference=String(mode)
  compare.disabled=ambient.disabled=mode===4
  dirty=true
}
lighting.onchange=()=>changeMode(Number(lighting.value))
async function prepare(world:boolean){
  if(notice!==undefined){clearTimeout(notice);notice=undefined;status.hidden=true}
  transport=undefined
  lighting.disabled=true
  lighting.parentElement!.classList.add('loading')
  if(!cache.has(world))cache.set(world,loadTransport(world))
  try{
    const data=await cache.get(world)
    if(world===snow){transport=data;changeMode(Number(preference))}
  }catch(error){
    cache.delete(world)
    if(world===snow){
      lighting.value='0'
      compare.disabled=ambient.disabled=false
      dirty=true
      status.textContent='Lighting data unavailable. Showing original lighting.'
      status.hidden=false
      notice=window.setTimeout(()=>{status.hidden=true;notice=undefined},5000)
    }
    console.error(error)
  }finally{
    if(world===snow){
      lighting.disabled=!transport
      lighting.parentElement!.classList.remove('loading')
    }
  }
}
let snow=false, duration=fair.duration
function selectWorld(){
  snow=location.hash==='#lapland'
  duration=snow?winter.duration:fair.duration
  worlds.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.world==='lapland')===snow)))
  const name=snow?'Twilight Lapland':'Midnight Midway'
  document.querySelector('small')!.textContent=name
  document.title='Keep it going! · '+name
  document.querySelector('canvas')!.setAttribute('aria-label',snow?'A Christmas sleigh coaster trailing glitter in a snowy village':'A toy rollercoaster powers the Sizzler and Waveswinger at a night fairground')
  time=0;last=0;dirty=true
  void prepare(snow)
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
  if(e.code==='Space'&&e.target!==lighting&&e.target!==compare){e.preventDefault();setPause(!paused)}
  if(e.code==='KeyR')replay()
  if(e.code==='KeyF')full()
}
document.onvisibilitychange=()=>{last=0}
try{
  const scene=createRenderer(document.querySelector('canvas')!)
  // Keep the chosen level across world changes and allow a same-frame
  // comparison with the old sky and moonlight, even while paused.
  let chosen=Number(ambient.defaultValue)
  function updateAmbient(){
    const value=ambient.valueAsNumber
    if(value!==100)chosen=value
    scene.ambient.value=value/100
    level.value=value+'%'
    ambient.setAttribute('aria-valuetext',level.value)
    ambient.style.setProperty('--at',100*value/Number(ambient.max)+'%')
    compare.title=value===100?`Restore ${chosen}% (L)`:'Compare with 100% (L)'
    compare.setAttribute('aria-label',compare.title)
    dirty=true
  }
  function compareAmbient(){
    ambient.valueAsNumber=ambient.valueAsNumber===100?chosen:100
    updateAmbient()
  }
  ambient.oninput=updateAmbient
  compare.onclick=compareAmbient
  updateAmbient()
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
    if(e.code==='KeyL'&&!ambient.disabled)compareAmbient()
    if(e.code==='KeyP'&&transport)changeMode(lighting.value==='4'?beforeSpill:4)
    if(e.code==='KeyC'&&transport)changeMode(lighting.value==='3'?2:3)
    if(e.code==='KeyG'&&transport)changeMode(lighting.value==='2'?1:2)
    if(e.code==='KeyB'&&transport)changeMode(lighting.value==='0'?2:0)
    const option=e.code==='KeyD'?scene.defocus:null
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
      scene.render(time,snow,Number(lighting.value),transport)
      if(!seeking)slider.value=String(1000*time/duration)
      slider.style.setProperty('--at',time*100/duration+'%')
      if(notice===undefined)status.hidden=true
      dirty=false
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}catch(error){
  status.textContent='This showcase needs WebGL 2 with HDR. Enable graphics acceleration and reload.'
  console.error(error)
}
