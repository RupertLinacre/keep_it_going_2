import * as T from 'three'
import {Kit,cream,gold,origin,jointCount,type V} from './kit.ts'
import {glintFragment} from './glints.ts'
import type {Passage} from './journey.ts'
import {leadOffset} from './train.ts'
import {railBase} from './midway-layout.ts'
import {tau} from './motion.ts'

// Snow and midway mechanisms never share a scene. Reuse the ride joints
// for three deer with independently articulated heads, knees and hooves.
const body=(i:number)=>26+i*10
const trace=(i:number,side:number)=>12+2*i+(side>0?1:0)
const dark=0x35192b,velvet=0x72352a,honey=0xffbd56
const sides=[-1,1]
const stride=.36

export function reindeer(k:Kit){
  k.zone=7
  for(let i=0;i<3;i++){
    const coat=[0xb65a2d,0xdd8742,0xb94f27][i],bib=[0x009d89,0xcc1940,0x08715b][i]
    const base=body(i)
    k.joint=base
    k.part('ball',coat,origin,[.77,.41,.384])
    k.part('bead',0xffd79c,[.05,-.14,0],[.59,.31,.34])
    k.part('bead',cream,[-.715,.21,0],[.238,.128,.132],[0,0,-.49])
    k.part('bead',coat,[.51,.28,0],[.328,.53,.328],[0,0,-.49])
    k.part('bead',cream,[.714,.19,0],[.176,.38,.252],[0,0,-.39])
    k.part('drum',bib,[.611,.444,0],[.36,.189,.358],[0,0,-.49])
    k.dot(gold,[.936,.254,0],.143,.49)
    k.dot(0xffda72,[.963,.21,.09],.068,3.4)
    k.spill([.84,.27,.47],0xffb45d,.76)
    k.part('drum',velvet,[-.04,0,0],[.426,.177,.397],[0,0,Math.PI/2])
    for(const s of sides){
      k.dot(gold,[-.04,.03,s*.402],.101,.37)
      k.dot(cream,[-.04,.03,s*.48],.048,3)
      for(let j=0;j<3;j++)k.dot(0xffdaab,[-.53+j*.144,.14+.09*(j%2),s*(.247+.023*j)],.058)
    }
    k.joint=base+1
    k.part('ball',coat,origin,[.459,.448,.441])
    k.part('bead',0xffdfb5,[.339,-.118,0],[.31,.244,.326])
    k.dot(i===2?0xff132b:dark,[.584,-.054,0],i===2?.191:.154,i===2?5:0)
    k.dot(cream,[.682,.011,.086],.043,2)
    for(const s of sides){
      k.dot(dark,[.196,.057,.38*s],.099)
      k.dot(cream,[.22,.098,.451*s],.034,1.3)
      k.part('bead',coat,[-.192,.22,.439*s],[.16,.133,.306],[s*-.55,-s*.42,0])
      k.part('bead',0xff9a83,[-.112,.234,.49*s],[.091,.092,.19],[s*-.55,-s*.42,0])
      // Broad forked antlers with rounded tips and tiny fairy lights.
      const root:V=[-.12,.29,s*.227],fork:V=[-.288,.618,s*.344]
      const elbow:V=[-.563,.782,s*.463]
      k.bar(velvet,root,fork,.088,.12)
      k.bar(velvet,fork,elbow,.078,.12)
      for(const [a,b] of [[fork,[-.212,.944,s*.4]],[elbow,[-.544,1.08,s*.51]],
        [elbow,[-.863,.948,s*.543]]] as [V,V][]){
        k.bar(0xd78940,a,b,.065,.23)
        k.dot(honey,b,.069,2.15)
      }
    }
    for(let leg=0;leg<4;leg++){
      k.joint=base+2+2*leg
      k.part('bead',coat,[0,-.14,0],[.147,.263,.135])
      k.joint++
      k.bar(velvet,origin,[0,-.32,0],.098,.075)
      k.part('pole',cream,[0,-.216,0],[.108,.122,.108])
      k.part('soft',dark,[.031,-.368,0],[.257,.186,.205])
    }
    for(const s of sides){
      k.joint=trace(i,s)
      k.bar(0xffb52c,origin,[1,0,0],.03,1.68)
      for(let j=1;j<9;j++)k.part('bead',cream,[j/9,0,0],[.017,.044,.044],origin,4)
    }
  }
}

const smooth=T.MathUtils.smoothstep
const xAxis=new T.Vector3(1,0,0)
const direction=new T.Vector3(),rotation=new T.Quaternion(),scale=new T.Vector3()
function tether(m:T.Matrix4,a:T.Vector3,b:T.Vector3,amount:number){
  if(amount<.001){m.makeTranslation(0,-100,0);return}
  direction.subVectors(b,a)
  scale.set(direction.length()*amount,1,1)
  rotation.setFromUnitVectors(xAxis,direction.normalize())
  m.compose(a,rotation,scale)
}

