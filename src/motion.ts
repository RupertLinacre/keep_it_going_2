import {CatmullRomCurve3,Vector3} from 'three'
export const tau=2*Math.PI
export const rideX=8, rideZ=-9
export const helixX=-16, helixZ=-8
// The front straight, return bend, lift and descending helix are successive
// sections of a single periodic centreline. Position zero is opposite the ride.
const controls=[
  [8,2.35,7.3],[12,1.18,7.8],[17,3.28,7.6],[21,2.5,6.5],
  [24,1.34,3],[25,1.87,-2],[24,4.7,-8],[23,5.6,-14],
  [20,3.9,-20],[14,2.6,-23],[7,1.3,-24],[1,2.9,-23],
  [-5,6.9,-19],[-11.9,10.1,-15.6],
]
for(let i=0;i<=36;i++){
  const a=tau*i/24
  controls.push([helixX-7*Math.sin(a),10.65-i*.218,helixZ-7*Math.cos(a)])
}
controls.push([-12.6,2.25,-.4],[-10,1.47,2.3],[-7,1.12,6],
  [-3,3.5,8.3],[.8,2.74,8.8],[4,1.38,8])
// The second railway climbs around the village tree and returns along a
// high ridge, then follows the lamps back to the houses.
const snowKnots=[
  [0,1.39,6.4],[4,1.92,5.2],[8,1.31,1.1],[10.7,1.68,-.73]
]
for(let i=0;i<=36;i++){
  const a=tau*i/24
  snowKnots.push([13+7*Math.sin(a),1.91+i*.216,-8+7*Math.cos(a)])
}
snowKnots.push([9.8,9.8,-15.72],[5,8.1,-19.67],[-2,4.1,-22.2],
  [-9,2.2,-21.5],[-15,3.45,-20],[-21,4.9,-17.7],[-24,3.81,-13],
  [-23,1.4,-7.5],[-20,1.25,-2.4],[-17,2.3,2.4],[-13,1.11,5.6],
  [-9,1.64,6.2],[-4,2.77,7.62])
function circuit(knots:number[][],cx:number){
  const curve=new CatmullRomCurve3(knots.map(([x,y,z])=>new Vector3(x,y,z)),true)
  curve.arcLengthDivisions=6000
  const length=curve.getLength()
  const wrap=(s:number)=>s-length*Math.floor(s/length+.5)
  const point=(s:number)=>curve.getPointAt(s/length-Math.floor(s/length))

  function frame(s:number){
    const p=point(s), t=point(s+.02).sub(point(s-.02)).normalize()
    const yaw=Math.atan2(-t.z,t.x), pitch=Math.asin(t.y)
    const right=new Vector3(Math.sin(yaw),0,Math.cos(yaw))
    const up=right.clone().cross(t)
    return {p,t,yaw,pitch,right,up}
  }

  const start=-21
  const steps=4096, ds=length/steps, times=[0]
  for(let i=1;i<=steps;i++){
    const v=Math.sqrt(116-7.8*point(start+(i-.5)*ds).y)
    times.push(times[i-1]+ds/v)
  }
  const duration=times[steps]
  function position(time:number){
    const t=time-duration*Math.floor(time/duration)
    let i=0,j=steps
    while(j-i>1){
      const m=(i+j)>>1
      if(times[m]<=t)i=m
      else j=m
    }
    return wrap((i+(t-times[i])/(times[j]-times[i]))*ds+start)
  }
  return {length,wrap,point,frame,duration,position,cx}
}
export const fair=circuit(controls,helixX)
export const winter=circuit(snowKnots,13)
export type Course=typeof fair
export const {length,wrap,point,frame,duration,position}=fair
const smooth=(t:number)=>t<=0?0:t>=1?1:t*t*(3-2*t)
// Integrate the clutch engagement over distance. Two main revolutions and
// six counter-revolutions leave exactly the same pose at the end of a pass.
function ramp(d:number){
  const t=d/13
  return t<=0?0:t>=1?d-6.5:13*t*t*t*(1-t*.5)
}
export function drive(s:number,continuous=false){
  const angle=tau*2*(ramp(s+25)-(continuous?0:ramp(s-57)))/82
  return {angle,rotor:-angle*3,power:smooth((s+25)/15)*(continuous?1:smooth((71-s)/17))}
}
