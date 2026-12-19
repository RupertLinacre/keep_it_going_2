import * as T from 'three'
import type {Section} from './journey.ts'
import type {Kit} from './kit.ts'
import {wheelTrussDrop} from './midway-layout.ts'
import {glintFragment} from './glints.ts'

// Space the fountains along the truss, keeping the two low crossings
// clear. W is the distance from loop entry at which the lead car fires it.
const count=23
export function loopFountains(k:Kit,part:Section){
  const loop=part.feature
  if(loop?.name!=='wheel')return null
  const previous=k.zone,cue=k.lightCue
  k.zone=loop.zone
  const outlets=Array.from({length:count},(_,i)=>{
    const offset=(loop.exit-loop.entry)*(i+1)/(count+1)
    const {p,up}=part.frame(loop.entry+offset)
    p.addScaledVector(up,-wheelTrussDrop(p.y))
    const crown=i===(count-1)/2
    if(crown)p.y+=1.47
    // Reserve negative wheel phases below -1 for the transient warm spill.
    k.lightCue=-2-offset
    k.spill(p.toArray(),0xffa52c,crown?6:3.2)
    return new T.Vector4(p.x,p.y,p.z,offset)
  })
  k.zone=previous
  k.lightCue=cue
  return outlets
}

export function loopSparks(uniforms:Record<string,T.IUniform>){
  // Instance one spray across the loop. Each head and the fading beads
  // in its wake share a seed so the trails follow the same curved path.
  const geometry=new T.InstancedBufferGeometry()
  const seeds:number[]=[]
  let seed=271
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<112;i++){
    const angle=random(),speed=random()
    const tails=i%3?0:9
    for(let j=0;j<=tails;j++)seeds.push(angle,speed,j/10)
  }
  const firstJet={value:0},focus={value:0}
  geometry.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
  const jets={value:[] as T.Vector4[]}
  const material=new T.ShaderMaterial({
    uniforms:{...uniforms,jets,firstJet},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      uniform vec4 jets[${count}];
      uniform int firstJet;
      uniform float loopTravel;
      uniform vec2 scroll,size;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        int index=firstJet+gl_InstanceID;
        vec4 outlet=jets[index];
        float id=float(index);
        float lag=position.z;
        vec2 seed=fract(position.xy+id*vec2(.618034,.414214));
        float delay=fract(seed.x*19.+seed.y*37.);
        bool crown=index==${(count-1)/2};
        float age=(loopTravel-outlet.w)*.104-.37*delay-.157*lag;
        float life=(.47+.32*seed.y)*(crown?1.26:1.);
        if(age<0.||age>=life){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        // Fan outwards, canting the low fountains up to clear the deck.
        float radial=(id+1.)*(6.2831853/${count+1}.);
        vec2 axis=vec2(sin(radial),max(.22,-cos(radial)+.19));
        float angle=crown?(seed.x-.5)*3.36:atan(axis.x,axis.y)+(seed.x-.5)*.93;
        float speed=(6.5+7.3*seed.y)*(crown?1.38:1.);
        vec3 velocity=vec3(sin(angle),cos(angle),.54*(delay-.5))*speed;
        vec3 p=outlet.xyz-vec3(scroll.x,0.,scroll.y);
        p+=velocity*((1.-exp(-1.15*age))/1.15);
        p.y-=5.1*age*age;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float px=size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
        float pulse=pow(.5+.5*sin(seed.x*381.+age*47.),8.);
        float ray=lag==0.?(.15+1.84*pulse):0.;
        float fade=(1.-smoothstep(.42,1.,age/life))*(1.-lag);
        vec3 colour=mix(vec3(1.,.68,.21),vec3(1.,.24,.015),smoothstep(.04,.57,age));
        if(crown&&delay<.31)colour=seed.x<.5?vec3(1.,.065,.27):vec3(.12,.8,1.);
        gl_PointSize=max(2.,px*(.21+.51*ray+.14*seed.y)*(1.-.58*lag));
        glint=vec4(ray,lag==0.?46.:12.,cos(angle),sin(angle));
        tint=colour*fade*(lag==0.?3.4+4.*pulse:1.36);
      }
    `,fragmentShader:glintFragment
  })
  const mesh=new T.Points(geometry,material)
  mesh.frustumCulled=false
  function update(outlets:T.Vector4[]|null,travel:number,quality:number){
    focus.value=0
    geometry.instanceCount=0
    if(!outlets)return false
    // Bound the longest flight, including ignition delay and tail lag.
    // Only submit the handful of fountains the train has just passed.
    const reach=15,last=outlets[count-1].w
    if(travel<outlets[0].w||travel>=last+reach)return false
    let first=0
    while(outlets[first].w<travel-reach)first++
    let end=first
    while(end<count&&outlets[end].w<=travel)end++
    firstJet.value=first
    jets.value=outlets
    focus.value=T.MathUtils.smoothstep(travel-outlets[0].w,0,2)*
      (1-T.MathUtils.smoothstep(travel-last,7,reach))
    geometry.instanceCount=end-first
    geometry.setDrawRange(0,quality===0?180:quality===1?300:seeds.length/3)
    return true
  }
  return {mesh,focus,update}
}