export function poseReindeer(k:Kit,p:Passage){
  const x=p.flightX
  if(x===null){
    for(let i=12;i<=55;i++)if(i<=17||i>=26)k.joints[i].makeTranslation(0,-100,0)
    return
  }
  const arrive=1-smooth(x,-56,-41)
  // Over the foreground curve the team needs to climb clear of
  // the station roof before accelerating away.
  const valley=p.piece.district==='landing'
  const depart=valley?smooth(x,27,46):smooth(x,35,55)
  const hitch=smooth(x,-42,-38)*(1-(valley?smooth(x,32,33.5):smooth(x,32,36)))
  const lead=p.frame(p.d+leadOffset)
  const sockets=sides.map(s=>lead.p.clone().addScaledVector(lead.t,.53)
    .addScaledVector(lead.up,.51).addScaledVector(lead.right,s*.28))
  for(let i=0;i<3;i++){
    const index=body(i),m=k.joints[index]
    const phase=p.metres*tau/7.35-i*1.49
    const offset=leadOffset+3.2+i*2.88
    // Once clear of the landing, break away on a new tangent, regardless
    // of which inversion or curve happens to follow the straight.
    const f=p.frame(p.d+offset)
    if(x>35&&!valley){
      f.t.set(1,0,0);f.up.set(0,1,0);f.right.set(0,0,1)
      f.p.set(x+offset-28-p.x,railBase,6)
    }
    const lift=(23-i*2)*arrive+(24+i*1.5)*depart
    const wobble=.126*Math.sin(phase)+.042*Math.sin(phase*2)
    f.p.addScaledVector(f.up,1.24+wobble+.119*i)
    f.p.x+=-17*arrive+14*(valley?depart**3:depart)
    f.p.y+=lift
    f.p.z+=-4*arrive+depart*(i-1)*3.2
    const pitch=.095*Math.cos(phase)-2.76*arrive*(1-arrive)+2.9*depart*(1-depart)
    m.makeBasis(f.t,f.up,f.right).setPosition(f.p)
    m.multiply(new T.Matrix4().makeRotationZ(pitch))
    harness(k,i,phase,sockets,i===0?hitch:1)
  }
}

// Pose the head, legs and reins once the body has been placed.
function harness(k:Kit,i:number,phase:number,sockets:T.Vector3[],amount:number){
  const index=body(i),m=k.joints[index]
  k.joints[index+1].makeRotationZ(.095*Math.sin(phase-.51)+.08)
    .setPosition(.725,.806,0).premultiply(m)
  for(let leg=0;leg<4;leg++){
    const front=leg>=2?1:-1,s=leg%2?1:-1
    const beat=phase+.56*s+(front<0?Math.PI+.46:0)
    const thigh=k.joints[index+2+leg*2]
    thigh.makeRotationZ(front*.23+.72*Math.sin(beat))
      .setPosition(front*.418,-.18,s*.208).premultiply(m)
    k.joints[index+3+leg*2].makeRotationZ(-front*(.49+.47*Math.cos(beat)))
      .setPosition(0,-stride,0).premultiply(thigh)
  }
  sides.forEach((s,j)=>{
    const buckle=new T.Vector3(-.04,.03,s*.415).applyMatrix4(m)
    tether(k.joints[trace(i,s)],sockets[j],buckle,amount)
    sockets[j]=buckle
  })
}

// Assemble the same team in a gallop along Santa's circular path.
export function modelTeam(k:Kit,radius:number){
  reindeer(k)
  const sockets=sides.map(s=>new T.Vector3(.64,.66,s*.27))
  // The lowest hoof in each stride lands level with the sleigh runners.
  const heights=[.159,.207,.21]
  for(let i=0;i<3;i++){
    const a=(1.78+i*1.43)/radius
    k.joints[body(i)].makeRotationY(a).scale(new T.Vector3().setScalar(.545))
      .setPosition(radius*Math.sin(a),heights[i],radius*(Math.cos(a)-1))
    harness(k,i,1.34-i*1.63,sockets,1)
  }
}

// A short spray of stars marks the two changes of the harness. Finer
// flecks drift off the hooves throughout the flight. Both use the current
// joint palette, remaining continuous across the streaming boundary.
export function flightSparkles(uniforms:Record<string,T.IUniform>){
  const geo=new T.BufferGeometry()
  const seeds:number[]=[]
  let seed=31
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<230;i++)seeds.push(random(),random(),random())
  geo.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      uniform mat4 joints[${jointCount}];
      uniform vec2 size;
      uniform float flightX,travel;
      varying vec4 glint;
      varying vec3 tint;
      void main(){
        float angle=6.2831853*position.x;
        float pulse=pow(.5+.5*cos(5.*travel+angle),5.);
        vec3 p;
        float age,radius;
        if(gl_VertexID<80){
          age=(flightX<0.?flightX+39.4:flightX-32.)*.24-position.y*.25;
          if(age<=0.||age>=1.){
            gl_Position=vec4(2.,2.,2.,1.);
            return;
          }
          p=(joints[5]*vec4(1.12,1.08,0.,1.)).xyz;
          p+=vec3(1.55*age,.46*age-age*age,0.)+
            vec3(cos(angle),sin(angle),position.y-.5)*age*(.75+position.z*1.45);
          radius=.56+.55*pulse;
        }else{
          int i=(gl_VertexID-80)/50;
          age=fract(travel/6.2831853+position.y);
          p=(joints[${body(0)}+i*10]*vec4(-.3-age*1.49,-.86-.42*age,.43*cos(angle),1.)).xyz;
          p.y+=sin(angle)*(.16+.26*age);
          radius=.13+.28*pulse;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=max(2.,radius*size.y*projectionMatrix[1][1]/(2.*gl_Position.w));
        glint=vec4(.42+2.4*pulse,76.,cos(angle),sin(angle));
        vec3 hue=position.z>.76?vec3(.28,.96,1.):vec3(1.,.61,.09);
        tint=hue*(.67+2.24*pulse)*smoothstep(0.,.14,age)*(1.-age);
      }
    `,fragmentShader:glintFragment
  })
  const stars=new T.Points(geo,material)
  stars.frustumCulled=false
  return stars
}
