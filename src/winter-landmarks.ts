import {Kit,cream,gold,lemon,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import * as village from './lapland.ts'
import {tau} from './motion.ts'
import {wireFir} from './festive.ts'
import {globe} from './tour.ts'

const snow=0xeff8ff,cranberry=0xac1d37,brass=0xe99b39
// Negative phases below -1 are distance cues in the village light zone.
// Reserve a separate band for the globe, which comes after the ice.
export const frostPhase=(distance:number)=>-32-distance
export const glassPhase=(distance:number)=>-96-distance

export function snowGlobe(k:Kit,map:Lightmap,arrival?:(x:number,z:number)=>number){
  const x=globe.x-map.offset.x,z=globe.z-map.offset.z
  function littleFir(dx:number,dz:number,h:number){
    const build=()=>village.tree(k,null,dx,dz,h,true)
    if(arrival)wireFir(k,arrival(x+dx,z+dz),build)
    else build()
  }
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
        littleFir(side*5.26,-3,4.6)
        village.tree(k,null,side*2.84,-4.6,4.15)
        village.tree(k,null,side*5.15,3.96,2.36)
        village.gift(k,side*2.61,4.92,.69,side<0?0xff213e:0x23a096)
        village.gift(k,side*3.31,4.77,.48,0xffac2c)
      }
      village.snowman(k,null,-.95,5.32)
      littleFir(1.13,5.55,2.21)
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
