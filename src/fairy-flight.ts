import * as T from 'three'
import {jointCount,type Kit} from './kit.ts'
import {guides,guideJoint} from './fairy-train.ts'
import type {Passage} from './journey.ts'
import {tau} from './motion.ts'
import {leadOffset} from './train.ts'

const {smoothstep,lerp}=T.MathUtils
const angles=new T.Euler(0,0,0,'YXZ'),scale=new T.Vector3()
const pose=new T.Matrix4()
const target=new T.Vector3()
const lead=[6,-6,12],side=[4.6,2.8,-3.7]
export const samples=21

// This flight is a function of distance, including the winged guides'
// excursions away from the train. Old wand positions can be evaluated
// directly when the browser skips a frame or the ride restarts.
export function guidePose(p:Passage,d:number,i:number,out:T.Matrix4){
  const c=p.piece.magic!
  const a=d*.147+tau*i/3
  const q=p.piece.point(d+lead[i]+2.4*Math.sin(a*.64))
  const lift=4.69+1.43*Math.sin(a*.86+i)
  q.x+=2.7*Math.cos(a)
  q.y+=lift
  q.z+=side[i]+1.6*Math.sin(a)
  let facing=.81*Math.cos(.078*d+i*3)
  function visit(x:number,y:number,z:number,turn:number,mix:number){
    q.lerp(target.set(x,y,z),mix)
    facing=lerp(facing,turn,mix)
  }
  if(i===2)q.y+=4*(1-smoothstep(d,11,24))
  const b=(d+leadOffset-c.blossom)/(c.hollow-c.blossom)
  if(b>-.21&&b<1.23){
    // Two fairies carry the blossom around the tree in opposite
    // directions. The third weaves just ahead of the ascending train.
    const w=smoothstep(b,-.21,.08)*(1-smoothstep(b,1,1.23))
    const h=smoothstep(b,0,1)
    const turn=i===0?1.5*tau*b+.63:i===1?tau*b+.38:-tau*b-1.24
    const r=i===0?12.65:12.16+.21*Math.sin(a)
    visit(-27+r*Math.sin(turn),i===0?4.6+10*h+.8*Math.sin(a):8.4+11*h+1.13*Math.cos(a+i),
      5+r*Math.cos(turn),.85*Math.cos(turn)*(i===2?-1:1),w)
    if(i>0&&b<.08)q.y+=4*Math.sin(Math.PI*w)
    if(i>0)q.y+=3.7*(1-smoothstep(Math.abs(b-.27),.07,.19))
    if(i>0&&b>1)q.y+=6.6*Math.sin(Math.PI*w)
  }
  const loop=(d+leadOffset-c.moon)/(c.ridge-c.moon)
  if(loop>-.46&&loop<1.48){
    const w=smoothstep(loop,-.46,.04)*(1-smoothstep(loop,.96,1.48))
    const turn=tau*(loop+i/3)+.63
    visit(-6+10.8*Math.sin(turn),10.9-7.82*Math.cos(turn),-32.6+1.43*Math.sin(2*turn),.71*Math.cos(turn),w)
    if(i===2&&loop<.04)q.z+=5*Math.sin(Math.PI*w)
    if(i===1&&loop>.96)q.z+=6*Math.sin(Math.PI*w)
    if(i===2&&loop>.96)q.z+=4.5*Math.sin(Math.PI*w)
  }
  // One guide hovers over each crystal as it ignites. Then all three
  // emerge from the pool with the water lily.
  if(i===0)q.y+=5*(1-smoothstep(Math.abs(d-c.crystals+19),7,18))
  if(d>c.crystals-25&&d<c.crystals+37){
    const t=d-c.crystals
    if(i===2)q.y+=5*smoothstep(t,-25,-16)*(1-smoothstep(t,-10,0))
    visit(15-6*i+Math.cos(a),8.8+1.14*Math.sin(a),-17+Math.sin(a),
      -.8,smoothstep(t,-25,0)*(1-smoothstep(t,14,37)))
  }
  if(d>c.lotus+9&&d<c.finale+11){
    const t=d-c.lotus,turn=.086*t+i*tau/3
    visit(16+7.9*Math.sin(turn),6.2+1.95*Math.cos(2*turn),2+6.2*Math.cos(turn),
      .8*Math.cos(turn),smoothstep(t,9,40)*(1-smoothstep(d,c.finale-13,c.finale+11)))
  }
  if(i===1)q.y-=3.3*(1-smoothstep(Math.abs(d-c.finale+2),4,14))
  // Lift clear of the cypress on the far bank and the last arches.
  if(i===2)q.y+=4*(1-smoothstep(Math.abs(d-c.roll+6),3,13))
  if(i===1)q.y+=3*smoothstep(d,p.piece.length-43,p.piece.length-28)
  q.x-=p.x
  q.z-=p.z
  const s=(i===0?1.72:1.44)*(.01+.99*smoothstep(Math.min(d,p.piece.length-d),1,9))
  angles.set(.22*Math.sin(a*1.22),-Math.PI/2+facing,-.21+.13*Math.cos(a))
  return out.makeRotationFromEuler(angles).scale(scale.setScalar(s)).setPosition(q)
}

