import {MathUtils} from 'three'
import type {Route} from './ride-cues.ts'
import {cameraOffset,tourAngles} from './tour-view.ts'

const {smoothstep}=MathUtils

// Listen from the centre carriage. Use the camera's horizontal right axis
// so a sound stays on its visible side even as the rail rolls upside down.
export function listener(route:Route,position:number){
  const {parts}=route
  let i=0,d=Math.max(0,Math.min(position,route.length))
  while(i+1<parts.length&&d>parts[i].length)d-=parts[i++].length
  const part=parts[i],p=part.point(d)
  let flight=0,teamY=0
  if(part.flight){
    flight=1-smoothstep(Math.abs(part.flightPhase(p.x)),39,56)
    const ahead=d+9
    const height=ahead>part.length&&parts[i+1]
      ?parts[i+1].point(ahead-part.length).y:part.point(ahead).y
    teamY=(p.y+height)*.5+1.6
  }

  // Camera right is up crossed with the eye offset (-side,tilt,depth).
  // Translating the scene and adjusting the zoom leave this axis unchanged.
  const {side,depth}=cameraOffset(tourAngles(part,d),true,!!part.cues,flight,teamY)
  const norm=Math.sqrt(side*side+depth*depth)
  const rightX=depth/norm,rightZ=side/norm
  const {x,y,z}=p.add(part.origin)
  return {x,y,z,rightX,rightZ}
}

export type Listener=ReturnType<typeof listener>
export type Spot={x:number,y:number,z:number}

// Use a soft centre as the train passes through a source so the image
// doesn't jump between speakers. Height and depth reduce lateral spread.
export function bearing(ear:Listener,dx:number,dy:number,dz:number,distance=Math.sqrt(36+dx*dx+dy*dy+dz*dz)){
  return .89*(dx*ear.rightX+dz*ear.rightZ)/distance
}

export function localise(ear:Listener,point:Spot){
  const dx=point.x-ear.x,dy=point.y-ear.y,dz=point.z-ear.z
  const square=dx*dx+dy*dy+dz*dz
  const proximity=1/(1+square/324)
  const distance=Math.sqrt(36+square)
  const pan=bearing(ear,dx,dy,dz,distance)
  // A source deeper in the scene sounds a little softer than an equally
  // distant one in the foreground. Smooth the depth axis near the car.
  const depth=Math.max(0,(dx*ear.rightZ-dz*ear.rightX)/distance)
  const cutoff=1350+9500*proximity*(1-.38*depth)
  return {pan,gain:Math.sqrt(proximity),cutoff,distance}
}

// Convert the change of range per metre travelled into radial speed.
// Using the actual train speed keeps the effect independent of frame time,
// pauses and dropped updates. Limit very fast shells and spinning rides.
export function doppler(rangeChange:number,travel:number,speed:number){
  if(travel<=0)return 1
  const radial=Math.max(-26,Math.min(26,speed*rangeChange/travel))
  return 343/(343+radial)
}
