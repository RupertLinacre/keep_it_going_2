// Same table selection, shuffle bag, resistance ratios and scoring as
// the original solo ride. Questions have their own random stream.
export const allTables=Array.from({length:12},(_,i)=>i+1)
export const levels=['Very easy','Easy','Medium','Hard','Very hard']
const resistance=[.3,.55,1,1.5,2.1]
type Fact=[number,number]
export function tablesFor(selection:unknown){
  const tables=allTables.filter(n=>Array.isArray(selection)&&selection.includes(n))
  return tables.length?tables:allTables.slice(1)
}
export function questions(tables:number[],random=Math.random){
  const chosen=tablesFor(tables)
  const multipliers=chosen.includes(1)?allTables:allTables.slice(1)
  let firstBag=true
  let bag:Fact[]=[]
  return ():Fact=>{
    if(!bag.length){
      bag=chosen.flatMap(table=>multipliers.map(n=>[n,table] as Fact))
      // Start a single table at its lowest multiplier, then practise in
      // random order. Keep the opening question out of the first shuffle.
      const opener=firstBag&&chosen.length===1?bag.shift():undefined
      firstBag=false
      for(let i=bag.length-1;i>0;i--){
        const j=Math.floor(random()*(i+1))
        ;[bag[i],bag[j]]=[bag[j],bag[i]]
      }
      if(opener)return opener
    }
    return bag.pop()!
  }
}

export type Grade=(ahead:number)=>number|'lift'
const flat:Grade=()=>0
const quickWindow=2.5
const step=1/120
const launchSpeed=14,cruiseSpeed=19,quickSpeed=23
const gravity=6.5,maxBonus=80

function acceleration(speed:number,slope:number|'lift',drag:number){
  // Reindeer carry the whole climb and preserve any extra speed.
  if(slope==='lift')return Math.min(6,Math.max(0,launchSpeed-speed)*2)
  // Ease the pull on a struggling climb below 11 m/s. Even on a vertical
  // loop there is time for another sum, but an unanswered train still stops.
  const pull=slope>0 ? .25+.75*Math.min(1,speed/11) : 1
  return -gravity*slope*pull-drag*(1+.0016*speed*speed)
}

const openingNotes=[0,2,4,7,9]
export function chimePitch(quick:number){
  // Keep the first five notes, then make the intervals progressively
  // smaller so even a very long run keeps rising within a gentle range.
  if(quick<=5)return 523.25*2**(openingNotes[Math.max(0,quick-1)]/12)
  const extra=quick-5
  return 880+2200*extra/(extra+16)
}

export class MathsRide {
  private next:()=>Fact
  private drag:number
  private feedbackTime=0
  private accepted?:Fact
  private fact:Fact
  state:'ready'|'riding'|'paused'|'over'='ready'
  answer=''
  correct=0
  score=0
  streak=0
  bestStreak=0
  speed=0
  peakSpeed=0
  quick=0
  private quickLeft=0
  private carry=0
  get bonus(){return Math.min(maxBonus,20*Math.max(0,this.quick-1))}
  get momentum(){return Math.min(1,this.speed/27)}
  feedback:'correct'|'retry'|''=''
  constructor(tables:number[],level:number,random=Math.random){
    this.next=questions(tables,random)
    this.fact=this.next()
    this.drag=resistance[level]??1
  }
  get shown(){return this.accepted??this.fact}
  get digits(){return this.accepted?String(this.accepted[0]*this.accepted[1]):this.answer}
  get boost(){return this.feedback==='correct'?(this.feedbackTime/.72)**2:0}
  pause(){if(this.state==='riding')this.state='paused'}
  resume(){if(this.state==='paused')this.state='riding'}

  input(key:string){
    if(this.state==='paused'||this.state==='over')return
    if(key==='Enter'&&!this.answer)return
    if(key==='Backspace')this.answer=this.answer.slice(0,-1)
    else if(key==='Escape')this.answer=''
    else if(/^\d$/.test(key)&&this.answer.length<3)this.answer+=key
    else if(key!=='Enter')return
    this.accepted=undefined
    this.feedback=''
    if(!this.answer)return
    if(Number(this.answer)===this.fact[0]*this.fact[1]){
      this.quick++
      this.quickLeft=quickWindow
      // Add kinetic energy. A quick run raises both the energy per answer
      // and the powered speed limit. A descent can carry us faster still.
      const energy=90*(1+this.bonus/100)
      const limit=cruiseSpeed+(quickSpeed-cruiseSpeed)*this.bonus/maxBonus
      const boosted=Math.min(limit,Math.sqrt(this.speed**2+2*energy))
      this.speed=this.state==='ready'?launchSpeed:Math.max(this.speed,boosted)
      this.peakSpeed=Math.max(this.peakSpeed,this.speed)
      this.state='riding'
      this.streak++
      this.correct++
      this.bestStreak=Math.max(this.streak,this.bestStreak)
      this.score+=100+10*Math.min(this.streak-1,10)
      this.accepted=this.fact
      this.fact=this.next()
      this.feedback='correct'
    }else if(key==='Enter'){
      this.quick=this.quickLeft=0
      this.streak=0
      this.feedback='retry'
    }else return
    this.answer=''
    this.feedbackTime=.72
    return this.feedback
  }

  // Integrate along the rail in metres and seconds. Use the same model for
  // the warning, so a nearby summit or drop can change the time to a stop.
  private coast(steps:number,h:number,grade:Grade){
    let speed=this.speed,peak=speed,distance=0,seconds=0
    for(let i=0;i<steps&&speed>0;i++){
      const slope=grade(distance+speed*h*.5)
      const a=acceleration(speed,slope,this.drag)
      const dt=a*h<=-speed?-speed/a:h
      const next=dt<h?0:Math.max(0,speed+a*h)
      distance+=(speed+next)*.5*dt
      seconds+=dt
      speed=next
      peak=Math.max(peak,speed)
    }
    return {distance,speed,peak,seconds}
  }
  coastingTime(grade=flat,limit=90){
    return this.coast(Math.ceil(limit*32),1/32,grade).seconds
  }
  advance(dt:number,grade=flat,elapsed=dt){
    if(this.state==='over'||this.state==='paused'||dt<=0)return 0
    this.feedbackTime=Math.max(0,this.feedbackTime-elapsed)
    if(this.feedbackTime<=.37)this.accepted=undefined
    if(!this.feedbackTime)this.feedback=''
    if(this.state==='ready')return 0
    this.quickLeft=Math.max(0,this.quickLeft-elapsed)
    if(this.quickLeft<1e-9)this.quick=0
    // Fixed substeps make coasting independent of display refresh rate.
    this.carry+=dt
    const steps=Math.floor((this.carry+1e-10)/step)
    this.carry-=steps*step
    const result=this.coast(steps,step,grade)
    this.speed=result.speed
    this.peakSpeed=Math.max(this.peakSpeed,result.peak)
    if(!this.speed)this.state='over'
    return result.distance
  }
}
