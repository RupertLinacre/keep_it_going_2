import * as T from 'three'
import {Kit,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {cave} from './tour.ts'
import {frostPhase} from './winter-landmarks.ts'

// Viewed through the long side of a split geode. Local X points back
// towards the entrance, Z comes out of the opening towards the camera.
const snow=0xe2f6ff
function facets(g:T.BufferGeometry){
  const flat=g.toNonIndexed()
  flat.computeVertexNormals()
  return flat
}
const stone=facets(new T.SphereGeometry(1,7,5))
const prism=facets(new T.CylinderGeometry(.82,1,1,6))
const point=facets(new T.ConeGeometry(1,1,6))

export function iceCave(k:Kit,map:Lightmap){
  const x=cave.x-map.offset.x,z=cave.z-map.offset.z
  map.occlude(x,z,13,.82)
  k.local([x,0,z],[0,cave.yaw,0],()=>{
    const phase=(x:number,y:number)=>frostPhase(-x+.35*y-1)
    function shard(x:number,z:number,base:number,h:number,r:number,tilt:number,colour:number){
      const drop=h<0
      const cue=phase(x,base+.5*h)
      k.local([x,base,z],[0,0,tilt+(drop?Math.PI:0)],()=>{
        const height=Math.abs(h)
        k.part(prism,colour,[0,height*.34,0],[r,height*.68,r],[0,x,0],.62,cue)
        k.part(point,0x69cdff,[0,height*.84,0],[r*.82,height*.32,r*.82],[0,x,0],1.04,cue)
        k.bar(0x5feeff,[0,.07,r*.97],[0,height*.69,r*.77],Math.min(r*.07,.043),1.32,cue)
        k.dot(0xbaffff,[0,height,0],.079,5.1,cue)
      })
    }
    // Interlocking irregular cross sections form the deep blue wall,
    // crystalline ceiling and outer snow pack. Leave two rail portals.
    for(let i=-6;i<=6;i++){
      const x=i*1.75
      const edge=Math.abs(i)/6
      const y=8.6-3.25*edge**3+.42*Math.sin(i*4)
      const peak=y+2.7+1.64*Math.sin(1.79*i)+1.6*(1-edge)
      const seam=.57*Math.cos(i*7)
      const cue=phase(x,2)
      k.part(stone,0x103e96,[x,3,-6.5+seam],[3.2,6.8,3.6],[.12,i,.07],.14,cue)
      k.part(stone,0x257be4,[x,y+1.1,-1.9],[2.76,2.65,6.4],[.09,seam*.15,.035],.25,cue)
      k.part(stone,0x3b68ae,[x,(peak+5)*.5,-4.4],[3.35,(peak-3)*.58,4.62],[.11,.26*i,.15],.18,cue)
      k.part(stone,snow,[x,peak+.19,-4.26],[3.47,1.78,4.78],[.12,i*.19,.06],.07,cue)
      k.part(stone,snow,[x,y+2.24,.44],[2.9,1.53,4.2],[.21,.16*i,.06],.062,cue)
      // Frosted outcrops break up the skyline above the vault.
      if(i%3!==0||i===0){
        for(let j=-1;j<=1;j++)
          shard(x+.63*j,1.57,y+3.15,2.14+.92*Math.cos(i*4)+1.28*(1-Math.abs(j)),.52,-.35*j+.12*Math.sin(i),0x185bd2)
        k.dot(0x2a8aff,[x,y+4.14,1.84],.23,4.6,phase(x,y))
        k.dot(0x73d7ff,[x+.6,y+2.15,4.14],.106,4.5,phase(x,y))
      }
      // A jagged cornice and a curtain of suspended icicles.
      k.part(stone,0x6cb6ed,[x,y+.65,2.42],[2.47,1.49,1.91],[0,.21*i,-.08],.29,phase(x,y))
      k.part(stone,snow,[x,y+1.51,2.75],[2.15,.81,1.88],[.07,.21*i,-.08],.12,cue)
      for(let j=0;j<4;j++){
        const dx=x-.72+.46*j
        const len=1.07+1.63*(.5+.5*Math.sin(13*dx))**2
        shard(dx,3.86+.35*Math.sin(dx*4),y+.16,-len,.19+.067*Math.cos(dx),.08*Math.sin(3*dx),0x458cff)
      }
      for(let j=0;j<2;j++){
        const dx=x+j*.84-.43
        const h=2.21+(1.4+Math.sin(7*dx))*1.33
        shard(dx,-3.6+.4*Math.sin(dx*5),0,h,.53+.25*Math.cos(dx*5),.29*Math.sin(dx*3),
          [0x0b4bff,0x0ba8ff,0x4d48ff][(i+6+j)%3])
      }
      // Large concealed lights give the snow and sleigh a travelling wash.
      k.dot(i%3?0x208aff:0x5147ff,[x,.52,-3.08],.22,6.2,cue)
      k.dot(0x27beff,[x,y-.81,.18],.21,4.2,phase(x,y))
    }
    for(const side of [-1,1]){
      for(let i=0;i<3;i++){
        const x=side*(9.85+i*.88)
        const front=side>0?5.06:3.88
        k.part(stone,0x2863be,[x,2.54,front],[1.98,3.61,2.1],[0,i,.07*side],.26,phase(x,2))
        k.part(stone,snow,[x,5.26,front+.22],[1.97,1.14,2.13],[.2,i,.19*side])
        k.part(stone,0x7ecafa,[x,.02,front+.22],[2.45,1.48,2.44],[0,i,0],.15,phase(x,0))
        shard(x,front+2.55,0,2.7+i*.63,.62,side*.27,0x427eff)
        shard(side*(12.8+i*.56),-3.1,0,3.4-i*.7,.65,-side*.24,0x568dff)
      }
    }
    for(const side of [-1,1]){
      for(let i=0;i<5;i++){
        const x=side*(11.3+.81*i),z=6.8-.3*i
        const r=2.8-i*.31
        k.part(stone,0x4288b5,[x,.07,z],[1.75,r,1.93],[0,i,0],.19,phase(x,2))
        k.part(stone,snow,[x,r*.71,z],[1.57,r*.44,1.67],[.17,i,0])
        if(i===2||i===4){
          const h=i===2?3.35:2.29
          for(let j=0;j<3;j++){
            const size=h*(.32-j*.06)
            const base:V=[x,r+h*(.19+j*.24),z]
            k.part(point,0x064355,base,[size,h*.59,size])
            k.part(point,snow,[x,base[1]+h*.073,z],[size*.84,h*.54,size*.84])
          }
        }
      }
    }
    for(let i=-9;i<=9;i++){
      const z=5.47+.58*Math.cos(i*1.36)
      k.part(stone,snow,[i,.05,z],[1.26,.31+.19*Math.sin(i),.92],[0,i,0])
      if(i%3===0){
        for(let j=-1;j<=1;j++)shard(i+.34*j,z,0,(j?.78:1.38)+Math.abs(i)*.07,.25,-.42*j,0x168aff)
      }
    }
  })
}
