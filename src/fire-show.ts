import * as T from 'three'
import {fireScore,fires,portals} from './fire-score.ts'
import {glintFragment} from './glints.ts'
import type {Section,Passage} from './journey.ts'
import {turbulence} from './ride-smoke.ts'

// All trajectories are evaluated analytically on the ride clock. One
// instance per active firework, including the whole history of its stars.
const common=/* glsl */`
attribute vec4 source,axis,dye;
uniform vec2 surfaceOrigin,size;

float pixels(vec3 p){
  gl_Position=projectionMatrix*viewMatrix*vec4(p-vec3(surfaceOrigin.x,0.,surfaceOrigin.y),1.);
  return size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
}
const float tau=6.2831853;
const vec3 gold=vec3(1.,.385,.037);
`

const stars=common+/* glsl */`
varying vec3 tint;
varying vec4 glint;
void main(){
  vec3 p=source.xyz,colour=dye.rgb;
  float a=position.x,b=position.y,lag=position.z,t=source.w;
  float az=tau*a,r=fract(b*61.7+a*41.);
  float fade=1.,diam=.31,ray=.05;
  gl_Position=vec4(2.,2.,2.,1.);
  gl_PointSize=1.;
  #ifdef SHELL
  float age=t-.85;
  if(age<0.){
    // Sparkling comet on the way up.
    if(lag>0.)return;
    float u=max(0.,(t-b*.55)/.85);
    p+=axis.xyz*u*(1.42-.42*u);
    p.xz+=vec2(sin(az),cos(az))*.25*b;
    p.y-=b*b;
    colour=mix(vec3(1.,.86,.47),gold,b);
    fade=1.-b;
    diam=.22+.4*fade*fade;
    ray=step(b,.03);
  }else{
    bool willow=dye.w==2.;
    float life=(willow?2.3:1.42)+.65*r;
    float dt=age-lag*min(age,.44+(willow?.67:0.));
    if(age>=life)return;
    float h=2.*b-1.,w=sqrt(max(0.,1.-h*h));
    vec3 dir=vec3(cos(az)*w,h,sin(az)*w);
    float speed=.76+.39*r;
    if(dye.w==1.){
      // Two counter-tilted hoops.
      dir=vec3(cos(az),.87*sin(az),(b<.5?-.52:.52)*sin(az));
      speed=b<.5?1.:.68;
      if(b>=.5)colour=vec3(1.,.59,.075);
    }else if(willow){
      dir.y=.32+.77*h;
      colour=mix(gold,vec3(1.,.83,.34),r);
    }else if(r<.22){
      speed*=.47;
      colour=dye.w==3.?vec3(1.,.096,.33):vec3(.73,.96,1.);
    }
    p+=axis.xyz+dir*(speed*(1.-exp(-1.64*dt))*8.9);
    p.y+=1.67*dt-(willow?3.45:2.77)*dt*dt;
    float pulse=pow(.5+.5*cos(31.*dt+79.*r),5.);
    float ember=smoothstep(.53,1.,age/life);
    colour=mix(colour,vec3(1.,.49,.07),.75*ember);
    fade=(1.-lag)*(.25+.75*smoothstep(0.,.25,dt))*(1.-ember);
    fade*=.39+.61*smoothstep(.025,.33,age);
    ray=lag==0.?.16+pulse:0.;
    diam=.38+.38*ray-.17*lag;
    if(lag==0.)fade*=2.+pulse*2.;
    if(t<.98)colour+=.3*(1.-smoothstep(.85,.98,t));
    fade*=.11+.89*smoothstep(.0,.14,age);
  }
  #else
  float age=t-.51*r-.17*lag;
  float life=.6+.46*b;
  vec3 spread=vec3(cos(az),r-.52,sin(az));
  if(axis.w==4.){
    // Floating cinders inside the column of hot air.
    if(lag>0.)return;
    age=fract(t*.39+a);
    p+=axis.x*vec3(1.9*cos(b*tau+age*3.)+age*age*1.6,1.2+age*12.,sin(b*tau+age*4.)*1.7);
    life=1.;
    diam=.18+.24*b;
  }else if(axis.w==3.){
    // Sample the angular position at ejection, even along the tail.
    age=fract(t*1.54+r)*.65+.14*lag;
    if(age>t||t-age>12.)return;
    float start=t-age;
    float theta=dye.w+2.7*start*start/(start+1.);
    vec2 dir=vec2(cos(theta),sin(theta));
    p.xy+=dir*(4.6+age*3.)+vec2(dir.y,-dir.x)*(6.+6.*b)*age;
    p+=age*spread*2.;
    p.y-=age*age*4.;
    life=.73;
  }else{
    if(axis.w==2.)life+=.65;
    if(age<0.||age>=life)return;
    p+=(axis.xyz*(.62+.62*b)+spread*2.1)*((1.-exp(-1.21*age))*.825);
    p.y-=4.9*age*age;
  }
  if(p.y<=.05)return;
  float pulse=pow(.5+.5*sin(29.*age+119.*b),6.);
  ray=lag==0.?.08+.64*pulse:0.;
  fade=(1.-smoothstep(.36,1.,age/life))*(1.-lag)*(lag==0.?1.46:.55);
  colour+=.24*(1.-smoothstep(.01,.25,age));
  diam+=ray*.44-.16*lag;
  #endif
  gl_PointSize=max(2.,pixels(p)*diam);
  tint=colour*(2.2*fade);
  glint=vec4(ray,lag==0.?24.:10.,cos(az),sin(az));
}`

