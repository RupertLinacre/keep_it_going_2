import type {PerspectiveCamera} from 'three'

// The projected floor is convex. If all four corner rays reach its
// interior between the clip planes, it overwrites every sky pixel.
// In particular a portrait phone zooms in even as the canvas narrows.
export const groundExtent=320
export function groundFillsView(camera:PerspectiveCamera){
  const m=camera.matrixWorld.elements
  const projection=camera.projectionMatrix.elements
  const edge=groundExtent*.5-1
  for(let i=0;i<4;i++){
    const x=(i&1?1:-1)/projection[0],y=(i&2?1:-1)/projection[5]
    const depth=-m[13]/(m[1]*x+m[5]*y-m[9])
    if(!(depth>camera.near+.01&&depth<camera.far-.01)||
      Math.abs(m[12]+depth*(m[0]*x+m[4]*y-m[8]))>edge||
      Math.abs(m[14]+depth*(m[2]*x+m[6]*y-m[10]))>edge)return false
  }
  return true
}
