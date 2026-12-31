import {viewport,type Viewport} from './viewport'
import {groundFillsView,groundExtent} from './ground-view'
import {iceReflection} from './ice-reflection'
import {fireShow,flashUniforms} from './fire-show'
import {fells} from './fells'
import {clusteredLights,clusterUniforms} from './clusters'
import type {Look} from './study/looks'
import {sapphire} from './sapphire'
import {moonlight} from './moonlight'
import type {VillageFir} from './tour-scenery'
import {stream} from './stream'
import {glitter} from './sleigh'
import {auroraColour} from './aurora'
import {snowCrystals} from './crystals'
import {glints} from './glints'
import {lens} from './lens'
import {loopSparks} from './loop-sparks'
import {rideSmoke} from './ride-smoke'
import {sweepWaltzer} from './waltzer-show'
import {alignField,lightField} from './irradiance'
import * as T from 'three'
import {makeWorld} from './world'
import {sampleTransport,transportUniforms,type Transport} from './transport'
import {sampleTour,type TourLighting} from './tour-light'
import {advance,leadOffset} from './train'
import {drive,fair,winter} from './motion'
import {width,tourSeed,tourStats} from './journey'
import {midnight} from './clock-tower'
import {caveGlitter,globeEffects} from './winter-effects'
import {bonfireSeed,cave,globe,districts} from './tour'
import {wheelHeight,wheelZ,swingZ as spiralZ} from './midway-layout'
import {waveswinger,swingDrive,poseSwing,seats,chain} from './waveswinger'
import {turn,marquee} from './sizzler'
import {flurries} from './flurries'
import {starburst} from './starburst'
import {flightSparkles} from './reindeer'
import {fir} from './tree-climb'
import * as shader from './shaders'

