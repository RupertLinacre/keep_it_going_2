import {MathUtils} from 'three'

// The track builder and the scenery builder must agree about each plot.
// The three sections in the visible window never share a mechanism.
export const wheelZ=1.25,swingZ=-4.8
const midway=[
  {name:'wheel',zone:14,radius:8.4,depth:wheelZ,colour:0x6d5dff},
  {name:'swing',zone:9,radius:8,depth:swingZ,colour:0xff418a},
  {name:'pendulum',zone:10,radius:10,depth:-8,colour:0xff3978},
  {name:'waltzer',zone:11,radius:10,depth:-14,colour:0xff9841},
  {name:'helter',zone:12,radius:6.6,depth:-11,colour:0xff852e},
  {name:'surf',zone:13,radius:10.8,depth:-9,colour:0xff456d},
  {name:'sizzler',zone:3,radius:11.6,depth:-11,colour:0xff418a}
] as const
export const rideFor=(id:number)=>midway[(id%midway.length+midway.length)%midway.length]
export const railBase=1.45
export const wheelLoop={radius:10.25,lane:1.86}
export const wheelTrussDrop=(y:number)=>.48+.62*MathUtils.smoothstep(y,2,6)
export const wheelHeight=railBase+wheelLoop.radius
export const swingClimb={radius:6-swingZ,turns:2,rise:9.6}
export const pendulumHeight=10.05,pendulumLength=8.05
export function pendulumAngle(u:number,continuous:boolean){
  const ramp=Math.min(1,(continuous?u:Math.min(u,1-u))/.34)
  return 1.64*ramp*ramp*(3-2*ramp)*Math.cos(4*Math.PI*u)
}

export const helterSlide={launch:9.52,drop:8.96,turns:2.32,bend:.94}
const {launch,drop,turns,bend}=helterSlide
// Push off slowly, coast on the increasing radius, brake under the awning.
export function slideProgress(v:number){return v*v*(2-v)+.74*v*v*v*(1-v)}

// A radial section of the chute. At the foot the track runs out tangentially,
// flattening the slope and easing the outer bank back down to the landing.
export function chute(u:number,offset=0,lift=0):[number,number,number]{
  const s=Math.min(1,u/bend), run=Math.max(0,(u-bend)/(1-bend))
  const r=3.02+1.34*s+offset
  const y=launch-drop*s-.22*run*(2-run)+offset*.118*(1-run)+lift
  const a=2*Math.PI*turns*(s-1)
  return [r*Math.sin(a)+3.2*run,y,r*Math.cos(a)]
}
