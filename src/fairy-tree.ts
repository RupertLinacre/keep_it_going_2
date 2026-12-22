import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {Kit,type V,origin,gold,cream} from './kit.ts'
import type {Lightmap} from './lightmap.ts'
import {tau} from './motion.ts'

const bark=0x884054,wood=0x572542,brass=0xf39937,amber=0xffbd46,jade=0x00ac94
const radial=(a:number,r:number,y:number):V=>[r*Math.sin(a),y,r*Math.cos(a)]
const puff=new T.IcosahedronGeometry(1,1)
const gem=new T.OctahedronGeometry()
const collar=new T.TorusGeometry(1,.105,6,24)
// Five cupped petals facing local +Z. Each flower is one instance.
const blossom=mergeGeometries(Array.from({length:5},(_,i)=>
  new T.IcosahedronGeometry().scale(.41,.57,.18).rotateX(.34).translate(0,.47,.1).rotateZ(i*tau/5)))
const palettes=[
  [0xc52972,0xff508a,0xff89ac,0xffd4cb],
  [0x792095,0xbe52df,0xe290ff,0xffdcff],
  [0xd13165,0xff665e,0xffa08f,0xffefba],
  [0xb72589,0xeb46a1,0xff91d8,0xffddf6],
]

// Vary the cross-section along the grain. The wider flutes twist around
// the trunk and disappear into the finer branches.
function limb(path:V[],r:number,end:number,steps=13,sides=9){
  const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
  const mesh=new T.TubeGeometry(curve,steps,1,sides)
  const pos=mesh.attributes.position,offset=new T.Vector3()
  for(let i=0;i<=steps;i++){
    const t=i/steps,p=curve.getPointAt(t)
    for(let j=0;j<=sides;j++){
      const n=i*(sides+1)+j
      const flute=sides>12?.085*Math.sin(7*tau*j/sides-14*t):0
      offset.fromBufferAttribute(pos,n).sub(p).multiplyScalar((r*(1-t)+end*t)*(1+flute)).add(p)
      pos.setXYZ(n,offset.x,offset.y,offset.z)
    }
  }
  mesh.computeVertexNormals()
  return mesh
}

// Every fork makes three smaller copies. Put the time of the split on
// each stem and the time of arrival on its buds. The vertex shader can
// then replay the entire canopy from just the distance round the spiral.
function flowers(k:Kit,p:V,size:number,colour:number,start:number){
  const [shadow,mid,light,petal]=palettes[colour]
  const zone=k.zone
  k.zone=8
  const seed=p[0]*2.7+p[2]
  function fork(base:V,angle:number,spread:number,level:number,birth:number,split=true){
    const [x,y,z]=base
    const elevation=.41+.42*Math.sin(seed+angle*1.71)
    const tip:V=[x+spread*Math.sin(angle),y+spread*elevation,z+spread*Math.cos(angle)]
    const open=birth+.032
    const r=spread*(level===0?.091:.073)
    k.bar(0xeb8495,base,tip,r,.32,2+birth)
    const s=spread*(level===0?.85:1.04)
    const yaw=angle+.34*Math.cos(seed+angle)
    // A cupped rosette opens out from the end of the twig. The golden
    // centre and the light cast on adjacent petals appear together.
    const pitch=-.54-.4*Math.sin(angle*3+seed)
    const rotation:V=[pitch,yaw,angle*3]
    const face=new T.Vector3(0,0,1).applyEuler(new T.Euler(...rotation,'YXZ'))
    const at=(h:number):V=>[tip[0]+h*face.x,tip[1]+h*face.y,tip[2]+h*face.z]
    if(level<2)k.part(puff,level?mid:shadow,tip,[s*.73,s*.67,s*.56],rotation,.13,open)
    k.part(blossom,level===2?cream:level?petal:light,at(s*.5),[s,s,s],rotation,.2,4+open+.006)
    if(level<2)k.dot(level?0xffcc46:0xff7942,at(s*.81),level?.103:.162,level?2.3:3.4,open+.022)
    if(!level){
      k.spill(at(s*.63),mid,.52)
      k.part('bulb',jade,[x,y-.22,z],[s*.35,s*.19,s*.88],[.53,angle,.2],.18,birth)
      for(let i=-1;i<=1;i++)
        fork(tip,angle+i*1.17+.23,spread*(i?.59:.71),1,open+.011*(i+1),i===0)
    }else if(level===1&&split){
      for(const sign of [-1,1])fork(tip,angle+.93*sign,spread*.54,2,open+.004)
    }
  }
  // Smaller branchlets spiral out in a second generation. Vary the
  // starting azimuth, so neighbouring sprays don't share a silhouette.
  k.part(puff,shadow,p,[1.16*size,.95*size,1.06*size],origin,.17,start)
  for(let i=0;i<5;i++){
    const a=seed+tau*i/5
    k.lightCue=start+.032
    fork(p,a,size*(1.12+.12*Math.sin(seed+i)),0,start+.006*i)
  }
  k.lightCue=-1
  k.zone=zone
}
// Tiny turrets rest on the ends of the lower forks.
function turret(k:Kit,p:V,a:number,roof:number){
  k.local(p,[0,a,0],()=>{
    k.part('taper',wood,[0,-.28,0],[1.25,.6,1.25],[Math.PI,0,0])
    k.part('drum',brass,origin,[1.47,.15,1.47])
    k.part('drum',0xda7355,[0,1.02,0],[1.12,2,1.12])
    for(let j=0;j<6;j++)k.local(origin,[0,j*tau/6,0],()=>{
      k.part('box',wood,[0,1.09,1.09],[.84,1.36,.14])
      k.part('box',amber,[0,1.1,1.17],[.65,1.15,.06],origin,3)
      k.part('box',wood,[0,1.1,1.22],[.071,1.19,.07])
      k.part('box',wood,[0,1.24,1.22],[.71,.08,.07])
      k.part('box',brass,[0,.43,1.19],[.94,.1,.29])
    })
    k.part('drum',wood,[0,2,0],[1.53,.2,1.53])
    for(let i=0;i<3;i++){
      const r=1.72-i*.47
      k.part('pole',gold,[0,2.1+.45*i,0],[r,.086,r],origin,.25)
      k.part(i===2?'cone':'taper',roof,[0,2.42+.45*i+(i===2?.35:0),0],[r,i===2?1.37:.61,r])
    }
    k.dot(gold,[0,4.35,0],.2,2.2)
  })
}

