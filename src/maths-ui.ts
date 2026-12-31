import {RideAudio} from './ride-audio.ts'
import type {Route} from './ride-cues.ts'
import {allTables,type Grade,levels,MathsRide,tablesFor} from './arithmetic.ts'
import './maths.css'

const find=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const setupKey='keep-going-tour-settings'
function read(key:string){
  try{return JSON.parse(localStorage.getItem(key)??'null')}catch{return null}
}
function write(key:string,value:unknown){
  try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Private browsing. */}
}

export function mathsUI(resetTrack:()=>void,grade:Grade){
  const saved=read(setupKey)
  let tables=tablesFor(saved?.tables)
  let level=Number.isInteger(saved?.level)&&levels[saved.level]?Number(saved.level):2
  let sound=saved?.sound!==false
  const save=()=>write(setupKey,{tables,level,sound})
  const setup=find<HTMLDialogElement>('setup'),card=find<HTMLDialogElement>('break')
  const challenge=find('challenge'),sum=find('sum'),pad=find('keypad')
  const meter=find('charge'),rail=meter.parentElement!,power=find('power')
  const metres=find('metres'),prompt=find('prompt')
  let ride=new MathsRide(tables,level)
  let inputPending=false
  const audio=new RideAudio(sound)
  const soundButton=find('sound')
  soundButton.setAttribute('aria-pressed',String(sound))
  soundButton.onclick=()=>{
    sound=!sound
    audio.setEnabled(sound)
    soundButton.setAttribute('aria-pressed',String(sound))
    save()
  }

  function question(){
    const [a,b]=ride.shown
    find('factors').textContent=a+' × '+b+' ='
    find('answer').textContent=ride.digits||'?'
    challenge.dataset.feedback=ride.feedback
    const hint=pad.hidden?'Type the answer to start':'Tap the answer to start'
    const boost=ride.bonus?'⚡ Quick ×'+ride.quick+' · +'+ride.bonus+'% boost':'⚡ Boost!'
    prompt.textContent=ride.feedback==='correct'?boost:ride.feedback==='retry'?'Try again':
      ride.state==='ready'?hint:ride.answer.length===3?'Check your answer':''
    find('solved').textContent=String(ride.correct)
    find('streak').textContent=String(ride.streak)
  }
  function showPad(open:boolean){
    pad.hidden=!open
    sum.setAttribute('aria-expanded',String(open))
    sum.title=open?'Hide number pad':'Show number pad'
    question()
  }
  sum.onclick=()=>{if(!touch.matches)showPad(!!pad.hidden)}
  for(const key of ['1','2','3','4','5','6','7','8','9','Backspace','0','Enter']){
    const button=document.createElement('button')
    button.textContent=key==='Backspace'?'⌫':key==='Enter'?'✓':key
    button.setAttribute('aria-label',key==='Enter'?'Submit answer':key==='Backspace'?'Delete digit':key)
    // Accept each finger immediately, including overlapping taps. The
    // subsequent click must not repeat the digit. Keyboard and assistive
    // clicks (detail 0) and ordinary mouse clicks still use the button.
    let pressed=false
    button.onpointerdown=e=>{
      pressed=e.button===0&&(e.pointerType==='touch'||e.pointerType==='pen')
      if(pressed){
        e.preventDefault()
        answer(key)
      }
    }
    button.onpointerup=()=>{
      // Some browsers only grant audio activation when the finger lifts.
      audio.unlock()
    }
    button.onclick=e=>{
      if(!pressed||e.detail===0)answer(key)
      button.blur()
    }
    pad.append(button)
  }
  const touch=matchMedia('(pointer: coarse), (max-width: 800px), (max-height: 540px) and (max-width: 1000px)')
  function layout(){
    document.body.classList.toggle('touch',touch.matches)
    sum.toggleAttribute('disabled',touch.matches)
    showPad(touch.matches)
    if(touch.matches)sum.removeAttribute('title')
  }
  layout()
  touch.onchange=layout
  function answer(key:string){
    if(card.open||setup.open)return
    if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
    inputPending=true
    const first=ride.state==='ready'
    const before=ride.answer,speed=ride.speed
    const result=ride.input(key)
    if(result==='correct'&&first){
      document.body.dataset.ride='riding'
      update(0)
    }
    question()
    if(result)audio.answer(result==='correct'?ride.quick:0,power.classList.contains('low'),first?0:ride.speed-speed)
    else if(before!==ride.answer)audio.tap()
  }

  const difficulty=find<HTMLSelectElement>('difficulty')
  levels.forEach((name,i)=>difficulty.add(new Option(name,String(i))))
  const chips=allTables.map(n=>{
    const b=document.createElement('button')
    b.type='button'
    b.textContent=n+'×'
    b.onclick=()=>{
      b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
      validate()
    }
    find('tables').append(b)
    return b
  })
  function selected(){return allTables.filter(n=>chips[n-1].getAttribute('aria-pressed')==='true')}
  const saveTables=find<HTMLButtonElement>('saveTables')
  const changed=()=>selected().join()!==tables.join()||Number(difficulty.value)!==level
  function validate(){
    const empty=!selected().length
    saveTables.disabled=empty
    saveTables.textContent=ride.state==='riding'&&changed()?'Start new ride':'Done'
    const help=find('setupHelp')
    help.classList.toggle('error',empty)
    help.textContent=empty?'Choose at least one table.':'Harder rides lose momentum faster.'
  }
  difficulty.onchange=validate
  function preset(values:number[]){
    chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(values.includes(i+1))))
    validate()
  }
  const presets:Record<string,number[]>={default:allTables.slice(1),all:allTables,easy:[2,5,10],clear:[]}
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach(b=>{
    b.onclick=()=>preset(presets[b.dataset.preset!])
  })
  find('chooseTables').onclick=()=>{
    difficulty.value=String(level)
    preset(tables)
    audio.quiet('settings')
    setup.showModal()
  }
  find('dismiss').onclick=()=>setup.close()
  find('mathSetup').onsubmit=e=>{
    e.preventDefault()
    if(!selected().length)return
    if(!changed())return setup.close()
    tables=selected();level=Number(difficulty.value)
    save()
    reset()
  }

  function reset(){
    audio.reset()
    setup.close();card.close()
    travelled=0
    metres.textContent='0 m'
    document.body.dataset.ride='ready'
    challenge.classList.remove('low')
    power.classList.remove('low')
    find('powerLabel').textContent='Momentum'
    resetTrack()
    ride=new MathsRide(tables,level)
    question()
  }
  function report(distance:number){
    const over=ride.state==='over'
    const key='keep-going-tour-best-'+level+'-'+tables.join('-')
    const previous=Number(read(key))||0
    const best=Math.max(distance,previous)
    if(over)audio.finish(best>previous)
    if(over&&best>previous)write(key,best)
    find('breakTitle').textContent=over?'You rode '+distance.toLocaleString()+' m':'Ride paused'
    const [a,b]=ride.shown
    find('summary').textContent=over?'The train stopped. '+a+' × '+b+' = '+a*b+'.':
      levels[level]+' · '+distance.toLocaleString()+' m'
    find('summary').textContent+=' · Top speed '+Math.round(ride.peakSpeed*3.6)+' km/h'
    find('total').textContent=String(ride.correct)
    find('bestStreak').textContent=String(ride.bestStreak)
    find('score').textContent=ride.score.toLocaleString()
    find('record').textContent=over&&distance>previous?'New distance record!':
      'Best distance · '+previous.toLocaleString()+' m'
    find('continue').textContent=over?'Play again':'Resume'
    find('restart').hidden=over
    card.showModal()
    find('continue').focus()
  }
  let travelled=0
  function pause(){
    if(ride.state!=='riding'||setup.open)return
    audio.quiet(document.hidden?'hidden':'pause')
    ride.pause()
    report(travelled)
  }
  function resume(){
    card.close()
    audio.unlock()
    ride.resume()
  }
  find('hold').onclick=pause
  find('continue').onclick=()=>ride.state==='over'?reset():resume()
  find('restart').onclick=reset
  find('leave').onclick=reset
  card.oncancel=e=>{
    e.preventDefault()
    if(ride.state==='paused')resume()
    else reset()
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      if(ride.state==='riding'&&!setup.open)pause()
      else audio.quiet('hidden')
    }
  })
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.repeat||setup.open)return
    if((e.key==='Enter'||e.key===' ')&&e.target instanceof HTMLButtonElement)return
    if(e.key.toLowerCase()==='p'||e.key===' '){
      e.preventDefault()
      if(ride.state==='paused')resume()
      else pause()
    }else if(!card.open&&(/^\d$/.test(e.key)||['Escape','Backspace','Enter'].includes(e.key))){
      e.preventDefault()
      answer(e.key)
    }
  })
  function advance(dt:number){
    const feedback=ride.feedback,fact=ride.shown
    // A slow frame should not teleport the train or extend a quick run.
    const delta=ride.advance(Math.min(.1,dt),grade,dt)
    if(feedback!==ride.feedback||fact!==ride.shown)question()
    return delta
  }
  function move(distance:number,world:Route,position:number,upcoming?:Route){
    const coast=ride.coastingTime(grade,3)
    if(ride.state==='riding')audio.move(world,position,ride.speed,coast,upcoming)
    update(distance,coast)
  }
  function update(distance:number,coast=ride.coastingTime(grade,3)){
    if(ride.state!=='riding'&&ride.state!=='over')return
    travelled=Math.max(0,Math.floor(distance))
    const text=travelled.toLocaleString()+' m'
    if(metres.textContent!==text)metres.textContent=text
    const percent=String(Math.round(ride.momentum*100))
    if(rail.getAttribute('aria-valuenow')!==percent){
      rail.setAttribute('aria-valuenow',percent)
      meter.style.transform='scaleX('+ride.momentum+')'
    }
    const low=coast<3
    if(power.classList.contains('low')!==low){
      if(low&&ride.state==='riding')audio.lowMomentum()
      power.classList.toggle('low',low)
      challenge.classList.toggle('low',low)
    }
    const label=find('powerLabel')
    const speed=low?'Boost now!':Math.round(ride.speed*3.6)+' km/h'
    if(label.textContent!==speed)label.textContent=speed
    if(ride.state==='over'&&!card.open)report(travelled)
  }
  // Give the changed board a paint before starting more 3D work.
  function consumeInput(){
    const pending=inputPending
    inputPending=false
    return pending
  }
  return {advance,move,consumeInput,get boost(){return ride.boost},
    get waiting(){return setup.open||card.open}}
}
