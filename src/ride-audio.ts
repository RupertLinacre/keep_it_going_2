import {envelope,fade,hold} from './audio-envelope.ts'
import {passage,textures,type Texture} from './soundscape.ts'
import {chimePitch} from './arithmetic.ts'
import {rideCues,type RideCue,type Route} from './ride-cues.ts'

// One close layer for answering, a quieter layer for the miniature world.
// Volumes are relative to the level-matched masters in public/audio.
const levels={
  pearl:.42,button:.13,retry:.32,whistle:.21,brake:.21,record:.35,
  dispatch:.24,settle:.29,booster:.18,tokens:.19,glee:.34,
  grotto:.32,flurry:.24,gasps:.31,zipper:.24,
  clock:.39,skates:.14,crystal:.21,sleigh:.29,snowfall:.25,
  owl:.22,hooves:.3,ratchet:.29,scream:.43,whoop:.45,
  motor:.3,swoop:.3,prize:.25,sparks:.18,station:.28,
  launch:.32,whizz:.29,bloom:.52,willow:.5,thunder:.56,crackle:.5,finale:.56,
}
type Effect=keyof typeof levels
type Sample=Effect|Texture
type Voice={
  source:AudioBufferSourceNode,gain:GainNode,stereo?:StereoPannerNode,filter?:BiquadFilterNode,
  start:number,stop?:number
}
type Loop=Voice&{offset:number,updated:number}

// Track sample position on the audio clock. Ambience and the dance loop
// run at a fixed rate. For the moving train, integrate speed each mix tick.
function advance(loop:Loop,now:number){
  loop.offset=(loop.offset+(now-loop.updated)*loop.source.playbackRate.value)%loop.source.buffer!.duration
  loop.updated=now
}

function release(voice:Voice,seconds:number){
  const now=voice.source.context.currentTime
  const stop=voice.start>now?now:now+seconds
  if(voice.stop!==undefined&&voice.stop<=stop)return
  voice.stop=stop
  fade(voice.gain.gain,now,seconds)
  voice.source.stop(stop)
}

