import * as T from 'three'
import {type V,Kit,cream,gold,origin,navy,lemon} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import type {Section} from './journey.ts'
import {pinwheel,lake,hearth} from './bonfire-route.ts'
import {fires,fireScore,portals} from './fire-score.ts'
import {figure,booth,lamp,bench,pavilion} from './midway.ts'
import {tau} from './motion.ts'

const red=0xc22a3b,teal=0x068d91,wood=0x934127,coal=0x281d35,brass=0xff9731
const leaf=new T.DodecahedronGeometry(1),rock=new T.IcosahedronGeometry(1,0)
const roof=new T.CylinderGeometry(1,1,1,3).rotateX(-Math.PI/2)

function firepit(k:Kit,map:Lightmap,x:number,z:number,s:number){
  map.occlude(x,z,s*5,.85)
  map.pool(x,z,s*8,0xff570d,150)
  k.local([x,0,z],origin,()=>{
    k.base.scale(new T.Vector3(s,s,s))
    k.part('disc',coal,[0,.17,0],[3.43,.32,3.43])
    k.part('disc',0xff4112,[0,.34,0],[2.73,.14,2.73],origin,1.6)
    for(let j=0;j<24;j++){
      const a=j*tau/24,b=Math.sin(a),c=Math.cos(a)
      k.part(rock,j%2?0x654152:0x493048,[3.35*b,.38,3.35*c],[.53,.46,.54],[.2,a,j])
      k.dot(j%2?0xff5010:gold,[2.53*b,.46,2.53*c],.22,3)
    }
    for(let i=0;i<5;i++)for(const side of [-1,1]){
      const h=.66+i*.51,r=2.87-i*.13
      k.local([0,h,0],[0,i*Math.PI/2+.13*i,0],()=>{
        k.bar(i%2?wood:0x602320,[-r,0,side*r*.64],[r,0,side*r*.64],.34)
        for(const sign of [-1,1]){
          k.part('pole',0xe39452,[sign*r,0,side*r*.64],[.29,.06,.29],[0,0,1.571])
          k.part('pole',0x803525,[sign*(r+.04),0,side*r*.64],[.15,.04,.15],[0,0,1.571])
        }
      })
    }
    for(let i=0;i<10;i++){
      const a=i*tau/10
      k.bar(wood,[2.3*Math.sin(a),.42,2.3*Math.cos(a)],[-.6*Math.sin(a),5.7+i%3*.4,-.6*Math.cos(a)],.26)
    }
    for(let i=0;i<8;i++){
      const a=i*tau/8
      k.spill([2.7*Math.sin(a),1.4,2.7*Math.cos(a)],0xff5c0a,5*s)
    }
  })
}

function spinner(k:Kit,map:Lightmap,cue:number){
  const {x,y,z}=pinwheel
  for(const s of [-1,1]){
    k.bar(teal,[x+3*s,.12,z],[x,y,z],.28)
    k.bar(gold,[x+3*s,.12,z+.32],[x,y,z+.32],.078)
    map.occlude(x+3*s,z,1.4)
  }
  const joint=k.joint
  k.joint=12
  k.zone=5
  const rim=(a:number,r:number,d=.1):V=>[r*Math.cos(a),r*Math.sin(a),d]
  for(let i=0;i<80;i++){
    const a=tau*i/80
    k.bar(red,rim(a,4.6),rim(a+tau/80,4.6),.128,.31)
    k.dot(i%2?gold:lemon,rim(a,4.6,.26),.105,6,cue)
    if(i%16===0){
      for(let j=0;j<12;j++){
        const at=(n:number)=>rim(a-.91*(1-n/12),.68+n*.33,.15)
        k.bar(i%32?red:brass,at(j),at(j+1),.19,.45)
        k.dot(i%32?0xff357b:lemon,at(j),.207,5,cue)
      }
    }
  }
  k.part('drum',navy,[0,0,0],[1.42,.66,1.42],[1.571,0,0])
  k.part('star',gold,[0,0,.44],[1.18,1.18,.82],origin,4,cue)
  k.joint=joint
  k.zone=0
}

