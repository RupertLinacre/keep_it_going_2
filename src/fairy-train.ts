import {SphereGeometry,Vector3} from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {Kit,type V,origin,gold,lemon,cream} from './kit.ts'
import {tau} from './motion.ts'
import {cars} from './train.ts'

const ivy=0x075364,leaf=0x30d976,ink=0x281332
const styles=[
  {bloom:0xff1664,edge:0xff82af,wing:0x00c6b8,inlay:0xa4ffed,hair:0xff9c1e,skin:0xffbe8e},
  {bloom:0x7335eb,edge:0xca8dff,wing:0xff6b84,inlay:0xffdcc5,hair:0x451949,skin:0xb56139},
  {bloom:0x009ca6,edge:0x29ffd0,wing:0x6859f9,inlay:0xd4ceff,hair:0xee4416,skin:0xffcca6},
  {bloom:0xff6112,edge:0xffc91f,wing:0x0095f8,inlay:0x77f6ff,hair:0x662329,skin:0xdc824a},
  {bloom:0xcf197d,edge:0xff89ee,wing:0xf79212,inlay:0xfff2a1,hair:0x4126b0,skin:0xffb48a}
]

// Pinch the base of a sphere into a petal. Weld the seam before recomputing
// normals so the two faces also work as polished butterfly wings.
function petalShape(){
  const g=new SphereGeometry(1,12,8)
  g.deleteAttribute('uv')
  g.deleteAttribute('normal')
  const v=g.attributes.position
  for(let i=0;i<v.count;i++){
    const y=v.getY(i)
    v.setZ(i,v.getZ(i)*(.92+.4*y))
    v.setX(i,v.getX(i)*(.9+.25*y))
  }
  const petal=mergeVertices(g)
  petal.computeVertexNormals()
  return petal
}
const petal=petalShape()

function wings(k:Kit,i:number){
  const {wing,inlay}=styles[i]
  for(const s of [-1,1]){
    // Sweep the pairs back so the lobes stand apart even in profile.
    for(const upper of [true,false]){
      const h=upper?.66:.49, w=upper?.247:.214
      k.local([-.138,.717,0],[s*(upper?.78:1.68),-s*(upper?.59:.36),0],()=>{
        k.part(petal,wing,[0,h,0],[.067,h,w],origin,.24)
        k.part(petal,inlay,[0,h*.99,0],[.079,h*.84,w*.76],origin,.43)
        for(const face of [-1,1]){
          k.part('bead',wing,[face*.066,h*1.18,0],[.018,h*.489,w*.265],origin,.22)
          k.dot(cream,[face*.057,h*1.733,0],.042,.45)
        }
      })
    }
  }
}

function head(k:Kit,i:number){
  const {bloom,hair,skin,inlay}=styles[i]
  k.local([.016,1.075,0],[.074*(i-2),i%2?.12:-.12,.055],()=>{
    k.part('ball',hair,[-.084,.042,0],[.415,.398,.428])
    k.part('ball',skin,[.043,-.019,0],[.37,.35,.399])
    for(const s of [-1,1]){
      k.part('cone',skin,[.04,.005,.414*s],[.093,.223,.078],[1.06*s,0,0])
      k.dot(gold,[.063,-.063,.426*s],.042,.44)
      k.part('bead',ink,[.375,-.032,s*.157],[.045,.064,.046])
      k.dot(cream,[.412,-.006,s*.15],.016,.46)
      k.part('bead',0xff6376,[.325,-.117,s*.233],[.021,.035,.063],[0,-s*.65,0],.13)
      k.bar(ink,[.381,-.164,0],[.384,-.138,.048*s],.012)
      k.part('bead',hair,[.244,.244,s*.185],[.148,.134,.243],[s*.57,0,0])
      if(i%2){
        k.dot(hair,[-.176,.234,s*.355],.187)
        k.dot(bloom,[-.077,.301,s*.323],.091)
      }
    }
    if(!(i%2)){
      k.dot(hair,[-.286,.349,0],.198)
      k.part('pole',bloom,[-.21,.315,0],[.203,.062,.203],[0,0,.55])
    }
    // Gold coronet with a little cabochon at the foot of each point.
    k.part('taper',gold,[.074,.395,0],[.189,.116,.189],[0,0,Math.PI],.29)
    for(let j=0;j<5;j++){
      const a=tau*j/5, x=.074+.146*Math.cos(a),z=.146*Math.sin(a)
      k.part('cone',gold,[x,.474,z],[.074,.162,.074],origin,.39)
      k.dot(inlay,[x,.55,z],.03,.46)
    }
  })
}

