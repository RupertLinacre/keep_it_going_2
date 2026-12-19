import {profile} from '../src/light-profile.ts'

// Integrate the illumination of a finite point source over a probe's
// footprint. Azimuthal symmetry reduces each 3D volume to a 2D table of
// horizontal distance by height. Each kind of lamp shares a single tile.
export function kernels(kit){
  const tiles=new Map()
  const data=Buffer.alloc(256*256)
  const profiles=Buffer.alloc(64*3*4)
  kit.kinds.forEach((kind,i)=>{
    const {properties,bulb}=kit.sources
    const params=profile(kind,properties[4*i+3],bulb[2*i])
    if(!params)return
    const [range,gain,soft]=params
    const key=params.join(',')
    if(!tiles.has(key)){
      const id=tiles.size
      if(id>=64)throw Error('Increase kernel atlas capacity')
      tiles.set(key,id)
      params.forEach((x,j)=>profiles.writeFloatLE(x,12*id+4*j))
      for(let y=0;y<32;y++)for(let x=0;x<32;x++){
        const dx=x/31*range,dy=y/31*range
        let sum=0
        for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){
          const h=dy+c*.09
          const r2=(dx+a*.056)**2+h*h+(b*.05)**2
          const edge=Math.max(0,1-(r2/(range*range))**2)
          const t=Math.min(1,Math.max(0,(h/Math.sqrt(r2+.00001)-.47)/.45))
          const lobe=soft<0?t*t*(3-2*t):1
          sum+=gain*lobe*edge*edge/(r2+soft*soft)
        }
        // Square-root companding protects the dim outer rings.
        data[(id>>3)*32*256+(id%8)*32+y*256+x]=Math.min(255,Math.round(255*Math.sqrt(sum/(125*64))))
      }
    }
  })
  console.log(tiles.size,'direct light volumes for',kit.kinds.length,'emitters')
  return [data,profiles]
}
