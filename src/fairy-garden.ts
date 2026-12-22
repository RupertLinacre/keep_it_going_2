import * as T from 'three'
import {Kit,type V,origin,gold,cream} from './kit.ts'
import {tau} from './motion.ts'
import {randomFor,type Section,type Passage} from './journey.ts'
import type {Lightmap} from './lightmap.ts'
import {fairy} from './fairy-train.ts'
import {fairyPalace} from './fairy-palace.ts'
import {fairyTree} from './fairy-tree.ts'
import {pond} from './fairy-route.ts'

const leaf=0x42ca87,ivy=0x087a74,bark=0x723857,sun=0xffd972
const petals=[0xff5395,0x9574ff,0xff9948,0xff86e0,0x5fffea]
const caps=[0xee275d,0x8746d5,0xea692b,0x09ada8]
const quartz=new T.CylinderGeometry(.76,1,1,6)
const point=new T.ConeGeometry(.76,1,6)
const crown=new T.DodecahedronGeometry(1,0)
const blossom=new T.SphereGeometry(1,8,5)
const pad=new T.CylinderGeometry(1,.95,1,26,1,false,.14,tau-.38)
const poolY=.1

// The giant water lily unfolds on the second, low pass across the water.
// Each petal pivots at its own heel. The light emitters share the joints.
function lily(k:Kit){
  for(let i=0;i<9;i++){
    k.joint=12+i
    const pink=i%2?0xf65dba:0xff9ed3
    k.part('bead',pink,[0,1.9,0],[1.12,2.31,.48])
    k.part('bead',0xffe3c8,[0,1.75,-.32],[.69,1.83,.22],origin,.32)
    k.part('bead',0xffc141,[0,1.92,-.53],[.045,1.45,.044],origin,.4)
    k.dot(0xff92cc,[0,3.78,-.26],.126,5)
  }
  k.joint=21
  k.part('bead',gold,[0,0,0],[1.41,.57,1.41],origin,.8)
  for(let i=0;i<13;i++){
    const a=tau*i/13
    k.dot(sun,[1.26*Math.sin(a),.17,1.26*Math.cos(a)],.14,4)
  }
  fairy(k,[0,.5,0],-1.36,1.87,2)
  k.spill([0,1.25,1],0xffbe53,3.5)
}
export function openLily(k:Kit,p:Passage){
  const u=T.MathUtils.smoothstep(p.d-p.piece.magic!.lotus,10,48)
  for(let i=0;i<9;i++){
    const a=tau*i/9
    const turn=.2+(1.01+.14*Math.sin(3*a))*u
    k.joints[12+i].makeRotationFromEuler(new T.Euler(turn,a,0,'YXZ'))
      .setPosition(16+.96*Math.sin(a)-p.x,.51,.96*Math.cos(a)-p.z)
  }
  k.joints[21].makeRotationY(-1.8*(1-u)).setPosition(16-p.x,.62+1.28*u,-p.z)
}

