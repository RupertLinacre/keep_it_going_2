import * as T from 'three'
import {Kit, type V, origin, aqua, blue, cream, gold, lemon, mint, navy, pink, plum, rose} from './kit.ts'
import {tau} from './motion.ts'

const red=0xe93a58, amber=0xff9f35, wood=0xbd6e46, iron=0x4b4064
const stripe=new T.CylinderGeometry(0,1,1,1,1,true,0,tau/12).translate(0,-.5,0)
const pine=new T.ConeGeometry(1,1,8).toNonIndexed()
pine.computeVertexNormals()
const stone=new T.DodecahedronGeometry(1)

export function figure(k:Kit,p:V,yaw:number,kind:number){
  const coat=[rose,aqua,0xff6349,plum,0x448ae5,mint][kind%6]
  const fur=[cream,0xffad6f,0xe7bcf4,0xffdb58,0xafe3fe][kind%5]
  k.local(p,[0,yaw,0],()=>{
    k.part('taper',coat,[0,.293,0],[.276,.524,.276])
    k.dot(fur,[0,.768,0],.34)
    for(const s of [-1,1]){
      k.dot(navy,[s*.132,.79,.306],.043)
      if(kind%5!==3) k.part('bead',fur,[s*.205,1.054,0],[.105,kind%3?.117:.265,.097],[0,0,-s*.18])
      k.dot(fur,[s*.242,.394,.152],.092)
      k.dot(iron,[s*.124,.072,.109],.101)
    }
    k.part('bead',kind%5===3?amber:0xff8080,[0,.708,.338],[.079,.048,.066])
  })
}

export function booth(k:Kit,x:number,z:number,yaw:number,c:number){
  k.local([x,0,z],[0,yaw,0],()=>{
    k.part('soft',iron,[0,.129,0],[2.76,.258,2.08])
    k.part('box',c,[0,.67,0],[2.4,1.02,1.82])
    for(const s of [-1,1])for(const q of [-1,1])k.bar(wood,[s*1.14,1,q*.83],[s*1.14,2.5,q*.83],.063)
    k.part('box',cream,[0,1.15,.8],[2.56,.11,.61])
    k.part('box',iron,[0,1.79,-.85],[2.37,1.26,.088])
    k.part('box',lemon,[0,2.32,0],[2.06,.082,1.3],origin,2.3)
    for(let i=-3;i<=3;i++){
      k.part('box',i%2?c:cream,[i*.412,2.51,0],[.414,.12,2.23],[.219,0,0])
      k.part('bead',i%2?c:cream,[i*.412,2.213,1.071],[.212,.163,.067])
    }
    k.spill([0,1.41,1.81],0xff9635,2.9)
    figure(k,[0,1.11,.053],.22,3)
    for(let i=-2;i<=2;i++)k.dot(lemon,[i*.51,2.099,1.131],.066,5)
  })
}
export function pavilion(k:Kit,x:number,z:number,c:number){
  k.local([x,0,z],origin,()=>{
    k.part('drum',iron,[0,.15,0],[2.444,.3,2.444])
    for(let i=0;i<12;i++){
      const a=tau*i/12
      k.part(stripe,i%2?c:cream,[0,4.66,0],[2.61,1.78,2.61],[0,a,0])
      const px=Math.sin(a),pz=Math.cos(a)
      if(i%2===1) k.bar(wood,[px*2.3,.25,pz*2.3],[px*2.3,2.99,pz*2.3],.071)
      k.dot(lemon,[px*2.54,2.78,pz*2.54],.109,7)
    }
    k.bar(amber,[0,4.56,0],[0,5.82,0],.044)
    k.part('cone',c,[.51,5.51,0],[.342,1.04,.058],[0,0,-Math.PI/2])
    k.part('drum',wood,[0,.579,0],[1.32,.51,1.32])
    k.spill([0,1.41,2.1],0xff973b,2.75)
    k.dot(amber,[0,2.78,0],.31,6)
    for(let i=0;i<4;i++)figure(k,[.79*Math.cos(i*tau/4),.83,.79*Math.sin(i*tau/4)],Math.PI/2-i*tau/4,i+1)
  })
}

