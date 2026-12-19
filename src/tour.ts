import {CatmullRomCurve3,Vector3} from 'three'
import {railBase,rideFor} from './midway-layout.ts'
import {tau} from './motion.ts'

const midway=['midway','wheel','swing'] as const
const lapland=['village','tree','takeoff','landing'] as const
export type District=typeof midway[number]|typeof lapland[number]|'tunnel'
export function districts(snow:boolean){return snow?lapland:midway}
export function districtAt(snow:boolean,id:number):District{
  return districts(snow)[id]??'tunnel'
}

// Locations and the fractions of each district during which each
// mechanism runs. A second pass can wake a ride on the other side of town.
function stop(index:number,x:number,z:number,start=0,end=1){
  return {...rideFor(index),x,z,start,end}
}
export const park={
  midway:[stop(6,8,-9,0,.51),stop(4,-12,-8.5,.51,1)],
  wheel:[stop(5,-15,-13,0,.19),stop(0,0,rideFor(0).depth,.19,.81),stop(2,15,-13,.81,1)],
  swing:[stop(3,-15.85,-18.45,0,.35),stop(1,0,rideFor(1).depth,.35,1)]
}
export function stops(district:District){
  return district==='midway'||district==='wheel'||district==='swing'?park[district]:[]
}

// Open, hand-laid routes. The first pass is low across the front of
// the model, the return runs behind it and the flyover exits to the east.
export function openingCircuit(snow:boolean){
  const knots=snow?[
    [-28,railBase,6],[-24,railBase,6],[-19,2.8,6.5],[-14,1.37,6.8],
    [-9,2.68,6],[-4,2.1,7],[1,1.4,5.7],[6,2.4,2.8],[9,1.95,1]
  ]:[
    [-28,railBase,6],[-24,railBase,6],[-19,2.6,6],[-13,1.3,6.7],[-8,3.48,6.3],
    [-3,1.54,5.3],[3,2.64,5.2],[9,1.32,5],[15,3.35,4.8],[20,2.5,2],
    [23,1.49,-4],[23,4.3,-11],[20,5.73,-18],[14,3.8,-22],[7,1.81,-23],
    [1,3.7,-22],[-5,8.72,-18.8],[-9,11.5,-17.45]
  ]
  const direction=snow?1:-1
  for(let i=0;i<=48;i++){
    const a=tau*i/32
    knots.push([direction*(12+8.7*Math.sin(a)),snow?2.05+i*.188:11.96-i*.123,
      -8.5+direction*8.7*Math.cos(a)])
  }
  if(snow)knots.push([7.5,10.6,-17.8],[1,7.4,-21],[-5,4,-23],[-12,2.47,-22.5],
    [-19,4.04,-20],[-23,6.9,-14],[-23.5,4.18,-7],[-21,5.56,0],[-16,8.2,5.4],[-10,7.8,10])
  else knots.push([-8,5.9,1.5],[-4,6.88,6.4],[-.5,6.6,10.2])
  knots.push([5,4.58,12.5],[11,2.01,12],[17,3.69,9.2],[22,2.51,6.5],[25,railBase,6],[28,railBase,6])
  return spline(knots)
}

// A rising horseshoe round the Waltzer crosses above the back of
// the swing spiral and dives down to meet its first turn.
export function waltzerBend(){
  return spline([
    [-28,railBase,6],[-25,railBase,6],[-22.7,3,3],[-23.8,4,-2],[-26,3,-8],
    [-27.15,2.5,-15],[-26.6,4,-23],[-22,6,-28.5],[-15,7.5,-30],[-9,9,-28],
    [-5,11,-23],[-4.4,12.5,-17],[-7,13.8,-11.6],[-12,11.4,-8],[-16,10,-6.7],
    [-19.7,8,-3.5],[-19,6.5,1.8],[-14,4.5,5],[-8,2.6,6],[-3,railBase,6],[0,railBase,6]
  ])
}
function spline(knots:number[][]){
  const curve=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)))
  curve.arcLengthDivisions=4000
  return (u:number)=>curve.getPointAt(u)
}
