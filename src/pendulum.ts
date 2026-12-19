import {Kit,type V,origin,navy,blue,aqua,pink,lemon,cream,gold} from './kit.ts'
import {tau} from './motion.ts'
import {figure} from './midway.ts'

const height=10.05, length=8.05
const ruby=0xc02658, cobalt=0x3450ad, brass=0xf29a38
const rainbow=[aqua,0x56ffab,lemon,0xff7d49,pink,0xbc70ff]
const axle:V=[tau/4,0,0]

function frame(k:Kit){
  k.part('soft',navy,[0,.12,0],[19.6,.24,12.2])
  k.part('soft',0x55406a,[0,.25,0],[19.45,.10,12.06])
  k.part('drum',0x382850,[0,.30,0],[3.72,.035,3.72])
  k.ring(brass,[0,.325,0],3.67,.033,.33,40)
  k.part('star',ruby,[0,.33,0],[3.08,3.08,.045],[-tau/4,0,0])
  for(const side of [-1,1]){
    // Keep the loading gate under the middle of the ride open.
    for(let i=-4;i<=4;i++){
      if(!i&&side===1)continue
      const x=i*2.25,z=5.5*side
      k.bar(brass,[x,.28,z],[x,1.04,z],.056)
      k.dot(lemon,[x,1.09,z],.107,5,(i+4)*tau/9)
      if(i<4&&(i!==-1||side===-1))
        for(const h of [.61,.98])k.bar(brass,[x,h,z],[x+2.25,h,z],.034,.23)
    }
    for(const h of [.61,.98])k.bar(brass,[9*side,h,-5.5],[9*side,h,5.5],.04)
    for(const d of [-2.75,0,2.75])k.bar(brass,[9*side,.28,d],[9*side,.99,d],.054)
    const z=side*4.21
    for(const sign of [-1,1]){
      const x=sign*5.52
      k.part('soft',navy,[x,.55,z],[1.67,.49,1.53])
      k.part('soft',brass,[x,.81,z],[1.41,.18,1.31])
      const span=Math.hypot(x,height-.72)
      k.local([x,.72,z],[0,0,Math.atan2(x,height-.72)],()=>{
        k.part('soft',cobalt,[0,span/2,0],[.57,span,.57])
        k.bar(blue,[sign*.66,0,0],[sign*.66,span-.71,0],.092)
        for(let j=0;j<12;j++){
          const h=.24+j*.84
          k.bar(cobalt,[sign*.23,h,0],[sign*.66,h+.37,0],.059)
          k.bar(cobalt,[sign*.66,h+.37,0],[sign*.23,h+.84,0],.059)
        }
        for(const h of [.97,span-.92])
          k.part('soft',ruby,[sign*.19,h,0],[1.13,.52,.66])
        for(let i=0;i<24;i++){
          const phase=i*tau/24
          k.dot(rainbow[Math.floor(i/4)],[0,1.39+i*.372,.314],.114,side>0?6:4,phase)
        }
      })
      k.spill([x,1,z+side*.84],0xff974b,1.44)
    }
    k.part('drum',brass,[0,height,z],[.98,1.04,.98],axle)
    k.part('drum',ruby,[0,height,z+.54],[.86,.13,.86],axle)
    k.part('star',lemon,[0,height,z+.65],[.56,.56,.6],origin,2.1)
    for(let i=0;i<12;i++){
      const a=i*tau/12
      k.dot(cream,[.746*Math.sin(a),height+.746*Math.cos(a),z+.63],.087,5,a)
    }
  }
  k.part('pole',navy,[0,height,0],[.29,8.44,.29],axle)
}

function boom(k:Kit){
  k.part('drum',ruby,origin,[.87,1.61,.87],axle)
  k.part('soft',ruby,[0,-3.07,0],[.94,5.76,.85])
  for(const s of [-1,1]){
    k.bar(brass,[s*.46,-.5,0],[s*.46,-5.65,0],.091,.34)
    k.part('drum',gold,[0,0,s*.82],[.64,.12,.64],axle)
    for(let j=0;j<18;j++){
      const c=rainbow[Math.floor(j/3)]
      k.dot(c,[s*.287,-.85-j*.27,.44],.096,8,j*tau/18)
      k.dot(c,[s*.49,-.85-j*.27,.17],.086,6,j*tau/18)
    }
  }
  k.part('drum',brass,[0,-5.69,0],[.72,.22,.72])
  k.part('taper',ruby,[0,-6.04,0],[.94,.61,.94])
}

// The spider and its twelve seats rotate together about the boom's local Y.
function gondola(k:Kit){
  k.part('drum',navy,[0,1.61,0],[.88,.35,.88])
  k.part('drum',brass,[0,1.37,0],[.81,.14,.81])
  k.ring(brass,[0,-.21,0],2.45,.133,.3,24)
  k.ring(ruby,[0,.42,0],2.23,.138,0,24)
  for(let i=0;i<12;i++){
    const a=i*tau/12, c=i%4<2?pink:aqua
    k.local(origin,[0,a,0],()=>{
      if(i%2===0){
        k.bar(ruby,[0,1.59,.55],[0,-.22,2.45],.175)
        for(let j=0;j<5;j++)
          k.dot(c,[0,1.53-j*.204,.88+j*.217],.094,7,a+j*.22)
        k.spill([0,-.61,2.45],c,1.48,'downlight')
      }
      k.part('round',c,[0,-.12,2.66],[1.19,.42,.97])
      k.part('round',c,[0,.42,2.27],[1.13,1.21,.28],[.07,0,0])
      k.part('soft',navy,[0,.087,2.72],[.94,.14,.77])
      figure(k,[0,.15,2.74],0,i)
      for(const s of [-1,1])
        k.bar(brass,[s*.411,.62,2.36],[s*.411,.44,3.097],.052)
      k.bar(gold,[-.411,.44,3.097],[.411,.44,3.097],.05,.42)
      for(let j=-2;j<=2;j++){
        const phase=a+(j+2)*tau/60
        k.dot(j%2?cream:c,[j*.218,-.12,3.145],.088,7,phase)
      }
      k.dot(lemon,[0,-.338,2.79],.119,5,a)
    })
  }
}

export function pendulum(k:Kit){
  k.zone=10
  k.joint=28
  frame(k)
  k.joint=29
  boom(k)
  k.joint=30
  gondola(k)
  k.zone=k.joint=0
}

export function posePendulum(k:Kit,x:number,z:number,t:number,continuous=false){
  // Drive both motions from distance. Ease into the outer swings and spin
  // through two complete turns, docking at the same pose on every pass.
  const u=continuous?t:Math.min(1,Math.max(0,t))
  const ramp=Math.min(1,(continuous?u:Math.min(u,1-u))/.34)
  const angle=1.64*ramp*ramp*(3-2*ramp)*Math.cos(2*tau*u)
  const spin=continuous?2*tau*(u<.2?2.5*u*u:u-.1):2*(tau*u-Math.sin(tau*u))
  k.joints[28].makeTranslation(x,0,z)
  k.joints[29].makeRotationZ(angle).setPosition(x,height,z)
  k.joints[30].makeRotationY(spin).setPosition(0,-length,0).premultiply(k.joints[29])
}