export function bench(k:Kit,x:number,z:number,a:number){
  k.local([x,0,z],[0,a,0],()=>{
    for(let j=-1;j<=1;j++) k.part('soft',wood,[0,.51,j*.222],[2.28,.097,.191])
    for(const s of [-1,1]){
      k.bar(iron,[s*.83,0,.28],[s*.83,.51,.28],.06)
      k.bar(iron,[s*.83,0,-.2],[s*.83,1.19,-.39],.06)
    }
    for(let j=0;j<2;j++) k.part('soft',wood,[0,.79+j*.26,-.33],[2.28,.198,.105])
  })
}
export function lamp(k:Kit,x:number,z:number){
  k.part('taper',iron,[x,.27,z],[.26,.54,.26])
  k.bar(iron,[x,.3,z],[x,2.99,z],.071)
  k.part('pole',gold,[x,2.62,z],[.232,.094,.232])
  k.part('soft',0xffc76d,[x,2.953,z],[.431,.626,.431],[0,.28,0],6.5)
  k.part('cone',iron,[x,3.414,z],[.476,.4,.476])
  k.spill([x,1.82,z],0xffad52,3.6)
  k.dot(amber,[x,3.64,z],.087,.64)
}
export function tree(k:Kit,x:number,z:number,h:number,i:number){
  k.part('pole',wood,[x,h*.175,z],[h*.045,h*.35,h*.045])
  const c=[0x209d96,0x487cb6,0x6953ac,0x388776][i%4]
  if(i%3===0){
    k.part(stone,c,[x,h*.64,z],[h*.272,h*.441,h*.285])
  }else{
    k.part(pine,c,[x,h*.51,z],[h*.301,h*.61,h*.301])
    k.part(pine,c,[x,h*.756,z],[h*.232,h*.552,h*.232],[0,.14,0])
  }
}
export function balloons(k:Kit,x:number,z:number){
  k.part('pole',navy,[x,.29,z],[.166,.578,.166])
  for(let j=0;j<5;j++){
    const a=j*tau/5,p:V=[x+.476*Math.sin(a),2.63+.412*(j%3),z+.463*Math.cos(a)]
    k.bar(cream,[x,.5,z],p,.014)
    k.part('ball',[pink,aqua,gold,rose,mint][j],p,[.356,.46,.356])
  }
}
export function midway(k:Kit){
  booth(k,2.19,1.23,-.33,red)
  booth(k,-19,6.1,.37,0x169baf)
  booth(k,30,-14,-.49,pink)
  pavilion(k,-16,-8,red)
  pavilion(k,23.7,-23.6,plum)
  pavilion(k,-31,-19,blue)
  booth(k,-31,2,.31,plum)
  balloons(k,-34,.7)
  for(const [x,z,a] of [[-4,-11,.45],[-12,6,.7],[19,-1,-.87],[8,-29,.04],[15,12,-2.87],[-36,2,.68]])bench(k,x,z,a)
  for(const [x,z] of [[-6,-10],[-23,4],[-10,8],[-1,-16],[11,-29],[22,1],[15,1],[12,12],[-36,-15],[-22,-21],[28,-9],[3,-21.3],[-5,13]]) lamp(k,x,z)
  for(const [x,z] of [[-21,6],[17.5,1.42],[26,-20],[-6,-16]])balloons(k,x,z)
  const trees=[
    [-41,-9,5],[-39,-14,3.2],[-27.4,3.1,3.6],[-25,8,4],[-16,11,4.7],[-13,13,3.2],
    [-5,-6,3.3],[-3,-4,2.2],[-1,2.23,3.55],[20,4,2.6],[27,3,4.7],[31,-5,6.4],
    [28,-16,3.9],[30,-20,6.2],[18,-26,5],[15,-30,3.3],[-11,-23,3.3],[-16,-20,5.3],
    [-19,-22,3.7],[-5,-27,5.4],[1,-30,4],[-29,12,4.6],[24,13,5],[-9,15,5],[18,15,4],
    [-39,1,3.1],[33,9,4.7],[-25,-26,5.3],[-27,-23,3.1],[30,-27,5.8]
  ]
  for(let i=0;i<14;i++)trees.push([-44+Math.sin(i*4)*2,-26+3*i,3.4+1.3*Math.sin(i*7)])
  trees.push([-32,-24,4.4],[-37,-19,5],[-38,8,4],[-32,10,3.4],[-35,-28,4.4])
  trees.forEach(([x,z,h],i)=>{
    tree(k,x,z,h,i)
    k.part(stone,0x927ca9,[x+.77,.206,z+.65],[.422,.293,.393])
    k.part(stone,0x635f8d,[x+1.2,.134,z+.77],[.259,.178,.222])
  })
  for(const [x,z,yaw,n] of [[3.5,3,2.7,2],[4.3,3.3,3,0],[10,3.56,-1.9,1],[-16,7,-1.5,4],[-3,-10,.43,0],
    [18,-.4,-1.6,3],[27,-5,.01,5],[-29,1,2,0],[-28,1.45,-1,3],[-8,10.1,.1,4],[-23,-18,2.18,0],[7,-26,1,4],[-4,2,2.8,1]]) figure(k,[x,0,z],yaw,n)
  for(let i=0;i<25;i++){
    const x=i*3.7-44
    tree(k,x,-35-3*Math.cos(i*21),4+1.5*Math.sin(i*3.4),i)
  }
}
