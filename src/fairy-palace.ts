import * as T from 'three'
import {Kit,origin,type V} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {tau} from './motion.ts'

const pearl=0xffefd6,blush=0xffbda9,brass=0xffad39,honey=0xffdb83,rose=0xff4985
const lagoon=0x1bbfc9,iris=0x9976ff,ink=0x393275,sea=0x166693,leaf=0x30a887
const face:V=[Math.PI/2,0,0]

// Intersect two circles again at each inset so the gold rim is a uniform
// width right up to the horns, including on the inside of the crescent.
function crescent(inset:number,depth:number){
  const r=3.43-inset,b=2.96+inset,d=1.96
  const x=(r*r-b*b+d*d)/(2*d),a=Math.acos(x/r),c=Math.acos((x-d)/b)
  const shape=new T.Shape()
  shape.absarc(0,0,r,a,tau-a,false)
  shape.absarc(d,0,b,tau-c,c,true)
  shape.closePath()
  return new T.ExtrudeGeometry(shape,{curveSegments:32,depth,bevelSize:.045,bevelThickness:.055,bevelSegments:2})
    .translate(0,0,-depth/2).rotateZ(.34)
}
const moon=crescent(0,.46),inlay=crescent(.2,.65)

function mobile(k:Kit){
  k.local([-6,9.95,-37],[-.22,-.21,0],()=>{
    k.part(moon,brass,origin,[1,1,1],origin,.67)
    k.part(inlay,0xffdc82,origin,[1,1,1],origin,1.12)
    // A sleeping face on the enamel. The eyelid and smile are short arcs.
    for(const [x,y,w] of [[-2.04,.19,.36],[-1.56,-.57,.17]]){
      const at=(t:number):V=>[x+w*t,y+w*(.55*t*t-.29),.397]
      for(let i=-4;i<4;i++)k.bar(ink,at(i/4),at((i+1)/4),.041)
    }
    k.part('bead',0xff7a7f,[-2.36,-.48,.393],[.35,.19,.027],origin,.76)
    for(let i=0;i<3;i++)k.bar(ink,[-2.35+i*.12,.25-i*.047,.4],[-2.46+i*.12,.15-i*.08,.4],.026)

    k.zone=6
    // Chase from the low horn to the high horn via the outside curve.
    for(let j=0;j<=30;j++){
      const a=.34-1.04-(tau-2.08)*j/30
      k.dot(j%3?honey:0xfff6de,[3.33*Math.cos(a),3.33*Math.sin(a),.277],.074,5,.88-.82*j/30)
    }
    k.zone=0
    for(const [x,y,top,r,cue,c] of [
      [-2.31,-3.44,-2.42,.32,.13,lagoon],[-.93,-4.15,-3.22,.46,.06,honey],
      [.76,-3.87,-3.23,.31,.97,rose],[2.46,-3.09,-2.27,.38,.9,lagoon],
      [.62,1.12,3.36,.81,.52,honey],
    ]){
      k.bar(brass,[x,top,0],[x,y,0],.029,.43)
      k.dot(honey,[x,y+r+.11,0],.083,1.1)
      k.part('star',brass,[x,y,0],[r,r,1.33*r],origin,.39)
      k.zone=6
      k.part('star',c,[x,y,.094*r],[.79*r,.79*r,1.1*r],origin,3.2,cue)
      k.zone=0
    }
    k.zone=6
    for(const [x,y,r,cue] of [[2.48,1.71,.38,.58],[1.83,-.39,.54,.71],[3.66,.23,.27,.66],[-.11,-1.43,.29,.82],[-3.23,2.6,.28,.38]]){
      k.part('spark',honey,[x,y,.11],[r,r*1.39,r],origin,4,cue)
    }
    k.zone=0
  })
}

const archShape=new T.Shape()
archShape.moveTo(-.5,0).lineTo(.5,0).lineTo(.5,.6)
  .quadraticCurveTo(.5,.82,0,1).quadraticCurveTo(-.5,.82,-.5,.6).closePath()
const arch=new T.ExtrudeGeometry(archShape,{curveSegments:5,depth:1,bevelEnabled:false})
const pennantShape=new T.Shape()
pennantShape.moveTo(0,0).bezierCurveTo(.4,.13,.64,-.21,1,-.06)
  .lineTo(.73,-.32).lineTo(1,-.53).bezierCurveTo(.62,-.68,.39,-.36,0,-.5).closePath()
const pennant=new T.ExtrudeGeometry(pennantShape,{curveSegments:6,depth:.055,bevelEnabled:false})

