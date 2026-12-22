import {rideFor,swingClimb,wheelHeight,wheelTrussDrop} from './midway-layout.ts'
import * as T from 'three'
import {Kit,lemon,pink,plum,aqua,blue,gold,cream,origin,type V} from './kit.ts'
import {randomFor,width,type Section} from './journey.ts'
import {Lightmap} from './lightmap.ts'
import * as village from './lapland.ts'
import * as fair from './midway.ts'
import {tau} from './motion.ts'
import {evergreen} from './evergreen.ts'
import {fir} from './tree-climb.ts'
import {frostPhase,glassPhase} from './winter-landmarks.ts'
import {fairyGarden} from './fairy-garden.ts'
import {festival} from './bonfire.ts'
import {tourScenery,type VillageFir} from './tour-scenery.ts'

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
function railway(k:Kit,map:Lightmap,part:Section,snow:boolean,others:Section[]){
  k.zone=1
  const steps=Math.ceil((part.flight?part.span:part.length)/1.94)*6
  // Leave the physical track on the snow while the sleigh follows the
  // airborne path. Both paths coincide before launch and after touchdown.
  const frames=Array.from({length:steps+1},(_,i)=>part.flight?
    part.runwayFrame(i/steps):part.frame(part.length*i/steps))
  if(part.flight){
    const sign=part.flight==='takeoff'?-1:1
    for(const side of [-1,1])for(let j=0;j<4;j++){
      const {p,right}=part.runwayFrame(.5+sign*(1+2.2*j)/part.span)
      const {x,z}=p.addScaledVector(right,side*1.45),h=1.94-j*.23
      for(let n=0;n<8;n++)k.part('pole',n%2?cream:0xd82339,[x,h*(n+.5)/8,z],[.087,h/8,.087])
      k.part('star',gold,[x,h+.2,z],[.29,.29,.46],[0,-.18,0],1.56)
      k.dot(0xffcf4e,[x,h+.2,z+.09],.113,6)
    }
  }
  const heights=[.36,.82,1.27,1.66]
  const sweep=frames.flatMap(({p,up})=>heights.map(h=>p.clone().addScaledVector(up,h)))
  // A high return can cross a different district. Include its swept
  // carriages when choosing where the columns reach the ground.
  for(const other of others){
    if(other===part)continue
    const offset=other.origin.clone().sub(part.origin)
    for(let d=0;d<other.length;d+=.3){
      const {p,up}=other.frame(d)
      p.add(offset)
      for(const h of heights)sweep.push(p.clone().addScaledVector(up,h))
    }
  }
  function rail(i:number,side:number,drop:number):V{
    const {p,right,up}=frames[i]
    return p.clone().addScaledVector(right,side).addScaledVector(up,-drop).toArray()
  }
  const feature=part.feature
  const tree=part.tree
  const wheel=feature?.name==='wheel'
  const first=feature?Math.round(steps*feature.entry/part.length):0
  const last=feature?Math.round(steps*feature.exit/part.length):0
  const stripe=snow?[0xff3953,0xffd26d]:[0xff439d,0x2bebfc]
  if(part.element||part.inversion){
    // A deeper lattice under the free spans and two differently coloured
    // edges make the roll visible even when looking along the sleepers.
    const chord=(i:number)=>rail(i,0,.34+.5*T.MathUtils.smoothstep(frames[i].p.y,2,6))
    for(let i=0;i<steps;i+=3){
      const d=part.length*i/steps
      if(part.inversion&&(d<part.inversion.entry||d>part.inversion.exit))continue
      if(frames[i].p.y>2||frames[i+3].p.y>2){
        k.bar(snow?0xb54351:0x6651b9,chord(i),chord(i+3),.069,.24)
        k.bar(gold,chord(i),rail(i+1,0,.34),.031,.22)
        k.bar(gold,rail(i+1,0,.34),chord(i+3),.031,.22)
      }
      const side=i%6?1:-1
      k.dot(stripe[side>0?1:0],rail(i,.451*side,.14),.105,6)
    }
  }
  if(part.cues){
    const c=part.cues
    const chord=(i:number)=>rail(i,0,.81)
    for(let i=0;i<steps;i+=3){
      const d=part.length*i/steps
      if((d<c.wheel||d>c.ridge)&&(d<c.roll||d>c.shore)&&
        (d<c.lakeLoop||d>c.returnBend)&&(d<c.corkscrew||d>c.finale))continue
      k.bar(0xd65431,chord(i),chord(i+3),.085,.21)
      k.bar(gold,chord(i),rail(i+1,0,.34),.04,.29)
      k.bar(gold,rail(i+1,0,.34),chord(i+3),.04,.29)
    }
  }
  if(feature){
    // A triangulated outer ring carries the wheel loop. On the spiral,
    // festoons hang from the outside rail, clear of the banked train.
    const at=(i:number):V=>{
      if(wheel)return rail(i,0,wheelTrussDrop(frames[i].p.y))
      const p=rail(i,.52,.2)
      p[1]-=.16+.41*Math.sin(Math.PI*(i-first)/12)**2
      return p
    }
    const palette=wheel?[pink,gold,aqua,plum]:[aqua,lemon,pink,cream]
    for(let i=first;i<last;i++){
      const j=i-first
      const p=at(i)
      k.bar(wheel?0x7647ac:gold,p,at(i+1),wheel?.093:.039,.27)
      if(wheel&&j%3===0){
        const next=Math.min(last,i+3)
        k.bar(0xffae54,p,rail(i,0,.34),.037,.26)
        k.bar(0xf58749,p,rail(next,0,.34),.041,.26)
      }else if(!wheel&&j%12===0)k.bar(gold,p,rail(i,.39,.13),.04,.18)
      if(j%2)continue
      const point=frames[i].p
      const a=wheel?Math.atan2(point.x,wheelHeight-point.y):Math.atan2(point.x,point.z-feature.depth)
      k.zone=feature.zone
      k.dot(palette[Math.floor(j/8)%4],p,wheel?.14:.113,wheel?6:5,(a+tau)%tau)
      k.zone=1
    }
    if(wheel){
      // Crown the outer rail like the marquee loop on the original line.
      const [x,y,z]=at(Math.round((first+last)/2))
      k.bar(gold,[x,y,z],[x,y+1.32,z],.088)
      k.part('star',gold,[x,y+1.47,z],[1.12,1.12,.78],origin,1.64)
      k.part('star',lemon,[x,y+1.47,z+.18],[.74,.74,.48],origin,3)
    }
  }
  const posts=new Map<number,T.Vector3>()
  function post(top:T.Vector3){
    k.bar(snow?0x725052:0x99bac5,[top.x,.04,top.z],top.toArray(),.073,.065)
    k.part('pole',0xddcec9,[top.x,.06,top.z],[.194,.12,.194])
    map.occlude(top.x,top.z,.55,.54)
  }
  // Hang the inverted spans from portals. Probe both uprights against
  // the full route as the batwing also threads a lower track through here.
  if(part.element==='stall'||part.element==='batwing'){
    const offset=part.element==='stall'?7:9
    for(const side of [-1,1]){
      const i=frames.findIndex(({p,up})=>Math.abs(p.x-side*offset)<.2&&up.y<-.96)
      if(i<0)continue
      const anchor=new T.Vector3(...rail(i,0,.84))
      for(const dir of [-1,1]){
        const top=anchor.clone()
        for(const reach of [2.35,3.25,4.7]){
          top.z=anchor.z+dir*reach
          if(!supportFits(anchor,top,sweep))continue
          post(top)
          k.bar(gold,anchor.toArray(),top.toArray(),.064,.16)
          k.part('pole',snow?0xb53945:0x5346a5,top.toArray(),[.17,.32,.17])
          k.dot(snow?lemon:stripe[dir>0?1:0],[top.x,top.y+.24,top.z],.15,6)
          break
        }
      }
    }
  }
  for(let i=0;i<steps;i++){
    const special=i>=first&&i<last
    const d=part.length*i/steps
    const insert=part.inversion&&d>=part.inversion.entry&&d<=part.inversion.exit?part.inversion:null
    const turn=tree?.turn(d)
    const climbing=turn!==undefined&&turn>=0&&turn<fir.turns
    const crossing=part.crossings
    const ice=crossing?d-crossing.cave:Infinity
    const glass=crossing?d-crossing.globe:Infinity
    const frozen=Math.abs(ice)<13,inside=Math.abs(glass)<11
    if((frozen||inside)&&i%3===0){
      k.zone=4
      for(const side of [-1,1])k.dot(frozen?0x74faff:lemon,rail(i,.43*side,.15),.091,frozen?4.5:2.3,
        frozen?frostPhase(ice):glassPhase(glass))
      k.zone=1
    }
    const magic=part.magic
    const enchanted=magic&&((d>magic.moon&&d<magic.ridge)||(d>magic.roll&&d<magic.lotus))
    if(enchanted&&i%3===0){
      const a=rail(i,0,.82)
      k.bar(0xb15acd,a,rail(i+3,0,.82),.075,.27)
      k.bar(gold,a,rail(i+1,0,.34),.035,.3)
      k.bar(gold,rail(i+1,0,.34),rail(i+3,0,.82),.035,.3)
      k.dot(i%6?0xff90de:0x65ffee,a,.133,5)
    }
    const enamel=magic?0xffca57:frozen?0x9edfff:climbing?0xffbe40:special?(wheel?0xff4982:0x20ecdb):snow?0xe7b674:part.cues?0xff9e41:0xff8257
    for(const side of [-.338,.338]){
      const colour=part.element||insert?stripe[side>0?1:0]:enamel
      k.bar(colour,rail(i,side,.05),rail(i+1,side,.05),.056,(part.cues||magic) ? .21 : snow&&!part.element?.13:.49)
    }
    k.bar(climbing&&i%4<2?cream:snow?0xbf5f47:0x82d4ca,rail(i,-.415,.14),rail(i,.415,.14),.042,.13)
    // A tubular backbone and saddles make the twist readable edge-on.
    k.bar(magic?0x88509c:snow?0x854450:0x337c98,rail(i,0,.34),rail(i+1,0,.34),.093,.10)
    if(i%2===0)k.bar(snow?0xc97850:0x65b9bd,rail(i,0,.14),rail(i,0,.34),.064,.13)
    if(climbing&&i%3===0){
      k.zone=6
      k.bar(gold,rail(i,.42,.14),rail(i,.55,.42),.033)
      k.dot(i%6?0xff4532:0xffce51,rail(i,.55,.42),.122,6.7,turn)
      k.zone=1
    }
    if(i%6)continue
    const {p,up}=frames[i]
    if(!special&&!insert&&!climbing&&!part.element&&!frozen&&!inside&&(i%12===0||p.y>4)){
      k.bar(0xe29259,rail(i,.41,.13),rail(i,.41,.43),.029)
      k.dot(magic?(i%24?0xff72bc:0x9affed):snow?0xffb548:lemon,rail(i,.41,.43),.109,snow?5:8)
    }
    if(up.y<0||insert&&p.y>insert.center.y-2)continue
    if(part.element&&p.y>5&&i%18)continue
    // Bridge the pedestrian crossings without putting columns
    // through the walking lanes or across the loading queues.
    if(magic){
      if(enchanted&&p.y>3.5)continue
    }else if(part.cues){
      const c=part.cues
      if(((d>c.wheel&&d<c.ridge)||(d>c.lakeLoop&&d<c.returnBend))&&p.y>3)continue
      if(d>c.corkscrew&&d<c.finale&&p.y>4.5)continue
    }else if(part.district&&!snow&&!special){
      const x=p.x+part.origin.x,z=p.z+part.origin.z
      if((Math.abs(z-14)<2.2&&Math.abs(x-4)<5)||
        (Math.abs(z+17)<2.2&&Math.abs(x-24)<2)||
        (Math.abs(x+26)<2.3&&z< -42)||
        (Math.abs(x-11)<2.2&&Math.abs(z-2)<2)||
        (Math.abs(z-4)<1.8&&Math.abs(x+12)<4))continue
    }
    const anchor=p.clone().addScaledVector(up,-.34)
    const top=anchor.clone()
    let column=-1
    if(climbing){
      if(i%24)continue
      const a=tau*turn
      top.x+=1.12*Math.sin(a)
      top.z+=1.12*Math.cos(a)
    }else if(special&&!wheel&&feature){
      // Both decks share a ring of evenly spaced columns. Attach each
      // cantilever to the closest saddle on its turn.
      const count=18,stations=count*feature.turns
      const n=Math.round((i-first)*stations/(last-first))
      if(Math.round((first+n*(last-first)/stations)/6)*6!==i)continue
      column=n%count
      const a=tau*column/count,r=swingClimb.radius+1.15
      top.x=r*Math.sin(a)
      top.z=feature.depth+r*Math.cos(a)
    }else if(!feature&&!tree&&part.kind==='helix'&&Math.abs(Math.hypot(p.x,p.z)-6)<.18){
      // The riders lean towards the centre, so brace from the outside.
      top.x=p.x*1.23;top.z=p.z*1.23
    }
    if(wheel&&special&&p.y>2.84){
      top.x+=Math.sign(p.x)*1.03
    }else if((part.kind==='loop'||part.kind==='double')&&p.y>2.84){
      top.z+=p.z<6?-1.36:1.36
    }
    if(!supportFits(anchor,top,sweep)){
      if(column>=0)continue
      // Try both sides of a crossing, leaving a free span if neither fits.
      const found=[-1.5,1.5,-2.7,2.7].some(offset=>{
        top.copy(anchor).z+=offset
        return supportFits(anchor,top,sweep)
      })
      if(!found)continue
    }
    if((special||climbing)&&!top.equals(anchor)){
      k.bar(gold,[top.x,top.y-.73,top.z],anchor.toArray(),.046,.18)
      k.part('pole',climbing?0xff3445:wheel?pink:aqua,[top.x,top.y-.7,top.z],[.131,.19,.131],origin,.42)
    }
    if(!top.equals(anchor))k.bar(0x78abb6,anchor.toArray(),top.toArray(),.064)
    if(column>=0)posts.set(column,top)
    else post(top)
  }
  for(const top of posts.values())post(top)
}

