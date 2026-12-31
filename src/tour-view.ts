import {MathUtils,type Vector3} from 'three'
import type {Section} from './journey.ts'
import {leadOffset} from './train.ts'
import {cave,globe} from './tour.ts'
import {fir} from './tree-climb.ts'
import {wheelHeight,wheelZ,swingZ} from './midway-layout.ts'

// The listener and the camera share the angular cues. Computing them
// alone skips the 17 rail samples used to smooth the camera translation.
export function tourAngles(piece:Section,d:number){
  const {smoothstep}=MathUtils
  const {length,cues:c,crossings,inversion}=piece
  let festival=0,sky=0,twist=0,sideOffset=0,rollView=0,lake=0,inversionMix=0
  let close=0,descent=0,grotto=0
  if(c){
    lake=smoothstep(d,c.lakeLoop-22,c.lakeLoop)*smoothstep(c.returnBend-d,-22,0)
    twist=smoothstep(d,c.corkscrew-20,c.corkscrew+4)*smoothstep(c.finale-d,-18,2)
    sky=Math.max(.38*lake,smoothstep(d,c.ridge+8,c.ridge+38)*smoothstep(c.forge-d,4,28),
      smoothstep(d,c.corkscrew-16,c.corkscrew+5)*smoothstep(length-d,4,21))
  }
  if(piece.tree){
    const left=length-d
    festival=smoothstep(-left,-120,-73)*smoothstep(left,0,32)
    sky=festival*smoothstep(-left,-66,-29)
  }
  if(crossings){
    const {cave,globe,globeExit}=crossings
    close=smoothstep(Math.min(d-globe,globeExit-d),-29,0)
    descent=smoothstep(d,globe,globeExit)
    grotto=1-smoothstep(Math.abs(d+leadOffset-cave),9,39)
  }
  if(inversion&&piece.district!=='midway'){
    // Keep the horizon still across the loop. Slide alongside the
    // corkscrew so its far rail and near rail visibly exchange places.
    const {entry,exit,kind,right}=inversion
    inversionMix=smoothstep(d,Math.max(0,entry-24),entry)*smoothstep(exit-d,Math.max(exit-length,-24),0)
    if(kind==='loop')sideOffset=-68*right.x*inversionMix
    else{
      rollView=smoothstep(d,entry-36,entry+14)*smoothstep(exit-d,Math.max(exit-length,-36),14)
      sideOffset=62*rollView
    }
  }
  return {festival,sky,twist,sideOffset,rollView,lake,inversionMix,close,descent,grotto,lakeside:c&&d>c.shore}
}

export function cameraOffset(view:ReturnType<typeof tourAngles>|null|undefined,
  tour:boolean,fire:boolean,flight:number,teamY:number){
  const {festival=0,sky=0,twist=0,sideOffset=0,rollView=0,close=0,descent=0,grotto=0,lakeside}=view??{}
  const tilt=48-(4+13*descent)*close+17*twist-20*rollView-(fire?8:0)
    -20*grotto-6*festival-(lakeside?30:38)*sky+(tour?6*(1-flight):0)
    -flight*(12+18*MathUtils.smoothstep(teamY,4,18))
  const side=12+close*(40*descent-34)+36*grotto+54*festival-70*twist+sideOffset
  return {tilt,side,depth:Math.sqrt(9504-tilt*tilt-side*side)}
}

