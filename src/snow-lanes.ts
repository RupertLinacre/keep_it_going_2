import {CatmullRomCurve3,Vector3} from 'three'
import {Kit,origin,cream,lemon,gold,navy,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {firePhase,icePhase,skating,type WireBuilding} from './festive.ts'
import type {House} from './village-houses.ts'
import {lamp} from './lapland.ts'
import {bench} from './midway.ts'
import {tau} from './motion.ts'

export type Corner=[number,number]
const snow=0xe7f4ff,wood=0x773936,red=0xd32336,pine=0x097469
function lane(map:Lightmap,r:number,...points:Corner[]){
  const curve=new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)))
  const n=Math.ceil(curve.getLength()*4)
  for(let i=0;i<=n;i++){
    const p=curve.getPointAt(i/n)
    map.pave(p.x,p.z,r)
  }
}

// Model the short walk from the actual doorstep in house coordinates.
// The junction is in town coordinates, even for a shop on a different tile.
export function doorstep(map:Lightmap,x:number,z:number,yaw:number,size:number,style:House,[a,b]:Corner){
  const u=style==='bakery'||style==='toys'?-1.64:0
  const front=(v:number):Corner=>[x+size*(Math.cos(yaw)*u+Math.sin(yaw)*v),z+size*(Math.cos(yaw)*v-Math.sin(yaw)*u)]
  lane(map,.67*size,front(2.35),front(3.05),[a-map.offset.x,b-map.offset.z])
}

// All streets share one atlas. The distances unite at junctions before
// shading, so there are no overlapping strips or seams under the snow.
export function streets(map:Lightmap){
  const path=(r:number,...p:Corner[])=>lane(map,r,...p)
  // Station walk, pond, clock square and the east market.
  path(1.56,[-29,10],[-22,10],[-16,10],[-9,9.1],[-4,9],[2,7],[7,4],[12,3],[18,4],[24,6],[30,5],[36,1])
  path(1,[-16,10],[-14,6],[-14,1],[-11,-1.4],[-7,-1.6],[-4,1],[-4,5],[-4,9])
  path(1.12,[-4,1],[1,.4],[5,-1],[12,-1])
  map.pave(12,-1,6.2)
  path(1.35,[12,-1],[12,-9],[12,-11],[18,-10],[26,-11],[32,-7],[36,1],[44,4],[51,2])
  path(.98,[12,-11],[6,-10],[2,-7],[1,.4])
  // The hill road splits at the tree, meeting again below the globe.
  path(1.1,[12,-11],[12,-16],[16,-24],[13,-31],[8.7,-37],[1,-41],[-9,-37],[-13,-31],[-16,-23],[-12,-16],[-11,-12],[-6,-11],[6,-10])
  path(1.12,[1,-41],[-7,-46],[-15,-45],[-22,-44],[-29,-43],[-34,-37],[-33,-29],[-27,-23],[-23,-16],[-24,-8],[-22,2],[-22,10])
  path(.94,[-23,-16],[-16,-16],[-11,-12])
  path(.94,[-27,-23],[-22,-27],[-16,-23])
  path(.97,[26,-11],[26,-20],[23,-27],[17,-29],[13,-31])
  path(.88,[23,-27],[26,-37],[23,-45],[14,-49],[3,-48],[-7,-46])
  // Walk around the foot of the ice ridge, leaving the entrances clear.
  path(1.04,[36,1],[41,-6],[50,-7],[57,-13],[56,-21],[59,-30],[55,-36],[49,-36])
  // The chalets along the reindeer runway.
  path(1.1,[-22,10],[-31,11],[-38,10],[-44,10],[-46,16],[-40,20],[-36,28],[-30,31],[-21,31],[-10,31],[1,31],[11,30],[19,30],[26,27],[33,23],[39,26],[41,28])
  path(1.04,[-38,10],[-35,14],[-31,19],[-24,21],[-17,17],[-16,10])
  path(1.12,[-30,31],[-31,25],[-31,19])
  path(1.3,[2,7],[1,13],[3,21],[1,31])
  path(1.2,[24,6],[23,11],[20,16],[21,20],[19,30])
  path(1.14,[-17,17],[-8,18],[2,18],[13,16],[20,16],[28,16],[35,15],[42,12],[48,7],[51,2])
  path(.91,[35,15],[33,23])
  for(const [x,z,r] of [[-22,10,2.6],[-9,9.1,2.2],[24,6,3.7],[-22,-44,2.45],[-31,19,2.5],[11,30,2.45],[35,15,2.95]])map.pave(x,z,r)
}

