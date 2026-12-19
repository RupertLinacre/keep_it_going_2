import * as T from 'three'
import {driveLight} from './irradiance.ts'
import type {Kit,LightKind} from './kit.ts'

// The main camera and the half-resolution floor share this world-space
// Forward+ grid. X is the fastest moving axis.
const sx=64,sy=18,sz=40,pitch=1.5
const ox=-48,oy=-1.5,oz=-37.5
const cells=sx*sy*sz, row=256

// Conservative support radii, independent of the phase of the chase. The
// attenuation window reaches zero smoothly before leaving the last cell.
function profile(kind:LightKind,zone:number,radius:number){
  // [range, intensity multiplier, softening radius]. Negative softening
  // encodes a downward lobe for the lamps on the undersides of the rides.
  const size=Math.max(.19,radius*1.65)
  switch(kind){
    case 'area':case 'treeFill':return null
    case 'tree':return zone===6?[3.2,1.75,.21]:[3.85,2.2,.21]
    case 'smallTree':return [2.05,1.14,.24]
    case 'downlight':return zone===3?[3.35,4.1,-.49]:[5.6,6.5,-.65]
    case 'glitter':return [2.8,.73,.38]
    case 'dust':return [.82,.58,.15]
  }
  if(zone===4)return [2.45,2.12,size]
  if(zone===2)return [radius>.12?2.3:1.12,1.3,size]
  if(zone===3)return [radius>.1?3:1.72,1.18,size]
  if(zone===8)return [1.75,1.54,size]
  if(zone===9)return [radius>.09?2.35:1.95,1.18,size]
  return [radius>.1?3.25:1.95,1.45,size]
}

function integerMap(data:Uint16Array|Uint32Array,width:number,pairs=false){
  const texture=new T.DataTexture(data,width,data.length/width/(pairs?2:1),
    pairs?T.RGIntegerFormat:T.RedIntegerFormat,pairs?T.UnsignedIntType:T.UnsignedShortType)
  texture.internalFormat=pairs?'RG32UI':'R16UI'
  texture.needsUpdate=true
  return texture
}

// Each cell stores an offset and exclusive end in one compact light list.
// Size the scratch buffers once from the worst case (bounding cubes), never
// silently drop a light when a moving group overlaps a dense stationary one.
export class ClusterGrid {
  readonly ranges=new Uint32Array(2*cells)
  readonly table=integerMap(this.ranges,sx,true)
  readonly indices:Uint16Array
  readonly list:T.DataTexture
  private readonly hits:Uint32Array
  readonly radii:Float32Array
  constructor(radii:Float32Array){
    this.radii=radii
    if(radii.length>65536)throw Error('Cluster index exceeds 16 bits')
    let capacity=0
    for(const r of radii)if(r>0)capacity+=(1+Math.ceil(2*r/pitch))**3
    this.hits=new Uint32Array(capacity)
    this.indices=new Uint16Array(row*Math.max(1,Math.ceil(capacity/row)))
    this.list=integerMap(this.indices,row)
  }
  rebuild(positions:Float32Array){
    const {ranges,hits,radii,indices}=this
    ranges.fill(0)
    let count=0
    for(let i=0;i<radii.length;i++){
      const radius=radii[i]
      if(radius===0)continue
      const x=positions[3*i]-ox,y=positions[3*i+1]-oy,z=positions[3*i+2]-oz
      const x0=Math.max(0,Math.floor((x-radius)/pitch)),x1=Math.min(sx-1,Math.floor((x+radius)/pitch))
      const y0=Math.max(0,Math.floor((y-radius)/pitch)),y1=Math.min(sy-1,Math.floor((y+radius)/pitch))
      const z0=Math.max(0,Math.floor((z-radius)/pitch)),z1=Math.min(sz-1,Math.floor((z+radius)/pitch))
      for(let k=z0;k<=z1;k++){
        const dz=Math.max(0,Math.abs(z-(k+.5)*pitch)-pitch*.5)
        for(let j=y0;j<=y1;j++){
          const dy=Math.max(0,Math.abs(y-(j+.5)*pitch)-pitch*.5)
          const remain=radius*radius-dz*dz-dy*dy
          if(remain<=0)continue
          for(let l=x0;l<=x1;l++){
            const dx=Math.max(0,Math.abs(x-(l+.5)*pitch)-pitch*.5)
            if(dx*dx>=remain)continue
            const cell=l+sx*(j+sy*k)
            ranges[2*cell]++
            hits[count++]=(cell<<16)|i
          }
        }
      }
    }
    let offset=0
    for(let j=0;j<ranges.length;j+=2){
      const size=ranges[j]
      ranges[j]=ranges[j+1]=offset
      offset+=size
    }
    for(let j=0;j<count;j++){
      const hit=hits[j]
      indices[ranges[(hit>>>16)*2+1]++]=hit&65535
    }
    this.table.needsUpdate=this.list.needsUpdate=true
    return count
  }
}

