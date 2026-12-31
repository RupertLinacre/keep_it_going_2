import {soundscape,type Texture} from './soundscape.ts'
import {chimePitch} from './arithmetic.ts'
import {rideCues,type RideCue,type Route} from './ride-cues.ts'

// One close layer for answering, a quieter layer for the miniature world.
// Volumes are relative to the level-matched masters in public/audio.
const levels={
  pearl:.42,button:.13,retry:.32,whistle:.21,brake:.29,record:.35,
  clock:.39,skates:.14,crystal:.21,sleigh:.29,snowfall:.25,
  owl:.22,hooves:.3,ratchet:.29,scream:.43,whoop:.45,
  motor:.3,swoop:.3,prize:.25,sparks:.18,station:.28,
  launch:.32,whizz:.29,bloom:.52,willow:.5,thunder:.56,crackle:.5,finale:.56,
}
type Effect=keyof typeof levels
type Sample=Effect|Texture
type Voice={source:AudioBufferSourceNode,gain:GainNode,stereo?:StereoPannerNode,filter?:BiquadFilterNode}

function textures(mix:ReturnType<typeof soundscape>){return Object.keys(mix) as Texture[]}

function fade({source,gain}:Voice,decay=.006){
  const now=source.context.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(0,now,decay)
  source.stop(now+6*decay)
}

export class RideAudio{
  private context?:AudioContext
  private scenery?:GainNode
  private bus?:DynamicsCompressorNode
  private samples=new Map<Sample,AudioBuffer>()
  private loading=new Map<Sample,Promise<void>>()
  private prepared=new Set<Route>()
  private lastMix=-Infinity
  private loops=new Map<Texture,Voice>()
  private live=new Set<Voice>()
  private generation=0
  private route?:Route
  private events:RideCue[]=[]
  private next=0
  constructor(private enabled:boolean){}

  private request(ctx:AudioContext,name:Sample){
    if(this.samples.has(name)||this.loading.has(name))return
    this.loading.set(name,this.load(ctx,name))
  }

  private async load(ctx:AudioContext,name:Sample){
    // PCM avoids encoder delay and padding at the loop seams.
    const format=name in levels?'mp3':'wav'
    try{
      const response=await fetch(`${import.meta.env.BASE_URL}audio/${name}.${format}`)
      if(response.ok)this.samples.set(name,await ctx.decodeAudioData(await response.arrayBuffer()))
    }catch{/* A missing sample must never interrupt the ride. */}
    finally{this.loading.delete(name)}
  }

  // Warm the next district's sounds on the same approach as its graphics.
  private prepare(ctx:AudioContext,route:Route,events?:RideCue[]){
    if(this.prepared.has(route))return
    this.prepared.add(route)
    this.request(ctx,route.parts[0].district==='village'?'sleigh':'whistle')
    for(const name of textures(soundscape(route,route.start,0)))this.request(ctx,name)
    for(const cue of events??rideCues(route))this.request(ctx,cue.sound)
  }

  // Call inside a user gesture. The touch keypad also retries on pointer-up.
  unlock(){
    if(!this.enabled||!window.AudioContext)return
    try{
      if(!this.context){
        const ctx=this.context=new AudioContext()
        this.scenery=ctx.createGain()
        // Leave headroom for overlapping bursts. Answer notes bypass both
        // the compressor and the short dip in scenery volume.
        const compressor=ctx.createDynamicsCompressor()
        compressor.threshold.value=-15
        compressor.knee.value=7
        compressor.ratio.value=3
        compressor.attack.value=.004
        compressor.release.value=.16
        compressor.connect(this.scenery).connect(ctx.destination)
        this.bus=compressor
        for(const name of ['pearl','retry','button','brake','record'] as const)this.request(ctx,name)
      }
      if(this.context.state!=='running')void this.context.resume().catch(()=>{})
    }catch{/* Play without sound on browsers that restrict Web Audio. */}
  }

  setEnabled(value:boolean){
    this.enabled=value
    if(value)this.tap()
    else this.quiet()
  }