function cottage(k:Kit,map:Lightmap,x:number,z:number,yaw:number,c:number,i:number){
  map.occlude(x,z,4,.8)
  k.local([x,0,z],[0,yaw,0],()=>{
    const h=i%2?4.6:3.3
    k.part('soft',i%3?0xba6942:0xe2ae77,[0,h/2,0],[4.95,h,3.85])
    for(const s of [-1,1]){
      k.part('box',wood,[s*2.35,h/2,1.94],[.19,h,.21])
      k.part('box',c,[s*1.39,h+.85,0],[3.46,.28,4.66],[0,0,-s*.598])
      for(let j=0;j<6;j++)k.dot(j%2?lemon:brass,[s*(j+.5)*.47,h+1.8-j*.32,2.27],.086,4)
      for(let j=0;j<(i%2?2:1);j++){
        const y=1.59+j*1.82
        k.part('box',wood,[s*1.49,y,1.95],[1.17,1.42,.16])
        k.part('box',0xffbe50,[s*1.49,y,2.05],[.96,1.17,.09],origin,3)
        k.part('box',wood,[s*1.49,y,2.11],[.076,1.21,.05])
        k.part('box',wood,[s*1.49,y+.1,2.11],[1,.09,.06])
      }
    }
    k.part(roof,wood,[0,h+.61,0],[3.23,1.29,4.06])
    k.part('box',coal,[1.51,h+1.64,-.59],[.76,2.6,.76])
    k.part('box',wood,[1.51,h+3,-.59],[.97,.36,.97])
    k.part('box',c,[0,1.18,1.96],[1.15,2.32,.24])
    k.dot(gold,[.36,1.1,2.14],.082,1)
    k.part('box',lemon,[0,1.83,2.1],[.64,.52,.07],origin,2)
    k.part('soft',coal,[0,.13,2.26],[1.5,.24,.76])
  })
  for(const s of [-1,1])map.window(x+Math.cos(yaw)*s*1.49+Math.sin(yaw)*2,z-Math.sin(yaw)*s*1.49+Math.cos(yaw)*2,yaw,1)
}