export function clusterUniforms(){
  return {
    clustered:{value:false},bulbOnly:{value:false},
    lightCells:{value:null as T.DataTexture|null},
    lightPositions:{value:null as T.Texture|null},lightEnergy:{value:null as T.Texture|null},
  }
}

// Evaluate the exact same GLSL animation as the bulb glass once per source.
// One point per light writes two texels. There is no readback or JS copy
// of the animation, and the grid uses the same transformed centres as GLSL.
export function clusteredLights(kit:Kit,field:T.InstancedBufferGeometry,uniforms:Record<string,T.IUniform>){
  const src=field.attributes
  const ids:number[]=[],profiles:number[]=[]
  const {bulb,properties}=kit.sources
  kit.kinds.forEach((kind,i)=>{
    const params=profile(kind,properties[i*4+3],bulb[2*i])
    if(!params)return
    ids.push(i)
    profiles.push(...params)
  })
  const grid=new ClusterGrid(Float32Array.from(ids,(_,i)=>profiles[3*i]))
  const geo=new T.BufferGeometry()
  const centers=new T.BufferAttribute(new Float32Array(3*ids.length),3).setUsage(T.DynamicDrawUsage)
  const energy=new T.BufferAttribute(new Float32Array(3*ids.length),3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',centers)
  geo.setAttribute('flux',energy)
  geo.setAttribute('distribution',new T.Float32BufferAttribute(profiles,3))
  geo.setAttribute('info',new T.Float32BufferAttribute(ids.flatMap(i=>properties.slice(i*4,i*4+4)),4))
  geo.setAttribute('bulb',new T.Float32BufferAttribute(ids.flatMap(i=>bulb.slice(i*2,i*2+2)),2))
  const height=Math.ceil(ids.length/row)
  const lights=new T.WebGLRenderTarget(row,height,{
    type:T.FloatType,count:2,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter,
  })
  const mesh=new T.Points(geo,new T.ShaderMaterial({
    glslVersion:T.GLSL3,uniforms,depthTest:false,depthWrite:false,
    vertexShader:driveLight+/* glsl */`
      in vec4 info;
      in vec2 bulb;
      in vec3 flux;
      in vec3 distribution;
      flat out vec4 locationRange,emitted;
      void main(){
        vec2 xy=vec2(gl_VertexID%${row},gl_VertexID/${row});
        gl_Position=vec4((xy+.5)*2./vec2(${row},${height})-1.,0.,1.);
        gl_PointSize=1.;
        float flash;
        vec3 powerRGB=bulbLight(flux,info,bulb,flash)*intensity(position,info.yzw);
        // Radiant intensity is proportional to the emitting area. Account
        // for miniature lamps, frosted lenses and the trail's diffuse dust.
        float radius=distribution.x;
        float soft=distribution.z;
        locationRange=vec4(position,1./(radius*radius));
        emitted=vec4(powerRGB*distribution.y,soft*abs(soft));
      }`,
    fragmentShader:/* glsl */`
      flat in vec4 locationRange,emitted;
      layout(location=0) out vec4 light;
      layout(location=1) out vec4 energy;
      void main(){light=locationRange;energy=emitted;}`
  }))
  mesh.frustumCulled=false
  // Gather the active part of each list once. Adjacent pixels in a cell
  // then stream the same contiguous records, without a dependent ID lookup.
  const ordered=new T.WebGLRenderTarget(row,grid.indices.length/row,{
    type:T.FloatType,count:2,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter
  })
  const gather=new T.ShaderMaterial({
    uniforms:{ids:{value:grid.list},locations:{value:lights.textures[0]},energy:{value:lights.textures[1]}},
    depthTest:false,depthWrite:false,glslVersion:T.GLSL3,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:/* glsl */`
      uniform highp usampler2D ids;
      uniform highp sampler2D locations,energy;
      layout(location=0) out vec4 center;
      layout(location=1) out vec4 emitted;
      void main(){
        uint id=texelFetch(ids,ivec2(gl_FragCoord.xy),0).r;
        ivec2 at=ivec2(id%${row}u,id/${row}u);
        center=texelFetch(locations,at,0);
        emitted=texelFetch(energy,at,0);
      }`
  })
  const influence=new T.Sphere()
  const v=influence.center
  function update(active:boolean,balanced=false,view?:T.Frustum){
    uniforms.lightCells.value=grid.table
    uniforms.lightPositions.value=ordered.textures[0]
    uniforms.lightEnergy.value=ordered.textures[1]
    if(!active)return
    for(let j=0;j<ids.length;j++){
      const i=ids[j]
      v.fromBufferAttribute(src.point,i).applyMatrix4(kit.joints[properties[4*i]])
      // The glass and glints always animate. In balanced mode keep the
      // brighter flecks and a distributed sample of the strings of lights.
      const kind=kit.kinds[i]
      const small=kind==='tree'||kind==='smallTree'||kind==='bulb'
      // Use the stable per-bulb seed. A neighbouring tile being recycled
      // must never change which lamps on this tile are bright.
      const far=Math.max(0,Math.min(1,(Math.abs(v.x)-17)/10))
      const rank=bulb[2*i+1]
      const mask=balanced&&small?(rank<.22?1:rank<.5?1-far:0):1
      const omit=balanced&&(kind==='dust'||mask===0)
      // Only the camera and floor use this grid. Reflections use the
      // broad field. Retain offscreen bulbs whose light crosses the edge.
      influence.radius=profiles[3*j]
      grid.radii[j]=omit||(view&&!view.intersectsSphere(influence))?0:influence.radius
      centers.setXYZ(j,v.x,v.y,v.z)
      const gain=balanced&&small?mask*(1.58+far*1.23):1
      energy.setXYZ(j,src.flux.getX(i)*gain,src.flux.getY(i)*gain,src.flux.getZ(i)*gain)
    }
    centers.needsUpdate=energy.needsUpdate=true
    const count=grid.rebuild(centers.array as Float32Array)
    ordered.viewport.w=Math.ceil(count/row)
  }
  return {mesh,lights,update,grid,gather,ordered}
}

export const sampleClusters=/* glsl */`
uniform bool bulbOnly;
uniform highp usampler2D lightCells;
uniform highp sampler2D lightPositions,lightEnergy;
ivec2 lightUV(int j){return ivec2(j%${row},j/${row});}
vec3 contribution(vec4 source,vec4 energy,vec3 p,vec3 n,vec3 mirrorDir,vec3 pigment){
  vec3 delta=source.xyz-p;
  float r2=dot(delta,delta);
  // Clamp to zero contribution outside the sphere without branching
  // between fetching the position and fetching the energy.
  float u=min(1.,r2*source.w);
  vec3 l=delta*inversesqrt(r2+.00001);
  float falloff=1.-u*u;
  if(energy.a<0.)falloff*=smoothstep(.47,.92,l.y);
  // Finite emitter radius regularises the inverse-square law. The broad
  // diffuse lobe models snow scattering. Gloss follows each lamp direction.
  float wrap=winter?.26:.15;
  float diffuse=max(0.,dot(n,l)*(1.-wrap)+wrap);
  float shine=max(0.,dot(mirrorDir,l));
  shine*=shine;shine*=shine;shine*=shine;shine*=shine;
  return energy.rgb*((falloff*falloff)/(r2+abs(energy.a)))*
    (diffuse*(pigment+.065)+.31*shine);
}
vec3 pointLights(vec3 p,vec3 n,vec3 v,vec3 pigment){
  ivec3 cell=ivec3(floor((p-vec3(${ox},${oy},${oz}))/${pitch}));
  if(any(lessThan(cell,ivec3(0)))||any(greaterThanEqual(cell,ivec3(${sx},${sy},${sz}))))return vec3(0.);
  ivec2 limits=ivec2(texelFetch(lightCells,ivec2(cell.x,cell.y+${sy}*cell.z),0).rg);
  vec3 sum=vec3(0.);
  vec3 mirrorDir=reflect(-v,n);
  // Issue four independent pairs of texture reads together. Keep the
  // original accumulation order and handle the last 0–3 lights exactly.
  int j=limits.x;
  for(;j+3<limits.y;j+=4){
    ivec2 a=lightUV(j),b=lightUV(j+1);
    vec4 s0=texelFetch(lightPositions,a,0),s1=texelFetch(lightPositions,b,0);
    vec4 e0=texelFetch(lightEnergy,a,0),e1=texelFetch(lightEnergy,b,0);
    ivec2 c=lightUV(j+2),d=lightUV(j+3);
    vec4 s2=texelFetch(lightPositions,c,0),s3=texelFetch(lightPositions,d,0);
    vec4 e2=texelFetch(lightEnergy,c,0),e3=texelFetch(lightEnergy,d,0);
    sum+=contribution(s0,e0,p,n,mirrorDir,pigment);
    sum+=contribution(s1,e1,p,n,mirrorDir,pigment);
    sum+=contribution(s2,e2,p,n,mirrorDir,pigment);
    sum+=contribution(s3,e3,p,n,mirrorDir,pigment);
  }
  for(;j<limits.y;j++){
    ivec2 a=lightUV(j);
    sum+=contribution(texelFetch(lightPositions,a,0),texelFetch(lightEnergy,a,0),p,n,mirrorDir,pigment);
  }
  return sum;
}
`