export function fairy(k:Kit,p:V,yaw:number,scale:number,style:number,flying=false){
  const i=style%styles.length
  const {skin,bloom,edge}=styles[i]
  k.local(p,[0,yaw,0],()=>{
    k.base.scale(new Vector3(scale,scale,scale))
    if(!flying){
      const zone=k.zone
      k.zone=9
      wings(k,i)
      k.zone=zone
    }
    for(const s of [-1,1]){
      const kick=flying ? .26+.12*s : 0
      k.bar(skin,[0,.38,.073*s],[.027-kick,.073+kick*.37,.119*s],.061)
      k.part('bead',bloom,[.064-kick,.061+kick*.37,.12*s],[.119,.061,.078])
      k.dot(lemon,[.146-kick,.092+kick*.37,.12*s],.032,.45)
      const wand=s===(i%2?1:-1)
      const hand:V=wand?[.32,.839,.468*s]:[.083,i%3?.534:.864,.47*s]
      k.bar(skin,[0,.696,.132*s],hand,.051)
      k.dot(edge,[.016,.693,.186*s],.104)
      k.dot(skin,hand,.079)
      if(wand){
        const tip:V=[.447,1.274,.655*s]
        k.bar(gold,[.285,.717,.414*s],tip,.023,.43)
        k.part('star',lemon,tip,[.179,.179,.238],[0,-s*.86,.16],2.6)
        k.dot(cream,tip,.068,5)
      }
    }
    k.part('bead',bloom,[0,.61,0],[.177,.225,.177])
    k.part('taper',edge,[0,.397,0],[.292,.239,.292])
    for(let j=0;j<6;j++){
      k.local(origin,[0,tau*j/6,0],()=>{
        k.part('bead',j%2?edge:bloom,[.211,.38,0],[.07,.17,.143],[0,0,.48])
      })
    }
    k.part('pole',gold,[0,.526,0],[.183,.055,.183],origin,.38)
    k.part('spark',lemon,[.183,.674,0],[.094,.094,.121],[0,Math.PI/2,0],.49)
    head(k,i)
  })
}

function carriage(k:Kit,i:number){
  const {bloom,edge}=styles[i]
  k.part('soft',ivy,[0,.361,0],[1.85,.272,1.317])
  for(const s of [-1,1])for(const x of [-.666,.666]){
    k.part('drum',ivy,[x,.222,s*.67],[.222,.16,.222],[Math.PI/2,0,0])
    k.part('pole',gold,[x,.222,s*.765],[.154,.048,.154],[Math.PI/2,0,0],.32)
    k.dot(lemon,[x,.222,s*.796],.077,3)
  }
  k.part('ball',leaf,[0,.572,0],[1.105,.337,.876])
  k.part('drum',gold,[0,.576,0],[1.109,.093,.889],origin,.48)
  k.part('bead',bloom,[0,.746,0],[.998,.32,.736])
  for(let j=0;j<8;j++){
    const a=tau*j/8
    k.local([.874*Math.cos(a),.923,-.692*Math.sin(a)],[0,a,0],()=>{
      k.part(petal,j%2?edge:bloom,origin,[.185,j%2?.449:.541,.442],[0,0,-.455],.13)
      k.part(petal,leaf,[-.021,-.244,0],[.118,.383,.228],[0,0,-1.01])
      if(j%2)k.dot(cream,[.248,.336,0],.064,4)
      if(j===2||j===6){
        k.part('star',gold,[.246,.047,0],[.237,.237,.38],[0,Math.PI/2,0],.42)
        k.dot(cream,[.294,.047,0],.086,6)
      }
    })
  }
  if(i<cars.length-1)k.bar(gold,[-.85,.452,0],[-1.698,.452,0],.075,.28)
  if(!i){
    // Bell flower lamp at the prow of the first blossom.
    k.bar(ivy,[.961,.57,0],[1.443,1.167,0],.079)
    k.part('taper',gold,[1.447,1.097,0],[.242,.16,.242],[0,0,Math.PI],.46)
    k.part('bead',lemon,[1.447,1.365,0],[.228,.272,.228],origin,7)
    k.part('cone',ivy,[1.447,1.627,0],[.261,.24,.261])
    k.dot(gold,[1.447,1.765,0],.084,3)
  }
  k.spill([0,.073,0],edge,.89)
}

export const guideJoint=32
export const guides=[0,2,1]
export function fairyTrain(k:Kit){
  guides.forEach((style,i)=>{
    k.joint=guideJoint+i
    fairy(k,origin,0,1,style,true)
  })
  for(let i=0;i<cars.length;i++){
    k.joint=5+i
    carriage(k,i)
    fairy(k,[-.053,.793,0],i%2?.383:-.383,1.275,i)
  }
  k.joint=0
}
