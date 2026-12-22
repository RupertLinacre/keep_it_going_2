import {MathUtils,type Vector3} from 'three'
import type {Section} from './journey.ts'
import {cave,globe} from './tour.ts'
import {fir} from './tree-climb.ts'
import {wheelHeight,wheelZ,swingZ} from './midway-layout.ts'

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
  let zoom=1.065,festival=0,sky=0,twist=0,sideOffset=0,rollView=0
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
  if(piece.magic){
    const c=piece.magic
    x=lerp(x,p.x,.32)
    z=lerp(z,p.z-4,.32)
    y=4+.55*p.y
    const around=smoothstep(d,c.blossom-25,c.blossom)*smoothstep(c.hollow-d,-24,0)
    hold(-27+(p.x+27)*.34,8.7,4+(p.z-5)*.27,1.04,around)
    const loop=smoothstep(d,c.moon-23,c.moon)*smoothstep(c.ridge-d,-25,0)
    hold(-6,9,-38,1.02,loop)
    const roll=smoothstep(d,c.roll-19,c.roll)*smoothstep(c.lotus-d,-17,0)
    hold(17+(p.x-17)*.68,6.1,3,.94,roll)
    rollView=.55*loop+.35*roll
  }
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
    const lake=smoothstep(d,c.lakeLoop-22,c.lakeLoop)*smoothstep(c.returnBend-d,-22,0)
    hold(18,11.6,22,1.13,lake)
    twist=smoothstep(d,c.corkscrew-20,c.corkscrew+4)*smoothstep(c.finale-d,-18,2)
    hold(6+(p.x-6)*.81,6.6,34,.91,twist)
    sky=Math.max(.38*lake,smoothstep(d,c.ridge+8,c.ridge+38)*smoothstep(c.forge-d,4,28),
      smoothstep(d,c.corkscrew-16,c.corkscrew+5)*smoothstep(length-d,4,21))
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
      const ice=d-piece.crossings.cave,glass=d-piece.crossings.globe
      // Carry a single pan over the ridge between the two crossings.
      const between=smoothstep(ice,0,ice-glass)
      const a=cave.x-piece.origin.x,b=globe.x-piece.origin.x
      const c=cave.z-piece.origin.z,e=globe.z-piece.origin.z
      const w=smoothstep(ice,-41,-8)*smoothstep(-glass,-42,-8)
      hold(-31,5.7,-13,1.12,smoothstep(glass,12,35)*smoothstep(-glass,-71,-40))
      hold(lerp(lerp(a,b,between),p.x,.39),5.4+2.1*between,
        lerp(lerp(c,e,between),p.z-1.5,.33),.86+.16*between,w)
    }
    hold(0,6,fir.z,1.2,smoothstep(d,tree.entry-48,tree.entry-19)*smoothstep(tree.entry-d,0,23)*.83)
    // Pan along the western snowfield. As the lanterns rise, follow
    // the crest up to the skyline, then ease back into the runway view.
    const left=length-d
    festival=smoothstep(-left,-120,-73)*smoothstep(left,0,32)
    sky=festival*smoothstep(-left,-66,-29)
    hold(-60+.55*(p.x+60),4.3+sky*8.3,32+.6*(p.z-32),.92+.26*sky,festival)
    const climb=smoothstep(tree.turn(d),1.1,fir.turns)
    hold(0,8.7+2.74*climb,fir.z,1.04,smoothstep(Math.min(d-tree.entry,tree.exit+9-d),-24,0))
  }
  // The midway uses the same wide view from the Sizzler to the slide.
  if(piece.inversion&&piece.district!=='midway'){
    const {entry,exit,center,kind}=piece.inversion
    // Keep the horizon still across the loop. Slide alongside the
    // corkscrew so its far rail and near rail visibly exchange places.
    const mix=smoothstep(d,Math.max(0,entry-24),entry)*smoothstep(exit-d,Math.max(exit-length,-24),0)
    if(kind==='loop'){
      sideOffset=-68*piece.inversion.right.x*mix
      hold(center.x,center.y,center.z,1.01,mix)
    }else{
      rollView=smoothstep(d,entry-36,entry+14)*smoothstep(exit-d,Math.max(exit-length,-36),14)
      sideOffset=62*rollView
      hold(lerp(center.x,p.x,.65),center.y,center.z-2,.9,mix)
    }
  }
  if(piece.flight){
    const edge=Math.abs(piece.flightPhase(p.x))
    const air=1-smoothstep(edge,36,56)
    hold(p.x+4,p.y+2.1,p.z,.69,air)
  }
  return {x,z:z+8,y,zoom,festival,sky,twist,sideOffset,rollView}
}
