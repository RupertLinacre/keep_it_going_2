import {CatmullRomCurve3,Vector3} from 'three'
import {railBase,rideFor} from './midway-layout.ts'
import {spiralPitch} from './tree-climb.ts'
import {tau} from './motion.ts'

export const midnight=106
export const clockSite={x:12,z:-9}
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
  wheel:[stop('wheel',5,-26,-54,0,.435,56),stop('wheel',0,0,centres.wheel[1]+rideFor(0).depth,.435,.765),
    stop('wheel',2,39,-20,.765,1)],
  swing:[stop('swing',3,11,-10,0,.26,-16),stop('swing',1,30,centres.swing[1]+rideFor(1).depth,.26,1)]
}
export const chairTurns=1
export function stops(district:District){
  return district==='midway'||district==='wheel'||district==='swing'?park[district]:[]
}

// Each insert has level, straight sockets. Keep it independent of the
// adjacent splines so their control points cannot flatten an inversion.
function insert(area:keyof typeof centres,kind:'loop'|'corkscrew',radius:number,
  before:number[][],after:number[][]){
  const [cx,cz]=centres[area]
  const [x,y,z]=before.at(-1)!,[end,,exitZ]=after[0]
  // Preserve the incoming right axis past both vertical tangents.
  const [px,,pz]=before[before.length-2]
  const right=new Vector3(pz-z,0,x-px).normalize()
  const center=new Vector3((x+end)/2-cx,y+radius,(z+exitZ)/2-cz)
  function sample(u:number){
    if(kind==='loop'){
      // Tighter crown, gentler pull-out. Stagger the two feet in depth.
      const a=tau*u
      const forward=radius*Math.sin(a)*(1+.14*Math.cos(a))
      return new Vector3(center.x+right.z*forward+(x-end)*.5*Math.cos(a*.5),
        center.y-radius*Math.cos(a),center.z-right.x*forward+(z-exitZ)*.5*Math.cos(a*.5))
    }
    // One pitched turn. Ease angular speed to zero at both ends.
    const a=tau*u-Math.sin(tau*u)
    return new Vector3(x-cx+(end-x)*u,center.y-radius*Math.cos(a),
      center.z+(area==='village'?1:-1)*radius*Math.sin(a))
  }
  return {kind,right,center,sample,before:avenue(area,before),after:avenue(area,after)}
}

export function openingCircuit(snow:boolean){
  if(!snow)return insert('midway','corkscrew',3.9,[
    [-56,railBase,22],[-51,railBase,22],[-47,2.75,22],[-44,2.75,22]
  ],[
    [-20,2.75,22],[-16,2.75,22],[-10,3.7,30],[-3,7.4,27],[1,9.2,19],[-1,6.5,10],
    [-9,2.6,5],[-17,2.1,2],[-21,3.1,-5],[-27,railBase,-11],[-32,railBase,-11]
  ])
  const knots=[
    [-28,railBase,14],[-24,railBase,14],[-19,2.8,14.5],[-14,1.37,14.8],
    [-9,2.68,14],[-4,2.1,15],[1,1.4,13.7],[6,2.4,10.8],[9,1.95,9]
  ]
  for(let i=0;i<=48;i++){
    const a=tau*i/32
    knots.push([12+8.7*Math.sin(a),2.05+i*.188,-.5+8.7*Math.cos(a)])
  }
  knots.push([7.5,10.6,-9.8],[1,7.4,-13],[-5,4,-15],[-12,2.47,-14.5],
    [-19,5.2,-12],[-23,9.2,-6],[-23.5,7.3,1],[-21,8.3,8],[-19,8.9,15],[-16,7,20],[-12,7,20])
  return insert('village','corkscrew',3.6,knots,[
    [12,7,20],[15,7,20],[19,4.2,17.5],[22,2.51,14.5],[25,railBase,14],[28,railBase,14]
  ])
}

// The avenues are drawn in tabletop coordinates. At each end leave
// several metres along the socket tangent for the banking to unwind.
function avenue(district:keyof typeof centres,knots:number[][]){
  const [cx,cz]=centres[district]
  return spline(knots.map(([x,y,z])=>[x-cx,y,z-cz]))
}

export function wheelApproach(){
  return insert('wheel','loop',6.65,[
    [-32,railBase,-11],[-36,railBase,-11],[-44,5.4,-16],[-48,9.5,-25],
    [-48,6.2,-32],[-45.5,2.7,-36.5],[-42.5,2.7,-39.5]
  ],[
    [-39.5,2.7,-36.5],[-36.5,2.7,-39.5],[-26,3.5,-45.5],[-14,railBase,-40.89],
    [-8,railBase,-40.89],[0,railBase,-40.89]
  ])
}
export function wheelReturn(){
  return avenue('wheel',[
    [0,railBase,-44.61],[9,railBase,-44.61],[18,4.7,-42],[24,9.6,-31],
    [25,6.1,-21],[23,2.6,-10],[21,3.9,-2],[16,railBase,2],[12,railBase,2]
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
export const globe={x:-21,z:-56.5,radius:10,y:8.9,deck:2.05}
export function treeApproach(){
  // Follow a concentric sphere so the railway hugs both shoulders
  // while leaving headroom for the banked cars at the lower rim.
  const [cx,cz]=centres.tree
  function descent(u:number){
    const y=18.35-16*spiralPitch(u),a=tau*(.25-1.3*u)
    const r=Math.sqrt((globe.radius+2.35)**2-(y-globe.y)**2)
    return new Vector3(globe.x-cx+r*Math.sin(a),y,globe.z-cz+r*Math.cos(a))
  }
  const top=descent(0),foot=descent(1)
  const approach=insert('tree','loop',6.9,[
    [28,railBase,14],[31,railBase,14],[36,4.6,10],[39,8.8,3],
    [47,4.5,-3],[51,1.8,-9],[50,.92,-15],[cave.x,.84,cave.z],
    [40,.94,-31],[37,2.3,-38],[32,8.7,-47],[28,7,-56],
    [23,3.5,-62],[19,3.5,-62],[16,3.5,-62]
  ],[
    [16,3.5,-58],[11,3.5,-58],[4,6,-60],[-4,11,-65],[-10,15.9,-65],
    [top.x+cx+.48,17.98,globe.z-3.9],[top.x+cx,top.y,globe.z-1.6],[top.x+cx,top.y,globe.z]
  ])
  const tangent=foot.clone().sub(descent(.99999)).setY(0).setLength(4)
  const returnLine=avenue('tree',[
    [foot.x+cx,foot.y,foot.z+cz],[foot.x+cx+tangent.x,foot.y,foot.z+cz+tangent.z],[-35,3.2,-49],
    [-42,4.4,-50],[-44,8.7,-42],[-39,6.4,-34],[-30,6.6,-30],[-19,5,-24],
    [-12,2.7,-20],[-5,railBase,-20],[0,railBase,-20]
  ])
  return {...approach,descent,returnLine}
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
  return Object.assign((u:number)=>curve.getPointAt(u),{metres:curve.getLength()})
}