export class RideAudio{
  private context?:AudioContext
  private scenery?:GainNode
  private bus?:DynamicsCompressorNode
  private samples=new Map<Sample,AudioBuffer>()
  private loading=new Map<Sample,Promise<void>>()
  private prepared=new Set<Route>()
  private lastMix=-Infinity
  private loops=new Map<Texture,Loop>()
  private offsets=new Map<Texture,number>()
  private pauseTimer?:number
  private previous?:Route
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
    for(const name of textures(passage(route,route.start,0)))this.request(ctx,name)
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
        for(const name of ['pearl','retry','button','dispatch','brake','settle','record','booster'] as const)this.request(ctx,name)
      }
      if(this.context.state!=='running')void this.context.resume().catch(()=>{})
    }catch{/* Play without sound on browsers that restrict Web Audio. */}
  }

  setEnabled(value:boolean){
    this.enabled=value
    if(value)this.tap()
    else this.quiet('mute')
  }

  private voice(ctx:AudioContext,sample:AudioBuffer,rate:number,pan:number|undefined,foreground:boolean,cutoff?:number){
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=sample
    source.playbackRate.value=rate
    gain.gain.value=0
    const voice:Voice={source,gain,start:ctx.currentTime}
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
      const voice=this.voice(ctx,sample,rate,pan||undefined,foreground)
      const t=voice.start=Math.max(ctx.currentTime,when)
      const riders=name==='scream'||name==='whoop'||name==='glee'
      const soft=riders||name==='gasps'||name==='ratchet'
      // Keep the transient on a bell or a shell. Passing voices and
      // mechanisms have a longer approach and fall away more gradually.
      envelope(voice.gain.gain,t,sample.duration/rate,levels[name]*level,
        soft ? .14 : .002,soft ? .58 : .055)
      if(riders){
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

  answer(quick:number,recovered:boolean){
    this.unlock()
    const ctx=this.context
    if(!ctx||!this.enabled)return
    // Lower the ride sounds briefly so even a quiet answer is easy to hear.
    const bed=this.scenery!.gain,t=ctx.currentTime
    hold(bed,t)
    bed.setTargetAtTime(.5,t,.02)
    bed.setTargetAtTime(1,t+.14,.16)
    if(!quick){
      this.play('retry',1,0,0,1,true)
      this.play('retry',.8,0,.105,.58,true)
      return
    }
    if(recovered||quick===5)this.play('booster',recovered ? .86 : 1.05,0,.14)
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

  private mix(ctx:AudioContext,route:Route,position:number,speed:number,coast:number,next?:Route){
    const now=ctx.currentTime
    if(now-this.lastMix<.04)return
    this.lastMix=now
    if(this.pauseTimer!==undefined){
      // A quick resume reverses the fade on the very same sources.
      window.clearTimeout(this.pauseTimer)
      this.pauseTimer=undefined
      for(const voice of this.loops.values())hold(voice.gain.gain,now)
    }
    const scene=passage(route,position,speed,this.previous,next)
    for(const [name,loop] of this.loops){
      if(!scene[name]){
        release(loop,.26)
        this.loops.delete(name)
      }
    }
    // Anticipate the brakes using the game's slope-aware stopping time.
    // This eases back up if a correct answer rescues a slowing train.
    const momentum=.28+.72*Math.min(1,coast/1.65)
    for(const name of textures(scene)){
      const {level,rate=1,pan,cutoff}=scene[name]!
      let loop=this.loops.get(name)
      if(!loop){
        const sample=this.samples.get(name)
        if(!sample||level===0)continue
        const offset=this.offsets.get(name)??0
        this.offsets.delete(name)
        loop=Object.assign(this.voice(ctx,sample,rate,pan,false,cutoff),{offset,updated:now})
        loop.source.loop=true
        loop.source.start(now,offset)
        this.loops.set(name,loop)
      }
      advance(loop,now)
      const target=level*momentum
      const rising=target>loop.gain.gain.value
      const fast=name==='dive'||name==='canopy'||name==='fountain'
      const bed=name==='pulse'||name==='grove'||name==='crowd'
      // Close details follow the rails. Let outdoor sounds gather and
      // decay more slowly without dragging a fast drop into the next hill.
      const lag=fast?(rising ? .042 : .105):bed?(rising ? .26 : .17):.12
      loop.gain.gain.setTargetAtTime(target,now,lag)
      loop.source.playbackRate.setTargetAtTime(rate,now,.09)
      if(pan!==undefined)loop.stereo?.pan.setTargetAtTime(pan,now,.12)
      if(cutoff!==undefined)loop.filter?.frequency.setTargetAtTime(cutoff,now,.13)
    }
  }

  move(route:Route,position:number,speed:number,coast:number,upcoming?:Route){
    const ctx=this.context,time=route.timeAt(position),changed=this.route!==route
    if(changed){
      this.previous=this.route
      this.route=route
      this.events=rideCues(route)
      this.next=0
      this.lastMix=-Infinity
    }
    if(ctx&&this.enabled){
      this.prepare(ctx,route,this.events)
      if(upcoming)this.prepare(ctx,upcoming)
      if(changed){
        if(!this.previous)this.play('dispatch',1,0,.06)
        this.play(route.parts[0].district==='village'?'sleigh':'whistle',1,0,this.previous ? .28 : .44)
      }
    }
    // Advance while muted too, so enabling sound never replays the journey.
    while(this.next<this.events.length&&this.events[this.next].time<=time){
      this.cue(this.events[this.next++])
    }
    if(ctx&&this.enabled&&ctx.state==='running'&&!document.hidden)this.mix(ctx,route,position,speed,coast,upcoming)
  }

  lowMomentum(){
    this.play('button',.66,0,0,.8)
    this.play('button',.52,0,.23,.7)
  }

  finish(record:boolean){
    this.quiet('finish')
    this.play('brake')
    this.play('settle',1,0,.39)
    if(record)this.play('record',1,0,.86)
  }

  quiet(reason:'pause'|'settings'|'mute'|'reset'|'finish'){
    this.generation++
    this.lastMix=-Infinity
    window.clearTimeout(this.pauseTimer)
    this.pauseTimer=undefined
    const pause=reason==='pause'||reason==='settings'
    const duration=reason==='finish' ? .78 : reason==='pause' ? .18 : reason==='settings' ? .14 : .032
    for(const voice of this.live){
      if(pause&&voice.source.loop&&voice.stop===undefined){
        fade(voice.gain.gain,voice.source.context.currentTime,duration)
      }else release(voice,duration)
    }
    if(pause&&this.loops.size){
      // AudioParam handles the actual fade in the audio thread. This timer
      // only frees silent loops and can be cancelled on an immediate resume.
      this.pauseTimer=window.setTimeout(()=>{
        for(const [name,loop] of this.loops){
          advance(loop,loop.source.context.currentTime)
          this.offsets.set(name,loop.offset)
          release(loop,.005)
        }
        this.loops.clear()
        this.pauseTimer=undefined
      },duration*1000+10)
    }else{
      this.loops.clear()
      this.offsets.clear()
    }
  }

  reset(){
    this.quiet('reset')
    this.route=undefined
    this.previous=undefined
  }
}
