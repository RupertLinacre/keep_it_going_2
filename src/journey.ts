import {fairyRoute,fairyStops,type FairyStop} from './fairy-route.ts'
import {fireRoute,fireStops,type FireStop} from './bonfire-route.ts'
import {rideFor,railBase,wheelLoop,swingClimb} from './midway-layout.ts'
import {Vector3} from 'three'
import {tau} from './motion.ts'
import {buildElement,elements,type Element} from './elements.ts'
import {fir,spiral} from './tree-climb.ts'
import {leadOffset} from './train.ts'
import {tourView} from './tour-view.ts'
import {cave,globe,chairTurns,centre,districtAt,districts,openingCircuit,waltzerBend,wheelApproach,wheelReturn,treeApproach,treeDescent} from './tour.ts'

// Each section has identical sockets. Distance along the rail is independent
// of its horizontal extent (and keeps increasing through an inversion).
export const width=56
export const slot=(i:number)=>23+(i%3+3)%3
export function randomFor(seed:string,id:number,stream:string){
  let h=2166136261
  for(const c of JSON.stringify([seed,id,stream]))h=Math.imul(h^c.charCodeAt(0),16777619)
  return ()=>{
    h=(h+0x6d2b79f5)|0
    let x=Math.imul(h^h>>>15,1|h)
    x^=x+Math.imul(x^x>>>7,61|x)
    return ((x^x>>>14)>>>0)/4294967296
  }
}
type Kind='hills'|'climb'|'slalom'|'loop'|'helix'|'double'
const ease=(u:number)=>u*u*(3-2*u)
// A powered lead-in and a magnetic boost on the tall loop keep the
// train moving over the crown. At the sockets both routes have equal speed.
function speedSquared(height:number,boost=false){
  return 145-(boost?3.7:7.4)*(height-railBase)-7.4*railBase
}

// Resolve the normal load in the unbanked frame. Smooth it in metres so
// the train rolls in before a curve and unwinds over several coach lengths.
// Calculate once when building the section, never in the render loop.
function banking(length:number,kind:Kind,point:(s:number)=>Vector3,
  boost:boolean,reference:(s:number)=>{p:Vector3,right:Vector3,up:Vector3}){
  const count=Math.ceil(length/.4),step=length/count
  const angles=new Float32Array(count+1),raw=new Float32Array(count+1)
  const loop=kind==='loop'||kind==='double'
  const limit=(loop?34:kind==='helix'?60:44)*Math.PI/180
  for(let i=1;i<count;i++){
    const s=i*step,{p,right,up}=reference(s)
    const h=1.15
    // Centripetal acceleration from the second derivative by arc length,
    // plus the upward force needed to support the rider against gravity.
    const load=point(s+h).add(point(s-h)).addScaledVector(p,-2)
      .multiplyScalar(speedSquared(p.y,boost)/(h*h))
    load.y+=9.81
    // Near weightlessness the load alone would demand a sudden half roll.
    const angle=Math.atan2(load.dot(right),Math.max(loop?4:9.81,load.dot(up)))
    raw[i]=Math.max(-limit,Math.min(limit,angle))
  }
  const transition=kind==='helix'?7:kind==='slalom'?5.8:4.5
  const radius=Math.ceil(transition/step)
  for(let i=1;i<count;i++){
    let sum=0,total=0
    for(let j=-radius;j<=radius;j++){
      const w=(1-(j/radius)**2)**2
      sum+=w*(raw[i+j]??0)
      total+=w
    }
    angles[i]=sum/total*ease(Math.min(1,i*step/5,(count-i)*step/5))
  }
  return (s:number)=>{
    if(s<=0||s>=length)return 0
    const x=s/step,i=Math.min(count-1,Math.floor(x))
    return angles[i]+(x-i)*(angles[i+1]-angles[i])
  }
}

function sectionKind(id:number,rand:()=>number):Kind{
  if(id<=0)return 'hills'
  if(id===1)return 'climb'
  if(id===2)return 'loop'
  if(id===3)return 'helix'
  if(id%4===0)return 'slalom'
  if(id%2===0)return rand()<.5?'hills':'climb'
  if(id>=7&&(id%12===9||rand()<.36))return 'double'
  return rand()<.5?'loop':'helix'
}

