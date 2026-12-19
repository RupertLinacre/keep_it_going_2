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
