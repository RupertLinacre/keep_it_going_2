import * as T from 'three'
import {buildingPhase,firePhase,firPhase,icePhase} from './festive.ts'
import {profile} from './light-profile.ts'
import {jointCount,type Kit} from './kit.ts'

// The visible material and the light volume share this function so a bulb
// can never blink out of step with the pool of light it casts.
export const driveLight=/* glsl */`
#ifdef TOUR
const int mode=1;
#else
uniform int mode;
#endif
uniform bool clustered,fairy;
uniform vec2 enchant;
uniform float power,travel,cycle,rideAngle,swingPower,swingAngle;
// Active spotlight zone and per-stage (motion phase, light power).
uniform float midway;
uniform vec2 shows[5];
// Angular position of the lead sleigh and seconds relative to the summit.
uniform vec2 treeCue,winterCue;
uniform float clockCue,villageDistance,loopTravel;
const float firPhase=${firPhase}.;
const float buildingPhase=${buildingPhase}.,firePhase=${firePhase}.,icePhase=${icePhase}.;
float switchOn(float metres){
  float d=villageDistance-metres;
  return smoothstep(0.,3.2,d)*(1.+.36*(1.-smoothstep(3.2,7.,d)));
}
float emberAge(float phase){return fract(cycle*18.+phase*.618);}
float flicker(float seed){
  return 1.+.24*sin(cycle*257.6106+seed*5.)+.14*sin(cycle*446.1062+seed*13.);
}
uniform vec4 riders;
float rideGain(float zone){return shows[int(zone)-10].y;}
uniform vec3 trainPos;
float intensity(vec3 p,vec3 data){
  float g=data.x, phase=data.y, zone=data.z;
  if(g==0.)return 0.;
  if(fairy&&zone==8.){
    // Zone 8 in the hollow stores growth time in the fractional part.
    float age=enchant.x-fract(phase);
    float flare=1.-smoothstep(.018,.114,age);
    float wave=1.-smoothstep(0.,.094,abs(enchant.x-1.-.065*fract(phase)));
    float glow=g>=.5?.64:.88;
    return g*smoothstep(0.,.034,age)*glow*(1.+flare*1.37+wave*.53);
  }
  if(fairy&&zone>=5.&&zone<=7.){
    // One advancing crest and a steady afterglow shared by the paint,
    // glints, volume probes and the individual point-light kernels.
    float delta=zone==7.?(villageDistance+2.55-phase)*.12:(zone==5.?enchant.x:enchant.y)-phase;
    float wake=smoothstep(-.085,.018,delta);
    return g*(.046+wake*(.86+1.66*(1.-smoothstep(.018,.156,delta))));
  }
  if(zone==5.&&phase!=-1.){
    float gap=villageDistance+2.55-abs(phase);
    if(phase<0.)return g*(.06+smoothstep(-4.,0.,gap));
    return g*(.025+smoothstep(-2.,0.,gap)*(1.-smoothstep(2.,10.,gap)));
  }
  if(zone==14.&&phase< -1.){
    float age=loopTravel+phase+2.;
    return g*smoothstep(0.,.32,age)*(1.-smoothstep(1.6,6.4,age));
  }
  float d=length(p-trainPos);
  if((zone==14.||zone==9.)&&phase>=0.&&zone==midway){
    float passing=1.-smoothstep(1.4,5.8,d);
    g*=1.+1.15*passing*passing;
  }
  if(zone==4.&&phase<=firPhase){
    float age=villageDistance-(firPhase-phase);
    return g*smoothstep(0.,1.65,age)*(.86+.95*(1.-smoothstep(1.65,4.,age)));
  }
  if(zone==4.&&phase>=firePhase){
    if(phase>=firePhase+100.)return g*(1.-smoothstep(.42,1.,emberAge(phase)));
    return g*flicker(phase-firePhase);
  }
  if(zone==4.&&phase>=buildingPhase){
    float delay=.27*max(0.,p.y-2.);
    return g*switchOn(phase-buildingPhase+delay);
  }
  if(zone==6.){
    float age=treeCue.y;
    if(phase<0.){
      float ignition=smoothstep(-.065,.035,age);
      return g*(.013+ignition*(1.+2.1*exp(-max(0.,age)*5.)));
    }
    float delta=treeCue.x-phase;
    float lit=smoothstep(-.037,.005,delta);
    float crest=1.-smoothstep(.005,.091,abs(delta));
    float ripple=1.-smoothstep(0.,.23,abs(age-.36*(3.-phase)));
    return g*(.005+lit*(.57+1.27*crest+.84*ripple));
  }else if(zone>=10.){
    if(phase<0.)g*=.3+.78*rideGain(zone);
  }else if(zone==9.){
    if(phase<0.)g*=.21+.85*swingPower;
    else if(mode==0)g*=.2+swingPower;
  }else if(zone==0.){
    float lit=1.-smoothstep(2.,13.,d);
    g*=.72+lit*lit*.48;
  }else if(zone==1.){
    float arrival=1.-smoothstep(2.,10.,d);
    float wave=.5+.5*cos(d*1.4);
    g*=g<.5?.65+.58*arrival:.28+(1.1+wave*wave)*arrival;
  }else if(zone==4.&&phase< -1.){
    float delta=phase< -128.?clockCue+160.+phase:phase< -64.?winterCue.y+96.+phase:winterCue.x+32.+phase;
    float lit=smoothstep(-2.,.6,delta);
    g*=.055+lit*(.81+1.28*(1.-smoothstep(.2,3.,delta)));
  }else if(zone==4.){
    float nearTrain=1.-smoothstep(2.,12.,d);
    g*=.74+.48*nearTrain;
    if(phase>=0. && mode==0)g*=.64+nearTrain*(1.15+.77*cos(phase-travel*1.15));
  }else if(zone==3.){
    if(mode!=0 && phase>=0.)return g;
    float chase=.5+.5*cos(travel*1.5-phase);
    float pulse=phase<0.?1.:.19+1.38*chase*chase;
    g*=((phase<0.?.21:.115)+power*pulse);
  }
  return g;
}
// Integer oscillations per lap keep every sparkle periodic when seeking.
// The output controls the bulb, its irradiance and its diffraction glint.
vec3 bulbLight(vec3 rgb,vec4 info,vec2 bulb,out float flash){
  flash=0.;
  if(bulb.x==0.||mode==0)return rgb;
  float seed=bulb.y,phase=info.z,zone=info.w;
  float t=6.2831853*cycle;
  float beat=.5+.5*cos(t*(9.+floor(13.*seed))+seed*109.);
  float slow=.5+.5*sin(t*(2.+floor(seed*5.))+seed*93.);
  flash=pow(beat,9.)*smoothstep(.38,.97,slow);
  // Let individual bulbs fall quiet between glints even while a whole
  // bank is chasing. This rhythm stays independent of the ambient slider.
  float shimmer=.5+.5*sin(t*(13.+floor(seed*19.))+seed*217.);
  float sparkle=.56+.55*shimmer+.92*flash;
  float gain=.54+.48*slow+.31*beat+2.7*flash;
  if(zone==6.){
    float wave=.5+.5*cos(phase*23.-t*8.);
    gain=.61+.36*shimmer+.28*wave+flash*2.9;
    if(phase<0.)gain=1.+flash;
  }else if(zone>=10. && phase>=0.){
    // Light runs up the legs and out along the boom. The Waltzer has
    // counter-rotating scallops, the slide a descending string of crests.
    float motion=shows[int(zone)-10].x*6.2831853;
    float wave=zone==10.?2.*phase-7.*motion:
      zone==11.?5.*phase+(info.x==31.?8.:-6.)*motion:4.*phase-7.*motion;
    // Follow the reversal of the surf cranks. Counter-chase around
    // the wheel rim and along the roof and sill of each tumbling car.
    if(zone==13.){
      float travelOut=smoothstep(0.,1.,1.-abs(2.*shows[int(zone)-10].x-1.));
      wave=3.*phase-18.849556*travelOut;
    }
    if(zone==14.){
      // The eight lit crests on the loop track the eight pod axles.
      bool track=info.x>=23.&&info.x<=25.;
      wave=track?8.*(phase-motion):info.x==50.?3.*phase+5.*motion:phase-6.*motion;
    }
    float pulse=.5+.5*cos(wave);
    float peak=pulse*pulse*pulse;
    float on=rideGain(zone);
    if(zone==12. && phase<6.284){
      // A small wave of light runs alongside each sliding mat, trailing
      // it by a couple of bulbs. Hidden riders have progress -1.
      vec4 delta=abs(phase/6.2831853+.012-riders);
      float d=min(min(delta.x,delta.y),min(delta.z,delta.w));
      peak=.16*peak+1.14*(1.-smoothstep(.004,.045,d));
    }
    flash*=on*(.28+.72*peak);
    gain=.13+.09*slow+on*(.18+1.96*peak)*sparkle+flash*2.1;
  }else if(zone==9. && phase>=0.){
    float wave=info.x>=23.&&info.x<=25.?10.*(phase-swingAngle):info.x==0.?4.*(phase-swingAngle):info.x==12.?phase-swingAngle*4.:phase+swingAngle*5.;
    float pulse=.5+.5*cos(wave);
    flash*=.13+.87*swingPower;
    float chase=.23+1.66*pulse*pulse;
    return rgb*(.12+swingPower*chase*sparkle+flash*2.45);
  }else if(zone==8.&&!fairy){
    // Phase is the azimuth of a stationary bulb. Three coloured crests
    // rotate in step with the actual hubs, with a short trailing ripple.
    float a=phase-rideAngle-.3;
    vec3 weight=.5+.5*cos(a-vec3(0.,2.094395,4.18879));
    weight*=weight;
    weight*=weight;
    weight*=weight;
    float ripple=.5+.5*cos(18.*a-rideAngle*5.);
    vec3 wash=mat3(vec3(1.,.01,.24),vec3(.01,.78,1.),vec3(1.,.33,.016))*weight;
    flash*=.64*power;
    return rgb*(.041*vec3(1.,.44,.14)+power*wash*(.27+1.94*ripple*ripple+flash)*sparkle);
  }else if(zone==4.&&phase<=firPhase){
    float wave=.5+.5*cos(phase*5.-4.*t);
    gain=.32+.37*slow+.79*wave*wave+3.45*flash;
  }else if(zone==4.&&phase>=buildingPhase){
    // Keep the glass and the spill in the colours of the actual decorations.
    float chase=.5+.5*cos(seed*18.85+phase*.87-t*5.);
    gain=.55+.38*slow+.28*shimmer+.55*chase*chase+3.4*flash;
  }else if(zone==4.&&phase>=100.){
    float style=floor(phase/100.);
    float wave=.5+.5*cos(phase-(style==4.?8.:4.)*t);
    if(style==2.)wave=pow(wave,4.);
    if(style==3.)wave=slow;
    if(style==5.)wave=shimmer*.5+.27;
    gain=.32+.37*slow+.79*wave*wave+3.45*flash;
  }else if(zone==4.&&phase< -1.){
    gain=.63+.41*shimmer+flash*2.4;
  }else if(zone==4.){
    // Intermittent clear, ruby, jade and ice-blue bulbs amid warm gold.
    vec3 tint=seed<.135?vec3(1.,.012,.082):seed<.27?vec3(.015,1.,.48):
      seed<.41?vec3(.032,.38,1.):seed<.49?vec3(1.,.065,.52):vec3(1.,.48,.072);
    rgb=max(rgb.r,max(rgb.g,rgb.b))*tint;
    float wave=phase<0.?slow:.5+.5*cos(phase-t*6.);
    gain=.11+(.65*slow+.96*wave*wave)*sparkle+5.*flash;
  }else if(zone==3. && phase>=0.){
    // Outward pairs along the arms, a counter-chase on the cars and
    // the slower ring around the platform all follow the train clutch.
    float run=info.x==0.?rideAngle*3.-phase:
      info.x==1.?rideAngle*7.-phase:rideAngle*5.+phase+info.x*2.094395;
    float chase=.5+.5*cos(run);
    float peak=chase*chase*chase;
    flash*=power*(.42+.58*peak);
    gain=.055+.11*slow+power*(.06+2.08*peak)*sparkle+flash*2.15;
    if(info.x>1.)gain*=.92;
  }else if(zone==1.){
    gain=.55+.52*slow+3.6*flash;
  }else if(zone==2.){
    gain=.75+.31*slow+.86*flash;
  }
  return rgb*gain;
}`

