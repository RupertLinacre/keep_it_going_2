import {type Matrix4,Vector3} from 'three'
import {Kit,type V,origin,aqua,gold,lemon,blue,pink,navy,cream,plum,mint,rose} from './kit.ts'
import {fair,helixZ,type Course} from './motion.ts'

export const cars=[gold,pink,aqua,plum,mint]
function rider(k:Kit,i:number){
  const fur=[0xffa652,cream,0xffde38,0xff986d,0xc3dbff][i], dark=0x210d3b
  k.local([.03,1.95,0],[0,-.64,-.06],()=>{
    k.part('ball',fur,[0,-.46,0],[.38,.52,.37])
    const ears=[.22,.49,0,.24,.2][i]
    for(const s of [-1,1]){
      if(ears) {
        const p:V=[-.05,.4+ears*.32,s*.335]
        k.part(i===3?'cone':'ball',fur,p,[.172,i===3?.53:ears,.17],[s*.22,0,.16])
        k.part('ball',rose,[.033,p[1],p[2]],[.105,ears*.76,.105],[s*.22,0,.16])
      }
      k.bar(fur,[.06,-.37,s*.24],[.39,-.16,s*.4],.145)
      k.dot(fur,[.42,-.15,s*.395],.16)
    }
    k.part('ball',fur,[0,0,0],[.49,.52,.535])
    for(const s of [-1,1]){
      k.part('bead',dark,[.445,.065,s*.20],[.057,.084,.061])
      k.dot(cream,[.49,.101,s*.20],.022,1)
      k.part('bead',0xff5975,[.403,-.059,s*.30],[.035,.055,.077],[0,-s*.57,0],.22)
    }
    k.part('bead',i===2?0xff6411:cream,[.48,-.077,0],[.122,.116,.181])
    if(i!==2) k.dot(dark,[.589,-.025,0],.055)
    if(i===0){
      k.part('cone',pink,[0,.72,0],[.245,.61,.245],[0,0,.18])
      k.dot(lemon,[-.05,1.023,0],.087,2)
      k.part('pole',gold,[.03,.47,0],[.261,.081,.261])
    }
  })
}
export function train(k:Kit){
  cars.forEach((color,i)=>{
    k.joint=5+i
    k.part('round',navy,[0,.37,0],[1.98,.32,1.42])
    for(const s of [-1,1]){
      for(const x of [-.68,.68]){
        for(const [z,r,c,g] of [[.69,.262,navy,0],[.83,.186,cream,.32],[.89,.107,gold,1.9]])
          k.part('drum',c,[x,.26,z*s],[r,.15,r],[Math.PI/2,0,0],g)
      }
      k.part('soft',color,[0,.525,s*.796],[1.97,.09,.089],origin,3.5)
    }
    k.part('round',color,[0,.86,0],[2.25,.81,1.63])
    k.part('round',navy,[0,1.19,0],[1.7,.38,1.27])
    k.part('round',color,[-.843,1.37,0],[.49,1.09,1.59],[0,0,.11])
    k.part('round',navy,[-.601,1.454,0],[.198,.68,1.29],[0,0,.11])
    k.part('round',color,[.803,1.19,0],[.626,.68,1.536],[0,0,-.23])
    for(const s of [-1,1]){
      k.part('round',color,[0,1.208,s*.727],[2.115,.592,.252],[0,0,-.094])
      k.bar(cream,[.53,1.28,s*.543],[.374,1.784,s*.53],.056)
      k.part('soft',cream,[0,.859,s*.825],[2.064,.148,.051],origin,.5)
      k.part('drum',navy,[0,1.08,s*.86],[.4,.055,.4],[Math.PI/2,0,0])
      k.part('star',lemon,[0,1.087,s*.916],[.324,.324,.49],[0,0,-.13],2.8)
      for(let n=-4;n<=4;n++) if(Math.abs(n)>1)
        k.dot(cream,[n*.215,1.278-.018*n,s*.838],.055,6)
    }
    k.bar(pink,[.39,1.77,-.545],[.39,1.77,.545],.084)
    if(i===0){
      k.part('round',gold,[.94,1.028,0],[.895,.726,1.522],[0,0,-.31])
      for(const s of [-1,1]){
        k.part('drum',navy,[1.335,1.031,.43*s],[.215,.15,.215],[0,0,1.32])
        k.dot(cream,[1.411,1.055,.43*s],.164,9)
      }
      k.part('round',pink,[1.15,.691,0],[.54,.26,1.473])
    }
    if(i<cars.length-1) k.part('pole',navy,[-1.22,.732,0],[.093,.74,.093],[0,0,Math.PI/2])
    rider(k,i)
  })
  k.joint=0
}
export const scale=.50
export const leadOffset=2*2.55*scale
const coachScale=new Vector3(scale,scale,scale)
export type Rail=Pick<typeof fair,'point'> & {frame:(s:number)=>Pick<ReturnType<typeof fair.frame>,'t'|'up'|'right'|'p'>}
export function poseCoach(target:Matrix4,i:number,d:number,{frame}:Pick<Rail,'frame'>){
  const {p,t,up,right}=frame(d+leadOffset-i*2.55*scale)
  target.makeBasis(t,up,right).scale(coachScale).setPosition(p)
}
export function advance(k:Kit,d:number,rail:Pick<Rail,'frame'>=fair){
  for(let i=0;i<cars.length;i++)poseCoach(k.joints[5+i],i,d,rail)
}

