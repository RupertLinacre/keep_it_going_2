import * as T from 'three'
import {Kit,type V,origin,gold,pink,lemon,aqua,cream,navy,mint,plum} from './kit.ts'
import {tau} from './motion.ts'
import {figure} from './midway.ts'

const coral=0xff3852, ocean=0x006ba8, ink=0x190e40
const axle:V=[tau/4,0,0]
const pivot=5.12,crank=3.42,bearing=4.05
const bench=10,left=48,right=49

// Painted sunset, striped sun and a pair of palms cut from coloured sheet.
function panel(points:number[][]){
  const outline=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  return new T.ShapeGeometry(outline)
}
const leaf=panel([[0,0],[.73,.57],[1.49,.65],[2.17,.32],[2.63,-.24],[1.93,.06],[1.67,.02],
  [1.56,.24],[1.48,.02],[1.05,.12],[.86,.34],[.81,.12],[.42,.17]])
const wall=panel([[-10.5,0],[10.5,0],[10.5,8],[8.9,9.6],[-8.9,9.6],[-10.5,8]])
const sunBands=Array.from({length:8},(_,i)=>{
  const y=-2.68+i*.67
  const edge=(h:number)=>Math.sqrt(2.72**2-h*h)
  const top=y+.46+.024*i
  return panel([[-edge(y),y],[edge(y),y],[edge(top),top],[-edge(top),top]])
})
const sunColours=[pink,coral,0xff5244,0xff7733,0xff9e23,gold,lemon,cream]
const trim=[aqua,mint,lemon,pink]
function mural(k:Kit){
  k.part('soft',ink,[0,4.05,-1.74],[20.78,8.08,.51])
  k.part('soft',ink,[0,8.72,-1.74],[17.82,1.65,.51])
  k.part(wall,0x582095,[0,0,-1.46],[1,1,1],origin,.25)
  for(let i=0;i<8;i++){
    k.part(sunBands[i],sunColours[i],[0,5.61,-1.23],[1,1,1],origin,.84)
    k.part('box',[0x1540bc,0x1654cd,ocean,0x159dc1,0xee3588,0xce226f,0x9e236e,0x83227a][i],
      [0,.62+i*.82,-1.395],[20.84,.823,.034],origin,.32)
  }
  for(let i=0;i<4;i++)
    k.part('soft',i%2?pink:aqua,[0,2.85-.35*i,-1.19],[4.35-i*.69,.086,.068],origin,1.53)
  for(const s of [-1,1]){
    const tip=6.9*s
    k.bar(ink,[8.92*s,.69,-1.28],[8.17*s,4.32,-1.28],.235)
    k.bar(ink,[8.17*s,4.32,-1.28],[tip,7.15,-1.28],.192)
    for(const a of [-.88,-.21,.51,1.03,2.47,3.22,3.84])
      k.part(leaf,ink,[tip,7.14,-1.255],[1,1,1],[0,0,a])
    for(const [x,y] of [[3.2,7.77],[5.1,8.38],[5.49,4.88],[9.38,5.37]])
      k.part('spark',cream,[x*s,y,-1.13],[.23,.31,.21],origin,2.2)
    for(const [x,y,l,a] of [[10.46,4.4,7.18,0],[9.66,8.8,2.32,s*tau/8]]){
      k.local([s*x,y,-1.23],[0,0,a],()=>{
        k.part('soft',coral,origin,[.56,l,.46])
        for(let j=0;j<Math.round(l*3);j++)
          k.dot(trim[Math.floor(j/3)%4],[0,j/3-l*.5+.17,.244],.116,6,j*.29)
      })
    }
  }
  for(let j=0;j<55;j++){
    const x=(j-27)*.326
    k.dot(j%2?pink:lemon,[x,9.51,-1.28],.093,6,j*tau/55)
    k.dot(j%2?aqua:cream,[x,.52,3.73],.093,6,j*tau/55)
  }
}

const glyphs={
  M:[[0,0],[0,1],[.46,.39],[.92,1],[.92,0]],
  I:[[0,1],[.63,1],null,[.315,1],[.315,0],null,[0,0],[.63,0]],
  A:[[0,0],[.43,1],[.86,0],null,[.16,.37],[.7,.37]],
  S:[[.82,1],[.14,1],[0,.84],[.08,.58],[.72,.44],[.8,.16],[.67,0],[0,0]],
  U:[[0,1],[0,.16],[.16,0],[.65,0],[.82,.16],[.82,1]],
  R:[[0,0],[0,1],[.6,1],[.78,.82],[.78,.63],[.59,.48],[0,.48],null,[.37,.48],[.85,0]],
  F:[[0,0],[0,1],[.8,1],null,[0,.49],[.63,.49]]
}
function marquee(k:Kit){
  k.local([0,10.68,-1.35],[-.24,0,0],()=>{
    k.part('soft',pink,origin,[16.25,2.14,.43],origin,.59)
    k.part('soft',ink,[0,0,.16],[16,1.91,.32])
    const letters=['M','I','A','M','I','S','U','R','F'] as const
    // Space the narrow I's by their actual stroke width.
    let x=-6.78
    letters.forEach((letter,i)=>{
      let prev:V|undefined
      for(const pt of glyphs[letter]){
        if(!pt){prev=undefined;continue}
        const p:V=[x+1.3*pt[0]+.2*pt[1],1.31*(pt[1]-.5),.39]
        if(prev)k.bar(i<5?lemon:aqua,prev,p,.096,2.65)
        prev=p
      }
      const width=Math.max(...glyphs[letter].map(pt=>pt?.[0]??0))
      x+=1.3*width+(i===4?1.04:.41)
    })
    for(const s of [-1,1])
      k.part('star',lemon,[7.55*s,0,.39],[.39,.39,.36],origin,2)
  })
}

