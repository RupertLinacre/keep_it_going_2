import * as T from 'three'
import type {Kit} from './kit'

// The visible material and the light volume share this function so a bulb
// can never blink out of step with the pool of light it casts.
export const driveLight=/* glsl */`
uniform float power,travel;
uniform vec3 trainPos;
float intensity(vec3 p,vec3 data){
  float g=data.x, phase=data.y, zone=data.z;
  float d=length(p-trainPos);
  if(zone==0.){
    float lit=1.-smoothstep(2.,13.,d);
    g*=.72+lit*lit*.48;
  }else if(zone==1.){
    float arrival=1.-smoothstep(2.,10.,d);
    float wave=.5+.5*cos(d*1.4);
    g*=g<.5?.65+.58*arrival:.28+(1.1+wave*wave)*arrival;
  }else if(zone==4.){
    float nearTrain=1.-smoothstep(2.,12.,d);
    g*=.74+.48*nearTrain;
    if(phase>=0.)g*=.64+nearTrain*(1.15+.77*cos(phase-travel*1.15));
  }else if(zone>=3.){
    float chase=.5+.5*cos(travel*1.5-phase);
    float pulse=phase<0.?1.:.19+1.38*chase*chase;
    g*=((phase<0.?.21:.115)+power*pulse);
  }
  return g;
}`

// A 144 x 16 x 112 lattice of irradiance probes. Rasterise a slice of each
// light's sphere into each affected layer. The two floating point targets
// accumulate RGB flux and its luminance-weighted incoming direction.
export function lightField(kit:Kit,uniforms:Record<string,T.IUniform>){
  const volume=new T.WebGLRenderTarget(576,448,{count:2,type:T.HalfFloatType,depthBuffer:false})
  const geom=new T.InstancedBufferGeometry()
  const plane=new T.PlaneGeometry(2,2)
  geom.index=plane.index
  geom.setAttribute('position',plane.attributes.position)
  for(const [key,array] of Object.entries(kit.sources)){
    geom.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(array),key==='properties'?4:3,false,16))
  }
  geom.instanceCount=kit.sources.flux.length/3*16
  const material=new T.ShaderMaterial({
    glslVersion:T.GLSL3,uniforms:{trainPos:uniforms.trainPos,joints:uniforms.joints,travel:uniforms.travel,power:uniforms.power},
    depthWrite:false,depthTest:false,transparent:true,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,
    vertexShader:driveLight+/* glsl */`
      in vec3 point,flux;
      in vec4 properties;
      uniform mat4 joints[24];
      out vec3 toLamp,energy;
      out vec2 tileUV;
      out float range2;
      void main(){
        float layer=float(gl_InstanceID%16);
        vec3 p=(joints[int(properties.x)]*vec4(point,1.)).xyz;
        float gain=intensity(p,properties.yzw);
        energy=flux*gain;
        float radius=min(7.,sqrt(max(energy.r,max(energy.g,energy.b)))*9.);
        range2=radius*radius;
        float dy=p.y-layer*.9;
        vec2 center=vec2(0.,-8.);
        vec2 v=p.xz-center;
        if(abs(dy)>radius||abs(v.x)>40.+radius||abs(v.y)>28.+radius||radius<.32){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec2 delta=position.xy*sqrt(max(0.,range2-dy*dy));
        toLamp=vec3(-delta.x,dy,-delta.y);
        tileUV=(v+delta)/vec2(80.,56.)+.5;
        vec2 tile=vec2(mod(layer,4.),floor(layer*.25));
        gl_Position=vec4((tile+tileUV)*.5-1.,0.,1.);
      }`,
    fragmentShader:/* glsl */`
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
        float lum=dot(c,vec3(.28,.54,.18));
        light=vec4(c,lum);
        direction=vec4(toLamp*inversesqrt(d2+.08)*lum,0.);
      }`
  })
  const mesh=new T.Mesh(geom,material)
  mesh.frustumCulled=false
  return {mesh,volume}
}

export const sampleField=/* glsl */`
uniform sampler2D fluxMap,directionMap;
vec2 atlas(vec2 f,float y){return (f+vec2(mod(y,4.),floor(y*.25)))*.25;}
vec3 field(vec3 p,vec3 n,vec3 v,vec3 pigment){
  vec3 q=p+.16*n;
  vec2 f=(q.xz-vec2(0.,-8.))/vec2(80.,56.);
  float edge=1.-smoothstep(.44,.494,max(abs(f.x),abs(f.y)));
  float y=clamp(q.y/.9,0.,14.999);
  vec2 a=atlas(f+.5,floor(y)), b=atlas(f+.5,floor(y)+1.);
  vec4 energy=mix(texture2D(fluxMap,a),texture2D(fluxMap,b),fract(y));
  vec3 L=mix(texture2D(directionMap,a),texture2D(directionMap,b),fract(y)).rgb/(energy.a+.0001);
  float wrapLight=max(.09,.36+.63*dot(L,n));
  float gloss=pow(max(dot(reflect(-v,n),normalize(L+vec3(.0001))),0.),12.)*length(L);
  return edge*energy.rgb*((pigment+.027)*wrapLight+.43*gloss);
}
`
