import type {Look} from './study/looks.ts'

// 'lit' uses the renderer's directional visibility test. Keep its direction
// consistent with the compiled shadow map. Vary the sky fill independently
// of moon exposure and the light coming through the windows.
export const moonSurface=/* glsl */`
uniform bool moonlitActive;
uniform vec3 moonlitFill,moonKey,moonlitRim,moonlitLamps;
uniform vec4 moonlitMist;
uniform int moonlitWeather;
vec3 moonlitSky(vec3 p,vec3 n,float lit,float cycleTime){
  float incidence=max(0.,dot(n,vec3(.473,.675,.568)));
  vec3 direct=moonKey*lit*incidence*1.47;
  vec3 ambientSky=moonlitFill*(.59+.41*n.y);
  #ifdef GALLERY
  vec2 q=p.xz-p.y*vec2(.7,.84);
  float t=6.2831853*cycleTime;
  if(moonlitWeather==1){
    float band=.5+.5*sin(.31*q.x+.098*q.y+t+1.1*sin(.29*q.y-t));
    direct=mix(direct*vec3(.81,.55,1.43),direct*vec3(.54,1.78,1.12),band*band);
    ambientSky+=vec3(.001,.087,.018)*band;
  }else if(moonlitWeather==2){
    float cloud=sin(dot(q,vec2(.162,.107))+t)+.54*cos(.34*q.y-.24*q.x+t);
    direct*=.18+1.54*smoothstep(-.98,1.31,cloud);
  }else if(moonlitWeather==3){
    float band=dot(q,vec2(.55,-.28))+.38*sin(t);
    direct*=.34+1.45*pow(.5+.5*cos(band+.75*sin(band*.52)),3.);
  }
  #endif
  return ambientSky+direct;
}
vec3 moonlitHaze(vec3 c,vec3 p,float skyLevel){
  float back=smoothstep(10.,54.,-p.z);
  float valley=exp(-max(0.,p.y)*.35)*smoothstep(0.,34.,-p.z);
  return mix(c,moonlitMist.rgb*(skyLevel/.35),min(.94,moonlitMist.a*(.82*back+.2*valley)));
}
`
export const moonGrade=/* glsl */`
uniform bool moonlitActive;
uniform vec4 moonlitTone;
vec3 moonlitGrade(vec3 c,vec3 glow,vec2 uv){
  c=max(vec3(0.),c+glow*(moonlitTone.y-1.));
  float luma=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(luma),c,moonlitTone.z);
  return max(vec3(0.),c)*moonlitTone.x*(1.-moonlitTone.w*dot(uv-.5,uv-.5));
}
`

export function moonlight(){
  const uniforms={
    moonlitActive:{value:false},moonlitWeather:{value:0},
    moonlitFill:{value:[0,0,0]},moonKey:{value:[0,0,0]},moonlitRim:{value:[0,0,0]},
    moonlitLamps:{value:[1,1,1]},moonlitMist:{value:[0,0,0,0]},moonlitTone:{value:[1,1,1,0]}
  }
  let selected:Look|undefined
  function select(look?:Look){
    if(selected===look)return
    selected=look
    uniforms.moonlitActive.value=!!look
    if(!look)return
    uniforms.moonlitFill.value=[...look.sky]
    uniforms.moonKey.value=[...look.moon]
    uniforms.moonlitRim.value=[...look.rim]
    uniforms.moonlitLamps.value=[...look.lamps]
    uniforms.moonlitMist.value=[...look.mist]
    uniforms.moonlitTone.value=[...look.grade]
    uniforms.moonlitWeather.value=look.id==='aurora'?1:look.id==='lantern'?2:look.id==='starlight'?3:0
  }
  return {uniforms,select}
}
