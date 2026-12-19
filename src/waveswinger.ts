import * as T from 'three'
import {Kit,type V,origin,gold,navy,cream,aqua,lemon,pink,matrix} from './kit.ts'
import {swingClimb} from './midway-layout.ts'
import {tau,fair} from './motion.ts'
import {figure} from './midway.ts'

// Adjacent to the outside turn of the helix. The two passes at different
// heights give the chairs time to reach full extension before slowing.
export const swingX=-31.9,swingZ=-7.7
const plum=0x63349a,jade=0x00ae9d,coral=0xff475a,brass=0xf69729
const polar=(r:number,y:number,a:number):V=>[r*Math.sin(a),y,r*Math.cos(a)]
const colors=[pink,aqua,lemon,0xb67aff,0x22ffbb]
export function swingBase(k:Kit){
  k.zone=9
  k.local([swingX,0,swingZ],origin,()=>{
    k.part('disc',navy,[0,.13,0],[7.16,.26,7.16])
    k.part('disc',0x435183,[0,.272,0],[7.02,.046,7.02])
    k.part('disc',0x37315e,[0,.303,0],[5.16,.024,5.16])
    k.ring(brass,[0,.309,0],5.15,.054,.22)
    k.ring(gold,[0,.291,0],7.04,.071,.33,96)
    k.part('drum',plum,[0,.51,0],[1.87,.43,1.87])
    k.part('taper',jade,[0,1.29,0],[1.49,1.26,1.49])
    k.part('drum',brass,[0,1.98,0],[.97,.21,.97])
    k.part('pole',coral,[0,3.84,0],[.68,4.08,.68])
    for(let j=0;j<12;j++){
      const a=tau*j/12
      k.bar(j%2?cream:brass,polar(.676,2.07,a),polar(.676,5.69,a),.073,.36)
      k.part('star',gold,polar(1.292,1.23,a),[.234,.234,.28],[-.423,a,0],1.18)
    }
    for(let i=0;i<96;i++){
      const a=tau*i/96
      k.dot(i%2?cream:colors[Math.floor(i/4)%5],polar(6.92,.35,a),.084,4.2,a)
      if(i%4===0){
        k.bar(brass,polar(7.09,.18,a),polar(7.09,.92,a),.048)
        k.dot(i%8?lemon:aqua,polar(7.09,.99,a),.106,4.2,a)
        if(i!==4)k.bar(brass,polar(7.09,.84,a),polar(7.09,.84,a+tau/24),.038)
      }
    }
  })
  k.zone=0
}

export const seats=10,chain=4.66,arm=3.41
const roof=new T.CylinderGeometry(.14,1,1,3,1,true,0,tau/20)
export function waveswinger(k:Kit){
  k.zone=9
  k.joint=12
  // Sliding upper shaft stays inside the fixed mast during the lift.
  k.part('drum',brass,[0,-.91,0],[.49,1.93,.49],origin,.22)
  k.part('taper',jade,[0,-.34,0],[.976,.67,.976],[0,0,Math.PI],.27)
  k.part('drum',plum,[0,.36,0],[4.05,.74,4.05])
  k.part('drum',jade,[0,-.04,0],[3.98,.15,3.98])
  k.part('drum',gold,[0,.765,0],[4.16,.109,4.16],origin,.48)
  k.part('drum',gold,[0,.023,0],[4.1,.094,4.1],origin,.47)
  k.part('drum',jade,[0,2.28,0],[.66,.415,.66])
  k.part('cone',coral,[0,2.84,0],[.78,.81,.78])
  k.bar(brass,[0,3,0],[0,3.74,0],.065)
  k.dot(lemon,[0,3.39,0],.155,6)
  for(const a of [0,Math.PI/2]) k.part('star',gold,[0,3.91,0],[.61,.61,.55],[0,a,0],2.45)
  k.spill([0,2.94,0],0xff8542,1.99)
  for(let i=0;i<20;i++){
    const a=tau*i/20
    k.part(roof,i%2?cream:i%4?coral:jade,[0,1.51,0],[4.15,1.46,4.15],[0,a,0])
    k.bar(brass,polar(4.15,.781,a),polar(.59,2.25,a),.036,.47)
    k.local(origin,[0,a+tau/40,0],()=>{
      const color=colors[i%5]
      k.part('soft',i%2?jade:coral,[0,.387,4.012],[1.19,.62,.161])
      k.part('bead',i%2?jade:coral,[0,.11,4.009],[.603,.33,.084])
      k.part('star',lemon,[0,.394,4.119],[.226,.226,.382],origin,1.75)
      for(const side of [-1,1])k.dot(color,[side*.444,.38,4.135],.088,6,a*3)
      for(let j=-2;j<=2;j++)k.dot(j%2?lemon:color,[.234*j,-.185+.042*j*j,4.07],.077,6.2,a*3+j*.32+1)
      for(let j=0;j<4;j++)k.dot(cream,[(j-1.5)*.309,.782,4.14],.071,5,a*3+j*.23)
      k.bar(brass,[0,-.14,.48],[0,-.14,3.78],.055)
      if(i%2===0)k.spill([0,-.55,2.94],color,1.74)
    })
  }
  for(let i=0;i<seats;i++){
    k.joint=13+i
    const c=colors[i%5]
    for(const s of [-1,1]){
      k.dot(brass,[0,0,.46*s],.113)
      k.bar(cream,[0,0,.46*s],[0,-chain,.46*s],.027,.32)
      k.bar(gold,[0,-chain+.82,.46*s],[.41,-chain,.46*s],.029,.28)
      for(let j=1;j<=4;j++)k.dot(c,[0,-j*.914,.46*s],.057,4.5,j*1.18+i*.62)
    }
    k.local([0,-chain,0],origin,()=>{
      k.part('round',c,origin,[1.1,.229,1.13])
      k.part('soft',c,[-.479,.371,0],[.205,.872,1.09],[0,0,.09])
      k.part('star',cream,[-.625,.421,0],[.247,.247,.38],[0,-Math.PI/2,0],2.2)
      k.bar(gold,[.416,.35,-.46],[.416,.35,.46],.04,.7)
      for(const s of [-1,1]){
        k.bar(c,[-.411,.32,s*.459],[.416,.35,s*.459],.072,.72)
        for(let j=-1;j<=1;j++)k.dot(lemon,[j*.36,0,.56*s],.078,5,i+j+2)
      }
      k.spill([0,-.27,0],c,1.87,'downlight')
      figure(k,[.043,.118,0],Math.PI/2,i)
    })
  }
  k.zone=k.joint=0
}

