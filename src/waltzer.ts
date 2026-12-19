import * as T from 'three'
import {Kit,type V,origin,cream,pink,rose,gold,navy,aqua,lemon,mint,plum} from './kit.ts'
import {tau} from './motion.ts'
import {figure} from './midway.ts'
import {nozzle} from './waltzer-show.ts'

const radius=5.92, rise=.57, brass=0xffae42, ruby=0xe62357, teal=0x019fb7
const paints=[pink,teal,gold,plum,0xff552e,aqua,rose,0x3572ff,mint,ruby]
const polar=(r:number,y:number,a:number):V=>[r*Math.sin(a),y,r*Math.cos(a)]
const floor=(a:number)=>1.4-rise*Math.cos(3*a)

// The fixed track and the tub axles follow the same three hills. Bend the
// surface itself so the stripes, skirt and brass edging meet at the crests.
function track(profile:number[][]){
  const g=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),120)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    p.setY(i,y===0?0:y+floor(Math.atan2(p.getX(i),p.getZ(i))))
  }
  g.computeVertexNormals()
  return g
}
const skirt=track([[8.45,0],[8.45,-.22]])
const edge=track([[8.45,-.22],[8.61,-.17],[8.61,-.05],[8.49,.015],[8.24,.015]])
const deck=track([[8.24,.01],[3.66,.01]])
const stripe=track([[8.03,.024],[7.78,.024]])
const rail=track([[6.01,.025],[5.83,.025]])

function platform(k:Kit){
  k.part('disc',navy,[0,.14,0],[9.27,.28,9.27])
  k.part('disc',brass,[0,.28,0],[9.11,.06,9.11],origin,.29)
  for(const [shape,c] of [[skirt,ruby],[edge,brass],[deck,0x564473],[stripe,teal],[rail,brass]] as const)
    k.part(shape,c,origin,[1,1,1])
  for(let i=0;i<90;i++){
    const a=tau*i/90
    k.dot(i%3?lemon:aqua,polar(8.61,floor(a)-.074,a),.098,6,a)
    if(i%3===0){
      const b=a+tau/30
      k.bar(brass,polar(8.92,.29,a),polar(8.92,1.28,a),.051)
      k.dot(i%2?rose:cream,polar(8.92,1.31,a),.127,5,a)
      if(i!==0&&i!==87)k.bar(brass,polar(8.92,1.17,a),polar(8.92,1.17,b),.046,.24)
    }
  }
  k.part('soft',teal,[0,.45,8.73],[2.5,.32,.93])
  k.part('soft',brass,[0,.66,8.53],[2.43,.16,.58])
  for(const side of [-1,1]){
    const {x,y,z}=nozzle,colour=side<0?0xff178c:0x19cfff
    k.local([side*x,y,z],origin,()=>{
      k.part('round',navy,[0,-.48,0],[.87,.86,.9])
      k.part('drum',brass,[0,-.09,0],[.38,.14,.38])
      k.dot(colour,origin,.29,5,Math.PI+side*.7)
      k.spill([side*.62,-.71,1.05],colour,6.4,'downlight')
    })
  }
}

// Continuous bent tubes on a sign tipped back towards the elevated camera.
const letters:(number[]|null)[][]=[
  [[-.51,.55],[-.29,-.55],[0,.04],[.29,-.55],[.51,.55]],
  [[-.44,-.55],[0,.55],[.44,-.55],null,[.296,-.19],[-.296,-.19]],
  [[-.34,.55],[-.34,-.55],[.37,-.55]],
  [[-.44,.55],[.44,.55],null,[0,.55],[0,-.55]],
  [[-.39,.55],[.39,.55],[-.39,-.55],[.39,-.55]],
  [[.36,.55],[-.36,.55],[-.36,-.55],[.36,-.55],null,[-.36,0],[.25,0]],
  [[-.36,-.55],[-.36,.55],[.22,.55],[.39,.39],[.39,.14],[.22,0],[-.36,0],null,[0,0],[.42,-.55]]
]
function sign(k:Kit){
  k.local([0,6.8,-6.23],[-.29,0,0],()=>{
    k.part('soft',brass,origin,[11.45,2.08,.41],origin,.37)
    k.part('soft',navy,[0,0,.16],[11.18,1.88,.26])
    for(const side of [-1,1]){
      k.part('star',gold,[side*4.99,0,.36],[.48,.48,.52],origin,2)
      for(let i=-12;i<=12;i++){
        const x=i*.44
        k.dot(i%2?pink:lemon,[x,side*.908,.29],.09,6,Math.PI-Math.atan(x/6.23))
      }
    }
    letters.forEach((path,i)=>{
      let previous:V|undefined
      for(const node of path){
        if(!node){previous=undefined;continue}
        const point:V=[(i-3)*1.265+node[0],node[1],.36]
        if(previous)k.bar(cream,previous,point,.091,2.5)
        previous=point
      }
    })
  })
}

