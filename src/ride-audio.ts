import {chimePitch} from './arithmetic.ts'
import {rideCues,type RideCue,type Route} from './ride-cues.ts'

// One close layer for answering, a quieter layer for the miniature world.
// Volumes are relative to the level-matched masters in public/audio.
const levels={
  pearl:.42,button:.13,retry:.32,whistle:.21,brake:.29,record:.35,
  clock:.39,skates:.14,crystal:.21,sleigh:.29,snowfall:.25,
  motor:.23,swoop:.25,prize:.2,sparks:.16,station:.25,
  launch:.15,bloom:.22,willow:.22,
}
const textures=['runner','rails','breeze','hearth'] as const
type Texture=typeof textures[number]
type Effect=keyof typeof levels
type Sample=Effect|Texture
type Voice={source:AudioBufferSourceNode,gain:GainNode}

function fade({source,gain}:Voice){
  const now=source.context.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(0,now,.006)
  source.stop(now+.035)
}

export class RideAudio{
  private context?:AudioContext
  private scenery?:GainNode
  private samples=new Map<Sample,AudioBuffer>()
  private loading=new Map<Sample,Promise<void>>()
  private loops=new Map<Texture,Voice>()
  private live=new Set<Voice>()
  private generation=0
  private route?:Route
  private events:RideCue[]=[]
  private next=0
  constructor(private enabled:boolean){}

  private async load(ctx:AudioContext,name:Sample,format:string){
    try{
      const response=await fetch(`${import.meta.env.BASE_URL}audio/${name}.${format}`)
      if(response.ok)this.samples.set(name,await ctx.decodeAudioData(await response.arrayBuffer()))
    }catch{/* A missing sample must never interrupt the ride. */}
    finally{this.loading.delete(name)}
  }

  // Call inside a user gesture. The touch keypad also retries on pointer-up.
  unlock(){
    if(!this.enabled||!window.AudioContext)return
    try{
      if(!this.context){
        const ctx=this.context=new AudioContext()
        this.scenery=ctx.createGain()
        this.scenery.connect(ctx.destination)
        for(const key of Object.keys(levels) as Effect[])this.loading.set(key,this.load(ctx,key,'mp3'))
        // PCM avoids encoder delay and padding at the loop seams.
        for(const key of textures)this.loading.set(key,this.load(ctx,key,'wav'))
      }
      if(this.context.state!=='running')void this.context.resume().catch(()=>{})
    }catch{/* Play without sound on browsers that restrict Web Audio. */}
  }

  setEnabled(value:boolean){
    this.enabled=value
    if(value)this.tap()
    else this.quiet()
  }

  private voice(ctx:AudioContext,sample:AudioBuffer,level:number,rate:number,pan:number,foreground:boolean){
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=sample
    source.playbackRate.value=rate
    gain.gain.value=level
    source.connect(gain)
    const out=foreground?ctx.destination:this.scenery!
    if(pan&&ctx.createStereoPanner){
      const stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      gain.connect(stereo).connect(out)
    }else gain.connect(out)
    const voice={source,gain}
    this.live.add(voice)
    source.onended=()=>{
      this.live.delete(voice)
      source.disconnect()
      gain.disconnect()
    }
    return voice
  }

  private play(name:Effect,rate=1,pan=0,delay=0,level=1,foreground=false){
    const ctx=this.context
    if(!this.enabled||!ctx||document.hidden)return
    const generation=this.generation,when=ctx.currentTime+delay
    const start=()=>{
      const sample=this.samples.get(name)
      if(!sample||generation!==this.generation||document.hidden||ctx.currentTime>when+.32)return
      const voice=this.voice(ctx,sample,levels[name]*level,rate,pan,foreground)
      voice.source.start(Math.max(ctx.currentTime,when))
    }
    const pending=this.loading.get(name)
    if(pending)void pending.then(start)
    else start()
  }

  tap(){
    this.unlock()
    this.play('button',1,0,0,1,true)
  }

  answer(quick:number){
    this.unlock()
    const ctx=this.context
    if(!ctx||!this.enabled)return
    // Lower the ride sounds briefly so even a quiet answer is easy to hear.
    const bed=this.scenery!.gain,t=ctx.currentTime
    bed.cancelScheduledValues(t)
    bed.setTargetAtTime(.46,t,.012)
    bed.setTargetAtTime(1,t+.16,.13)
    if(!quick){
      this.play('retry',1,0,0,1,true)
      this.play('retry',.8,0,.105,.58,true)
      return
    }
    // The celesta sample rings at 1054 Hz. Preserve the original rising
    // quick-answer pitch and soften its upper partial as the chain grows.
    const pitch=chimePitch(quick),rate=pitch/1054,level=Math.min(1,Math.sqrt(880/pitch))
    this.play('pearl',rate,0,0,level,true)
    this.play('pearl',rate*1.5,0,.078,level*.53,true)
  }

  private texture(ctx:AudioContext,name:Texture,level:number,rate:number){
    let loop=this.loops.get(name)
    if(!loop){
      const sample=this.samples.get(name)
      if(!sample||level===0)return
      loop=this.voice(ctx,sample,0,rate,0,false)
      loop.source.loop=true
      loop.source.start()
      this.loops.set(name,loop)
    }
    loop.gain.gain.setTargetAtTime(level,ctx.currentTime,.12)
    if(level===0){
      loop.source.stop(ctx.currentTime+.65)
      this.loops.delete(name)
      return
    }
    loop.source.playbackRate.setTargetAtTime(rate,ctx.currentTime,.09)
  }

  move(route:Route,position:number,speed:number){
    const time=route.timeAt(position)
    if(this.route!==route){
      this.route=route
      this.events=rideCues(route)
      this.next=0
      this.play(route.parts[0].district==='village'?'sleigh':'whistle',1,0,.2)
    }
    // Advance while muted too, so enabling sound never replays the journey.
    while(this.next<this.events.length&&this.events[this.next].time<=time){
      const cue=this.events[this.next++]
      this.play(cue.sound,cue.rate,cue.pan)
    }
    const ctx=this.context
    if(!ctx||!this.enabled||ctx.state!=='running'||document.hidden)return
    const first=route.parts[0],snow=first.district==='village',fire=first.cues
    const pace=Math.min(1,speed/26),volume=Math.sqrt(pace)
    const flying=position>=route.liftStart&&position<route.length-12
    this.texture(ctx,'rails',snow?0:volume*.18,.42+pace*1.05)
    this.texture(ctx,'runner',snow&&!flying?volume*.115:0,.58+pace*.75)
    this.texture(ctx,'breeze',(.083*pace*pace)+(flying ? .08 : 0),.56+.35*pace)
    this.texture(ctx,'hearth',fire&&position<fire.village ? .18 : 0,1)
  }

  lowMomentum(){
    // A single slowing pair of clicks as the gauge turns red.
    this.play('button',.66,0,0,.8)
    this.play('button',.52,0,.23,.7)
  }

  finish(record:boolean){
    this.quiet()
    this.play('brake')
    if(record)this.play('record',1,0,.53)
  }

  quiet(){
    this.generation++
    this.live.forEach(fade)
    this.live.clear()
    this.loops.clear()
  }

  reset(){
    this.quiet()
    this.route=undefined
  }
}
