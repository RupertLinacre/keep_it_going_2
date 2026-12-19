import {Kit,cream,gold,lemon,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import * as village from './lapland.ts'
import {tau} from './motion.ts'
import {lake,globe} from './tour.ts'

const snow=0xeff8ff,cranberry=0xac1d37,brass=0xe99b39
// Negative phases below -1 are distance cues in the village light zone.
// Reserve a separate band for the globe, which comes after the ice.
export const frostPhase=(distance:number)=>-32-distance
export const glassPhase=(distance:number)=>-96-distance

export function shoreline(k:Kit,map:Lightmap){
  const x=lake.x-map.offset.x,z=lake.z-map.offset.z
  k.local([x,0,z],origin,()=>{
    // A scalloped lip of windblown snow with two gaps for the low rail.
    for(let j=0;j<82;j++){
      const a=tau*j/82
      if(Math.abs(Math.sin(a-.52))<.115)continue
      const r=lake.radius+.18*Math.cos(7*a)
      k.part('bead',snow,[r*Math.sin(a),.012,r*Math.cos(a)],
        [.84,.19+.12*Math.sin(j*4),.47+.18*Math.cos(j*2)],[0,a,0])
    }
    // Faceted blue crystals light up in sequence around the shoreline.
    for(let j=0;j<12;j++){
      const a=tau*j/12
      if(j===1||j===7)continue
      const u=13.1*Math.sin(a),v=13.1*Math.cos(a)
      const phase=frostPhase(8+.26*j)
      k.local([u,0,v],[0,a,0],()=>{
        for(let i=-1;i<=1;i++){
          const h=i===0?1.42+.54*Math.sin(7*j):.86
          const tilt=-i*.38
          k.part('pole',i?0x70bcff:0x78e5ff,[.49*i,.5*h,0],[.23,h,.23],[0,0,tilt],.92,phase)
          k.part('cone',0xc1f8ff,[.74*i,h+.14,0],[.23,.52,.23],[0,0,tilt],1.8,phase)
        }
        k.dot(0x86faff,[0,.34,-.32],.16,6,phase)
      })
    }
    // Two short timber jetties and the lanterns reflected in the ice.
    for(const yaw of [-1.11,2.54]){
      k.local(origin,[0,yaw,0],()=>{
        for(let j=0;j<10;j++)k.part('soft',0x9a6044,[0,.26,10.9+.4*j],[2.76,.21,.38])
        for(const i of [-1,1]){
          k.part('pole',0x66343a,[i*1.19,.59,11.1],[.16,1.18,.16])
          k.part('soft',0xffb439,[i*1.19,1.33,11.1],[.4,.52,.4],origin,5)
          k.part('cone',snow,[i*1.19,1.69,11.1],[.41,.35,.41])
          k.spill([i*1.19,.78,11.1],0xff8c33,1.14)
        }
      })
    }
  })
}

export function snowGlobe(k:Kit,map:Lightmap){
  const x=globe.x-map.offset.x,z=globe.z-map.offset.z
  map.occlude(x,z,11,.88)
  k.local([x,0,z],origin,()=>{
    // Turned lacquer base with brass mouldings, star inlays and footlights.
    k.part('disc',cranberry,[0,.96,0],[8.06,1.77,8.06])
    for(const [r,y,h] of [[8.43,.14,.28],[8.25,.41,.26],[8.32,1.6,.19],[8.49,1.79,.22]]){
      k.part('disc',brass,[0,y,0],[r,h,r],origin,.22)
    }
    k.part('disc',snow,[0,1.945,0],[8.39,.21,8.39])
    for(let j=0;j<48;j++){
      const a=tau*j/48,phase=glassPhase(-6*Math.sin(a))
      k.local(origin,[0,a,0],()=>{
        if(j%2===0)k.part('star',gold,[0,1,8.09],[.43,.43,.51],origin,2.7,phase)
        else k.dot(lemon,[0,1,8.12],.125,5,phase)
        k.dot(j%3?cream:0xff5554,[0,1.83,8.44],.088,4,phase)
      })
    }
    // Gold collars follow the intersection of each tunnel with the sphere.
    for(const side of [-1,1]){
      const at=(i:number):V=>{
        const a=tau*i/40
        const y=globe.railY+globe.portalHeight+globe.portalRadius*Math.sin(a)
        const z=globe.railZ+globe.portalRadius*Math.cos(a)
        return [side*Math.sqrt(globe.radius**2-(y-globe.y)**2-z*z),y,z]
      }
      for(let i=0;i<40;i++){
        k.bar(i%4<2?brass:cranberry,at(i),at(i+1),globe.trim,.24)
        if(i%2===0)k.dot(0xffcb54,at(i),.153,5,glassPhase(-side*8))
      }
    }
    k.local([0,globe.deck,0],origin,()=>{
      // The raised snow has its own physical window lights. Don't project
      // the little houses' baked shadows onto the ground below the plinth.
      for(const side of [-1,1]){
        village.cabin(k,null,side*3.87,-.42,-side*.28,.51,side<0?0x20877b:0xce393b)
        village.tree(k,null,side*5.26,-3,4.6,true)
        village.tree(k,null,side*2.84,-4.6,4.15)
        village.tree(k,null,side*5.15,3.96,2.36)
        village.gift(k,side*2.61,4.92,.69,side<0?0xff213e:0x23a096)
        village.gift(k,side*3.31,4.77,.48,0xffac2c)
      }
      village.snowman(k,null,-.95,5.32)
      village.tree(k,null,1.13,5.55,2.21,true)
      // An illuminated bell tower rises above the toy cottages.
      k.local([0,0,-2.05],[0,-.12,0],()=>{
        k.part('soft',0xb33736,[0,2.38,0],[2.82,4.76,2.82])
        for(const y of [.32,3.6,4.76,6.68])k.part('soft',snow,[0,y,0],[3.23,.24,3.23])
        for(let i=0;i<4;i++)k.local(origin,[0,i*tau/4,0],()=>{
          k.part('box',cream,[1.31,2.46,1.37],[.21,4.61,.2])
          k.part('pole',brass,[1.2,5.69,1.2],[.12,2.1,.12])
          for(const side of [-1,1]){
            k.part('round',0xffab39,[side*.59,2,1.444],[.59,1.85,.12],origin,3.6,glassPhase(-2))
            k.part('box',brass,[side*.59,2,1.52],[.64,.08,.09])
          }
          for(let j=-3;j<=3;j++)k.dot(lemon,[.45*j,6.65,1.62],.112,5,glassPhase(1))
        })
        for(let j=0;j<20;j++){
          const a=tau*j/20
          k.dot(j%2?0xffbe38:0xff4942,[2.06*Math.sin(a),7.12,2.06*Math.cos(a)],.111,4.6,glassPhase(2))
        }
        k.part('taper',gold,[0,5.73,0],[.79,1.13,.79],origin,1.5,glassPhase(2))
        k.dot(lemon,[0,5.06,0],.23,4,glassPhase(2))
        k.part('cone',0x116775,[0,8.15,0],[2.31,3,2.31])
        k.part('cone',snow,[0,8.54,0],[2.13,3.1,2.13])
        k.part('star',gold,[0,10.48,0],[.87,.87,.8],origin,6,glassPhase(3))
        k.dot(cream,[0,10.48,.15],.18,7,glassPhase(3))
      })
    })
  })
}
