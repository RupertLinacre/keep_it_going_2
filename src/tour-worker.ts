import {decodeTour,decodeVisibility} from './tour-format.ts'

// Both inflation and the channel prefix sums run off the animation thread.
// Transfer the buffer once, then retire the worker.
self.onmessage=async({data:{url,snow,length,visibility}})=>{
  try{
    const response=await fetch(url)
    if(!response.ok||!response.body)throw Error('Missing tour lighting')
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
    const data=(visibility?decodeVisibility:decodeTour)(bytes,snow,length)
    self.postMessage(data,{transfer:[data.buffer]})
  }catch(error){
    self.postMessage(String(error))
  }
}
