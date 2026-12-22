import {pond} from './fairy-route.ts'
import {readSurfaces} from './surfaces.ts'
import {moonSurface,moonGrade} from './moonlight.ts'
import {enchantedIce} from './winter-effects'
import {skating} from './festive.ts'
import {jointCount} from './kit.ts'
import {sampleClusters} from './clusters'
import {transportShader} from './transport'
import {driveLight,sampleField} from './irradiance'
export const vertex = driveLight+/* glsl */`
attribute vec2 bulb;
attribute vec3 paint;
attribute vec4 info;
uniform mat4 joints[${jointCount}];
varying vec3 world, N, albedo;
varying vec3 emission;
void main(){
  mat4 m=joints[int(info.x)]*instanceMatrix;
  vec4 p=m*vec4(position,1.);
  if(fairy&&info.w==8.){
    float age=enchant.x-fract(info.z);
    if(age<=0.){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float grown=smoothstep(0.,.032,age);
    vec3 bud=position;
    if(info.z>=4.){
      // Unfold each flower about the centre of its cup. The petal
      // tips rise first, then spread out and settle after a small bounce.
      bud.xy*=grown*(1.+.14*sin(3.14159*smoothstep(.02,.08,age)));
      bud.z=bud.z*grown+.75*length(position.xy)*sin(3.14159*grown);
    }else if(info.z>=2.){
      bud.y=(position.y+.5)*grown-.5;
      bud.xz*=sqrt(grown);
    }else bud*=grown;
    p=m*vec4(bud,1.);
  }
  if(info.w==4.&&info.z>=firePhase){
    float seed=info.z-firePhase;
    if(seed>=100.){
      float age=emberAge(info.z);
      p.xyz+=age*vec3(.39*sin(seed*7.+age*4.),1.45+.53*cos(seed),.26*cos(seed*3.));
    }else{
      float tip=max(0.,position.y+.5);
      p.y+=tip*(flicker(seed)-1.);
      p.x+=tip*.16*sin(cycle*182.2124+seed*6.);
    }
  }
  world=p.xyz;
  mat3 b=mat3(m);
  N=normalize(b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2]))));
  float flash;
  albedo=bulbLight(paint,info,bulb,flash);
  if(fairy&&info.w==9.){
    float pearl=abs(dot(N,normalize(cameraPosition-p.xyz)));
    vec3 sheen=.5+.5*cos(vec3(0.,2.1,4.2)+pearl*7.+cycle*18.8496+position.y*2.5);
    albedo=mix(albedo,sheen,.51)+.18;
  }
  if(info.w==4.&&info.z>=buildingPhase&&info.z<firePhase){
    albedo=mix(vec3(.036,.075,.17),albedo,smoothstep(0.,2.8,villageDistance-(info.z-buildingPhase)));
  }
  if(info.w==4.&&info.z<=firPhase){
    albedo=mix(vec3(.065,.136,.22),albedo,smoothstep(0.,1.3,villageDistance-(firPhase-info.z)));
  }
  emission=info.yzw;
  gl_Position=projectionMatrix*viewMatrix*p;
}`
const noise=/* glsl */`
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`
export const shading = driveLight+sampleField+noise+/* glsl */`
#if defined(TOUR) && TOUR==1
${moonSurface}
#endif
uniform bool lighting;
#ifdef TOUR
  const bool winter=TOUR==1, endless=true, tour=true;
#else
  uniform bool winter,endless,tour;
#endif
uniform vec2 scroll,surfaceOrigin;
uniform vec2 rideCenter,swingCenter;
uniform int quality;
vec2 surfaceUV(vec2 p){
  if(tour)return (p+surfaceOrigin+vec2(72.,72.))/vec2(144.,128.);
  return endless?vec2((p.x+scroll.x)/168.+.5,(p.y+36.)/56.):(p+vec2(40.,36.))/vec2(80.,56.);
}
uniform float ambient;
uniform float waltzerGain,answerBoost;
#ifdef VOLUMES
const bool bulbOnly=false;
vec3 pointLights(vec3 p,vec3 n,vec3 v,vec3 pigment){return vec3(0.);}
#else
${sampleClusters}
#endif
${transportShader}
uniform highp sampler2D beamShadow;
uniform mat4 beamVP;
uniform sampler2D baked,windowMap;
uniform vec3 lamps[4],coach[5];
vec3 windowLight(vec3 p,vec3 n){
  vec3 color=vec3(0.);
  for(int i=1;i<5;i++){
    vec3 d=coach[i]-p;
    float r2=dot(d,d);
    float angle=max(0.,dot(n,d)*inversesqrt(.01+r2));
    float fall=1.-smoothstep(5.,37.,r2);
    color+=vec3(1.,.36,.064)*angle*fall/(r2+1.);
  }
  return color;
}

uniform vec3 spotDir[3],spotPos[3],spotColor[3];
uniform highp sampler2D shadowTex;
const vec3 key=vec3(.473,.675,.568);
#ifdef BAKED_SHADOWS
float visibility(vec3 coords,vec3 p){
  vec2 uv=(p.xz+surfaceOrigin-p.y*vec2(.7,.84)+88.)/160.;
  if(any(greaterThan(abs(uv-.5),vec2(.499))))return 1.;
  vec2 texel=uv*3072.-.5;
  ivec2 a=ivec2(floor(texel));
  vec4 heights=25.5*vec4(texelFetch(shadowTex,a,0).r,texelFetch(shadowTex,a+ivec2(1,0),0).r,
    texelFetch(shadowTex,a+ivec2(0,1),0).r,texelFetch(shadowTex,a+ivec2(1),0).r);
  vec4 lit=smoothstep(-.165,-.048,p.y-heights);
  vec2 f=fract(texel);
  return mix(mix(lit.x,lit.y,f.x),mix(lit.z,lit.w,f.x),f.y);
}
#else
float visibility(vec3 coords,vec3 p){
  if(any(greaterThan(abs(coords-.5),vec3(.499))))return 1.;
  float lit=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    float z=texture2D(shadowTex,coords.xy+vec2(float(i),float(j))*.00049).x;
    lit+=smoothstep(-.0006,.0006,z-coords.z+.001);
  }
  return lit/9.;
}
#endif
vec3 localLight(vec3 p,vec3 n,vec3 v,vec3 pos,vec3 tint,vec3 base,float gain){
  vec3 delta=pos-p;
  float a=dot(delta,delta);
  vec3 l=delta*inversesqrt(a+.0001);
  float diffuse=max(dot(l,n),0.);
  float spec=pow(max(0.,dot(n,normalize(l+v))),34.);
  return gain*tint*(base*(.12+diffuse)+.57*spec)/(a+2.);
}
#ifdef BAKED_SHADOWS
// Compare depths before blending across pose tiles so a passing post
// fades instead of dragging a phantom occluder through the beam.
float transmission(vec2 tile,vec2 uv,float d){
  ivec2 at=ivec2(tile)*48+ivec2(clamp(uv*48.-.5,vec2(0.),vec2(46.)));
  vec4 z=12.*vec4(texelFetch(beamShadow,at,0).r,texelFetch(beamShadow,at+ivec2(1,0),0).r,
    texelFetch(beamShadow,at+ivec2(0,1),0).r,texelFetch(beamShadow,at+ivec2(1),0).r);
  return dot(smoothstep(-.13-.02*d,.025,z-d),vec4(.25));
}
#endif
float lampVisibility(vec3 p){
  vec4 clip=beamVP*vec4(p,1.);
  vec3 q=clip.xyz/clip.w*.5+.5;
  if(clip.w<=0.||any(greaterThan(abs(q-.5),vec3(.498))))return 0.;
#ifdef BAKED_SHADOWS
  return .15+.85*mix(transmission(tourTiles.xy,q.xy,clip.w),transmission(tourTiles.zw,q.xy,clip.w),trainMix);
#else
  // Treat the headlight as a finite emitter. Estimate blocker distance
  // first so sleepers cast progressively softer shadows on distant banks.
  float z=texture2D(beamShadow,q.xy).r;
  float blocker=1.26/(12.-11.895*z);
  float radius=.008+.031*clamp((clip.w-blocker)/clip.w,0.,1.);
  float hit=0.;
  vec2 disk=vec2(.76,.65);
  for(int i=0;i<16;i++){
    disk=mat2(-.73737,-.67549,.67549,-.73737)*disk;
    float sampleZ=texture2D(beamShadow,q.xy+disk*radius*sqrt((float(i)+.5)/16.)).r;
    hit+=smoothstep(-.0004,.0004,sampleZ-q.z+.00055);
  }
  return .15+.85*hit/16.;
#endif
}
// Coloured strips underneath the Sizzler cars sweep across the dark
// platform. Integrate a short sector behind each rotor to soften the motion.
vec3 trail(vec3 p,vec3 hub,float offset,vec3 color){
  vec2 q=p.xz-hub.xz;
  float r=length(q);
  vec2 rel=hub.xz-rideCenter;
  float a=atan(q.y,q.x)+offset+3.*(atan(rel.y,rel.x)+.3);
  float u=fract(-a*.63661977);
  float streak=smoothstep(.0,.081,u)*(1.-smoothstep(.1,.79,u));
  float dist=r-2.85;
  if(mode==0)return color*streak*exp(-6.*dist*dist);
  // The leading pool sits under the car. Taper the reflected streak
  // behind it, with a narrower specular core on the polished deck.
  float head=exp(-22.*min(u,1.-u)*min(u,1.-u));
  float ribbon=exp(-18.*dist*dist);
  return color*((.77*streak+1.44*head)*exp(-2.5*dist*dist)+1.52*streak*ribbon);
}
uniform vec3 chairs[10];
vec3 chairLights(vec3 p){
  vec3 color=vec3(0.);
  const vec3 hues[5]=vec3[5](vec3(1.,.014,.15),vec3(.009,.76,1.),vec3(1.,.55,.038),vec3(.52,.061,1.),vec3(.019,1.,.42));
  for(int i=0;i<10;i++){
    vec3 delta=chairs[i]-p;
    float h=max(0.,delta.y);
    float r2=dot(delta.xz,delta.xz);
    float pool=exp(-r2/(.56+.22*h*h))/(1.+.31*h*h);
    color+=hues[i%5]*pool;
  }
  return color*(.09+1.18*swingPower);
}
#if defined(TOUR) && TOUR==1 && !defined(GALLERY)
#define SLEIGH_LIGHT
uniform vec3 auroraLight;
// A soft pool under each runner follows the real car transforms through
// banks and climbs. The pools broaden with height and overlap on the snow.
vec3 sleighLight(vec3 p,vec3 n,vec3 base){
  vec2 q=p.xz-trainPos.xz;
  float radius2=dot(q,q);
  if(radius2>324.)return vec3(0.);
  float sum=0.;
  for(int i=0;i<5;i++){
    vec3 d=coach[i]-p;
    float h=max(0.,d.y);
    float r2=dot(d.xz,d.xz);
    float footprint=5.2+.3*h*h;
    float cone=exp(-r2/footprint)*smoothstep(0.,.64,h);
    float incidence=max(0.,dot(n,d)*inversesqrt(r2+h*h+.16));
    sum+=cone*(.22+.78*incidence)*(i==0?1.72:1.)/(1.+.019*h*h);
  }
  sum*=1.-smoothstep(196.,324.,radius2);
  return auroraLight*sum*(base*vec3(.76,1.06,1.82)+.075)*1.48*(1.+.45*answerBoost);
}
#endif
#if defined(TOUR) && (TOUR==2 || TOUR==3)
uniform vec4 flashPos[6];
uniform vec3 flashFlux[6];
vec3 movingLight(vec3 p,vec3 n,vec3 base){
  vec3 c=vec3(0.);
  for(int i=0;i<6;i++){
    vec3 d=flashPos[i].xyz-p;
    float r2=dot(d,d);
    float a=max(0.,1.-r2*flashPos[i].w);
    float lambert=max(0.,dot(n,d)*inversesqrt(r2+.1));
    c+=flashFlux[i]*(a*a*(.14+.86*lambert));
  }
  return (base+.044)*c;
}
#endif
vec3 illuminate(vec3 p,vec3 n,vec3 v,vec3 base){
  if(bulbOnly)return pointLights(p,n,v,base);
  if(!lighting)return vec3(0.);
  float sweep=mode==0?.83:(clustered?.28:.41)+.145*cos(rideAngle*7.);
  vec3 c=field(p,n,v,base)*(winter?.59:1.55);
  #if defined(TOUR) && (TOUR==2 || TOUR==3)
  c+=movingLight(p,n,base);
  #endif
  if(power>0.)c+=sweep*power*(
    localLight(p,n,v,lamps[0],vec3(1.,.027,.18),base,34.)+
    localLight(p,n,v,lamps[1],vec3(.01,.73,1.),base,35.)+
    localLight(p,n,v,lamps[2],vec3(1.,.48,.016),base,32.));
  if(clustered)c+=pointLights(p,n,v,base);
  if(power>.01 && p.y<.4 && length(p.xz-rideCenter)<10.55)
    c+=power*(clustered?.19:.37)*(trail(p,lamps[0],0.,vec3(1.,.017,.28))+trail(p,lamps[1],2.094395,vec3(.008,.84,1.))+trail(p,lamps[2],4.18879,vec3(1.,.45,.013)));
  if(!clustered && !winter && !fairy && p.y<.34 && length(p.xz-swingCenter)<7.18)
    c+=chairLights(p);
  #ifdef SLEIGH_LIGHT
  c+=sleighLight(p,n,base);
  // Keep the amber headlamp. Let the running lights pulse in the colour
  // of the downlight instead of bleaching the snow on a correct answer.
  vec3 boostTint=auroraLight*.48;
  #else
  vec3 boostTint=vec3(1.,.65,.12);
  #endif
  if(winter && length(p-trainPos)<10.) c+=.99*windowLight(p,n)*base;
  c+=localLight(p,n,v,lamps[3],vec3(1.,.48,.116),base,winter?2.92:2.3);
  if(answerBoost>0. && length(p-trainPos)<12.){
    c+=answerBoost*localLight(p,n,v,lamps[3],boostTint,base,28.);
    #ifndef SLEIGH_LIGHT
    c+=answerBoost*windowLight(p,n)*base*6.;
    #endif
  }

  for(int i=0;i<3;i++){
    if(i>0&&winter)break;
    vec3 path=p-spotPos[i];
    float a=dot(path,spotDir[i]);
    vec3 delta=path-a*spotDir[i];
    float radius=i==0?.18+.346*a:.25+.191*a;
    float falloff=1.-smoothstep(0.,radius*radius,dot(delta,delta));
    float gain=falloff*smoothstep(0.,.32,a)*(1.-smoothstep(1.,i==0?10.:19.,a));
    if(i==0&&gain>0.&&quality>0)gain*=lampVisibility(p+.018*n);
    if(gain<=0.)continue;
    if(i>0){
      // A rotating cutout in the two show lights produces a scalloped
      // edge, and breaks the colour across objects as they cross the beam.
      float theta=atan(delta.z,delta.x);
      float contour=.80+.18*cos(5.*theta+cycle*37.699);
      gain*=.32+.68*(1.-smoothstep(.25*contour,.94*contour,dot(delta,delta)/(radius*radius)));
    }
    c+=gain*spotColor[i]*(i==0?5.6:3.9)*(base*(.2+max(0.,dot(n,-spotDir[i])))+.18);
  }
  return c;
}
vec3 snowSurface(vec3 world,vec3 v,vec3 normal,float sun,vec4 lightmap,vec4 traced){
    vec2 a=world.xz+surfaceOrigin;
    vec3 received=traced.rgb*traced.rgb;
    // Small wind ripples, grain and occasional sharp glints in the snow.
    vec2 slope=.047*vec2(sin(2.3*a.x+a.y*.3)+.56*sin(a.y*3.7),cos(1.6*a.y+.54*a.x));
    float flake=hash(floor(a*39.));
    vec3 n=normalize(normal+vec3(slope.x+.034*(flake-.5),0.,slope.y));
    vec3 moon=vec3(.038,.066,.153)+sun*vec3(.065,.106,.218);
    vec3 spill=illuminate(world,n,v,vec3(.53,.401,.279));
    #if defined(TOUR) && TOUR==1
    // Two overlapping sash projections can switch on at different times.
    vec4 panes=texture2D(windowMap,surfaceUV(world.xz));
    float warm=dot(panes.rb,vec2(switchOn(panes.g*1020.),switchOn(panes.a*1020.)));
    lightmap.rgb+=warm*vec3(1.,.407,.085);
    #endif
    if(bulbOnly)return spill*.83*mix(.28,1.,lightmap.a)*mix(.3,1.,traced.a);
    if(mode==0){
      if(lighting)spill+=lightmap.rgb*vec3(2.24,1.89,1.38);
    }else{
      moon*=vec3(.61,.64,.76);
      spill=spill*.83+lightmap.rgb*vec3(1.93,1.51,1.07)+received*vec3(1.57,1.28,1.);
    }
    #if defined(TOUR) && TOUR==1
    if(moonlitActive){
      moon=moonlitSky(world+vec3(surfaceOrigin.x,0.,surfaceOrigin.y),n,sun,cycle);
      spill*=moonlitLamps;
    }
    #endif
    float grain=1.+.057*(flake-.5)+.38*slope.y;
    vec3 col=grain*(ambient*moon+spill)*mix(.28,1.,lightmap.a);
    col+=smoothstep(.991,1.,flake)*(.075*ambient+spill*.154)*sun;
    if(mode!=0){
      col*=mix(.3,1.,traced.a);
      col+=indirect(world,vec3(0,1,0),vec3(.83,.85,.94),true);
    }
    return col;
}
vec3 fogged(vec3 rgb,vec3 p){
  if(bulbOnly)return rgb;
  #if defined(TOUR) && TOUR==1
  if(moonlitActive)return moonlitHaze(rgb,p,ambient);
  #endif
  #if defined(TOUR) && TOUR==3
  float mist=1.-smoothstep(-55.,-10.,p.z);
  vec3 dawn=mix(vec3(.26,.38,.64),vec3(1.09,.51,.84),smoothstep(-1.,22.,p.y));
  return mix(rgb,dawn*ambient,.92*mist*mist);
  #endif
  float haze=1.-smoothstep(-55.,-23.,p.z);
  return mix(rgb,ambient*(winter?vec3(.054,.099,.214):vec3(.048,.021,.074)),haze*.92);
}
`
// Store the nearest visible surface before running the long light loops.
export const geometry=driveLight+/* glsl */`
in vec3 world,N,albedo,emission;
uniform vec2 surfaceOrigin;
vec3 underIce(){
  vec2 local=world.xz+surfaceOrigin-vec2(${skating.x},${skating.z});
  vec2 q=local/vec2(3.92,3.19);
  float a=cycle*6.2831853;
  // Drifting bands beneath the frost, deepest blue at the centre.
  float r=length(q);
  float bend=sin(q.x*5.+2.*a)+.4*sin(q.y*7.-q.x*4.+a);
  float ray=sin(q.y*9.+q.x*3.+bend+a);
  float rim=smoothstep(.68,1.,r);
  vec3 c=mix(vec3(.008,.079,.49),vec3(.014,.48,1.35),.18+.13*ray+.57*r);
  c+=vec3(.046,.62,.91)*(rim+.19*pow(.5+.5*ray,5.));
  // Fade a pair of luminous skate tracks in angular distance behind the blades.
  vec2 path=local/vec2(${skating.rx},${skating.rz});
  float d=abs(length(path)-1.);
  float angle=villageDistance*${skating.rate}-atan(path.x,path.y);
  float age=min(mod(angle,6.2831853),mod(angle+${skating.offset},6.2831853));
  float trail=(1.-smoothstep(.0,1.94,age))*(1.-smoothstep(.0,.046,d));
  float glint=sin(dot(floor(local*11.),vec2(2.87,7.91))+a*11.);
  return c+vec3(.34,.97,1.28)*(.86*trail+.21*smoothstep(.986,1.,glint));
}
#ifdef COMPACT
layout(location=0) out vec4 surface;
#else
layout(location=0) out vec2 surface;
#endif
layout(location=1) out vec4 colour;
void main(){
  vec3 n=normalize(N);
  n/=abs(n.x)+abs(n.y)+abs(n.z);
  if(n.z<0.)n.xy=(1.-abs(n.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),n.xy));
  // Two 10-bit octahedral coordinates and a 4-bit zone fit exactly in
  // one float. Reserve zero for background and keep full depth precision.
  vec3 pigment=albedo;
  if(emission.z==4.&&emission.y==icePhase)pigment=underIce();
  uvec2 oct=uvec2(round((n.xy*.5+.5)*1023.));
  uint packedNormal=oct.x|(oct.y<<10u)|((uint(round(emission.z))+1u)<<20u);
  #ifdef COMPACT
  // Store the same 24 normal/zone bits in RGB8. Log emission keeps the
  // dark starts of bulb chases and the high peaks of the star in range.
  uvec3 bytes=uvec3(packedNormal,packedNormal>>8u,packedNormal>>16u)&255u;
  surface=vec4(vec3(bytes)/255.,log2(1.+intensity(world,emission))/8.);
  colour=vec4(pigment,1.);
  #else
  surface=vec2(float(packedNormal),gl_FragCoord.z);
  colour=vec4(pigment,intensity(world,emission));
  #endif
}`
export const paint = shading + /* glsl */`
${readSurfaces}
uniform mat4 viewToWorld,lightVP;
uniform float aspect,fov;
varying vec2 st;
void main(){
  ivec2 pixel=ivec2(gl_FragCoord.xy);
  vec4 packedSurface=texelFetch(surfaces,pixel,0);
  float z;
  uint bits=readSurface(packedSurface,pixel,z);
  if(bits==0u)discard;
  gl_FragDepth=z;
  float d=2300./(230.-z*220.);
  vec3 ray=mat3(viewToWorld)*vec3((st-.5)*vec2(aspect,1.)*fov,-1.);
  vec3 world=cameraPosition+d*ray;
  vec3 lightCoord=(lightVP*vec4(world,1.)).xyz*.5+.5;
  vec4 colour=texelFetch(colours,pixel,0);
  #ifdef COMPACT
  colour.a=exp2(8.*packedSurface.w)-1.;
  #endif
  vec3 albedo=colour.rgb;
  float zone=float((bits>>20u)-1u);
  vec3 n=surfaceNormal(bits);
  vec3 v=-normalize(ray);
  float fres=pow(1.-max(dot(n,v),0.),3.);
  float light=visibility(lightCoord+n*.00076,world+n*.045);
  if(mode!=0 && winter && zone==5.){
    vec2 uv=surfaceUV(world.xz);
    vec3 surface=snowSurface(world,v,mix(vec3(0,1,0),n,.68),light,texture2D(baked,uv),groundTransport(uv));
    gl_FragColor=vec4(fogged(surface,world),1.);
    return;
  }
  if(bulbOnly){
    gl_FragColor=vec4(colour.a>=.5?vec3(0.):.74*pointLights(world,n,v,albedo),1.);
    return;
  }
  vec3 sky=mix(vec3(.067,.033,.155),vec3(.264,.32,.608),.5+.5*n.y);
  vec3 base=albedo*(sky+vec3(.98,.82,.69)*light*max(0.,dot(n,key)));
  vec3 r=reflect(-v,n);
  vec3 spec=vec3(1.,.88,.69)*light*pow(max(dot(r,key),0.),50.)*.78;
  spec+=vec3(.24,.59,1.)*pow(max(dot(r,normalize(vec3(-.73,.49,-.56))),0.),16.);
  spec+=vec3(1.,.079,.32)*pow(max(dot(r,normalize(vec3(.82,.22,-.65))),0.),16.)*.66;
  float fill=zone==9.?.34+.46*swingPower:zone==2.?.71:(zone>=3.?.29+.112*power:.318);
  if(zone>=10.)fill=.33+.25*rideGain(zone);
  vec3 col=base*fill*vec3(.69,.76,1.23)
    +spec*(.06+fill*.52)+fres*vec3(.071,.087,.21)*(.58+n.y*.36);
  if(winter){
    // A cool key on the snow and diffuse light reflected up from the ground.
    vec3 cool=vec3(.052,.097,.209)*(.66+.34*n.y);
    cool+=vec3(.087,.129,.223)*light*max(0.,dot(n,key));
    col=albedo*(cool+vec3(.053,.08,.14)*max(0.,-n.y))+.24*spec+vec3(.029,.065,.12)*fres;
  }
  #if defined(TOUR) && TOUR==1
  if(moonlitActive){
    vec3 skyLight=moonlitSky(world+vec3(surfaceOrigin.x,0.,surfaceOrigin.y),n,light,cycle);
    col=albedo*skyLight+moonlitRim*fres*(.36+.64*light)+.21*spec;
  }
  #endif
  #if defined(TOUR) && TOUR==3
  // Peach sunlight, cool shade and a lavender rim along the canopy.
  vec3 shade=mix(vec3(.38,.26,.73),vec3(.63,.84,1.29),.5+.5*n.y);
  vec3 dawn=vec3(1.98,1.36,.82)*max(0.,dot(n,key))*light;
  col=albedo*(shade+dawn)+.46*spec+fres*vec3(.4,.26,.54)*(.55+.45*n.y);
  #endif
  // Scale the sky, moon, rim and studio highlights in linear space before
  // local lamps, traced light, reflections and emissive materials are added.
  col*=ambient;
  if(winter&&zone==7.){
    // Warm the near side of the deer with the light from the traces.
    // A cool rim keeps their ears and antlers distinct against the sky.
    col+=albedo*(vec3(.37,.225,.11)*(.66+.34*n.z)+vec3(.4,.38,.39)*max(0.,dot(n,key)));
    col+=vec3(.13,.34,.48)*fres*(.6+.4*n.y);
  }
  if(winter&&lighting&&mode==0){
    vec3 bounce=texture2D(baked,surfaceUV(world.xz)).rgb;
    col+=1.4*bounce*albedo*exp(-world.y*.57);
  }
  if(mode!=0){
    // The baseline carries a uniform tint into every shadow. Let geometry
    // control the sky contribution and reserve that range for traced light.
    float access=groundTransport(surfaceUV(world.xz)).a;
    // Upward-facing snowdrifts must not inherit their own ground shadows.
    access=mix(access,1.,smoothstep(.38,.91,n.y));
    col*=mix(.56,.91,light)*mix(.52,1.,mix(access,1.,smoothstep(0.,3.,world.y)));
    col+=indirect(world,n,albedo,false);
  }
  vec3 lampsHere=.74*illuminate(world,n,v,albedo);
  #if defined(TOUR) && TOUR==1
  if(moonlitActive)lampsHere*=moonlitLamps;
  #endif
  #if defined(TOUR) && TOUR==3
  // Preserve the colour of the petals where many small lamps overlap.
  if(zone==8.)lampsHere*=.54/(1.+.46*max(lampsHere.r,max(lampsHere.g,lampsHere.b)));
  #endif
  col+=lampsHere;

  if(zone==3. && power>0. && world.y>.265 && world.y<.288){
    vec2 rel=world.xz-rideCenter;
    float radial=length(rel);
    float stripes=.5+.5*sin(12.*atan(rel.y,rel.x)+travel*.61+radial*.8);
    col+=power*.052*pow(stripes,4.)*vec3(.31,.38,1.);
  }
  col+=colour.a*(albedo+.009);
  gl_FragColor=vec4(fogged(col,world),1.);
}`

