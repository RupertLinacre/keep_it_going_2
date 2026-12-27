import {Vector3} from 'three'
import {railBase} from './midway-layout.ts'
import {tau} from './motion.ts'

export const fir={z:-6,turns:3,radius:12,inner:5.35,rise:15.6,starY:20.35}

// Keep a constant pitch and taper except where the spiral meets a straight.
// At those two tangencies both derivatives ease to zero.
export function spiralPitch(u:number){
  const ramp=(v:number)=>v<.05?v*v/.1:v-.025
  return u<.5?ramp(u)/.95:1-ramp(1-u)/.95
}

export function spiral(u:number){
  const h=spiralPitch(u)
  const r=fir.radius-(fir.radius-fir.inner)*h,a=u*fir.turns*tau
  return new Vector3(r*Math.sin(a),railBase+fir.rise*h,fir.z+r*Math.cos(a))
}

// Each decoration belongs to the nearest pass at its own azimuth.
// Encode this as turns so the light wave follows the tightening rail.
export function lightTurn(a:number,y:number){
  const angle=(a/tau)%1
  const near=fir.turns*((y-railBase)/fir.rise*.95+.025)
  return angle+Math.max(0,Math.min(fir.turns-1,Math.round(near-angle)))
}
