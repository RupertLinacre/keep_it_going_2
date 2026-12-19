import * as T from 'three'
import {tau} from './motion.ts'

// Metres travelled drive the tubs, the lamps and the smoke. A show can be
// sampled at any instant, including after a pause or an entire world change.
export const nozzle={x:5.85,y:2.36,z:6.4}
const {smoothstep}=T.MathUtils
type Spots={
  spotPos:{value:T.Vector3[]},spotDir:{value:T.Vector3[]},spotColor:{value:T.Vector3[]}
}
export function sweepWaltzer(u:Spots,platform:T.Matrix4,phase:number){
  if(phase<=0||phase>=1.18)return 0
  // The Waltzer starts before the district boundary. Fade the previous
  // two lamps out before handing their light slots to the smoke machines.
  const handover=.045
  if(phase<=handover){
    const fade=1-smoothstep(phase,0,handover)
    u.spotColor.value[1].multiplyScalar(fade)
    u.spotColor.value[2].multiplyScalar(fade)
    return 0
  }
  const gain=smoothstep(phase,handover,.14)*(1-smoothstep(phase,.96,1.18))
  const beat=phase*tau
  for(let i=1;i<=2;i++){
    const side=i===1?-1:1
    const pan=Math.sin(beat*2+side*.48)
    const lift=Math.cos(beat*3+side*.85)
    u.spotPos.value[i].set(side*nozzle.x,nozzle.y,nozzle.z).applyMatrix4(platform)
    u.spotDir.value[i].set(-side*(6.7+4.2*pan),3.05+1.7*lift,-7.4).normalize()
    const colour=u.spotColor.value[i]
    if(i===1)colour.set(1,.016,.32+.19*lift)
    else colour.set(.054+.048*lift,.32+.14*pan,1)
    colour.multiplyScalar(gain*(1.04+.27*Math.cos(beat*4+side)))
  }
  return gain
}
