import {CatmullRomCurve3,Vector3} from 'three'
import {tau} from './motion.ts'
import {railBase as base} from './midway-layout.ts'

// One continuous tabletop. These are track coordinates, also used by
// the set builders, the camera and the pyrotechnics score.
export const hearth={x:-24,z:9,r:11}
export const pinwheel={x:-6,y:base+8,z:-39}
export const lake={x:18,z:22,rx:19,rz:8.5}
export const fireStops=['welcome','spiral','village','wheel','ridge','forge','roll','shore','lakeLoop','returnBend','corkscrew','finale'] as const
export type FireStop=typeof fireStops[number]

export function fireRoute(points:Vector3[]){
  const marks={} as Record<FireStop,number>
  function trace(name:FireStop,n:number,sample:(u:number)=>Vector3){
    marks[name]=Math.max(0,points.length-1)
    for(let i=points.length?1:0;i<=n;i++)points.push(sample(i/n))
  }
  function curve(name:FireStop,...knots:number[][]){
    const c=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)))
    c.arcLengthDivisions=2000
    trace(name,Math.ceil(c.getLength()*9),u=>c.getPointAt(u))
  }
  curve('welcome',[-56,base,22],[-51,base,22],[-43,2.9,22],[-36,1.68,21],[-29,2,20],[-24,2,20])
  trace('spiral',920,u=>{
    const a=1.5*tau*u
    return new Vector3(hearth.x+hearth.r*Math.sin(a),2+9*(u-Math.sin(tau*u)/tau),hearth.z+hearth.r*Math.cos(a))
  })
  curve('village',[-24,11,-2],[-29,11,-2],[-38,7,-5],[-47,3,-12],[-49,2,-22],
    [-44,5,-32],[-36,3.1,-37],[-26,5.4,-38],[-17,base,-37],[-11,base,-37],[-6,base,-37])
  trace('wheel',520,u=>{
    const a=tau*u
    return new Vector3(pinwheel.x+8*Math.sin(a),pinwheel.y-8*Math.cos(a),pinwheel.z+2*Math.cos(a*.5))
  })
  curve('ridge',[-6,base,-41],[0,base,-41],[8,3.5,-41],[17,8.5,-44],[27,13.3,-44],
    [36,10,-41],[43,4.2,-36],[47,1.8,-28],[44,2.8,-21],[38,4,-18],[32,4,-18])
  curve('forge',[32,4,-18],[27,4,-18],[20,1.7,-18],[13,1.7,-18],[5,3.3,-17],
    [-4,6.8,-14],[-7,5.1,-6],[-4,3.9,1],[3,6,4],[7,6,4])
  // The centreline lifts while the train rolls around its riders.
  trace('roll',320,u=>{
    const a=tau*(u-Math.sin(tau*u)/tau)
    return new Vector3(7+23*u,6+1.14*(1-Math.cos(a)),4+1.14*Math.sin(a))
  })
  curve('shore',[30,6,4],[34,6,4],[41,3,8],[42,2,15],[36,3.4,19],[25,2,20],[18,2,20])
  // A westbound loop rises from the water. Stagger the two feet so
  // the train can pass under itself without sharing a piece of rail.
  trace('lakeLoop',500,u=>{
    const a=tau*u
    return new Vector3(lake.x-7.15*Math.sin(a),2+7.15*(1-Math.cos(a)),lake.z-2*Math.cos(a*.5))
  })
  curve('returnBend',[18,2,24],[13,2,24],[6,3.4,23],[-3,5.9,22],[-11,9.6,22],[-17,10.9,24],[-21,8.6,29],[-18,5,33],[-13,3,34],[-8,3,34])
  // A full helical turn about a horizontal axis above the promenade.
  trace('corkscrew',420,u=>{
    const a=tau*u-Math.sin(tau*u)
    return new Vector3(-8+28*u,3+4*(1-Math.cos(a)),34-4*Math.sin(a))
  })
  curve('finale',[20,3,34],[25,3,34],[29,4.5,35],[35,2.2,34],[45,3.4,32],[51,base,32],[56,base,32])
  return marks
}
