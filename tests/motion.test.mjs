import test from 'node:test'
import assert from 'node:assert/strict'
import {drive,fair,winter,tau,rideX,rideZ} from '../src/motion.ts'
import {advance,makeSupports,scale,cars} from '../src/train.ts'
import {Kit} from '../src/kit.ts'
import {Vector3} from 'three'

const close=(a,b,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<tolerance,a+' vs '+b)
for(const course of [fair,winter]){
const {length,point,frame,position,wrap,duration}=course
const label=course===winter?'Lapland / ':'Fairground / '
test(label+'track, tangent and clock join continuously at the loop boundary',()=>{
  for(let t=0;t<duration;t+=.05){
    const s=position(t)
    close(s,position(t+duration))
    close(point(s).distanceTo(point(s+length)),0)
    close(frame(s).t.distanceTo(frame(s+length).t),0)
    const speed=wrap(position(t+.001)-s)*1000
    close(speed,Math.sqrt(116-7.8*point(s).y),.025)
  }
  close(point(length-.001).distanceTo(point(.001)),.002,.00002)
  assert.ok(frame(-.001).t.dot(frame(.001).t)>.9999)
})
test(label+'each coach follows the same rails through the bends and helix',()=>{
  const k=new Kit()
  for(let s=-length/2;s<length/2;s+=.15){
    advance(k,s,course)
    for(let i=0;i<cars.length;i++){
      const p=new Vector3().setFromMatrixPosition(k.joints[5+i])
      const expected=frame(s+(2-i)*2.55*scale)
      close(p.distanceTo(expected.p),0)
      close(new Vector3(1,0,0).transformDirection(k.joints[5+i]).dot(expected.t),1)
      assert.ok(p.y>1)
    }
  }
})
test(label+'upper deck posts and centrepiece clear the train',()=>{
  const posts=makeSupports(course)
  for(let s=0;s<length;s+=.035){
    const p=point(s)
    if(course===winter) assert.ok(Math.hypot(p.x-course.cx,p.z+8)>5.7)
    else assert.ok(Math.hypot(p.x-rideX,p.z-rideZ)>11.75)
    for(let i=0;i<posts.length;i++){
      const {top,shared}=posts[i]
      // Exclude the nearby rail that the column actually holds up. On
      // slopes the top can be higher than the next sleeper down the hill.
      if(shared||Math.abs(wrap(s-i*length/posts.length))<1.5||p.y>top.y+.14)continue
      assert.ok(Math.hypot(top.x-p.x,top.z-p.z)>.61,'pier near '+s)
    }
  }
})
}
test('two driven revolutions while passing the ride, identical resting pose across the seam',()=>{
  close(drive(-30).angle,0)
  close(drive(72).angle,tau*2)
  close(drive(72).power,0)
  close(drive(-25).power,0)
  close(drive(0).power,1)
  for(let s=-10;s<55;s+=.1){
    const a=drive(s), b=drive(s+.1)
    close(b.angle-a.angle,.1*tau*2/82)
    close(b.rotor-a.rotor,-(b.angle-a.angle)*3)
  }
})
