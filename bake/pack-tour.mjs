import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {groundSize,headerSize,scenerySize,texels,payloadSize} from '../src/tour-format.ts'

export function pack(name,frames,length){
  const raw=readFileSync('output/bake/tour-'+name+'.raw')
  const ground=texels(scenerySize)*4,train=ground+texels(groundSize)*4
  if(raw.length!==payloadSize(frames))throw Error('Incomplete tour bake for '+name)
  // Denoise sky visibility independently of the surface radiance.
  const floor=raw.subarray(ground,train)
  const stride=4*groundSize[0]
  for(const step of [4,stride]){
    const src=Buffer.from(floor)
    for(let i=step+3;i<src.length-step;i+=4){
      if(step===4&&(i%stride===3||i%stride===stride-1))continue
      floor[i]=Math.round((src[i-step]+src[i]*2+src[i+step])*.25)
    }
  }
  const header=Buffer.alloc(headerSize)
  header.write('KIG1')
  header.writeUInt32LE(name==='lapland'?1:0,4)
  header.writeUInt32LE(frames,8)
  header.writeFloatLE(length,12)
  // Square-root radiance and signed vertical moments are already encoded
  // in the tracer. Quantise the noise floor before channel deltas and gzip.
  const prev=new Uint8Array(4)
  for(let i=0;i<raw.length;i++){
    const c=i%4
    const step=i>=ground&&i<train?2:c===3?8:2
    const v=Math.min(255,Math.round(raw[i]/step)*step)
    raw[i]=v-prev[c]
    prev[c]=v
  }
  const compressed=gzipSync(Buffer.concat([header,raw]),{level:9})
  mkdirSync('src/gi',{recursive:true})
  writeFileSync('src/gi/tour-'+name+'.bin',compressed)
  console.log(name,compressed.length,'compressed bytes')
}