// Shared turned profiles. The projecting eaves follow the taper of the roof,
// with a fine gilt seam tracing each eighth of the curved surface.
const turn=(profile:number[][])=>new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24)
const profile=[[1,0],[.85,.066],[.69,.166],[.53,.302],[.387,.463],[.258,.65],[.15,.83],[.062,1]]
const roof=turn([[0,0],...profile,[0,1]])
const seam=new T.TubeGeometry(new T.CatmullRomCurve3(profile.map(([r,y])=>new T.Vector3(0,y,r))),12,.014,5)
const corbel=turn([[.77,0],[.8,.27],[.92,.6],[1,.72],[1,1]])
const band=new T.CylinderGeometry(1,1,1,24)
const bell=new T.CylinderGeometry(1.14,1,1,24)
const hip=new T.CylinderGeometry(.46,1,1,4).rotateY(Math.PI/4)
const rim=new T.TorusGeometry(1,.075,6,36)

function windowPane(k:Kit,w:number,h:number,color:number){
  k.part(arch,brass,[0,-.07,-.14],[w*1.28,h+.23,.19],origin,.28)
  k.part(arch,ink,origin,[w*1.1,h+.07,.089])
  k.part(arch,color,[0,.067,.08],[w*.88,h-.09,.05],origin,2.42)
  k.part('box',brass,[0,h*.47,.14],[.052,h*.93,.046])
  k.part('box',brass,[0,h*.59,.14],[w,.052,.046])
  k.part('box',pearl,[0,0,.065],[w*1.44,.14,.29])
}

function spire(k:Kit,x:number,z:number,r:number,y:number,h:number,color:number,flag=false){
  const big=r>1.3,cap=r*1.28,balcony=y-r*1.66
  k.local([x,0,z],origin,()=>{
    const trim=(height:number,size:number,thickness:number,paint:number,g=0)=>
      k.part(band,paint,[0,height,0],[size*r,thickness,size*r],origin,g)
    trim(balcony/2,.85,balcony,pearl,.09)
    trim(.48,.98,.76,blush)
    trim(.87,1,.14,brass,.28)
    k.part(corbel,blush,[0,balcony-r*.65,0],[1.1*r,r*.71,1.1*r],origin,.1)
    trim(balcony-.17,1.15,.14,brass,.37)
    trim(balcony,1.11,.18,pearl)
    trim((y+balcony)/2,1,y-balcony,pearl,.13)
    trim(y-.31,1.07,.17,color,.19)
    k.part(bell,brass,[0,y-.14,0],[1.1*r,.26,1.1*r],origin,.38)
    k.part(roof,color,[0,y,0],[cap,h,cap],origin,.21)
    trim(y+h*.65,.355,.122,brass,.42)
    trim(y+h*.66+.08,.326,.106,honey,.37)
    for(let j=0;j<8;j++)k.local(origin,[0,j*tau/8,0],()=>{
      k.part(seam,brass,[0,y,0],[cap,h,cap],origin,.43)
      if(big||j%2===0)k.local([0,balcony+.23*r,r-.013],origin,()=>{
        windowPane(k,.392*r,1.04*r,j%3===1?0xff984d:0xffc269)
      })
      k.part('box',color,[.38*r,balcony+.16,1.02*r],[.16*r,.16*r,.093],[0,.36,.785])
      if(big){
        k.zone=6
        k.dot(honey,[0,y-.13,cap],.098,5,.5+x/32+Math.sin(tau*j/8)*.05)
        k.zone=0
      }
    })
    if(big){
      for(const a of [-1,0,1])k.local([0,balcony*.38,0],[0,a,0],()=>{
        k.local([0,0,r*.85-.02],origin,()=>windowPane(k,.31*r,Math.min(r,balcony*.44),0xff9f58))
      })
    }
    const peak=y+h
    k.dot(brass,[0,peak,0],r*.138,.43)
    if(flag){
      const size=r*.76
      k.part('pole',brass,[0,peak+.43*size,0],[.048,.86*size,.048],origin,.38)
      k.part(pennant,rose,[0,peak+.78*size,0],[size,size,1],[0,-.21,0],.31)
      k.dot(honey,[0,peak+.91*size,0],.128,3)
    }else{
      k.part('pole',brass,[0,peak+.24,0],[.045,.47,.045])
      k.part('spark',honey,[0,peak+.55,0],[.27,.43,.3],origin,2.3)
    }
  })
}

