import type {LightKind} from './kit.ts'

// Conservative support radii, independent of the phase of the chase. The
// attenuation window reaches zero smoothly before leaving the last cell.
export function profile(kind:LightKind,zone:number,radius:number){
  // [range, intensity multiplier, softening radius]. Negative softening
  // encodes a downward lobe for the lamps on the undersides of the rides.
  const size=Math.max(.19,radius*1.65)
  switch(kind){
    case 'area':case 'treeFill':return null
    case 'tree':return zone===6?[3.2,1.75,.21]:[3.85,2.2,.21]
    case 'smallTree':return [2.05,1.14,.24]
    case 'downlight':return zone===3?[3.35,4.1,-.49]:[5.6,6.5,-.65]
    case 'glitter':return [2.8,.73,.38]
    case 'dust':return [.82,.58,.15]
  }
  if(zone===4)return [2.45,2.12,size]
  if(zone===2)return [radius>.12?2.3:1.12,1.3,size]
  if(zone===3)return [radius>.1?3:1.72,1.18,size]
  if(zone===8)return [1.75,1.54,size]
  if(zone===9)return [radius>.09?2.35:1.95,1.18,size]
  return [radius>.1?3.25:1.95,1.45,size]
}
