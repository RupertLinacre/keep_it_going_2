import * as T from 'three'
import {randomFor} from './journey.ts'
import {tau} from './motion.ts'
import type {V} from './kit.ts'

const {smoothstep}=T.MathUtils
const {abs,sin,cos,max}=Math

// The edge of the cleared valley bends around the lantern field and
// the northern railway. Leave the side facing the camera open.
function edge(x:number,z:number){
  const west=78-24*smoothstep(-z,13,53)
  const east=64-28*smoothstep(-z,26,65)
  return max(x-east,-x-west,-z-67,z-57)
}
function height(x:number,z:number){
  const d=edge(x,z)
  const hill=5+2.4*sin(.13*x+.11*z)+2.8*cos(.08*x-.21*z)+1.7*sin(.26*x-.08*z)
  const peaks=9+4*sin(x*.114+z*.15)+4*cos(x*.19-z*.09)+2*sin(x*.33+z*.28)
  const open=x<0?smoothstep(-z,-17,21):1
  return -1+open*(smoothstep(d,-4,14)*hill+smoothstep(d,19,48)*peaks)
}

// One static, vertex-coloured mesh outside the direct light volume. The
// firs, roofs and ridges share depth with the town, without contributing
// distant geometry to the shadow maps, reflections or local light lists.
export function fells(uniforms:Record<string,T.IUniform>,ground:T.Texture){
  const random=randomFor('tour',0,'fells')
  const position:number[]=[],colour:number[]=[]
  function tri(a:V,b:V,c:V,tint:V,brightness=1){
    position.push(...a,...b,...c)
    const [r,g,h]=tint
    for(let i=0;i<3;i++)colour.push(r*brightness,g*brightness,h*brightness)
  }
  function quad(a:V,b:V,c:V,d:V,tint:V,gain=1){
    tri(a,b,c,tint,gain);tri(a,c,d,tint,gain)
  }
  const ice:V=[.101,.174,.34],rock:V=[.045,.063,.148],fir:V=[.009,.025,.061]
  // Each group has a small level terrace with a pool of light on its
  // snow. Bake those pools into the hill vertices, outside the town map.
  const cabins:V[]=[]
  for(const [cx,cz] of [[-64,-49],[-82,-32],[-38,-82],[5,-83],[41,-68],[75,-22],[76,4],[81,31]]){
    for(let j=0;j<4;j++){
      const x=cx+j*5.8-8+random(),z=cz+9*random()-5,d=edge(x,z)
      if(d<7||d>24)continue
      const y=max(height(x,z),1.2),w=1.12+random()*.52
      cabins.push([x,y,z])
      const p=(u:number,h:number,v:number):V=>[x+w*u,y+h*w*.61,z+w*v]
      const wall:V=[.094,.042,.082],light:V=[1.11,.42,.092]
      quad(p(-1,-4,1),p(1,-4,1),p(1,2.5,1),p(-1,2.5,1),wall)
      tri(p(-1,2.5,1),p(1,2.5,1),p(0,4,1),wall)
      quad(p(-.14,2.59,1.02),p(.14,2.59,1.02),p(.14,3.02,1.02),p(-.14,3.02,1.02),light,.8)
      quad(p(-.18,0,1.02),p(.18,0,1.02),p(.18,1.74,1.02),p(-.18,1.74,1.02),rock,.33)
      quad(p(.57,2.92,-.22),p(.87,2.92,-.22),p(.87,4.47,-.22),p(.57,4.47,-.22),wall)
      for(const s of [-1,1]){
        quad(p(s,-4,-1),p(s,-4,1),p(s,2.5,1),p(s,2.5,-1),wall,.58)
        quad(p(s*1.22,2.33,-1.24),p(s*1.22,2.33,1.24),p(0,4.2,1.24),p(0,4.2,-1.24),ice,1.21+s*.41)
        quad(p(s*.34,.86,1.01),p(s*.76,.86,1.01),p(s*.76,1.78,1.01),p(s*.34,1.78,1.01),light)
        quad(p(s*1.01,.9,-.28),p(s*1.01,.9,.28),p(s*1.01,1.69,.28),p(s*1.01,1.69,-.28),light,.74)
      }
    }
  }
  const terrainStart=position.length
  const normal=new T.Vector3(),side=new T.Vector3()
  function facet(a:V,b:V,c:V){
    normal.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
    side.set(c[0]-a[0],c[1]-a[1],c[2]-a[2])
    normal.cross(side).normalize()
    const grade=abs(normal.y)
    const key=max(0,.56*normal.x+.76*normal.y+.34*normal.z)
    const ridge=smoothstep((a[1]+b[1]+c[1])/3,6,23)
    tri(a,b,c,grade<.49&&ridge<.85?rock:ice,(.26+.84*key)*(.74+1.31*ridge))
  }
  const grid:V[][]=[]
  for(let j=-51;j<=20;j++){
    const row:V[]=[]
    grid.push(row)
    for(let i=-51;i<=51;i++){
      const x=i*3+1.48*random(),z=j*3+1.48*random()
      let y=height(x,z)+smoothstep(edge(x,z),9,42)*random()*1.85
      for(const [a,h,b] of cabins)y=T.MathUtils.lerp(y,h,1-smoothstep((x-a)**2+(z-b)**2,6,25))
      row.push([x,y,z])
      if(i===-51||j===-51||edge(x,z)<-10)continue
      const prev=grid[grid.length-2],u=row.length-1
      facet(prev[u-1],row[u-1],row[u])
      facet(row[u],prev[u],prev[u-1])
    }
  }

  for(let i=terrainStart;i<position.length;i+=3){
    for(const [a,,b] of cabins){
      const d=(position[i]-a)**2+(position[i+2]-b-2)**2
      if(d>=16)continue
      const glow=.69*(1-d/16)**3
      colour[i]+=glow;colour[i+1]+=.34*glow;colour[i+2]+=.062*glow
    }
  }

  function pine(x:number,z:number,h:number){
    const y=max(0,height(x,z))-.31*h
    const phase=random()
    for(let j=0;j<3;j++){
      const r=h*(.27-.052*j),foot=y+h*(.12+.218*j)
      const point=(a:number,f:number):V=>[x+f*r*cos(a),foot+(1-f)*h*.51,z+f*r*sin(a)]
      const top:V=[x,foot+h*.51,z]
      for(let i=0;i<5;i++){
        const a=phase+tau*i/5,b=a+tau/5
        const gain=.48+.34*max(0,cos(a+.11))+.068*j
        quad(point(a,1),point(b,1),point(b,.84),point(a,.84),fir,gain)
        tri(point(a,.84),point(b,.84),top,ice,gain*.85)
      }
    }
  }

  for(let i=0;i<1540;i++){
    const x=196*random()-100,z=143*random()-99,d=edge(x,z)
    if(d<0||d>26||z>43||(x<0&&z>8)||cabins.some(([a,,b])=>(a-x)**2+(b-z)**2<10))continue
    if(sin(x*.33+z*.15)+cos(z*.53-x*.19)<-.79)continue
    pine(x,z,3.8+random()*5.2)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(position,3))
  g.setAttribute('pigment',new T.Float32BufferAttribute(colour,3))
  const mesh=new T.Mesh(g,new T.ShaderMaterial({
    uniforms:{...uniforms,snowfield:{value:ground}},side:T.DoubleSide,
    vertexShader:/* glsl */`
      attribute vec3 pigment;
      uniform float ambient;
      uniform vec2 surfaceOrigin;
      varying vec3 tone;
      varying float slopeHeight;
      void main(){
        // The descending rail carries the headlight across the northern
        // edge of the valley. Blend the foot of that ridge into the snow.
        slopeHeight=position.y+max(0.,position.z+62.);
        vec3 p=position-vec3(surfaceOrigin.x,0.,surfaceOrigin.y);
        vec4 v=viewMatrix*vec4(p,1.);
        float mist=smoothstep(85.,175.,-v.z);
        vec3 blue=mix(vec3(.071,.105,.24),vec3(.136,.127,.308),mist);
        float windows=step(.8,pigment.r);
        tone=mix(pigment*mix(ambient,1.,windows),blue*ambient,.72*mist);
        // Keep the far ridges inside the depth range during the low pan.
        if(v.z< -172.)v.xyz*=(172.+54.*(1.-exp((v.z+172.)/54.)))/-v.z;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:/* glsl */`
      uniform sampler2D snowfield;
      uniform vec2 size;
      varying vec3 tone;
      varying float slopeHeight;
      void main(){
        vec3 col=tone;
        if(slopeHeight<1.3){
          vec3 snow=texture2D(snowfield,gl_FragCoord.xy/size).rgb;
          col=mix(snow,col,smoothstep(0.,1.3,slopeHeight));
        }
        gl_FragColor=vec4(col,1.);
      }`
  }))
  mesh.frustumCulled=false
  return mesh
}