// Insert a shared element after each pair of regular plots. Numbering the
// plots separately preserves the original ride order and the easy stretches.
function schedule(seed:string,id:number):{plot:number,element:Element|null}{
  if(id<0)return {plot:id,element:null}
  const preview=seed==='thrills'?elements.length:0
  if(id<preview)return {plot:0,element:elements[id]}
  const n=id-preview,index=Math.floor(n/3),plot=n-index
  if(n%3!==2)return {plot,element:null}
  const deck=[...elements]
  const rand=randomFor(seed,Math.floor(index/deck.length),'elements')
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(rand()*(i+1))
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  return {plot,element:deck[index%deck.length]}
}

export function section(seed:string,id:number,fairground=false,tour=false){
  const district=tour?districtAt(!fairground,id,seed):null
  // In Lapland all four districts are resident. The fourth uses a spare
  // joint outside the rolling scenery slots and the reindeer team.
  const joint=district==='landing'?10:slot(id)
  const origin=tour?centre(!fairground,id,seed):new Vector3(id*width,0,0)
  const fire=district==='bonfire'
  const fairy=district==='fairy'
  const circuit=fire||fairy||district==='midway'||district==='village'
  // The flight spans one pair of regular plots. For its preview swap
  // the first two pairs, leaving the shared element slots untouched.
  const preview=!fairground&&seed==='flight'&&id>=0&&id<5&&id!==2
  const {plot,element}=district?{plot:id,element:null}:schedule(seed,preview?id+(id<2?3:-3):id)
  const rand=randomFor(seed,plot,'rail')
  const ride=district?(district==='wheel'?rideFor(0):district==='swing'?rideFor(1):null):
    fairground&&!element?rideFor(plot):null
  const feature=ride?.name==='wheel'||ride?.name==='swing'?ride:null
  const christmas=district?district==='tree':!fairground&&!element&&plot%7===0
  const pair=plot%14
  const flight=district?(district==='takeoff'||district==='landing'?district:null):
    !fairground&&!element&&(pair===2||pair===3||pair===10||pair===11)
    ?(plot%2===0?'takeoff':'landing'):null
  const boost=fire||fairy||!!flight||christmas||feature?.name==='wheel'||element==='topHat'
  const ordinary=feature?.name==='wheel'?'loop':feature||christmas||circuit?'helix':sectionKind(plot,rand)
  const kind=element??(flight?'flight':circuit?'circuit':district==='tunnel'?'tunnel':ordinary)
  const radius=4.35+rand()*.73+Math.min(1.25,Math.max(0,plot-2)*.13)
  const hand=(element?randomFor(seed,id,'hand')():rand())<.5?1:-1
  const waves=rand()<.5?2:3
  const height=kind==='climb'?5+rand()*2.6:1.9+rand()*1.25
  const custom=element?buildElement(element,hand):null
  const points:Vector3[]=[]
  const stunts:{first:number,last:number,x:number}[]=[]
  function wind(x:number,n:number,fn:(u:number)=>Vector3){
    const first=points.length-1
    line(n,fn)
    stunts.push({first,last:points.length-1,x})
  }
  function line(n:number,fn:(u:number)=>Vector3){
    for(let i=points.length?1:0;i<=n;i++)points.push(fn(i/n))
  }
  const turns=district==='swing'?chairTurns:swingClimb.turns
  const base=railBase
  const altitude=16.6,drift=-4.6
  const span=tour&&flight?40:width
  function runway(u:number){
    const x=span*(u-.5)
    // Ease into the curve outside the covered station.
    const bend=Math.min(1,Math.max(0,(u-.15)/.7))
    return new Vector3(x,base,6+(tour?6*Math.sin(Math.PI*bend)**2:0))
  }
  // Reuse the original flight cues in the shorter foreground valley.
  const flightPhase=(x:number)=>x*width/span+(flight==='takeoff'?-28:28)
  const flightSteps=560
  function traceInsert(route:ReturnType<typeof openingCircuit>){
    const {before,after,sample,kind,center,right}=route
    line(Math.ceil(before.metres*9),before)
    const enter=points.length-1
    line(480,sample)
    const leave=points.length-1
    line(Math.ceil(after.metres*9),after)
    return {kind,center,right,enter,leave}
  }
  let insert:ReturnType<typeof traceInsert>|undefined
  const markers=fire?fireRoute(points):null
  const garden=fairy?fairyRoute(points):null
  if(garden){
    stunts.push({first:garden.moon,last:garden.ridge,x:-6})
  }else if(markers){
    stunts.push({first:markers.wheel,last:markers.ridge,x:-6})
  }else if(circuit){
    insert=traceInsert(openingCircuit(!fairground))
  }else if(district==='tunnel'){
    line(56,u=>new Vector3(width*(u-.5),base,6))
  }else if(flight){
    // The two halves meet level high above the village. Flatten both
    // ends of the arc so each runner rolls cleanly on and off the rail.
    line(flightSteps,u=>{
      const p=runway(u)
      const v=Math.max(0,1-Math.abs(flightPhase(p.x))/29)
      const h=v*v*v*(10+v*(-15+6*v))
      return p.setY(base+altitude*h).setZ(p.z+drift*h)
    })
  }else if(custom){
    points.push(...custom.points)
    stunts.push(...custom.holds)
  }else if(christmas){
    if(tour)insert=traceInsert(treeApproach())
    else line(220,u=>new Vector3(28*(u-1),base+1.36*Math.sin(Math.PI*u)**2,6))
    wind(0,480*fir.turns,spiral)
    if(tour)line(920,treeDescent())
    else line(300,u=>{
      const drop=ease(Math.max(0,(28*u-5)/23))
      return new Vector3(28*u,base+fir.rise*(1-drop),6-(fir.radius-fir.inner)*(1-ease(u)))
    })
  }else if(feature?.name==='wheel'){
    const {radius:r,lane}=wheelLoop
    const center=feature.depth
    // Both tracks run straight through the lower A-frame. Keep their
    // full separation through the pull-up and pull-out before merging.
    function approach(u:number,side:number){
      const bend=ease(Math.max(0,(28*u-11)/17))
      const z=center-side*lane
      return new Vector3(side*28*u,base+1.95*Math.sin(Math.PI*bend)**2,z+(6-z)*bend)
    }
    if(tour)insert=traceInsert(wheelApproach())
    else line(210,u=>approach(1-u,-1))
    wind(0,520,u=>{
      const a=tau*u
      return new Vector3(r*Math.sin(a),base+r*(1-Math.cos(a)),
        feature.depth+lane*Math.cos(a*.5)-1.45*Math.sin(a)**3)
    })
    if(tour)line(720,wheelReturn())
    else line(210,u=>approach(u,1))
  }else if(feature?.name==='swing'){
    const r=swingClimb.radius,rise=swingClimb.rise*turns/swingClimb.turns
    if(district==='swing')line(340,waltzerBend())
    else line(210,u=>new Vector3(28*(u-1),base+1.64*Math.sin(Math.PI*u)**2,6))
    wind(0,480*turns,u=>{
      const a=tau*turns*u
      // Constant pitch through the overlapping decks, easing to level
      // at each end. Each turn gains the same amount of height.
      const ramp=(t:number)=>t<.08?t*t/.16:t-.04
      const h=u<.5?ramp(u)/.92:1-ramp(1-u)/.92
      return new Vector3(r*Math.sin(a),base+rise*h,feature.depth+r*Math.cos(a))
    })
    line(240,u=>new Vector3(28*u,base+rise*(1-ease(u)),6+2.15*Math.sin(Math.PI*u)**2))
  }else if(kind==='slalom'){
    const depth=3.25+rand()*.64
    line(480,u=>{
      const envelope=Math.sin(Math.PI*u)**2
      return new Vector3(width*(u-.5),base+height*envelope*(1+.5*Math.cos(3*tau*u)),
        6+hand*depth*envelope*Math.sin(2*tau*u))
    })
  }else if(kind==='hills'||kind==='climb'){
    line(420,u=>new Vector3(width*(u-.5),base+height*Math.sin(Math.PI*u*waves)**2*
      (.73+.27*Math.sin(Math.PI*u)),6+hand*4.35*Math.sin(Math.PI*u)**2*Math.sin(tau*u)))
  }else if(kind==='helix'){
    const turns=plot>=9?2:1, rise=turns*4.6
    line(200,u=>new Vector3(28*(u-1),base+1.6*Math.sin(Math.PI*u)**2,6))
    wind(0,300*turns,u=>new Vector3(6*Math.sin(tau*turns*u),base+rise*(u-Math.sin(tau*u)/tau),6*Math.cos(tau*turns*u)))
    line(200,u=>new Vector3(28*u,base+rise*(1-ease(u)),6))
  }else{
    // Offset the bottom of each loop in depth so the two passes clear.
    const centers=kind==='double'?[-11,11]:[0]
    let x=-28,z=6
    for(const center of centers){
      const dz=hand*(center>0?-1.9:1.9), entry=6-dz
      line(170,u=>new Vector3(x+(center-x)*u,base+1.3*Math.sin(Math.PI*u)**2,z+(entry-z)*ease(u)))
      // Open out the fast pull-up, tighten the slower crown, and cant the
      // loop in depth. Paired loops lean in opposite directions.
      wind(center,360,u=>{
        const a=tau*u, rise=1-Math.cos(a)
        return new Vector3(center+radius*Math.sin(a)*(1+.22*Math.cos(a)),
          base+radius*rise,entry+2*dz*ease(u)+dz*.64*rise*(2-.5*rise))
      })
      x=center;z=6+dz
    }
    line(170,u=>new Vector3(x+(28-x)*u,base+1.3*Math.sin(Math.PI*u)**2,z+(6-z)*ease(u)))
  }
  function speed(p:Vector3){
    const v=Math.sqrt(speedSquared(p.y,boost))
    if(fire||fairy){
      const gate=Math.min(p.x+56,56-p.x)
      return v*(1-.36*ease(Math.min(1,Math.max(0,gate/9))))
    }
    if(district&&fairground&&district!=='tunnel'){
      // Cruise through the stalls. Match the other world at the galleries,
      // and gather speed on the clear straight through the wheel.
      const gate=district==='midway'?p.x+28:district==='swing'?28-p.x:Infinity
      const fast=district==='wheel'?Math.min(1,Math.max(0,(21-Math.abs(p.x))/10))*ease(Math.max(0,1-Math.abs(p.z)/16)):0
      return v*(1-.37*ease(Math.min(1,gate/10))*(1-fast))
    }
    if(district==='tree'){
      const x=p.x+origin.x,z=p.z+origin.z
      // Slow on the descent through the festival, then match the
      // reindeer runway at the joint. The globe is well north of it.
      if(x< -40&&z> -26){
        const valley=ease(Math.min(1,(-40-x)/13))*ease(Math.min(1,(z+26)/8))
        return v*(1-.59*valley)
      }
      // Coast through the ice and through the glass. Leave both sockets
      // and the tree spiral on their original speed profile.
      const ice=Math.hypot(x-cave.x,z-cave.z)
      const dome=Math.hypot(x-globe.x,z-globe.z-globe.railZ)
      return v*(1-.56*ease(Math.min(1,Math.max(0,(21-Math.min(ice,dome))/11))))
    }
    if(!flight)return v
    // Slow down for the rendezvous, resuming the standard speed at
    // both outer joints and across the centre of the flight.
    const edge=width-Math.abs(flightPhase(p.x))
    return v*(1-.49*ease(Math.min(1,edge/6))*ease(Math.max(0,Math.min(1,(26-edge)/10))))
  }
  const lengths=[0],times=[0]
  for(let i=1;i<points.length;i++){
    const ds=points[i].distanceTo(points[i-1])
    lengths.push(lengths[i-1]+ds)
    times.push(times[i-1]+ds/speed(points[i]))
  }
  function locate(a:number[],v:number){
    let lo=0,hi=a.length-1
    while(hi>lo+1){const m=lo+hi>>1;if(a[m]<=v)lo=m;else hi=m}
    return lo
  }
  const length=lengths.at(-1)!,duration=times.at(-1)!
  const inversion=insert?{kind:insert.kind,center:insert.center,right:insert.right,
    entry:lengths[insert.enter],exit:lengths[insert.leave]}:null
  const magic=garden?Object.fromEntries(fairyStops.map(name=>[name,lengths[garden[name]]])) as Record<FairyStop,number>:null
  const cues=markers?Object.fromEntries(fireStops.map(name=>[name,lengths[markers[name]]])) as Record<FireStop,number>:null
  function timeAt(s:number){
    const i=locate(lengths,s)
    return times[i]+(times[i+1]-times[i])*(s-lengths[i])/(lengths[i+1]-lengths[i])
  }
  function distance(t:number){
    const i=locate(times,t)
    return lengths[i]+(lengths[i+1]-lengths[i])*(t-times[i])/(times[i+1]-times[i])
  }
  const east=new Vector3(1,0,0)
  const startDir=district==='swing'||district==='wheel'?-1:1
  const endDir=district==='wheel'||district==='midway'?-1:1
  function point(s:number){
    if(s<=0)return points[0].clone().addScaledVector(east,startDir*s)
    if(s>=length)return points.at(-1)!.clone().addScaledVector(east,endDir*(s-length))
    const i=locate(lengths,s)
    return points[i].clone().lerp(points[i+1],(s-lengths[i])/(lengths[i+1]-lengths[i]))
  }
  function reference(s:number){
    const p=point(s)
    const t=s<=0?new Vector3(startDir,0,0):s>=length?new Vector3(endDir,0,0):point(s+.12).sub(point(s-.12)).normalize()
    // The usual yaw/pitch frame flips at a vertical tangent.
    if(inversion?.kind==='loop'&&s>=inversion.entry&&s<=inversion.exit){
      const right=inversion.right.clone().addScaledVector(t,-t.dot(inversion.right)).normalize()
      return {p,t,right,up:right.clone().cross(t)}
    }
    const westLoop=cues&&s>=cues.lakeLoop&&s<=cues.returnBend
    const inverted=district==='wheel'||fire||fairy?westLoop||s>=lengths[stunts[0].first]&&s<=lengths[stunts[0].last]:
      custom||kind==='loop'||kind==='double'
    const right=inverted?
      new Vector3(0,0,1).addScaledVector(t,-t.z).normalize().multiplyScalar(westLoop?-1:1):
      new Vector3(-t.z,0,t.x).normalize()
    const up=right.clone().cross(t)
    return {p,t,right,up}
  }
  const roll=custom?(s:number)=>{
    const i=locate(lengths,s),a=custom.rolls
    return a[i]+(a[i+1]-a[i])*(s-lengths[i])/(lengths[i+1]-lengths[i])
  }:banking(length,flight?'hills':ordinary,point,boost,reference)
  function frame(s:number){
    const {p,t,right,up}=reference(s)
    let bank=roll(s)
    if(inversion?.kind==='corkscrew'){
      const edge=Math.max(inversion.entry-s,s-inversion.exit)
      if(edge<=0){
        const radial=inversion.center.clone().sub(p)
        radial.x=0
        bank=Math.atan2(radial.dot(right),radial.dot(up))
      }else bank*=ease(Math.min(1,edge/4))
    }
    if(magic){
      const edge=Math.max(magic.roll-s,s-magic.lotus)
      if(edge<=0){
        const radial=new Vector3(0,7.2-p.y,5-p.z)
        bank=Math.atan2(radial.dot(right),radial.dot(up))
      }else bank*=ease(Math.min(1,edge/5))
    }
    if(cues&&s>cues.roll&&s<cues.shore){
      const u=(s-cues.roll)/(cues.shore-cues.roll)
      bank=tau*u-Math.sin(tau*u)
    }else if(cues&&s>=cues.corkscrew&&s<=cues.finale){
      // Point the seats towards the axis, even on the steep sides.
      const radial=new Vector3(0,7-p.y,34-p.z)
      bank=Math.atan2(radial.dot(right),radial.dot(up))
    }else if(cues){
      const edge=Math.max(cues.corkscrew-s,s-cues.finale)
      bank*=ease(Math.min(1,edge/5))
    }
    up.multiplyScalar(Math.cos(bank)).addScaledVector(right,Math.sin(bank))
    right.crossVectors(t,up)
    return {p,t,right,up,bank}
  }
  // The visible low line and the aerial route use the same parameter
  // at takeoff and landing. Carry the bank into the curve under the sleigh.
  function runwayFrame(u:number){
    const p=runway(u)
    const t=runway(u+.0001).sub(runway(u-.0001)).normalize()
    const index=u*flightSteps,i=Math.min(flightSteps-1,Math.floor(index))
    const s=lengths[i]+(index-i)*(lengths[i+1]-lengths[i])
    const right=new Vector3(-t.z,0,t.x).applyAxisAngle(t,tour?roll(s):0)
    const up=right.clone().cross(t)
    return {p,up,right}
  }
  // Project onto the forward route, then smooth over the entry/exit.
  // The train can reverse on screen without reversing the whole landscape.
  function follow(d:number){
    const offset=Math.min(circuit?11:6,d,length-d)
    let sum=0
    for(let i=-4;i<=4;i++){
      const s=d+offset*i/4
      const stunt=stunts.find(v=>s>=lengths[v.first]&&s<=lengths[v.last])
      sum+=stunt?.x??point(s).x
    }
    return sum/9
  }
  const orbit=feature?{...feature,turns,entry:lengths[stunts[0].first],exit:lengths[stunts[0].last]}:null
  function treeClimb(){
    const {first,last}=stunts[0],entry=lengths[first],exit=lengths[last]
    // Arc length per revolution falls as the tree narrows. Recover the
    // actual turn from the sample index, and the star cue from the clock.
    const cue=exit-leadOffset,j=locate(lengths,cue)
    const summit=times[j]+(times[j+1]-times[j])*(cue-lengths[j])/(lengths[j+1]-lengths[j])
    function turn(d:number){
      if(d<entry)return (d-entry)/(tau*fir.radius)
      if(d>=exit)return fir.turns+(d-exit)/(tau*fir.inner)
      const i=locate(lengths,d)
      return fir.turns*(i-first+(d-lengths[i])/(lengths[i+1]-lengths[i]))/(last-first)
    }
    return {entry,exit,summit,turn}
  }
  // Locate the two crossings by arc length, independent of the sampling
  // density or later changes to the approach and exit curves.
  function crossing(x:number,z:number){
    let best=Infinity,index=0
    for(let i=0;i<stunts[0].first;i++){
      const d=(points[i].x+origin.x-x)**2+(points[i].z+origin.z-z)**2
      if(d<best){best=d;index=i}
    }
    return lengths[index]
  }
  const crossings=district==='tree'?{
    cave:crossing(cave.x,cave.z),globe:crossing(globe.x,globe.z+globe.railZ)
  }:null
  const tree=christmas?treeClimb():null
  return {id,plot,district,joint,origin,span,runwayFrame,flightPhase,kind,element,length,duration,point,frame,distance,timeAt,cues,magic,inversion,follow,crossings,feature:orbit,tree,flight,speed,boost}
}
export type Section=ReturnType<typeof section>

