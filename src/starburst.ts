import * as T from 'three'
import {glintFragment} from './glints.ts'
import {tau} from './motion.ts'
import {fir} from './tree-climb.ts'

// Each comet and the beads in its wake share one ballistic trajectory.
// All particles are evaluated from the summit clock on the GPU, so pause,
// speed changes and replay also work in the middle of a burst.
export function starburst(uniforms:Record<string,T.IUniform>){
  const velocities:number[]=[],sparks:number[]=[],colours:number[]=[]
  let seed=128
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  function comet(x:number,y:number,z:number,start:number,life:number,color:number,tails:number){
    const rgb=new T.Color(color)
    for(let j=0;j<=tails;j++){
      const lag=j/Math.max(1,tails)
      velocities.push(x,y,z)
      colours.push(rgb.r,rgb.g,rgb.b)
      sparks.push(start,life,lag,random())
    }
  }
  for(let i=0;i<68;i++){
    const a=tau*(i+random()*.45)/68,s=6.6+4*random()
    comet(s*Math.sin(a),s*Math.cos(a)+2,random()*8-4,random()*.055,
      1.05+random()*.55,i%3?0xffba37:0xfff4b0,24)
  }
  for(const side of [-1,1])for(let i=0;i<34;i++){
    const a=.24+1.05*random(),s=9+4*random()
    const hue=i%3===0?0xffc433:side<0?0xff306b:0x28ffe0
    comet(side*s*Math.sin(a),s*Math.cos(a),random()*6-3,
      .32+i*.009+random()*.17,1.12+random()*.48,hue,17)
  }
  for(let i=0;i<310;i++){
    const a=random()*tau,s=3+random()*6
    comet(s*Math.cos(a),s*Math.sin(a)+1,random()*5-2,random()*1.39,
      .28+random()*.49,i%2?0xffe985:0xff9432,0)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(velocities,3))
  geo.setAttribute('spark',new T.Float32BufferAttribute(sparks,4))
  geo.setAttribute('colour',new T.Float32BufferAttribute(colours,3))
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:/* glsl */`
      attribute vec4 spark;
      attribute vec3 colour;
      uniform vec2 treeCue,size;
      uniform vec2 scroll;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        float lag=spark.z,seed=spark.w;
        float age=treeCue.y-spark.x-.31*lag;
        float f=age/spark.y;
        if(f<0.||f>1.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 p=vec3(-scroll.x,${fir.starY.toFixed(2)},${fir.z.toFixed(2)}-scroll.y);
        // Linear drag on the spray and a quadratic fall under gravity.
        p+=position*((1.-exp(-.45*age))/.45);
        p.y-=4.65*age*age;
        p.xy+=lag*lag*.3*vec2(sin(seed*68.),cos(seed*45.));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float scale=size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
        float pulse=pow(.5+.5*sin(seed*204.+age*29.),6.);
        float head=lag==0.?1.:0.;
        float ray=head*(.65+2.4*pulse);
        float fall=(1.-smoothstep(.52,1.,f))*smoothstep(0.,.055,age);
        gl_PointSize=max(2.,scale*(.29+.46*head+.49*ray)*(1.-.63*lag));
        glint=vec4(ray,head>0.?98.:14.,cos(seed),sin(seed));
        tint=colour*(.78+2.1*pulse+head*1.25)*fall*(1.-lag);
      }
    `,fragmentShader:glintFragment
  })
  const points=new T.Points(geo,material)
  points.frustumCulled=false
  return points
}