const drift=common+/* glsl */`
varying vec4 shade;
varying vec2 flow;
void main(){
  vec3 p=source.xyz;
  float t=source.w,a=position.x,b=position.y;
  float phi=tau*a;
  vec3 radial=vec3(cos(phi),0.,sin(phi));
  float rise=fract(t*.35+b);
  float s=axis.x;
  #ifdef FLAME
    float u=fract(t*.72+b);
    p+=s*(radial*(1.-u)*2.24+vec3(.56*sin(phi+t*3.),1.12+u*(8.7+3.4*a),0.));
    float width=(5.3+1.8*a)*s*(1.-u*.47);
    shade=vec4(1.,.4,.057,1.-smoothstep(.61,1.,u));
  #else
    vec3 colour=dye.rgb;
    float width=1.,alpha=.22;
    if(axis.w==4.){
      p+=s*(radial*(1.+rise*1.2)+vec3(5.*rise*rise,6.+15.*rise,0.));
      width=(5.+8.*rise)*s;
      colour=mix(vec3(1.6,.26,.018),vec3(.17,.125,.21),smoothstep(.0,.48,rise));
      alpha=.81*(1.-rise)*smoothstep(0.,.23,rise);
    }else if(axis.w==5.){
      rise=clamp((t-.85)*.32,0.,1.);
      p+=axis.xyz+radial*rise*7.+vec3(rise*4.,rise*(b*15.-5.),0.);
      width=3.+10.*rise;
      alpha=.27*(1.-rise)*smoothstep(.85,1.2,t);
      colour=colour*(.09+1.75*exp(-5.*rise))+.056;
    }else{
      rise=clamp((t-b*.5)*.52,0.,1.);
      p+=axis.xyz*rise*.65+radial*rise+vec3(0.,rise*3.,0.);
      width=1.2+rise*5.;
      alpha=.4*(1.-rise)*smoothstep(.0,.21,rise);
      colour=mix(colour*1.45,vec3(.16,.1,.18),smoothstep(.08,.56,rise));
    }
    shade=vec4(colour,alpha);
  #endif
  flow=vec2(a,b+t*.28);
  gl_PointSize=max(1.,pixels(p)*width);
}`
const haze=/* glsl */`
uniform sampler2D clouds;
varying vec4 shade;
varying vec2 flow;
void main(){
  vec2 q=2.*gl_PointCoord-1.;
  if(dot(q,q)>1.)discard;
  float n=texture2D(clouds,q*.31+flow).r;
  #ifdef FLAME
    q.x+=(n-.5)*.56;
    q.x*=1.44-.64*q.y;
    float heat=clamp(.93-dot(q,q)+1.25*(n-.54),0.,1.)*shade.a;
    vec3 fire=mix(vec3(1.65,.055,.002),vec3(2.,.83,.048),heat*heat);
    gl_FragColor=vec4(fire,heat*heat*.86);
  #else
    gl_FragColor=vec4(shade.rgb,shade.a*smoothstep(.13,.83,n)*(1.-dot(q,q)));
  #endif
}`