function fence(k:Kit,map:Lightmap,x:number,z:number,yaw:number,n:number){
  k.local([x,0,z],[0,yaw,0],()=>{
    const w=1.62*n
    for(let i=0;i<=n;i++){
      const a=i*1.62
      k.part('box',wood,[a,.55,0],[.21,1.1,.21])
      k.part('soft',snow,[a,1.12,0],[.32,.2,.32])
      map.occlude(x+a*Math.cos(yaw),z-a*Math.sin(yaw),.46)
    }
    for(const y of [.37,.84])k.part('box',wood,[w*.5,y,0],[w,.145,.124])
    k.part('box',snow,[w*.5,.94,0],[w,.086,.184])
  })
}

export function person(k:Kit,coat:number,hat:number,skating=false){
  k.part('taper',coat,[0,.71,0],[.337,.66,.337])
  k.part('bead',0xffbf8a,[0,1.27,0],[.29,.32,.29])
  k.part('bead',hat,[0,1.45,0],[.325,.265,.32])
  k.part('pole',cream,[0,1.42,0],[.34,.115,.34])
  k.dot(cream,[0,1.765,0],.108)
  k.part('pole',hat,[0,1.01,0],[.3,.155,.3])
  k.part('soft',hat,[.14,.84,.29],[.134,.395,.09],[0,0,.25])
  for(const s of [-1,1]){
    const foot=skating?s*.19:0
    k.dot(navy,[s*.11,1.27,.269],.035)
    k.bar(navy,[s*.13,.51,0],[s*.14,.12,foot],.085)
    k.part('soft',navy,[s*.14,.119,foot+.05],[.186,.182,.29])
    if(skating)k.part('box',cream,[s*.14,.029,foot+.06],[.041,.057,.41])
    const hand:V=skating?[s*.62,.86+s*.11,.1]:[s*.365,.637,.116]
    k.bar(coat,[s*.2,.9,0],hand,.101)
    k.dot(hat,hand,.12)
  }
}

const skater=57
export function poseSkaters(k:Kit,x:number,z:number,metres:number){
  const {rx,rz,rate,offset}=skating
  for(let i=0;i<2;i++){
    const t=metres*rate+i*offset
    const dx=rx*Math.sin(t),dz=rz*Math.cos(t)
    k.joints[skater+i].makeRotationY(Math.atan2(rx*Math.cos(t),-rz*Math.sin(t)))
      .setPosition(x+skating.x+dx,.194,z+skating.z+dz)
  }
}

function brazier(k:Kit,map:Lightmap,x:number,z:number,seed:number){
  map.occlude(x,z,1.15,.81)
  k.local([x,0,z],origin,()=>{
    k.part('drum',navy,[0,.18,0],[.56,.36,.56])
    k.part('taper',0x6a3542,[0,.44,0],[.78,.49,.78],[0,0,Math.PI])
    k.part('drum',gold,[0,.7,0],[.8,.09,.8])
    k.part('drum',0xff3612,[0,.76,0],[.73,.07,.73],origin,2.2,firePhase+seed)
    for(const side of [-1,1]){
      k.bar(wood,[-.6,.84,side*.32],[.6,.85,-side*.32],.103)
    }
    for(let i=0;i<7;i++){
      const a=i*tau/7,r=i?.4:0
      const h=i?.77+.25*Math.cos(i*3):1.43
      k.part('cone',i%2?0xff5216:0xff9d22,[r*Math.sin(a),.78+h*.5,r*Math.cos(a)],
        [.247,h,.247],[0,0,Math.cos(a)*.24],4.6,firePhase+seed+i)
      k.part('bulb',lemon,[.32*Math.sin(a),1.32,.32*Math.cos(a)],[.047,.068,.047],origin,6,firePhase+100+seed+i)
    }
    k.lightCue=firePhase+seed
    k.spill([0,1.29,0],0xff681a,5.6)
    k.lightCue=-1
  })
}