  private voice(ctx:AudioContext,sample:AudioBuffer,level:number,rate:number,pan:number|undefined,foreground:boolean,cutoff?:number){
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=sample
    source.playbackRate.value=rate
    gain.gain.value=level
    const voice:Voice={source,gain}
    if(cutoff!==undefined){
      const filter=voice.filter=ctx.createBiquadFilter()
      filter.type='lowpass'
      filter.Q.value=-3
      filter.frequency.value=cutoff
      source.connect(filter).connect(gain)
    }else source.connect(gain)
    const out=foreground?ctx.destination:this.bus!
    if(pan!==undefined&&ctx.createStereoPanner){
      const stereo=voice.stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      gain.connect(stereo).connect(out)
    }else gain.connect(out)
    this.live.add(voice)
    source.onended=()=>{
      this.live.delete(voice)
      source.disconnect()
      voice.filter?.disconnect()
      gain.disconnect()
      voice.stereo?.disconnect()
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
      const voice=this.voice(ctx,sample,levels[name]*level,rate,pan||undefined,foreground)
      const t=Math.max(ctx.currentTime,when)
      if(name==='scream'||name==='whoop'){
        // Riders approach, pass the listener at the loudest point, then
        // recede on the opposite side with a small Doppler pitch drop.
        const pass=t+sample.duration*.52/rate
        voice.stereo?.pan.setTargetAtTime(-pan,pass-.26,.29)
        voice.source.playbackRate.setValueAtTime(rate*1.055,t)
        voice.source.playbackRate.setTargetAtTime(rate*.91,pass-.09,.14)
      }
      voice.source.start(t)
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

  private cue({sound,rate,pan}:RideCue){
    this.play(sound,rate,pan,0,sound==='bloom'&&this.route?.parts[0].district==='village' ? .53 : 1)
    if(sound==='crystal'){
      this.play(sound,rate*.99,-.6,.11,.35)
      this.play(sound,rate*.98,.48,.24,.18)
    }
    // A softer, lower reflection from across the lake. Schedule these
    // like all other voices so pausing also silences pending echoes.
    if(sound==='thunder'||sound==='crackle'||sound==='finale'){
      this.play(sound,rate*.84,pan>0?-.68:.68,.23,.22)
      if(sound==='finale')this.play('thunder',.92,-.72,.53,.3)
    }
  }

  private mix(ctx:AudioContext,route:Route,position:number,speed:number){
    const now=ctx.currentTime
    if(now-this.lastMix<.04)return
    this.lastMix=now
    const scene=soundscape(route,position,speed)
    for(const [name,voice] of this.loops){
      if(!scene[name]){
        fade(voice,.11)
        this.loops.delete(name)
      }
    }
    for(const name of textures(scene)){
      const {level,rate=1,pan,cutoff}=scene[name]!
      let loop=this.loops.get(name)
      if(!loop){
        const sample=this.samples.get(name)
        if(!sample||level===0)continue
        loop=this.voice(ctx,sample,0,rate,pan,false,cutoff)
        loop.source.loop=true
        loop.source.start()
        this.loops.set(name,loop)
      }
      loop.gain.gain.setTargetAtTime(level,now,.12)
      loop.source.playbackRate.setTargetAtTime(rate,now,.09)
      if(pan!==undefined)loop.stereo?.pan.setTargetAtTime(pan,now,.12)
      if(cutoff!==undefined)loop.filter?.frequency.setTargetAtTime(cutoff,now,.1)
    }
  }

  move(route:Route,position:number,speed:number,upcoming?:Route){
    const ctx=this.context,time=route.timeAt(position),changed=this.route!==route
    if(changed){
      this.route=route
      this.events=rideCues(route)
      this.next=0
      this.lastMix=-Infinity
    }
    if(ctx&&this.enabled){
      this.prepare(ctx,route,this.events)
      if(upcoming)this.prepare(ctx,upcoming)
      if(changed)this.play(route.parts[0].district==='village'?'sleigh':'whistle',1,0,.2)
    }
    // Advance while muted too, so enabling sound never replays the journey.
    while(this.next<this.events.length&&this.events[this.next].time<=time){
      this.cue(this.events[this.next++])
    }
    if(ctx&&this.enabled&&ctx.state==='running'&&!document.hidden)this.mix(ctx,route,position,speed)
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
    this.live.forEach(voice=>fade(voice))
    this.live.clear()
    this.loops.clear()
    this.lastMix=-Infinity
  }

  reset(){
    this.quiet()
    this.route=undefined
  }
}
