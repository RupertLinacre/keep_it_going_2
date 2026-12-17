import {readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
for(const name of ['lapland','fairground']){
  const raw=readFileSync('output/bake/'+name+'.bin')
  const expected=10649600+(name==='lapland'?0:4718592)
  if(raw.length!==expected)throw Error('Incomplete bake for '+name)
  // Smooth short-range sampler noise in sky visibility, then quantise
  // square-root radiance and delta-code each colour channel before gzip.
  const ao=raw.subarray(1720320,2867200)
  for(const stride of [4,2560]){
    const src=Buffer.from(ao)
    for(let i=stride+3;i<src.length-stride;i+=4)
      ao[i]=Math.round((src[i-stride]+src[i]*2+src[i+stride])*.25)
  }
  const last=new Uint8Array(4)
  for(let i=0;i<raw.length;i++){
    const step=i>=1720320&&i<4014080?2:i%4===3?8:2
    const v=Math.min(255,Math.round(raw[i]/step)*step)
    raw[i]=v-last[i%4]
    last[i%4]=v
  }
  const bytes=gzipSync(raw,{level:9})
  writeFileSync('src/gi/'+name+'.bin',bytes)
  console.log(name,bytes.length,'compressed bytes')
}