// A lattice of irradiance probes. Rasterise a slice of each
// light's sphere into each affected layer. The two floating point targets
// accumulate RGB flux and its luminance-weighted incoming direction.
export function lightField(kit:Kit,uniforms:Record<string,T.IUniform>,tall=false){
  // Only allocate the upper probe layers for sections with a tall climb.
  const rows=tall?7:4,layers=rows*4
  // A light reaches at most 7 units above and below its centre. With
  // 0.9-unit spacing at most 16 consecutive slices intersect its sphere.
  const maxRadius=7,spacing=.9
  const halfSpan=Math.ceil(maxRadius/spacing),slices=2*halfSpan
  const volume=new T.WebGLRenderTarget(576,112*rows,{count:2,type:T.HalfFloatType,depthBuffer:false})
  const geom=new T.InstancedBufferGeometry()
  const plane=new T.PlaneGeometry(2,2)
  geom.index=plane.index
  geom.setAttribute('position',plane.attributes.position)
  for(const [key,array] of Object.entries(kit.sources)){
    geom.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(array),key==='properties'?4:key==='bulb'?2:3,false,slices))
  }
  // Keep the broad lighting pass for large surfaces. Switch the small
  // emitters over entirely so they are never counted in both passes.
  const weights=kit.kinds.flatMap(kind=>[
    kind==='dust'?0:1,
    kind==='area'?1:kind==='treeFill'?.12:0
  ])
  geom.setAttribute('weights',new T.InstancedBufferAttribute(new Float32Array(weights),2,false,slices))
  geom.instanceCount=kit.kinds.length*slices
  // In clustered mode the small sources already have exact lighting.
  // Pack the remaining lights once, retaining their order and joint IDs.
  const broad=new T.InstancedBufferGeometry()
  broad.index=plane.index
  broad.setAttribute('position',plane.attributes.position)
  const ids=kit.kinds.flatMap((_,i)=>weights[i*2+1]?[i]:[])
  for(const [key,attr] of Object.entries(geom.attributes)){
    if(key==='position')continue
    const stride=attr.itemSize
    const data=new Float32Array(ids.length*stride)
    ids.forEach((id,i)=>{
      for(let j=0;j<stride;j++)data[i*stride+j]=attr.array[id*stride+j]
    })
    broad.setAttribute(key,new T.InstancedBufferAttribute(data,stride,false,slices))
  }
  broad.instanceCount=ids.length*slices
  // The accelerated field uses the full geometry so lantern and sparkle
  // updates keep their original buffer offsets across quality changes.
  let profiles:Float32Array|undefined
  let compatible=false
  function bindKernels(table:Float32Array){
    if(profiles===table)return compatible
    profiles=table
    compatible=false
    const data=new Float32Array(kit.kinds.length*2)
    const {properties,bulb}=kit.sources
    for(let i=0;i<kit.kinds.length;i++){
      const params=profile(kit.kinds[i],properties[i*4+3],bulb[i*2])
      if(!params)continue
      let j=0
      while(j<table.length&&(table[j]!==Math.fround(params[0])||table[j+1]!==Math.fround(params[1])||
        table[j+2]!==Math.fround(params[2])))j+=3
      if(j===table.length)return false
      data[2*i]=params[0]
      data[2*i+1]=(j/3+1)*Math.sign(params[2])
    }
    geom.setAttribute('kernel',new T.InstancedBufferAttribute(data,2,false,slices))
    compatible=true
    return true
  }
  const material=new T.ShaderMaterial({
    glslVersion:T.GLSL3,uniforms,
    depthWrite:false,depthTest:false,transparent:true,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,
    vertexShader:driveLight+/* glsl */`
      #ifdef VOLUMES
      uniform bool winter;
      in vec2 kernel;
      flat out vec3 footprint;
      #endif
      in vec3 point,flux;
      in vec2 bulb,weights;
      in vec4 properties;
      uniform mat4 joints[${jointCount}];
      out vec3 toLamp,energy;
      out vec2 tileUV;
      out float range2;
      void main(){
        vec3 p=(joints[int(properties.x)]*vec4(point,1.)).xyz;
        float weight=clustered?weights.y:weights.x;
        float layer=floor(p.y/${spacing})-${halfSpan-1}.+float(gl_InstanceID%${slices});
        float dy=p.y-layer*${spacing};
        vec2 v=p.xz-vec2(-4.,-8.);
        #ifdef VOLUMES
        bool direct=kernel.x>0.;
        weight=direct?1.:weights.y;
        float tileIndex=abs(kernel.y)-1.;
        footprint=vec3(mod(tileIndex,8.),floor(tileIndex/8.),kernel.x);
        if(direct&&(abs(dy)>kernel.x||(kernel.y<0.&&dy<=0.)||abs(v.x)>40.+kernel.x||abs(v.y)>28.+kernel.x)){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        #endif
        if(weight==0.||layer<0.||layer>=${layers}.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        float gain=weight*intensity(p,properties.yzw);
        if(gain==0.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        float flash;
        energy=bulbLight(flux,properties,bulb,flash)*gain;
        #ifdef VOLUMES
        if(direct)energy*=winter?1.54:.57;
        #else
        if(mode!=0 && properties.w==4. && bulb.x>0.)energy*=1.66;
        #endif
        float radius=min(${maxRadius}.,sqrt(max(energy.r,max(energy.g,energy.b)))*9.);
        #ifdef VOLUMES
        if(direct)radius=kernel.x;
        #endif
        range2=radius*radius;
        if(abs(dy)>radius||abs(v.x)>40.+radius||abs(v.y)>28.+radius||radius<.32){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec2 delta=position.xy*sqrt(max(0.,range2-dy*dy));
        toLamp=vec3(-delta.x,dy,-delta.y);
        tileUV=(v+delta)/vec2(80.,56.)+.5;
        vec2 tile=vec2(mod(layer,4.),floor(layer*.25));
        gl_Position=vec4((tile+tileUV)*vec2(.5,2./${rows}.)-1.,0.,1.);
      }`,
    fragmentShader:/* glsl */`
      #ifdef VOLUMES
      uniform sampler2D kernels;
      flat in vec3 footprint;
      #endif
      in vec3 toLamp,energy;
      in vec2 tileUV;
      in float range2;
      layout(location=0) out vec4 light;
      layout(location=1) out vec4 direction;
      void main(){
        float d2=dot(toLamp,toLamp);
        if(d2>=range2||any(greaterThan(abs(tileUV-.5),vec2(.5))))discard;
        float edge=1.-d2/range2;
        vec3 c=energy*(edge*edge/(d2+.42));
        #ifdef VOLUMES
        if(footprint.z>0.){
          vec2 dist=vec2(length(toLamp.xz),abs(toLamp.y))/footprint.z;
          float k=texture(kernels,(footprint.xy*32.+.5+31.*dist)/256.).r;
          c=energy*(64.*k*k);
        }
        #endif
        float lum=dot(c,vec3(.28,.54,.18));
        light=vec4(c,lum);
        direction=vec4(toLamp*inversesqrt(d2+.08)*lum,0.);
      }`
  })
  const mesh=new T.Mesh(geom,material)
  const diffuse=new T.Mesh(broad,material)
  const fast=new T.Mesh(geom,new T.ShaderMaterial({
    defines:{VOLUMES:1},uniforms,glslVersion:T.GLSL3,
    vertexShader:material.vertexShader,fragmentShader:material.fragmentShader,
    depthWrite:false,depthTest:false,transparent:true,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,
  }))
  mesh.frustumCulled=diffuse.frustumCulled=fast.frustumCulled=false
  return {mesh,diffuse,fast,bindKernels,volume,rows}
}

