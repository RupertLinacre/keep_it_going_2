import {allTables,levels,MathsRide,tablesFor} from './arithmetic.ts'
import './maths.css'

const find=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const setupKey='keep-going-tour-settings'
function read(key:string){
  try{return JSON.parse(localStorage.getItem(key)??'null')}catch{return null}
}
function write(key:string,value:unknown){
  try{localStorage.setItem(key,JSON.stringify(value))}catch{/* Private browsing. */}
}

export function mathsUI(launch:()=>void){
  const saved=read(setupKey)
  let tables=tablesFor(saved?.tables)
  let level=Number.isInteger(saved?.level)&&levels[saved.level]?Number(saved.level):2
  let sound=saved?.sound!==false
  const save=()=>write(setupKey,{tables,level,sound})
  const setup=find<HTMLDialogElement>('setup'),card=find<HTMLDialogElement>('break')
  const challenge=find('challenge'),sum=find('sum'),pad=find('keypad')
  const meter=find('charge'),rail=meter.parentElement!,power=find('power')
  const metres=find('metres'),prompt=find('prompt')
  let enabled=false,ride=new MathsRide(tables,level)
  let audio:AudioContext|undefined
  function chime(success:boolean){
    if(!sound||!window.AudioContext)return
    const ctx=audio??=new AudioContext()
    if(ctx.state==='suspended')void ctx.resume()
    const pitch=523.25*2**([0,2,4,7,9][(ride.streak-1)%5]/12)
    for(const [i,hz] of (success?[pitch,pitch*1.5]:[246,196]).entries()){
      const osc=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime+i*.078
      osc.frequency.value=hz
      amp.gain.setValueAtTime(0,t)
      amp.gain.linearRampToValueAtTime(.064,t+.012)
      amp.gain.exponentialRampToValueAtTime(.0001,t+.35)
      osc.connect(amp).connect(ctx.destination)
      osc.start(t);osc.stop(t+.38)
    }
  }
  const soundButton=find('sound')
  soundButton.setAttribute('aria-pressed',String(sound))
  soundButton.onclick=()=>{
    sound=!sound
    soundButton.setAttribute('aria-pressed',String(sound))
    save()
  }

  function question(){
    const [a,b]=ride.shown
    find('factors').textContent=a+' × '+b+' ='
    find('answer').textContent=ride.digits||'?'
    challenge.dataset.feedback=ride.feedback
    const hint=pad.hidden?'Type the answer to start':'Tap the answer to start'
    prompt.textContent=ride.feedback==='correct'?'⚡ Boost!':ride.feedback==='retry'?'Try again':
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
  sum.onclick=()=>showPad(!!pad.hidden)
  for(const key of ['1','2','3','4','5','6','7','8','9','Backspace','0','Enter']){
    const button=document.createElement('button')
    button.textContent=key==='Backspace'?'⌫':key==='Enter'?'✓':key
    button.setAttribute('aria-label',key==='Enter'?'Check answer':key)
    button.onclick=()=>{answer(key);button.blur()}
    pad.append(button)
  }
  const touch=matchMedia('(pointer: coarse), (max-width: 700px)')
  showPad(touch.matches)
  touch.onchange=()=>showPad(touch.matches)
  function answer(key:string){
    if(!enabled||card.open||setup.open)return
    if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
    const first=ride.state==='ready'
    const result=ride.input(key)
    if(result==='correct'&&first){
      document.body.dataset.ride='riding'
      launch()
    }
    question()
    if(result)chime(result==='correct')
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
  function validate(){
    const empty=!selected().length
    find<HTMLButtonElement>('saveTables').disabled=empty
    find('setupHelp').textContent=empty?'Choose at least one table.':'The harder the ride, the faster you lose momentum.'
  }
  function preset(values:number[]){
    chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(values.includes(i+1))))
    validate()
  }
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach(b=>{
    b.onclick=()=>preset(b.dataset.preset==='all'?allTables:b.dataset.preset==='easy'?[2,5,10]:[])
  })
  find('chooseTables').onclick=()=>{
    preset(tables)
    difficulty.value=String(level)
    setup.showModal()
  }
  find('dismiss').onclick=()=>setup.close()
  find('mathSetup').onsubmit=e=>{
    e.preventDefault()
    if(!selected().length)return
    tables=selected();level=Number(difficulty.value)
    save()
    reset(true)
  }

  function reset(active:boolean){
    setup.close();card.close()
    enabled=active
    travelled=0
    metres.textContent='0 m'
    document.body.dataset.ride=enabled?'ready':'watch'
    ride=new MathsRide(tables,level)
    question()
  }
  function report(distance:number){
    const over=ride.state==='over'
    const key='keep-going-tour-best-'+level+'-'+tables.join('-')
    const previous=Number(read(key))||0
    const best=Math.max(distance,previous)
    if(over&&best>previous)write(key,best)
    find('breakTitle').textContent=over?'You rode '+distance.toLocaleString()+' m':'Ride paused'
    const [a,b]=ride.shown
    find('summary').textContent=over?'The train stopped. '+a+' × '+b+' = '+a*b+'.':
      levels[level]+' · '+distance.toLocaleString()+' m'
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
    if(!enabled||ride.state!=='riding')return
    ride.pause()
    report(travelled)
  }
  function resume(){
    card.close()
    ride.resume()
  }
  function restart(){
    reset(true)
    launch()
  }
  find('hold').onclick=pause
  find('continue').onclick=()=>ride.state==='over'?restart():resume()
  find('restart').onclick=restart
  find('leave').onclick=()=>reset(true)
  card.oncancel=e=>{
    e.preventDefault()
    if(ride.state==='paused')resume()
    else reset(true)
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  window.addEventListener('keydown',e=>{
    if(!enabled||e.metaKey||e.altKey||e.ctrlKey||e.repeat||setup.open)return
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
    const delta=ride.advance(dt)
    if(feedback!==ride.feedback||fact!==ride.shown)question()
    return delta
  }
  function update(distance:number){
    if(ride.state!=='riding'&&ride.state!=='over')return
    travelled=Math.max(0,Math.floor(distance))
    const text=travelled.toLocaleString()+' m'
    if(metres.textContent!==text)metres.textContent=text
    const percent=String(Math.round(ride.momentum*100))
    if(rail.getAttribute('aria-valuenow')!==percent){
      rail.setAttribute('aria-valuenow',percent)
      meter.style.transform='scaleX('+ride.momentum+')'
    }
    const low=ride.remaining<3
    if(power.classList.contains('low')!==low){
      power.classList.toggle('low',low)
      find('powerLabel').textContent=low?'Boost now!':'Momentum'
    }
    if(ride.state==='over'&&!card.open)report(travelled)
  }
  return {reset,advance,update,get enabled(){return enabled},get boost(){return ride.boost},
    get waiting(){return setup.open||card.open}}
}