const smooth=(x:number)=>x<=0?0:x>=1?1:x*x*(3-2*x)
// Integral of a smooth clutch. Two turns return every seat to its dock.
// The track's signed distance wraps halfway through this ride's pass.
export function swingDrive(distance:number,driveSpeed?:number){
  const d=distance<0?distance+fair.length:distance
  const ramp=(x:number)=>x<=0?0:x>=19?x-9.5:x*(x/19)**2*(1-x/38)
  const engagement=smooth((d-66)/19)-smooth((d-139)/19)
  const angle=tau*2*(ramp(d-66)-ramp(d-139))/73
  const power=smooth((d-60)/17)*smooth((161-d)/15)
  const speed=driveSpeed??Math.sqrt(116-7.8*(fair.point(d-5).y+2*fair.point(d).y+fair.point(d+5).y)*.25)
  const omega=engagement*tau*2/73*speed
  const follow=smooth((d-46)/42)*smooth((171-d)/30)
  return {angle,power,tilt:chairTilt(omega),engagement,follow}
}

function chairTilt(omega:number){
  // Conical pendulum equilibrium, including the expanding radius. Average
  // the train speed over the turn to keep the suspended mass from snapping.
  let tilt=0
  for(let i=0;i<7;i++)tilt=Math.atan(omega*omega*(arm+chain*Math.sin(tilt))/19)
  return tilt
}
// Four turns of the chairs during two turns of the train. Run up and
// coast down for a quarter turn each, then gear the shaft to rail distance.
export function spiralDrive(d:number,speed:number,entry:number,exit:number,continuous=false){
  const turns=2*swingClimb.turns,rate=continuous?1/37:(turns-.5)/(exit-entry)
  const ramp=.5/rate
  const gap=continuous?d-entry:Math.min(d-entry,exit-d)
  const v=Math.max(0,Math.min(1,1+gap/ramp))
  const engagement=smooth(v)
  const angle=tau*(gap>=0?.25+(d-entry)*rate:
    d<entry?.5*v**3*(1-.5*v):turns-.5*v**3*(1-.5*v))
  const power=smooth((gap+ramp+7)/15)
  return {angle,power,tilt:chairTilt(tau*rate*speed*engagement),engagement,follow:0}
}

export function poseSwing(k:Kit,{angle,power,tilt,engagement}:ReturnType<typeof swingDrive>){
  const canopy=k.joints[12]
  const wave=.104*engagement
  canopy.makeRotationFromEuler(new T.Euler(wave*Math.cos(angle),0,wave*Math.sin(angle)))
    .multiply(matrix(origin,[0,angle,0])).setPosition(swingX,5.92+power*1.21,swingZ)
  const anchor=new T.Vector3()
  for(let i=0;i<seats;i++){
    const a=tau*i/seats
    anchor.set(...polar(arm,0,a)).applyMatrix4(canopy)
    const swing=tilt*(1+.061*Math.sin(a+2*angle))
    const lag=-.074*engagement-.058*Math.sin(a+angle)*engagement
    k.joints[13+i].makeRotationFromEuler(new T.Euler(-swing,a+angle,lag,'YXZ')).setPosition(anchor)
  }
}
