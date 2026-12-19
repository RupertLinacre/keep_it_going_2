import * as T from 'three'

// Snowflakes and chimney smoke have a periodic clock, so replay and
// scrubbing through the lap never accumulate or respawn a particle system.
export function flurries(uniforms:Record<string,T.IUniform>){
  const count=2300,geometry=new T.BufferGeometry()
  const points=new Float32Array(count*3)
  let seed=5768
  function next(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<count;i++){
    points[i*3]=next()*76-38
    points[i*3+1]=next()*18
    points[i*3+2]=next()*56-36
  }
  geometry.setAttribute('position',new T.BufferAttribute(points,3))
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      uniform float cycle;
      uniform vec2 surfaceOrigin;
      uniform bool endless;
      uniform vec3 stacks[24];
      uniform vec2 size;
      uniform vec3 spotPos[3],spotDir[3];
      uniform bool lighting;
      varying float warm;
      varying float kind,brightness;
      void main(){
        vec3 p=position;
        kind=0.;warm=0.;
        if(gl_VertexID<100){
          float age=fract(cycle*4.+float(gl_VertexID%20)/20.);
          vec3 stack=gl_VertexID<20?vec3(-6.57,7.2,-7.77):gl_VertexID<40?vec3(1.75,5.21,-10.47):
            gl_VertexID<60?vec3(-15.84,4.9,-10.03):gl_VertexID<80?vec3(24.49,4.78,-6.32):vec3(20.71,4.61,5.72);
          if(endless)stack=stacks[gl_VertexID%24];
          p=stack+vec3(-2.3*age*age+.22*sin(age*8.+cycle*25.1327),4.27*age,.06*sin(age*17.));
          kind=1.;
          brightness=.135*(1.-age);
          gl_PointSize=(.58+1.25*age)*size.y/33.;
        }else{
          if(endless)p.xz=mod(p.xz+vec2(38.,36.)-surfaceOrigin,vec2(76.,56.))-vec2(38.,36.);
          p.y=mod(position.y-cycle*36.,18.);
          p.x+=sin(position.y+cycle*12.56637)*.91;
          p.z+=cos(position.x+cycle*6.283185)*.51;
          brightness=(.14+.32*fract(position.x))*smoothstep(0.,2.,p.y)*smoothstep(0.,3.,18.-p.y);
          vec3 v=p-spotPos[0];
          float d=dot(v,spotDir[0]);
          if(lighting&&d>.0&&d<8.)
            warm=1.-smoothstep(.0,.28*d+.24,length(v-d*spotDir[0]));
          gl_PointSize=max(1.,size.y*(.00112+.0026*fract(position.z)));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float ambient;
      varying float warm;
      varying float kind,brightness;
      void main(){
        float a=1.-smoothstep(.16,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(ambient*mix(vec3(.88,.93,1.),vec3(.44,.46,.56),kind)+vec3(3.,1.15,.2)*warm,a*brightness);
      }`
  })
  const snow=new T.Points(geometry,material)
  snow.frustumCulled=false
  return snow
}