export function fairyGarden(k:Kit,map:Lightmap,part:Section){
  const c=part.magic!,joint=part.joint
  const random=randomFor('fairy',0,'hollow')
  const pick=(colors:number[])=>colors[Math.floor(random()*colors.length)]
  const ring=(n:number,build:(a:number,i:number)=>void)=>{
    for(let i=0;i<n;i++)build(i*tau/n,i)
  }
  function path(...knots:number[][]){
    const spline=new T.CatmullRomCurve3(knots.map(([x,z])=>new T.Vector3(x,0,z)))
    for(const v of spline.getPoints(Math.ceil(spline.getLength()*3)))map.pave(v.x,v.z,1.35)
  }
  k.zone=0
  fairyTree(k,map)
  fairyPalace(k,map)
  path([-56,22],[-45,24],[-39,21],[-30,20],[-24,13],[-27,8])
  path([-39,21],[-43,11],[-43,-5],[-41,-14],[-32,-20],[-23,-20],[-18,-31],[-6,-44])
  path([-24,13],[-17,20],[-7,22],[8,26],[24,25],[39,19],[42,5],[42,-10],[34,-29],[21,-34],[3,-44])
  path([8,26],[5,33],[14,36],[36,32],[56,32])

  function bloom(x:number,z:number,h:number,color:number,lit=false){
    const r=.36*h
    k.bar(ivy,[x,0,z],[x,h,z],.058*h)
    for(const sign of [-1,1])
      k.part(blossom,leaf,[x+sign*r*.65,h*(.46+.08*sign),z],[.8*r,.23*r,.48*r],[0,sign*.36,sign*.61])
    k.local([x,h,z],[.61,random()*1.9-.95,0],()=>{
      ring(6,a=>k.part(blossom,color,[.68*r*Math.sin(a),0,.68*r*Math.cos(a)],[r*.41,r*.21,.64*r],[-.3,a,0],.14))
      k.dot(sun,[0,r*.18,0],r*.39,lit?3.3:.43)
    })
    map.occlude(x,z,r)
  }
  function toadstool(x:number,z:number,h:number,color:number){
    k.part('taper',cream,[x,.33*h,z],[.19*h,.71*h,.19*h])
    k.part(blossom,color,[x,.74*h,z],[.59*h,.34*h,.59*h])
    k.dot(cream,[x,1.04*h,z],.092*h,.33)
    ring(5,a=>k.dot(cream,[x+.452*h*Math.sin(a),.92*h,z+.452*h*Math.cos(a)],h*.068,.35))
    map.occlude(x,z,h*.63)
  }
  function cottage(x:number,z:number,s:number,style:number,angle:number){
    const roof=caps[style%4]
    k.local([x,0,z],[0,angle,0],()=>{
      k.base.scale(new T.Vector3(s,s,s))
      k.part('taper',0xffd8a1,[0,1.73,0],[2.33,3.61,2.33])
      k.part('pole',bark,[0,.22,0],[2.38,.44,2.38])
      k.part('bead',cream,[0,3.44,0],[3.22,.54,3.22],origin,.17)
      k.part('bead',roof,[0,3.92,0],[3.32,1.8,3.32])
      k.part('bead',roof,[.21,4.76,0],[2.31,1.56,2.31])
      ring(11,(a,i)=>{
        const r=2.99
        k.part(blossom,cream,[r*Math.sin(a),4.68,r*Math.cos(a)],[i%2?.32:.22,.12,i%2?.42:.23],[.85,a,0],.17)
        k.dot(sun,[2.86*Math.sin(a),3.2,2.86*Math.cos(a)],.095,3.2)
      })
      ring(7,a=>k.dot(cream,[.21+1.54*Math.sin(a),5.84,1.54*Math.cos(a)],.24,.17))
      k.part('pole',bark,[-1.31,5.81,-.43],[.35,1.78,.35])
      k.part('pole',roof,[-1.31,6.68,-.43],[.52,.3,.52])
      for(const side of [-1,1])k.local(origin,[0,1.04*side,0],()=>{
        k.dot(bark,[0,1.81,1.89],.82)
        k.part('bead',sun,[0,1.81,2.19],[.62,.62,.57],origin,1.64)
        for(const a of [0,Math.PI/2])k.part('box',bark,[0,1.81,2.74],[.074,1.26,.084],[0,0,a])
        k.part('soft',bark,[0,1.05,2.35],[1.74,.3,.68])
        for(let j=-1;j<=1;j++)k.dot(petals[j+1],[j*.43,1.34,2.49],.21,.23)
      })
      k.part('soft',bark,[0,1,2.09],[1.71,2.48,.65])
      k.part('bead',bark,[0,2.08,2.03],[.87,.81,.39])
      k.part('soft',ivy,[0,.97,2.4],[1.35,1.96,.18])
      k.dot(gold,[.39,.93,2.56],.097,.35)
      k.part('spark',sun,[0,1.87,2.55],[.39,.46,.45],origin,2)
      for(let i=0;i<2;i++)k.part('soft',0xd29275,[0,.29-.2*i,2.74+i*.52],[2.08+i*.45,.28,.68])
      k.spill([0,1.15,3.14],0xff9441,4)
    })
    map.occlude(x,z,3.75*s)
    map.pool(x,z,5*s,0xff9849,24)
  }
  const cottages=[
    [-50,13,1,0,.42],[-42,10,.88,1,-.38],[-53,1,1.2,3,.7],[-47,27,.73,2,.72],[-32,28,.94,0,-.34],
    [-42,-21,1.16,0,.52],[-32,-25,.87,3,-.42],[-24,-25,1,2,-.7],[-29,-13,.84,1,-.33],
    [44,-30,.89,2,-.58],[52,-24,1.23,0,-.5],[39,12,.9,1,-.45],[49,13,1.24,3,-.75],
    [36,24,1.18,0,.25],[47,24,.89,1,-.62],[9,31,.64,2,-.32],[-6,32,.81,3,.2]
  ]
  for(const [x,z,s,i,a] of cottages)cottage(x,z,s,i,a)
  for(const [i,[x,z]] of [[-46,16],[-40,24],[-38,-17],[-18,-24],[40,17],[44,28],[2,33],[-17,19],[-12,-42]].entries()){
    fairy(k,[x,.05,z],-1.21+.62*Math.sin(i),.97,i)
    map.occlude(x,z,.94)
  }

  // Hexagonal crystal gates. One distance drives both the faceted tips
  // and the projected colour at the base of each arch.
  function shard(x:number,z:number,h:number,w:number,a:number,color:number){
    k.local([x,0,z],[0,0,a],()=>{
      k.part(quartz,color,[0,.38*h,0],[w,h*.76,w],origin,.27)
      k.part(point,color,[0,.88*h,0],[w,.24*h,w],origin,.86)
      k.bar(0xb9ffff,[0,.08,w],[0,h*.76,w*.76],.037,.48)
      k.dot(color,[0,h,0],.129,5)
    })
    map.occlude(x,z,w*1.4)
  }
  for(let i=0;i<3;i++){
    const x=15-6*i,hue=[0x13eaff,0x916aff,0xff5bbb][i]
    k.zone=7
    k.lightCue=c.crystals+3+6*i
    for(const side of [-1,1]){
      const z=-20+side*3.96
      k.local([x,0,z],[0,Math.PI/2,0],()=>{
        shard(0,0,7.6,.99,-side*.24,hue)
        shard(1.62*side,.22,4.2,.86,.32*side,hue)
        shard(0,1.46,3.52,.65,-.26,0x75ffec)
      })
      k.spill([x,2.25,z],hue,6)
      k.bar(gold,[x,7.24,z-side*1.8],[x,8.1,-20],.087,.28)
    }
    k.part('spark',hue,[x,8.12,-20],[.87,1.18,.87],[0,.58,0],2.8)
  }
  k.zone=0;k.lightCue=-1
  for(const [x,z,h] of [[19,-48,11],[33,-47,14],[43,-40,9],[23,-29,10],[3,-27,6],[-13,-19,7],[-3,-12,5],[40,-5,6]]){
    for(let i=-1;i<=1;i++)shard(x+1.66*i,z,h*(1-.42*Math.abs(i)),h*.138,-.43*i,[0x4ffadd,0x7364ff,0xcf65ff][i+1])
  }

  // Scattered round lily pads, with radial cuts and a second flowering
  // layer. Keep the pads low where the train skims the water.
  ring(33,(a,i)=>{
    const r=.6+.33*random(),x=pond.x+pond.rx*r*Math.sin(a),z=pond.z+pond.rz*r*Math.cos(a)
    const s=.51+.94*random()
    k.part(pad,i%2?ivy:leaf,[x,poolY,z],[s,.16,s],[0,8*a,0])
    if(i%3===0){
      ring(7,b=>k.part(blossom,i%2?0xff82bf:cream,[x+.38*Math.sin(b),.37,z+.38*Math.cos(b)],[.23,.46,.19],[.94,b,0],.28))
      k.dot(sun,[x,.42,z],.18,3.6)
    }
  })
  k.part(pad,ivy,[16,.15,0],[4.72,.3,4.72])
  lily(k)
  k.joint=joint

  // Seven arches light up like a rainbow along the last rise. Each
  // colour races up both stems to a star above the passing train.
  const colors=[0xff3161,0xff8130,0xffdb34,0x73ff8f,0x22efff,0x6176ff,0xed65ff]
  k.zone=7
  colors.forEach((color,i)=>{
    const d=part.length-43+i*5.2
    const {p,t}=part.frame(d)
    k.local(p.toArray(),[0,-Math.atan2(t.z,t.x),0],()=>{
      const arc=(a:number):V=>[0,.09+3.95*Math.sin(a),3.46*Math.cos(a)]
      for(let j=0;j<16;j++){
        const a=Math.PI*j/16
        k.lightCue=d-4+Math.sin(a)*3
        k.bar(color,arc(a),arc(a+Math.PI/16),.086,1.1)
        if(j!==8)k.dot(color,arc(a),.126,4.9)
      }
      for(const side of [-1,1]){
        const z=3.46*side
        k.bar(ivy,[0,-p.y,z],[0,.09,z],.124)
        k.part('taper',gold,[0,.12-p.y,z],[.46,.58,.46])
        k.spill([0,1-p.y,z],color,4)
      }
      k.lightCue=d
      k.part('spark',color,[0,4.06,0],[.57,.8,.65],[0,-.49,0],3.25)
      k.dot(cream,[0,4.06,.09],.13,5)
    })
  })
  k.zone=0;k.lightCue=-1

  // A scalloped border of hills, lollipop trees and flowering hedges.
  const forest=[0x146f77,0x37ae90,0x1d9895,0x446597,0x8648ac]
  function tree(x:number,z:number,h:number){
    k.part('taper',bark,[x,.33*h,z],[h*.052,.66*h,h*.052])
    const color=pick(forest)
    for(let j=-1;j<=1;j++){
      const s=(j?.19:.27)*h
      k.part(crown,j===0?color:pick(forest),[x+j*h*.14,h*(j?.56:.77),z+j*.92],[s,.31*h,s],[0,j*2,.27*j])
    }
    // A second tier of little leaves catches light against the hillside.
    for(let j=0;j<5;j++){
      const a=1.72*j+x
      const py=h*(.63+.15*Math.sin(3*a))
      const r=.12*h
      k.part(crown,j%2?color:ivy,[x+Math.sin(a)*.21*h,py,z+.187*h*Math.cos(a)],[r,.93*r,r],[.31,a,.3])
      if(j%2===0)k.part('bulb',0xffaece,[x+Math.sin(a)*.21*h,py+1.04*r,z+.187*h*Math.cos(a)],[r*.29,r*.32,r*.29],origin,.32)
    }
    map.occlude(x,z,h*.25)
  }
  for(let j=0;j<2;j++)for(let i=-13;i<=13;i++){
    const x=i*6+4*random(),z=-58-j*12+6*random()
    if(!j&&Math.abs(x+6)<19)continue
    if(j)k.part(crown,pick(forest),[x,0,z-13],[16,9+random()*21,17])
    tree(x,z,8+random()*11+j*6)
  }
  for(const side of [-1,1])for(let i=0;i<23;i++){
    const z=-49+i*4.5
    if(Math.abs(z-(side<0?22:32))>6)tree(side*(60+random()*8),z,8+random()*9)
  }
  for(const [x,z] of [[-44,1],[-47,4],[-37,-12],[-53,-39],[-47,-42],[-22,-41],[13,-51],[48,-38],[55,-6],[54,6],[52,18],[34,0],[36,-5],[-19,-11],[-20,28],[-39,34],[-51,37],[39,43],[24,44]])
    tree(x,z,6+random()*5)
  // Keep the understory clear of homes, water and the train envelope.
  const track=Array.from({length:Math.ceil(part.length)},(_,i)=>part.point(i))
  function clear(x:number,z:number,h:number){
    return Math.hypot((x-pond.x)/pond.rx,(z-pond.z)/pond.rz)>1.02&&
      Math.hypot(x+27,z-5)>8.4&&!(Math.abs(x+6)<14&&z< -44)&&
      !cottages.some(([a,b,s])=>(x-a)**2+(z-b)**2<(3*s+.76)**2)&&
      !track.some(p=>p.y<h+1.1&&(p.x-x)**2+(p.z-z)**2<(.44*h+1.65)**2)
  }
  for(let i=0;i<223;i++){
    const x=112*random()-56,z=92*random()-49,h=.9+random()*2.25
    if(!clear(x,z,h))continue
    k.part(crown,pick(forest),[x-.8,.04,z-.7],[1.36,h*.33,1.07])
    if(i%3===0){
      toadstool(x,z,h,pick(caps))
      toadstool(x+1,z+.65,h*.55,0xff4072)
    }else bloom(x,z,h,pick(petals),i%4===0)
    for(let j=0;j<6;j++)k.dot(pick(petals),[x+random()*3-1.5,.07,z+random()*2],.1+random()*.09,.39)
  }
  for(const [x,z] of [[-39,14],[-54,10],[-35,23],[-46,-16],[-23,-14],[-12,-1],[42,10],[37,17],[30,26],[16,32],[1,29],[-10,36],[32,38]]){
    if(clear(x,z,5.5))bloom(x,z,5.5,pick(petals),true)
  }
}
