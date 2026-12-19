import {Vector3} from 'three'
import {railBase} from './midway-layout.ts'
import {tau} from './motion.ts'

export const elementNames={
  heartline:'Heartline roll',stall:'Zero-G stall',topHat:'Top hat',
  nonInverting:'Non-inverting loop',batwing:'Batwing'
}
export type Element=keyof typeof elementNames
export const elements=Object.keys(elementNames) as Element[]

const pi=Math.PI
function ramp(u:number){
  const x=Math.min(1,Math.max(0,u))
  return x*x*x*(10+x*(-15+6*x))
}

// All five elements use a rail frame relative to the side-on vertical
// plane. Store the unwrapped roll beside each vertex so distance, rather
// than time or world X, controls the rotation of every individual seat.
export function buildElement(kind:Element,hand:number){
  const points:Vector3[]=[],rolls:number[]=[]
  function add(x:number,h:number,z=0,roll=0){
    points.push(new Vector3(x,railBase+h,6+hand*z))
    rolls.push(hand*roll)
  }
  function span(n:number,at:(u:number)=>void){
    for(let i=points.length?1:0;i<=n;i++)at(i/n)
  }
  const holds:{first:number,last:number,x:number}[]=[]
  switch(kind){
    case 'heartline':
      span(600,u=>{
        // The track wraps around a line at the passengers' chest height.
        const a=tau*ramp((u-.18)/.64),hill=Math.sin(pi*u)**2
        add(56*u-28,3.7*hill+.9*(1-Math.cos(a)),1.45*hill-.9*Math.sin(a),a)
      })
      break
    case 'stall':
      span(640,u=>{
        const v=Math.min(u,1-u)
        // Twist into a long, gently arched inverted span, then unwind.
        add(56*u-28,9.4*ramp(v/.39)+2*Math.sin(pi*u)**2,
          2.1*Math.sin(pi*u)**2,pi*ramp((v-.08)/.29))
      })
      break
    case 'topHat':{
      // Four tangent quarter circles joined by two vertical shafts.
      // The climb and the dive twist oppositely around a rounded summit.
      const r=5.6,h=17.8
      function side(x:number,y:number,sign:number){
        const q=ramp(y/h)
        // Ease the sideways movement to a stop for a true vertical
        // stretch halfway up each shaft, while the seats keep rotating.
        const shift=ramp(y/7.5)+ramp((y-h+7.5)/7.5)
        add(sign*x,y,-1.25*shift,sign*1.24*Math.sin(pi*q))
      }
      span(128,u=>add(-28+(28-2*r)*u,0))
      span(96,u=>side(2*r-r*Math.sin(pi*u/2),r*(1-Math.cos(pi*u/2)),-1))
      span(88,u=>side(r,r+(h-2*r)*u,-1))
      span(192,u=>side(r*Math.abs(Math.cos(pi*u)),h-r+r*Math.sin(pi*u),u<.5?-1:1))
      span(88,u=>side(r,h-r-(h-2*r)*u,1))
      span(96,u=>side(2*r-r*Math.cos(pi*u/2),r*(1-Math.sin(pi*u/2)),1))
      span(128,u=>add(2*r+(28-2*r)*u,0))
      break
    }
    case 'nonInverting':{
      // Two half rolls cancel the inversion. At the crown the train
      // travels backwards across the screen with the riders upright.
      span(224,u=>add(28*(u-1),1.4*Math.sin(pi*u)**2,-2.45*ramp(u)))
      const first=points.length-1
      span(480,u=>{
        const a=tau*u
        add(6.8*Math.sin(a)*(1+.2*Math.cos(a)),6.8*(1-Math.cos(a)),
          -2.45*Math.cos(pi*u),pi*ramp((Math.min(u,1-u)-.06)/.36))
      })
      holds.push({first,last:points.length-1,x:0})
      span(224,u=>add(28*u,1.4*Math.sin(pi*u)**2,2.45*ramp(1-u)))
      break
    }
    case 'batwing':{
      // A sidewinder into a reverse sidewinder. Separate the sloping
      // crossovers in depth, leaving the central lane for the valley.
      function wing(u:number,sign:number){
        const lane=ramp(u/.42)*ramp((1-u)/.32)
        add(sign*(28-36*u),12*ramp((u-.28)/.72),sign*3.25*lane,pi*ramp((u-.31)/.65))
      }
      const steps=36*11
      span(steps,u=>wing(u,-1))
      span(192,u=>add(8+6*Math.sin(pi*u),6*(1+Math.cos(pi*u)),0,pi))
      span(144,u=>add(8-16*u,1.1*Math.sin(pi*u)**2,0,pi))
      span(192,u=>add(-8-6*Math.sin(pi*u),6*(1-Math.cos(pi*u)),0,pi))
      span(steps,u=>wing(1-u,1))
      // Both ramps cross X=0 exactly 28/36 of the way from the socket.
      const crossing=steps*28/36
      holds.push({first:crossing,last:points.length-1-crossing,x:0})
      break
    }
  }
  return {points,rolls,holds}
}
