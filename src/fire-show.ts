import * as T from 'three'
import {fireScore,fires,portals,shellType} from './fire-score.ts'
import {glintFragment} from './glints.ts'
import type {Section,Passage} from './journey.ts'
import {turbulence} from './ride-smoke.ts'

// All trajectories are evaluated analytically on the ride clock. One
// instance per active firework, including the whole history of its stars.
const burstTails=24
const ascent=.85
// Solve for the velocity needed to reach the authored break position.
// Use the same path for the GPU trail and the travelling point light.
const drag=1.8,fall=9.81/drag
const range=1-Math.exp(-drag*ascent)
const terminalGain=drag*(1-range)/range
const terminalDrop=fall*(1-ascent*terminalGain)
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

// The rising comet and its wake live past ignition, so the connection
// back to the launch tube survives the first bright frame of the burst.
const rocket=common+/* glsl */`
varying vec3 tint;
varying vec4 glint;
void main(){
  float t=source.w,az=tau*position.x,b=position.y;
  bool head=gl_VertexID==0,flash=gl_VertexID==1;
  // The first 128 vertices form a continuous bright spine on every tier.
  bool core=gl_VertexID<128;
  float lag=head?0.:core?(float(gl_VertexID)-1.)/127.:b;
  float birth=t-lag*1.17;
  gl_Position=vec4(2.,2.,2.,1.);
  gl_PointSize=1.;
  if(!flash&&(birth<0.||birth>${ascent}))return;
  float flight=flash?0.:birth;
  float f=(1.-exp(-${drag}*flight))/${range};
  vec3 p=source.xyz+axis.xyz*f;
  p.y+=${fall}*(${ascent}*f-flight);
  float fade=1.-smoothstep(.02,1.,lag);
  float sparkle=pow(.5+.5*cos(az+37.*t),4.);
  float ray=0.,diam=.34;
  tint=mix(dye.rgb,vec3(1.,.50,.105),lag)*fade*2.3;
  if(flash){
    if(t>.32)return;
    ray=1.45;diam=1.26;
    tint=(dye.rgb+.32)*3.4*(1.-smoothstep(.04,.32,t));
  }else if(head){
    ray=2.5;diam=1.19;
    tint=(dye.rgb+.76)*6.;
  }else if(!core){
    p+=vec3(cos(az),sin(az)-1.24,cos(az*3.))*lag*(.32+.94*fract(b*47.));
    diam=.21+.23*sparkle;
    ray=sparkle;
    tint=mix(gold,dye.rgb,b)*fade*(1.+4.*sparkle);
  }
  gl_PointSize=max(2.,pixels(p)*diam);
  glint=vec4(ray,core?9.:20.,.966,.259);
}`

