import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {cave} from '../src/tour.ts'
import {iceReflection} from '../src/ice-reflection.ts'
import {Kit,SceneBounds} from '../src/kit.ts'

function cameras(aspect,side,tilt){
  const eye=new T.PerspectiveCamera(20,aspect,10,230)
  const mirror=eye.clone()
  eye.position.set(-side,tilt,Math.sqrt(9504-side*side-tilt*tilt))
  mirror.position.copy(eye.position)
  mirror.position.y*=-1
  mirror.up.y=-1
  for(const camera of [eye,mirror]){
    camera.lookAt(0,0,0)
    camera.updateMatrixWorld()
  }
  return {eye,mirror}
}

test('every ice tap, including bilinear neighbours at the screen edges, stays inside the scissor and culling frustum',()=>{
  const ice=iceReflection(),floor=new T.Plane(new T.Vector3(0,1,0),0)
  const ray=new T.Raycaster(),hit=new T.Vector3(),ndc=new T.Vector2()
  for(const [w,h,side,tilt] of [[1192,670,12,54],[421,537,48,34],[631,279,-28,23]]){
    const target=new T.WebGLRenderTarget(w,h)
    const {eye,mirror}=cameras(w/h,side,tilt)
    for(const [x,z] of [[0,0],[-12,2],[17,-11],[5,22],[-16,-26]]){
      const visible=ice.fit(mirror,new T.Vector3(x,0,z),target)
      const {x:left,y:bottom,z:width,w:height}=target.scissor
      const c=Math.cos(cave.yaw),s=Math.sin(cave.yaw)
      // Intersect the main camera's pixel centres with the floor.
      // Check samples independently of the projected corner calculation.
      for(let i=0;i<w;i+=5)for(let j=0;j<h;j+=5){
        const u=(i+.5)/w,v=(j+.5)/h
        ray.setFromCamera(ndc.set(2*u-1,2*v-1),eye)
        if(!ray.ray.intersectPlane(floor,hit))continue
        const dx=hit.x-x,dz=hit.z-z
        const a=Math.max(0,Math.abs(c*dx-s*dz)-9),b=Math.max(0,Math.abs(s*dx+c*dz)-1.4)
        if(Math.hypot(a,b)>4.25)continue
        assert.ok(visible)
        for(const du of [-.00125,.00125])for(const dv of [-.0035,.0035]){
          const px=Math.floor((1-u+du)*w-.5),py=Math.floor((v+dv)*h-.5)
          for(const tx of [px,px+1])for(const ty of [py,py+1]){
            const sx=T.MathUtils.clamp(tx,0,w-1),sy=T.MathUtils.clamp(ty,0,h-1)
            assert.ok(sx>=left&&sx<left+width&&sy>=bottom&&sy<bottom+height)
          }
        }
      }
      if(!visible)continue
      for(const tx of [left,left+width])for(const ty of [bottom,bottom+height]){
        for(const depth of [-.99,0,.99]){
          const p=new T.Vector3(2*tx/w-1,2*ty/h-1,depth).unproject(mirror)
          assert.ok(ice.clip.containsPoint(p))
        }
      }
    }
  }
})

test('offscreen ice skips the reflection and an eye-plane crossing falls back to the full target',()=>{
  const {mirror}=cameras(2,12,54)
  const target=new T.WebGLRenderTarget(640,320)
  const ice=iceReflection()
  assert.equal(ice.fit(mirror,new T.Vector3(130,0,-10),target),false)
  assert.equal(ice.fit(mirror,new T.Vector3(),target),true)
  assert.ok(target.scissor.z<target.width&&target.scissor.w<target.height)
  mirror.position.set(0,-1,1)
  mirror.lookAt(0,0,0)
  assert.equal(ice.fit(mirror,new T.Vector3(),target),true)
  assert.deepEqual(target.scissor.toArray(),[0,0,640,320])
})

test('the reflection crop leaves the camera unchanged and applies only to the requested draw',()=>{
  const {mirror}=cameras(2,12,54),projection=mirror.projectionMatrix.clone()
  const ice=iceReflection(),target=new T.WebGLRenderTarget(640,320)
  assert.ok(ice.fit(mirror,new T.Vector3(),target))
  assert.ok(mirror.projectionMatrix.equals(projection))
  const kit=new Kit(),group=new T.Group(),bounds=new SceneBounds()
  kit.part('box',0xffffff,[0,0,0],[1,1,1])
  kit.part('ball',0xffffff,[26,0,0],[1,1,1])
  kit.finish(group,new T.ShaderMaterial(),bounds)
  bounds.update(kit.joints)
  for(const clip of [undefined,ice.clip,undefined]){
    bounds.clip=clip
    bounds.cull(mirror)
    assert.deepEqual(group.children.map(m=>m.visible),[true,!clip])
  }
})
