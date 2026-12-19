import type {Look} from './looks.ts'
import {createRenderer,type LightingStudy} from '../renderer.ts'
import {loadTourLighting} from '../tour-light.ts'
import {tourStats} from '../journey.ts'
import {makeFir} from './trees.ts'

// 'lit' uses the renderer's directional visibility test. Keep its direction
// consistent with the compiled shadow map. Vary the sky fill independently
// of moon exposure and the light coming through the windows.
const surface=/* glsl */`
#define WINTER_STUDY
uniform bool studyActive;
uniform vec3 studyFill,studyMoon,studyRim,studyLamps;
uniform vec4 studyMist;
uniform int studyWeather;
vec3 studySky(vec3 p,vec3 n,float lit,float cycleTime){
  vec2 q=p.xz-p.y*vec2(.7,.84);
  float t=6.2831853*cycleTime;
  float incidence=max(0.,dot(n,vec3(.473,.675,.568)));
  vec3 direct=studyMoon*lit*incidence*1.47;
  vec3 ambientSky=studyFill*(.59+.41*n.y);
  if(studyWeather==1){
    float band=.5+.5*sin(.31*q.x+.098*q.y+t+1.1*sin(.29*q.y-t));
    direct=mix(direct*vec3(.81,.55,1.43),direct*vec3(.54,1.78,1.12),band*band);
    ambientSky+=vec3(.001,.087,.018)*band;
  }else if(studyWeather==2){
    float cloud=sin(dot(q,vec2(.162,.107))+t)+.54*cos(.34*q.y-.24*q.x+t);
    direct*=.18+1.54*smoothstep(-.98,1.31,cloud);
  }else if(studyWeather==3){
    float band=dot(q,vec2(.55,-.28))+.38*sin(t);
    direct*=.34+1.45*pow(.5+.5*cos(band+.75*sin(band*.52)),3.);
  }
  return ambientSky+direct;
}
vec3 studyHaze(vec3 c,vec3 p){
  float back=smoothstep(10.,54.,-p.z);
  float valley=exp(-max(0.,p.y)*.35)*smoothstep(0.,34.,-p.z);
  return mix(c,studyMist.rgb,min(.94,studyMist.a*(.82*back+.2*valley)));
}
`
const grade=/* glsl */`
#define WINTER_STUDY
uniform bool studyActive;
uniform vec4 studyTone;
vec3 studyGrade(vec3 c,vec3 glow,vec2 uv){
  c=max(vec3(0.),c+glow*(studyTone.y-1.));
  float luma=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(luma),c,studyTone.z);
  return max(vec3(0.),c)*studyTone.x*(1.-studyTone.w*dot(uv-.5,uv-.5));
}
`

export async function preview(canvas:HTMLCanvasElement){
  const uniforms={
    studyActive:{value:false},studyWeather:{value:0},
    studyFill:{value:[0,0,0]},studyMoon:{value:[0,0,0]},studyRim:{value:[0,0,0]},
    studyLamps:{value:[1,1,1]},studyMist:{value:[0,0,0,0]},studyTone:{value:[1,1,1,0]}
  }
  const study:LightingStudy={surface,grade,zoom:1,uniforms}
  const scene=createRenderer(canvas,true,study)
  scene.ambient.value=.35
  const compiled=await loadTourLighting(true,tourStats(true).length).catch(()=>undefined)
  let selected:Look|undefined
  function select(look?:Look){
    if(selected===look)return
    selected=look
    uniforms.studyActive.value=!!look
    study.decorate=look?makeFir(look):undefined
    if(!look)return
    uniforms.studyFill.value=[...look.sky]
    uniforms.studyMoon.value=[...look.moon]
    uniforms.studyRim.value=[...look.rim]
    uniforms.studyLamps.value=[...look.lamps]
    uniforms.studyMist.value=[...look.mist]
    uniforms.studyTone.value=[...look.grade]
    uniforms.studyWeather.value=look.id==='aurora'?1:look.id==='lantern'?2:look.id==='starlight'?3:0
  }
  function resize(zoom:number){
    study.zoom=zoom
    scene.resize()
  }
  function render(time:number){
    scene.render(time,true,2,undefined,undefined,2,true,compiled)
  }
  return {select,resize,render}
}
