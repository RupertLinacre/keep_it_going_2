import * as T from 'three'
import {Kit,lemon,pink,plum,aqua,blue,type V} from './kit.ts'
import {randomFor,slot,width,type Section} from './journey.ts'
import {Lightmap} from './lightmap.ts'
import * as village from './lapland.ts'
import * as fair from './midway.ts'
import {tau} from './motion.ts'

// Test the column and the arm linking it to the spine against the swept
// carriage body. The track can pass under itself at a different bank angle.
function supportFits(anchor:T.Vector3,top:T.Vector3,sweep:T.Vector3[]){
  const dx=top.x-anchor.x,dz=top.z-anchor.z
  const size=dx*dx+dz*dz
  for(const p of sweep){
    const y=Math.max(p.y-top.y,0)
    if(y>.65)continue
    const x=p.x-top.x,z=p.z-top.z
    if(x*x+z*z+y*y<.65**2)return false
    if(!size||p.y<top.y-.65)continue
    const u=Math.max(0,Math.min(1,-(x*dx+z*dz)/size))
    if((x+u*dx)**2+(z+u*dz)**2+(p.y-top.y)**2<.65**2)return false
  }
  return true
}

// Frame samples include both endpoints. A shared tangent and rail gauge at
// the sockets keep the two running rails continuous across independent tiles.
function railway(k:Kit,map:Lightmap,part:Section,snow:boolean){
  k.zone=1
  const steps=Math.ceil(part.length/1.94)*6
  const frames=Array.from({length:steps+1},(_,i)=>part.frame(part.length*i/steps))
  const sweep=frames.flatMap(({p,up})=>[.36,.82,1.27].map(h=>p.clone().addScaledVector(up,h)))
  function rail(i:number,side:number,drop:number):V{
    const {p,right,up}=frames[i]
    return p.clone().addScaledVector(right,side).addScaledVector(up,-drop).toArray()
  }
  for(let i=0;i<steps;i++){
    for(const side of [-.338,.338])k.bar(snow?0xe7b674:0xff8257,rail(i,side,.05),rail(i+1,side,.05),.056,snow?.13:.49)
    k.bar(snow?0xbf5f47:0x82d4ca,rail(i,-.415,.14),rail(i,.415,.14),.042,.13)
    // A tubular backbone and saddles make the twist readable edge-on.
    k.bar(snow?0x854450:0x337c98,rail(i,0,.34),rail(i+1,0,.34),.093,.10)
    if(i%2===0)k.bar(snow?0xc97850:0x65b9bd,rail(i,0,.14),rail(i,0,.34),.064,.13)
    if(i%6)continue
    const {p,up}=frames[i]
    if(i%12===0||p.y>4){
      k.bar(0xe29259,rail(i,.41,.13),rail(i,.41,.43),.029)
      k.dot(snow?0xffb548:lemon,rail(i,.41,.43),.109,snow?5:8)
    }
    if(up.y<0)continue
    const anchor=p.clone().addScaledVector(up,-.34)
    const top=anchor.clone()
    if(part.kind==='helix'&&Math.abs(Math.hypot(p.x,p.z)-6)<.18){
      // The riders lean towards the centre, so brace from the outside.
      top.x=p.x*1.23;top.z=p.z*1.23
    }
    if((part.kind==='loop'||part.kind==='double')&&p.y>2.84){
      top.z+=p.z<6?-1.36:1.36
    }
    if(!supportFits(anchor,top,sweep)){
      // Try both sides of a crossing, leaving a free span if neither fits.
      const found=[-1.5,1.5,-2.7,2.7].some(offset=>{
        top.copy(anchor).z+=offset
        return supportFits(anchor,top,sweep)
      })
      if(!found)continue
    }
    if(!top.equals(anchor))k.bar(0x78abb6,anchor.toArray(),top.toArray(),.064)
    k.bar(snow?0x725052:0x99bac5,[top.x,.04,top.z],top.toArray(),.073,.065)
    k.part('pole',0xddcec9,[top.x,.06,top.z],[.194,.12,.194])
    map.occlude(top.x,top.z,.55,.54)
  }
}

