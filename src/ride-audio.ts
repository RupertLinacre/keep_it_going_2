import {doppler,listener,localise,type Listener} from './listener.ts'
import {ascent} from './fire-score.ts'
import {envelope,fade,hold} from './audio-envelope.ts'
import {passage,textures,type Texture} from './soundscape.ts'
import {chimePitch} from './arithmetic.ts'
import {cueMix,rideCues,sourcePosition,type RideCue,type Route,type SoundPoint} from './ride-cues.ts'

// One close layer for answering, a quieter layer for the miniature world.
// Volumes are relative to the level-matched masters in public/audio.
const levels={
  pearl:.42,button:.13,retry:.32,whistle:.21,brake:.21,record:.35,
  dispatch:.24,settle:.29,booster:.18,tokens:.19,glee:.34,
  grotto:.32,flurry:.24,gasps:.31,zipper:.24,
  clock:.39,skates:.19,crystal:.21,sleigh:.29,snowfall:.25,
  tock:.34,tiny:.26,lantern:.26,finch:.23,arcade:.36,chains:.24,tins:.35,
  rowboat:.35,flare:.29,whirligig:.26,
  thaw:.22,touchdown:.28,windup:.25,mat:.23,balloons:.19,airbrake:.25,logfall:.36,cascade:.19,
  owl:.22,hooves:.3,ratchet:.29,scream:.43,whoop:.45,
  motor:.3,swoop:.3,prize:.25,sparks:.18,station:.28,
  launch:.32,whizz:.29,bloom:.52,willow:.5,thunder:.56,crackle:.5,finale:.56,
  rattle:.26,slipstream:.19,peony:.51,chatterjet:.47,
}
type Effect=keyof typeof levels
type Sample=Effect|Texture
type Voice={
  source:AudioBufferSourceNode,gain:GainNode,stereo?:StereoPannerNode,filter?:BiquadFilterNode,
  start:number,stop?:number,range?:GainNode
}
type Loop=Voice&{
  offset:number,updated:number,level:number,rate:number,pan?:number,cutoff?:number
}
type Emitter=ReturnType<typeof localise>&{
  spot:SoundPoint,route:Route,metres:number,baseRate:number,rate:number
}

// Keep decoded buffers at their useful bandwidth. Offline contexts never
// render, and browsers without them can use the normal playback context.
function decoder(ctx:AudioContext,rate:number):BaseAudioContext{
  if(ctx.sampleRate>rate&&window.OfflineAudioContext){
    try{return new OfflineAudioContext(1,1,rate)}catch{}
  }
  return ctx
}