const stars=common+/* glsl */`
varying vec3 tint;
varying vec4 glint;
void main(){
  vec3 p=source.xyz,colour=dye.rgb;
  float a=position.x,b=position.y,lag=position.z,t=source.w;
  float az=tau*fract(a+.17*source.x+.11*source.z),r=fract(b*61.7+a*41.);
  float fade=1.,diam=.31,ray=.05;
  gl_Position=vec4(2.,2.,2.,1.);
  gl_PointSize=1.;
  #ifdef SHELL
  float age=t-${ascent};
  if(age<0.)return;
  int kind=int(dye.w);
  bool bare=kind==${shellType.peony}||kind==${shellType.dahlia}||kind==${shellType.strobe};
  bool willow=kind==${shellType.willow},crown=kind==${shellType.brocade};
  bool palm=kind==${shellType.palm},split=kind==${shellType.crossette};
  bool rain=kind==${shellType.cracklingRain},tail=kind==${shellType.horsetail};
  bool inner=kind==${shellType.pistil}&&r<.27;
  int star=gl_VertexID/${burstTails+1};
  if((bare&&lag>0.)||(kind==${shellType.dahlia}&&star%3!=0)||(split&&star>=32))return;
  float life=(willow?2.42:crown?1.94:split?1.05:bare?1.22:1.53)+.54*r;
  float trail=willow?1.18:crown?.83:split?.24:palm?.97:inner?.09:.37;
  float dt=age-lag*trail;
  if(dt<0.||age>life+trail||dt>=life)return;
  float shellSeed=fract(dot(source.xz,vec2(.731,.287)));
  float h=2.*b-1.,w=sqrt(max(0.,1.-h*h));
  vec3 dir=vec3(cos(az)*w,h,sin(az)*w);
  float speed=13.8+3.1*r;
  float drag=1.62;
  float size=bare?1.19:1.;
  vec3 scatter=vec3(0.);
  if(inner){
    // A smaller, separately coloured sphere inside the outer break.
    speed*=.43;
    colour=vec3(.85,.95,1.);
  }else if(kind==${shellType.dahlia}){
    speed*=1.19;
    size=1.73;
  }else if(palm||split){
    // Group stars around a handful of 3D directions. Each parent of a
    // crossette stays a single point until its four daughters separate.
    int group=split?star/4:star%9;
    float seed=fract(float(group)*.618034+shellSeed);
    float theta=tau*seed;
    float y=split?-.82+1.64*float(group)/7.:.26+.6*fract(seed*7.67);
    float width=sqrt(1.-y*y);
    dir=vec3(width*cos(theta),y,width*sin(theta));
    speed=13.+2.7*fract(seed*13.);
    if(split){
      float delay=.36+.16*fract(seed*5.7);
      float sub=dt-delay;
      if(sub<0.&&star%4!=0)return;
      vec3 across=vec3(-sin(theta),0.,cos(theta));
      vec3 normal=cross(dir,across);
      float turn=float(star%4)*tau*.25+theta;
      scatter=(across*cos(turn)+normal*sin(turn))*5.3*(1.-exp(-2.4*max(0.,sub)));
      colour=mix(colour,vec3(1.,.85,.62),smoothstep(-.025,.065,sub));
      size=sub<0.?1.7:1.16;
    }else{
      dir+=.058*vec3(h,r-.5,sin(az));
      speed+=2.2*(r-.5);
    }
  }else if(willow||crown){
    dir.y=willow?.47+.55*h:.25+.8*h;
    speed*=.87+.27*b;
    drag=willow?1.85:1.67;
  }else if(tail){
    // A tight bundle keeps the shell's horizontal motion and falls away.
    dir*=vec3(.35,.47,.39);
    dir.y-=.19;
    drag=1.25;
  }
  // Closed-form linear drag. Stars inherit the shell's velocity at
  // break. The lagged samples follow the same paths as their heads.
  float flight=(1.-exp(-drag*dt))/drag;
  vec3 vel=axis.xyz*${terminalGain};
  vel.y-=${terminalDrop};
  p+=axis.xyz+vel*flight+(dir*(speed*flight)+scatter)*axis.w;
  p.y-=9.81*(dt-flight)/drag;
  float grain=fract(57.*a+13.23*lag+33.*b);
  if(lag>0.){
    p.y-=2.1*lag*lag*trail*trail;
    p.xz+=lag*vec2(grain-.5,fract(19.*grain)-.5)*.31;
  }
  if(p.y<.06)return;
  float pulse=pow(.5+.5*cos(29.*dt+79.*r),6.);
  float ember=smoothstep(.57,1.,dt/life);
  fade=(1.-ember)*(1.-lag)*smoothstep(0.,.17,age);
  if(!bare&&!inner)colour=mix(colour,vec3(1.,.39,.038),.62*ember);
  if(kind==${shellType.strobe})fade*=.055+2.7*pulse;
  if(rain){
    float crack=smoothstep(.54,1.06,dt);
    colour=mix(colour,vec3(1.,.85,.55),crack);
    fade*=mix(1.,.06+5.*pulse,crack);
  }
  ray=lag==0.?.13+.81*pulse:0.;
  diam=size*(.38+.44*ray-.14*lag)*(.48+.52*axis.w);
  if(lag==0.)fade*=bare?4.6:2.1+pulse*2.;
  else if(willow||crown||rain)fade*=.16+1.96*grain*grain;
  else if(palm)fade*=.29;
  if(kind==${shellType.chrysanthemum})colour=mix(vec3(1.,.8,.32),colour,smoothstep(.05,.67,dt));
  // A single hot ignition, independent of the number of stars.
  if(star==0&&lag==0.&&age<.14){
    p=source.xyz+axis.xyz;
    ray=1.35;diam=2.7*axis.w;
    colour+=.62;
    fade=2.9*(1.-smoothstep(0.,.14,age));
  }
  #else
  float age=t-.51*r-.17*lag;
  float life=.6+.46*b;
  vec3 spread=vec3(cos(az),r-.52,sin(az));
  if(axis.w==4.){
    // Floating cinders inside the column of hot air.
    if(lag>0.)return;
    age=fract(t*.39+a);
    p+=axis.x*vec3(2.16*cos(b*tau+age*4.)+age*age*2.4,1.2+age*14.,sin(b*tau+age*4.)*2.3);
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
  vec3 colour=dye.rgb;
  float width=1.,alpha=.22;
  if(axis.w==4.){
    p+=s*(radial*(1.+rise*1.2)+vec3(5.*rise*rise,6.+15.*rise,0.));
    width=(5.+8.*rise)*s;
    colour=mix(vec3(.92,.17,.027),vec3(.155,.123,.177),smoothstep(.0,.48,rise));
    alpha=.53*(1.-rise)*smoothstep(0.,.23,rise);
  }else if(axis.w==5.){
    rise=clamp((t-${ascent})*.32,0.,1.);
    p+=axis.xyz+radial*rise*7.+vec3(rise*4.,rise*(b*15.-5.),0.);
    width=3.+10.*rise;
    alpha=.19*(1.-rise)*smoothstep(${ascent},1.2,t);
    colour=colour*(.09+1.75*exp(-5.*rise))+.056;
  }else{
    rise=clamp((t-b*.5)*.52,0.,1.);
    p+=axis.xyz*rise*.65+radial*rise+vec3(0.,rise*3.,0.);
    width=1.2+rise*5.;
    alpha=.31*(1.-rise)*smoothstep(.0,.21,rise);
    colour=mix(colour*1.45,vec3(.16,.1,.18),smoothstep(.08,.56,rise));
  }
  // Expired smoke can still span several hundred pixels as it disperses.
  if(alpha==0.){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  shade=vec4(colour,alpha);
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
  gl_FragColor=vec4(shade.rgb,shade.a*smoothstep(.13,.83,n)*(1.-dot(q,q)));
}`