const awning=new T.CylinderGeometry(6.42,9.28,.94,4,1,true,0,tau/36)
function canopy(k:Kit){
  for(let i=9;i<27;i++){
    const a=(i+.5)*tau/36,c=i%2?ruby:teal
    k.part(awning,i%2?ruby:cream,[0,5.58,0],[1,1,1],[0,i*tau/36,0],.18)
    k.local(origin,[0,a,0],()=>{
      k.part('soft',c,[0,4.94,9.18],[1.61,.39,.17])
      k.part('bead',c,[0,4.8,9.17],[.802,.41,.089])
      k.part('soft',c,[0,5.87,6.44],[1.14,.39,.15])
      k.part('bead',c,[0,5.66,6.44],[.565,.305,.094])
      k.part('star',lemon,[0,5.77,6.32],[.237,.237,.38],[0,Math.PI,0],1.4)
      for(const s of [-1,1])k.dot(i%2?lemon:aqua,[.38*s,5.66,6.34],.093,6,a-.059*s)
    })
  }
  for(let i=0;i<=6;i++){
    const a=tau*(.25+i/12)
    k.bar(brass,polar(8.89,.27,a),polar(8.89,5.19,a),.113,.26)
    k.bar(brass,polar(8.89,4.29,a),polar(6.44,5.85,a),.065)
    k.spill(polar(6.68,4.8,a),i%2?rose:aqua,2.3,'downlight')
  }
  sign(k)
}

function hub(k:Kit){
  k.part('drum',teal,[0,1,0],[3.74,2,3.74])
  k.part('drum',brass,[0,2.01,0],[3.8,.128,3.8],origin,.28)
  k.part('taper',ruby,[0,2.61,0],[2.64,1.1,2.64])
  k.part('drum',navy,[0,3.22,0],[1.86,.23,1.86])
  k.part('bead',gold,[0,3.27,0],[1.63,.53,1.63],origin,.33)
  k.bar(brass,[0,3.57,0],[0,4.68,0],.09)
  for(const yaw of [0,tau/4])k.part('star',lemon,[0,4.56,0],[.79,.79,.88],[0,yaw,0],2.2)
  for(let i=0;i<30;i++){
    const a=i*tau/30
    k.dot(i%2?cream:rose,polar(3.59,2.125,a),.103,6,a)
    if(i%3===0){
      k.part('star',cream,polar(2.177,2.64,a),[.359,.359,.53],[-.734,a,0],1.1)
      k.spill(polar(3.76,3.06,a),i%2?lemon:pink,1.25)
    }
  }
}

// A rolled, horseshoe-shaped back with a matching padded inner bench.
const shell=new T.LatheGeometry([[1.17,.39],[1.36,.61],[1.41,1.42],[1.35,1.52],[1.17,1.52],[1.13,1.4],[1.07,.54]]
  .map(([r,y])=>new T.Vector2(r,y)),24,.99,tau-1.98)
function tub(k:Kit,i:number){
  const c=paints[i]
  k.part('drum',navy,[0,.19,0],[.63,.38,.63])
  k.part('drum',c,[0,.467,0],[1.28,.33,1.28])
  k.part('drum',brass,[0,.56,0],[1.33,.091,1.33],origin,.3)
  k.part('drum',navy,[0,.655,0],[1.115,.129,1.115])
  k.part(shell,c,origin,[1,1,1],origin,.17)
  k.part('round',navy,[0,1.07,-.736],[1.67,.84,.46])
  for(const s of [-1,1]){
    k.bar(c,[1.036*s,.57,.616],[1.08*s,1.44,.68],.136)
    k.bar(brass,[1.032*s,.74,.546],[.897*s,1.108,.84],.06)
    figure(k,[.428*s,.7,-.157],-.17*s,i+(s===1?2:0))
  }
  k.bar(cream,[-.9,1.11,.84],[.9,1.11,.84],.057,.34)
  k.part('star',cream,[0,1.085,-1.411],[.361,.361,.47],[0,Math.PI,0],1.27)
  for(let j=0;j<10;j++){
    const a=1.11+(tau-2.22)*j/9
    k.dot(j%2?lemon:c,polar(1.31,1.52,a),.088,6,a)
  }
  k.spill([0,.225,0],c,1.72,'downlight')
}

export function waltzer(k:Kit){
  k.zone=11
  k.joint=31
  platform(k)
  canopy(k)
  k.joint=32
  hub(k)
  for(let i=0;i<paints.length;i++){
    k.joint=33+i
    tub(k,i)
  }
  k.joint=k.zone=0
}

// Integrate a smooth clutch over the first and last fifth of the pass.
function ramp(t:number){
  return t<=0?0:t>=.2?t-.1:25*t*t*t*(1-2.5*t)
}
const spin=new T.Matrix4()
export function poseWaltzer(k:Kit,x:number,z:number,t:number,continuous=false){
  const angle=!continuous&&(t<=0||t>=1)?0:tau*(ramp(t)-(continuous?0:ramp(t-.8)))/.8
  k.joints[31].makeTranslation(x,0,z)
  k.joints[32].makeRotationY(angle).setPosition(x,0,z)
  for(let i=0;i<paints.length;i++){
    const phase=tau*i/paints.length,a=angle+phase
    const slope=Math.atan(3*rise*Math.sin(3*a)/radius)
    // Vary the spin as each car crosses a hill. Whole turns return all
    // seats to their starting positions without storing simulation history.
    const turns=[-3,2,-4,3,-2][i%5]
    const yaw=.36*Math.sin(phase*3)+turns*angle+.55*Math.sin(3*a+i)
    k.joints[33+i].makeRotationY(a).multiply(spin.makeRotationZ(slope))
      .multiply(spin.makeRotationY(yaw))
      .setPosition(x+radius*Math.sin(a),floor(a),z+radius*Math.cos(a))
  }
}