export function flashUniforms(){
  return {
    flashPos:{value:Array.from({length:6},()=>new T.Vector4())},
    flashFlux:{value:Array.from({length:6},()=>new T.Vector3())}
  }
}
export function fireShow(u:ReturnType<typeof flashUniforms>&Record<string,T.IUniform>,part:Section){
  const kinds={shower:0,flare:1,cascade:2,wheel:3,shell:5}
  const events=fireScore(part),arches=portals(part)
  const uniforms={...u,clouds:{value:turbulence()}}
  const rgb=new T.Color()
  function batch(count:number,tails:number,limit:number,kind:'jets'|'shells'|'flame'|'smoke'){
    const g=new T.InstancedBufferGeometry()
    const seeds:number[]=[]
    let seed=27
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    for(let i=0;i<count;i++){
      const a=rand(),b=rand()
      for(let j=0;j<=tails;j++)seeds.push(a,b,j/(1+tails))
    }
    g.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
    const channels=['source','axis','dye'].map(name=>{
      const a=new T.InstancedBufferAttribute(new Float32Array(4*limit),4)
      g.setAttribute(name,a.setUsage(T.DynamicDrawUsage))
      return a
    })
    const smoke=kind==='smoke',flame=kind==='flame'
    const mat=new T.ShaderMaterial({uniforms,
      defines:flame?{FLAME:1}:kind==='shells'?{SHELL:1}:{},
      vertexShader:smoke||flame?drift:stars,fragmentShader:smoke||flame?haze:glintFragment,
      transparent:true,depthWrite:false,blending:smoke?T.NormalBlending:T.AdditiveBlending})
    const mesh=new T.Points(g,mat)
    mesh.frustumCulled=false
    function add(x:number,y:number,z:number,t:number,dx:number,dy:number,dz:number,type:number,colour:number,style=0){
      if(g.instanceCount>=limit)return
      const i=g.instanceCount++
      channels[0].setXYZW(i,x,y,z,t)
      channels[1].setXYZW(i,dx,dy,dz,type)
      rgb.setHex(colour)
      channels[2].setXYZW(i,rgb.r,rgb.g,rgb.b,style)
    }
    function begin(quality:number){
      g.instanceCount=0
      g.setDrawRange(0,Math.ceil(count*(quality===0?.56:quality===1?.8:1))*(1+tails))
      for(const a of channels)a.needsUpdate=true
    }
    return {mesh,add,begin}
  }
  const shells=batch(128,24,16,'shells'),jets=batch(96,5,52,'jets')
  const flames=batch(31,0,fires.length+7*16,'flame'),smoke=batch(10,0,56,'smoke')
  const batches=[shells,jets,flames,smoke]
  const {smoothstep}=T.MathUtils
  function update(pass:Passage,quality:number){
    const t=pass.seconds
    for(const b of batches)b.begin(quality)
    for(const v of u.flashFlux.value)v.setScalar(0)
    function light(id:number,x:number,y:number,z:number,r:number,colour:number,power:number){
      u.flashPos.value[id].set(x-pass.x,y,z-pass.z,1/(r*r))
      rgb.setHex(colour)
      u.flashFlux.value[id].set(rgb.r,rgb.g,rgb.b).multiplyScalar(power)
    }
    let closest=Infinity
    for(const [x,z,s] of fires){
      const d=Math.hypot(pass.x-x,pass.z-z)
      const pulse=1+.13*Math.sin(13*t+x)+.09*Math.sin(23*t-z)+.46*(1-smoothstep(d,9,15))
      // Let the carriages peek over the fire on the far turn.
      const behind=(1-smoothstep(Math.abs(pass.x-x),2,8))*smoothstep(z-pass.z,4,9)
      const size=s*(.71+.28*pulse)*(1-.41*behind)
      flames.add(x,0,z,t,size,0,0,4,0xff8125)
      smoke.add(x,0,z,t,size,0,0,4,0xff8125)
      jets.add(x,0,z,t,size,0,0,4,0xff9121)
      if(s===1||d<closest){
        light(s===1?0:1,x,4*s,z,18*s,0xff6518,pulse*6.4)
        if(s!==1)closest=d
      }
    }
    // Ignite the hoops from the bottom up. Each tongue starts on
    // the actual banked rim and rises vertically in world space.
    for(const {time,rim} of arches){
      const dt=t-time
      if(dt<0||dt>2.1)continue
      for(let i=0;i<rim.length;i+=2){
        const p=rim[i],age=dt-.08*(p.y-1)
        const size=.182*smoothstep(age,0,.15)*(1-smoothstep(age,.53,1.33))
        if(size>.01)flames.add(p.x,p.y,p.z,t+i*.63,size,0,0,4,0xff9234)
      }
    }
    let shell=3
    for(const e of events){
      const age=t-e.time
      if(age<0)break
      if(age>14)continue
      const {p,axis:a,colour,type,style}=e
      const kind=kinds[type]
      if(age>(kind===5?4:kind===3?13:kind===0?1.65:2.45))continue
      const group=kind===5?shells:jets
      group.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour,style)
      if(kind===5||kind===1||kind===0&&age<1.56)
        smoke.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour)
      if(kind===5){
        const dt=age-.85
        if(dt>=0&&dt<1.6){
          light(shell,p.x+a.x,p.y+a.y,p.z+a.z,34,colour,3.8*Math.exp(-dt*3.6)+.57*(1-dt/1.6))
          shell=3+(shell-2)%3
        }
      }else if(kind===3){
        light(1,p.x,p.y,p.z+1,13,0xff8832,3.6*smoothstep(age,0,.46))
      }else if(age<.67){
        light(2,p.x,p.y+.5,p.z,8,colour,2.8*(1-smoothstep(age,.26,.67)))
      }
    }
  }
  return {update,smoke:smoke.mesh,flames:flames.mesh,shells:shells.mesh,jets:jets.mesh}
}