function rink(k:Kit,map:Lightmap){
  const {x,z}=skating
  k.part('disc',snow,[x,.05,z],[4.11,.14,3.42])
  k.part('disc',0x188bff,[x,.14,z],[3.92,.1,3.19],origin,1,icePhase)
  // A ring of submerged lamps casts blue light onto the skaters and snow.
  for(let i=0;i<14;i++){
    const a=tau*i/14
    k.spill([x+3.76*Math.sin(a),.28,z+3.1*Math.cos(a)],i%2?0x197aff:0x20ccff,1.78)
  }
  k.spill([x,.31,z],0x198eff,3.2)
  for(const side of [-1,1])brazier(k,map,x+side*2.95,z+3.28,side<0?0:17)
  for(let i=0;i<28;i++){
    const a=tau*i/28
    k.part('bead',snow,[x+4*Math.sin(a),.109,z+3.29*Math.cos(a)],[.54,.23+.051*Math.cos(7*a),.46])
  }
  // Curved blade marks catch the blue of the ice.
  for(let i=0;i<3;i++){
    const a=1.87*i
    const at=(j:number):V=>[x+(2.78-.24*i)*Math.sin(a+j*.18),.191,z+(1.95+.19*i)*Math.cos(a+j*.18)]
    for(let j=0;j<15;j++)k.bar(0x99edff,at(j),at(j+1),.019,1.22)
  }
  for(const s of [-1,1]){
    const a=x+s*3.58
    lamp(k,map,a,z-2.34)
    map.pool(a,z-2.34,3.4,0xffaf54,31)
  }
  const cable=(i:number):V=>[x+3.58*(i/7-1),2.94-.49*Math.sin(Math.PI*i/14),z-2.34]
  for(let i=1;i<=14;i++){
    k.bar(wood,cable(i-1),cable(i),.023)
    const [a,h,b]=cable(i-.5)
    k.dot(i%4===0?red:lemon,[a,h-.1,b],.082,5.4)
    if(i===4||i===11)k.part('star',gold,[a,h-.39,b],[.21,.21,.33],origin,2.6)
  }
  const joint=k.joint
  const base=k.base
  k.base=base.clone().identity()
  for(let i=0;i<2;i++){
    k.joint=skater+i
    k.local(origin,[0,0,.17],()=>person(k,i?pine:red,i?red:gold,true))
  }
  k.joint=joint
  k.base=base
}

function postbox(k:Kit,map:Lightmap,x:number,z:number,yaw:number){
  map.occlude(x,z,.95,.71)
  k.local([x,0,z],[0,yaw,0],()=>{
    k.part('pole',navy,[0,.159,0],[.47,.318,.47])
    k.part('drum',red,[0,.922,0],[.409,1.4,.409])
    k.part('drum',gold,[0,1.53,0],[.46,.077,.46])
    k.part('drum',red,[0,1.644,0],[.508,.18,.508])
    k.part('bead',snow,[0,1.72,0],[.54,.17,.54])
    k.part('box',navy,[0,1.26,.391],[.52,.112,.089])
    k.part('star',gold,[0,.773,.416],[.19,.19,.25],origin,.43)
    k.part('soft',cream,[.1,1.24,.52],[.251,.025,.24],[.24,-.15,0])
  })
}