export function wandPaths(p:Passage,trail:T.Vector3[],kit?:Kit){
  for(const [i,style] of guides.entries()){
    for(let n=0;n<samples;n++){
      guidePose(p,p.d-.45*n,i,pose)
      if(n===0&&kit)kit.joints[guideJoint+i].copy(pose)
      trail[i*samples+n].set(.447,1.274,style%2?.655:-.655).applyMatrix4(pose)
    }
  }
}

// Four curved membranes per fairy. Each pair bends around a shared hinge.
// The pane edges, veins and tiny gold eyes follow the surface coordinates
// while the interference colours shift with viewing angle and wing flex.
export function fairyWings(uniforms:Record<string,T.IUniform>){
  const grid=new T.PlaneGeometry(2,1,10,18)
  const geo=new T.InstancedBufferGeometry()
  geo.index=grid.index
  geo.setAttribute('position',grid.attributes.position)
  geo.instanceCount=guides.length*4
  const mat=new T.ShaderMaterial({
    transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,uniforms,
    vertexShader:/* glsl */`
    uniform mat4 joints[${jointCount}];
    uniform float villageDistance;
    varying vec3 wing,eye;
    void main(){
      int id=gl_InstanceID/4;
      float side=gl_InstanceID%2==0?1.:-1.;
      bool top=gl_InstanceID%4<2;
      float u=position.x,v=position.y+.5;
      float phase=villageDistance*.88+float(id)*2.3;
      float flap=.25+.57*sin(phase-v*1.18+(top?0.:.4));
      float width=sqrt(max(0.,v*(1.-v)))*(.36+v*.74);
      float span=v*(top?1.55:1.24);
      vec2 axis=top?vec2(.69,.83):vec2(-.32,1.);
      vec2 fin=axis*span+vec2(axis.y,-axis.x)*width*u;
      float bend=.134*u*u+.093*sin(phase-2.*v);
      vec3 at=vec3(-.155-fin.y*sin(flap)-bend*v,.72+fin.x,side*fin.y*cos(flap));
      vec4 p=joints[${guideJoint}+id]*vec4(at,1.);
      eye=(viewMatrix*p).xyz;
      wing=vec3(u,v,float(id)*1.89+side*.38);
      gl_Position=projectionMatrix*vec4(eye,1.);
    }`,
    fragmentShader:/* glsl */`
    varying vec3 wing,eye;
    uniform float villageDistance,answerBoost;
    void main(){
      float u=wing.x,v=wing.y;
      vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
      float incidence=abs(dot(n,normalize(eye)));
      float film=5.1*incidence+3.65*v+1.52*u+wing.z+.61*sin(villageDistance*.54);
      vec3 pearl=.5+.5*cos(film+vec3(0.,2.094,4.189));
      float line=abs(u+.31*sin(v*4.));
      float branches=abs(sin(12.*v-3.*line));
      float edge=smoothstep(.72,.96,abs(u))+smoothstep(.89,.98,v);
      float veins=1.-smoothstep(.018,.1,line);
      veins+=.68*(1.-smoothstep(.06,.19,branches));
      float eyelet=length(vec2(u*.56,(v-.73)*2.4));
      float gold=1.-smoothstep(.02,.082,abs(eyelet-.23));
      vec3 light=vec3(.048,.085,.21)+pearl*pearl*1.55;
      light+=vec3(.83,1.,1.16)*(.35*veins+edge*.92)+vec3(1.8,.97,.25)*gold;
      gl_FragColor=vec4(light*(1.+answerBoost*.44),min(.98,.53+.25*edge+.24*veins+.31*gold));
    }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  return mesh
}

// Join successive wand samples in view space. The same positions drive
// the fine glitter, wide halo, white thread and coloured pool of light.
export function wandRibbons(uniforms:Record<string,T.IUniform>){
  const strip=new T.PlaneGeometry(2,1,1,samples-1)
  const geo=new T.InstancedBufferGeometry()
  geo.index=strip.index
  geo.setAttribute('position',strip.attributes.position)
  geo.instanceCount=guides.length
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true,uniforms,
    vertexShader:/* glsl */`
    uniform vec3 wand[${samples*guides.length}];
    uniform vec3 flashFlux[6];
    varying vec3 tint;
    varying vec2 coord;
    void main(){
      const int last=${samples-1};
      int offset=gl_InstanceID*${samples};
      float age=position.y+.5;
      int i=int(age*float(last)+.5);
      vec3 tangent=wand[offset+min(last,i+1)]-wand[offset+max(0,i-1)];
      vec2 dir=(mat3(viewMatrix)*tangent).xy;
      vec4 eye=viewMatrix*vec4(wand[offset+i],1.);
      eye.xy+=position.x*.42*vec2(-dir.y,dir.x)*inversesqrt(.0001+dot(dir,dir));
      gl_Position=projectionMatrix*eye;
      tint=flashFlux[gl_InstanceID];
      coord=vec2(position.x,age);
    }`,
    fragmentShader:/* glsl */`
    varying vec3 tint;
    varying vec2 coord;
    void main(){
      float x=coord.x,age=coord.y;
      float thread=exp(-83.*x*x),halo=exp(-4.8*x*x);
      vec3 color=(thread*.96+halo*.29)*tint+thread*.41;
      gl_FragColor=vec4(color*(1.-age)*(1.-age),1.);
    }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  return mesh
}
