import {Euler,MathUtils,Vector3} from 'three'
import {Kit,cream,gold,origin,type V} from './kit.ts'
import {globe} from './tour.ts'
import {tau} from './motion.ts'
import {modelTeam} from './reindeer.ts'

const red=0xf51425,white=0xfff5dd,dark=0x301427,honey=0xffac3c
const radius=5.17
function sleigh(k:Kit){
  k.part('round',red,[-.05,.16,0],[1.94,.43,.95])
  k.part('round',red,[-.97,.36,0],[.19,.84,.98],[0,0,.32])
  for(const s of [-1,1]){
    const at=(x:number,y:number):V=>[x,y,s*.45]
    k.bar(gold,at(-1.17,-.29),at(.96,-.29),.051,1.4)
    for(const x of [-.65,.55])k.bar(gold,at(x,-.27),at(x*.78,.07),.046,1)
    const tip=(a:number)=>at(.96+.22*Math.sin(a),-.07-.22*Math.cos(a))
    for(let j=0;j<12;j++)k.bar(gold,tip(j*.36),tip((j+1)*.36),.047,1.4)
    k.dot(cream,tip(4.32),.058,4)
    k.part('soft',red,at(-.02,.28),[1.95,.46,.13])
    k.part('soft',red,at(.83,.51),[.27,.54,.13],[0,0,-.26])
    k.bar(honey,at(-1,.53),at(.8,.53),.036,1.1)
    k.part('star',gold,[-.11,.28,s*.534],[.178,.178,.27],origin,2)
    k.dot(honey,at(.89,.81),.092,2)
  }
  k.part('ball',0x137254,[-.72,.72,0],[.48,.51,.48])
  k.part('cone',0x17b682,[-.83,1.26,0],[.27,.34,.29],[0,0,3.32])
  k.dot(gold,[-.79,1.11,.15],.109,1)
}

function driver(k:Kit){
  k.part('ball',red,[0,.8,0],[.52,.57,.47])
  k.part('drum',dark,[0,.69,0],[.514,.128,.47])
  k.local([.084,1.385,0],[0,-.55,0],()=>{
    k.dot(0xffb579,origin,.398)
    k.part('ball',white,[.22,-.26,0],[.31,.31,.394])
    k.part('cone',white,[.34,-.48,0],[.25,.32,.28],[0,0,Math.PI])
    for(const s of [-1,1]){
      k.dot(dark,[.354,.048,.159*s],.065)
      k.dot(white,[.278,-.17,.233*s],.17)
      k.dot(0xff8a68,[.306,-.067,.228*s],.061)
    }
    k.dot(0xfa805e,[.415,-.03,0],.105)
    k.part('cone',red,[-.093,.396,0],[.472,.66,.46],[0,0,.32])
    k.part('drum',white,[0,.149,0],[.458,.148,.448])
    k.bar(red,[-.18,.62,0],[-.51,.51,.077],.1)
    k.dot(white,[-.55,.48,.083],.144)
  })
  for(const s of [-1,1]){
    k.bar(red,[.06,.94,.35*s],[.445,.772,.389*s],.149)
    k.dot(white,[.427,.784,.386*s],.141)
    k.dot(0x09774d,[.55,.742,.34*s],.113)
    k.bar(gold,[.55,.742,.34*s],[.64,.66,.27*s],.021,.9)
  }
}

// The whole team rides one joint, leaving the full-size reindeer free
// to meet the player's sleigh later. Joint 11 reels in the stardust on landing.
export function santa(k:Kit){
  const toys=new Kit(),parent=k.joint
  sleigh(toys)
  driver(toys)
  modelTeam(toys,radius)
  k.joint=4
  k.miniature(toys,-1,{fill:.84,simplify:false})
  const trail=new Kit()
  for(let j=0;j<68;j++){
    const t=j/68,a=(1.05+t*5.6)/radius,r=radius+.49*Math.sin(j*13)
    const p:V=[-r*Math.sin(a),.071+.47*Math.sin(j*7.3)-t*t,r*Math.cos(a)-radius]
    trail.dot(j%3?honey:cream,p,(1-t)*.043+.017,4.5-2*t)
    if(j%11===3)trail.part('spark',cream,p,[.116,.116,.13],[0,-a,.25],2.4)
  }
  k.joint=11
  k.miniature(trail,-1,{simplify:false})
  k.joint=parent
}

const scale=new Vector3(),attitude=new Euler()
export function poseSanta(k:Kit,x:number,z:number,progress:number){
  // A running start above the village. Ease the angular velocity to
  // zero at the foot of the railway so the runners settle on the snow.
  const left=Math.max(0,1-progress)
  const a=-.46-tau*1.43*(left<.27?left*left/.54:left-.135)
  const ease=(start:number,end:number)=>MathUtils.smoothstep(progress,start,end)
  const land=ease(.6,1)
  const height=14.15-2.95*ease(0,.73)
  const y=MathUtils.lerp(height,globe.deck+.341,land)
  // Clear the ridge on the last turn, then line up the curved team
  // along the high street between the cottages and the pond.
  const centre=-1.09+.55*ease(.66,.8)-1.51*ease(.835,.943)
  // Bank into the turn and let the team lead the dive. Level the
  // runners before reaching the cottages.
  const bank=-.16*(1-ease(.68,.86))
  const pitch=-.045-.095*ease(.58,.74)
  attitude.set(bank,a,pitch*(1-ease(.79,.93)),'YZX')
  k.joints[4].makeRotationFromEuler(attitude).setPosition(x+radius*Math.sin(a),y,z+centre+radius*Math.cos(a))
  k.joints[11].copy(k.joints[4]).scale(scale.setScalar(1-.999*ease(.6,.86)))
}
