import {Kit} from './kit.ts'
import {christmasTrain} from './sleigh.ts'
import {makeSupports,track,train} from './train.ts'
import {fair,winter} from './motion.ts'
import {Lightmap} from './lightmap.ts'
import {lapland} from './lapland.ts'
import {swingBase,swingX,swingZ} from './waveswinger.ts'
import {sizzler} from './sizzler.ts'
import {midway} from './midway.ts'

// One scene description for both the browser and the offline light transport.
export function makeWorld(snow:boolean){
  const course=snow?winter:fair
  const map=new Lightmap(),kit=new Kit()
  kit.zone=2
  if(snow)christmasTrain(kit)
  else train(kit)
  kit.zone=1
  track(kit,course)
  for(const {top,shared} of makeSupports(course))if(!shared)map.occlude(top.x,top.z,.55,.52)
  if(snow)lapland(kit,map)
  else {
    sizzler(kit)
    swingBase(kit)
    map.occlude(swingX,swingZ,8.4,.85)
    kit.zone=0
    midway(kit)
    map.occlude(8,-9,12.2,.9)
  }
  return {kit,course,map}
}
