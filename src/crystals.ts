import * as T from 'three'
import {firPhase} from './festive.ts'
import {jointCount,type Kit} from './kit.ts'
import {readSurfaces} from './surfaces.ts'

// One continuous clock per point, in ride seconds. Make the ground and
// branch populations repeatable without depending on frame rate or quality.
export function crystalGeometry(kit:Kit){
  const anchors:number[]=[],rhythms:number[]=[]
  let seed=7821
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  function add(x:number,y:number,z:number,joint=-1,cue=0){
    anchors.push(x,y,z,joint)
    rhythms.push(random(),7.5+random()*5,random(),cue)
  }
  for(let i=0;i<2440;i++)add(random()*144-72,.14+random()*.22,random()*128-72)
  const {point,properties,bulb}=kit.sources
  kit.kinds.forEach((kind,i)=>{
    if(kind!=='smallTree'||properties[4*i+2]>firPhase||bulb[i*2+1]>.21)return
    add(point[3*i],point[3*i+1],point[3*i+2],properties[4*i],firPhase-properties[4*i+2])
  })
  const geometry=new T.InstancedBufferGeometry()
  const quad=new T.PlaneGeometry(2,2)
  geometry.setIndex(quad.index)
  geometry.setAttribute('position',quad.attributes.position)
  geometry.setAttribute('anchor',new T.InstancedBufferAttribute(new Float32Array(anchors),4))
  geometry.setAttribute('rhythm',new T.InstancedBufferAttribute(new Float32Array(rhythms),4))
  geometry.instanceCount=anchors.length/4
  return geometry
}

// A single additive draw lights the actual surfaces inside each small
// sphere. The visible pinpoint and its falloff share one position and fade.
export function snowCrystals(kit:Kit,uniforms:Record<string,T.IUniform>,floor:T.Texture,compact:boolean){
  const material=new T.ShaderMaterial({
    uniforms:{...uniforms,snowLight:{value:floor},twinkleTime:{value:0}},
    defines:compact?{COMPACT:1}:{},
    transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      attribute vec4 anchor,rhythm;
      uniform sampler2D snowLight;
      uniform mat4 joints[${jointCount}];
      uniform vec2 surfaceOrigin,size;
      uniform float twinkleTime,villageDistance;
      varying vec3 source,tint;
      varying vec2 offset;
      varying float eyeDepth,coreSize;
      void main(){
        gl_Position=vec4(2.,2.,2.,1.);
        float age=fract(rhythm.x+twinkleTime/rhythm.y);
        float pulse=1.-smoothstep(0.,.25,abs(age-.5));
        if(pulse<.003)return;
        bool branch=anchor.w>=0.;
        if(branch){
          pulse*=1.-smoothstep(-1.,1.,villageDistance-rhythm.w);
          if(pulse<.003)return;
          source=(joints[int(anchor.w)]*vec4(anchor.xyz,1.)).xyz;
          source.y+=.12;
        }else{
          source=anchor.xyz-vec3(surfaceOrigin.x,0.,surfaceOrigin.y);
          // A few motes lift off the snow as they brighten. Their pool
          // spreads and softens as the distance from the snow increases.
          source.y+=smoothstep(.64,1.,rhythm.z)*(.23+.58*(age-.5));
        }
        // Soften distant points before tilt-shift blur turns them into
        // large discs among the lights of the far side of the village.
        pulse*=1.-smoothstep(26.,50.,length(source.xz));
        if(pulse<.003)return;
        vec4 clip=projectionMatrix*viewMatrix*vec4(source,1.);
        eyeDepth=clip.w;
        if(eyeDepth<10.||any(greaterThan(abs(clip.xy),vec2(1.1*eyeDepth))))return;
        if(!branch){
          vec4 foot=projectionMatrix*viewMatrix*vec4(source.x,0.,source.z,1.);
          vec3 light=texture2D(snowLight,.5+.5*foot.xy/foot.w).rgb;
          pulse*=1.-smoothstep(.055,.24,dot(light,vec3(.36,.55,.09)));
        }
        if(pulse<.003)return;
        float seed=rhythm.z;
        tint=mix(vec3(.23,.34,1.),vec3(.15,.85,1.),seed)*pulse*(.86+.85*seed);
        // Preserve a pinprick of white even at the lowest pixel budget.
        float scale=.5*size.y*projectionMatrix[1][1]/eyeDepth;
        coreSize=clamp(scale*(.032+.021*seed),1.,1.92);
        offset=position.xy*scale*1.12;
        clip.xy+=offset*2.*clip.w/size;
        gl_Position=clip;
      }`,
    fragmentShader:readSurfaces+/* glsl */`
      uniform mat4 viewToWorld;
      uniform vec2 size;
      uniform float aspect,fov;
      uniform bool lighting;
      varying vec3 source,tint;
      varying vec2 offset;
      varying float eyeDepth,coreSize;
      void main(){
        ivec2 pixel=ivec2(gl_FragCoord.xy);
        float z;
        uint bits=readSurface(texelFetch(surfaces,pixel,0),pixel,z);
        vec3 ray=mat3(viewToWorld)*vec3((gl_FragCoord.xy/size-.5)*vec2(aspect,1.)*fov,-1.);
        // Bare snow is a plane. Buildings, boughs and snowdrifts carry
        // depth and material information in the geometry buffer.
        float depth=bits==0u?-cameraPosition.y/min(-.0001,ray.y):2300./(230.-220.*z);
        vec3 delta=source-(cameraPosition+depth*ray);
        float r2=dot(delta,delta);
        vec3 color=vec3(0.);
        if(lighting&&r2<1.){
          vec3 n=bits==0u?vec3(0.,1.,0.):surfaceNormal(bits);
          vec3 albedo=bits==0u?vec3(.84,.91,1.):texelFetch(colours,pixel,0).rgb;
          float incidence=max(0.,dot(delta,n)*inversesqrt(r2+.004));
          float edge=1.-r2;
          color=tint*(.08+albedo)*(.1+.9*incidence)*.093*edge*edge/(r2+.065);
        }
        // Let the core sit on the front of the tiny bead, but keep it
        // hidden behind any closer branch or passing sleigh.
        if(depth+.115>=eyeDepth){
          float d2=dot(offset,offset)/(coreSize*coreSize);
          color+=tint*(.72*exp(-.18*d2)+.112*exp(-.029*d2));
          color+=mix(tint,vec3(tint.b),.74)*5.3*exp(-1.18*d2);
        }
        gl_FragColor=vec4(color,1.);
      }`
  })
  const mesh=new T.Mesh(crystalGeometry(kit),material)
  mesh.frustumCulled=false
  return mesh
}