// The train travels in metres. Convert back to the authored clock only for
// rendering, so lighting, camera and ride cues still follow the same rails.
export const tourSeed='tour'
export const stationTime=.87
function buildTourStats(snow:boolean,seed:string){
  const parts=districts(snow,seed).map((_,i)=>section(seed,i,!snow,true))
  const length=parts.reduce((n,p)=>n+p.length,0)
  const duration=parts.reduce((n,p)=>n+p.duration,0)
  const start=parts[0].distance(stationTime)
  function timeAt(d:number){
    let elapsed=0
    for(const part of parts){
      if(d<=part.length)return elapsed+part.timeAt(d)
      d-=part.length
      elapsed+=part.duration
    }
    return duration
  }

  // Sample every 25 cm once, including inversions and section joins. The
  // average grade under the whole train is the height difference between
  // its ends divided by its length along the rails.
  const steps=Math.ceil(length*4),scale=steps/length
  const heights=new Float32Array(steps+1)
  let part=0,offset=0
  for(let i=0;i<=steps;i++){
    const d=i/scale
    while(part+1<parts.length&&d>offset+parts[part].length)offset+=parts[part++].length
    heights[i]=parts[part].point(d-offset).y+parts[part].origin.y
  }
  function height(d:number){
    const k=Math.max(0,Math.min(steps,d*scale)),i=Math.min(steps-1,Math.floor(k))
    return heights[i]+(heights[i+1]-heights[i])*(k-i)
  }
  // Reindeer pull from the runway approach to the summit. Use the
  // section boundaries so the assist follows the flight if the route moves.
  const takeoff=parts.findIndex(p=>p.flight==='takeoff')
  const liftStart=takeoff<0?Infinity:parts.slice(0,takeoff).reduce((n,p)=>n+p.length,0)
  const liftEnd=liftStart+(parts[takeoff]?.length??0)
  function grade(d:number):number|'lift'{
    if(d>=liftStart&&d<liftEnd)return 'lift'
    return (height(d+leadOffset)-height(d-leadOffset))/(2*leadOffset)
  }
  return {duration,length,start,timeAt,grade}
}
const timetable=new Map<string,ReturnType<typeof buildTourStats>>()
export function tourStats(snow:boolean,seed=tourSeed){
  const key=districts(snow,seed)[0]
  if(!timetable.has(key))timetable.set(key,buildTourStats(snow,seed))
  return timetable.get(key)!
}
export function tourDuration(snow:boolean){return tourStats(snow).duration}

