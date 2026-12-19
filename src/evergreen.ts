import * as T from 'three'
import {Kit,cream,gold,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {tau} from './motion.ts'
import {fir,lightTurn} from './tree-climb.ts'
import {gift} from './lapland.ts'

const ice=0xc5e0f0,amber=0xffaf28
const colours=[0xff1342,amber,0x09ff94,0xffb421,0x248aff,0xff237a,0xffd149,0xff3019]
const point=(a:number,r:number,y:number):V=>[Math.sin(a)*r,y,fir.z+Math.cos(a)*r]

// Low, scalloped branches under a separate blanket of snow. Share the
// meshes across the tiers and across streamed copies of the tree.
function bough(top:number,snow:boolean){
  const geo=new T.CylinderGeometry(top,1,1,72,3)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(x,z)
    const edge=(.5-y)**3*Math.hypot(x,z)
    const tip=.5+.5*Math.cos(12*a)
    const spread=1+edge*(tip*.061-.024)
    p.setXYZ(i,x*spread,y-edge*(.058*tip+(snow?.028*Math.cos(24*a):0)),z*spread)
  }
  const flat=geo.toNonIndexed()
  flat.computeVertexNormals()
  return flat
}
const green=bough(.39,false),frost=bough(.37,true)
const crown=bough(.01,false),cap=bough(.008,true)

export function evergreen(k:Kit,map:Lightmap){
  const {z,starY}=fir
  map.occlude(0,z,9.5,.83)
  k.part('drum',0x633143,[0,1.5,z],[.94,3,.94])
  for(let j=0;j<30;j++){
    const a=j*tau/30,r=7.45+.67*Math.cos(j*2.3)
    gift(k,r*Math.sin(a),z+r*Math.cos(a),.7+.53*Math.sin(j*3.72)**2,colours[j%8])
  }
  k.zone=6
  for(let j=0;j<6;j++){
    const r=7.35-j*1.06,base=1.99+2.55*j,top=j===5
    const height=top?4.7:3.46,angle=j*.275
    k.part(top?crown:green,j%2?0x075448:0x0c6855,[0,base+height/2,z],
      [r,height,r],[0,angle,0])
    k.part(top?cap:frost,ice,[0,base+height/2+.77,z],
      [r*(top?.765:.836),height-1.02,r*(top?.765:.836)],[0,angle,0])

    // Drape scallops of fairy lights between gold clasps. Glass
    // baubles and little stars hang free below the snowy lip.
    const scallops=14-j*2,n=scallops*7
    function strand(a:number){
      const sag=.5-.5*Math.cos((a-angle)*scallops)
      return point(a,r*(1.02+.022*sag),base+.55-.73*sag)
    }
    for(let i=0;i<n;i++){
      const a=i*tau/n+angle,p=strand(a)
      const phase=lightTurn(a,p[1])
      k.bar(0xffb33a,p,strand(a+tau/n),.029,.125)
      k.dot(colours[(i+3*j)%8],p,i%7===0?.158:.116,7.2,phase,'tree')
      if(i%7===0){
        const q=point(a,r*.807,base+1.19)
        k.bar(gold,p,q,.043)
        k.dot(0xffdb75,q,.081,6.5,phase)
      }
      if(i%7!==3)continue
      const b=a+Math.PI/n,drop=strand(b),y=drop[1]-.42
      k.bar(gold,drop,[drop[0],y+.12,drop[2]],.032)
      k.part('pole',gold,[drop[0],y+.23,drop[2]],[.106,.12,.106])
      const centre:V=[drop[0],y,drop[2]]
      if((Math.floor(i/7)+j)%3===0){
        k.part('star',amber,centre,[.3,.3,.48],[0,b,0],2.6,phase)
      }else{
        k.dot(colours[(i+j*2)%8],centre,.247,2.7,phase,'tree')
        k.dot(cream,[drop[0]+.185*Math.sin(b),y+.132,drop[2]+.185*Math.cos(b)],.059,4,phase)
      }
    }
  }

  // In the last second the charge leaves the rails and curls twice up
  // the snow cap to the foot of the star.
  for(let i=0;i<38;i++){
    const u=i/37,a=tau*(2*u-.06),r=1.61-1.16*u
    k.dot(i%3===0?cream:amber,point(a,r,16.11+2.63*u),.091,5.8,
      fir.turns-.245+.234*u)
  }

  // A bevelled gold frame, a warm enamel inset and a white-hot core.
  // A negative phase reserves these lights for the summit cue.
  k.part('pole',gold,[0,starY-1,z],[.105,1.85,.105])
  k.local([0,starY,z],[-.4,-.14,0],()=>{
    k.part('star',0xe8840f,origin,[1.96,1.96,1.35],origin,.55)
    k.part('star',0xffba23,[0,0,.26],[1.68,1.68,.9],origin,3.3)
    k.part('star',0xfff5ac,[0,0,.46],[1.25,1.25,.72],origin,6.2)
    for(let j=0;j<10;j++){
      const a=tau*j/10,r=j%2?.95:1.8
      k.dot(cream,[r*Math.sin(a),r*Math.cos(a),.39],.103,7)
    }
    k.dot(0xffce45,[0,0,.57],.31,7,-1,'tree')
  })
  k.zone=4
}
