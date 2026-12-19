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
export function decodeTour(bytes:Uint8Array,snow:boolean,length:number){
  const frames=poseCount(snow)
  if(bytes.length!==headerSize+payloadSize(frames))throw Error('Unexpected tour lighting size')
  const header=new DataView(bytes.buffer,bytes.byteOffset,headerSize)
  if(header.getUint32(0)!==0x4b494731||header.getUint32(4,true)!==Number(snow)||
    header.getUint32(8,true)!==frames||!(Math.abs(header.getFloat32(12,true)-length)<.001))
    throw Error('Lighting does not match this route')
  const data=bytes.subarray(headerSize)
  for(let i=4;i<data.length;i++)data[i]+=data[i-4]
  return data
}
