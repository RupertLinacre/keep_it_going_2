import {wheelHeight as hub} from './midway-layout.ts'
import * as T from 'three'
import {Kit,type V,origin,pink,lemon,cream,aqua,mint,gold,navy} from './kit.ts'
import {tau} from './motion.ts'
import {figure} from './midway.ts'

const radius=5.83,rotor=50,firstPod=51
const iris=0x7047e9,teal=0x0083a6,brass=0xff9441,ruby=0xec2151
const paints=[pink,gold,mint,iris,0xff5123,aqua,0xff50b5,0x468aff]
const count=paints.length
const axle:V=[tau/4,0,0]
const polar=(r:number,a:number,z:number):V=>[r*Math.sin(a),-r*Math.cos(a),z]

function station(k:Kit){
  k.part('soft',navy,[0,.18,0],[16.65,.36,8.1])
  k.part('soft',0x484178,[0,.383,0],[16.44,.086,7.94])
  k.part('soft',teal,[0,.25,3.99],[16.48,.26,.19],origin,.24)
  for(const s of [-1,1]){
    // Splay the legs across the two rail lanes. The low cross-ties
    // sit below the rails and the moving pods clear both train envelopes.
    for(const side of [-1,1]){
      const x=s*4.72,z=side*3.81
      const leg=(t:number,offset=0):V=>[x*(1-t)+s*offset,.95+(hub-.95)*t,z*(1-t)+side*2.26*t]
      k.part('soft',ruby,[x,.658,z],[1.33,.5,1.26])
      k.part('soft',gold,[x,.95,z],[1.16,.14,1.09])
      k.bar(teal,leg(0),leg(1),.25)
      k.bar(brass,leg(0,.53),leg(1,.53),.08,.36)
      for(let i=0;i<18;i++){
        k.bar(teal,leg(i/18),leg((i+.72)/18,.53),.06)
        if(side>0){
          const lamp=leg(i/18)
          lamp[2]+=.249
          k.dot(i%2?lemon:aqua,lamp,.106,5,i*tau/18)
        }
      }
    }
    k.bar(brass,[s*4.72,.535,-3.81],[s*4.72,.535,3.81],.085)
    for(let i=0;i<6;i++){
      const x=s*(1.8+i*1.23)
      k.bar(brass,[x,.4,3.73],[x,1.23,3.73],.05)
      k.dot(i%2?pink:lemon,[x,1.28,3.73],.109,5,i*tau/6)
    }
    for(const y of [.83,1.21])k.bar(gold,[s*1.8,y,3.73],[s*7.95,y,3.73],.039)
    k.spill([s*4.74,1.24,2.64],aqua,1.78)
  }
  k.bar(brass,[0,hub,-2.5],[0,hub,2.5],.36)
  k.part('drum',ruby,[0,hub,2.28],[1.16,.49,1.16],axle)
  k.part('drum',navy,[0,hub,2.56],[.94,.12,.94],axle)
  k.part('star',lemon,[0,hub,2.69],[.787,.787,.59],origin,2.32)
  for(let i=0;i<20;i++){
    const a=i*tau/20
    k.dot(i%2?lemon:cream,[1.045*Math.sin(a),hub+1.045*Math.cos(a),2.57],.093,6,a)
  }
}

// The truss sits behind the cars. Each gondola turns on its own cantilever
// shaft, leaving the front of the cabin clear of the spokes.
function rim(k:Kit){
  k.part('drum',teal,[0,0,-1.63],[1.28,.76,1.28],axle)
  const steps=count*6
  for(let i=0;i<steps;i++){
    const a=i*tau/steps,b=(i+1)*tau/steps
    const c=paints[Math.floor(i/6)]
    for(const r of [radius,radius-.59]){
      k.bar(r===radius?ruby:teal,polar(r,a,-1.53),polar(r,b,-1.53),.118)
      k.dot(r===radius?c:cream,polar(r,a,-1.397),.118,6,a)
    }
    k.bar(brass,polar(radius-.59*(i%2),a,-1.53),polar(radius-.59*(1-i%2),b,-1.53),.057,.21)
  }
  for(let i=0;i<count;i++){
    const a=i*tau/count,c=paints[i]
    k.bar(iris,polar(.66,a,-1.54),polar(radius,a,-1.54),.17)
    k.bar(gold,polar(1.21,a+.34,-1.75),polar(radius,a,-1.75),.076)
    k.bar(teal,polar(1.21,a-.34,-1.75),polar(radius,a,-1.75),.076)
    for(let j=0;j<11;j++){
      k.dot(j%3?c:lemon,polar(1.32+.335*j,a,-1.36),.115,6,j*tau/11)
    }
    k.bar(brass,polar(radius,a,-1.83),polar(radius,a,-.55),.22)
  }
}

