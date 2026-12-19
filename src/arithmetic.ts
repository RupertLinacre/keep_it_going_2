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
  momentum=0
  feedback:'correct'|'retry'|''=''
  constructor(tables:number[],level:number,random=Math.random){
    this.next=questions(tables,random)
    this.fact=this.next()
    this.drag=.075*(resistance[level]??1)
  }
  get shown(){return this.accepted??this.fact}
  get digits(){return this.accepted?String(this.accepted[0]*this.accepted[1]):this.answer}
  get boost(){return this.feedback==='correct'?(this.feedbackTime/.72)**2:0}
  get remaining(){return Math.log1p(this.momentum/.6)/this.drag}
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
      this.momentum=this.state==='ready'?.72:Math.min(1,this.momentum+.34)
      this.state='riding'
      this.streak++
      this.correct++
      this.bestStreak=Math.max(this.streak,this.bestStreak)
      this.score+=100+10*Math.min(this.streak-1,10)
      this.accepted=this.fact
      this.fact=this.next()
      this.feedback='correct'
    }else if(key==='Enter'){
      this.streak=0
      this.feedback='retry'
    }else return
    this.answer=''
    this.feedbackTime=.72
    return this.feedback
  }

  // Integrate rolling resistance plus speed-dependent drag exactly.
  // Return seconds on the railway's own clock, preserving the speed
  // profile through hills, inversions, the lanterns and flight cues.
  advance(dt:number){
    if(this.state==='over'||this.state==='paused'||dt<=0)return 0
    this.feedbackTime=Math.max(0,this.feedbackTime-dt)
    if(this.feedbackTime<=.37)this.accepted=undefined
    if(!this.feedbackTime)this.feedback=''
    if(this.state==='ready')return 0
    const remaining=this.remaining
    const t=Math.min(dt,remaining)
    const loss=-(this.momentum+.6)*Math.expm1(-this.drag*t)
    this.momentum=Math.max(0,this.momentum-loss)
    if(dt>=remaining){
      this.momentum=0
      this.state='over'
    }
    return 2*(loss/this.drag-.6*t)
  }
}