// The model slides under a fixed light volume centred on Z = -8.
// Smooth the dolly in both axes, holding useful views of each landmark.
export function tourView(piece:Section,d:number,point:(s:number)=>Vector3){
  const {feature,tree,length}=piece
  const {smoothstep,lerp}=MathUtils
  const p=piece.point(d)
  let x=0,z=0,y=0
  for(let i=-8;i<=8;i++){
    const q=point(d+1.6*i)
    x+=q.x/17;z+=q.z/17;y+=q.y/17
  }
  let zoom=1.065
  const angles=tourAngles(piece,d)
  const {festival,sky,twist,lake,inversionMix}=angles
  y=3+.42*y
  z-=4
  function hold(cx:number,cy:number,cz:number,size:number,mix:number){
    x=lerp(x,cx,mix);y=lerp(y,cy,mix);z=lerp(z,cz,mix);zoom=lerp(zoom,size,mix)
  }
  // Bias the outer bends towards the interior so the far and near
  // passes share landmarks. Keep the train free to cross the frame.
  const worldX=x+piece.origin.x,worldZ=z+piece.origin.z
  x-=.51*Math.sign(worldX)*Math.max(0,Math.abs(worldX)-21)
  z+=.64*Math.max(0,-worldZ-29)
  z-=.36*Math.max(0,worldZ-18)
  if(piece.cues){
    const c=piece.cues
    // Ahead of the train leave room for the descending stars. Bring the
    // camera down on the ridge and again for the last lakeside volley.
    x=.72*x+.28*p.x
    z=.72*z+.28*(p.z-6)
    y=5.3+.53*p.y
    const around=smoothstep(d,c.spiral-32,c.spiral)*smoothstep(c.village-d,-25,0)
    hold(-24+(p.x+24)*.29,8.2,8+(p.z-9)*.22,1.09,around)
    const wheel=smoothstep(d,c.wheel-28,c.wheel)*smoothstep(c.ridge-d,-26,0)
    hold(-6,8,-39,1.02,wheel)
    hold(18,11.6,22,1.13,lake)
    hold(6+(p.x-6)*.81,6.6,34,.91,twist)
    y+=sky*3.4
    zoom+=.13*sky
  }
  if(piece.district==='midway'){
    // Let the train cross the foreground and round the slide while
    // keeping both of the family rides in the same view.
    hold(.37*p.x+1,4.6,-7+.27*(p.z+7),1.16,smoothstep(length-d,0,37))
  }
  if(piece.district==='village'){
    const w=1-smoothstep(d,length-38,length)
    hold(.19*p.x,4.4,-6+.19*(p.z+6),1.13,w)
    const chime=smoothstep(d,20,59)*smoothstep(-d,-156,-113)
    hold(10.2+.13*(p.x-12),8.23,-8+.09*(p.z+9),.87,chime)
  }
  if(feature?.name==='wheel'){
    hold(-24,6,3,1.15,smoothstep(d,14,45)*smoothstep(feature.entry-d,0,38))
    hold(27,6,24,1.18,smoothstep(d-feature.exit,18,45)*smoothstep(length-d,0,25))
    hold(0,wheelHeight,wheelZ,1.07,smoothstep(Math.min(d-feature.entry,feature.exit-d),-30,0))
  }
  if(feature?.name==='swing'){
    hold(-21,5,-24,1.2,smoothstep(d,0,14)*smoothstep(feature.entry-d,12,40))
    hold(0,5.3+.16*p.y,swingZ,.95,smoothstep(Math.min(d-feature.entry,feature.exit-d),-20,0))
  }
  if(tree){
    if(piece.crossings){
      const ice=d-piece.crossings.cave,glass=d-piece.crossings.globe,exit=d-piece.crossings.globeExit
      // Carry a single pan over the ridge between the two crossings.
      const between=smoothstep(ice,0,ice-glass)
      const a=cave.x-piece.origin.x,b=globe.x-piece.origin.x
      const c=cave.z-piece.origin.z,e=globe.z-piece.origin.z
      const w=smoothstep(ice,-41,-8)*smoothstep(-exit,-42,-8)
      hold(-31,5.7,-13,1.12,smoothstep(exit,4,25)*smoothstep(-exit,-62,-38))
      hold(lerp(lerp(a,b,between),p.x,.39),5.4+2.1*between,
        lerp(lerp(c,e,between),p.z-1.5,.33),.86+.16*between,w)
    }
    hold(0,6,fir.z,1.2,smoothstep(d,tree.entry-48,tree.entry-19)*smoothstep(tree.entry-d,0,23)*.83)
    // Pan along the western snowfield. As the lanterns rise, follow
    // the crest up to the skyline, then ease back into the runway view.
    hold(-60+.55*(p.x+60),4.3+sky*8.3,32+.6*(p.z-32),.92+.26*sky,festival)
    const climb=smoothstep(tree.turn(d),1.1,fir.turns)
    hold(0,8.7+2.74*climb,fir.z,1.04,smoothstep(Math.min(d-tree.entry,tree.exit+9-d),-24,0))
  }
  // The midway uses the same wide view from the Sizzler to the slide.
  if(piece.inversion&&piece.district!=='midway'){
    const {center,kind}=piece.inversion
    if(kind==='loop')hold(center.x,center.y,center.z,1.01,inversionMix)
    else hold(lerp(center.x,p.x,.65),center.y,center.z-2,.9,inversionMix)
  }
  if(piece.flight){
    const edge=Math.abs(piece.flightPhase(p.x))
    const air=1-smoothstep(edge,36,56)
    hold(p.x+4,p.y+2.1,p.z,.69,air)
  }
  return {x,z:z+8,y,zoom,...angles}
}
