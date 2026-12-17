import {Kit, matrix, origin, type V, aqua, gold, cream, pink, plum, navy, lemon} from './kit.ts'
import {tau, drive, rideX, rideZ} from './motion.ts'
import {figure} from './midway.ts'

const colors=[0xff388b,0x24dfe5,0xff9615]
const radius=6.12
const brass=0xf6b45d, enamel=0xa61f68
export function sizzler(k:Kit){
  k.zone=3
  k.local([rideX,0,rideZ],origin,()=>{
    k.part('disc',0x312442,[0,.115,0],[10.84,.23,10.84])
    k.part('disc',0x694766,[0,.25,0],[10.76,.065,10.76])
    const edge=(i:number,y:number):V=>[10.57*Math.sin(i*tau/40),y,10.57*Math.cos(i*tau/40)]
    for(let i=0;i<40;i++){
      if(i!==37&&i!==38) {
        k.bar(brass,edge(i,1.12),edge(i+1,1.12),.046,.19)
        k.bar(brass,edge(i,.62),edge(i+1,.62),.032)
      }
      if(i===38)continue
      if(i%2===0){
        k.bar(brass,edge(i,.25),edge(i,1.12),.044)
      }else{
        k.part('soft',enamel,edge(i,.77),[.29,1.08,.29],[0,i*tau/40,0])
        k.part('pole',brass,edge(i,1.33),[.187,.113,.187])
        k.dot(lemon,edge(i,1.48),.165,7,i*.88)
      }
    }
    k.part('drum',brass,[0,.41,0],[1.49,.23,1.49])
    k.part('taper',enamel,[0,1.59,0],[1.04,2.28,1.04])
    k.part('drum',navy,[0,2.46,0],[1.04,.32,1.04])
  })
  k.joint=1
  k.part('drum',enamel,[0,3.14,0],[1.09,1.24,1.09])
  k.part('cone',pink,[0,4.04,0],[1.17,.74,1.17])
  k.part('drum',gold,[0,3.75,0],[1.15,.12,1.15],origin,.27)
  k.dot(lemon,[0,4.46,0],.189,5)
  for(let j=0;j<18;j++){
    const a=tau*j/18
    for(let b=0;b<3;b++)
      k.dot(lemon,[1.1*Math.cos(a),2.83+.318*b,1.1*Math.sin(a)],.088,7,j*.72)
  }
  for(let i=0;i<3;i++){
    const c=colors[i]
    k.joint=1
    k.local(origin,[0,i*tau/3,0],()=>{
      k.part('soft',c,[3.56,3.17,0],[5.12,.48,.68])
      k.bar(brass,[1,2.59,0],[6,3,0],.099)
      for(let j=0;j<16;j++){
        for(const side of [-1,1]){
          k.dot(j%3?c:cream,[1.26+j*.289,3.419,side*.17],.089,8,j*.48)
          k.dot(c,[1.26+j*.289,3.17,side*.34],.089,6,j*.48)
        }
      }
    })
    k.joint=2+i
    k.part('drum',brass,[0,2.46,0],[.24,1.7,.24])
    k.part('drum',c,[0,1.69,0],[.48,.63,.48])
    k.part('drum',navy,[0,3.27,0],[.49,.45,.49])
    k.part('taper',c,[0,3.57,0],[.5,.23,.5])
    k.dot(cream,[0,3.83,0],.144,4)
    for(let j=0;j<4;j++) k.local(origin,[0,j*tau/4,0],()=>{
      k.part('soft',brass,[1.49,1.56,0],[2.98,.26,.3])
      k.local([2.85,1.64,0],[0,0,.09],()=>{
        k.part('round',c,[0,0,0],[1.59,.65,1.91])
        k.part('round',navy,[0,.24,0],[1.33,.31,1.69])
        k.part('round',c,[.61,.417,0],[.389,1.01,1.92])
        for(const s of [-1,1]){
          k.part('round',c,[0,.29,s*.835],[1.59,.65,.228],[0,0,.18])
          k.bar(brass,[-.6,.28,s*.703],[-.69,.788,s*.703],.043)
          for(let n=-2;n<=2;n++) k.dot(n%2?cream:c,[.234*n,.16,s*.956],.075,5,n+2)
        }
        k.bar(lemon,[-.69,.788,-.71],[-.69,.788,.71],.05)
        for(let n=-3;n<=3;n++)for(const y of [.18,.54])
          k.dot(y>.2?lemon:c,[.807,y,n*.226],.074,6,n+3)
        k.part('soft',c,[0,-.32,0],[1.2,.084,1.44],origin,2,-1,'downlight')
        figure(k,[-.06,.39,0],-Math.PI/2,i+j)
      })
    })
  }
  k.joint=0
}
// Dynamic marquee lamps live outside the static light bake. The same joint
// lets the comparison view retract them below the platform.
export function marquee(k:Kit){
  k.zone=8
  k.joint=11
  for(let i=0;i<144;i++){
    const a=tau*i/144
    k.dot(0xffffff,[rideX+10.69*Math.cos(a),.29,rideZ-10.69*Math.sin(a)],.091,6.8,a)
  }
  for(let i=0;i<36;i++){
    const a=tau*i/36
    k.dot(0xffffff,[rideX+1.5*Math.cos(a),.53,rideZ-1.5*Math.sin(a)],.083,4,a)
  }
  k.joint=0
  k.zone=0
}
export function turn(k:Kit,s:number){
  const {angle,rotor,power}=drive(s)
  poseRide(k,angle,rotor)
  return power
}
export function poseRide(k:Kit,angle:number,rotor=-3*angle){
  k.joints[1].copy(matrix([rideX,0,rideZ],[0,angle+.3,0]))
  for(let i=0;i<3;i++){
    const a=angle+.3+i*tau/3
    k.joints[i+2].copy(matrix([rideX+radius*Math.cos(a),0,rideZ-radius*Math.sin(a)],[0,rotor+i*tau/3,0]))
  }
}