export class Journey {
  readonly seed:string
  private pieces=new Map<number,Section>()
  id=0
  start=0
  metres=0
  readonly fairground:boolean
  readonly tour:boolean
  constructor(seed:string,fairground=false,tour=false){this.seed=seed;this.fairground=fairground;this.tour=tour}
  get(id:number){
    if(!this.pieces.has(id))this.pieces.set(id,section(this.seed,id,this.fairground,this.tour))
    return this.pieces.get(id)!
  }
  at(seconds:number){
    if(seconds<this.start){this.id=0;this.start=this.metres=0;if(!this.tour)this.pieces.clear()}
    while(seconds>=this.start+this.get(this.id).duration){
      const old=this.get(this.id++)
      this.metres+=old.length
      this.start+=old.duration
      if(!this.tour)this.pieces.delete(this.id-2)
    }
    const piece=this.get(this.id)
    const d=piece.distance(seconds-this.start)
    // Resolve neighbouring sections before moving into camera coordinates.
    const locate=(s:number)=>{
      let part=piece
      while(s<0){part=this.get(part.id-1);s+=part.length}
      while(s>part.length){s-=part.length;part=this.get(part.id+1)}
      return {part,s}
    }
    const view=this.tour?tourView(piece,d,distance=>{
      const {part,s}=locate(distance)
      return part.point(s).add(part.origin).sub(piece.origin)
    }):null
    const x=view?.x??piece.follow(d),z=view?.z??0
    const sample=(distance:number)=>{
      const {part,s}=locate(distance)
      const f=part.frame(s)
      f.p.x+=part.origin.x-piece.origin.x-x
      f.p.z+=part.origin.z-piece.origin.z-z
      return f
    }
    const position=piece.point(d),speed=piece.speed(position)
    const lights=piece.tree?{turn:piece.tree.turn(d+leadOffset),age:seconds-this.start-piece.tree.summit}:null
    const crossing=piece.crossings
    const winter=crossing?{cave:d+leadOffset-crossing.cave,globe:d+leadOffset-crossing.globe}:null
    // Count from the runway joint so the lanterns keep climbing during
    // the rendezvous and rewind cleanly when the timeline is scrubbed.
    const festival=piece.district==='tree'?seconds-this.start-piece.duration:
      piece.district==='takeoff'?seconds-this.start:
      piece.district==='landing'?seconds-this.start+this.get(piece.id-1).duration:null
    const flightX=piece.flight?piece.flightPhase(position.x):null
    return {seconds,id:piece.id,piece,x,z,view,d,speed,lights,winter,festival,flightX,metres:this.metres+d,frame:sample,point:(s:number)=>sample(s).p}
  }
}
export type Passage=ReturnType<Journey['at']>
