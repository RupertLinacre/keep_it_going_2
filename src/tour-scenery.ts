import * as T from 'three'
import {Kit,cream,lemon,pink,aqua,plum,navy,gold,origin,type V} from './kit.ts'
import {shoreline,snowGlobe} from './winter-landmarks.ts'
import {promenade} from './promenade.ts'
import * as village from './lapland.ts'
import {tau} from './motion.ts'
import {stops,type District} from './tour.ts'
import type {Lightmap} from './lightmap.ts'

const ice=0xe8f3ff
const roof=new T.CylinderGeometry(1,1,1,24,1,true,0,Math.PI).rotateZ(Math.PI/2)

// At both ends the whole train fits inside a covered gallery. The world
// changes halfway through it, with the same gauge and speed on either side.
function gallery(k:Kit,map:Lightmap,side:number,snow:boolean,x=28*side){
  const paint=snow?0x9e2840:0x5734ae
  map.occlude(x,6,7,.88)
  for(const s of [-1,1]){
    k.part('soft',navy,[x,1.39,6+s*2.2],[9,2.8,.61])
    for(let i=-4;i<=4;i+=2){
      k.part('soft',paint,[x+i,1.48,6+s*2.42],[1.78,2.95,.37])
      k.part('box',gold,[x+i,.3,6+s*2.48],[1.85,.22,.4])
      k.part('star',lemon,[x+i,1.52,6+s*2.65],[.47,.47,.52],origin,1.9)
    }
  }
  k.part(roof,snow?ice:paint,[x,2.65,6],[9.4,2.62,2.62])
  const mouth=x-4.47*side
  for(let i=0;i<=24;i++){
    const a=Math.PI*i/24
    const at=(a:number):V=>[mouth,2.65+2.56*Math.sin(a),6+2.56*Math.cos(a)]
    if(i<24)k.bar(gold,at(a),at(a+Math.PI/24),.19,.28)
    const p=at(a);p[0]-=.2*side
    k.dot(i%2?lemon:snow?0xff4041:aqua,p,.122,5)
  }
  k.part('star',gold,[mouth,5.42,6],[.81,.81,.65],[0,-.33,0],2.8)
  k.part('star',cream,[mouth,5.42,6.18],[.5,.5,.57],[0,-.33,0],3.8)
  map.pool(mouth,6,4,0xffb33d,45)
}

function clockTower(k:Kit,map:Lightmap,x:number,z:number){
  map.occlude(x,z,4,.72)
  k.local([x,0,z],[0,.22,0],()=>{
    k.part('soft',0x995348,[0,3.55,0],[3.06,7.1,3.06])
    for(const s of [-1,1])for(const t of [-1,1])
      k.part('box',ice,[1.45*s,3.49,1.45*t],[.21,7,.21])
    for(const y of [.33,4.64,7.01])k.part('soft',ice,[0,y,0],[3.43,.29,3.43])
    k.part('cone',0x18465d,[0,9.07,0],[2.71,4.07,2.71],[0,Math.PI/4,0])
    k.part('cone',ice,[0,9.44,0],[2.46,3.71,2.46],[0,Math.PI/4,0])
    k.part('star',lemon,[0,11.6,0],[.56,.56,.44],origin,4)
    for(let i=0;i<4;i++)k.local(origin,[0,tau*i/4,0],()=>{
      k.part('drum',gold,[0,5.83,1.53],[1.02,.19,1.02],[Math.PI/2,0,0],.28)
      k.part('drum',0xffdf99,[0,5.83,1.66],[.847,.09,.847],[Math.PI/2,0,0],2.26)
      k.bar(navy,[0,5.83,1.73],[.27,6.26,1.73],.076)
      k.bar(navy,[0,5.83,1.73],[-.63,6.1,1.73],.067)
      for(let j=-1;j<=1;j++)k.part('soft',0xff9c32,[.71*j,2.96,1.56],[.38,1.65,.15],origin,3)
    })
  })
}

