import {CatmullRomCurve3,Vector3} from 'three'
import {tau} from './motion.ts'
import {railBase as base} from './midway-layout.ts'

export const fairyStops=['gate','blossom','hollow','moon','ridge','crystals','roll','lotus','finale'] as const
export type FairyStop=typeof fairyStops[number]
export const pond={x:17,z:9,rx:21,rz:13}

export function fairyRoute(points:Vector3[]){
  const marks={} as Record<FairyStop,number>
  function trace(name:FairyStop,n:number,sample:(u:number)=>Vector3){
    marks[name]=Math.max(0,points.length-1)
    for(let i=points.length?1:0;i<=n;i++)points.push(sample(i/n))
  }
  function bend(name:FairyStop,...knots:number[][]){
    const c=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)))
    c.arcLengthDivisions=2000
    trace(name,Math.ceil(c.getLength()*9),u=>c.getPointAt(u))
  }
  bend('gate',[-56,base,22],[-51,base,22],[-44,3.6,21],[-36,2.7,17],[-31,2,16],[-27,2,16])
  trace('blossom',960,u=>{
    const a=1.5*tau*u
    return new Vector3(-27+11*Math.sin(a),2+10.5*(u-Math.sin(tau*u)/tau),5+11*Math.cos(a))
  })
  bend('hollow',[-27,12.5,-6],[-32,12.5,-6],[-42,9,-5],[-51,3,-10],[-52,1.6,-19],
    [-47,4.8,-30],[-38,7.8,-33],[-28,4.3,-30],[-17,1.7,-34],[-11,base,-35],[-6,base,-35])
  trace('moon',520,u=>{
    const a=tau*u
    return new Vector3(-6+8.5*Math.sin(a),base+8.5*(1-Math.cos(a)),-37+2*Math.cos(a*.5))
  })
  bend('ridge',[-6,base,-39],[0,base,-39],[10,4.8,-39],[20,11.5,-44],[31,13.5,-42],
    [36,9,-33],[33,3.8,-23],[24,2,-20],[18,2,-20])
  // A low run through the geodes, then back over their tips to the eastern bluff.
  bend('crystals',[18,2,-20],[11,2,-20],[1,2,-20],[-7,4,-16],[-8,6.7,-10],
    [-2,9.3,-6],[10,11,-8],[21,8.8,-13],[34,10,-19],[44,7.7,-17],[48,4,-9],
    [46,2,0],[38,3,5],[34,3,5])
  trace('roll',440,u=>{
    const a=tau*u-Math.sin(tau*u)
    return new Vector3(34-32*u,3+4.2*(1-Math.cos(a)),5+4.2*Math.sin(a))
  })
  bend('lotus',[2,3,5],[-2,3,5],[-8,2.2,8],[-9,1.3,14],[-3,1.45,18],
    [8,1.55,16],[17,1.4,14],[26,3,16],[28,6,23],[23,8.3,28],[16,9.3,27.5],[12,9.3,27])
  bend('finale',[12,9.3,27],[8,9.3,26.5],[1,5.2,25],[-10,2.2,26],[-15,2.7,32],[-11,5.3,38],
    [0,7.3,39],[13,3,37],[24,2.3,36],[35,4.3,32],[45,2,32],[51,base,32],[56,base,32])
  return marks
}
