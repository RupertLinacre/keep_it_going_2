import * as T from 'three'
import {Kit,origin,cream,gold,lemon,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {cabin,gift} from './lapland.ts'

export type House='cottage'|'bakery'|'toys'|'inn'|'gable'
const honey=0xffb447,snow=0xf1f6ff,trim=0x652d31,red=0xc82035,pine=0x00745c
const gable=new T.CylinderGeometry(1,1,1,3).rotateX(-Math.PI/2)
const loop=new T.TorusGeometry(.35,.097,6,16)
const mansard=new T.CylinderGeometry(.51,1,1,4).rotateY(Math.PI/4)
const front:V=[Math.PI/2,0,0]

// The chimney starts in house coordinates. The same
// scale and angle carry its plume and the window shadows into the street.
export function house(k:Kit,map:Lightmap|null,x:number,z:number,yaw:number,size:number,color:number,style:House){
  const stack=new T.Vector3(1.58,5.86,-.71)
  const c=Math.cos(yaw),s=Math.sin(yaw)
  if(style==='cottage')cabin(k,map,x,z,yaw,size,color)
  else k.local([x,0,z],[0,yaw,0],()=>{
    k.base.scale(new T.Vector3(size,size,size))
    map?.occlude(x,z,4.8*size,.78)
    const shop=style==='bakery'||style==='toys',inn=style==='inn'
    const eave=shop?3.66:inn?5.05:5.72
    const stripe=style==='toys'?pine:red
    function windowAt(u:number,y:number,v:number,a:number,w:number,h:number){
      k.local([u,y,v],[0,a,0],()=>{
        k.part('soft',trim,origin,[w+.22,h+.26,.19])
        k.part('box',honey,[0,0,.112],[w,h,.08],origin,2.75)
        k.part('box',trim,[0,0,.18],[.071,h,.08])
        k.part('box',trim,[0,h*.12,.18],[w,.071,.08])
        k.part('soft',snow,[0,-h*.5-.1,.13],[w+.29,.135,.34])
      })
      if(y<2)map?.window(x+size*(u*c+v*s),z+size*(v*c-u*s),yaw+a,size)
    }
    k.part('soft',trim,[0,.23,0],[5.09,.46,4.14])
    k.part('box',color,[0,eave*.5,0],[4.82,eave,3.93])
    for(const i of [-1,1]){
      for(const j of [-1,1]){
        k.part('box',inn?trim:cream,[i*2.34,eave*.51,j*1.94],[.23,eave,.23])
        windowAt(i*2.41,1.56,j*.91,i*Math.PI*.5,1.02,1.32)
      }
      if(!shop)windowAt(i*2.41,3.86,0,i*Math.PI*.5,1.18,1.36)
    }
    const door=shop?-1.64:0
    k.part('soft',trim,[door,1.43,2],[1.19,2.49,.24])
    k.part('soft',shop?stripe:0x954732,[door,1.36,2.13],[.98,2.23,.13])
    k.dot(gold,[door+.32,1.22,2.24],.078,.32)
    k.part('drum',honey,[door,1.96,2.22],[.281,.1,.281],front,2.65)
    k.part('soft',snow,[door,.15,2.37],[1.46,.29,.7])
    k.spill([door,1.79,2.66],0xff9037,1.42)
    // Strings along both side eaves stay visible from the elevated camera.
    const edge=inn?[0xff2045,lemon]:shop?[stripe,cream]:[0x409bff,0x9dfaff]
    for(const s of [-1,1])for(let i=0;i<=9;i++){
      const y=eave-(style==='bakery'?.64:inn?.21:.08)-.18*Math.sin(i*Math.PI/9)
      k.dot(edge[i%2],[s*(style==='bakery'?2.75:2.53),y,-1.98+.44*i],.092,5.7)
    }
    if(shop){
      // Striped awnings with a scalloped fringe. The toys and loaves
      // sit in front of warm glass so their silhouettes stay visible.
      k.part('soft',trim,[.68,1.5,2.01],[3.1,2.16,.29])
      k.part('box',honey,[.68,1.56,2.17],[2.86,1.75,.07],origin,2.3)
      k.spill([.68,1.3,2.89],honey,1.89)
      map?.window(x+size*(.68*c+2*s),z+size*(2*c-.68*s),yaw,1.22*size)
      for(const j of [-1,0,1]){
        k.part('box',trim,[.68+j*.94,1.54,2.24],[.079,1.82,.11])
        if(style==='toys')k.local([.65+j*.9,.84,2.53],origin,()=>gift(k,0,0,.61+.11*j,[red,pine,0x632bb2][j+1]))
        else for(let i=0;i<3;i++)
          k.part('bead',0xda7731,[.65+j*.92+.19*(i-1),1+.22*i,2.46],[.36,.165,.21],[0,0,.27])
      }
      k.part('box',trim,[.69,.72,2.39],[3.19,.24,.84])
      for(let j=-5;j<=5;j++){
        const cloth=j%2?stripe:cream
        k.part('box',cloth,[j*.48,2.93,2.57],[.481,.17,1.43],[.45,0,0])
        k.part('round',cloth,[j*.48,2.51,3.18],[.485,.45,.16])
        const bulbs=style==='toys'?[0xff368a,0x37e7ff,lemon,0x47ff90]:[red,cream]
        k.dot(bulbs[(j+5)%bulbs.length],[j*.48,2.29,3.22],.095,6)
      }
      if(style==='bakery'){
        k.part(gable,color,[0,eave+.64,0],[2.81,1.29,4.05])
        for(const i of [-1,1]){
          k.part('soft',trim,[i*1.42,eave+.59,0],[3.59,.3,5.02],[0,0,-i*.66])
          k.part('soft',snow,[i*1.48,eave+.82,0],[3.72,.38,5.17],[0,0,-i*.66])
          k.part(loop,gold,[i*.34,4.2,2.21],[1.45,1.23,1],[0,0,i*.46],.85)
          k.bar(gold,[i*.56,3.81,2.19],[-i*.49,4.75,2.19],.115,.8)
          for(let j=1;j<=7;j++)k.dot(j%2?cream:0xff243b,[i*.35*j,5.14-j*.261,2.57],.104,6.2)
        }
      }else{
        k.part(mansard,pine,[0,4.47,0],[4,1.92,3.6])
        k.part(mansard,snow,[0,4.79,0],[3.79,1.82,3.39])
        // Jewel-coloured bunting between the turret and the toy shop eaves.
        for(let j=0;j<=12;j++){
          const p:V=[-1.32+.31*j,4.03-.37*Math.sin(Math.PI*j/12),2.39]
          k.dot([0xff2385,0xffa728,0x4bffcc,0x428bff][j%4],p,.105,6)
          if(j%4===2)k.part('star',lemon,[p[0],p[1]-.26,2.39],[.16,.16,.26],origin,3.5)
        }
        // A striped corner turret and a wrapped parcel on the roof.
        k.part('drum',stripe,[-1.68,4.52,1.43],[.92,2.18,.92])
        k.part('cone',red,[-1.68,6.56,1.43],[1.27,2.31,1.27])
        k.part('cone',snow,[-1.68,6.94,1.43],[1.02,1.94,1.02])
        k.part('star',gold,[-1.68,8.01,1.43],[.43,.43,.41],origin,4)
        for(let i=-2;i<=2;i++)k.dot(lemon,[-1.68+.36*i,5.22,2.32-.09*i*i],.099,5)
        k.local([.47,5.67,.24],[0,.25,0],()=>gift(k,0,0,1.36,red))
        stack.y=6.28
      }
    }else{
      for(const i of [-1,1]){
        windowAt(1.49*i,1.56,2,0,1.12,1.38)
        windowAt(1.26*i,3.89,2,0,1.26,1.32)
      }
      k.part('box',cream,[0,2.87,0],[4.99,.19,4.14])
      if(inn){
        // Deep eaves, half-timbered upper storey and a lit balcony.
        k.part(mansard,trim,[0,5.82,0],[4.32,1.91,3.79])
        k.part(mansard,snow,[0,6.15,0],[4.24,1.81,3.72])
        k.part('soft',trim,[0,2.97,2.43],[5.18,.19,1.04])
        k.bar(trim,[-2.49,3.67,2.91],[2.49,3.67,2.91],.079)
        for(let j=-7;j<=7;j++){
          k.bar(trim,[j*.34,3,2.91],[j*.34,3.67,2.91],.049)
          k.dot(pine,[j*.34,3.59,2.94],.181)
          k.dot(j%2?lemon:0xff3443,[j*.34,3.61,3.09],.084,4.9)
        }
        for(const i of [-1,1]){
          k.bar(trim,[i*.52,3,2.09],[-i*.52,5,2.09],.094)
          k.part('box',color,[i*1.29,5.82,1.44],[1.23,1.47,1.28])
          windowAt(i*1.29,5.84,2.1,0,.74,.73)
          for(const j of [-1,1])k.part('soft',snow,[i*1.29+j*.39,6.76,1.61],[1.13,.23,1.93],[0,0,-j*.53])
        }
        // Double evergreen swags and hanging gold stars on the upper floor.
        for(let j=-9;j<=9;j++){
          const y=5.16-.39*Math.abs(Math.sin(j*Math.PI/9))
          k.dot(pine,[j*.28,y,2.23],.17)
          k.dot(j%3?lemon:0xff3844,[j*.28,y,2.42],.099,6.3)
          if(j%4===0)k.part('star',gold,[j*.28,y-.28,2.38],[.172,.172,.27],origin,3)
        }
        stack.y=7.79
      }else{
        // Stepped Dutch gable with a glowing attic roundel.
        for(let j=0;j<4;j++){
          const w=4.89-j*1.16
          k.part('box',color,[0,5.9+j*.58,0],[w,.62,4])
          k.part('soft',snow,[0,6.22+j*.58,0],[w+.22,.19,4.25])
        }
        k.part('drum',trim,[0,6.04,2.14],[.77,.26,.77],front)
        k.part('drum',honey,[0,6.04,2.33],[.573,.18,.573],front,3)
        k.part('star',red,[0,6.04,2.45],[.38,.38,.29])
        // A frosty fringe follows the stepped outline of the facade.
        for(let j=-8;j<=8;j++){
          const x=.294*j,y=7.92-.58*Math.floor((Math.abs(j)+.5)/2)
          const end:V=[x,y-.16-(j%2?0:.25),2.19]
          k.bar(0x66aaff,[x,y,2.19],end,.036,1.62)
          k.dot(j%2?0xb3feff:0x368cff,end,.091,6)
        }
        for(let j=-5;j<=5;j++)k.dot(j%2?0x6fffff:cream,[j*.43,5+.018*j*j,2.16],.082,5)
        stack.y=7.7
      }
    }
    k.part('soft',trim,[stack.x,stack.y-.91,stack.z],[.71,1.81,.74])
    k.part('soft',red,[stack.x,stack.y-.25,stack.z],[.88,.29,.87])
    k.part('soft',snow,[stack.x,stack.y-.07,stack.z],[.94,.17,.93])
  })
  return stack.multiplyScalar(size).applyAxisAngle(new T.Vector3(0,1,0),yaw).add(new T.Vector3(x,0,z))
}