// The wet midway reflects points of light, with a faint contribution from
// their surroundings. The reflection is heavily filtered on the ground.
export const reflected=driveLight+sampleField+/* glsl */`
varying vec3 world,N,albedo,emission;
uniform float ambient;
void main(){
  vec3 n=normalize(N);
  vec3 c=albedo*(ambient*.14)+intensity(world,emission)*(albedo+.009);
  c+=field(world,n,normalize(cameraPosition-world),albedo);
  gl_FragColor=vec4(c,1.);
}`
export const fullscreen=/* glsl */`
varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`

const starField=noise+/* glsl */`
float star(vec2 p,float scale){
  vec2 grid=p*scale;
  vec2 i=floor(grid);
  float seed=hash(i);
  vec2 d=abs(fract(grid)-.25-.5*vec2(hash(i+1.),hash(i-1.)));
  float r=.016+.045*seed*seed;
  float point=1.-smoothstep(r*.12,r,length(d));
  float rays=1.-smoothstep(.01,.018,d.x*d.y*8.+.1*(d.x+d.y));
  return step(.56,seed)*(point+step(.947,seed)*rays)*(.72+.28*sin(seed*176.+travel*.4712389));
}
`
export const sky = /* glsl */`
varying vec2 st;
uniform float travel, power, aspect, fov, tilt, ambient;
uniform bool winter,bonfire;
`+starField+/* glsl */`
void main(){
  vec2 uv=(st-.5)*vec2(aspect,1.);
  vec2 p=uv*fov+vec2(.019*sin(travel*.078539816),-tilt);
  vec3 col=mix(vec3(.058,.018,.124),vec3(.029,.012,.112),smoothstep(-.25,.085,p.y));
  col=mix(col,vec3(.008,.009,.062),smoothstep(.055,.24,p.y));
  col*=ambient;
  col+=vec3(.57,.73,1.)*star(p,24.)+vec3(.9,.44,.52)*star(p+33.,41.)*.42;
  vec2 q=uv-vec2(.34*aspect,.335);
  float moon=1.-smoothstep(.056,.057,length(q));
  moon*=smoothstep(.05,.051,length(q-vec2(.021,.019)));
  if(!bonfire)col+=vec3(1.,.68,.29)*(moon*3.+.18*exp(-length(q)*14.));
  if(!winter&&!bonfire)for(int i=0;i<4;i++){
    float side=mod(float(i),2.)*2.-1.;
    float a=side*(.39+.12*sin(travel*.15708+float(i)*2.4));
    float beam=abs(uv.x-side*(.37+floor(float(i)/2.)*.105)+a*(uv.y+.22));
    float b=1.-smoothstep(.001,.009+.084*max(.0,uv.y+.22),beam);
    col+=mix(vec3(.043,.14,.39),vec3(.36,.037,.18),step(1.5,float(i)))*b*(1.-smoothstep(.04,.48,uv.y))*(.35+power);
  }
  gl_FragColor=vec4(col,1.);
}`
// Draw behind the village as the camera pitches up. Reconstruct where
// each ray meets the snow to feather the horizon beyond the last pines.
export const northernLights=/* glsl */`
varying vec2 st;
uniform mat4 viewToWorld;
uniform float aspect,fov,travel,flightX,ambient,lanternSky;
uniform bool bonfire;
`+starField+/* glsl */`
void main(){
  vec2 uv=(st-.5)*vec2(aspect,1.);
  vec3 ray=mat3(viewToWorld)*vec3(uv*fov,-1.);
  if(lanternSky>0.){
    float depth=cameraPosition.y/max(.001,-ray.y);
    float edge=smoothstep(121.,181.,depth)*smoothstep(.0,.38,lanternSky);
    // At the lake the opposite bank is still visible behind the
    // fireworks. Keep the stars above the tree line as the camera turns.
    if(bonfire)edge*=smoothstep(.28,.5,st.y)*smoothstep(-.32,-.095,ray.y);
    if(edge<=0.)discard;
    vec2 p=vec2(uv.x,ray.y);
    vec3 night=mix(vec3(.087,.069,.173),vec3(.009,.006,.056),smoothstep(-.29,.04,p.y));
    night*=.61+ambient;
    night+=vec3(.68,.74,1.)*(star(p,15.)+.48*star(p+6.,22.));
    vec2 q=uv-vec2(.311*aspect,.361);
    float moon=(1.-smoothstep(.058,.06,length(q)))*smoothstep(.044,.046,length(q-vec2(.026,.021)));
    night+=vec3(1.,.72,.34)*(moon*2.7+.135*exp(-length(q)*11.));
    gl_FragColor=vec4(night,edge);
    return;
  }
  float z=cameraPosition.z-ray.z*cameraPosition.y/min(-.001,ray.y);
  float edge=smoothstep(31.,56.,-z)*(1.-smoothstep(39.,56.,abs(flightX)));
  if(edge<=0.)discard;
  vec2 p=vec2(uv.x+.004*flightX,ray.y*.8);
  vec3 color=mix(vec3(.047,.059,.148),vec3(.009,.007,.058),smoothstep(-.39,-.04,p.y));
  color*=.65+ambient;
  for(int i=0;i<3;i++){
    float layer=float(i);
    float x=p.x+layer*.17+.0018*flightX;
    float wave=.057*sin(x*5.+layer)+.019*sin(x*13.+.034*flightX)+.009*cos(24.*x);
    float h=p.y+.19-.043*layer-wave;
    float curtain=smoothstep(-.021,.011,h)*exp(-max(h,0.)*(17.+layer*3.));
    float folds=.72+.21*sin(89.*x+wave*30.)+.07*cos(218.*x+wave*17.);
    vec3 tint=mix(vec3(.009,.39,.265),vec3(.177,.025,.42),.5*layer);
    color+=tint*folds*curtain*(.42+.32*sin(5.*x+layer*2.));
  }
  vec2 dome=vec2(p.x,(ray.y+.19)/fov);
  color+=vec3(.95,.88,1.)*star(dome,10.)+vec3(.52,.78,1.)*star(dome+13.,16.)*.68;
  vec2 q=dome-vec2(.506,.237);
  float moon=(1.-smoothstep(.084,.086,length(q)))*smoothstep(.074,.077,length(q-vec2(.033,.026)));
  color+=vec3(1.,.76,.39)*(moon*3.6+.24*exp(-length(q)*13.));
  gl_FragColor=vec4(color,edge);
}`
export const floorV=/* glsl */`
uniform mat4 lightVP;
varying vec3 world,lightCoord;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz; lightCoord=(lightVP*p).xyz*.5+.5;
  gl_Position=projectionMatrix*viewMatrix*p;
}`
export const floorF=shading+/* glsl */`
uniform vec2 size;
uniform sampler2D mirror,pavement;
${enchantedIce}
varying vec3 world,lightCoord;
// Snow gets packed down on the stone setts. The pale lip left by
// shovelling catches exactly the same window projections as the lane.
vec3 snowLane(vec3 snow,vec2 p,vec2 uv){
  float edge=texture2D(pavement,uv).r;
  if(edge<.08)return snow;
  float drift=.041*sin(3.1*p.x+2.4*p.y)+.02*sin(8.*p.y-4.7*p.x);
  edge+=drift;
  vec2 tile=p*vec2(1.28,2.23);
  tile.x+=.5*mod(floor(tile.y),2.);
  float variance=hash(floor(tile));
  vec2 seam=abs(fract(tile)-.5);
  float mortar=smoothstep(.37,.5,max(seam.x,seam.y));
  vec3 slates=vec3(.77,.65,.59)*(.8+.32*variance-.23*mortar);
  // Radial brass and pale granite bands around the clock.
  float r=length(p-vec2(12.,-1.));
  float band=1.-smoothstep(.055,.14,min(abs(r-5.22),abs(r-5.64)));
  slates=mix(slates,vec3(1.67,1.23,.79),band);
  float bank=1.-smoothstep(.045,.22,abs(edge-.33));
  float cut=1.-smoothstep(.01,.09,abs(edge-.503));
  return snow*mix(vec3(1.+.63*bank-.29*cut),slates,smoothstep(.49,.65,edge-.055*variance));
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 a=world.xz;
  vec3 v=normalize(cameraPosition-world);
  vec4 lightmap=texture2D(baked,surfaceUV(a));
  float sun=visibility(lightCoord,world);
  vec3 col;
  vec2 lightUV=surfaceUV(a);
  vec4 traced=groundTransport(lightUV);
  vec3 received=traced.rgb*traced.rgb;
  if(winter){
    col=snowSurface(world,v,vec3(0,1,0),sun,lightmap,traced);
    if(tour)col=caveFloor(snowLane(col,a+surfaceOrigin,lightUV),a+surfaceOrigin,uv,v);
  }else{
    float ripple=hash(floor((a+surfaceOrigin)*vec2(4.,32.)));
    vec2 q=vec2(1.-uv.x,uv.y)+vec2(.003,.014)*(ripple-.5);
    vec3 reflected=vec3(0.);
    if(quality==2){
    reflected=texture2D(mirror,q).rgb*.4;
    for(int i=1;i<=3;i++){
      vec2 d=vec2(.001,.004)*float(i);
      reflected+=.1*(texture2D(mirror,q+d).rgb+texture2D(mirror,q-d).rgb);
    }
    }
    vec3 base=vec3(.061,.029,.102);
    if(tour){
      float edge=texture2D(pavement,lightUV).r;
      vec2 brick=(a+surfaceOrigin)*vec2(1.1,1.9);
      brick.x+=.5*mod(floor(brick.y),2.);
      vec2 seam=abs(fract(brick)-.5);
      float grout=smoothstep(.41,.5,max(seam.x,seam.y));
      vec3 stone=vec3(.23,.13,.19)*(.94+.13*hash(floor(brick))-.18*grout);
      float rim=1.-smoothstep(.025,.085,abs(edge-.53));
      base=mix(vec3(.027,.052,.077),stone,smoothstep(.4,.51,edge));
      base+=vec3(.35,.21,.09)*(rim+.38*(1.-smoothstep(.01,.06,abs(edge-.72))));
    }
    #if defined(TOUR) && TOUR==2
    float pond=1.-smoothstep(.97,1.035,length((a+surfaceOrigin-vec2(18.,22.))/vec2(19.,8.5)));
    base=mix(base*vec3(.85,.74,.91),vec3(.021,.102,.158),pond);
    #endif
    #if defined(TOUR) && TOUR==3
    vec2 meadow=a+surfaceOrigin;
    float shade=.5+.24*sin(meadow.x*.48+sin(meadow.y*.46))+.26*cos(meadow.y*.56);
    vec3 grass=mix(vec3(.067,.197,.37),vec3(.16,.57,.33),shade);
    float path=texture2D(pavement,lightUV).r;
    base=mix(grass,vec3(.74,.396,.291),smoothstep(.38,.62,path+.08*sin(meadow.y*4.)));
    float canopy=sin(dot(meadow,vec2(.34,.49)))+.55*cos(dot(meadow,vec2(1.15,1.38)));
    base*=.94+.12*hash(floor(meadow*6.));
    base+=vec3(.27,.23,.079)*smoothstep(.27,1.4,canopy);
    float radius=length((meadow-vec2(${pond.x}.,${pond.z}.))/vec2(${pond.rx}.,${pond.rz}.));
    float pool=1.-smoothstep(.98,1.013,radius);
    base=mix(base,vec3(.017,.28,.51),pool);
    #endif
    if(bulbOnly){
      gl_FragColor=vec4(.82*pointLights(world,vec3(0,1,0),v,base*1.94)*mix(.34,1.,lightmap.a)*mix(.3,1.,traced.a),1.);
      return;
    }
    col=ambient*base*(.51+.49*sun)+illuminate(world,vec3(0,1,0),v,base*1.94);
    if(mode!=0)col=col*.82+received*vec3(.83,.67,.96);
    if(endless)col+=lightmap.rgb*.58;
    #if defined(TOUR) && TOUR==2
    col+=pond*(.53*reflected+vec3(.012,.043,.087))*(.64+.6*ripple);
    #endif
    #if defined(TOUR) && TOUR==3
    float wave=sin(39.*radius-cycle*37.699+sin(2.*meadow.x)+.48*ripple);
    float foam=smoothstep(.52,.98,radius)*(.55+.45*wave);
    col+=pool*(.81*reflected+vec3(.016,.135,.195)*(.73+1.78*foam))*(.57+.74*ripple);
    col+=vec3(.07,.34,.21)*(1.-smoothstep(.0,.052,abs(1.-radius)));
    #endif
    col+=reflected*(.019+.063*pow(1.-v.y,3.))*(.74+.26*ripple);
    // Stretched highlights of the two footlights on the wet paving.
    // Evaluate at ground resolution, using the existing cobble roughness.
    if(waltzerGain>0.&&lighting){
      for(int i=1;i<=2;i++){
        vec2 q=a-spotPos[i].xz;
        q.x-=q.y*v.x/v.z+.33*(ripple-.5);
        vec2 streak=vec2(q.x*1.7,(q.y-3.6)*.34);
        col+=spotColor[i]*(.025+.16*ripple*ripple)*exp(-dot(streak,streak));
      }
    }
    col*=mix(.34,1.,lightmap.a);
    if(mode!=0){
      col*=mix(.3,1.,traced.a);
      col+=indirect(world,vec3(0,1,0),vec3(.31,.16,.39),true);
    }
  }
  gl_FragColor=vec4(fogged(col,world),1.);
}`
export const down=/* glsl */`
varying vec2 st;
uniform sampler2D src;
uniform vec2 stepUV;
uniform bool first;
void main(){
  vec2 d=stepUV*.67;
  vec3 a=(texture2D(src,st+d).rgb+texture2D(src,st-d).rgb+texture2D(src,st+vec2(d.x,-d.y)).rgb+texture2D(src,st+vec2(-d.x,d.y)).rgb)*.25;
  float m=max(a.r,max(a.g,a.b));
  if(first)a*=smoothstep(.68,1.62,m);
  gl_FragColor=vec4(a,1.);
}`
export const composite=moonGrade+/* glsl */`
varying vec2 st;
uniform float passage;
uniform sampler2D src,lensColor,scattering,b1,b2,b3,b4,b5;
uniform bool bulbOnly;
void main(){
  vec4 blurred=texture2D(lensColor,st);
  vec3 c=mix(texture2D(src,st).rgb,blurred.rgb,blurred.a)+texture2D(scattering,st).rgb;
  #ifndef COMPACT
  vec3 glow=texture2D(b1,st).rgb*.25+texture2D(b2,st).rgb*.18+texture2D(b3,st).rgb*.21+texture2D(b4,st).rgb*.255+texture2D(b5,st).rgb*.315;
  c+=glow*.31;
  #endif
  c*=texture2D(scattering,st).a;
  if(bulbOnly)c=texture2D(src,st).rgb;
  if(moonlitActive&&!bulbOnly)c=moonlitGrade(c,texture2D(scattering,st).rgb,st);
  c*= .86-.57*dot(st-.5,st-.5);
  c=max(c-.003,vec3(0.));
  c=(c*(2.1*c+.078))/(c*(2.07*c+.79)+.202);
  vec3 display=pow(clamp(c,0.,1.),vec3(.4545));
  float iris=smoothstep(0.,1.,passage*1.68-length(st-.5)*.96);
  gl_FragColor=vec4(mix(vec3(.038,.026,.092),display,iris),1.);
}`