// No ride repeats inside the three visible sections. Each mechanism can
// therefore own one set of joints, even while the next tile is prepared.
const midway=[
  {name:'surf',zone:13,radius:10.8,depth:-9,colour:0xff456d},
  {name:'wheel',zone:14,radius:8.4,depth:-8.6,colour:0x6d5dff},
  {name:'pendulum',zone:10,radius:10,depth:-8,colour:0xff3978},
  {name:'waltzer',zone:11,radius:10,depth:-14,colour:0xff9841},
  {name:'helter',zone:12,radius:6.6,depth:-11,colour:0xff852e},
  {name:'swing',zone:9,radius:8,depth:-9,colour:0xff418a},
  {name:'sizzler',zone:3,radius:11.6,depth:-11,colour:0xff418a}
] as const
export function attraction(part:Section){
  const ride=midway[(part.id%midway.length+midway.length)%midway.length]
  // Front-facing rides have shallow rectangular stages.
  const extent=ride.name==='pendulum'?6.1:ride.name==='surf'||ride.name==='wheel'?5:ride.radius
  const z=part.kind==='helix'?-8.5-extent:ride.depth
  // Leave a clear view down the chute beside the first inversion.
  const x=ride.name==='helter'&&part.kind==='loop'?-6:0
  return {...ride,x,z}
}

