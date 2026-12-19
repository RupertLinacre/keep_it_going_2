import * as T from 'three'
import {drive,tau,type Course} from './motion.ts'

// Each moving atlas holds 16 poses per row. Sampling is trilinear within
// each volume, followed by interpolation in linear radiance between poses.
export const atlasLayout={
  scenery:[160,24,112],
  train:[24*16,12*15,24],
  ride:[32*16,12*6,32],
} as const
type Size=readonly [number,number,number]
export function volume(data:Uint8Array,[w,h,d]:Size){
  const texture=new T.Data3DTexture(data,w,h,d)
  texture.minFilter=texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  return texture
}
const empty=volume(new Uint8Array(4),[1,1,1])
export async function loadTransport(snow:boolean){
  const name=snow?'lapland':'fairground'
  const url=snow?new URL('./gi/lapland.bin',import.meta.url):new URL('./gi/fairground.bin',import.meta.url)
  const response=await fetch(url)
  if(!response.ok||!response.body)throw Error('Missing '+name+' lighting')
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
  return unpackTransport(bytes,snow)
}
export function unpackTransport(bytes:Uint8Array,snow:boolean){
  for(let i=4;i<bytes.length;i++)bytes[i]+=bytes[i-4]
  let offset=0
  const take=(n:number)=>bytes.subarray(offset,(offset+=n))
  const atlas=(size:Size)=>volume(take(4*size[0]*size[1]*size[2]),size)
  const scenery=atlas(atlasLayout.scenery)
  function surface(){
    const tex=new T.DataTexture(take(640*448*4),640,448)
    tex.minFilter=tex.magFilter=T.LinearFilter
    tex.needsUpdate=true
    return tex
  }
  const sky=surface(),ground=surface()
  const train=atlas(atlasLayout.train)
  const ride=snow?empty:atlas(atlasLayout.ride)
  if(offset!==bytes.length)throw Error('Unexpected lighting volume size')
  return {scenery,sky,ground,train,ride}
}
export type Transport=Awaited<ReturnType<typeof loadTransport>>
export function transportUniforms(){
  return {
    mode:{value:0},sceneGI:{value:empty},trainGI:{value:empty},rideGI:{value:empty},
    floorBounce:{value:null as T.DataTexture|null}, skyAccess:{value:null as T.DataTexture|null},
    fromPose:{value:new T.Vector4()},toPose:{value:new T.Vector4()},
    tourTiles:{value:new T.Vector4()},tourBlend:{value:0},
    trainMix:{value:0},ridePose:{value:0},
  }
}
export function sampleTransport(u:ReturnType<typeof transportUniforms>,data:Transport,course:Course,d:number){
  u.sceneGI.value=data.scenery
  u.trainGI.value=data.train
  u.rideGI.value=data.ride
  u.skyAccess.value=data.sky
  u.floorBounce.value=data.ground
  const s=(d/course.length+1)%1*240
  const index=Math.floor(s)
  for(const i of [0,1]){
    const pose=(index+i)%240,p=course.point(pose*course.length/240)
    const target=i===0?u.fromPose:u.toPose
    target.value.set(p.x,p.y,p.z,pose)
  }
  u.trainMix.value=s-index
  u.ridePose.value=drive(d).angle/tau*96
}