export const sampleField=/* glsl */`
uniform sampler2D fluxMap,directionMap;
uniform float fieldRows;
vec2 atlas(vec2 f,float y){return (f+vec2(mod(y,4.),floor(y*.25)))/vec2(4.,fieldRows);}
vec3 field(vec3 p,vec3 n,vec3 v,vec3 pigment){
  vec3 q=p+.16*n;
  vec2 f=(q.xz-vec2(-4.,-8.))/vec2(80.,56.);
  float edge=1.-smoothstep(.44,.494,max(abs(f.x),abs(f.y)));
  float y=clamp(q.y/.9,0.,4.*fieldRows-1.001);
  vec2 a=atlas(f+.5,floor(y)), b=atlas(f+.5,floor(y)+1.);
  vec4 energy=mix(texture2D(fluxMap,a),texture2D(fluxMap,b),fract(y));
  vec3 L=mix(texture2D(directionMap,a),texture2D(directionMap,b),fract(y)).rgb/(energy.a+.0001);
  float wrapLight=max(.09,.36+.63*dot(L,n));
  float gloss=pow(max(dot(reflect(-v,n),normalize(L+vec3(.0001))),0.),12.)*length(L);
  return edge*energy.rgb*((pigment+.027)*wrapLight+.43*gloss);
}
`