export function supportTop(s:number,{frame,cx:helixX}:Course){
  const {p,up}=frame(s)
  const anchor=p.clone().addScaledVector(up,-.205)
  const radial=new Vector3(helixX-p.x,0,helixZ-p.z)
  const top=anchor.clone()
  if(Math.abs(radial.length()-7)<1.3 && Math.abs(p.x-helixX)<8.4){
    // Stay outside the lower track while the lift approaches from the back.
    const offset=radial.length()>7.43 ? -.98 : 1.13
    top.addScaledVector(radial.normalize(),offset)
  }
  return {top,anchor}
}

// Reuse columns where two levels of the helix share a footprint.
export function makeSupports(course=fair){
  const {length}=course, supports=Math.round(length/1.94)
  const posts=Array.from({length:supports},(_,i)=>({...supportTop(length*i/supports,course),shared:false}))
  for(const post of posts){
    if(post.anchor.equals(post.top))continue
    const upper=posts.find(({top})=>top.y>post.top.y+3 &&
      Math.hypot(top.x-post.top.x,top.z-post.top.z)<.68)
    if(upper){
      post.top.x=upper.top.x
      post.top.z=upper.top.z
      post.shared=true
    }
  }
  return posts
}

export function track(k:Kit,course=fair){
  const {frame,length}=course, snowy=course!==fair
  const posts=makeSupports(course)
  const count=posts.length*6
  const samples=Array.from({length:count},(_,i)=>frame(length*i/count))
  const rail=(i:number,side:number,drop:number):V=>{
    const {p,right,up}=samples[i%count]
    return p.clone().addScaledVector(right,side).addScaledVector(up,-drop).toArray()
  }
  for(let i=0;i<count;i++){
    const {p}=samples[i]
    for(const side of [-1,1]){
      const a=rail(i,.338*side,.05), b=rail(i+1,.338*side,.05)
      k.bar(snowy?0xe7b674:0xff8257,a,b,.056,snowy?.13:.49)
    }
    k.bar(snowy?0xbf5f47:0x82d4ca,rail(i,-.415,.14),rail(i,.415,.14),.042,.13)
    if(i%6!==0) continue
    const {anchor,top,shared}=posts[i/6]
    if(!anchor.equals(top)){
      k.bar(0x72a8af,top.toArray(),anchor.toArray(),.061)
      k.bar(0x72a8af,[top.x,top.y-.53,top.z],anchor.toArray(),.039)
    }
    if(!shared){
      k.bar(snowy?0x725052:0x99bac5,[top.x,.05,top.z],top.toArray(),.069,.062)
      k.part('pole',0xddcec9,[top.x,.064,top.z],[.202,.128,.202])
      k.part('pole',0x3b676f,[top.x,.203,top.z],[.102,.193,.102])
    }
    if(i%12===0||p.y>6){
      const bulb=rail(i,.414,.43)
      k.bar(0xe29259,rail(i,.414,.13),bulb,.028)
      k.dot(snowy?0xffb548:lemon,bulb,.111,snowy?5:8)
    }
  }
}
