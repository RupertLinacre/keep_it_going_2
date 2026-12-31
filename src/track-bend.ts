import type {Route} from './ride-cues.ts'

const bends=new WeakMap<Route,Float32Array>()

// A carriage-length chord on either side of each sample smooths out the
// small changes of heading at track vertices. Walk across section joins
// in world coordinates and leave the straight station ends at zero.
function sample(route:Route){
  const count=Math.ceil(route.length/2.5),step=route.length/count
  const table=new Float32Array(count+1)
  let part=0,start=0,x=0,z=0,dx=0,dz=0
  for(let i=0;i<=count;i++){
    const d=i*step
    while(part+1<route.parts.length&&d>start+route.parts[part].length){
      start+=route.parts[part++].length
    }
    const section=route.parts[part]
    const p=section.point(d-start).add(section.origin)
    const nextX=p.x-x,nextZ=p.z-z
    if(i>=2){
      // Signed curvature scaled to a 7 m bend. Use distance along the
      // rail, so a vertical tangent cannot amplify a tiny sideways drift.
      const turn=7*(dx*nextZ-dz*nextX)/(step*step*step)
      table[i-1]=Math.max(-1,Math.min(1,turn))
    }
    dx=nextX;dz=nextZ;x=p.x;z=p.z
  }
  bends.set(route,table)
  return table
}

// Positive bends turn right from the rider's seat (+X towards +Z).
export function bendAt(route:Route,position:number):number{
  const table=bends.get(route)??sample(route)
  const last=table.length-1
  const s=Math.max(0,Math.min(last,position/route.length*last)),i=Math.min(last-1,Math.floor(s))
  return table[i]+(table[i+1]-table[i])*(s-i)
}