function entrance(k:Kit){
  k.local([0,1.9,3.38],[0,-.13,0],()=>{
    const front:V=[Math.PI/2,0,0]
    k.part('drum',wood,[0,0,-.85],[1.86,2.1,1.86],front)
    k.part('drum',0x07837e,[0,0,.2],[1.56,.18,1.56],front)
    k.part(collar,brass,[0,0,.3],[1.65,1.65,1.65],origin,.19)
    for(let i=-3;i<=3;i++){
      const x=i*.41
      k.part('box',0x064655,[x,0,.29],[.032,2*Math.sqrt(2.3-x*x),.03])
    }
    k.part('drum',amber,[0,.45,.34],[.73,.08,.73],front,2.9)
    k.part(collar,gold,[0,.45,.4],[.75,.75,.75])
    for(const s of [-1,1])k.part('box',wood,[0,.45,.41],[.091,1.42,.1],[0,0,s*.78])
    k.dot(gold,[1,-.25,.44],.17,.42)
    for(let i=0;i<3;i++)k.part('soft',0xbc8279,[0,-1.46-i*.16,.66+i*.49],[2.43+i*.23,.22,.66])
    k.spill([0,2.16,.83],amber,4)
  })
}

export function fairyTree(k:Kit,map:Lightmap){
  const zone=k.zone,cue=k.lightCue
  k.zone=0
  k.lightCue=-1
  map.occlude(-27,5,8,.89)
  map.pool(-27,9,4,amber,106)
  k.local([-27,0,5],origin,()=>{
    const limbs:T.BufferGeometry[]=[],ridges:T.BufferGeometry[]=[]
    const spine=(y:number,r=0,a=0):V=>[
      r*Math.sin(a)+.89*Math.sin(y*.55)*Math.min(1,y/7),y,
      r*Math.cos(a)+.55*Math.sin(y*.7)]
    limbs.push(limb(Array.from({length:12},(_,i)=>spine(1.92*i-.8)),2.97,.21,47,34))
    entrance(k)

    for(let i=0;i<9;i++){
      const a=.68+i*(tau-1.36)/8,r=6.77+.8*Math.sin(i*2)
      ridges.push(limb([spine(5.5,1.47,a+.44),radial(a,2.24,2.24),radial(a,3.76,.85),
        radial(a+.19,5.41,.31),radial(a+.25,r,-.18)],.97,.19))
      for(let j=0;j<3;j++){
        const q=radial(a+.38,4.27+.69*j,.27)
        k.part(puff,j%2?0x119877:0x076654,q,[.6,.47,.94],[0,a,j*.26])
        q[1]+=.39
        k.zone=8
        k.part(blossom,j%2?0xf87ca6:cream,q,[.43,.43,.45],[-1,a+.38,j],.24,4+.009*i+.014*j)
        k.zone=0
      }
    }
    for(const [a,y,roof] of [[1.23,5.7,0x0b958f],[3.15,8.2,0xbe326c],[-1.12,7.1,0x6852c3]]){
      const p=radial(a,4.72,y)
      limbs.push(limb([spine(y-3.95),radial(a-.2,2.27,y-1.77),radial(a,4,y-1.21),p],1.14,.56))
      turret(k,p,a,roof)
    }

    // One lit vine follows the twisting trunk from the door to the crown.
    const vine=Array.from({length:54},(_,i)=>spine(3.71+i*.281,2.95-.037*i,i*.275-.86))
    ridges.push(limb(vine,.111,.051,92,6))
    k.zone=5
    vine.forEach((p,i)=>k.dot(i%3?amber:0x56ffda,p,.128,5,i/53))
    k.zone=0

    // Forked, tapering tips and gilded curls are visible long before
    // the flowers open. A bead of light traces each fork into its buds.
    function twig(p:V,a:number,size:number,when:number){
      const [x,y,z]=p
      for(const side of [-1,1]){
        const line:V[]=[p]
        for(let j=1;j<=7;j++){
          const t=j/7,turn=a+side*(.48+1.24*t*t)
          const v:V=[x+size*t*Math.sin(turn),y+size*(.87*t+.32*t*t),z+size*t*Math.cos(turn)]
          line.push(v)
          if(j===3||j===7){
            k.zone=5
            k.dot(side<0?0x74ffee:0xffb3d8,v,.082,4.6,when-.11+.015*j)
            k.zone=0
          }
        }
        ridges.push(limb(line,.17*size,.027,10,6))
        const q=line[4]
        ridges.push(limb([q,[q[0],q[1]+.32*size,q[2]],
          [q[0]+.29*size*Math.sin(a),q[1]+.64*size,q[2]+.29*size*Math.cos(a)]],.079,.016,4,5))
      }
    }
    const clasps:V[]=[]
    for(let i=0;i<8;i++){
      const a=(i+.53)*tau/8,r=6.77+.47*Math.sin(2*i),y=17.7+.43*Math.sin(i*2.32)
      const tip=radial(a,r,y),fork=radial(a-.23,4.52,y-3.45)
      limbs.push(limb([spine(y-8),radial(a-.5,2.87,y-5.54),fork,radial(a,6.17,y-2.3),tip],1.08,.23,18))
      flowers(k,tip,1.02,i%4,.43+i*.047)
      clasps.push(radial(a,6.17,y-2.3))
      const small=radial(a-.38,6.03,i%2?13.68:15.2)
      ridges.push(limb([radial(a-.5,2.87,y-5.54),radial(a-.54,5.02,small[1]-1.27),small],.49,.16))
      flowers(k,small,.76,(i+2)%4,.055+i*.049)
      twig(tip,a,1.09,.43+i*.047)
      twig(small,a-.38,.83,.055+i*.049)
    }
    for(let i=0;i<5;i++){
      const a=i*tau/5+.21,p=radial(a,3.45,19.1+.59*Math.sin(2*i))
      limbs.push(limb([spine(13.37),radial(a+.45,2.38,16.18),p],.79,.19))
      twig(p,a,1.32,.71+i*.032)
      flowers(k,p,1.12,(i+1)%4,.71+i*.032)
    }
    twig(spine(20.32),.96,1.44,.854)
    flowers(k,spine(20.36),1.06,0,.854)
    k.part(mergeGeometries(limbs),bark,origin,[1,1,1])
    k.part(mergeGeometries(ridges),0xa55756,origin,[1,1,1])

    // Sag each string between the actual forks. The drops alternate in
    // length so the lit gems stand clear of the flowering tips.
    const gems=[0x43ffe2,0xff478b,0xffc549,0xb87cff]
    k.zone=5
    clasps.forEach((p,i)=>{
      const q=clasps[(i+1)%clasps.length]
      function strand(t:number):V{
        return [p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t-10*t*(1-t),p[2]*(1-t)+q[2]*t]
      }
      for(let j=0;j<8;j++){
        const t=j/8,v=strand(t),phase=.46+.38*(i+t)/8
        k.bar(brass,v,strand(t+.125),.037,.22,phase)
        if(j)k.dot(cream,v,.085,4.3,phase)
        if(j!==2&&j!==4&&j!==6)continue
        const [x,y,z]=v,d=y-(j===4?2.42:1.14)-.49*Math.sin(i+j)
        const tint=gems[(i+j/2)%4]
        k.bar(gold,v,[x,d,z],.029,.26,phase)
        k.part(gem,tint,[x,d,z],[.24,.55,.24],[0,i,0],3.8,phase)
        k.dot(cream,[x,d-.7,z],.084,5,phase)
        k.part('pole',brass,[x,d+.39,z],[.134,.16,.134])
      }
    })
  })
  k.zone=zone
  k.lightCue=cue
}
