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

// Each district has its own modelling origin on the same tabletop.
// Positive Z is towards the viewer. The gallery ends extend the sockets
// so the trailing cars and sleigh glitter can sample past either station.
const centres={
  midway:[-28,16],wheel:[0,-26],swing:[30,16],
  village:[0,8],tree:[0,-26],takeoff:[-20,26],landing:[20,26]
}
export function centre(snow:boolean,id:number){
  const district=districtAt(snow,id)
  const [x,z]=district!=='tunnel'?centres[district]:id<0?
    (snow?[-56,8]:[-84,16]):(snow?[68,26]:[86,16])
  return new Vector3(x,0,z)
}

// Locations and the fractions of each district during which each
// mechanism runs. A second pass can wake a ride on the other side of town.
function stop(index:number,x:number,z:number,start=0,end=1){
  return {...rideFor(index),x,z,start,end}
}
export const park={
  midway:[stop(6,8,-9,0,.51),stop(4,-12,-8.5,.51,1)],
  wheel:[stop(5,-15,-13,0,.35),stop(0,0,rideFor(0).depth,.35,.68),stop(2,15,-13,.68,1)],
  swing:[stop(3,-15.85,-18.45,0,.417),stop(1,0,rideFor(1).depth,.417,1)]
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

// The avenues are drawn in tabletop coordinates. At each end leave
// several metres along the socket tangent for the banking to unwind.
function avenue(district:keyof typeof centres,knots:number[][]){
  const [cx,cz]=centres[district]
  return spline(knots.map(([x,y,z])=>[x-cx,y,z-cz]))
}

export function wheelApproach(){
  return avenue('wheel',[
    [0,railBase,22],[3,railBase,22],[6,2.6,18],[5,4.8,12],[.3,7.3,6],
    [-1,8.1,-1],[-5,6.4,-7],[-15,4,-11],[-24,2.5,-13],[-29,3.6,-18],
    [-30,4.4,-25],[-26,3.3,-28],[-20,2.2,-26],[-13,railBase,-22.89],
    [-8,railBase,-22.89],[0,railBase,-22.89]
  ])
}
export function wheelReturn(){
  return avenue('wheel',[
    [0,railBase,-26.61],[9,railBase,-26.61],[15,2.4,-26.5],[23,4.7,-28],
    [28,6.3,-34],[30,4.4,-42],[35,2.4,-46],[41,3.2,-44],[44,6.4,-37],
    [42,9,-27],[39,6.6,-19],[36,2.8,-14],[33,railBase,-12],[30,railBase,-12]
  ])
}

export function waltzerBend(){
  return avenue('swing',[
    [30,railBase,-12],[27,railBase,-12],[20,2.3,-14],[13,3,-15],[6,2.3,-12],
    [2,1.6,-6],[2.7,2.9,1],[7,6.2,7],[15,10.9,9],[22,13.7,6],
    [25,14.2,0],[24,12.2,-7],[20,11,-12],[13,9.6,-13.6],[7,9.1,-11],
    [4,8.3,-5],[5,9.6,3],[10,10.4,11],[13,6,17],[19,3.2,21],
    [26,railBase,22],[30,railBase,22]
  ])
}

export function treeApproach(){
  return avenue('tree',[
    [28,railBase,14],[31,railBase,14],[36,3.3,10],[37,5.5,2],[34,6.8,-6],
    [29,4,-14],[28,2.7,-24],[25,5.7,-34],[18,9.1,-42],[8,7,-47],
    [-3,4.2,-49],[-13,2.6,-47],[-20,4.7,-40],[-22,7,-31],[-19,5,-24],
    [-12,2.7,-20],[-5,railBase,-20],[0,railBase,-20]
  ])
}

export function treeDescent(){
  return avenue('tree',[
    [0,17.05,-26.65],[5,17.05,-26.65],[13,15.6,-25],[18,13.8,-20],
    [18,13.3,-13],[14,14.9,-9],[6,14.7,-10],[-4,11.6,-14],[-15,9.7,-15],
    [-25,7,-12],[-34,3.2,-10],[-42,2,-6],[-47,4.4,2],[-48,7.9,12],
    [-49,5.5,22],[-48,2.6,29],[-44,railBase,32],[-40,railBase,32]
  ])
}
function spline(knots:number[][]){
  const curve=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)))
  curve.arcLengthDivisions=4000
  return (u:number)=>curve.getPointAt(u)
}
