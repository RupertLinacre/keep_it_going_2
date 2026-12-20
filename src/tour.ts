import {CatmullRomCurve3,Vector3} from 'three'
import {railBase,rideFor} from './midway-layout.ts'
import {tau} from './motion.ts'

export const bonfireSeed='bonfire'
const bonfire=['bonfire'] as const
const midway=['midway','wheel','swing'] as const
const lapland=['village','tree','takeoff','landing'] as const
export type District=typeof midway[number]|typeof lapland[number]|'tunnel'|'bonfire'
export function districts(snow:boolean,seed?:string){return !snow&&seed===bonfireSeed?bonfire:snow?lapland:midway}
export function districtAt(snow:boolean,id:number,seed?:string):District{
  return districts(snow,seed)[id]??'tunnel'
}

// Each district has its own modelling origin on the same tabletop.
// Positive Z is towards the viewer. The gallery ends extend the sockets
// so the trailing cars and sleigh glitter can sample past either station.
const centres={
  bonfire:[0,0],midway:[-28,16],wheel:[0,-44],swing:[30,29],
  village:[0,8],tree:[0,-26],takeoff:[-20,26],landing:[20,26]
}
export function centre(snow:boolean,id:number,seed?:string){
  const district=districtAt(snow,id,seed)
  if(district==='tunnel'&&!snow&&seed===bonfireSeed)return new Vector3(id<0?-84:84,0,id<0?16:26)
  const [x,z]=district!=='tunnel'?centres[district]:id<0?
    (snow?[-56,8]:[-84,16]):(snow?[68,26]:[86,29])
  return new Vector3(x,0,z)
}

// Model coordinates measured from the park square. All the ride pads
// face the pedestrian avenues, independent of the track tangents.
// Start/end drive the travelling spotlights. An offset in metres lets
// a ride come to life as the train approaches from the previous district.
function stop(area:keyof typeof centres,index:number,x:number,z:number,start:number,end:number,offset=0){
  const [cx,cz]=centres[area]
  return {...rideFor(index),x:x-cx,z:z-cz,start,end,offset}
}
export const park={
  midway:[stop('midway',6,-34,4,0,.36),stop('midway',4,-10,15,.36,1)],
  wheel:[stop('wheel',5,-26,-54,0,.32,21),stop('wheel',0,0,centres.wheel[1]+rideFor(0).depth,.32,.72),
    stop('wheel',2,39,-20,.72,1)],
  swing:[stop('swing',3,11,-10,0,.26,-16),stop('swing',1,30,centres.swing[1]+rideFor(1).depth,.26,1)]
}
export const chairTurns=1
export function stops(district:District){
  return district==='midway'||district==='wheel'||district==='swing'?park[district]:[]
}

// Open, hand-laid routes. The first pass is low across the front of
// the model, the return runs behind it and the flyover exits to the east.
export function openingCircuit(snow:boolean){
  if(!snow)return avenue('midway',[
    [-56,railBase,22],[-51,railBase,22],[-42,2.64,20],[-33,3.7,19],[-23,2.21,23],
    [-12,2.65,31.5],[-3,4.4,27],[1,5.2,19],[-1,4.1,10],[-9,2.6,5],[-17,2.1,2],
    [-21,3.1,-5],[-27,railBase,-11],[-32,railBase,-11]
  ])
  const knots=[
    [-28,railBase,6],[-24,railBase,6],[-19,2.8,6.5],[-14,1.37,6.8],
    [-9,2.68,6],[-4,2.1,7],[1,1.4,5.7],[6,2.4,2.8],[9,1.95,1]
  ]
  for(let i=0;i<=48;i++){
    const a=tau*i/32
    knots.push([12+8.7*Math.sin(a),2.05+i*.188,
      -8.5+8.7*Math.cos(a)])
  }
  knots.push([7.5,10.6,-17.8],[1,7.4,-21],[-5,4,-23],[-12,2.47,-22.5],
    [-19,4.04,-20],[-23,6.9,-14],[-23.5,4.18,-7],[-21,5.56,0],[-16,8.2,5.4],[-10,7.8,10])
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
    [-32,railBase,-11],[-36,railBase,-11],[-44,3.4,-16],[-45,5.8,-27],
    [-43,4.6,-38],[-36,3.1,-47],[-25,2.7,-46],[-14,railBase,-40.89],
    [-8,railBase,-40.89],[0,railBase,-40.89]
  ])
}
export function wheelReturn(){
  return avenue('wheel',[
    [0,railBase,-44.61],[9,railBase,-44.61],[18,2.7,-42],[24,5.6,-31],
    [25,4.1,-21],[23,2.6,-10],[21,3.9,-2],[16,railBase,2],[12,railBase,2]
  ])
}

export function waltzerBend(){
  return avenue('swing',[
    [12,railBase,2],[8,railBase,2],[3,3.9,5],[4,4.2,13],[9,4.5,23],
    [17,2.4,32],[26,railBase,35],[30,railBase,35]
  ])
}

// Tabletop coordinates. Both landmarks share the tree district, so the
// returning sleigh can still see the illuminated cave and globe.
export const cave={x:45,z:-23,radius:14,yaw:-Math.atan2(8,5)}
export const globe={x:-21,z:-56.5,radius:10,y:8.9,deck:2.05,railZ:2.5,railY:3.45,
  portalHeight:.72,portalRadius:1.76,trim:.132}
export function treeApproach(){
  const {x,railY:y,railZ}=globe,z=globe.z+railZ
  return avenue('tree',[
    [28,railBase,14],[31,railBase,14],[36,3.3,10],[39,6.1,3],
    [47,4.5,-3],[51,1.8,-9],[50,.92,-15],[cave.x,.84,cave.z],
    [40,.94,-31],[37,2.3,-38],[31,5.1,-47],[24,6.3,-56],
    [15,5.7,-62],[8,7.9,-62],[1,6.7,-57],[x+15,y,z],[x+9,y,z],[x,y,z],[x-9,y,z],[x-15,y,z],
    [-42,4.4,-50],[-44,5.8,-42],[-39,4.5,-34],[-30,6.6,-30],[-19,5,-24],
    [-12,2.7,-20],[-5,railBase,-20],[0,railBase,-20]
  ])
}

export function treeDescent(){
  return avenue('tree',[
    [0,17.05,-26.65],[5,17.05,-26.65],[13,15.6,-25],[18,13.8,-20],
    [18,13.3,-13],[14,14.9,-9],[6,14.7,-10],[-4,11.6,-14],[-15,9.7,-15],
    [-25,7,-12],[-34,3.2,-10],[-44,4.3,-12],[-53,5.6,-18],
    [-62,3.1,-15],[-65,1.65,-6],[-61,2.3,4],[-56,6.2,14],
    [-54,10.6,24],[-55,7.8,33],[-51,4.7,37],[-44,railBase,32],[-40,railBase,32]
  ])
}
function spline(knots:number[][]){
  const curve=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)))
  curve.arcLengthDivisions=4000
  return (u:number)=>curve.getPointAt(u)
}
