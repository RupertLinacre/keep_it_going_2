import * as T from 'three'
import {Kit,type V,origin,gold,lemon,cream,navy,aqua,pink,mint} from './kit.ts'
import {tau} from './motion.ts'

const red=0xf32738, teal=0x008ba4, brass=0xf39528
const launch=9.52, drop=8.96, turns=2.32, bend=.94
const polar=(r:number,h:number,a:number):V=>[r*Math.sin(a),h,r*Math.cos(a)]
const shell=new T.CylinderGeometry(2.12,3.46,drop,5,1,true,0,tau/16)
const roof=new T.CylinderGeometry(.16,3.95,1.63,5,1,true,0,tau/16)

// A radial section of the chute. At the foot the track runs out tangentially,
// flattening the slope and easing the outer bank back down to the landing.
function chute(u:number,offset=0,lift=0):V{
  const s=Math.min(1,u/bend), run=Math.max(0,(u-bend)/(1-bend))
  const r=3.02+1.34*s+offset
  const y=launch-drop*s-.22*run*(2-run)+offset*.118*(1-run)+lift
  const p=polar(r,y,tau*turns*(s-1))
  p[0]+=3.2*run
  return p
}

// Sweep a folded cross-section, keeping hard corners between the painted
// faces and smooth normals along the full length of each face.
function ribbon(edges:number[][]){
  const xyz:number[]=[],indices:number[]=[]
  for(const [x,y,x1,y1] of edges){
    for(let i=0;i<=200;i++){
      const j=xyz.length/3
      xyz.push(...chute(i/200,x,y),...chute(i/200,x1,y1))
      if(i)indices.push(j-2,j-1,j,j,j-1,j+1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}

function slide(k:Kit){
  k.local(chute(0),[0,-tau*turns,0],()=>{
    k.part('soft',teal,[-.53,-.15,0],[1.1,.22,1.83])
    k.part('soft',teal,[-.53,.09,.83],[1.1,.63,.16])
    k.bar(gold,[-1.05,.44,.83],[0,.55,.83],.065)
    k.bar(brass,[-1,.34,.83],[-1,11.05-launch,.83],.061)
  })
  k.part(ribbon([[-.92,0,.76,0]]),0xffb958,origin,[1,1,1],origin,.14)
  k.part(ribbon([[.76,0,.76,.37],[.91,.37,.91,-.2],[.91,-.2,-.92,-.2],
    [-.92,-.2,-.92,0]]),teal,origin,[1,1,1],origin,.16)
  k.part(ribbon([[.76,.37,.73,.46],[.73,.46,.94,.46],[.94,.46,.91,.37],
    [.91,-.13,.93,-.16],[.93,-.16,.91,-.2]]),gold,origin,[1,1,1],origin,.39)
  k.part('soft',teal,[3.2,.242,4.36],[.07,.2,1.83])
  k.part('soft',red,[3.2,.49,5.19],[.085,.65,.16])
  for(let i=0;i<=160;i++){
    const u=i/160
    k.dot(i%4===0?aqua:i%4===2?pink:cream,chute(u,.88,.516),.102,6,tau*u)
    if(i%8===0&&u<.88){
      k.bar(brass,chute(u,-.92,-.94),chute(u,.66,-.19),.071)
    }
  }
  // A striped awning over the receiving mat hides the hand-off at the exit.
  k.part('soft',red,[2.68,.21,4.36],[1.94,.25,1.86])
  for(const z of [3.44,5.28])for(const x of [1.89,3.52])
    k.bar(brass,[x,.26,z],[x,2.16,z],.061)
  for(let i=0;i<6;i++){
    const x=1.83+i*.35,c=i%2?cream:red
    k.part('box',c,[x,2.09,4.36],[.351,.14,2.13],[.16,0,0])
    k.part('bead',c,[x,1.88,5.39],[.177,.17,.065])
  }
  k.spill([2.62,1.21,4.35],lemon,1.7)
}

function tower(k:Kit){
  k.part('disc',navy,[0,.089,0],[5.88,.178,5.88])
  k.part('disc',0x584267,[0,.177,0],[5.74,.069,5.74])
  k.part('drum',teal,[0,.405,0],[3.52,.4,3.52])
  k.part('drum',gold,[0,.611,0],[3.51,.11,3.51],origin,.35)
  k.part('drum',teal,[0,launch,0],[2.19,.27,2.19])
  k.part('drum',navy,[0,10.31,0],[1.47,1.48,1.47])
  k.part('drum',teal,[0,11.18,0],[3.93,.34,3.93])
  k.part('drum',brass,[0,11.39,0],[4,.094,4],origin,.36)
  for(let i=0;i<16;i++){
    const a=tau*i/16, mid=a+tau/32
    k.part(shell,i%2?cream:red,[0,launch-drop/2,0],[1,1,1],[0,a,0],.11)
    k.part(roof,i%2?cream:red,[0,12.25,0],[1,1,1],[0,a,0],.21)
    k.bar(gold,polar(.16,13.07,a),polar(3.95,11.44,a),.045,.44)
    k.part('bead',i%2?cream:red,polar(3.85,11.04,mid),[.76,.31,.13],[0,mid,0])
    k.part('star',gold,polar(3.994,11.11,mid),[.211,.211,.34],[0,mid,0],1.3)
    if(i%2===0){
      k.bar(brass,polar(2.01,9.54,a),polar(2.01,11.06,a),.073)
      k.part('soft',lemon,polar(1.43,10.34,a),[.72,.94,.139],[0,a,0],1.42)
      // Brass portholes centred in the red panels between turns.
      for(let n=0;n<3;n++){
        const s=1+(mid/tau-.5-n)/turns
        if(s<.07||s>.88)continue
        const r=2.12+1.34*s,y=launch-drop*s
        k.part('drum',brass,polar(r,y,mid),[.365,.17,.365],[tau/4-.15,mid,0])
        k.part('bead',lemon,polar(r+.085,y,mid),[.247,.247,.061],[-.15,mid,0],1.72)
      }
    }
  }
  // Reserve phases [0, 2π] for the rider-following rail lamps.
  for(let i=0;i<48;i++){
    const a=tau*i/48
    k.dot(i%3?lemon:aqua,polar(4,11.47,a),.103,5.4,2*tau+a)
    k.dot(i%2?lemon:pink,polar(5.76,.228,a),.088,4.8,2*tau+a)
  }
  k.bar(brass,[0,13,0],[0,13.86,0],.055)
  k.part('cone',red,[.87,13.47,0],[.36,1.79,.085],[0,0,-tau/4],.34)
  k.part('star',lemon,[.42,13.47,.084],[.176,.176,.19],origin,1.65)
  k.dot(lemon,[0,13.87,0],.126,6,2*tau)
}

function rider(k:Kit,i:number){
  const coat=[aqua,pink,mint,0x8c59ff][i],fur=[cream,0xffae73,lemon,0xf4c5fd][i]
  k.part('round',coat,[0,.085,0],[1.04,.135,1.42],origin,.36)
  k.spill([0,.52,.63],coat,.72)
  k.bar(cream,[-.48,.205,.66],[.48,.205,.66],.088)
  k.part('taper',coat,[0,.39,-.1],[.329,.5,.329],[-.19,0,0],.26)
  k.dot(fur,[0,.92,-.19],.398)
  for(const s of [-1,1]){
    k.dot(navy,[s*.15,.978,.177],.054)
    if(i!==2)k.part('bead',fur,[s*.242,1.247,-.228],[.128,i?.138:.23,.107],[0,0,-s*.24])
    k.dot(navy,[s*.175,.279,.355],.141)
    k.bar(coat,[s*.23,.49,-.08],[s*.469,.784,.069],.097)
    k.dot(fur,[s*.484,.815,.092],.119)
  }
  k.part('bead',i===2?brass:0xff7777,[0,.867,.207],[.106,.067,.081])
}

export function helter(k:Kit){
  k.zone=12
  k.joint=43
  tower(k)
  slide(k)
  for(let i=0;i<4;i++){
    k.joint=44+i
    rider(k,i)
  }
  k.zone=k.joint=0
}

export function poseHelter(k:Kit,x:number,z:number,t:number,riders?:T.Vector4,continuous=false){
  k.joints[43].makeTranslation(x,0,z)
  for(let i=0;i<4;i++){
    // Launch another mat as soon as this one clears the landing.
    const age=t-.03-(continuous?.15:.13)*i
    const v=(continuous?age%.6:age)/.55, mat=k.joints[44+i]
    if(v<=0||v>=1){
      mat.makeTranslation(x,-500,z)
      riders?.setComponent(i,-1)
      continue
    }
    // Push off slowly, coast on the increasing radius, brake under the awning.
    const u=v*v*(2-v)+.74*v*v*v*(1-v)
    riders?.setComponent(i,u)
    const p=new T.Vector3(...chute(u))
    const forward=new T.Vector3(...chute(u+.0001)).sub(p).normalize()
    const inward=p.clone().sub(new T.Vector3(...chute(u,1)))
    const up=forward.clone().cross(inward).normalize()
    mat.makeBasis(inward.crossVectors(up,forward),up,forward).setPosition(p.x+x,p.y,p.z+z)
  }
}
