import * as T from 'three'
import {randomFor,type Passage} from './journey.ts'
import type {flashUniforms} from './fire-show'
import {fairyWings,samples,wandPaths,wandRibbons} from './fairy-flight.ts'
import {guides} from './fairy-train.ts'
import type {Kit} from './kit.ts'
import {leadOffset} from './train.ts'

// One batch of HDR sprites. Everything can be reconstructed at any track
// distance, including the old positions of the tail as it rolls upside down.
export function fairyDust(u:ReturnType<typeof flashUniforms>&Record<string,T.IUniform>){
  const random=randomFor('fairy',0,'pollen')
  const geo=new T.BufferGeometry()
  const particles=[]
  // Interleave the families so reducing draw range preserves every effect.
  const families=[0,0,0,0,1,1,1,2,2,2,3,3,4,4,5,6,6,6,8,8,8,9,9,10,11,11,12,12]
  for(let i=0;i<180;i++){
    for(const family of families){
      particles.push(random(),random(),random(),family)
    }
  }
  const data=new T.Float32BufferAttribute(particles,4)
  geo.setAttribute('seed',data)
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(data.count*3),3))
  const tail=Array.from({length:32},()=>new T.Vector3())
  const wand=Array.from({length:guides.length*samples},()=>new T.Vector3())
  const cue=new T.Vector2()
  const material=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{...u,wand:{value:wand},tail:{value:tail},gardenCue:{value:cue}},
    vertexShader:/* glsl */`
      attribute vec4 seed;
      uniform vec2 size,scroll,enchant,gardenCue;
      uniform float cycle,villageDistance,answerBoost;
      uniform vec3 tail[32],coach[5];
      uniform vec3 wand[${samples*guides.length}];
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
          strength=(.47+answerBoost*.27)*(1.-smoothstep(.25,1.,age));
          hue=mix(hue,honey,.36*(1.-age));
          float glimmer=.5+.5*cos(spiral*2.-t*3.);
          hue=mix(hue,mix(mint,rose,glimmer),age*.8);
          radius*=.86+.74*answerBoost;
        }else if(f==1.){
          // Pollen turns into a shower of cherry blossom at the crown.
          float fall=fract(x+cycle*3.);
          float open=smoothstep(.24,.94,enchant.x);
          a+=.42*sin(fall*tau+z*33.);
          float r=4.+7.*z;
          p=vec3(-27.+r*sin(a),.44+(1.-fall)*20.,5.+r*cos(a));
          p.xz-=scroll;
          strength=open*(1.35+.84*(1.-smoothstep(1.04,1.2,enchant.x)))*sin(fall*3.14159);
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
        }else if(f==6.){
          int j=int(y*3.);
          float age=fract(x+villageDistance/9.);
          float q=age*${samples-1}.;
          int k=j*${samples}+int(q);
          p=mix(wand[k],wand[k+1],fract(q));
          a+=age*11.+z*53.;
          p+=vec3(cos(a),sin(a)-age*.81,sin(a*.91))*(.12+age*(.31+1.42*z));
          hue=j==0?honey:j==1?mint:rose;
          strength=(.84+.38*answerBoost)*sin(3.14159*age);
          radius*=.73+.6*z;
        }else if(f==8.){
          // Starlight coils along the growing tips, splitting into
          // smaller eddies that climb the trunk after each turn.
          float b=enchant.x,age=b-x;
          float h=3.5+17.*x;
          float r=2.9+4.9*sin(x*2.65)+1.1*z;
          float turn=15.71*x+3.14*step(.5,y)+age*4.+.39*sin(a*5.);
          p=vec3(-27.+r*sin(turn),h+2.*sin(a)*z,5.+r*cos(turn));
          p.xz-=scroll;
          strength=smoothstep(0.,.045,age)*(1.-smoothstep(.075,.25,age))*1.3;
          hue=mix(honey,rose,z);
          radius*=1.57;
        }else if(f==9.){
          // A ring of petal fountains scatters from the last flower.
          float age=clamp((enchant.x-.925-.048*x)*3.76,0.,1.);
          float reach=(6.+10.*z)*sqrt(age);
          float turn=a+.67*age;
          p=vec3(-27.+reach*sin(turn),19.+(5.+12.*x)*age-24.*age*age,5.+reach*cos(turn));
          p.xz-=scroll;
          hue=mix(rose,vec3(1.,.87,.27),y);
          strength=smoothstep(0.,.1,age)*(1.-smoothstep(.51,1.,age))*1.72;
          radius*=2.12;
          wing=step(.65,x)*.45;
        }else if(f==11.){
          // The wands answer a correct sum with three curving streams
          // of stars, travelling to the front carriage over 720 ms.
          float age=1.-sqrt(max(answerBoost,0.));
          int j=int(y*3.);
          float u=clamp(1.52*age-.5*x,0.,1.);
          p=mix(wand[j*${samples}],coach[0],u);
          p.y+=sin(u*3.14159)*(1.95+1.56*z);
          p.xz+=vec2(cos(a*5.),sin(a*5.))*(.14+.62*x);
          hue=j==0?honey:j==1?mint:rose;
          strength=max(0.,sin(3.14159*u))*(.25+.61*z);
          radius*=1.18;
        }else if(f==12.){
          // Small slow glints suspended in the shafts of light.
          p=vec3(106.*x-53.+cos(t+a),.5+17.*z+sin(t*2.+a),84.*y-44.+sin(t+x*81.));
          p.xz-=scroll;
          hue=mix(honey,mint,z);
          strength=(.24+pulse)*(1.-smoothstep(16.,39.,abs(p.z+8.)));
          radius=.23+.53*pulse;
        }else{
          // Answering sends a wave of sparks out from the cars.
          float age=1.-answerBoost;
          float r=.61+(2.+1.94*x)*age;
          p=coach[int(z*4.99)]+vec3(r*sin(a),.28+r*cos(a)+age,r*sin(a*3.));
          strength=answerBoost*.62;
          radius*=1.38;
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
  const wings=fairyWings(material.uniforms)
  wings.renderOrder=-1
  mesh.add(beacon,wings,wandRibbons(material.uniforms))
  const light=new T.Vector3()
  function update(p:Passage,quality:number,kit?:Kit){
    wandPaths(p,wand,kit)
    const c=p.piece.magic!
    beacon.visible=p.d>12&&p.d<p.piece.length-12
    cue.set(p.d+leadOffset-c.crystals-3,p.d-c.lotus)
    light.set(p.x,0,p.z)
    for(let i=0;i<tail.length;i++)tail[i].copy(p.piece.point(p.d-leadOffset-.49*i)).sub(light)
    for(let j=0;j<6;j++){
      if(j<3)light.copy(wand[j*samples])
      else light.set(0,1,0).add(tail[(j-3)*9+3])
      u.flashPos.value[j].set(light.x,light.y,light.z,1/(j<3?53:23))
      const flux=u.flashFlux.value[j]
      if(j%3===0)flux.set(1,.57,.055)
      else if(j%3===1)flux.set(.028,1,.8)
      else flux.set(1,.036,.48)
      flux.multiplyScalar((j<3?1.85:1.02)*(1+.78*u.answerBoost.value))
    }
    geo.setDrawRange(0,families.length*[72,126,180][quality])
  }
  return {mesh,update}
}
