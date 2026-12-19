import {MathUtils,type Vector3} from 'three'
import type {Section} from './journey.ts'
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
  let zoom=1.065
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
  if(piece.district==='midway'){
    // Let the train cross the foreground and round the slide while
    // keeping both of the family rides in the same view.
    hold(.37*p.x+1,4.6,-7+.27*(p.z+7),1.16,smoothstep(length-d,0,37))
  }
  if(piece.district==='village'){
    const w=1-smoothstep(d,length-38,length)
    hold(.19*p.x,4.4,-6+.19*(p.z+6),1.13,w)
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
    hold(0,6,fir.z,1.2,smoothstep(d,48,82)*smoothstep(tree.entry-d,0,23)*.83)
    const climb=smoothstep(tree.turn(d),1.1,fir.turns)
    hold(0,8.7+2.74*climb,fir.z,1.04,smoothstep(Math.min(d-tree.entry,tree.exit+9-d),-24,0))
  }
  if(piece.flight){
    const edge=Math.abs(piece.flightPhase(p.x))
    const air=1-smoothstep(edge,36,56)
    hold(p.x+4,p.y+2.1,p.z,.69,air)
  }
  return {x,z:z+8,y,zoom}
}
