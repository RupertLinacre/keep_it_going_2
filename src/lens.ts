// The same 12-point spiral is used for every pixel at every resolution.
// Generate the view-space offsets once when assembling the shader.
function contactTaps(){
  let x=.71,y=.71
  return Array.from({length:12},(_,i)=>{
    const dx=-.73737*x+.67549*y
    y=-.67549*x-.73737*y
    x=dx
    const r=.049+.77*((i+1)/12)**2
    return `vec2(${x*r},${y*r})`
  }).join(',\n    ')
}

// Depth in camera space is linearised before computing blur or fog. Keep
// the strip containing the train sharp even when it climbs above the horizon.
export const lens = /* glsl */`
in vec2 st;
layout(location=0) out vec4 blurred;
layout(location=1) out vec4 scatter;
uniform sampler2D src,depthMap,b1,b2,b3,b4,b5;
uniform float aspect,fov,focusDepth;
uniform bool defocus,lighting,showLights,bonfire;
uniform mat4 viewToWorld;
uniform vec3 trainPos;
uniform vec2 treeCue;
uniform float sparkFocus;
uniform vec3 spotPos[3],spotDir[3];
uniform vec3 spotColor[3];
uniform float waltzerGain;
float linearDepth(float z){
  return 2300./(230.-z*220.);
}
float depth(vec2 p){return linearDepth(texture2D(depthMap,p).r);}
vec3 rayAt(vec2 p){
  return mat3(viewToWorld)*vec3((p-.5)*vec2(aspect,1.)*fov,-1.);
}
float coc(float d,vec2 p){
  float trainDepth=dot(trainPos-viewToWorld[3].xyz,-viewToWorld[2].xyz);
  float depthBlur=smoothstep(9.,34.,abs(d-focusDepth));
  float tilt=smoothstep(.268,.536,abs(p.y-.515));
  float blur=(.47*depthBlur+.59*tilt)*smoothstep(1.,7.,abs(d-trainDepth));
  // The sparks are additive. Where the depth buffer sees scenery through
  // them, focus on the train plane in a small area around the passing cars.
  if(sparkFocus>0.&&d>trainDepth){
    float miss=length(viewToWorld[3].xyz+rayAt(p)*trainDepth-trainPos);
    blur*=1.-sparkFocus*(1.-smoothstep(10.,15.,miss));
  }
  return blur;
}
vec3 shafts(vec3 ray,float d){
  vec3 eye=viewToWorld[3].xyz;
  vec3 total=vec3(0.);
  // Integrate a soft Gaussian cone along each viewing ray. Evaluate its
  // width at the point of closest approach, then clip against scene depth.
  for(int i=0;i<3;i++){
    if(i>0&&!showLights)break;
    vec3 axis=spotDir[i],o=eye-spotPos[i];
    float a=dot(ray,axis), b=dot(o,axis);
    vec3 q=ray-axis*a, r=o-axis*b;
    float u=-dot(q,r)/max(dot(q,q),.001);
    float t=b+a*u;
    float width=i==0?.135+.165*max(t,0.):.12+.089*max(t,0.);
    vec3 delta=r+u*q;
    float gauss=exp(-dot(delta,delta)/(width*width));
    float end=i==0?9.:18.;
    float fade=smoothstep(-.32,.45,t)*(1.-smoothstep(.2*end,end,t));
    fade*=smoothstep(-width,width,d-u);
    if(i>0&&waltzerGain>0.){
      // A bright collimated core inside the broader wash. The beam
      // shares the moving lamp axis and stops at the nearest surface.
      float core=gauss*gauss;
      gauss+=waltzerGain*(2.3*core*core+.48*gauss);
    }
    total+=spotColor[i]*gauss*fade/(1.+.22*max(t,0.));
  }
  return total;
}
// Approximate contact occlusion using neighbouring visible surfaces. Depth
// differences larger than the toy-scale search radius do not cast a shadow.
// The nearest depth belongs to a full-resolution pixel centre. Pairing
// it with a fractional ray makes a flat slope cast stripes on itself.
// Work in view space, where a pixel offset at a given depth is linear.
float contact(float d,ivec2 pixel){
  ivec2 limit=textureSize(depthMap,0)-1;
  vec2 pitch=vec2(aspect,1.)*fov/vec2(limit+1);
  vec3 ray=vec3((vec2(pixel)-.5*vec2(limit))*pitch,-1.);
  vec3 center=ray*d;
  // An odd-sized target can pair the last fragment with a helper
  // clamped to the same depth texel. It has no valid surface normal.
  vec3 normal=cross(dFdx(center),dFdy(center));
  if(d>175.||dot(normal,normal)==0.)return 1.;
  normal=normalize(normal);
  const vec2 taps[12]=vec2[12](
    ${contactTaps()});
  vec2 radius=1./(d*pitch);
  float occlusion=0.;
  for(int i=0;i<12;i++){
    vec2 offset=clamp(round(taps[i]*radius),-vec2(pixel),vec2(limit-pixel));
    float other=linearDepth(texelFetch(depthMap,pixel+ivec2(offset),0).r);
    vec3 delta=ray*(other-d)+vec3(offset*pitch*other,0.);
    float len=length(delta);
    occlusion+=max(0.,dot(normal,delta)/(len+.0001)-.12)*(1.-smoothstep(.08,1.1,len));
  }
  return max(.39,1.-occlusion*.165);
}
void main(){
  // The lens target is half size. Pick a consistent texel even where
  // interpolation would leave st exactly between two depth values.
  ivec2 pixel=min(2*ivec2(gl_FragCoord.xy)+1,textureSize(depthMap,0)-1);
  float d=linearDepth(texelFetch(depthMap,pixel,0).r), blur=defocus?coc(d,st):0.;
  // The additive fireworks have no depth of their own. Keep the sparks
  // above the crown in focus instead of blurring them with the distant sky.
  float burst=smoothstep(-.4,0.,treeCue.y)*(1.-smoothstep(2.,2.7,treeCue.y));
  blur*=1.-burst*smoothstep(.48,.68,st.y);
  // Keep aerial stars crisp while retaining a slight falloff on rooftops.
  if(bonfire)blur*=1.-.89*smoothstep(.34,.61,st.y);
  vec2 stepSize=vec2(1./aspect,1.)*.0095*blur;
  vec3 color=texture2D(src,st).rgb;
  if(blur>.045){
    vec3 sum=color;
    float weights=1.;
    vec2 disk=vec2(1.,0.);
    for(int i=0;i<12;i++){
      disk=mat2(-.73737,-.67549,.67549,-.73737)*disk;
      vec2 p=st+disk*stepSize*sqrt((float(i)+.5)/12.);
      float other=depth(p);
      // Reject nearer occluders when blurring the distant fairground.
      float w=smoothstep(-3.,-.4,other-d);
      vec3 rgb=textureLod(src,p,clamp(blur*2.25,0.,2.)).rgb;
      w*=1.+min(1.8,max(rgb.r,max(rgb.g,rgb.b)));
      sum+=w*rgb;
      weights+=w;
    }
    color=sum/weights;
  }
  blurred=vec4(color,smoothstep(.025,.235,blur));
  #ifdef COMPACT
  vec3 glow=texture2D(b1,st).rgb*.25+texture2D(b2,st).rgb*.18+texture2D(b3,st).rgb*.21+texture2D(b4,st).rgb*.255+texture2D(b5,st).rgb*.315;
  #else
  vec3 glow=vec3(0.);
  #endif
  scatter=vec4(glow*.31+(lighting?shafts(rayAt(st),d):vec3(0.)),contact(d,pixel));
}`
