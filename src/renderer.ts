import {lens} from './lens'
import {lightField} from './irradiance'
import * as T from 'three'
import {Kit} from './kit'
import {train, track, advance} from './train'
import {sizzler,turn} from './sizzler'
import {midway} from './midway'
import {fair,winter} from './motion'
import {lapland} from './lapland'
import {Lightmap} from './lightmap'
import {flurries} from './flurries'
import {christmasTrain,makeSupports} from './train'
import * as shader from './shaders'

const quad=(frag:string, uniforms:Record<string,T.IUniform>) => new T.ShaderMaterial({
  uniforms,vertexShader:shader.fullscreen,fragmentShader:frag,depthTest:false,depthWrite:false,
})
const target=(depthBuffer=false)=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer})

export function createRenderer(canvas:HTMLCanvasElement){
  const gpu=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false})
  if(!gpu.extensions.has('EXT_color_buffer_float')) throw Error('HDR rendering requires EXT_color_buffer_float.')
  gpu.autoClear=false
  gpu.setClearColor(0,0)
  gpu.info.autoReset=false
  const camera=new T.PerspectiveCamera(40,1,10,230)
  const reflection=camera.clone()
  const sun=new T.OrthographicCamera(-43,43,43,-43,.5,145)
  const shadow=new T.WebGLRenderTarget(2048,2048)
  shadow.depthTexture=new T.DepthTexture(2048,2048)
  const hdr=target(true), mirror=target(true), bloom=Array.from({length:6},()=>target())
  hdr.depthTexture=new T.DepthTexture(1,1)
  const optics=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,count:2,depthBuffer:false})
  bloom[0].texture.generateMipmaps=true
  bloom[0].texture.minFilter=T.LinearMipmapLinearFilter
  const lamp=new T.PerspectiveCamera(65,1,.105,12)
  const beamShadow=new T.WebGLRenderTarget(768,768)
  beamShadow.depthTexture=new T.DepthTexture(768,768)
  const u={
    beamShadow:{value:beamShadow.depthTexture},beamVP:{value:new T.Matrix4()},
    cycle:{value:0},winter:{value:false},
    baked:{value:null as T.Texture|null},fluxMap:{value:null as T.Texture|null},directionMap:{value:null as T.Texture|null},
    lighting:{value:true},defocus:{value:true},
    trainPos:{value:new T.Vector3()},
    joints:{value:[] as T.Matrix4[]}, power:{value:0}, travel:{value:0},
    aspect:{value:1}, fov:{value:1}, tilt:{value:0},
    viewToWorld:{value:camera.matrixWorld},
    spotPos:{value:[new T.Vector3(),new T.Vector3(1.1,.7,-15.5),new T.Vector3(15,.7,-15.5)]},
    spotDir:{value:Array.from({length:3},()=>new T.Vector3())},
    spotColor:{value:[new T.Vector3(.68,.39,.13),new T.Vector3(),new T.Vector3()]},
    steam:{value:Array.from({length:20},()=>new T.Vector4())},
    coach:{value:Array.from({length:4},()=>new T.Vector3())},
    lamps:{value:Array.from({length:4},()=>new T.Vector3())},
    shadowTex:{value:shadow.depthTexture},lightVP:{value:new T.Matrix4()},
    mirror:{value:mirror.texture}, size:{value:new T.Vector2()},
  }
  const surface=new T.ShaderMaterial({uniforms:u,vertexShader:shader.vertex,fragmentShader:shader.paint})
  function build(snow:boolean){
    const course=snow?winter:fair
    const map=new Lightmap(),kit=new Kit(),models=new T.Scene()
    kit.zone=2
    if(snow)christmasTrain(kit)
    else train(kit)
    kit.zone=1
    track(kit,course)
    for(const {top,shared} of makeSupports(course))if(!shared)map.occlude(top.x,top.z,.55,.52)
    if(snow)lapland(kit,map)
    else {
      sizzler(kit)
      kit.zone=0
      midway(kit)
      map.occlude(8,-9,12.2,.9)
    }
    kit.finish(models,surface)
    return {kit,models,course,field:lightField(kit,u),baked:map.texture()}
  }
  const worlds=[build(false),build(true)]
  const weather=flurries(u)
  const depth=new T.ShaderMaterial({uniforms:{joints:u.joints},vertexShader:shader.vertex,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',colorWrite:false})
  const floor=new T.Mesh(new T.PlaneGeometry(320,320),new T.ShaderMaterial({
    uniforms:u,vertexShader:shader.floorV,fragmentShader:shader.floorF
  }))
  floor.rotation.x=-Math.PI/2
  const sky=quad(shader.sky,u)
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),sky)
  screen.frustumCulled=false
  const blit=(material:T.ShaderMaterial,dest:T.WebGLRenderTarget|null)=>{
    screen.material=material
    gpu.setRenderTarget(dest)
    gpu.render(screen,camera)
  }
  const downs=bloom.map((_,i)=>quad(shader.down,{
    src:{value:i?bloom[i-1].texture:hdr.texture},first:{value:i===1},stepUV:{value:new T.Vector2()}
  }))
  const focus=quad(lens,{...u,src:{value:bloom[0].texture},depthMap:{value:hdr.depthTexture}})
  focus.glslVersion=T.GLSL3
  const final=quad(shader.composite,{lensColor:{value:optics.textures[0]},scattering:{value:optics.textures[1]},src:{value:hdr.texture},...Object.fromEntries(bloom.map((v,i)=>['b'+i,{value:v.texture}]))})
  function resize(){
    const w=innerWidth,h=innerHeight
    const ratio=Math.min(devicePixelRatio*1.35,Math.sqrt(3200000/(w*h)))
    gpu.setPixelRatio(ratio)
    gpu.setSize(w,h,false)
    gpu.getDrawingBufferSize(u.size.value)
    const {x,y}=u.size.value
    camera.aspect=u.aspect.value=w/h
    camera.fov=2*Math.atan(Math.max(.177,.286/camera.aspect))*180/Math.PI
    u.fov.value=Math.tan(camera.fov*Math.PI/360)*2
    camera.updateProjectionMatrix()
    hdr.setSize(x,y)
    optics.setSize(x>>1,y>>1)
    mirror.setSize(x>>1,y>>1)
    bloom.forEach((rt,i)=>{
      rt.setSize(Math.max(1,x>>(i+1)),Math.max(1,y>>(i+1)))
      const from=i?bloom[i-1]:hdr
      downs[i].uniforms.stepUV.value.set(1/from.width,1/from.height)
    })
  }
  resize()
  function render(time:number,snow=false){
    const {kit,models,course,field,baked}=worlds[Number(snow)]
    const {position,point,duration}=course
    u.joints.value=kit.joints
    u.baked.value=baked
    u.fluxMap.value=field.volume.textures[0]
    u.directionMap.value=field.volume.textures[1]
    u.winter.value=snow
    u.cycle.value=time/duration
    gpu.info.reset()
    const x=position(time)
    if(snow){
      // Reconstruct the stack at emission time instead of dragging old
      // steam along with the engine or losing it on a backwards seek.
      u.steam.value.forEach((puff,i)=>{
        const age=(u.cycle.value*20+i/20)%1
        const {p,t,up}=course.frame(position(time-age*duration/20)+2.55)
        p.addScaledVector(t,.35).addScaledVector(up,1.21)
        puff.set(p.x-age*.47,p.y+age*2.45,p.z+.24*Math.sin(5*age),age)
      })
    }
    u.travel.value=x
    u.trainPos.value.copy(point(x))
    u.power.value=snow?0:turn(kit,x)
    advance(kit,x,course)
    for(let i=0;i<3;i++) u.lamps.value[i].set(0,2.17,0).applyMatrix4(kit.joints[2+i])
    for(let i=0;i<4;i++)u.coach.value[i].set(0,1.39,0).applyMatrix4(kit.joints[i+6])
    u.lamps.value[3].set(2.2,1.38,0).applyMatrix4(kit.joints[5])
    u.spotPos.value[0].set(1.45,1.03,0).applyMatrix4(kit.joints[5])
    u.spotDir.value[0].set(1,-.14,0).transformDirection(kit.joints[5])
    u.spotDir.value[0].y-=.148
    u.spotDir.value[0].normalize()
    u.spotColor.value[0].set(snow?1.18:.62,snow?.516:.36,snow?.096:.113)
    lamp.position.copy(u.spotPos.value[0])
    lamp.lookAt(lamp.position.clone().add(u.spotDir.value[0]))
    lamp.updateMatrixWorld()
    u.beamVP.value.multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse)
    // The Sizzler's show lights hand over to the helix as the train
    // climbs. Both cones intersect the scenery and use the same lap clock.
    const phase=u.cycle.value*Math.PI*2
    const high=x>64||x< -23
    const mix=Number(high)
    const sweep=Math.sin(phase*5)
    const blue=u.spotPos.value[2],pink=u.spotPos.value[1]
    pink.set(1.1-21*mix,.7+8.2*mix,-15.5+5*mix)
    blue.set(15-25*mix,.7+6.4*mix,-15.5+9*mix)
    u.spotDir.value[1].set(.48+.64*sweep,.28-1.47*mix,1).normalize()
    u.spotDir.value[2].set(-.48+.64*Math.sin(phase*5+1.3),.28-1.32*mix,1.-1.62*mix).normalize()
    const fade=high?(x>0?(x-64)/14:(-23-x)/16):(x>0?(64-x)/11:(23+x)/11)
    const energy=snow?0:Math.min(1,Math.max(0,fade))*(high?.87:1)
    u.spotColor.value[1].set(.52,.019,.171).multiplyScalar(energy)
    u.spotColor.value[2].set(.013,.255,.58).multiplyScalar(energy)
    // Broad tracking, with the train's position averaged across several
    // metres of rail. The lens stays level as it negotiates the helix.
    const focusPoint=point(x-4).add(point(x+4)).add(point(x)).multiplyScalar(1/3)
    const lookX=focusPoint.x*.258
    const lookZ=-8+.237*(focusPoint.z+8)
    const aimY=2.28+.24*focusPoint.y
    const eyeX=lookX-12,eyeY=aimY+48,eyeZ=lookZ+84
    camera.position.set(eyeX,eyeY,eyeZ)
    camera.lookAt(lookX,aimY,lookZ)
    u.tilt.value=48/84
    reflection.copy(camera)
    reflection.position.y=-eyeY
    reflection.up.y=-1
    reflection.lookAt(lookX,-aimY,lookZ)
    sun.position.set(35,50,34)
    sun.lookAt(0,0,-8)
    sun.updateMatrixWorld()
    u.lightVP.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)
    gpu.setRenderTarget(field.volume)
    gpu.clear()
    if(u.lighting.value)gpu.render(field.mesh,camera)
    gpu.setRenderTarget(shadow)
    gpu.clear()
    models.overrideMaterial=depth
    gpu.render(models,sun)
    if(u.lighting.value){
      gpu.setRenderTarget(beamShadow)
      gpu.clear()
      gpu.render(models,lamp)
    }
    models.overrideMaterial=null
    if(!snow){
      gpu.setRenderTarget(mirror)
      gpu.clear()
      gpu.render(models,reflection)
    }
    gpu.setRenderTarget(hdr)
    gpu.clear()
    blit(sky,hdr)
    gpu.render(floor,camera)
    gpu.render(models,camera)
    if(snow)gpu.render(weather,camera)
    bloom.forEach((rt,i)=>blit(downs[i],rt))
    blit(focus,optics)
    blit(final,null)
  }
  return {render,resize,lighting:u.lighting,defocus:u.defocus}
}