function pod(k:Kit,i:number){
  const c=paints[i]
  k.part('drum',navy,[0,0,-.7],[.62,.26,.62],axle)
  k.part('round',c,[0,-.74,0],[2.39,.68,1.53])
  k.part('round',navy,[0,-.42,.04],[2.12,.22,1.22])
  k.part('round',c,[0,.064,-.49],[2.22,1.51,.42])
  k.part('soft',gold,[0,-.54,.756],[2.18,.094,.092],origin,.51)
  // High, brightly edged roll cage and deep coloured floor make the
  // orientation legible even when a car is hanging upside down.
  for(const s of [-1,1]){
    figure(k,[s*.459,-.32,.135],-.09*s,2*i+(s>0?1:0))
    k.part('soft',c,[s*1.087,-.26,.065],[.231,.774,1.29])
    k.bar(gold,[s*.998,-.15,.662],[s*1.09,.02,-.13],.074)
    k.bar(teal,[s*1.08,-.33,-.23],[s*1.11,.78,-.23],.095)
    k.bar(teal,[s*1.11,.78,-.23],[s*.72,1.22,-.23],.095)
    k.dot(lemon,[s*1.11,.78,-.135],.113,5,i*.67)
    k.dot(cream,[s*1.107,-.15,.71],.094,5,i*.67)
  }
  k.bar(cream,[-1.06,.045,.688],[1.06,.045,.688],.061,.4)
  k.part('soft',c,[0,1.22,-.23],[1.66,.17,.61])
  k.part('star',lemon,[0,-.807,.78],[.208,.208,.22],origin,1.54)
  for(let j=-3;j<=3;j++){
    if(j)k.dot(j%2?cream:c,[j*.302,-.807,.78],.097,6,(j+3)*tau/7)
    k.dot(j%2?c:lemon,[j*.222,1.222,.092],.078,5,(j+3)*tau/7)
  }
  k.spill([0,-1.25,0],c,1.34)
  k.spill([0,.51,.94],0xffce94,.57)
}

export function wheel(k:Kit,x:number,z:number){
  k.zone=14
  k.local([x,0,z],origin,()=>station(k))
  k.joint=rotor
  rim(k)
  for(let i=0;i<count;i++){
    k.joint=firstPod+i
    pod(k,i)
  }
  k.zone=k.joint=0
}

// Leave a tenth of the drive on either side for spin-up and braking.
// In between, the first pod follows the train from pull-up to pull-out.
export function wheelProgress(d:number,entry:number,exit:number){
  return T.MathUtils.clamp(.1+.8*(d-entry)/(exit-entry),0,1)
}
export function wheelTurn(t:number,continuous=false){
  const ramp=(v:number)=>v<0?0:v<.2?25*v*v*v*(1-2.5*v):v-.1
  return continuous?(ramp(t)/.8)%1:(ramp(t)-ramp(t-.8))/.8
}
export function poseWheel(k:Kit,x:number,z:number,t:number,continuous=false){
  const u=wheelTurn(t,continuous)
  const angle=tau*u
  k.joints[rotor].makeRotationZ(angle).setPosition(x,hub,z)
  for(let i=0;i<count;i++){
    const a=angle+i*tau/count
    // Stagger the half rolls and hold inverted for part of the orbit.
    // Neighbours tumble in opposite directions, then settle upright.
    const start=.045+.073*((i*3+3)%count)
    const v=u-start
    const roll=Math.PI*(T.MathUtils.smoothstep(v,0,.17)+T.MathUtils.smoothstep(v,.24,.42))
    const sway=.35*Math.sin(a*3+i)*Math.sin(Math.PI*u)**2
    k.joints[firstPod+i].makeRotationZ((i%2?roll:-roll)+sway)
      .setPosition(x+radius*Math.sin(a),hub-radius*Math.cos(a),z)
  }
}