// Only schedule audible changes. The audio thread keeps interpolating
// between updates, even on slower displays.
function changed(param:AudioParam,last:number,target:number,epsilon:number,now:number,lag:number){
  if(Math.abs(last-target)<=epsilon)return last
  param.setTargetAtTime(target,now,lag)
  return target
}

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
  private loopDecoder?:BaseAudioContext
  private lowDecoder?:BaseAudioContext
  private effectDecoder?:BaseAudioContext
  private queued=new Set<Sample>()
  private samples=new Map<Sample,AudioBuffer>()
  private loading=new Map<Sample,Promise<void>>()
  private prepared=new Set<Route>()
  private scores=new Map<Route,RideCue[]>()
  private ear?:Listener
  private metres=0
  private time=0
  private speed=0
  private visit=0
  private emitters=new Map<Voice,Emitter>()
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
  private enabled:boolean
  constructor(enabled:boolean){this.enabled=enabled}

  // Keep background fetch and decode bursts small when a new world
  // comes into view. Immediate feedback can jump ahead of the queue.
  private pump(ctx:AudioContext){
    if(document.hidden)return
    for(const name of this.queued){
      if(this.loading.size>=4)break
      this.request(ctx,name)
    }
  }

  private request(ctx:AudioContext,name:Sample){
    this.queued.delete(name)
    if(this.samples.has(name)||this.loading.has(name))return
    this.loading.set(name,this.load(ctx,name))
  }

  private async load(ctx:AudioContext,name:Sample){
    // PCM avoids encoder delay and padding at the loop seams.
    const format=name in levels?'mp3':'wav'
    try{
      const response=await fetch(`${import.meta.env.BASE_URL}audio/${name}.${format}`)
      if(!response.ok)return
      const bytes=await response.arrayBuffer()
      // Most mono loops are already band-limited at 12 or 16 kHz sample
      // rate. Keep the full bandwidth of the water, sparks and log fire.
      const wide=name==='embers'||name==='water'||name==='hearth'||name==='fountain'
      const reader=format==='mp3'?this.effectDecoder:wide?this.loopDecoder:this.lowDecoder
      this.samples.set(name,await (reader??ctx).decodeAudioData(bytes))
    }catch{/* A missing sample must never interrupt the ride. */}
    finally{
      this.loading.delete(name)
      if(this.enabled)this.pump(ctx)
    }
  }

  private score(route:Route){
    let events=this.scores.get(route)
    if(!events){
      events=rideCues(route)
      this.scores.set(route,events)
    }
    return events
  }

  // Warm the next district's sounds on the same approach as its graphics.
  private prepare(ctx:AudioContext,route:Route){
    if(this.prepared.has(route))return
    this.prepared.add(route)
    const cues=this.score(route)
    this.queued.add(route.parts[0].district==='village'?'sleigh':'whistle')
    // A short ride may reach the first landmark before a large loop
    // finishes loading. Put the first two accents near the front.
    for(const cue of cues.slice(0,2))this.queued.add(cue.sound)
    for(const name of ['booster','slipstream','brake','settle','record'] as const)this.queued.add(name)
    for(const name of textures(passage(route,route.start,0)))this.queued.add(name)
    for(const cue of cues){
      this.queued.add(cue.sound)
      if(cue.fastBurst)this.queued.add(cue.fastBurst)
    }
    this.pump(ctx)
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
        this.loopDecoder=decoder(ctx,24000)
        this.lowDecoder=decoder(ctx,16000)
        this.effectDecoder=decoder(ctx,32000)
        for(const name of ['pearl','retry','button','dispatch'] as const)this.queued.add(name)
      }
      this.pump(this.context)
      if(this.context.state!=='running')void this.context.resume().catch(()=>{})
    }catch{/* Play without sound on browsers that restrict Web Audio. */}
  }

  setEnabled(value:boolean){
    this.enabled=value
    if(value)this.tap()
    else this.quiet('mute')
  }

  private voice(ctx:AudioContext,sample:AudioBuffer,rate:number,pan:number|undefined,foreground:boolean,cutoff?:number,range?:number){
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
    if(range!==undefined){
      voice.range=ctx.createGain()
      voice.range.gain.value=range
      gain.connect(voice.range)
    }
    const signal=voice.range??gain
    if(pan!==undefined&&ctx.createStereoPanner){
      const stereo=voice.stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      signal.connect(stereo).connect(out)
    }else signal.connect(out)
    this.live.add(voice)
    source.onended=()=>{
      this.live.delete(voice)
      this.emitters.delete(voice)
      voice.range?.disconnect()
      source.disconnect()
      voice.filter?.disconnect()
      gain.disconnect()
      voice.stereo?.disconnect()
    }
    return voice
  }

  private play(name:Effect,rate=1,pan=0,delay=0,level=1,foreground=false,spot?:SoundPoint){
    const ctx=this.context
    if(!this.enabled||!ctx||document.hidden)return
    const generation=this.generation,when=ctx.currentTime+delay,route=this.route
    const start=()=>{
      const sample=this.samples.get(name)
      if(!sample||generation!==this.generation||document.hidden||ctx.currentTime>when+.32)return
      if(spot&&route!==this.route)return
      if(spot&&'rocket' in spot&&this.time>=spot.start+ascent)return
      const spatial=spot&&this.ear?localise(this.ear,sourcePosition(spot,this.metres,this.time)):undefined
      const voice=this.voice(ctx,sample,rate,spatial?.pan??(pan||undefined),foreground,spatial?.cutoff,spatial?.gain)
      if(spatial&&spot&&route)this.emitters.set(voice,{spot,route,...spatial,metres:this.metres,baseRate:rate,rate})
      const t=voice.start=Math.max(ctx.currentTime,when)
      const riders=name==='scream'||name==='whoop'||name==='glee'
      const soft=riders||name==='gasps'||name==='ratchet'
      // Keep the transient on a bell or a shell. Passing voices and
      // mechanisms have a longer approach and fall away more gradually.
      envelope(voice.gain.gain,t,sample.duration/rate,levels[name]*level,
        soft ? .14 : .002,soft ? .58 : .055)
      if(riders&&!spatial){
        // Riders approach, pass the listener at the loudest point, then
        // recede on the opposite side with a small Doppler pitch drop.
        const pace=Math.min(1,this.speed/24)
        const pass=t+sample.duration*(.62-.21*pace)/rate
        voice.stereo?.pan.setTargetAtTime(-pan,pass-.26,.41-.26*pace)
        voice.source.playbackRate.setValueAtTime(rate*(1+.06*pace),t)
        voice.source.playbackRate.setTargetAtTime(rate*(1-.08*pace),pass-.09,.14)
      }
      voice.source.start(t)
    }
    if(this.queued.has(name))this.request(ctx,name)
    const pending=this.loading.get(name)
    if(pending)void pending.then(start)
    else start()
  }

  tap(){
    this.unlock()
    this.play('button',1,0,0,1,true)
  }

  answer(quick:number,recovered:boolean,speedGain=0){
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
    // A capped boost gives no additional rush. Leave the answer notes
    // clear and let the existing momentum rescue take precedence.
    else if(speedGain>4.5&&this.live.size<14){
      const surge=Math.min(1,(speedGain-4.5)/6)
      this.play('slipstream',.87+.36*surge,0,.105,.35+.65*surge)
    }
    // The celesta sample rings at 1054 Hz. Preserve the original rising
    // quick-answer pitch and soften its upper partial as the chain grows.
    const pitch=chimePitch(quick),rate=pitch/1054,level=Math.min(1,Math.sqrt(880/pitch))
    this.play('pearl',rate,0,0,level,true)
    this.play('pearl',rate*1.5,0,.078,level*.53,true)
  }

  private cue(cue:RideCue){
    if(!this.enabled||!this.context||document.hidden)return
    const {sound,pan,spot}=cue
    const {sample,rate,gain}=cueMix(cue,this.speed,this.visit,this.route?.parts[0].district==='bonfire')
    // An optional variant should never turn a slow download into a
    // missing explosion. A ready original is always a valid fallback.
    const take=sample!==sound&&!this.samples.has(sample)&&this.samples.has(sound)?sound:sample
    this.play(take,rate,pan,0,gain,false,spot)
    // Reflections yield to new sounds in a dense display.
    if(this.live.size>=14)return
    if(sound==='crystal'){
      this.play(sound,rate*.99,-.6,.11,.35)
      this.play(sound,rate*.98,.48,.24,.18)
    }
    // A softer, lower reflection from across the lake. Schedule these
    // like all other voices so pausing also silences pending echoes.
    if(sound==='thunder'||sound==='crackle'||sound==='finale'){
      const image=this.ear&&spot?localise(this.ear,sourcePosition(spot,this.metres,this.time)):undefined
      const bounce=image?-.84*image.pan:pan>0?-.68:.68
      const delay=image ? .14+Math.min(.16,image.distance/170) : .23
      this.play(take,rate*.84,bounce,delay,.22)
      if(sound==='finale')this.play('thunder',.92,-.72,.53,.3)
    }
  }

  private positionSources(ear:Listener,now:number){
    for(const [voice,source] of this.emitters){
      // Never move a ringing tail to the coordinates of a different world.
      if(source.route!==this.route||voice.stop!==undefined)continue
      const {spot}=source
      const rising='rocket' in spot
      // A fast train can reach the burst well before the sample ends.
      // Clear the whistle for the explosion, even on a boosted run.
      if(rising&&this.time>=spot.start+ascent){
        release(voice,.045)
        continue
      }
      const {gain,pan,cutoff,distance}=localise(ear,sourcePosition(spot,this.metres,this.time))
      const travel=this.metres-source.metres
      const rate=source.baseRate*doppler(distance-source.distance,travel,this.speed)
      source.rate=changed(voice.source.playbackRate,source.rate,rate,.007,now,.085)
      source.metres=this.metres
      source.distance=distance
      if(voice.stereo)source.pan=changed(voice.stereo.pan,source.pan,pan,.02,now,rising ? .024 : .065)
      source.gain=changed(voice.range!.gain,source.gain,gain,.015,now,.07)
      source.cutoff=changed(voice.filter!.frequency,source.cutoff,cutoff,Math.max(120,cutoff*.05),now,.09)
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
      for(const loop of this.loops.values()){
        hold(loop.gain.gain,now)
        loop.level=loop.gain.gain.value
      }
    }
    this.ear=listener(route,position)
    this.positionSources(this.ear,now)
    const scene=passage(route,position,speed,this.previous,next,this.ear)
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
      const target=level*momentum
      // A quiet threshold in each direction avoids repeatedly starting
      // a motor or a fountain when skimming its audible radius.
      if(loop&&target<.004&&loop.gain.gain.value<.006){
        release(loop,.05)
        this.loops.delete(name)
        continue
      }
      if(!loop){
        const sample=this.samples.get(name)
        if(!sample||target<.009)continue
        // Each bend catches a different part of the friction recording.
        // Paused loops still take precedence over a fresh start.
        const friction=name==='powder'||name==='flange'
        const offset=this.offsets.get(name)??(friction?(position/13+this.visit*.37)%sample.duration:0)
        this.offsets.delete(name)
        loop=Object.assign(this.voice(ctx,sample,rate,pan,false,cutoff),{offset,updated:now,level:0,rate,pan,cutoff})
        loop.source.loop=true
        loop.source.start(now,offset)
        this.loops.set(name,loop)
      }
      advance(loop,now)
      const rising=target>loop.gain.gain.value
      const fast=name==='dive'||name==='canopy'||name==='fountain'||name==='powder'||name==='flange'
      const bed=name==='pulse'||name==='grove'||name==='crowd'
      // Close details follow the rails. Let outdoor sounds gather and
      // decay more slowly without dragging a fast drop into the next hill.
      const lag=fast?(rising ? .042 : .105):bed?(rising ? .26 : .17):.12
      loop.level=changed(loop.gain.gain,loop.level,target,Math.max(.002,target*.025),now,lag)
      loop.rate=changed(loop.source.playbackRate,loop.rate,rate,.012,now,.09)
      if(pan!==undefined&&loop.stereo)loop.pan=changed(loop.stereo.pan,loop.pan!,pan,.033,now,.11)
      if(cutoff!==undefined)loop.cutoff=changed(loop.filter!.frequency,loop.cutoff!,cutoff,Math.max(12,cutoff*.06),now,.13)
    }
  }

  move(route:Route,position:number,speed:number,coast:number,upcoming?:Route){
    const ctx=this.context,time=route.timeAt(position),changed=this.route!==route
    if(changed){
      this.visit++
      this.previous=this.route
      this.route=route
      this.events=this.score(route)
      this.next=0
      this.lastMix=-Infinity
    }
    if(ctx&&this.enabled){
      this.speed=speed
      this.time=time
      this.metres=position
      if(this.queued.size&&!this.loading.size)this.pump(ctx)
      this.prepare(ctx,route)
      if(upcoming)this.prepare(ctx,upcoming)
      if(changed){
        if(!this.previous)this.play('dispatch',1,0,.06)
        this.play(route.parts[0].district==='village'?'sleigh':'whistle',1,0,this.previous ? .28 : .44)
      }
    }
    if(ctx&&this.enabled&&ctx.state==='running'&&!document.hidden)this.mix(ctx,route,position,speed,coast,upcoming)
    // Advance while muted too, so enabling sound never replays the journey.
    while(this.next<this.events.length&&this.events[this.next].time<=time){
      this.cue(this.events[this.next++])
    }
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

  private saveOffsets(){
    for(const [name,loop] of this.loops){
      advance(loop,loop.source.context.currentTime)
      this.offsets.set(name,loop.offset)
    }
  }

  quiet(reason:'pause'|'settings'|'hidden'|'mute'|'reset'|'finish'){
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
        this.saveOffsets()
        for(const loop of this.loops.values())release(loop,.005)
        this.loops.clear()
        this.pauseTimer=undefined
      },duration*1000+10)
    }else{
      // A hidden tab may suspend timers. Save the playheads immediately,
      // keeping any positions already saved by Pause or Settings.
      if(reason==='hidden')this.saveOffsets()
      else this.offsets.clear()
      this.loops.clear()
    }
  }

  reset(){
    this.quiet('reset')
    this.route=undefined
    this.previous=undefined
    this.ear=undefined
  }
}
