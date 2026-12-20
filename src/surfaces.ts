// The scene resolve and the tiny deferred lights read the same depth
// and octahedral normals in both compressed and reference layouts.
export const readSurfaces=/* glsl */`
uniform highp sampler2D surfaces,colours,surfaceDepth;
uint readSurface(vec4 packedSurface,ivec2 pixel,out float z){
  #ifdef COMPACT
  uvec3 bytes=uvec3(round(255.*packedSurface.rgb));
  uint bits=bytes.x|(bytes.y<<8u)|(bytes.z<<16u);
  z=bits==0u?1.:texelFetch(surfaceDepth,pixel,0).r;
  #else
  uint bits=uint(packedSurface.x);
  z=packedSurface.y;
  #endif
  return bits;
}
vec3 surfaceNormal(uint bits){
  vec2 oct=vec2(bits&1023u,(bits>>10u)&1023u)*(2./1023.)-1.;
  vec3 n=vec3(oct,1.-abs(oct.x)-abs(oct.y));
  n.xy-=clamp(-n.z,0.,1.)*mix(vec2(-1.),vec2(1.),step(vec2(0.),n.xy));
  return normalize(n);
}`