export function landscape(seed:string,part:Section,snow:boolean){
  const k=new Kit(),map=new Lightmap(width,10)
  const random=randomFor(seed,part.id,snow?'village':'midway')
  const range=(a:number,b:number)=>a+random()*(b-a)
  const pick=(palette:number[])=>palette[Math.floor(random()*palette.length)]
  const helix=part.kind==='helix'
  k.joint=slot(part.id)
  railway(k,map,part,snow)
  k.zone=snow?4:0
  function pine(x:number,z:number,h:number){
    if(snow)village.tree(k,map,x,z,h)
    else {fair.tree(k,x,z,h,Math.floor(random()*12));map.occlude(x,z,h*.33)}
  }
  function lantern(x:number,z:number){
    if(snow)village.lamp(k,map,x,z)
    else fair.lamp(k,x,z)
    map.pool(x,z,3.7,0xffa147,22)
  }
  for(let i=0;i<17;i++){
    const x=-26.4+i*3.28
    const behindRide=!snow&&helix&&Math.abs(x)<11
    pine(x,range(-33,behindRide?-32:-28),range(3.6,7.7))
  }
  const stacks:T.Vector3[]=[]
  if(snow){
    const h=helix?10.4:range(9,12.8),z=helix?0:range(-9,-6)
    const clearing=part.id!==0&&random()<.44
    village.tree(k,map,0,z,h,true)
    map.pool(0,z,7.6,0xff613e,24)
    for(let j=0;j<11;j++){
      const a=tau*j/11
      village.gift(k,4*Math.sin(a),z+4*Math.cos(a),range(.48,.93),pick([pink,plum,aqua,0xd32a48]))
    }
    const huts=helix?[-19,-9,0,9,19]:clearing?[-13,3,15]:[-18,-7,7,18]
    for(const x of huts.concat([-18,17])){
      const front=stacks.length>=huts.length
      const cx=x+range(-1.5,1.5),cz=front?range(-6,-3):range(-22,-17)
      if(front&&clearing&&x>0){
        for(let i=0;i<5;i++)pine(cx+range(-3,3),cz+range(-2,2),range(3,6.8))
        continue
      }
      const angle=range(-.4,.4)-x*.009,size=range(.8,front?1.15:1)
      village.cabin(k,map,cx,cz,angle,size,pick([0xc65736,0x438683,0xb93949,0xb94c46]))
      stacks.push(new T.Vector3(1.58,5.86,-.71).multiplyScalar(size).applyAxisAngle(new T.Vector3(0,1,0),angle).add(new T.Vector3(cx,0,cz)))
    }
    for(const s of [-1,1]){
      const tz=helix?-6:range(-3,.5)
      village.tree(k,map,range(9.8,11.7)*s,tz,range(4.2,6.1),random()<.8)
      village.snowman(k,map,range(17,20)*s,1.7)
      lantern(14*s,1.4)
      for(let i=0;i<4;i++)pine(s*range(22.5,26.2),-23+4*i,range(3.2,6.5))
      pine(8*s,-12,range(3.2,5.3))
      pine(13*s,-10.7,range(3.1,5.1))
      lantern(s*range(4,7),helix?-10:-3.5)
      if(random()<.78)pine(6*s,range(11,13),range(2.9,4.6))
    }
    k.zone=5
    for(let j=0;j<24;j++)k.part('bead',0xe5edff,[range(-26,26),-.19,range(-25,16)],[1.72,.388,1.06])
    k.zone=4
  }else{
    const colors=[pink,blue,plum,0xe93a58,0x169baf]
    const {x:cx,z,radius,colour}=attraction(part)
    map.occlude(cx,z,radius,.8)
    map.pool(cx,z,radius+2,colour,24)
    if(cx<0){
      fair.pavilion(k,7,-12,pick(colors))
      fair.balloons(k,9,-9)
      lantern(3,-9)
      fair.figure(k,[5,0,-8.3],-.9,2)
      fair.figure(k,[6,0,-8],-.75,0)
    }
    if(helix)fair.pavilion(k,0,0,pick(colors))
    for(const s of [-1,1]){
      const x=s*range(14,18)
      const market=random()<.5
      const back=range(-22,-17)
      if(market){
        fair.booth(k,x,back,-s*.4,pick(colors))
        fair.booth(k,x+3.6*s,back+.38,-s*.2,pick(colors))
        fair.pavilion(k,s*21,-9,pick(colors))
      }else{
        fair.pavilion(k,x,back,pick(colors))
        fair.booth(k,s*21,-9,-s*.65,pick(colors))
      }
      const standZ=range(-3.3,-1.3)
      fair.booth(k,x,standZ,-s*.28,pick(colors))
      map.pool(x,standZ+1.4,3,0xff8c39,38)
      fair.balloons(k,x+2.4*s,standZ-.8)
      fair.figure(k,[x+.3,0,standZ+2.48],s*.68,Math.floor(random()*5))
      for(let i=0;i<3;i++){
        const a=range(-1,1)
        fair.figure(k,[s*(12.4+i*.91),0,-7+a],a+1.5,Math.floor(random()*5))
      }
      if(!helix&&radius<=8)fair.bench(k,s*6,0,-s*.32)
      fair.bench(k,s*(s<0&&cx<0?14.5:13),-10,-s*.75)
      lantern(s*12,-4)
      lantern(s*19,-12)
      for(let j=0;j<5;j++)pine(s*range(20,26),-26+2.8*j,range(2.7,5))
    }
  }
  for(const s of [-1,1]){
    lantern(s*23,2)
    lantern(s*17,10.7)
    pine(s*24,-3,range(3.4,5.9))
    pine(s*21,12,range(2.8,5.5))
    pine(s*18,15,range(2.6,4.4))
    pine(s*24,16,range(3.5,5.2))
    pine(s*12,16,range(2.4,3.8))
    if(random()>.5)pine(s*range(5,9),16,range(2.3,3.6))
    if(!snow){
      if(random()<.6)fair.balloons(k,s*20,10)
      else fair.bench(k,s*20,10,Math.PI)
    }else if(random()<.67)village.snowman(k,map,s*14.5,12)
  }
  return {k,map,stacks}
}