// Vertical slices through each log pile, ordered from back to front.
// Keep world up for the fire even as the camera tilts and the train rolls.
const flameVertex=common+/* glsl */`
varying vec2 uvFire;
varying vec2 phase;
void main(){
  vec3 p=source.xyz-vec3(surfaceOrigin.x,0.,surfaceOrigin.y);
  vec2 eye=normalize(cameraPosition.xz-p.xz);
  float slice=position.z;
  float clock=source.w+.17*source.x+.43*source.z;
  float wave=sin(3.7*clock)+.55*sin(7.3*clock+slice);
  float height=axis.x*(12.6+wave-abs(slice)*2.8);
  p.xz+=axis.x*(eye*slice*2.12+vec2(eye.y,-eye.x)*position.x*4.3);
  p.y+=height*position.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  uvFire=position.xy;
  phase=vec2(clock,slice);
}`
const flameFragment=/* glsl */`
uniform sampler2D clouds;
varying vec2 uvFire;
varying vec2 phase;
void main(){
  float y=uvFire.y,t=phase.x,z=phase.y;
  float x=uvFire.x-.17*y*y-.09*y*sin(t*4.2-y*9.+z);
  // A slowly leaning envelope, a faster rising sheet, then fine
  // eddies. Curl the sampling coordinates so the hot strands split.
  vec2 flow=vec2(.45*x+z*.28,.47*y-t*.34);
  vec2 swirl=vec2(texture2D(clouds,flow).r,texture2D(clouds,flow+vec2(.41,.63)).r)-.5;
  float bend=x+swirl.x*(.22+.47*y);
  vec2 q=vec2(bend*.83+z*.33,y*.47-t*.51)+.13*swirl;
  float plumes=texture2D(clouds,q).r;
  float lace=texture2D(clouds,q*2.6+vec2(t*.07,-t*.32)).r;
  float flare=texture2D(clouds,q*5.7+vec2(z,t*.16)).r;
  float taper=abs(bend)*(.86+.57*y)+y*.86+.18*abs(z);
  float heat=.76-taper+.78*(plumes-.5)+.39*(lace-.5)+.13*(flare-.5);
  heat-=1.-smoothstep(.005,.08,y);
  float edge=(1.-smoothstep(.74,.98,abs(x)))*(1.-smoothstep(.77,.99,y));
  float opacity=smoothstep(-.075,.105,heat)*edge;
  vec3 col=mix(vec3(.65,.018,.001),vec3(2.15,.185,.009),smoothstep(-.05,.13,heat));
  col=mix(col,vec3(3.45,.92,.031),smoothstep(.13,.34,heat));
  col=mix(col,vec3(5.4,3.55,.67),smoothstep(.34,.68,heat));
  gl_FragColor=vec4(col,opacity*.94);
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
  function batch(count:number,tails:number,limit:number,kind:'jets'|'shells'|'rockets'|'flame'|'smoke'){
    const g=new T.InstancedBufferGeometry()
    const seeds:number[]=[]
    let seed=27
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    const smoke=kind==='smoke',flame=kind==='flame'
    if(flame){
      for(const z of [-.72,0,.72]){
        seeds.push(-1,0,z,1,0,z,1,1,z, -1,0,z,1,1,z,-1,1,z)
      }
    }else for(let i=0;i<count;i++){
      const a=rand(),b=rand()
      for(let j=0;j<=tails;j++)seeds.push(a,b,j/(1+tails))
    }
    g.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
    const channels=['source','axis','dye'].map(name=>{
      const a=new T.InstancedBufferAttribute(new Float32Array(4*limit),4)
      g.setAttribute(name,a.setUsage(T.DynamicDrawUsage))
      return a
    })
    const mat=new T.ShaderMaterial({uniforms,
      defines:kind==='shells'?{SHELL:1}:{},
      vertexShader:flame?flameVertex:smoke?drift:kind==='rockets'?rocket:stars,
      fragmentShader:flame?flameFragment:smoke?haze:glintFragment,
      transparent:true,depthWrite:false,side:flame?T.DoubleSide:T.FrontSide,blending:smoke||flame?T.NormalBlending:T.AdditiveBlending})
    mat.forceSinglePass=true
    const mesh=flame?new T.Mesh(g,mat):new T.Points(g,mat)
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
      if(flame)g.setDrawRange(quality===0?6:0,quality===0?12:18)
      else g.setDrawRange(0,Math.ceil(count*(quality===0?.56:quality===1?.8:1))*(1+tails))
      for(const a of channels)a.needsUpdate=true
    }
    return {mesh,add,begin}
  }
  const rockets=batch(240,0,16,'rockets')
  const shells=batch(128,burstTails,24,'shells'),jets=batch(96,5,52,'jets')
  const flames=batch(3,0,fires.length+7*16,'flame'),smoke=batch(10,0,56,'smoke')
  const batches=[rockets,shells,jets,flames,smoke]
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
    let shell=3,launch=false
    for(const e of events){
      const age=t-e.time
      if(age<0)break
      if(age>14)continue
      const {p,axis:a,colour,type,style}=e
      const kind=kinds[type]
      // Long-burning stars must finish their descent before recycling.
      const lifetime=style===shellType.willow?5:style===shellType.brocade?4.2:4
      if(age>(kind===5?lifetime:kind===3?13:kind===0?1.65:2.45))continue
      if(kind===5){
        const c=part.cues!,d=e.at
        const scale=d>=c.corkscrew&&d<c.finale?.49:d>=c.lakeLoop&&d<c.returnBend?.58:d>c.finale?.78:1
        if(age<ascent+1.17)rockets.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour)
        if(age<1.45)smoke.add(p.x,p.y,p.z,age,a.x*.2,a.y*.2,a.z*.2,0,colour)
        if(age<ascent){
          const v=age/ascent,f=(1-Math.exp(-drag*age))/range
          light(2,p.x+a.x*f,p.y+a.y*f+fall*(ascent*f-age),p.z+a.z*f,7,colour,4.3-2*v)
          launch=true
          continue
        }
        const dt=age-ascent
        shells.add(p.x,p.y,p.z,age,a.x,a.y,a.z,scale,colour,style)
        smoke.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour)
        if(dt<1.6){
          light(shell,p.x+a.x,p.y+a.y,p.z+a.z,34*scale,colour,3.8*Math.exp(-dt*3.6)+.57*(1-dt/1.6))
          shell=3+(shell-2)%3
        }
        continue
      }
      jets.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour,style)
      if(kind===1||kind===0&&age<1.56)smoke.add(p.x,p.y,p.z,age,a.x,a.y,a.z,kind,colour)
      if(kind===3){
        light(1,p.x,p.y,p.z+1,13,0xff8832,3.6*smoothstep(age,0,.46))
      }else if(!launch&&age<.67){
        light(2,p.x,p.y+.5,p.z,8,colour,2.8*(1-smoothstep(age,.26,.67)))
      }
    }
  }
  return {update,rockets:rockets.mesh,smoke:smoke.mesh,flames:flames.mesh,shells:shells.mesh,jets:jets.mesh}
}
