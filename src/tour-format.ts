// KIG1. The first 16 bytes are little-endian metadata. Each following
// RGBA byte is a delta from the same channel of the previous texel.
export const headerSize=16
export const scenerySize=[144,20,128] as const
export const groundSize=[864,768] as const
export const poseColumns=16
export const poseSize=[16,8,16] as const
export const poseCount=(snow:boolean)=>snow?512:288
export const texels=(size:readonly number[])=>size.reduce((a,b)=>a*b,1)
export function payloadSize(frames:number){
  return 4*(texels(scenerySize)+texels(groundSize)+frames*texels(poseSize))
}
function checkHeader(bytes:Uint8Array,snow:boolean,length:number,magic:number,size:number){
  if(bytes.length!==headerSize+size)throw Error('Unexpected tour lighting size')
  const header=new DataView(bytes.buffer,bytes.byteOffset,headerSize)
  if(header.getUint32(0)!==magic||header.getUint32(4,true)!==Number(snow)||
    header.getUint32(8,true)!==poseCount(snow)||!(Math.abs(header.getFloat32(12,true)-length)<.001))
    throw Error('Lighting does not match this route')
  return bytes.subarray(headerSize)
}
export function decodeTour(bytes:Uint8Array,snow:boolean,length:number){
  const data=checkHeader(bytes,snow,length,0x4b494731,payloadSize(poseCount(snow)))
  for(let i=4;i<data.length;i++)data[i]+=data[i-4]
  return data
}

// KIV1 uses the same route header followed by R8 maps and float profiles.
export const moonSize=3072,beamSize=48,kernelSize=256,profileCount=64
export function decodeVisibility(bytes:Uint8Array,snow:boolean,length:number){
  const size=moonSize**2+poseCount(snow)*beamSize**2+kernelSize**2+profileCount*3*4
  return checkHeader(bytes,snow,length,0x4b495631,size)
}
