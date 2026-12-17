import * as T from 'three'

// The tabletop is stationary. Bake window projections and broad contact
// shadows in world space once, keeping the frame cost to one texture lookup.
const W=1280,H=896,ppm=16
const clamp=(x:number)=>Math.min(1,Math.max(0,x))
const fade=(x:number)=>{const t=clamp(x);return t*t*(3-2*t)}

export class Lightmap {
  private data=new Uint8Array(W*H*4)
  constructor(){
    for(let i=3;i<this.data.length;i+=4)this.data[i]=255
  }
  private direct=new Uint8Array(W*H*3)
  texture(directOnly=false){
    const data=this.data.slice()
    if(directOnly){
      for(let i=0;i<W*H;i++)for(let j=0;j<3;j++)data[i*4+j]=this.direct[i*3+j]
    }
    const tex=new T.DataTexture(data,W,H)
    tex.minFilter=tex.magFilter=T.LinearFilter
    tex.needsUpdate=true
    return tex
  }
  private patch(x:number,z:number,r:number,sample:(dx:number,dz:number,i:number)=>void){
    const u=(x+40)*ppm,v=(z+36)*ppm,w=r*ppm
    for(let j=Math.max(0,Math.floor(v-w));j<Math.min(H,v+w);j++)
      for(let k=Math.max(0,Math.floor(u-w));k<Math.min(W,u+w);k++)
        sample((k+.5-u)/ppm,(j+.5-v)/ppm,(j*W+k)*4)
  }
  occlude(x:number,z:number,r:number,strength=.5){
    this.patch(x,z,r,(dx,dz,i)=>{
      const t=Math.max(0,1-(dx*dx+dz*dz)/(r*r))
      this.data[i+3]*=1-strength*t*t
    })
  }
  // Project through a four-pane sash from a warm interior source. The
  // penumbra grows with distance from the glass. Bake diffuse spill separately
  // from the sharper pool to keep the bars visible without hard black edges.
  window(x:number,z:number,yaw:number,size:number){
    const c=Math.cos(yaw),s=Math.sin(yaw)
    this.patch(x,z,6*size,(dx,dz,i)=>{
      const l=(dx*c-dz*s)/size,d=(dx*s+dz*c)/size
      if(d<0)return
      const magnification=1+d*.52
      const u=Math.abs(l)/magnification,v=(d-1.85)/magnification
      const pen=.034+.034*d
      const border=fade((.55+pen-u)/(2*pen))*fade((.69+pen-Math.abs(v))/(2*pen))
      const sash=fade((u-.024+pen)/(2*pen))*fade((Math.abs(v)-.041+pen)/(2*pen))
      const direct=border*(.18+.82*sash)*1.7/(1+.31*d*d)
      const bounce=.32*Math.exp(-.33*l*l-.21*d*d)
      const k=i/4*3
      for(const [j,gain] of [118,48,10].entries()){
        this.direct[k+j]=Math.min(255,this.direct[k+j]+direct*gain)
      }
      const e=direct+bounce
      this.data[i]=Math.min(255,this.data[i]+e*118)
      this.data[i+1]=Math.min(255,this.data[i+1]+e*48)
      this.data[i+2]=Math.min(255,this.data[i+2]+e*10)
    })
  }
}