const quad=(frag:string, uniforms:Record<string,T.IUniform>) => new T.ShaderMaterial({
  uniforms,vertexShader:shader.fullscreen,fragmentShader:frag,depthTest:false,depthWrite:false,
})
// The gallery can override the village style and camera independently.
export type LightingStudy={
  decorate:VillageFir|null
  look?:Look
  zoom:number
}
export function createRenderer(canvas:HTMLCanvasElement|OffscreenCanvas,fast=true,study?:LightingStudy,size?:Viewport){
  // These targets contain positive RGB radiance only. Pack it into 32
  // bits per texel, keeping the full exponent range for bright glints.
  const target=(depthBuffer=false)=>new T.WebGLRenderTarget(1,1,fast
    ?{format:T.RGBFormat,type:T.UnsignedInt101111Type,depthBuffer}
    :{type:T.HalfFloatType,depthBuffer})
  const gpu=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false})
  if(!gpu.extensions.has('EXT_color_buffer_float')) throw Error('HDR rendering requires EXT_color_buffer_float.')
  gpu.autoClear=false
  gpu.setClearColor(0,0)
  gpu.info.autoReset=false
  const camera=new T.PerspectiveCamera(40,1,10,230)
  const reflection=camera.clone(),ice=iceReflection()
  const sun=new T.OrthographicCamera(-43,43,43,-43,.5,145)
  // These passes consume depth only. Use the smallest colour attachment
  // supported by WebGLRenderer and keep full-resolution depth textures.
  const shadow=new T.WebGLRenderTarget(2048,2048,{format:T.RedFormat})
  shadow.depthTexture=new T.DepthTexture(2048,2048)
  const hdr=target(true), mirror=target(true), bloom=Array.from({length:6},()=>target())
  hdr.depthTexture=new T.DepthTexture(1,1)
  const optics=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,count:2,depthBuffer:false})
  bloom[0].texture.generateMipmaps=true
  bloom[0].texture.minFilter=T.LinearMipmapLinearFilter
  const lamp=new T.PerspectiveCamera(65,1,.105,12)
  const beamShadow=new T.WebGLRenderTarget(768,768,{format:T.RedFormat})
  beamShadow.depthTexture=new T.DepthTexture(768,768)
  const neutral=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1)
  neutral.needsUpdate=true
  let running:ReturnType<typeof stream>|undefined
  const moon=moonlight()
  let show:ReturnType<typeof fireShow>|undefined
  const u={
    ...flashUniforms(),bonfire:{value:false},
    lanternSky:{value:0},passage:{value:1},flightX:{value:-56},
    endless:{value:false},tour:{value:false},scroll:{value:new T.Vector2()},surfaceOrigin:{value:new T.Vector2()},quality:{value:2},
    rideCenter:{value:new T.Vector2(8,-9)},swingCenter:{value:new T.Vector2(-31.9,-7.7)},
    midway:{value:0},shows:{value:Array.from({length:5},()=>new T.Vector2())},riders:{value:new T.Vector4()},
    waltzerGain:{value:0},
    clockCue:{value:0},winterCue:{value:new T.Vector2()},globeExit:{value:0},iceMirror:{value:false},
    treeCue:{value:new T.Vector2(-1,-10)},loopTravel:{value:-1},
    stacks:{value:Array.from({length:24},()=>new T.Vector3())},
    kernels:{value:neutral},
    ...transportUniforms(),...clusterUniforms(),
    beamShadow:{value:beamShadow.depthTexture as T.Texture},beamVP:{value:new T.Matrix4()},
    swingPower:{value:0},swingAngle:{value:0},chairs:{value:Array.from({length:seats},()=>new T.Vector3())},
    cycle:{value:0},rideAngle:{value:0},winter:{value:false},
    villageDistance:{value:0},windowMap:{value:neutral},
    pavement:{value:neutral as T.Texture},baked:{value:null as T.Texture|null},fluxMap:{value:null as T.Texture|null},directionMap:{value:null as T.Texture|null},
    fieldRows:{value:4},fieldOffset:{value:new T.Vector2()},ambient:{value:1},lighting:{value:true},defocus:{value:true},
    auroraLight:{value:new T.Vector3()},
    trainPos:{value:new T.Vector3()},answerBoost:{value:0},
    joints:{value:[] as T.Matrix4[]}, power:{value:0}, travel:{value:0},
    focusDepth:{value:97},aspect:{value:1}, fov:{value:1}, tilt:{value:0},
    viewToWorld:{value:camera.matrixWorld},
    spotPos:{value:[new T.Vector3(),new T.Vector3(1.1,.7,-15.5),new T.Vector3(15,.7,-15.5)]},
    spotDir:{value:Array.from({length:3},()=>new T.Vector3())},
    showLights:{value:false},
    spotColor:{value:[new T.Vector3(.68,.39,.13),new T.Vector3(),new T.Vector3()]},
    coach:{value:Array.from({length:5},()=>new T.Vector3())},
    lamps:{value:Array.from({length:4},()=>new T.Vector3())},
    shadowTex:{value:shadow.depthTexture as T.Texture},lightVP:{value:new T.Matrix4()},
    mirror:{value:mirror.texture}, size:{value:new T.Vector2()},
  }
  // The compact path samples hardware depth and stores only eight bytes
  // of material data per pixel. The reference layout uses sixteen.
  const gbuffer=new T.WebGLRenderTarget(1,1,{count:2,type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  if(fast){
    gbuffer.depthTexture=new T.DepthTexture(1,1)
    gbuffer.textures[0].type=T.UnsignedByteType
    gbuffer.textures[1].type=T.UnsignedInt101111Type
    gbuffer.textures[1].format=T.RGBFormat
  }else{
    gbuffer.textures[0].format=T.RGFormat
    gbuffer.textures[1].type=T.HalfFloatType
  }
  const surface=new T.ShaderMaterial({uniforms:u,vertexShader:shader.vertex,fragmentShader:shader.geometry,glslVersion:T.GLSL3})
  const reflected=new T.ShaderMaterial({uniforms:u,vertexShader:shader.vertex,fragmentShader:shader.reflected})
  const resolve=quad(shader.paint,{...u,...moon.uniforms,surfaceDepth:{value:gbuffer.depthTexture},surfaces:{value:gbuffer.textures[0]},colours:{value:gbuffer.textures[1]}})
  resolve.depthWrite=resolve.depthTest=true
  function build(snow:boolean){
    const {kit,map}=makeWorld(snow)
    if(!snow){marquee(kit);waveswinger(kit)}
    const magic=snow?glitter(kit,u):null
    const models=new T.Scene()
    kit.finish(models,surface)
    const field=lightField(kit,u)
    const clusters=clusteredLights(kit,field.mesh.geometry,u)
    return {kit,models,magic,lanterns:null,fountains:null,stars:glints(kit,u),field,clusters,windows:null,pavement:null,baked:map.texture(),direct:snow?map.texture(true):null}
  }
  const worlds:ReturnType<typeof build>[]=[]
  const glacialDust=caveGlitter(u)
  const {shell,flakes}=globeEffects(u,mirror.texture)
  const viewVolume=new T.Frustum(),projection=new T.Matrix4()
  const iceBounds=new T.Sphere(new T.Vector3(),cave.radius)
  const dome=new T.Sphere(shell.position,globe.radius)
  const weather=flurries(u)
  let mist:ReturnType<typeof rideSmoke>|undefined
  const fireworks=starburst(u)
  const sparks=loopSparks(u)
  const hoofprints=flightSparkles(u)
  const depth=new T.ShaderMaterial({uniforms:u,vertexShader:shader.vertex,fragmentShader:'void main(){gl_FragColor=vec4(1.);}',colorWrite:false})
  // Shade the broad ground lighting once per 2x2 block. Rasterise the same
  // plane at output resolution to retain exact depth at feet and railings.
  const ground=target()
  let crystals:ReturnType<typeof snowCrystals>|undefined
  const groundSize={value:new T.Vector2()}
  const floor=new T.Mesh(new T.PlaneGeometry(groundExtent,groundExtent),new T.ShaderMaterial({
    uniforms:{...u,...moon.uniforms,size:groundSize},vertexShader:shader.floorV,fragmentShader:shader.floorF,
    depthTest:false,depthWrite:false
  }))
  const base=new T.Mesh(floor.geometry,new T.ShaderMaterial({
    uniforms:{size:u.size,src:{value:ground.texture}},
    vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D src;
      uniform vec2 size;
      void main(){gl_FragColor=texture2D(src,gl_FragCoord.xy/size);}`
  }))
  base.rotation.x=floor.rotation.x=-Math.PI/2
  // Draw the sky at the far plane after the floor. Only pixels with
  // untouched depth need the procedural stars and searchlights.
  const sky=quad(shader.sky,u)
  sky.vertexShader='varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}'
  sky.depthTest=true
  sky.depthFunc=T.EqualDepth
  let hills:ReturnType<typeof fells>|undefined
  const aurora=quad(shader.northernLights,u)
  aurora.transparent=true
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),sky)
  screen.frustumCulled=false
  const blit=(material:T.ShaderMaterial,dest:T.WebGLRenderTarget|null)=>{
    screen.material=material
    gpu.setRenderTarget(dest)
    gpu.render(screen,camera)
  }
  function background(){
    gpu.setRenderTarget(ground)
    // Keep the original sky composition on low pans. Skip it entirely
    // when even the corner pixels are guaranteed to be under the floor.
    const beyond=(camera.aspect<1.2||camera.aspect>3||u.tilt.value<.36)&&!groundFillsView(camera)
    if(beyond)gpu.clear()
    gpu.render(floor,camera)
    gpu.setRenderTarget(hdr)
    gpu.clear()
    gpu.render(base,camera)
    if(beyond&&!u.bulbOnly.value)blit(sky,hdr)
    if(u.bulbOnly.value)return
    // The moon sets behind the hills. The aurora washes over them
    // as the sleigh climbs away from the village.
    if(u.lanternSky.value>0)blit(aurora,hdr)
    if(u.tour.value&&u.winter.value)gpu.render(hills??=fells(u,ground.texture),camera)
    if(Math.abs(u.flightX.value)<56)blit(aurora,hdr)
  }
  const downs=bloom.map((_,i)=>quad(shader.down,{
    src:{value:i?bloom[i-1].texture:hdr.texture},first:{value:i===1},stepUV:{value:new T.Vector2()}
  }))
  const glowMaps=Object.fromEntries(bloom.map((v,i)=>['b'+i,{value:v.texture}]))
  const focus=quad(lens,{...u,...glowMaps,sparkFocus:sparks.focus,src:{value:bloom[0].texture},depthMap:{value:hdr.depthTexture}})
  focus.glslVersion=T.GLSL3
  const final=quad(shader.composite,{...glowMaps,...moon.uniforms,passage:u.passage,bulbOnly:u.bulbOnly,lensColor:{value:optics.textures[0]},scattering:{value:optics.textures[1]},src:{value:hdr.texture}})
  if(study)for(const material of [resolve,floor.material])material.defines.GALLERY=1
  if(fast)for(const material of [surface,resolve,focus,final])material.defines.COMPACT=1
  let mobile=false,portrait=false
  function resize(next?:Viewport){
    if(next)size=next
    const view=size??('clientWidth' in canvas?viewport(canvas):null)
    if(!view)throw Error('Missing canvas dimensions')
    mobile=view.mobile
    portrait=view.portrait
    const {width:w,height:h,density:devicePixelRatio}=view
    // Spend fewer pixels on supersampling on dense phone screens. High
    // keeps the full resolution budget for devices that can sustain it.
    const density=mobile&&u.quality.value<2
      ? Math.min(Math.max(1.35,devicePixelRatio),u.quality.value===0?2:2.5)
      : devicePixelRatio*1.35
    const ratio=Math.min(density,Math.sqrt([1440000,2250000,3200000][u.quality.value]/(w*h)))
    gpu.setPixelRatio(ratio)
    gpu.setSize(w,h,false)
    gpu.getDrawingBufferSize(u.size.value)
    const {x,y}=u.size.value
    camera.aspect=u.aspect.value=w/h
    // Narrow the field of view for both the camera and the shader rays.
    const magnification=study?.zoom??(portrait?1.7*1.5:mobile?1.7:1)
    camera.fov=2*Math.atan(Math.max(.177,.286/camera.aspect)/magnification)*180/Math.PI
    u.fov.value=Math.tan(camera.fov*Math.PI/360)*2
    camera.updateProjectionMatrix()
    ground.setSize(Math.max(1,x>>1),Math.max(1,y>>1))
    groundSize.value.set(ground.width,ground.height)
    gbuffer.setSize(x,y)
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
  function render(time:number,snow:boolean,mode:number,transport?:Transport,seed?:string,quality=2,tour=false,compiled?:TourLighting,blend=1){
    const fire=tour&&!snow&&seed===bonfireSeed
    u.bonfire.value=fire
    if(tour&&!fire)seed=tourSeed
    if(compiled&&tour&&compiled.length!==tourStats(snow,seed).length)compiled=undefined
    moon.select(tour&&snow?(study?study.look:sapphire):undefined)
    const variant=tour?(fire?2:Number(snow)):undefined
    const atlas=fast&&tour&&compiled?.snow===snow&&mode!==4&&u.lighting.value?compiled.visibility:undefined
    u.shadowTex.value=atlas?.moon??shadow.depthTexture!
    u.beamShadow.value=atlas?.beam??beamShadow.depthTexture!
    if(u.quality.value!==quality){u.quality.value=quality;resize()}
    if(running&&(seed!==running.seed||snow!==running.snow||tour!==running.journey.tour||study?.decorate!==running.decorate)){
      running.dispose()
      running=undefined
    }
    if(seed!==undefined&&!running)running=stream(seed,snow,surface,u,tour,study?.decorate)
    const pass=running?.journey.at(time)
    if(fire&&pass){
      show??=fireShow(u,pass.piece)
      show.update(pass,quality)
    }
    const fixed=snow?winter:fair
    const world=pass?running!.update(pass):(worlds[Number(snow)]??=build(snow))
    const {kit,models,magic,lanterns,fountains,stars,field,pavement,windows,baked,direct}=world
    u.loopTravel.value=pass?.piece.feature?.name==='wheel'?pass.d+leadOffset-pass.piece.feature.entry:-1
    const course=pass??fixed
    const {point}=course
    u.endless.value=!!pass
    const gate=pass&&tour?Math.min(pass.id===0?pass.d:Infinity,
      pass.id===districts(snow,seed).length-1?pass.piece.length-pass.d:Infinity):Infinity
    u.passage.value=T.MathUtils.smoothstep(gate,.8,6.9)
    u.tour.value=tour
    u.scroll.value.set(pass?.x??0,pass?.z??0)
    if(pass?.lights)u.treeCue.value.set(pass.lights.turn,pass.lights.age)
    else if(pass&&snow&&(tour?pass.id>1:running!.journey.get(pass.id-1).tree))u.treeCue.value.set(4,10)
    else u.treeCue.value.set(-1,-10)
    if(pass)u.surfaceOrigin.value.set((pass.piece.origin.x+pass.x)%4096,pass.piece.origin.z+pass.z)
    else u.surfaceOrigin.value.set(0,0)
    if(tour)alignField(u.fieldOffset.value,u.surfaceOrigin.value)
    else u.fieldOffset.value.set(0,0)
    u.clockCue.value=(pass?.metres??0)-midnight
    const afterGlobe=pass?.piece.flight?100:-100
    u.globeExit.value=pass?.winter?.globeExit??afterGlobe
    u.winterCue.value.set(pass?.winter?.cave??afterGlobe,pass?.winter?.globe??afterGlobe)
    u.rideCenter.value.set(8,-9)
    u.swingCenter.value.set(-31.9,-7.7)
    u.joints.value=kit.joints
    // The grid comparison keeps the camera, glow, GI and light phases fixed.
    u.mode.value=pass?1:transport?(mode===3?2:mode):0
    u.clustered.value=u.mode.value!==0&&mode!==3&&(quality>0||mode===4)
    u.bulbOnly.value=mode===4&&u.clustered.value
    u.villageDistance.value=pass?.metres??0
    if(tour&&snow&&!study)auroraColour(u.auroraLight.value,u.villageDistance.value)
    u.windowMap.value=windows??neutral
    u.pavement.value=pavement??neutral
    u.baked.value=u.mode.value!==0&&direct?direct:baked
    u.fieldRows.value=field.rows
    u.fluxMap.value=field.volume.textures[0]
    u.directionMap.value=field.volume.textures[1]
    u.winter.value=snow
    u.cycle.value=pass?(time%20)/20:time/fixed.duration
    if(magic)magic.update(u.cycle.value,field.mesh.geometry,u.mode.value!==0,pass)
    else kit.joints[11].makeTranslation(0,u.mode.value?0:-500,0)
    const volumes=!!atlas&&u.clustered.value&&field.bindKernels(atlas.profiles)
    // Specialise both lighting shaders when the world or data availability changes.
    if(resolve.defines.TOUR!==variant||!!resolve.defines.BAKED_SHADOWS!==!!atlas||!!resolve.defines.VOLUMES!==volumes){
      for(const material of [resolve,floor.material]){
        if(tour)material.defines.TOUR=variant
        else delete material.defines.TOUR
        if(volumes)material.defines.VOLUMES=1
        else delete material.defines.VOLUMES
        if(atlas)material.defines.BAKED_SHADOWS=1
        else delete material.defines.BAKED_SHADOWS
        material.needsUpdate=true
      }
    }
    u.kernels.value=volumes?atlas.kernels:neutral
    const probes=volumes?field.fast:u.clustered.value?field.diffuse:field.mesh
    if(lanterns&&pass)lanterns.update(pass,probes.geometry)
    gpu.info.reset()
    const x=pass?.d??fixed.position(time)
    u.tourBlend.value=0
    if(pass){
      u.skyAccess.value=neutral
      if(tour&&compiled?.snow===snow&&u.lighting.value&&!u.bulbOnly.value){
        u.tourBlend.value=blend
        u.skyAccess.value=compiled.ground
        u.sceneGI.value=compiled.scenery
        u.trainGI.value=compiled.train
        u.trainMix.value=sampleTour(u.tourTiles.value,compiled,pass.metres)
      }
    }else if(transport)sampleTransport(u,transport,fixed,x)
    u.travel.value=pass?(pass.metres%(Math.PI*40)):x
    u.trainPos.value.copy(point(x))
    const driven=pass&&!snow&&!fire?running!.animate(pass,kit):null
    u.midway.value=driven?.current.zone??0
    if(driven)u.shows.value=driven.shows
    if(driven)u.riders.value.copy(driven.riders)
    u.rideAngle.value=snow?0:driven?.angle??drive(x).angle
    u.power.value=snow||fire?0:driven?.power??turn(kit,x)
    const swing=snow||fire?null:driven?.swing??swingDrive(x)
    u.swingPower.value=swing?.power??0
    u.swingAngle.value=swing?.angle??0
    if(swing){
      if(!pass)poseSwing(kit,swing)
      u.chairs.value.forEach((p,i)=>p.set(0,-chain,0).applyMatrix4(kit.joints[13+i]))
    }
    advance(kit,x,course)
    running?.bounds?.update(kit.joints)
    for(let i=0;i<3;i++) u.lamps.value[i].set(0,2.17,0).applyMatrix4(kit.joints[2+i])
    for(let i=0;i<5;i++)u.coach.value[i].set(0,1.39,0).applyMatrix4(kit.joints[i+5])
    u.lamps.value[3].set(2.2,1.38,0).applyMatrix4(kit.joints[5])
    u.spotPos.value[0].set(1.45,1.03,0).applyMatrix4(kit.joints[5])
    u.spotDir.value[0].set(1,-.14,0).transformDirection(kit.joints[5])
    u.spotDir.value[0].y-=.148
    u.spotDir.value[0].normalize()
    u.spotColor.value[0].set(snow?1.18:.62,snow?.516:.36,snow?.096:.113)
    if(pass?.flightX!=null)u.spotColor.value[0].multiplyScalar(.22+.78*T.MathUtils.smoothstep(Math.abs(pass.flightX),26,46))
    lamp.position.copy(u.spotPos.value[0])
    lamp.lookAt(lamp.position.clone().add(u.spotDir.value[0]))
    lamp.updateMatrixWorld()
    u.beamVP.value.multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse)
    // The Sizzler's show lights hand over to the helix as the train
    // climbs. Both cones intersect the scenery and use the same lap clock.
    const phase=u.cycle.value*Math.PI*2
    const high=!pass&&(x>64||x< -23)
    const mix=Number(high)
    const sweep=Math.sin(phase*5)
    const blue=u.spotPos.value[2],pink=u.spotPos.value[1]
    pink.set(1.1-21*mix,.7+8.2*mix,-15.5+5*mix)
    blue.set(15-25*mix,.7+6.4*mix,-15.5+9*mix)
    u.spotDir.value[1].set(.48+.64*sweep,.28-1.47*mix,1).normalize()
    u.spotDir.value[2].set(-.48+.64*Math.sin(phase*5+1.3),.28-1.32*mix,1.-1.62*mix).normalize()
    const fade=high?(x>0?(x-64)/14:(-23-x)/16):(x>0?(64-x)/11:(23+x)/11)
    let energy=snow?0:pass?u.power.value:Math.min(1,Math.max(0,fade))*(high?.87:1)
    if(driven&&pass){
      const {zone,radius}=driven.current
      const z=driven.current.z-pass.z
      const cx=driven.current.x-pass.x
      pink.set(cx-6,.7,z-6)
      blue.set(cx+6,.7,z-6)
      if(tour)energy=driven.current.name==='sizzler'?energy*driven.gain:0
      if(driven.current.name==='track'){
        pink.set(cx-9,.42,13)
        blue.set(cx+9,.42,13)
        u.spotDir.value[1].subVectors(point(x+2),pink).normalize()
        u.spotDir.value[2].subVectors(point(x-2),blue).normalize()
        energy=driven.gain*.78
      }else if(zone>=10){
        // Cross two beams from the front corners of the platform. Sweep
        // across the moving cars, but tilt up onto the taller structures.
        const reach=radius*.62
        const aim=zone===11?3:zone===14?11:7
        const pan=2.6*Math.sin(driven.t*Math.PI*6)
        pink.set(cx-reach,.7,z+reach)
        blue.set(cx+reach,.7,z+reach)
        u.spotDir.value[1].set(reach+pan,aim,-reach).normalize()
        u.spotDir.value[2].set(-reach+pan,aim,-reach).normalize()
        energy=driven.gain*.84
      }
    }
    u.spotColor.value[1].set(.52,.019,.171).multiplyScalar(energy)
    u.spotColor.value[2].set(.013,.255,.58).multiplyScalar(energy)
    const stage=tour&&driven?driven.shows[1].x:0
    const haze=sweepWaltzer(u,kit.joints[31],stage)
    u.waltzerGain.value=haze
    // Skip the two extra lens integrations only when both beams are
    // completely dark, including during the Waltzer handover.
    u.showLights.value=u.spotColor.value[1].lengthSq()+u.spotColor.value[2].lengthSq()>0
    // Broad tracking, with the train's position averaged across several
    // metres of rail. The lens stays level as it negotiates the helix.
    const focusPoint=point(x-4).add(point(x+4)).add(point(x)).multiplyScalar(1/3)
    // Ease out to show both rides at replay, then follow the driven one.
    const overview=snow||pass?0:1-T.MathUtils.smoothstep(Math.abs(fixed.wrap(x+21)),1,24)
    const trackX=focusPoint.x*.258-(swing?.follow??0)*15.7
    // Keep the full inversion and the platform in frame together.
    const reveal=driven?.current.name==='wheel'&&pass?.id===0?T.MathUtils.smoothstep(-pass.x,0,width*.5):0
    const wheelView=driven?1-T.MathUtils.smoothstep(driven.wheelDistance,13,42)*(1-reveal):0
    const spiral=pass?.piece.feature?.name==='swing'?1-T.MathUtils.smoothstep(Math.abs(pass.x),4,28):0
    const element=pass?.piece.element
    const stunt=pass&&element?1-T.MathUtils.smoothstep(Math.abs(pass.x),8,25):0
    // Hold the tree in frame while the train circles behind it. Leave
    // headroom for the comet trails until the first part of the descent.
    const opening=pass?.lights&&pass.id===0?T.MathUtils.smoothstep(-pass.x,2,28):0
    const tree=pass?.lights?1-T.MathUtils.smoothstep(pass.id===0?pass.x:Math.abs(pass.x),6,28):0
    const climb=pass?.lights?T.MathUtils.smoothstep(pass.lights.turn,1.1,fir.turns):0
    const framing=wheelView+spiral+stunt+tree
    const airX=pass?.flightX
    u.flightX.value=airX??-56
    const flight=airX==null?0:1-T.MathUtils.smoothstep(Math.abs(airX),39,56)
    // The wide shots hold the landmarks while the train crosses the
    // frame. Follow the smoothed train position more closely on phones,
    // keeping the lead room for the reindeer during the flight.
    const follow=mobile ? (fire?.78:.66)*(1-flight) : 0
    let lookX=pass?.view?focusPoint.x*follow:pass?(3.7+focusPoint.x*.14)*(1-.87*framing)+.13*spiral*focusPoint.x+13.5*reveal+12.8*opening+.85*flight:T.MathUtils.lerp(trackX,-10.1,overview)
    let zoom=pass?.view?.zoom??(1+.17*overview+.038*wheelView-.113*spiral+.055*reveal-(element==='topHat'?.08:.19)*stunt+.03*tree+.084*opening-.402*flight)
    const focusZ=pass?-5+.18*(focusPoint.z-6):-8+.237*(focusPoint.z+8)
    const spiralFocus=T.MathUtils.lerp(spiralZ,focusPoint.z,.11)
    const rideZ=T.MathUtils.lerp(T.MathUtils.lerp(focusZ,spiralFocus,spiral),wheelZ,wheelView)
    let lookZ=pass?.view?T.MathUtils.lerp(-8,focusPoint.z,follow):T.MathUtils.lerp(T.MathUtils.lerp(rideZ+9*stunt,fir.z,tree),focusPoint.z,flight)
    const followY=T.MathUtils.lerp(2.28+.24*focusPoint.y,5.3+.16*focusPoint.y,spiral)
    const centre=element==='topHat'?10:element==='heartline'?4:7.4
    const rideY=T.MathUtils.lerp(T.MathUtils.lerp(followY,wheelHeight,wheelView),centre,stunt)
    const teamY=flight?(focusPoint.y+point(x+9).y)*.5+1.6:0
    let aimY=pass?.view?T.MathUtils.lerp(pass.view.y,focusPoint.y+1.5,follow):T.MathUtils.lerp(T.MathUtils.lerp(rideY,8.7+2.74*climb,tree),teamY,flight)
    if(portrait&&flight){
      // Frame the whole team from the last sleigh to the lead reindeer.
      // Shorter viewports need more headroom over the crest.
      aimY=T.MathUtils.lerp(aimY,(point(x-3).y+point(x+12).y)*.5+1,flight)
      zoom*=T.MathUtils.lerp(1,T.MathUtils.clamp(camera.aspect*1.18,1.35,1.9),flight)
    }
    if(fire&&mobile){
      zoom*=1.19+.24*(pass?.view?.sky??0)
      aimY+=1.65
    }
    // Hold the whole spiral in frame through the rear turn and touchdown.
    const glass=(pass?.winter?.globe??-100)-leadOffset
    const exit=u.globeExit.value-leadOffset
    const close=T.MathUtils.smoothstep(Math.min(glass,-exit),-29,0)
    const descent=T.MathUtils.smoothstep(pass?.winter?.descent??0,0,1)
    if(close){
      const span=u.fov.value*97*Math.min(1,camera.aspect)
      zoom=T.MathUtils.lerp(zoom,(29.7-3*descent)/span,close)
      aimY=T.MathUtils.lerp(aimY,10.4-2.8*descent,close)
      lookX=T.MathUtils.lerp(lookX,globe.x-u.surfaceOrigin.value.x,close)
      lookZ=T.MathUtils.lerp(lookZ,globe.z-u.surfaceOrigin.value.y,close)
    }
    u.focusDepth.value=97*zoom
    // Swing round towards the cutaway during the approach, then settle
    // back to the usual tabletop angle before the snow globe.
    const grotto=pass?.winter?1-T.MathUtils.smoothstep(Math.abs(pass.winter.cave),9,39):0
    const festival=pass?.view?.festival??0,skyward=pass?.view?.sky??0
    u.lanternSky.value=skyward
    const lakeside=pass?.piece.cues&&pass.d>pass.piece.cues.shore
    const twist=pass?.view?.twist??0
    const tilt=48-(4+13*descent)*close+17*twist-20*(pass?.view?.rollView??0)-(fire?8:0)-20*grotto-6*festival-(lakeside?30:38)*skyward+(tour?6*(1-flight):0)-flight*(12+18*T.MathUtils.smoothstep(teamY,4,18))
    const side=12+close*(40*descent-34)+36*grotto+54*festival-70*twist+(pass?.view?.sideOffset??0)
    const eyeX=lookX-side*zoom,eyeY=aimY+tilt*zoom,eyeZ=lookZ+Math.sqrt(9504-tilt*tilt-side*side)*zoom
    camera.position.set(eyeX,eyeY,eyeZ)
    camera.lookAt(lookX,aimY,lookZ)
    u.tilt.value=tilt/Math.sqrt(9360-tilt*tilt)
    let showGlobe=false
    u.iceMirror.value=false
    camera.updateMatrixWorld()
    viewVolume.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(snow&&tour){
      const {x,y:z}=u.surfaceOrigin.value
      iceBounds.center.set(cave.x-x,0,cave.z-z)
      glacialDust.position.copy(iceBounds.center)
      shell.position.set(globe.x-x,globe.y,globe.z-z)
      flakes.position.copy(shell.position)
      showGlobe=viewVolume.intersectsSphere(dome)
      u.iceMirror.value=quality===2&&viewVolume.intersectsSphere(iceBounds)
    }
    const wetMirror=!snow&&quality===2
    if(wetMirror||u.iceMirror.value){
      reflection.copy(camera)
      reflection.position.y=-eyeY
      reflection.up.y=-1
      reflection.lookAt(lookX,-aimY,lookZ)
      if(u.iceMirror.value)u.iceMirror.value=ice.fit(reflection,iceBounds.center,mirror)
    }
    if(!atlas){
      sun.position.set(35,50,34)
      sun.lookAt(0,0,-8)
      sun.updateMatrixWorld()
      u.lightVP.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)
    }
    if(!volumes){
      // Even an inactive integer sampler needs a compatible texture on Eco.
      const {clusters}=world
      clusters.update(u.clustered.value,quality===1&&!u.bulbOnly.value,viewVolume)
      if(u.clustered.value){
        gpu.setRenderTarget(clusters.lights)
        gpu.render(clusters.mesh,camera)
        blit(clusters.gather,clusters.ordered)
      }
    }
    if(!u.bulbOnly.value){
      gpu.setRenderTarget(field.volume)
      gpu.clear()
      if(u.lighting.value)gpu.render(probes,camera)
      if(!atlas){
        gpu.setRenderTarget(shadow)
        gpu.clear()
        models.overrideMaterial=depth
        gpu.render(models,sun)
        if(u.lighting.value&&quality>0){
          gpu.setRenderTarget(beamShadow)
          gpu.clear()
          gpu.render(models,lamp)
        }
        models.overrideMaterial=null
      }
      if(wetMirror||u.iceMirror.value){
        // Only the strip of exposed ice can read the winter mirror. Keep
        // the original projection and resolution inside that strip.
        const bounds=running?.bounds
        if(u.iceMirror.value&&bounds){
          bounds.clip=ice.clip
          mirror.scissorTest=true
        }
        gpu.setRenderTarget(mirror)
        gpu.clear()
        models.overrideMaterial=reflected
        gpu.render(models,reflection)
        models.overrideMaterial=null
        if(bounds)bounds.clip=undefined
        if(u.mode.value)gpu.render(stars,reflection)
        mirror.scissorTest=false // also used for full-frame globe refraction
        if(fire&&show){
          gpu.render(show.rockets,reflection)
          gpu.render(show.shells,reflection)
          gpu.render(show.jets,reflection)
          gpu.render(show.flames,reflection)
        }
      }
    }
    gpu.setRenderTarget(gbuffer)
    gpu.clear()
    gpu.render(models,camera)
    background()
    blit(resolve,hdr)
    if(u.bulbOnly.value){
      blit(final,null)
      return pass
    }
    // Prepare the noise tile and shader during the covered station change,
    // so the first burst doesn't compile a new material in mid-ride.
    if(!mist&&tour&&!snow&&!fire){
      mist=rideSmoke(u,gbuffer.depthTexture??gbuffer.textures[0],fast)
      gpu.compile(mist.mesh,camera)
      gpu.compile(sparks.mesh,camera)
    }
    if(mist&&tour&&!snow&&!fire&&pass&&u.lighting.value&&mist.update(pass.metres,quality,viewVolume)){
      gpu.render(mist.mesh,camera)
    }
    if(snow&&tour&&!study){
      // The fixed village repeats. Reuse its light anchors and read the
      // current joint transforms on every visit, including after a restart.
      crystals??=snowCrystals(kit,resolve.uniforms,ground.texture,fast)
      crystals.material.uniforms.twinkleTime.value=time
      gpu.render(crystals,camera)
    }
    if(fire&&show){
      gpu.render(show.smoke,camera)
      gpu.render(show.flames,camera)
      gpu.render(show.jets,camera)
      gpu.render(show.rockets,camera)
      gpu.render(show.shells,camera)
    }
    if(lanterns)gpu.render(lanterns.mesh,camera)
    if(u.mode.value)gpu.render(stars,camera)
    if(magic&&u.mode.value)gpu.render(magic.mesh,camera)
    if(airX!=null)gpu.render(hoofprints,camera)
    if(pass?.lights&&pass.lights.age>=0&&pass.lights.age<2.8)gpu.render(fireworks,camera)
    if(sparks.update(fountains,u.loopTravel.value,quality))gpu.render(sparks.mesh,camera)
    if(snow&&tour&&pass?.winter)gpu.render(glacialDust,camera)
    if(showGlobe){
      gpu.render(flakes,camera)
      // The floor has consumed its reflection. Reuse the half-resolution
      // buffer for refraction instead of allocating another HDR target.
      if(quality>0){
        blit(downs[0],mirror)
        gpu.setRenderTarget(hdr)
      }
      gpu.render(shell,camera)
    }
    if(snow)gpu.render(weather,camera)
    bloom.forEach((rt,i)=>blit(downs[i],rt))
    blit(focus,optics)
    blit(final,null)
    return pass
  }
  return {render,resize,boost:u.answerBoost,ambient:u.ambient,lighting:u.lighting,defocus:u.defocus}
}
