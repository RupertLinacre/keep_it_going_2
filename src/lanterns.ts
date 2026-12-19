import * as T from 'three'
import {type Kit,origin} from './kit.ts'
import {randomFor,type Passage,type Section} from './journey.ts'
import {tau} from './motion.ts'

const count=256
const {smoothstep}=T.MathUtils

// Find when the sleigh passes each launch site. The line banks back
// towards the village, so a simple left-to-right sweep would run backwards.
function launchSites(part:Section){
  const random=randomFor('tour',part.id,'lanterns')
  const route=[]
  for(let t=-21;t<=0;t+=.1){
    const p=part.point(part.distance(part.duration+t)).add(part.origin)
    route.push({x:p.x,z:p.z,t})
  }
  const sites:{x:number,z:number,side:number,size:number,launch:number,spin:number,tint:number,rise:number,drift:number}[]=[]
  for(let i=0;i<12000&&sites.length<count;i++){
    const x=-76+32*random(),z=-13+42*random()
    if(((x+60)/17)**2+((z-8)/23)**2>1.1)continue
    if(sites.some(s=>(x-s.x)**2+(z-s.z)**2<1.46**2))continue
    let nearest=Infinity,time=0,side=1
    for(const p of route){
      const dist=(x-p.x)**2+(z-p.z)**2
      if(dist<nearest){nearest=dist;time=p.t;side=Math.sign(x-p.x)}
    }
    if(nearest<2.25**2)continue
    const size=.68+.61*random()
    // Blend the closest approach with a ripple along the snowfield so
    // groups between the two bends do not all launch in one burst.
    const wave=T.MathUtils.lerp(time,z*.235-11.7,.36)
    const delay=.087*Math.sqrt(nearest)+3.85*random()-2.57
    sites.push({x,z,side,size,launch:wave+delay,spin:tau*random(),tint:random(),
      rise:1.79+1.76*random(),drift:.35+.62*random()})
  }
  return sites
}

// Ten-sided paper shades with a narrow foot, a folded rim and a curved
// shoulder. One HDR draw covers the whole festival, including the flames.
function paperGeometry(){
  const profile=[
    [0,-.3],[.11,-.48],[.15,-.36],[.244,-.36],[.254,-.31],
    [.355,-.07],[.367,.24],[.31,.442],[.25,.495],[0,.52]
  ]
  const body=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),10)
  const g=new T.InstancedBufferGeometry()
  g.index=body.index
  g.setAttribute('position',body.attributes.position)
  g.setAttribute('uv',body.attributes.uv)
  return g
}

export function lanternFestival(kit:Kit,part:Section){
  const sites=launchSites(part)
  const start=Math.min(...sites.map(s=>s.launch))-1.7
  // Use the shared irradiance volume on all quality levels. The flame
  // lights the train and banks as well as the snow directly underneath.
  kit.zone=7
  for(let i=0;i<sites.length;i++)kit.spill(origin,0,0)
  kit.zone=0
  const geometry=paperGeometry()
  const pose=new T.InstancedBufferAttribute(new Float32Array(sites.length*4),4).setUsage(T.DynamicDrawUsage)
  const fire=new T.InstancedBufferAttribute(new Float32Array(sites.length*3),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('pose',pose)
  geometry.setAttribute('fire',fire)
  geometry.instanceCount=sites.length
  const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
    vertexShader:/* glsl */`
      attribute vec4 pose;
      attribute vec3 fire;
      varying vec2 paper;
      varying vec3 tint;
      varying float power;
      void main(){
        vec3 p=position;
        p.xy=mat2(cos(fire.z),sin(fire.z),-sin(fire.z),cos(fire.z))*p.xy;
        vec4 v=viewMatrix*vec4(pose.xyz+pose.w*p,1.);
        gl_Position=projectionMatrix*v;
        paper=uv;
        tint=mix(vec3(1.,.019,.012),vec3(1.,.48,.073),fire.y*fire.y);
        power=fire.x;
      }`,
    fragmentShader:/* glsl */`
      varying vec2 paper;
      varying vec3 tint;
      varying float power;
      void main(){
        float y=paper.y;
        float strips=abs(fract(paper.x*10.)-.5);
        float rib=smoothstep(.39,.49,strips);
        float core=1.-smoothstep(.36,.94,y);
        vec3 light=mix(tint,vec3(1.,.67,.18),core*core*core);
        float weave=.93+.07*cos(102.*y);
        vec3 col=light*(.83+3.3*core)*weave*(1.-.26*rib);
        if(y<.33)col=vec3(5.8,2.93,.71);
        else if(y<.444||y>.897)col=tint*.19;
        else if(abs(y-.49)<.017||abs(y-.838)<.014)col=vec3(2.1,.92,.15);
        gl_FragColor=vec4(col*power,1.);
      }`
  }))
  mesh.frustumCulled=false
  mesh.visible=false
  function update(p:Passage,field:T.InstancedBufferGeometry){
    const time=p.festival
    const centers=field.getAttribute('point') as T.InstancedBufferAttribute
    const energy=field.getAttribute('flux') as T.InstancedBufferAttribute
    // The lanterns are appended last in both the full and compact fields.
    // Each buffer keeps its own visibility state across quality switches.
    const first=centers.count-sites.length
    const wasVisible=field.instanceCount===centers.count*centers.meshPerAttribute
    mesh.visible=time!==null&&time>start
    // Skip the entire tail of the light buffer until the first spark.
    field.instanceCount=(mesh.visible?centers.count:first)*centers.meshPerAttribute
    // Rewinding directly from the release must extinguish every light.
    if(time===null||!mesh.visible){
      if(!wasVisible)return
      energy.array.fill(0,first*3,(first+sites.length)*3)
      energy.addUpdateRange(first*3,sites.length*3)
      energy.needsUpdate=true
      return
    }
    const ox=p.piece.origin.x+p.x,oz=p.piece.origin.z+p.z
    for(let i=0;i<sites.length;i++){
      const s=sites[i],age=time-s.launch
      const lift=Math.max(0,age)
      const air=lift*lift/(lift+1.32)
      const wind=1.12*lift+.27*Math.sin(lift*1.4+s.spin)
      const swing=Math.sin(wind+s.spin)
      const breeze=air*smoothstep(lift,1,4)
      const x=s.x-ox+s.side*Math.min(2.2,lift*s.drift)+breeze*(.55+s.drift)+.68*(swing-Math.sin(s.spin))
      const z=s.z-oz+breeze*(.9+.58*Math.sin(s.spin))+1.15*(Math.sin(.88*lift+s.spin)-Math.sin(s.spin))
      // The shade opens out of a pinprick of light just before lift-off.
      const size=s.size*smoothstep(age,-1.7,-.22)
      const y=.51*size+air*s.rise
      const flicker=.94+.085*Math.sin(age*6.1+s.spin)+.056*Math.sin(age*13.1+3*s.spin)
      const power=smoothstep(age,-1.67,-.38)*flicker*(1+.28*Math.exp(-age*age*2))
      pose.setXYZW(i,x,y,z,size)
      fire.setXYZ(i,power,s.tint,.14*swing*smoothstep(lift,0,1.6))
      centers.setXYZ(first+i,x,y-.24*size,z)
      const flux=power*size*size*2.08
      energy.setXYZ(first+i,flux,flux*(.12+.26*s.tint),flux*.029)
    }
    for(const attr of [centers,energy]){
      attr.addUpdateRange(first*3,sites.length*3)
      attr.needsUpdate=true
    }
    pose.needsUpdate=fire.needsUpdate=true
  }
  return {mesh,update}
}
