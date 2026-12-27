import * as T from 'three'
import {cave} from './tour.ts'

// Only caveFloor in winter-effects.ts samples the Lapland reflection.
// Bound its rounded rectangle by the two half-extents plus the radius
// and the outer edge of the blend. Grain only shrinks this footprint.
const halfLength=9+4+.25,halfWidth=1.4+4+.25
const c=Math.cos(cave.yaw),s=Math.sin(cave.yaw)

export function iceReflection(){
  const clip=new T.Frustum(),projection=new T.Matrix4(),crop=new T.Matrix4()
  const point=new T.Vector4()
  function fit(camera:T.Camera,center:T.Vector3,target:T.WebGLRenderTarget){
    camera.updateMatrixWorld()
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    // Project the ice directly into the mirrored camera. For points on
    // the floor this includes the horizontal flip in the shader's UVs.
    let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity
    for(let i=0;i<4;i++){
      const x=i&1?halfLength:-halfLength,z=i&2?halfWidth:-halfWidth
      point.set(center.x+c*x+s*z,0,center.z-s*x+c*z,1).applyMatrix4(projection)
      // A corner crossing the eye plane invalidates projected bounds.
      if(point.w<=0){left=bottom=0;right=top=1;break}
      const u=.5+.5*point.x/point.w,v=.5+.5*point.y/point.w
      left=Math.min(left,u);right=Math.max(right,u)
      bottom=Math.min(bottom,v);top=Math.max(top,v)
    }
    // Include the maximum UV perturbation, both off-centre taps, the
    // bilinear footprint and one spare texel for rounding at the edges.
    const {width,height}=target
    const dx=.0009*.5+.0008,dy=.0009+.0026
    const x0=Math.max(0,Math.floor((left-dx)*width)-2)
    const x1=Math.min(width,Math.ceil((right+dx)*width)+2)
    const y0=Math.max(0,Math.floor((bottom-dy)*height)-2)
    const y1=Math.min(height,Math.ceil((top+dy)*height)+2)
    if(x0>=x1||y0>=y1)return false
    target.scissor.set(x0,y0,x1-x0,y1-y0)

    // Map just this scissor from clip space to [-1,1] for CPU culling.
    // The actual render still uses the original full-size viewport.
    crop.makeScale(width/(x1-x0),height/(y1-y0),1)
    crop.setPosition((width-x0-x1)/(x1-x0),(height-y0-y1)/(y1-y0),0)
    clip.setFromProjectionMatrix(crop.multiply(projection))
    // Rink embers move up to (.39,1.98,.26) beyond their model boxes
    // in the vertex shader. Keep them and the shorter flames in range.
    for(const plane of clip.planes)plane.constant+=2.1
    return true
  }
  return {fit,clip}
}