export function attraction(part:Section){
  if(part.element)return {name:'track',zone:1,radius:6,colour:0xff9252,x:0,z:-15} as const
  const ride=rideFor(part.plot)
  // Front-facing rides have shallow rectangular stages.
  const extent=ride.name==='pendulum'?6.1:ride.name==='surf'?5:ride.radius
  const z=!part.feature&&part.kind==='helix'?-8.5-extent:ride.depth
  // Leave a clear view down the chute beside the first inversion.
  const x=ride.name==='helter'&&part.kind==='loop'?-6:0
  return {...ride,x,z}
}

export function landscape(seed:string,part:Section,snow:boolean,map=new Lightmap(width,10),others:Section[]=[],decorate?:VillageFir|null){
  const k=new Kit()
  if(part.district)map.offset.copy(part.origin)
  const random=randomFor(seed,part.id,snow?'village':'midway')
  const range=(a:number,b:number)=>a+random()*(b-a)
  const pick=(palette:number[])=>palette[Math.floor(random()*palette.length)]
  const helix=part.kind==='helix'
  k.joint=part.joint
  railway(k,map,part,snow,others)
  if(part.district){
    const stacks=tourScenery(k,map,part.district,snow,part.id,others,decorate)
    if(part.cues)festival(k,map,part)
    if(part.magic)fairyGarden(k,map,part)
    if(part.tree)evergreen(k,map)
    return {k,map,stacks}
  }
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
    const h=helix?10.4:part.element?(part.element==='stall'?5.8:7.2):range(9,12.8)
    const z=helix?0:part.element?-7:range(-9,-6)
    const clearing=part.id!==0&&random()<.44
    if(part.cues)festival(k,map,part)
    if(part.tree)evergreen(k,map)
    else {
      village.tree(k,map,0,z,h,true)
      map.pool(0,z,7.6,0xff613e,24)
      for(let j=0;j<11;j++){
        const a=tau*j/11
        village.gift(k,4*Math.sin(a),z+4*Math.cos(a),range(.48,.93),pick([pink,plum,aqua,0xd32a48]))
      }
    }
    const huts=helix?[-19,-9,0,9,19]:clearing?[-13,3,15]:[-18,-7,7,18]
    for(const x of huts.concat([-18,17])){
      const front=stacks.length>=huts.length
      const cx=x+range(-1.5,1.5),cz=front?range(-6,-3):part.tree?-24:range(-22,-17)
      if(front&&clearing&&x>0){
        for(let i=0;i<5;i++)pine(cx+range(-3,3),cz+range(-2,2),range(3,6.8))
        continue
      }
      const angle=range(-.4,.4)-x*.009,size=range(.8,front?1.15:1)
      village.cabin(k,map,cx,cz,angle,size,pick([0xc65736,0x438683,0xb93949,0xb94c46]))
      stacks.push(new T.Vector3(1.58,5.86,-.71).multiplyScalar(size).applyAxisAngle(new T.Vector3(0,1,0),angle).add(new T.Vector3(cx,0,cz)))
    }
    for(const s of [-1,1]){
      const tz=part.tree?-13:helix?-6:range(-3,.5)
      village.tree(k,map,(part.tree?15.6:range(9.8,11.7))*s,tz,range(4.2,6.1),random()<.8)
      village.snowman(k,map,range(17,20)*s,1.7)
      lantern(14*s,part.element?-.6:1.4)
      for(let i=0;i<4;i++)pine(s*range(22.5,26.2),-23+4*i,range(3.2,6.5))
      if(!part.tree){
        pine(8*s,-12,range(3.2,5.3))
        pine(13*s,-10.7,range(3.1,5.1))
        lantern(s*range(4,7),helix?-10:-3.5)
      }
      if(random()<.78)pine(6*s,range(part.element?12:11,13),range(2.9,4.6))
    }
    k.zone=5
    for(let j=0;j<24;j++)k.part('bead',0xe5edff,[range(-26,26),-.19,range(-25,16)],[1.72,.388,1.06])
    k.zone=4
  }else{
    const colors=[pink,blue,plum,0xe93a58,0x169baf]
    const {x:cx,z,radius,colour}=attraction(part)
    map.occlude(cx,z,radius,.8)
    map.pool(cx,z,radius+2,colour,24)
    if(part.element){
      fair.pavilion(k,0,z,pick(colors))
      for(const s of [-1,1]){
        const lens=s<0?pink:blue
        k.part('drum',0x242050,[s*9,.15,13],[.52,.3,.52])
        k.part('drum',gold,[s*9,.32,13],[.4,.08,.4])
        k.dot(lens,[s*9,.42,13],.28,3)
        map.pool(s*9,13,1.7,lens,12)
        fair.booth(k,7*s,z+3,-s*.32,pick(colors))
        fair.balloons(k,9*s,z+2)
        lantern(4*s,z+6)
        fair.figure(k,[s*6,0,z+5],s*.6,Math.floor(random()*5))
        pine(8*s,z-5,range(4.5,7))
      }
    }
    if(cx<0){
      fair.pavilion(k,7,-12,pick(colors))
      fair.balloons(k,9,-9)
      lantern(3,-9)
      fair.figure(k,[5,0,-8.3],-.9,2)
      fair.figure(k,[6,0,-8],-.75,0)
    }
    if(helix&&!part.feature)fair.pavilion(k,0,0,pick(colors))
    for(const s of [-1,1]){
      const x=s*range(part.feature?16:14,18)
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
      const standZ=part.feature?.name==='wheel'&&s>0?range(-5.4,-4.6):range(-3.3,-1.3)
      fair.booth(k,x,standZ,-s*.28,pick(colors))
      map.pool(x,standZ+1.4,3,0xff8c39,38)
      fair.balloons(k,x+2.4*s,standZ-.8)
      fair.figure(k,[x+.3,0,standZ+2.48],s*.68,Math.floor(random()*5))
      for(let i=0;i<3;i++){
        const a=range(-1,1)
        fair.figure(k,[s*((part.feature?13.2:12.4)+i*.91),0,-7+a],a+1.5,Math.floor(random()*5))
      }
      if(!helix&&radius<=8)fair.bench(k,s*6,0,-s*.32)
      fair.bench(k,s*(s<0&&cx<0?14.5:13),-10,-s*.75)
      lantern(s*(part.feature?13.6:12),part.feature?.name==='wheel'?-6.6:-4)
      lantern(s*19,-12)
      for(let j=0;j<5;j++)pine(s*range(20,26),-26+2.8*j,range(2.7,5))
    }
  }
  for(const s of [-1,1]){
    lantern(s*23,part.feature?.name==='wheel'?-.5:2)
    lantern(s*17,part.element?12:10.7)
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