// Timber market cabins in the open spaces between the larger shops.
function stall(k:Kit,map:Lightmap,x:number,z:number,yaw:number,paint:number){
  map.occlude(x,z,2.7,.8)
  k.local([x,0,z],[0,yaw,0],()=>{
    k.part('soft',wood,[0,.53,0],[3.34,1.06,1.91])
    k.part('box',paint,[0,1.47,-.87],[3.22,2.63,.19])
    k.part('soft',0xffad42,[0,1.68,-.74],[2.81,1.31,.11],origin,1.93)
    k.part('soft',wood,[0,1.075,.85],[3.66,.21,.68])
    for(const s of [-1,1]){
      k.part('box',wood,[s*1.56,1.66,.81],[.15,1.8,.15])
      k.part('soft',paint,[s*.89,2.78,0],[2.12,.31,2.63],[0,0,-s*.49])
      k.part('soft',snow,[s*.9,2.97,0],[2.15,.24,2.71],[0,0,-s*.49])
      for(let i=1;i<=5;i++)k.dot(lemon,[s*i*.331,3.14-.179*i,1.33],.083,5)
      for(let i=1;i<=3;i++){
        k.part('pole',i%2?paint:cream,[s*i*.41,1.344,.88],[.149,.34,.149])
        k.part('pole',gold,[s*i*.41,1.49,.88],[.158,.073,.158])
      }
    }
    k.part('star',gold,[0,3.23,1.394],[.38,.38,.48],origin,3)
    k.spill([0,1.9,1.18],0xffa436,2)
  })
}

export function town(k:Kit,map:Lightmap,wire:WireBuilding){
  streets(map)
  rink(k,map)
  postbox(k,map,1.7,4.54,-.36)
  postbox(k,map,-34,9.15,.31)
  postbox(k,map,20.8,28.79,-.38)
  for(const [x,z,yaw,n] of [
    [-22,7.4,.08,3],[-12,11.6,0,4],[3,8.4,.46,3],[17,6.28,-.28,3],
    [-19,-7.4,1.11,3],[21,-8,.09,4],[-30,-39,.32,3],[-19,-46,-.11,3],
    [-39,12,-.31,3],[-29,21.6,.31,3],[-16,20.5,.08,4],[6,19,.24,4],
    [-33,29.6,.12,3],[-23,33,.04,4],[4,32,.06,4],[30,27,.44,3],[42,10,.58,3],
    [25,-23,.97,3],[-24,-23,1.21,3],[50,-4,.48,3]
  ])fence(k,map,x,z,yaw,n)
  for(const [x,z,a] of [[-11,10.9,3],[6,2.15,-.78],[17,-5,-.68],[31,12,.44],[-23,23,2.97],[-29,-40,.78],[8,28,.21]]){
    bench(k,x,z,a)
    map.occlude(x,z,1.58)
  }
  for(const [x,z,yaw,paint] of [[23.5,1,.16,red],[32,7.9,-.26,pine],[-25,17.65,.12,red],
    [9,24,-.3,red],[-30,-46,.28,pine]]){
    wire(x,z,()=>stall(k,map,x,z,yaw,paint))
  }
  for(const [x,z] of [[-19,8],[-2,10.4],[6,6.74],[20,7],[28,3],[38,14],[14,16.9],[0,21],[-12,16.6],
    [-29,9],[-39,19],[-24,-11],[-30,-25],[27,-13],[32,-4],[53,-8],[-19,-42],[3,-40],[24,-27]]){
    lamp(k,map,x,z)
    map.pool(x,z,3.49,0xffad46,33)
  }
  for(const [x,z,yaw] of [[-13,8,-1.3],[-4.8,9.3,-.6],[3,5,1.4],[16,2.5,-.7],[23.5,4,3.43],[25,6,-1],[32,10.25,2.8],
    [-27,19.4,2.5],[-24,20,-1],[-30,-43,3.14],[-33,-36,.4],[8,27,3.1],[14,30,-1.9],[-35,11,.79]]){
    k.local([x,0,z],[0,yaw,0],()=>person(k,x%2?pine:red,x%3?gold:pine))
    map.occlude(x,z,.75,.85)
  }
}