export function tourScenery(k:Kit,map:Lightmap,district:District,snow:boolean,id:number){
  const stacks:T.Vector3[]=[]
  function tree(x:number,z:number,h:number,lit=false){
    village.tree(k,map,x,z,h,lit)
  }
  function lamp(x:number,z:number){
    village.lamp(k,map,x,z)
    map.pool(x,z,3.68,0xffa749,27)
  }
  function hut(x:number,z:number,angle:number,size:number,color:number){
    village.cabin(k,map,x,z,angle,size,color)
    stacks.push(new T.Vector3(1.58,5.86,-.71).multiplyScalar(size)
      .applyAxisAngle(new T.Vector3(0,1,0),angle).add(new T.Vector3(x,0,z)))
  }
  k.zone=snow?4:0
  if(id===0)gallery(k,map,-1,snow)
  if(district==='swing')gallery(k,map,1,false)
  if(district==='landing')gallery(k,map,1,true,20)
  if(district==='tree'){
    shoreline(k,map)
    snowGlobe(k,map)
    // Chalets nestle inside the sweeping approach behind the clock tower.
    for(const side of [-1,1]){
      hut(side*16,-10,-side*.24,.97,side<0?0x259692:0xbc3347)
      hut(side*11,-16,-side*.42,.8,0x985949)
      tree(side*17,-5,6,true)
      tree(side*14,-14,4.7,true)
      lamp(side*14,-1)
      village.snowman(k,map,side*12,1)
    }
    hut(-36,-16,.63,.92,0xbd3837)
    village.snowman(k,map,-31,-15)
    lamp(-39,-20)
    lamp(-22,-16)
    tree(-41,-17,5)
    for(const [x,z] of [[-29,-20],[-15,-21],[-37,-12],[-46,-23],[18,-31],[22,-14]]){
      tree(x,z,4.3+.7*Math.cos(x))
    }
    for(let i=0;i<7;i++)village.gift(k,-24+i*1.12,-21+.7*Math.cos(i*3),.7+.19*Math.sin(4*i),[0xd03845,aqua,plum][i%3])

    hut(-31,5,.5,1.13,0x398b81)
    hut(22,10,-.2,.92,0x985146)
    for(let j=0;j<10;j++)tree(-51+1.8*Math.sin(j*3),-35+j*3.8,5+2*Math.sin(j*4))
    for(let i=-14;i<=11;i++)tree(i*3.8,-41+1.7*Math.cos(i),5.4+2*Math.sin(i*4))
    for(const [x,z] of [[-39,-34],[-8,-35],[13,-29],[23,-38],[29,-26],[39,-15],[52,-11],[59,9],[39,17],[30,5]]){
      tree(x,z,5.4,true)
    }
    for(const [x,z] of [[-33,-24],[14,-26],[31,7],[59,-4],[55,17]])lamp(x,z)
    for(let j=0;j<14;j++)tree(65+2*Math.cos(4*j),-32+3.6*j,5.8+Math.cos(j))
    for(let j=0;j<6;j++)tree(43+3.7*j,-21+Math.sin(j),5.4)
    hut(60,5,-1.08,.94,0xb21738)
    hut(51,-14,-.51,.95,0x128170)
    village.snowman(k,map,56,13)
    village.snowman(k,map,14,-27)
    for(const x of [-33,-12,-7,7,12,16])tree(x,-20,4+Math.cos(x),true)
    for(const [x,z] of [[-34,-13],[-26,1],[-27,9],[21,-6],[25,4],[24,14]])tree(x,z,6,true)
    return stacks
  }
  if(district==='takeoff'){
    // The sleigh leaves from the valley west of the station, then
    // swoops along the snowy foreground of the original square.
    hut(-17,-23,.36,1.1,0xc93836)
    hut(-21,-11,.66,.89,0x288288)
    hut(-16,-3,.12,.86,0xa04232)
    hut(-5,1,-.08,.94,0x259692)
    hut(11,0,.18,.8,0xc33538)
    hut(38,0,-.28,.84,0x985049)
    hut(47,-4,-.32,1,0xb73137)
    hut(48,-27,-.52,.95,0x378a83)
    lamp(51,-22)
    tree(45,-23,5.6,true)
    village.snowman(k,map,49,-21)
    for(const x of [-17,-12,-6])tree(x,-42,5.7+Math.cos(x))
    for(const [x,z] of [[-21,-20],[-12,-19],[-15,-9],[-22,-3],[0,2],[6,1],[32,2],[43,1],[54,-4]])
      tree(x,z,5.6,true)
    for(const [x,z] of [[-23,-16],[-12,2],[-1,6],[8,5],[28,5],[44,5],[55,2]])lamp(x,z)
    for(const x of [-17,-4,12,32,48])village.snowman(k,map,x,4)
    for(let j=0;j<9;j++)tree(79+Math.sin(j*6)*3,-23+j*3.6,5+Math.sin(j)*2)
    for(let j=0;j<18;j++)tree(-34+Math.sin(j*6)*3,-45+j*3.6,5.6+Math.sin(j)*2)
    for(let j=0;j<21;j++)tree(-23+j*4.4,21+Math.sin(j*4)*2,3.5+Math.sin(j*1.2))
    return stacks
  }
  if(district==='landing'||district==='tunnel')return stacks
  if(district==='village'){
    // The raised return curls around the clock square and crosses
    // the low line on the far side of the frozen pond.
    clockTower(k,map,12,-9)
    for(let i=0;i<14;i++){
      const a=tau*i/14
      village.gift(k,12+3.2*Math.sin(a),-9+3.2*Math.cos(a),.69+.19*Math.sin(i*4),[pink,plum,aqua,0xe43132][i%4])
    }
    hut(-16,-12,.37,1.04,0xc5362c)
    hut(-3,-15,-.28,.9,0x16858a)
    hut(-10,-17,.18,.81,0x984938)
    hut(-16,-4,.67,.86,0x268da1)
    hut(-2,-3,-.54,.83,0xaf3646)
    hut(19,-23,-.39,1.05,0xc73542)
    hut(7,-24,.12,.9,0x267472)
    for(const [x,z,h] of [[-20,-8,6],[1,-11,6.8],[17,-8,5.7],[7,-10,5.9],[12,-3.4,4.5],
      [-9,-12,7.8],[22,1,5],[-17,-26,5],[3,-25,4.8],[-26,-17,6.6]])
      tree(x,z,h,true)
    k.part('disc',0xc4edff,[-9,.05,-5],[5.21,.14,4.45])
    k.part('disc',0x488ead,[-9,.14,-5],[4.83,.1,4.12],origin,.19)
    for(let i=0;i<24;i++){
      const a=tau*i/24
      k.part('bead',ice,[-9+5*Math.sin(a),.09,-5+4.26*Math.cos(a)],[.59,.26,.61])
    }
    for(const [x,z] of [[-12,1],[-6,.7],[9,-5],[15,-5],[-18,10],[8,6],[19,4],[-24,2]])lamp(x,z)
    for(const [x,z] of [[-9,1],[-4,3],[10,6],[18,1],[16,-12],[-19,-1]])village.snowman(k,map,x,z)
    return stacks
  }
  for(const ride of stops(district)){
    map.occlude(ride.x,ride.z,ride.radius,.86)
    map.pool(ride.x,ride.z,ride.radius+1,ride.colour,24)
  }
  if(district==='midway'){
    // Place the public spaces in one pass using park coordinates.
    const offset=map.offset.clone()
    map.offset.set(0,0,0)
    k.local([-offset.x,0,-offset.z],origin,()=>promenade(k,map))
    map.offset.copy(offset)
  }
  return stacks
}
