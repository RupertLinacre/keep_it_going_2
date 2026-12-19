import {CatmullRomCurve3,Vector3} from 'three'
import {Kit,cream,lemon,pink,aqua,plum,navy,gold,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import * as fair from './midway.ts'

// The park has a pedestrian plan of its own. Market Street leads from
// the ticket plaza to the big wheel, with branches to each loading gate.
export function promenade(k:Kit,map:Lightmap){
  function path(radius:number,...points:number[][]){
    const line=new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)))
    const n=Math.ceil(line.getLength()*2)
    for(let i=0;i<=n;i++){
      const p=line.getPointAt(i/n)
      map.pave(p.x,p.z,radius)
    }
  }
  path(3.4,[-51,16],[-37,16],[-23,12],[-14,0],[-10,-13],[-8,-23],[0,-34])
  path(2.7,[-39,15],[-47,6],[-45,-6],[-33,-18],[-10,-13],[1,-21],[18,-25],[30,-13],[40,-11])
  path(3,[-29,-47],[-26,-36],[-16,-31],[0,-34],[19,-31],[31,-39])
  path(2.6,[-29,-35],[-32,-26],[-33,-18])
  path(3,[-23,12],[-16,21],[-5,23],[9,13],[24,6],[39,-3],[40,-14])
  path(2.9,[-10,-13],[-3,-3],[10,1],[26,3],[40,7],[45,18],[32,32],[16,29],[9,13])
  path(2.4,[45,18],[51,22],[58,24])
  for(const [x,z,r] of [[-10,-13,8],[-26,-34,6],[-35,15,6],[-19,12,5],[-7,21,5],
    [0,-34,7],[14,2,5],[37,-10,6],[40,5,5],[10,15,6],[45,17,5],[29,30,6]])map.pave(x,z,r)

  function lamp(x:number,z:number){
    fair.lamp(k,x,z)
    map.pool(x,z,3.9,0xffaf53,29)
  }
  function crowd(x:number,z:number,n:number,yaw:number){
    for(let j=0;j<n;j++){
      const a=2.4*j+x
      const r=.58*Math.sqrt(j)
      fair.figure(k,[x+r*Math.sin(a),0,z+r*Math.cos(a)],yaw+.6*Math.sin(6*x+2*j),Math.abs(Math.floor(x+3*j))%6)
    }
  }
  function stall(x:number,z:number,yaw:number,c:number){
    fair.booth(k,x,z,yaw,c)
    const px=x+2.1*Math.sin(yaw),pz=z+2.1*Math.cos(yaw)
    crowd(px,pz,2,yaw+Math.PI)
    map.pool(px,pz,3.6,0xff9946,40)
    map.occlude(x,z,2)
  }
  function tent(x:number,z:number,c:number){
    fair.pavilion(k,x,z,c)
    map.pave(x,z,3.1)
    map.occlude(x,z,3)
    map.pool(x,z,4.7,0xff9432,41)
  }
  // Scallops of warm bulbs and coloured pennants between the stalls.
  function bunting(x:number,z:number,dx:number,dz:number){
    const n=Math.ceil(Math.hypot(dx,dz)/.75)
    const yaw=-Math.atan2(dz,dx)
    const at=(i:number):V=>[x+dx*i/n,4.45-1.08*Math.sin(Math.PI*i/n),z+dz*i/n]
    for(const i of [0,n]){
      const [a,,b]=at(i)
      k.bar(navy,[a,0,b],[a,4.55,b],.073)
      k.part('pole',gold,[a,.4,b],[.144,.8,.144])
      k.dot(lemon,[a,4.56,b],.146,6)
    }
    for(let i=1;i<=n;i++){
      k.bar(navy,at(i-1),at(i),.028)
      const [a,h,b]=at(i-.5)
      if(i%2)k.dot(lemon,[a,h-.095,b],.096,6.4)
      else k.part('cone',[pink,aqua,gold,plum][i/2%4],[a,h-.32,b],[.34,.66,.045],[0,yaw,Math.PI],.59)
    }
  }
  function queue(x:number,z:number,yaw:number,n:number){
    k.local([x,0,z],[0,yaw,0],()=>{
      for(const side of [-.78,.78]){
        for(let j=0;j<=n;j+=2){
          k.bar(gold,[side,0,j],[side,.83,j],.046)
          k.dot(cream,[side,.84,j],.095,1.3)
          if(j<n){
            k.bar(pink,[side,.74,j],[side,.54,j+1],.039)
            k.bar(pink,[side,.54,j+1],[side,.74,j+2],.039)
          }
        }
      }
      for(let j=0;j<n;j++)fair.figure(k,[.19*Math.sin(j*3.6),0,j+.44],Math.PI+.32*Math.sin(j),j)
    })
  }
  // Entrance and family rides.
  tent(-49,10,plum)
  stall(-21,9,.36,pink);stall(-20,5,.72,aqua)
  stall(-27.3,15,.28,plum)
  fair.balloons(k,-23,11)
  bunting(-46,13,2,5.5)
  queue(-37.3,14,-.87,4)
  queue(-12,20.7,.38,4)
  crowd(-27,14,4,-1.9);crowd(-5,22,3,-2)
  fair.bench(k,-42,15,.3)
  // Central square and the street of games.
  tent(-10,-13,pink)
  bunting(-17,-8,8,3);bunting(-9,-5,8,-7)
  stall(-18,-13,1.35,aqua);stall(-18,-17,1.14,plum)
  stall(-17,-21,1.02,pink);stall(-14,-24,.58,gold)
  fair.balloons(k,-14,-18)
  fair.bench(k,-6,-17,-.88);fair.bench(k,-4,-14,-1.15)
  crowd(-14,-10,4,.83);crowd(-6,-10,3,-1.8);crowd(-9,-21,3,2.6)
  // Rear arcade.
  tent(-36,-25,aqua)
  stall(-28,-30,-2.86,pink);stall(-24,-29,-2.79,plum)
  stall(-20,-28,-2.79,gold)
  bunting(-33,-32,11,3)
  fair.balloons(k,-31,-34)
  crowd(-25,-36,4,3.1);crowd(-2,-33,5,2.7)
  lamp(-35,-37);lamp(-21,-37);lamp(-5,-33)
  bunting(-36,-33,12,-6);bunting(-24,-39,12,4)
  queue(-26,-43,0,4)
  fair.balloons(k,-10,-31)
  fair.bench(k,-17,-31,.32)
  stall(-9,-26,2.88,aqua);stall(-5,-26,-2.9,pink)
  crowd(-13,-30,3,-.39);crowd(1,-29,2,2.9)
  queue(3,-39,.57,4)
  tent(12,-31,plum)
  tent(30,-38,pink)
  stall(16,-28,-.33,aqua);stall(12,-27,-.23,pink)
  bunting(5,-29,13,-3)
  crowd(7,-30,4,1.2)
  // The east avenue leads to the picnic green beside the flying chairs.
  queue(39,-14,0,4);queue(9,-1,1.47,4)
  stall(33,-9,.38,plum);stall(30,-6,.61,gold)
  fair.balloons(k,36,-7)
  tent(39,1,pink);tent(27,7,aqua)
  stall(15,6,-2.73,pink);stall(19,6,-2.89,aqua)
  bunting(12,4,10,1)
  crowd(19,1,3,1.9);crowd(35,-1,4,.41)
  crowd(11,16,3,-.4);fair.bench(k,14,16,-1.5)
  stall(43,10,-1.08,gold);stall(45,14,-1.02,pink)
  fair.balloons(k,42,7)
  bunting(40,10,8,10)
  fair.bench(k,47,23,-1.9)
  crowd(44,20,4,-1.2);crowd(26,30,3,2.4)
  for(const [x,z] of [[-50,17],[-26,16],[-17,17],[-3,19],[-12,0],[-47,0],[-38,-16],
    [-11,-19],[-5,-8],[-31,-22],[-30,-38],[-15,-35],[7,-35],[19,-27],[29,-17],
    [44,-10],[35,-5],[29,0],[6,10],[15,22],[34,6],[45,25],[52,21]])lamp(x,z)
  const tree=(x:number,z:number,h:number)=>{
    fair.tree(k,x,z,h,Math.floor(Math.abs(13*x+z*7)))
    map.occlude(x,z,h*.4)
  }
  for(let j=0;j<24;j++){
    if(j!==19)tree(-53+Math.sin(j*4)*2,-59+j*4.2,5+Math.cos(j*5)*2)
    tree(55+Math.cos(j*3)*2,-58+j*3.7,5.3+Math.sin(j*8)*2)
    tree(-49+j*4.3,-62+Math.cos(j*1.86)*2,6+Math.sin(j*8)*2)
  }
  for(const [x,z] of [[-43,28],[-33,25],[-27,28],[-18,36],[3,32],[12,34],[24,41],[39,42],
    [-48,-12],[-37,-21],[-24,-18],[-24,-23],[-40,-39],[-12,-51],[13,-49],[17,-52],[21,-46],
    [27,-43],[39,-36],[45,-33],[41,-32],[48,-5],[45,-2],[33,6],[51,14],[14,12]])tree(x,z,3.8+Math.sin(x))
}
