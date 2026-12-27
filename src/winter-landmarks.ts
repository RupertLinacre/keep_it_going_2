import * as T from 'three'
import {clockSite,clockTower,midnight,poseClock} from './clock-tower.ts'
import {house,type House} from './village-houses.ts'
import {person} from './snow-lanes.ts'
import {christmasTrain} from './sleigh.ts'
import {cars} from './train.ts'
import {santa,poseSanta} from './santa.ts'
import {Kit,cream,gold,lemon,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import * as village from './lapland.ts'
import {tau} from './motion.ts'
import {globe} from './tour.ts'

const snow=0xeff8ff,cranberry=0xac1d37,brass=0xe99b39
// Negative phases below -1 are distance cues in the village light zone.
// Reserve a separate band for the globe, which comes after the ice.
export const frostPhase=(distance:number)=>-32-distance
export const glassPhase=(distance:number)=>-96-distance

function casework(k:Kit){
  // Turned lacquer base with brass mouldings, star inlays and footlights.
  k.part('disc',cranberry,[0,.96,0],[8.06,1.77,8.06])
  for(const [r,y,h] of [[8.43,.14,.28],[8.25,.41,.26],[8.32,1.6,.19],[8.49,1.79,.22]]){
    k.part('disc',brass,[0,y,0],[r,h,r],origin,.22)
  }
  k.part('disc',0x8ab4e9,[0,1.945,0],[8.39,.21,8.39])
  for(let j=0;j<48;j++){
    const a=tau*j/48,phase=glassPhase(-6*Math.sin(a))
    k.local(origin,[0,a,0],()=>{
      if(j%2===0)k.part('star',gold,[0,1,8.09],[.43,.43,.51],origin,2.7,phase)
      else k.dot(lemon,[0,1,8.12],.125,5,phase)
      k.dot(j%3?cream:0xff5554,[0,1.83,8.44],.088,4,phase)
    })
  }
  // Gold collars follow the intersection of each tunnel with the sphere.
  for(const side of [-1,1]){
    const at=(i:number):V=>{
      const a=tau*i/40
      const y=globe.railY+globe.portalHeight+globe.portalRadius*Math.sin(a)
      const z=globe.railZ+globe.portalRadius*Math.cos(a)
      return [side*Math.sqrt(globe.radius**2-(y-globe.y)**2-z*z),y,z]
    }
    for(let i=0;i<40;i++){
      k.bar(i%4<2?brass:cranberry,at(i),at(i+1),globe.trim,.24)
      if(i%2===0)k.dot(0xffcb54,at(i),.153,5,glassPhase(-side*8))
    }
  }
}

// All heights in the miniature are relative to the snowy deck.
const tiny=.5
const modelScale=new T.Vector3().setScalar(tiny)
const squareZ=-3.06,platform=3.63,trackY=platform+1.53*tiny,railRadius=2.64
const pondZ=4.88,pondX=-.15
const slope=new T.CylinderGeometry(.21,1,1,32)
const drift=new T.SphereGeometry(1,24,10,0,tau,0,Math.PI/2)

function railway(k:Kit){
  const radius=railRadius
  const at=(a:number,r:number,y:number):V=>[r*Math.sin(a),y,r*Math.cos(a)]
  for(const r of [radius-.114,radius+.114])k.ring(brass,[0,0,0],r,.041,.43,80)
  k.ring(cranberry,[0,-.156,0],radius,.086,.15,80)
  for(let i=0;i<80;i++){
    const a=tau*i/80
    k.bar(0xad5230,at(a,radius-.19,-.061),at(a,radius+.19,-.061),.027)
    if(i%2===0)k.dot(i%4?lemon:0xff3b2f,at(a,radius+.16,-.093),.059,4)
    if(i%5)continue
    const top=at(a,radius,-.19)
    if(i)k.bar(0x63394b,at(a,radius,-4.4),top,.044)
    k.bar(brass,at(a,radius,-.79),at(a+tau/40,radius,-.18),.034,.26)
  }
}

function iceRink(k:Kit){
  k.part('disc',0x0471eb,[0,.064,0],[1.93,.09,1.26],origin,1.45)
  for(let i=0;i<32;i++){
    const a=i*tau/32
    k.part('bead',snow,[1.91*Math.sin(a),.09,1.25*Math.cos(a)],[.23,.13,.21])
  }
  for(let j=0;j<3;j++){
    const at=(i:number):V=>[(1.41-.09*j)*Math.sin(i*.14+2*j),.115,(.69+.067*j)*Math.cos(i*.14+2*j)]
    for(let i=0;i<15;i++)k.bar(0x97fcff,at(i),at(i+1),.014,1.6)
  }
}

// The upper square sits on a ridge above two streets of shops. The
// full-size train crosses the gap between the bakery and the lower pond.
function hillside(k:Kit){
  function hut(x:number,y:number,z:number,yaw:number,size:number,c:number,style:House){
    k.local([x,y,z],[0,yaw,0],()=>{
      const w=size*tiny
      if(y>0)k.part('box',snow,[0,-y*.5,0],[w*6,y,w*5.3])
      house(k,null,0,0,0,w,c,style)
    })
  }
  function pine(x:number,y:number,z:number,h:number,lights?:number){
    k.local([x,y,z],origin,()=>{
      k.base.scale(modelScale)
      village.tree(k,null,0,0,h,lights!==undefined,lights)
    })
  }
  // Taper the central slope to meet the staircase along its front edge.
  k.part(slope,snow,[0,1.73,-2.57],[5.84,3.46,3.93])
  for(const s of [-1,1]){
    k.part(drift,snow,[s*3.74,0,-2.92],[2.83,2.97,2.81])
    k.part(drift,snow,[s*3.09,0,-4.16],[2.42,4.32,2.18])
    k.part(drift,snow,[s*4.86,0,-1.38],[2.21,1.63,2.58])
    for(const [x,y,z,h,lit] of [[1.51,2.95,-4.58,5.2],[2.36,3.9,-4.73,6.37,1],[3.15,3.92,-5.1,4.64],
      [3.81,3.32,-4.89,5.08],[4.56,2.27,-4.14,5.5,0],[5.4,1.84,-3.37,4.4],[5.93,1.19,-2.66,3.75],
      [6.46,.48,-1.56,4.14],[6.58,.5,-.58,2.81],[5.93,.68,.29,3.53],[.79,2.01,-.4,3.14,4],
      [4.73,0,4.22,3.38],[5.36,0,3.56,2.22],[2.98,0,5.29,2.4],[1.81,0,5.93,1.47]] as const){
      pine(s*x,y,z,h,lit)
    }
  }
  hut(-2.34,3.95,-3.46,.31,.415,0xaa303d,'inn')
  hut(2.36,3.97,-3.58,-.23,.41,0x1b887e,'gable')
  hut(-3.7,3.68,-3.21,.18,.37,0x187976,'cottage')
  hut(3.67,3.64,-3.13,-.38,.39,0xd63437,'bakery')
  hut(-4.98,2.73,-2.17,.46,.35,0xac3741,'gable')
  hut(4.99,2.69,-2.32,-.41,.36,0x147468,'inn')
  hut(-2.24,3.24,-1.89,.32,.39,0x177475,'toys')
  hut(2.2,3.25,-1.82,-.22,.394,0xc4393d,'bakery')
  hut(-3.64,2.49,-1.37,.33,.42,0xb93834,'inn')
  hut(3.69,2.42,-1.29,-.19,.38,0x1e697c,'gable')
  hut(-1.69,1.38,.11,.14,.37,0xb6343b,'bakery')
  hut(1.72,1.38,.08,-.23,.388,0x137972,'toys')
  hut(-3.03,.58,.55,.22,.38,0x10766f,'cottage')
  hut(3.11,.62,.47,-.27,.399,0xaf3142,'inn')
  hut(-5.24,1.33,-.02,.48,.38,0xd53135,'toys')
  pine(5.22,1.29,-.36,5.54,4)
  for(const s of [-1,1]){
    // Festoon lamps run down both sides of the high street.
    const wire=(j:number):V=>[s*(1.01+j*.286),2.91-.106*j-.38*Math.sin(j*Math.PI/7),.84]
    for(let i=0;i<=14;i++){
      const p=wire(i)
      if(i)k.bar(0x552140,wire(i-1),p,.015)
      if(i%7===0)k.bar(brass,[p[0],0,p[2]],p,.034)
      k.dot(i%3?lemon:0xff331b,p,.047,4)
      if(i%7===3)k.part('star',gold,[p[0],p[1]-.16,p[2]],[.102,.102,.11],origin,3)
    }
    pine(s*4.29,1.13,.19,4.67,0)
    pine(s*1.04,0,1.29,2.21)
    pine(s*2.14,0,4.77,2.56,4)
    hut(s*3.62,0,4.17,-s*.33,.336,s<0?0xb33247:0x248584,'cottage')
    hut(s*1.59,0,4.02,-s*.25,.289,s>0?0xc83738:0x2b7564,'cottage')
    k.local([s*2.71,0,4.02],origin,()=>{
      k.base.scale(new T.Vector3().setScalar(.29))
      village.snowman(k,null,0,0)
    })
  }
  // A snowy staircase links the two halves of the square.
  k.part('disc',snow,[0,platform/2,squareZ],[1.28,platform,1.28])
  for(let j=0;j<24;j++){
    const y=(j+1)*platform/24,z=1.48-j*.144
    k.part('box',0x9b5c43,[0,y-.21,z],[.84,.418,.16])
    k.part('box',snow,[0,y-.022,z],[.87,.049,.17])
    if(j%2===0)for(const s of [-1,1]){
      k.bar(brass,[s*.47,y-.25,z],[s*.47,y+.24,z],.033)
      k.dot(0xffba38,[s*.47,y+.26,z],.066,4)
    }
  }
  k.local([0,trackY,squareZ],origin,()=>{
    k.base.scale(modelScale)
    railway(k)
  })
  k.local([pondX,0,pondZ],origin,()=>{
    k.base.scale(modelScale)
    iceRink(k)
  })
}

export function snowGlobe(k:Kit,map:Lightmap){
  const x=globe.x-map.offset.x,z=globe.z-map.offset.z
  const town=new Kit(),clock=new Kit()
  hillside(town)
  clockTower(clock)
  poseClock(clock,0,0,midnight)
  map.occlude(x,z,11,.88)
  k.local([x,0,z],origin,()=>{
    casework(k)
    k.local([0,globe.deck,0],origin,()=>{
      k.miniature(town,glassPhase(-12))
      k.local([0,platform,squareZ],[0,.31,0],()=>{
        k.base.scale(new T.Vector3().setScalar(.574*tiny))
        k.local([-clockSite.x,0,-clockSite.z],origin,()=>k.miniature(clock,glassPhase(-8)))
      })
      for(const side of [-1,1]){
        k.dot(0xffa647,[side*3.74,2.94,-.87],.082,4,glassPhase(-11))
        k.dot(0x5fbaff,[side*2.36,5.83,-4.33],.091,4,glassPhase(-9))
        k.dot(0xffbf53,[side*2.27,3.55,-1.35],.074,4,glassPhase(-8))
        k.dot(0xffac48,[side*1.55,1.76,.57],.08,4,glassPhase(-10))
        k.dot(0x59eaff,[pondX+side*.77,.084,pondZ],.071,4,glassPhase(-10))
      }
      k.dot(0xffbe42,[0,platform+5.18,squareZ+.09],.095,6,glassPhase(-6))
    })
  })
  movingToys(k)
  santa(k)
}

// All five coaches ride the same circle. Pose them relative to its
// centre once, then drive the whole train with a single rotation.
function movingToys(k:Kit){
  const train=new Kit(),parent=k.joint
  christmasTrain(train)
  const trackR=railRadius*tiny,size=.312*tiny,carScale=new T.Vector3().setScalar(size)
  for(let i=0;i<cars.length;i++){
    const a=(i-(cars.length-1)/2)*2.55*size/trackR
    train.joints[5+i].makeRotationY(a+Math.PI).scale(carScale)
      .setPosition(trackR*Math.sin(a),0,trackR*Math.cos(a))
  }
  k.joint=1
  k.miniature(train,glassPhase(-9))
  for(let i=0;i<2;i++){
    const skater=new Kit()
    person(skater,i?0x11875b:cranberry,i?cranberry:gold,true)
    k.joint=2+i
    k.miniature(skater,-1)
  }
  k.joint=parent
}

// Ride joints 1–4 are free in Lapland. Use the same distance clock
// as the large sleigh so pausing, rewinding and boosting stay in sync.
const skaterScale=new T.Vector3().setScalar(.41*tiny)
export function poseVillage(k:Kit,dx:number,dz:number,metres:number){
  const x=dx+globe.x,z=dz+globe.z
  poseSanta(k,x,z,metres)
  k.joints[1].makeRotationY(-tau*metres/28).setPosition(x,globe.deck+trackY,z+squareZ)
  for(let i=0;i<2;i++){
    const a=metres*.28+i*Math.PI
    k.joints[2+i].makeRotationY(Math.atan2(1.28*Math.cos(a),-.79*Math.sin(a))).scale(skaterScale)
      .setPosition(x+pondX+1.28*tiny*Math.sin(a),globe.deck+.115*tiny,z+pondZ+.79*tiny*Math.cos(a))
  }
}
