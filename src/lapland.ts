import * as T from 'three'
import {Kit,origin,type V,navy,cream,gold} from './kit.ts'
import {firStep,firStyles} from './festive.ts'
import {tau} from './motion.ts'
import type {Lightmap} from './lightmap.ts'

const snow=0xe5edff,wood=0x704037,red=0xc63441, fir=0x177069, honey=0xffb64f
const gable=new T.CylinderGeometry(1,1,1,3).rotateX(-Math.PI/2)
const wreath=new T.TorusGeometry(.252,.067,6,16)
const firCone=new T.ConeGeometry(1,1,11).toNonIndexed()
firCone.computeVertexNormals()

export function cabin(k:Kit,map:Lightmap|null,x:number,z:number,yaw:number,size:number,color:number){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  map?.occlude(x,z,4.8*size,.8)
  k.local([x,0,z],[0,yaw,0],()=>{
    k.base.scale(new T.Vector3(size,size,size))
    k.part('soft',0x746785,[0,.18,0],[5.12,.36,4.18])
    k.part('box',color,[0,1.64,0],[4.87,2.87,3.91])
    for(let j=0;j<7;j++)k.part('soft',color,[0,.495+.391*j,0],[5.01,.376,4.045])
    for(const a of [-1,1])for(const b of [-1,1]){
      k.part('box',wood,[a*2.407,1.63,b*1.985],[.153,2.9,.158])
    }
    k.part(gable,color,[0,3.64,0],[2.84,1.19,4.02])
    for(const side of [-1,1]){
      const roll=-side*.636
      if(k.lightCue>0){
        for(let j=0;j<10;j++){
          const z=-2.2+j*.49
          k.dot(j%2?0x11f58a:0xff3041,[side*2.84,2.54,z],.089,5.6)
        }
      }
      k.part('box',wood,[side*1.43,3.81,0],[3.6,.29,4.97],[0,0,roll])
      k.part('soft',snow,[side*1.49,4.031,0],[3.81,.36,5.11],[0,0,roll])
      for(let j=0;j<8;j++){
        const u=(j+.43)/8
        k.dot([0xff3446,honey,0x19ff86,cream][j%4],[side*u*2.84,4.75-2.11*u,2.54],.095,5.8)
      }
    }
    k.part('round',snow,[0,5.061,0],[.46,.336,5.067])
    k.part('box',wood,[1.58,4.63,-.71],[.704,2.116,.75])
    k.part('soft',red,[1.58,5.64,-.71],[.846,.25,.86])
    k.part('soft',snow,[1.58,5.77,-.71],[.89,.21,.92])
    k.part('box',wood,[0,1.252,2.049],[1.026,2.26,.206])
    k.part('box',0xc27a41,[0,1.226,2.18],[.808,2.097,.092])
    k.part(wreath,0x267245,[0,1.67,2.254],[1,1,1])
    k.dot(red,[0,1.47,2.317],.092)
    k.dot(gold,[.305,1.031,2.236],.075)
    k.part('soft',wood,[0,.16,2.423],[1.38,.31,.69])
    k.part('soft',snow,[0,.071,2.837],[1.63,.162,.44])
    k.part('round',honey,[0,2.63,2.248],[.33,.421,.332],origin,6)
    k.spill([0,1.68,2.7],0xff9942,1.24)
    k.part('drum',wood,[0,3.7,2.04],[.533,.16,.533],[Math.PI/2,0,0])
    k.part('drum',honey,[0,3.7,2.133],[.391,.11,.391],[Math.PI/2,0,0],3)
    for(const side of [-1,1]){
      for(const front of [true,false]){
        const lx=front?side*1.536:side*2.52, lz=front?2.057:.217
        const a=front?0:side*Math.PI/2
        map?.window(x+size*(c*lx+s*lz),z+size*(c*lz-s*lx),yaw+a,size)
        k.local([lx,1.56,lz],[0,a,0],()=>{
          k.part('box',wood,origin,[1.35,1.514,.195])
          k.part('box',honey,[0,0,.105],[1.099,1.241,.06],origin,3.3)
          k.part('box',wood,[0,0,.164],[.077,1.32,.11])
          k.part('box',wood,[0,0,.164],[1.19,.079,.11])
          k.part('soft',snow,[0,-.722,.144],[1.48,.153,.367])
        })
      }
    }
  })
}
export function gift(k:Kit,x:number,z:number,w:number,color:number){
  k.part('soft',color,[x,w*.5,z],[w,w,w])
  k.part('box',gold,[x,w*.5,z],[w*1.009,w*1.008,w*.146])
  k.part('box',gold,[x,w*.5,z],[w*.146,w*1.009,w*1.009])
  for(const side of [-1,1])k.part('bead',honey,[x+side*w*.127,w*1.056,z],[w*.164,w*.082,.062],[0,0,side*.42])
}
export function tree(k:Kit,map:Lightmap|null,x:number,z:number,h:number,festive=false,variant?:number){
  const style=variant===undefined?undefined:firStyles[variant]
  const tiers=style?.tiers??3,width=style?.width??.29
  const palette=style?.lights??[red,honey,0x54ffdc,honey,cream]
  map?.occlude(x,z,h*.387,.66)
  k.part('pole',wood,[x,h*.184,z],[h*.047,h*.362,h*.047])
  for(let j=0;j<tiers;j++){
    const t=j/(tiers-1)
    const r=h*width*(1-.41*t),ht=h*((tiers===4?.382:.471)-.118*t)
    const y=h*(.11+t*(tiers===4?.605:.494))+ht*.5
    k.part(firCone,style?.needles??fir,[x,y,z],[r,ht,r])
    k.part(firCone,snow,[x,y+ht*.13,z],[r*.884,ht*.819,r*.884])
    if(!festive)continue
    const n=Math.round(r*(variant===3?17:tiers===4?12:15))
    for(let i=0;i<n;i++){
      const a=tau*i/n
      // Scallops, falling icicles, red and gold baubles, a spiral and
      // strings of candlelight. Follow the actual taper of each bough.
      const f=variant===1?.06:variant===2?.12+.09*Math.sin(4*a):
        variant===3?.036+.43*i/n:variant===4?.092+.049*Math.cos(3*a):.085+.052*Math.sin(5*a)
      // Keep the spiralling strand above the second, snow-covered cone.
      const radius=r*(variant===3&&f>.22?.92-1.08*(f-.22):1.04-f)
      const p:V=[x+Math.cos(a)*radius,y+ht*(f-.5),z+Math.sin(a)*radius]
      const phase=firStep(k,j,i/n)??(variant===undefined?a*3+j*2:100*(variant+1)+a*2+j*2)
      const colour=palette[(i+j)%palette.length]
      if(variant===1&&i%3===0){
        const tip:V=[p[0],p[1]-.16-.13*Math.sin(a*3),p[2]]
        k.bar(0x99edff,p,tip,.035,1.8,phase)
        p[1]=tip[1]
      }
      if(variant===4&&i%3===0)k.part('pole',cream,[p[0],p[1]-.12,p[2]],[.048,.23,.048])
      k.dot(colour,p,variant===2&&i%3===0?.146:variant===undefined?.114:.109,8.5,phase,h<8?'smallTree':'tree')
    }
  }
  if(festive){
    const starCue=firStep(k,tiers)
    const topper:V=[x,h*1.043,z]
    if(variant===1||variant===3){
      k.part('spark',palette[1],topper,[h*.112,h*.14,.92],[0,-.13,0],4)
      k.part('spark',cream,[x,topper[1],z+.11],[h*.053,h*.062,.56],[0,0,Math.PI/4],3)
    }else{
      k.part('star',gold,topper,[h*.094,h*.094,.94],[0,-.13,0],3.4,starCue)
      k.part('star',cream,[x,h*1.043,z+.16],[h*.059,h*.059,.75],[0,-.13,0],3,starCue)
    }
    k.spill([x,h*.267,z],palette[1],3,'treeFill')
    for(let j=0;j<8;j++){
      const a=tau*j/8
      k.spill([x+h*.235*Math.cos(a),h*.141,z+h*.235*Math.sin(a)],palette[j%palette.length],.82,'treeFill')
    }
  }
}
export function lamp(k:Kit,map:Lightmap,x:number,z:number){
  map.occlude(x,z,.63,.63)
  k.part('pole',wood,[x,1.34,z],[.083,2.68,.083])
  k.part('box',wood,[x,2.37,z],[.55,.095,.55])
  k.part('box',honey,[x,2.664,z],[.423,.531,.423],origin,5.2)
  k.part('cone',snow,[x,3.121,z],[.521,.471,.521],[0,.786,0])
  k.spill([x,2.08,z],0xff963a,2.67)
}
export function snowman(k:Kit,map:Lightmap|null,x:number,z:number){
  map?.occlude(x,z,1.55,.58)
  k.dot(snow,[x,.625,z],.822)
  k.dot(snow,[x,1.56,z],.578)
  k.part('drum',red,[x,1.26,z],[.61,.189,.61])
  k.part('round',red,[x+.308,1.007,z+.621],[.206,.733,.107],[.41,0,.21])
  for(const s of [-1,1]){
    k.dot(navy,[x+.222*s,1.661,z+.53],.059)
    k.bar(wood,[x,.76,z],[x+1.37*s,1.44,z],.056)
  }
  k.part('cone',0xff7000,[x,1.512,z+.769],[.109,.513,.111],[Math.PI/2,0,0])
  k.part('drum',navy,[x,2.047,z],[.657,.104,.657])
  k.part('drum',navy,[x,2.292,z],[.43,.554,.43])
  k.part('drum',snow,[x,2.579,z],[.45,.087,.45])
}
export function lapland(k:Kit,map:Lightmap){
  k.zone=4
  cabin(k,map,-8.2,-6.3,.31,1.27,0xc65736)
  cabin(k,map,-16.9,-9,.35,.854,0x438683)
  cabin(k,map,.76,-10.53,-.47,.914,0xc33f49)
  cabin(k,map,-15,-26,.13,.83,0xc35e48)
  cabin(k,map,23.91,-5,-.72,.82,0x9b4258)
  cabin(k,map,4,-27.4,.21,.91,0x498378)
  cabin(k,map,19.83,6.8,-.455,.81,0xb94c46)
  tree(k,map,13,-8,13.03,true)
  tree(k,map,-1,.6,5.61,true)
  for(let j=0;j<13;j++){
    const a=tau*j/13
    gift(k,13+4.08*Math.cos(a),-8+4.08*Math.sin(a),.68+.21*Math.sin(j*432),[red,0x40ba9e,0x8476d2][j%3])
  }
  for(const [x,z,h] of [
    [-15.7,.3,4.9],[-13.6,-1.2,3.41],[-19.1,-4,3.72],[-14,-14.3,6.21],[-11.5,-14,4.51],
    [-6,-16,5.72],[-3.6,-14.63,3.36],[4.7,-11.77,4.42],[3.42,-4.11,3.69],
    [18.21,1.45,3.88],[16.07,2.81,4.98],[22.51,-13,6.32],[24.6,-11.81,4.36],
    [8.06,-23.71,5.25],[13,-19.3,6.2],[17,-21,3.42],[-25,-21,5.81],[-27.71,-12,5.35],
    [-23,2.56,5.15],[-26,-.55,4.26],[-17.56,9.71,4.72],[-14.63,11.36,3.87],
    [-5.67,13.26,4.3],[5.44,11.3,3.71],[9.4,9.73,5.92],[12.67,11.41,4.3],
    [26.18,2.14,4.19],[-26,10,4.2],[-8.25,-25.71,4.32]
  ])tree(k,map,x,z,h)
  for(let i=0;i<27;i++)tree(k,map,-44+i*3.41,-33+2.5*Math.cos(i*5),4.6+1.87*Math.cos(i*2.22))
  for(const [x,z] of [[-10,1],[-4,3.5],[-14,2.4],[-22,-1.27],[-17,-15],[2,-17],[4.72,8.23],[17,4.8],[21,-10],[9,-18],[-9,10.14],[-2,-24],[-26,-7]])lamp(k,map,x,z)
  snowman(k,map,-4.4,-1.55)
  snowman(k,map,12,4.59)
  snowman(k,map,-21,-15.6)
  k.zone=5 // Shallow snowdrifts share the lightmap of the ground.
  for(let i=0;i<38;i++){
    const x=30*Math.sin(i*912.13), z=-8+21*Math.cos(i*5.41)
    if(Math.hypot(x+7,z+5)>10)k.part('bead',snow,[x,-.19,z],[1.72,.388,1.06])
  }
}
