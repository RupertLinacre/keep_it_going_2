import {loadTransport,type Transport} from './transport'
import './style.css'
import {Quality} from './quality'
import {fair,winter} from './motion'
import {tourDuration,tourStats,stationTime} from './journey'
import {mathsUI} from './maths-ui'
import {createRenderer} from './renderer'
import {elementNames} from './elements'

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
const routeMode=find<HTMLSelectElement>('endless')
const stage=find<HTMLOutputElement>('stage')
const route=find<HTMLFormElement>('route')
const seedBox=find<HTMLInputElement>('seed')
const spillHint=find('spillHint')
const distance=find<HTMLOutputElement>('distance')
const subtitle=document.querySelector('small')!
const worldName=()=>snow?'Twilight Lapland':'Midnight Midway'
const quality=find<HTMLSelectElement>('quality')
const adaptive=new Quality()
function randomSeed(){return crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase()}
let seed:string|undefined
let tour=false
let worldNumber=1
let previousMetres=0
const maths=mathsUI(()=>{
  previousMetres=-tourStats(snow).start
  worldNumber=1
  syncWorld()
  replay()
})
function switchMode(watch:boolean){
  const url=new URL(location.href)
  url.searchParams.delete('seed')
  url.searchParams.delete('loop')
  if(watch)url.searchParams.set('watch','1')
  else url.searchParams.delete('watch')
  history.replaceState(null,'',url)
  setPause(false)
  selectWorld()
}
find('watch').onclick=()=>switchMode(true)
find('playMaths').onclick=()=>switchMode(false)
let spill=false
spillHint.onclick=()=>{spill=false;ambient.disabled=compare.disabled=false;dirty=true}
function chooseSeed(next?:string){
  const url=new URL(location.href)
  if(routeMode.value==='tour')url.searchParams.set('watch','1')
  if(next||routeMode.value==='tour')url.searchParams.delete('loop')
  else url.searchParams.set('loop','1')
  if(next)url.searchParams.set('seed',next)
  else url.searchParams.delete('seed')
  history.replaceState(null,'',url)
  selectWorld()
}
routeMode.onchange=()=>chooseSeed(routeMode.value==='seeded'?seedBox.value||randomSeed():undefined)
find('shuffle').onclick=()=>chooseSeed(randomSeed())
function applySeed(){
  const next=seedBox.value.trim()||randomSeed()
  if(next!==seed)chooseSeed(next)
  else seedBox.value=next
}
route.onsubmit=e=>{e.preventDefault();applySeed();seedBox.blur()}
seedBox.onchange=applySeed
quality.onchange=()=>{
  adaptive.reset(quality.value==='auto'?2:Number(quality.value))
  dirty=true
}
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
  if(seed||tour)return
  lighting.disabled=true
  lighting.parentElement!.classList.add('loading')
  if(!cache.has(world))cache.set(world,loadTransport(world))
  try{
    const data=await cache.get(world)
    if(world===snow&&!seed&&!tour){transport=data;changeMode(Number(preference))}
  }catch(error){
    cache.delete(world)
    if(world===snow&&!seed&&!tour){
      lighting.value='0'
      compare.disabled=ambient.disabled=false
      dirty=true
      status.textContent='Lighting data unavailable. Showing original lighting.'
      status.hidden=false
      notice=window.setTimeout(()=>{status.hidden=true;notice=undefined},5000)
    }
    console.error(error)
  }finally{
    if(world===snow&&!seed&&!tour){
      lighting.disabled=!transport
      lighting.parentElement!.classList.remove('loading')
    }
  }
}
let snow=false, duration=fair.duration
function selectWorld(){
  const params=new URLSearchParams(location.search)
  seed=params.get('seed')?.trim().slice(0,32)||undefined
  tour=!seed&&!params.has('loop')
  maths.reset(tour&&!params.has('watch'))
  if(maths.enabled)setPause(false)
  snow=location.hash==='#lapland'
  route.hidden=!seed
  slider.hidden=!!seed
  if(seed)seedBox.value=seed
  routeMode.value=tour?'tour':seed?'seeded':'loop'
  worldNumber=1
  stage.hidden=!tour
  quality.title=seed||tour?'Lighting quality. Press P to see only light from bulbs.':'Lighting quality'
  lighting.parentElement!.hidden=!!seed||tour
  spill=false
  if(seed||tour)ambient.disabled=compare.disabled=false
  else changeMode(Number(preference))
  syncWorld()
  time=tour?stationTime:0;last=0;dirty=true
  void prepare(snow)
}
function syncWorld(){
  duration=tour?tourDuration(snow):snow?winter.duration:fair.duration
  stage.value='World '+worldNumber
  worlds.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.world==='lapland')===snow)))
  const name=worldName()
  subtitle.textContent=name
  document.title='Keep it going! · '+name
  const rides=seed||tour?'a tumbling Ferris wheel, Waveswinger, pendulum, Waltzer, helter-skelter, Miami Surf and Sizzler':'the Sizzler and Waveswinger'
  document.querySelector('canvas')!.setAttribute('aria-label',snow?
    seed||tour?'A sleigh flies with reindeer and spirals around a Christmas tree with fireworks':'A Christmas sleigh coaster trailing glitter in a snowy village':
    `A toy rollercoaster powers ${rides} at a night fairground`)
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
function replay(){time=tour?stationTime:0; dirty=true; setPause(false)}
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
slider.oninput=()=>{
  const margin=tour?stationTime:0
  time=margin+(duration-2*margin)*slider.valueAsNumber/1000
  dirty=true
}
function full(){
  if(document.fullscreenElement) void document.exitFullscreen()
  else if(document.fullscreenEnabled) void document.documentElement.requestFullscreen()
}
find('full').onclick=full
if(!document.fullscreenEnabled)find('full').style.display='none'
document.onfullscreenchange=()=>find('full').setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen')
window.onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.target===seedBox)return
  if(maths.enabled){
    if(!maths.waiting&&e.code==='KeyF')full()
    return
  }
  if(e.code==='Space'&&!(e.target instanceof HTMLSelectElement)&&e.target!==compare){e.preventDefault();setPause(!paused)}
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
    if(maths.enabled||e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.target===seedBox)return
    if(e.code==='KeyL'&&!ambient.disabled)compareAmbient()
    if(e.code==='KeyP'&&(seed||tour)){
      spill=!spill
      ambient.disabled=compare.disabled=spill
      dirty=true
    }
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
    if(!paused&&!seeking&&!maths.waiting){
      if(last){
        const dt=Math.min(.1,(now-last)/1000)
        time+=maths.enabled?maths.advance(dt):speed*dt
        if(tour&&time>=duration){
          if(maths.enabled)previousMetres+=tourStats(snow).length
          time-=duration
          worldNumber++
          snow=!snow
          history.replaceState(null,'',snow?'#lapland':'#fairground')
          syncWorld()
        }else if(!tour&&!seed)time%=duration
        if(quality.value==='auto'&&!spill&&(seed||tour||lighting.value!=='4'))adaptive.observe(now-last)
      }
      dirty=true
    }
    last=maths.waiting?0:now
    if(dirty){
      scene.boost.value=maths.boost
      const mode=seed||tour?(spill?4:2):Number(lighting.value)
      const pass=scene.render(time,snow,mode,transport,seed,adaptive.level,tour)
      if(pass){
        if(maths.enabled)maths.update(previousMetres+pass.metres)
        const name=pass.piece.flight?'Reindeer flight':pass.piece.tree?'Starlight spiral':pass.piece.element?elementNames[pass.piece.element]:worldName()
        if(subtitle.textContent!==name)subtitle.textContent=name
        const value=Math.floor(pass.metres)+' m'
        if(distance.value!==value)distance.value=value
      }
      if(!seed&&!maths.enabled){
        const margin=tour?stationTime:0
        const fraction=Math.min(1,Math.max(0,(time-margin)/(duration-2*margin)))
        if(!seeking)slider.value=String(1000*fraction)
        slider.style.setProperty('--at',fraction*100+'%')
      }
      const label='Auto · '+['Eco','Balanced','High'][adaptive.level]
      if(quality.options[0].text!==label)quality.options[0].text=label
      spillHint.hidden=!spill
      const selected=adaptive.level===0?'Grid + GI (Eco)':'Clustered + GI'
      if(lighting.options[0].text!==selected)lighting.options[0].text=selected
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
