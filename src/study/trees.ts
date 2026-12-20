import {firStep} from '../festive.ts'
import * as T from 'three'
import {type V,origin} from '../kit.ts'
import type {VillageFir} from '../tour-scenery.ts'
import {tau} from '../motion.ts'
import type {Look} from './looks.ts'

// Two slightly different skirts give the snow an overhanging lip. Share
// their geometry across all scales and instances in the comparison.
function bough(top:number,snow=false){
  const g=new T.CylinderGeometry(top,1,1,24,2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const edge=(.5-y)**3*Math.hypot(x,z)
    const wave=Math.cos(8*Math.atan2(x,z))
    const r=1+edge*(.054*wave-.018)
    p.setXYZ(i,x*r,y-edge*(snow?.053:.039)*(1+wave),z*r)
  }
  const flat=g.toNonIndexed()
  flat.computeVertexNormals()
  return flat
}
const branch=bough(.34),frost=bough(.32,true),peak=bough(0),cap=bough(0,true)
const crescent=new T.Shape()
crescent.absarc(0,0,1,.97,tau-.97,false)
crescent.absarc(.58,0,.825,-1.59,-tau+1.59,true)
const moon=new T.ExtrudeGeometry(crescent,{depth:.11,bevelSize:.03,bevelThickness:.03,bevelSegments:1})
const gold=0xfba534,cream=0xfff1c4,snow=0xe9f6ff,red=0xc80d22

export function makeFir(look:Look):VillageFir{
  const {tree,tiers,width,green,bulbs,star}=look
  return (k,map,x,z,h)=>{
    map.occlude(x,z,h*.387,.66)
    const twist=Math.sin(x*73+z)*.36
    const step=.65/(tiers-1+.55)
    const drifts=tree==='drift'||tree==='ice'
    k.part('pole',0x6a3b28,[x,.19*h,z],[.045*h,.36*h,.045*h])
    for(let j=0;j<tiers;j++){
      const top=j===tiers-1,turn=j*.33+twist
      const r=h*width*(1-.54*j/(tiers-1))
      const base=h*(.133+step*j),height=top?h-base:h*step*1.47
      const rot:V=[0,turn,0]
      k.part(top?peak:branch,green,[x,base+height/2,z],[r,height,r],rot)
      const cover=drifts?.907:tree==='lantern'||tree==='bauble'?.658:tree==='candle'?.724:.8
      const w=r*(top?cover+.064:.467+.577*cover)
      k.part(top?cap:frost,snow,[x,base+height*(1.048-.5*cover),z],[w,height*cover,w],rot)
      const at=(a:number,radius:number,y:number):V=>[x+radius*Math.sin(a),base+y,z+radius*Math.cos(a)]
      const scallops=Math.max(4,Math.round(4*r))
      const sparse=tree==='lantern'||tree==='candle'
      const count=sparse?scallops+2:scallops*(tree==='spiral'?6:4)
      for(let i=0;i<count;i++){
        const a=tau*i/count+turn
        const dip=.5-.5*Math.cos(scallops*(a-turn))
        const phase=firStep(k,j,i/count)??
          (tree==='ice'?200:tree==='candle'?300:tree==='spiral'?400:tree==='drift'?500:100)+(a<0?a+tau:a)*2+j*2
        const sign=i%2
        const colour=bulbs[sign]
        const p=at(a,r*1.025,.095)
        if(tree==='spiral'){
          const f=i/count*.68
          const pos=at(a,r*(1.124-(top?.96:.59)*f),height*f+.03)
          k.dot(colour,pos,.086,7.8,phase,'smallTree')
        }else if(tree==='lantern'){
          p[1]-=.14
          k.part('taper',0x542e26,[p[0],p[1]+.18,p[2]],[.164,.106,.164],rot)
          k.part('soft',colour,p,[.245,.304,.245],rot,2.3,phase,'smallTree')
          k.dot(bulbs[1],at(a,r*1.025+.12,-.04),.087,6.5,phase,'smallTree')
          k.part('pole',gold,[p[0],p[1]-.17,p[2]],[.136,.046,.136])
        }else if(tree==='candle'){
          k.part('pole',cream,p,[.06,.3,.06])
          k.part('cone',bulbs[0],[p[0],p[1]+.251,p[2]],[.093,.233,.093],origin,4.3,phase,'smallTree')
          p[1]+=.207
          k.dot(bulbs[1],p,.111,9,phase,'smallTree')
        }else if(tree==='ice'){
          if(!sign){
            const l=.18+.32*(.5+.5*Math.cos(a*5))
            k.part('cone',0xbcefff,[p[0],p[1]-l*.5,p[2]],[.068,l,.068],[0,0,Math.PI],1.45,phase,'smallTree')
            p[1]-=l
          }
          k.dot(colour,p,.085,6,phase,'smallTree')
        }else if(tree==='drift'){
          if(!sign)k.part('bead',snow,at(a,.88*r,.09),[.23*r,.16*r,.23*r])
          k.dot(colour,at(a,1.064*r,.165*Math.cos(3*a)),.079,9,phase,'smallTree')
        }else{
          p[1]+=.081-.26*dip
          if(tree==='bow'&&i%4===0){
            for(const s of [-1,1])k.part('cone',0xef6b58,at(a+s*.12/r,r*1.04,.17),
              [.128,.24,.119],[0,a,-s*1.78],.42)
            k.dot(gold,p,.094,1.6,phase,'smallTree')
          }else if(tree==='bauble'&&i%3===0){
            k.dot(red,p,.172,.73,phase,'smallTree')
            k.part('pole',gold,[p[0],p[1]+.17,p[2]],[.062,.07,.062])
          }else if(tree==='stars'&&i%4===2){
            k.part('star',bulbs[0],p,[.17,.17,.43],[0,a,0],4,phase,'smallTree')
          }else k.dot(colour,p,tree==='swag'?.095:.088,7.7,phase,'smallTree')
        }
      }
    }
    const starCue=firStep(k,tiers)
    const p:V=[x,h*1.08,z],s=h*.085
    const face:V=[0,-.14,0]
    if(tree==='candle')k.part(moon,star,p,[s,s,s],[0,-.14,-.4],3.7)
    else if(tree==='ice'||tree==='spiral'){
      k.part('spark',star,p,[s,s*1.48,.65],face,3.6)
      k.part('spark',cream,p,[s*.84,s*.84,.77],[0,-.14,.785],2.8)
    }else if(tree==='lantern'){
      k.part('soft',star,p,[s*.85,s*1.2,s*.85],face,4)
      k.part('cone',gold,[x,p[1]+.83*s,z],[s*.85,s*.58,s*.85])
    }else{
      k.part('star',star,p,[s,s,.72],face,3.4,starCue)
      k.part('star',cream,[x,p[1],z+.14],[s*.61,s*.61,.51],face,3.3,starCue)
    }
    k.spill([x,h*.24,z],bulbs[0],2.7,'treeFill')
    for(let i=0;i<8;i++){
      const a=tau*i/8
      k.spill([x+h*width*.83*Math.cos(a),h*.135,z+h*width*.83*Math.sin(a)],bulbs[i%2],.77,'treeFill')
    }
  }
}