function stage(k:Kit){
  k.part('soft',navy,[0,.36,0],[21.7,.72,7.35])
  k.part('soft',ocean,[0,.755,0],[21.55,.12,7.26])
  k.part('soft',coral,[0,.38,3.63],[21.44,.61,.17],origin,.22)
  for(let j=0;j<3;j++)
    k.part('soft',j%2?gold:ocean,[0,.12+j*.24,4.71-j*.42],[3.7,.24,.53])
  for(const s of [-1,1]){
    for(let j=0;j<6;j++){
      const x=s*(1.9+j*1.72)
      k.bar(gold,[x,.77,3.46],[x,1.66,3.46],.046)
      k.dot(lemon,[x,1.7,3.46],.112,4.5,j*.72)
    }
    for(const h of [1.21,1.62])k.bar(cream,[s*1.9,h,3.46],[s*10.53,h,3.46],.043)
    k.part('drum',navy,[s*bearing,pivot,-.78],[.85,.71,.85],axle)
    k.part('drum',gold,[s*bearing,pivot,-.38],[.64,.21,.64],axle)
    k.spill([s*6,2.1,-.29],pink,2.3)
  }
}
function arm(k:Kit){
  k.part('soft',navy,[0,-crank/2,0],[.59,crank,.49])
  k.part('drum',pink,origin,[.46,.63,.46],axle)
  k.part('star',lemon,[0,0,.34],[.32,.32,.27],origin,1.9)
  k.part('drum',gold,[0,-crank,.44],[.36,1.12,.36],axle)
  for(let j=0;j<9;j++)for(const s of [-1,1])
    k.dot(j%2?pink:cream,[s*.149,-.6-j*.29,.267],.093,6,j*tau/9)
}
function seats(k:Kit){
  k.part('soft',navy,origin,[13.51,.5,1.62])
  k.part('soft',pink,[0,-.072,.82],[13.49,.37,.14],origin,.28)
  k.part('soft',ocean,[0,.72,-.68],[13.51,1.77,.34])
  for(let i=0;i<12;i++){
    const x=(i-5.5)*1.108,c=[pink,coral,gold,mint,aqua,plum][i%6]
    k.part('round',c,[x,.98,-.43],[1.06,1.31,.37])
    k.part('round',c,[x,.266,.108],[1.05,.24,1.06])
    figure(k,[x,.39,.117],0,i)
    for(const s of [-1,1])
      k.bar(navy,[x+s*.363,1.23,-.24],[x+s*.363,.72,.62],.074)
    k.bar(gold,[x-.39,.72,.62],[x+.39,.72,.62],.075,.37)
    for(let j=-1;j<=1;j++)k.dot(j?c:cream,[x+j*.34,-.078,.911],.105,7,(3*i+1+j)*tau/36)
    k.spill([x,1.29,.84],0xffce8a,.42)
    k.dot(lemon,[x,1.62,-.42],.094,5,i*tau/12)
    if(i%2===0)k.spill([x,-.39,0],c,1.62,'downlight')
  }
}

// Static pieces use the scenery tile's own transform.
export function surf(k:Kit,x:number,z:number){
  k.zone=13
  k.local([x,0,z],origin,()=>{stage(k);mural(k);marquee(k)})
  k.joint=left;arm(k)
  k.joint=right;arm(k)
  k.joint=bench;seats(k)
  k.zone=k.joint=0
}
export function poseSurf(k:Kit,x:number,z:number,t:number){
  // One and a half orbits, reverse at the top and retrace. Both
  // crank pins describe the same circle, keeping the bench horizontal.
  const u=Math.min(t,1-t)*2
  const angle=1.5*tau*T.MathUtils.smoothstep(u,0,1)
  for(const s of [-1,1])
    k.joints[s<0?left:right].makeRotationZ(angle).setPosition(x+s*bearing,pivot,z+.02)
  k.joints[bench].makeTranslation(x+crank*Math.sin(angle),pivot-crank*Math.cos(angle),z+1.56)
}
