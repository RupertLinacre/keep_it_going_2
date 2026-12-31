import * as T from 'three'
import {Kit,origin,gold,cream,lemon,navy,type V} from './kit.ts'
import {midnight} from './tour.ts'
import {tau} from './motion.ts'
import type {Lightmap} from './lightmap.ts'

export const clockSite={x:12,z:-9}
const {x,z}=clockSite,yaw=.33,dial=7.47
const brass=0xf5a126,snow=0xf3f7ff,teal=0x0b6067,red=0xb32439,wood=0x673038
const front:V=[Math.PI/2,0,0]
const hip=new T.CylinderGeometry(.45,1,1,4).rotateY(Math.PI/4)
const crown=new T.ConeGeometry(1,1,8)
const rim=new T.TorusGeometry(1,.053,6,44)
const faceAngle=(i:number)=>yaw-i*Math.PI/2
// The tower uses the free winter joints on either side of the deer.
const hands=18,pendulum=22,bell=56
export {midnight}
const cue=(d:number)=>-160-d

export function clockTower(k:Kit,map?:Lightmap){
  map?.occlude(x,z,5,.72)
  k.local([x,0,z],[0,yaw,0],()=>{
    const ledge=(y:number,w:number,h:number,c:number,g=0)=>k.part('soft',c,[0,y,0],[w,h,w],origin,g)
    ledge(.25,5.4,.5,wood)
    ledge(.52,5.15,.17,snow)
    ledge(2.92,4,4.77,red)
    ledge(5.02,4.59,.4,teal)
    ledge(5.33,5.16,.27,brass,.25)
    ledge(5.54,5.29,.19,snow)
    ledge(dial,3.94,3.86,teal)
    ledge(9.37,4.49,.26,brass,.26)
    ledge(9.61,5.14,.32,teal)
    for(let i=0;i<4;i++)k.local(origin,[0,-i*tau/4,0],()=>{
      k.part('soft',cream,[1.89,2.8,1.9],[.36,4.62,.35])
      k.part('pole',brass,[1.94,dial,1.94],[.132,3.64,.132],origin,.3)
      for(const side of [-1,1]){
        k.part('round',wood,[side*1.29,2.51,2.01],[.61,3.26,.21])
        k.part('round',0xffab3a,[side*1.29,2.51,2.13],[.36,2.89,.11],origin,3)
        for(let j=-1;j<=1;j++)k.part('box',wood,[side*1.29,2.51+j*.82,2.21],[.49,.09,.1])
      }
      k.part('round',wood,[0,2.83,2.01],[1.76,3.94,.28])
      k.part('round',0x0c3149,[0,2.83,2.15],[1.49,3.68,.13])
      if(i)k.part('star',lemon,[0,2.74,2.25],[.54,.54,.33],origin,2)
      for(const j of [-1,1]){
        k.bar(brass,[j*1.84,4.01,2.04],[j*1.84,5.15,2.53],.1,.31)
        k.part('pole',gold,[j*2.32,5.99,2.32],[.076,.89,.076])
        k.dot(lemon,[j*2.32,6.52,2.32],.14,5,cue(-18))
      }
      // Evergreen swags, red bows and lamps around the gallery.
      const at=(n:number):V=>[n*.25,5.45-.51*Math.cos(n*Math.PI/16),2.62]
      for(let n=-9;n<=9;n++){
        const [a,b,c]=at(n)
        k.dot(0x0e754b,[a,b,c],.175)
        if(n%2===0)k.dot(n%4?0xff3526:lemon,[a,b,c+.151],.089,5,cue(-25+n))
      }
      for(const side of [-1,1])k.part('bead',red,[side*.22,5,2.85],[.27,.24,.16],[0,0,side*.29])
      k.dot(gold,[0,5,2.99],.13,.5)
      if(i<2){
        k.part('drum',brass,[0,dial,2],[1.83,.26,1.83],front,.46)
        k.part('drum',navy,[0,dial,2.15],[1.68,.13,1.68],front)
        k.part('drum',0xffce7b,[0,dial,2.24],[1.57,.09,1.57],front,2.12)
        k.part(rim,lemon,[0,dial,2.29],[1.68,1.68,1.5],origin,.68,cue(-8))
        for(let h=0;h<12;h++){
          const a=tau*h/12
          k.part('box',navy,[1.34*Math.sin(a),dial+1.34*Math.cos(a),2.32],
            [.111,h%3?.26:.39,.09],[0,0,-a])
          k.dot(cream,[1.77*Math.sin(a),dial+1.77*Math.cos(a),2.23],.081,3,cue(-22+h*1.75))
        }
        k.dot(red,[0,dial,2.53],.15)
      }
      // Stud the cornice with warm bulbs, leaving the clock markings dark.
      for(let j=-4;j<=4;j++)k.dot(j%2?0xff8540:lemon,[j*.51,9.42,2.62],.087,4,cue(-11+j))
      // Corner pinnacles flanking the open bell chamber.
      k.part('cone',teal,[2.12,10.47,2.12],[.53,1.84,.53])
      k.part('cone',snow,[2.12,10.76,2.12],[.42,1.47,.42])
      k.dot(gold,[2.12,11.54,2.12],.153,3,cue(-5))
      k.part('pole',brass,[1.04,12.49,1.04],[.124,2.82,.124],origin,.32)
      k.part('pole',wood,[.96,12.49,.96],[.173,2.82,.173])
    })
    k.part(hip,teal,[0,10.42,0],[3.8,1.56,3.8])
    k.part(hip,snow,[0,10.66,0],[3.61,1.43,3.61])
    ledge(11.3,2.74,.19,teal,.06)
    ledge(13.82,3.05,.26,teal)
    k.part(crown,teal,[0,15.48,0],[2.28,3.31,2.28])
    k.part(crown,snow,[0,15.92,0],[1.91,2.9,1.91])
    for(let j=0;j<26;j++){
      const a=tau*j/26
      k.dot(lemon,[2.08*Math.sin(a),13.95,2.08*Math.cos(a)],.105,5,cue(-6+j*.27))
    }
    k.part('pole',brass,[0,17.39,0],[.078,1,.078])
    k.part('star',gold,[0,18.06,0],[.94,.94,.78],[0,-.46,0],5,cue(0))
    k.dot(cream,[-.08,18.06,.18],.19,7,cue(0))
  })
  const parent=k.joint
  for(let i=0;i<4;i++){
    k.joint=hands+i
    const length=i%2?1.21:.83,w=i%2?.115:.15
    k.part('soft',0x15112b,[0,length*.4,0],[w,length*1.24,.084])
    k.part('box',0x15112b,[0,length*.88,0],[.205,.205,.097],[0,0,.785])
  }
  k.joint=pendulum
  k.bar(gold,origin,[0,-2.28,0],.056,.29)
  k.part('drum',gold,[0,-2.33,0],[.44,.15,.44],front,.44)
  k.part('star',lemon,[0,-2.33,.1],[.33,.33,.47],origin,2.1)
  k.joint=bell
  k.part('taper',brass,[0,-.78,0],[.73,1.1,.73],origin,.53,cue(-5))
  k.part('drum',gold,[0,-1.32,0],[.86,.17,.86],origin,1.13,cue(-5))
  k.dot(lemon,[0,-1.55,0],.217,4,cue(-5))
  k.joint=parent
}

export function poseClock(k:Kit,dx:number,dz:number,d:number){
  const arrival=T.MathUtils.smoothstep(d,39,midnight)
  // Wind forward from 10:10 to midnight over the two passes.
  const minutes=610+110*arrival
  for(let i=0;i<4;i++){
    const a=faceAngle(i>>1),r=i%2?2.48:2.39
    k.joints[hands+i].makeRotationFromEuler(new T.Euler(0,a,-tau*minutes/(i%2?60:720),'YXZ'))
      .setPosition(x+dx+r*Math.sin(a),dial,z+dz+r*Math.cos(a))
  }
  const swing=Math.sin(d*.39)
  k.joints[pendulum].makeRotationFromEuler(new T.Euler(0,yaw,.15*swing,'YXZ'))
    .setPosition(x+dx+2.36*Math.sin(yaw),4.41,z+dz+2.36*Math.cos(yaw))
  const chime=T.MathUtils.smoothstep(d,99,midnight)*(1-T.MathUtils.smoothstep(d,117,144))
  k.joints[bell].makeRotationFromEuler(new T.Euler(0,yaw,.54*chime*swing,'YXZ'))
    .setPosition(x+dx,13.76,z+dz)
}
