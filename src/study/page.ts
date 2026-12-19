import './style.css'
import {looks,views,type View} from './looks.ts'
import type {preview} from './preview.ts'

const get=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const gallery=get('gallery'),modal=get<HTMLDialogElement>('detail')
const still=get<HTMLImageElement>('still'),original=get<HTMLImageElement>('original')
const split=get('split'),wipe=get<HTMLInputElement>('wipe')
const motion=get<HTMLButtonElement>('motion'),comparison=get('comparison')
const reference=get<HTMLCanvasElement>('reference')
const slider=get<HTMLInputElement>('time'),timeline=get('timeline')
const message=get('message'),canvas=document.querySelector('canvas')!
const params=new URLSearchParams(location.search)
let view:View=views.find(v=>v.id===params.get('view'))??views[0]
let time:number=view.time
let index=0,playing=false,previous=0,request=0,referenceTime=-1
let renderer:Awaited<ReturnType<typeof preview>>|undefined
const number=(i:number)=>'<span class="number">'+String(i+1).padStart(2,'0')+'</span>'
const image=(id:string)=>'./lighting/'+view.id+'-'+id+'.webp'
function link(){
  const url=new URL(location.href)
  if(view===views[0])url.searchParams.delete('view')
  else url.searchParams.set('view',view.id)
  if(modal.open)url.searchParams.set('look',looks[index].id)
  else url.searchParams.delete('look')
  history.replaceState(null,'',url)
}
const cards=looks.map((look,i)=>{
  const card=document.createElement('button')
  card.className='card'
  const swatches=[look.sky,look.moon,look.bulbs[0]].map(colour=>{
    const rgb=typeof colour==='number'?'#'+colour.toString(16).padStart(6,'0'):
      'rgb('+colour.map(v=>Math.round(255*Math.sqrt(v))).join(',')+')'
    return '<b style="background:'+rgb+'"></b>'
  })
  card.innerHTML='<span class="photo"><img alt=""><svg aria-hidden="true"><use href="#expand"/></svg></span>'+
    '<span class="caption">'+number(i)+look.title+'<span class="swatches">'+swatches.join('')+'</span></span>'
  card.onclick=()=>openLook(i)
  gallery.append(card)
  return card.querySelector('img')!
})
const buttons=views.map(v=>{
  const button=document.createElement('button')
  button.textContent=v.title
  button.onclick=()=>{view=v;showView();link()}
  get('views').append(button)
  return button
})
function showView(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(views[i]===view)))
  cards.forEach((img,i)=>img.src=image(looks[i].id))
}
function setCompare(active:boolean){
  comparison.setAttribute('aria-pressed',String(active))
  split.hidden=!active
  if(active){
    // A paused ride can be anywhere between the three reference stills.
    // Save that instant once, then reuse the same original for all looks.
    const live=canvas.classList.contains('live')
    reference.hidden=!live
    original.hidden=live
    if(live&&renderer&&referenceTime!==time){
      renderer.select()
      renderer.render(time)
      reference.width=canvas.width
      reference.height=canvas.height
      reference.getContext('2d')!.drawImage(canvas,0,0)
      referenceTime=time
      renderer.select(looks[index])
      draw()
    }else if(!live)original.src=image('original')
    wipe.value='50'
    slide()
  }
}
function slide(){
  split.style.setProperty('--split',wipe.value+'%')
  wipe.setAttribute('aria-valuetext',wipe.value+'% original')
}
wipe.oninput=slide
function setPlaying(value:boolean){
  playing=value
  previous=0
  cancelAnimationFrame(request)
  motion.querySelector('use')!.setAttribute('href',value?'#pause':'#play')
  motion.querySelector('span')!.textContent=value?'Pause':'Play'
  if(value)request=requestAnimationFrame(frame)
}
function reset(){
  setPlaying(false)
  time=view.time
  referenceTime=-1
  canvas.classList.remove('live')
  timeline.hidden=true
  message.hidden=true
}
function openLook(i:number){
  if(!modal.open)reset()
  index=(i+looks.length)%looks.length
  const look=looks[index]
  get('title').innerHTML=number(index)+look.title
  get('selected').textContent=look.title
  get('note').textContent=look.note
  still.src=image(look.id)
  still.alt=look.title+' at '+view.title
  if(!modal.open)modal.showModal()
  link()
}
function change(step:number){
  openLook(index+step)
  if(renderer&&!timeline.hidden){
    renderer.select(looks[index])
    draw()
    previous=0
  }
}
get('prev').onclick=()=>change(-1)
get('next').onclick=()=>change(1)
get('close').onclick=()=>modal.close()
modal.onclose=()=>{reset();setCompare(false);link()}
modal.onclick=event=>{
  if(event.target!==modal)return
  const r=modal.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)modal.close()
}
comparison.onclick=()=>{
  setPlaying(false)
  message.hidden=true
  setCompare(!!split.hidden)
}
function draw(){
  renderer!.render(time)
  slider.value=String(time)
  timeline.querySelector('output')!.textContent=time.toFixed(1)+'s'
}
function frame(now:number){
  if(previous)time+=Math.min(.1,(now-previous)/1000)
  previous=now
  if(time>Number(slider.max))time=Number(slider.min)
  draw()
  request=requestAnimationFrame(frame)
}
// Keep the grid still and inexpensive. All nine previews reuse one context,
// loaded only when someone plays a scene.
async function start(){
  if(!renderer){
    motion.disabled=true
    message.textContent='Lighting the village…'
    message.hidden=false
    try{
      const {preview}=await import('./preview.ts')
      renderer=await preview(canvas)
    }catch{
      message.textContent='Animation needs WebGL 2 with HDR. You can still compare the stills.'
      return
    }finally{motion.disabled=false}
    if(!modal.open||!split.hidden||message.hidden)return
  }
  renderer.select(looks[index])
  renderer.resize(view.zoom)
  message.hidden=true
  timeline.hidden=false
  draw()
  canvas.classList.add('live')
  setPlaying(true)
}
motion.onclick=()=>{
  setCompare(false)
  if(playing)setPlaying(false)
  else if(!timeline.hidden)setPlaying(true)
  else start()
}
slider.oninput=()=>{
  setCompare(false)
  setPlaying(false)
  time=slider.valueAsNumber
  draw()
}
new ResizeObserver(()=>{
  if(renderer&&!timeline.hidden){
    renderer.resize(view.zoom)
    draw()
  }
}).observe(canvas)
modal.onkeydown=e=>{
  if(e.target instanceof HTMLInputElement||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    change(e.key==='ArrowRight'?1:-1)
  }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false)})
showView()
const requested=looks.findIndex(l=>l.id===params.get('look'))
if(requested!==-1)openLook(requested)