// The rose window sits high enough to read over the balcony of the gateway.
function gatehouse(k:Kit){
  k.part('soft',pearl,[0,4.84,-52.35],[7.7,9.68,6.4],origin,.1)
  k.part(hip,lagoon,[0,10.65,-52.35],[6.06,2.4,5.28],origin,.21)
  k.part(arch,brass,[0,5.41,-49.65],[5.44,6.47,.66],origin,.36)
  k.part(arch,blush,[0,5.38,-49.16],[5,6.2,.28],origin,.13)
  k.local([0,8.46,-48.84],origin,()=>{
    k.part('drum',ink,origin,[1.82,.15,1.82],face)
    k.part(rim,brass,[0,0,.09],[1.81,1.81,1.64],origin,.4)
    k.part(rim,honey,[0,0,.11],[1.57,1.57,.98],origin,.95)
    for(let j=0;j<12;j++){
      const a=tau*j/12
      k.local(origin,[0,0,a],()=>{
        k.part('bead',j%2?0xff838e:0x61eaff,[0,1,.09],[.218,.51,.109],origin,1.85)
        k.dot(honey,[0,1.78,.2],.075,3.1)
      })
    }
    k.part('star',honey,[0,0,.21],[.66,.66,.67],origin,2.4)
  })
  k.part('soft',pearl,[0,2.77,-48.45],[5.44,5.54,3.41],origin,.14)
  k.part('box',brass,[0,5.62,-48.45],[5.5,.21,3.57],origin,.37)
  for(let j=-3;j<=3;j++){
    k.part('soft',blush,[j*.76,5.9,-46.89],[.47,.55,.45],origin,.16)
    k.dot(honey,[j*.76,6.2,-46.89],.1,3)
  }
  k.part(arch,brass,[0,.37,-46.98],[4.09,4.97,.32],origin,.34)
  k.part(arch,ink,[0,.39,-46.68],[3.71,4.66,.124])
  k.part(arch,0xffbb53,[0,.39,-46.57],[3.43,4.42,.082],origin,2)
  k.part(arch,sea,[0,.42,-46.51],[3.08,3.53,.105],origin,.16)
  k.part('box',brass,[0,2.09,-46.36],[.09,3.46,.077],origin,.44)
  for(const s of [-1,1]){
    for(const y of [1,2.51])k.part('box',brass,[s*.83,y,-46.36],[1.36,.106,.091],origin,.43)
    k.dot(honey,[s*.29,1.82,-46.28],.13,.79)
  }
  k.part('spark',honey,[0,3.06,-46.26],[.49,.58,.6],origin,2.14)
  for(let j=0;j<3;j++)k.part('box',j%2?blush:pearl,[0,.09+j*.18,-46.37-j*.21],[4.61-j*.27,.18,1.98-j*.42])
}

function parterre(k:Kit,side:number){
  for(let i=0;i<9;i++){
    const x=side*(5+i*.9),y=.84+.18*Math.sin(i*2),z=-47.38-.035*i*i
    k.part('bead',i%2?leaf:0x1a8e81,[x,.43,z],[1.02,y,.98],origin,.1)
    k.local([x,y+.32,z+.51],[-.65,-.24,0],()=>{
      for(let j=0;j<5;j++){
        const a=tau*j/5
        k.part('bulb',[rose,0xffa0bb,iris][i%3],[.25*Math.sin(a),.25*Math.cos(a),0],[.19,.27,.13],[0,0,-a],.32)
      }
      k.dot(honey,[0,0,.089],.148,1.41)
    })
  }
}

export function fairyPalace(k:Kit,map:Lightmap){
  const zone=k.zone,cue=k.lightCue
  k.zone=0
  k.lightCue=-1
  k.local([-6,0,0],origin,()=>{
    map.occlude(-6,-52,9,.84)
    map.pool(-6,-46,5,0xffb058,71)
    gatehouse(k)
    spire(k,0,-54.5,2.54,14.96,7.08,lagoon,true)
    for(const s of [-1,1]){
      map.occlude(-6+s*9,-51,6.8,.8)
      k.part('soft',pearl,[s*7.24,2.36,-52.14],[8.57,4.72,5.84],origin,.12)
      k.part('box',blush,[s*7.24,.58,-52.14],[8.74,1.14,6])
      k.part('box',brass,[s*7.24,4.7,-52.14],[8.89,.24,6.23],origin,.38)
      k.part(hip,iris,[s*7.24,5.86,-52.14],[6.53,2.18,4.47],origin,.17)
      for(let j=0;j<3;j++){
        const x=s*(5.85+j*1.36)
        k.local([x,1.67,-49.22],origin,()=>windowPane(k,.89,2.23,0xffbb64))
        map.window(-6+x,-49.22,0,.88)
      }
      spire(k,5.26*s,-54.55,2.02,11.84,5.9,iris,true)
      spire(k,8.6*s,-54.39,1.09,9.36,4.37,lagoon)
      spire(k,10.98*s,-51.1,2.03,7.67,5.28,lagoon,true)
      spire(k,2.59*s,-51.27,.93,12.3,3.22,iris)
      spire(k,3.61*s,-48.47,1.48,7.65,4.64,lagoon)
      parterre(k,s)
    }
  })
  mobile(k)
  k.lightCue=cue
  k.zone=zone
}
