import * as T from 'three'
import {randomFor,type Passage} from './journey.ts'
import type {flashUniforms} from './fire-show'
import {leadOffset} from './train.ts'

// One batch of HDR sprites. Everything can be reconstructed at any track
// distance, including the old positions of the tail as it rolls upside down.
export function fairyDust(u:ReturnType<typeof flashUniforms>&Record<string,T.IUniform>){
  const random=randomFor('fairy',0,'pollen')
  const geo=new T.BufferGeometry()
  const particles=[]
  // Interleave the families so reducing draw range preserves every effect.
  for(let i=0;i<180;i++){
    for(const family of [0,0,0,0,1,1,1,2,2,2,3,3,4,4,5,6]){
      particles.push(random(),random(),random(),family)
    }
  }
  const data=new T.Float32BufferAttribute(particles,4)
  geo.setAttribute('seed',data)
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(data.count*3),3))
  const tail=Array.from({length:32},()=>new T.Vector3())
  const cue=new T.Vector2()
  const material=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{...u,tail:{value:tail},gardenCue:{value:cue}},
    vertexShader:/* glsl */`
      attribute vec4 seed;
      uniform vec2 size,scroll,enchant,gardenCue;
      uniform float cycle,villageDistance,answerBoost;
      uniform vec3 tail[32],coach[5];
      uniform vec4 flashPos[6];
      varying vec3 tint;
      varying vec3 style;
      const float tau=6.2831853;
      void main(){
        float x=seed.x,y=seed.y,z=seed.z,f=seed.w,t=tau*cycle;
        float a=tau*y;
        float pulse=pow(.5+.5*sin(t*(9.+floor(26.*x))+129.*z),6.);
        vec3 honey=vec3(1.,.59,.09),mint=vec3(.085,1.,.82),rose=vec3(1.,.087,.48);
        vec3 hue=z<.4?honey:z<.7?rose:mint;
        float strength=1.,radius=.28+.54*pulse,wing=0.;
        vec3 p;
        if(f==7.){
          p=coach[int(x)];
          wing=1.;
          strength=2.35;
          radius=1.52;
        }else if(f==0.){
          float age=fract(x+villageDistance/15.);
          float q=age*30.;
          int i=int(q);
          p=mix(tail[i],tail[i+1],fract(q));
          float spiral=age*10.+t*4.+(y>.5?3.14159:0.);
          float width=.3+age*(.64+2.*z);
          p+=vec3(cos(a)*width*age,.6+width*sin(spiral)+age*age*1.25,width*cos(spiral)+sin(a)*age);
          strength=(.47+answerBoost*.68)*(1.-smoothstep(.25,1.,age));
          hue=mix(hue,honey,.36*(1.-age));
          radius*=.98;
        }else if(f==1.){
          // Pollen turns into a shower of cherry blossom at the crown.
          float fall=fract(x+cycle*3.);
          float open=smoothstep(.42,1.,enchant.x);
          a+=.42*sin(fall*tau+z*33.);
          float r=4.+7.*z;
          p=vec3(-27.+r*sin(a),.44+(1.-fall)*20.,5.+r*cos(a));
          p.xz-=scroll;
          strength=(.12+1.72*open)*sin(fall*3.14159);
          hue=mix(rose,vec3(1.,.65,.46),z);
          radius*=1.65;
          wing=step(.52,z)*.45;
        }else if(f==2.){
          // Two counter-rotating necklaces race around the moon.
          float turn=enchant.y;
          a=tau*(x+turn*(z<.5?1.:-1.));
          float r=5.35+1.1*y+.48*cos(5.*a+t*3.);
          p=vec3(-6.+r*sin(a),9.95-r*cos(a),-37.+1.8*sin(a*3.+t*4.)+z);
          p.xz-=scroll;
          strength=smoothstep(-.19,.1,turn)*(1.-smoothstep(1.,1.58,turn))*(.13+1.04*x*x);
          hue=z<.5?honey:mint;
          radius*=1.41;
        }else if(f==3.){
          float gate=floor(3.*y),d=gardenCue.x-6.*gate;
          float rise=fract(x+cycle*9.);
          float r=2.7+z-.9*rise;
          a+=t*2.;
          p=vec3(15.-6.*gate+1.65*sin(a),rise*10.,-20.+r*cos(a));
          p.xz-=scroll;
          strength=(.08+1.72*smoothstep(-5.,0.,d)*(1.-smoothstep(3.,19.,d)))*sin(3.14159*rise);
          hue=gate<1.?mint:gate<2.?vec3(.32,.16,1.):rose;
        }else if(f==4.){
          float age=fract(x+cycle*5.);
          float r=1.+age*(6.+4.*z);
          a+=age*2.;
          p=vec3(16.+r*sin(a),.3+(5.+11.*z)*age*(1.-age)*3.,r*cos(a));
          p.xz-=scroll;
          strength=smoothstep(10.,49.,gardenCue.y)*(1.-smoothstep(81.,134.,gardenCue.y))*1.8;
          radius*=1.8;
        }else if(f==5.){
          // A swarm of individual winged lights floating over the glades.
          p=vec3(107.*x-53.+sin(t*4.+a),1.3+z*5.+sin(t*3.+x*67.),84.*y-44.+cos(t*4.+a));
          p.xz-=scroll;
          wing=1.;
          radius=.76+.39*z;
          strength=.79*(1.-smoothstep(14.,38.,abs(p.z+8.)));
        }else{
          // Orbit the three real coloured lights racing the train.
          int j=int(y*3.);
          a+=t*(5.+floor(4.*z));
          p=flashPos[j].xyz+(.16+1.1*x)*vec3(sin(a),cos(a),sin(a*3.));
          hue=j==0?honey:j==1?mint:rose;
          strength=.61-.54*x;
        }
        vec4 eye=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        // Move the depth comparison two metres towards the eye so
        // the carriages never trigger their own silhouettes.
        if(f==7.){
          vec4 front=projectionMatrix*(eye+vec4(0.,0.,2.,0.));
          gl_Position.z=gl_Position.w*front.z/front.w;
        }
        if(strength<.018)gl_Position=vec4(2.,2.,2.,1.);
        gl_PointSize=clamp(size.y*projectionMatrix[1][1]*radius/(-2.*eye.z),1.5,58.);
        tint=hue*strength*(.6+3.3*pulse);
        style=vec3(wing,t*3.+a,.24+.76*abs(sin(t*48.+z*231.)));
      }`,
    fragmentShader:/* glsl */`
      varying vec3 tint,style;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        if(r>1.)discard;
        float a=style.y;
        vec2 q=abs(mat2(cos(a),sin(a),-sin(a),cos(a))*p);
        float halo=.24*exp(-4.9*r)*(1.-r);
        float core=exp(-43.*r);
        if(style.x>.9){
          float x=abs(p.x)/style.z;
          vec2 wing=vec2(x-.41,p.y+.32*x+.07)*vec2(2.1,3.4);
          vec2 lower=vec2(x-.31,p.y-.29)*3.4;
          core+=1.13*(1.-smoothstep(.54,1.,min(dot(wing,wing),dot(lower,lower))));
        }else if(style.x>.1){
          core=1.-smoothstep(.09,.19,q.x*q.x*5.+q.y*q.y*.4);
        }else core+=1.55*exp(-min(q.x,q.y)*32.)*(1.-r)*(1.-r);
        gl_FragColor=vec4(tint*(halo+core)+sqrt(tint)*core*.22,1.);
      }`
  })
  const mesh=new T.Points(geo,material)
  mesh.frustumCulled=false
  // When a canopy or tower hides a carriage, let a little butterfly
  // shine through in its place. The depth buffer masks the visible cars.
  const guide=new T.BufferGeometry()
  guide.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(15),3))
  guide.setAttribute('seed',new T.Float32BufferAttribute([0,.1,.21,7,1,.4,.79,7,2,.7,.57,7,3,.5,.24,7,4,.21,.94,7],4))
  const beacon=new T.Points(guide,new T.ShaderMaterial({
    uniforms:material.uniforms,vertexShader:material.vertexShader,fragmentShader:material.fragmentShader,
    depthFunc:T.GreaterDepth,depthWrite:false,transparent:true,blending:T.AdditiveBlending
  }))
  beacon.frustumCulled=false
  mesh.add(beacon)
  const light=new T.Vector3()
  function update(p:Passage,quality:number){
    const c=p.piece.magic!
    beacon.visible=p.d>12&&p.d<p.piece.length-12
    cue.set(p.d+leadOffset-c.crystals-3,p.d-c.lotus)
    light.set(p.x,0,p.z)
    for(let i=0;i<tail.length;i++)tail[i].copy(p.piece.point(p.d-leadOffset-.49*i)).sub(light)
    for(let j=0;j<6;j++){
      const a=p.d*.33+2.4*j
      if(j<3){
        light.copy(p.piece.point(p.d+3-j*3))
        light.x+=1.6*Math.sin(a)
        light.y+=1.35+1.25*Math.sin(a*1.3)
        light.z+=1.9*Math.cos(a)
      }else light.set(p.x,1,p.z).add(tail[(j-3)*9+3])
      u.flashPos.value[j].set(light.x-p.x,light.y,light.z-p.z,1/(j<3?32:16))
      const flux=u.flashFlux.value[j]
      if(j%3===0)flux.set(1,.57,.055)
      else if(j%3===1)flux.set(.028,1,.8)
      else flux.set(1,.036,.48)
      flux.multiplyScalar((j<3?1.42:.77)*(1+.52*u.answerBoost.value))
    }
    geo.setDrawRange(0,quality===0?1152:quality===1?2016:data.count)
  }
  return {mesh,update}
}
