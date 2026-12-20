import * as T from 'three'

// Linear RGB. Come back through violet so the fade from pink to green
// never passes through white. The light travels with the sleigh, even on
// a replay or a reindeer flight, and holds its colour when the ride stops.
const ribbon=[
  [.012,1.05,.44],[.008,.83,1.29],[.095,.25,1.92],
  [.69,.073,1.55],[1.52,.024,.76],[1.6,.06,.38],
  [.76,.115,1.67],[.042,.51,1.64],[.01,1.03,.94]
].map(rgb=>new T.Vector3(...rgb))
export const auroraPeriod=171
export function auroraColour(target:T.Vector3,metres:number){
  const t=(metres%auroraPeriod)*ribbon.length/auroraPeriod
  const i=Math.floor(t)
  return target.lerpVectors(ribbon[i],ribbon[(i+1)%ribbon.length],T.MathUtils.smoothstep(t-i,0,1))
}