export function festival(k:Kit,map:Lightmap,part:Section){
  const cues=part.cues!
  let seed=371
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  const occupied:number[][]=[]
  function reserve(x:number,z:number,r:number){occupied.push([x,z,r])}
  const path=(...line:number[][])=>{
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[a,b]=line[i]
      const n=Math.ceil(Math.hypot(a-x,b-z)*2)
      for(let j=0;j<=n;j++)map.pave(x+(a-x)*j/n,z+(b-z)*j/n,1.34)
    }
  }
  k.zone=0
  for(const [x,z,s] of fires){
    firepit(k,map,x,z,s)
    reserve(x,z,4*s+1.6)
    for(let j=0;j<48;j++){
      const a=tau*j/48,r=3.9*s+1.75
      map.pave(x+r*Math.cos(a),z+r*Math.sin(a),1.21)
      if(j%3===0){
        const px=x+(r-.9)*Math.cos(a),pz=z+(r-.9)*Math.sin(a)
        k.part('pole',wood,[px,.52,pz],[.088,1.02,.088])
        k.dot(brass,[px,1.1,pz],.11,2.7)
        k.bar(brass,[px,.82,pz],[x+(r-.9)*Math.cos(a+tau/16),.82,z+(r-.9)*Math.sin(a+tau/16)],.036)
      }
      if(j%6===2)figure(k,[x+(r+.46)*Math.cos(a),0,z+(r+.46)*Math.sin(a)],-a-Math.PI/2,j/6|0)
    }
  }
  spinner(k,map,-(cues.wheel-12))
  const huts=[[-45,4,.5],[-36,-11.2,.18],[-30,-13,-.2],[-24,-14,-.3],[-17,-16,-.33],
    [-38,-27,.22],[-32,-30,.27],[-26,-47,.18],[-18,-50,-.24],[11,-35,.22],
    [32,-32,-.12],[38,-29,-.45],[54,-18,-.68],[48,-5,-.6],[28,-6,-.44],
    [12,-4,-.23],[0,11,.39],[-4,16,.79],[46,27,-.37],[28,45,.17],[-33,33,.38]]
  huts.forEach(([x,z,a],i)=>{
    cottage(k,map,x,z,a,[teal,red,0x5f4ca2,0x243f60][i%4],i)
    reserve(x,z,3.4)
  })
  path([-55,16],[-40,17],[-30,10],[-38,-3],[-40,-16],[-35,-24],[-21,-24],[-11,-29],[8,-28],[22,-26],[36,-24],[42,-9],[37,8],[31,12],[17,11],[3,11],[-8,8],[-17,10])
  path([-41,-4],[-30,-7],[-19,-9],[-9,-20],[5,-11],[16,-10],[35,-12])
  path([-15,12],[-7,21],[-4,30],[6,38],[20,39],[34,38],[45,35],[52,24],[38,17])
  for(const [x,z,c] of [[-32,15,red],[-39,17,teal],[-18,21,0xca4351],[-10,3,teal],
    [-44,-24,red],[-33,-22,teal],[-29,-22,0xf59226],[-18,-33,red],[16,-33,teal],
    [32,-27,red],[34,-7,teal],[19,-8,red],[15,-8,0xf69220],[8,8,red],[12,8,teal],
    [24,9,0xc13e5a],[-8,25,red],[40,29,teal],[11,42,red],[15,42,0xf79827]]){
    booth(k,x,z,.35*rnd()-.16,c)
    map.pool(x,z+1.7,3.6,0xffac4b,82)
    reserve(x,z,2.4)
    for(let i=0;i<3;i++){
      figure(k,[x+i*.83-.8,0,z+2.1+rnd()],Math.PI+.6*rnd(),i+2)
      k.dot(i%2?red:gold,[x+.65*i-.68,1.42,1.1+z],.18)
    }
  }
  for(const [x,z,col] of [[-28,3.7,red],[-17,-23,teal],[18,-25,red],[3,-2,0xe89023],[47,14,red],[-2,44,teal]]){
    pavilion(k,x,z,col);reserve(x,z,3)
  }
  for(const [x,z] of [[-44,19],[-37,15],[-28,16],[-20,15],[-16,7],[-32,7],[-40,-3],[-36,-23],[-24,-23],[-15,-12],
    [-11,-28],[5,-30],[15,-28],[33,-23],[41,-13],[29,-11],[10,-11],[-2,-10],[3,9],[16,11],[25,12],
    [37,15],[41,25],[-5,26],[5,37],[19,38],[32,37],[45,37]]){
    lamp(k,x,z);map.pool(x,z,3.6,0xff9c30,59)
    bench(k,x+1.67,z-.3,.09)
    reserve(x,z,2)
  }
  // High strings of scalloped pennants and lanterns above the stalls.
  for(const [x,z,w] of [[-35,17,8],[-26,17,5],[-43,-20,16],[-28,-9,11],[-24,-25,12],[9,-29,14],
    [30,-23,10],[11,-6,13],[5,11,11],[21,11,10],[-4,39,13],[12,39,15]]){
    const at=(t:number):V=>[x+w*t,4.6-.85*Math.sin(t*Math.PI*2)**2,z]
    for(let i=0;i<=2;i++)k.bar(wood,[x+w*i/2,0,z],at(i/2),.065)
    for(let i=0;i<20;i++){
      const a=at(i/20),b=at((i+1)/20)
      k.bar(navy,a,b,.023)
      if(i%2===0)k.dot(i%4?lemon:0xff782a,a,.099,5)
      else k.part('cone',[red,teal,brass][i%3],[a[0],a[1]-.23,a[2]],[.22,.5,.066],[0,0,Math.PI])
    }
  }
  // A stone rim around the boating lake and lights on the landing stages.
  for(let j=0;j<130;j++){
    const a=tau*j/130,x=lake.x+lake.rx*Math.cos(a),z=lake.z+lake.rz*Math.sin(a)
    k.part(rock,0x655678,[x,.12,z],[.35+rnd()*.39,.24+rnd()*.34,.47],[0,a,0])
    if(j%8===0){
      k.part('pole',wood,[x,.62,z],[.115,1.25,.115])
      k.dot(lemon,[x,1.26,z],.153,6)
    }
  }
  for(const [x,z] of [[8,26],[16,17],[24,27],[30,19]]){
    k.local([x,.18,z],[0,rnd(),0],()=>{
      k.part('soft',red,[0,0,0],[2.42,.38,1.09])
      k.part('soft',wood,[0,.22,0],[1.96,.16,.83])
      k.bar(gold,[0,.2,0],[0,1.9,0],.052)
      k.part('soft',0xff7925,[0,1.19,0],[.57,.72,.57],origin,4.1)
      for(const h of [.78,1.57])k.part('pole',coal,[0,h,0],[.36,.09,.36])
    })
  }
  // Autumn woods grow around the track, leaving the sightlines open.
  const rail=Array.from({length:Math.ceil(part.length)},(_,i)=>part.point(i))
  for(let j=0;j<1100;j++){
    const x=140*rnd()-70,z=121*rnd()-69
    if(Math.hypot((x-lake.x)/lake.rx,(z-lake.z)/lake.rz)<1.13)continue
    if((x< -36&&z>21&&z<33)||(x>44&&z>29&&z<39)||z>39&&x> -21&&x<50)continue
    if(rail.some(p=>(p.x-x)**2+(p.z-z)**2<17)||occupied.some(([a,b,r])=>(x-a)**2+(z-b)**2<(r+1.2)**2))continue
    const outer=Math.abs(x)>48||z< -42||z>40
    if(!outer&&rnd()<.64)continue
    const h=(outer?4.3:2.8)+rnd()*3.2
    reserve(x,z,1.17)
    map.occlude(x,z,2.4,.7)
    k.bar(wood,[x,0,z],[x,h*.78,z],.19)
    const colour=[0xe96818,0x9b2c36,0xf4a326,0x176360,0xb64424,0x243f63][j%6]
    for(let i=0;i<3;i++)k.part(leaf,colour,[x+.7*Math.cos(i*2),h*(.58+i*.12),z+.63*Math.sin(i*2)],[h*.27,h*.295,h*.27],[0,j,0])
    for(let i=0;i<5;i++)k.part(rock,colour,[x+3*rnd()-1.5,.05,z+3*rnd()-1.5],[.19,.07,.11],[0,j,0])
  }
  for(const event of fireScore(part)){
    const {p,axis,at,colour,type}=event
    if(type==='shell'){
      // Riveted outrigger, striped tube and a lamp at its mouth.
      // Use the same socket as the rocket, even on an inverted rail.
      const {p:centre,up}=part.frame(at)
      const barrel=axis.clone().normalize()
      const back=p.clone().addScaledVector(barrel,-.42)
      k.zone=5
      k.bar(brass,centre.addScaledVector(up,-.32).toArray(),back.toArray(),.092,.25)
      k.bar(coal,back.toArray(),p.toArray(),.177)
      k.bar(brass,back.toArray(),back.addScaledVector(barrel,.12).toArray(),.188,.23)
      k.bar(colour,p.clone().addScaledVector(barrel,-.1).toArray(),p.toArray(),.19,4,at)
      k.dot(lemon,p.toArray(),.119,7,at)
      k.zone=0
    }else if(type!=='wheel'){
      k.zone=5
      const end=p.clone().addScaledVector(axis,.26/axis.length())
      k.bar(wood,p.toArray(),end.toArray(),.12)
      k.dot(colour,end.toArray(),.125,6,at)
      k.zone=0
    }
  }
  // Hoop portals follow the rolling train, including the inverted crown.
  for(const {rim,d,j} of portals(part)){
    k.zone=5
    for(let i=0;i<32;i++){
      k.bar(i%4?red:brass,rim[i].toArray(),rim[(i+1)%32].toArray(),.119,.23)
      if(i%2===0)k.dot(j%2?0xff7225:lemon,rim[i].toArray(),.145,6,d)
    }
    k.zone=0
  }
}