export const transportShader=/* glsl */`
uniform highp sampler3D sceneGI,trainGI,rideGI;
uniform sampler2D skyAccess,floorBounce;
uniform vec4 fromPose,toPose;
uniform float trainMix,ridePose;
vec3 decodeProbe(vec4 packedLight,vec3 n){
  float vertical=(packedLight.a*255.-128.)/112.;
  return .5*packedLight.rgb*packedLight.rgb*max(.055,1.+1.7*n.y*vertical);
}
#ifdef TOUR
uniform vec4 tourTiles;
uniform float tourBlend;
// The 2D atlas holds incident bounce on the ground and sky visibility.
// Keep the existing direct projections and twinkling bulbs separate.
vec4 groundTransport(vec2 uv){
  if(tourBlend==0.)return vec4(0.,0.,0.,1.);
  vec2 edge=abs(uv-.5);
  float gain=tourBlend*(1.-smoothstep(.48,.5,max(edge.x,edge.y)));
  vec4 light=texture2D(skyAccess,uv);
  return vec4(light.rgb*sqrt(gain)*.68,mix(1.,light.a,gain*.82));
}
vec3 indirect(vec3 p,vec3 n,vec3 base,bool surface){
  if(tourBlend==0.)return vec3(0.);
  vec3 q=p+n*.21;
  vec3 bounce=vec3(0.);
  if(!surface && quality>0){
    vec3 uv=vec3(surfaceUV(q.xz),q.y/20.).xzy;
    vec3 edge=abs(uv-.5);
    float fade=1.-smoothstep(.46,.5,max(max(edge.x,edge.z),uv.y-.5));
    bounce=decodeProbe(texture(sceneGI,uv),n)*fade*(winter?2.1:3.);
  }
  // Reproject both poses around the actual middle car so the spill
  // follows it continuously between samples, even through a loop.
  vec3 local=(q-trainPos)/vec3(18.,9.,18.);
  vec3 edge=abs(local);
  float dist=max(max(edge.x,edge.y),edge.z);
  if(dist<.43){
    vec3 inv=vec3(16.,8.,16.)/vec3(textureSize(trainGI,0));
    vec3 uv=local+.5;
    vec3 a=decodeProbe(texture(trainGI,(uv+vec3(tourTiles.xy,0.))*inv),n);
    vec3 b=decodeProbe(texture(trainGI,(uv+vec3(tourTiles.zw,0.))*inv),n);
    // The boost pulse follows a correct answer independently of distance.
    bounce+=mix(a,b,trainMix)*(1.-smoothstep(.29,.43,dist))*(5.+6.*answerBoost);
  }
  return (base+.042)*bounce*tourBlend;
}
#else
vec4 groundTransport(vec2 uv){return texture2D(skyAccess,uv);}
vec3 trainField(vec3 p,vec3 n,vec4 pose){
  vec3 q=(p-pose.xyz)/vec3(19.2,9.6,19.2);
  float dist=max(abs(q.x),max(abs(q.y),abs(q.z)));
  if(dist>=.45)return vec3(0.);
  vec2 tile=vec2(mod(pose.w,16.),floor(pose.w/16.));
  vec3 uv=(q+.5+vec3(tile,0.))/vec3(16.,15.,1.);
  return decodeProbe(texture(trainGI,uv),n)*(1.-smoothstep(.32,.45,dist));
}
vec3 rotorField(vec3 q,vec3 n,float index){
  vec2 tile=vec2(mod(index,16.),floor(mod(index,96.)/16.));
  vec3 uv=(q+.5+vec3(tile,0.))/vec3(16.,6.,1.);
  return decodeProbe(texture(rideGI,uv),n);
}
vec3 indirect(vec3 p,vec3 n,vec3 base,bool surface){
  if(mode!=2)return vec3(0.);
  vec3 q=p+n*.21;
  vec3 uv=(q+vec3(40.,0.,36.))/vec3(80.,12.,56.);
  float edge=max(abs(uv.x-.5),abs(uv.z-.5));
  vec3 fixedLight=decodeProbe(texture(sceneGI,uv),n)*(1.-smoothstep(.43,.5,edge));
  if(surface){
    vec3 photons=texture2D(floorBounce,uv.xz).rgb;
    fixedLight=photons*photons*.25;
  }
  vec3 mobile=mix(trainField(q,n,fromPose),trainField(q,n,toPose),trainMix);
  vec3 ride=vec3(0.);
  if(!winter){
    vec3 local=(q-vec3(8.,3.,-9.))/vec3(27.2,10.2,27.2);
    float dist=max(abs(local.x),max(abs(local.y),abs(local.z)));
    if(dist<.45){
      float pose=floor(ridePose);
      ride=mix(rotorField(local,n,pose),rotorField(local,n,pose+1.),fract(ridePose));
      ride*=(.12+power)*(1.-smoothstep(.37,.45,dist));
    }
  }
  float gain=winter?3.55:4.15;
  return (base+.042)*(fixedLight*gain+mobile*6.2+ride*4.15);
}
#endif
`
