import * as T from 'three'

// The tabletop is stationary. Bake window projections and broad contact
// shadows in world space once. Lapland also stores timed window projections.

const clamp=(x:number)=>Math.min(1,Math.max(0,x))
const fade=(x:number)=>{const t=clamp(x);return t*t*(3-2*t)}

export class Lightmap {
  private data:Uint8Array
  windowAt=0
  private windows?:Uint8Array
  private pavement?:Uint8Array
  private direct?:Uint8Array
  private W:number
  private H:number
  private ppm:number
  offset=new T.Vector3()
  constructor(width=80,density=16,height=56){
    this.ppm=density
    const W=this.W=width*density,H=this.H=height*density
    this.data=new Uint8Array(W*H*4)
    for(let i=3;i<this.data.length;i+=4)this.data[i]=255
  }
  // Sections have local coordinates. Assemble a sliding atlas only when the
  // window moves by a whole section. No per-frame texture upload.
  static join(parts:Lightmap[]){
    const {W,H}=parts[0]
    const stride=W*4
    const pixels=new Uint8Array(stride*H*parts.length)
    parts.forEach((p,i)=>{
      for(let row=0;row<H;row++)pixels.set(p.data.subarray(row*stride,(row+1)*stride),(row*parts.length+i)*stride)
    })
    const texture=new T.DataTexture(pixels,W*parts.length,H)
    texture.minFilter=texture.magFilter=T.LinearFilter
    texture.needsUpdate=true
    return texture
  }
  // A rounded union of walking paths. Store distance across the edge
  // for the two inlaid borders. The floor keeps its usual reflections.
  pave(x:number,z:number,r:number){
    const data=this.pavement??=new Uint8Array(this.W*this.H)
    this.patch(x,z,r+1,(dx,dz,i)=>{
      const distance=r-Math.sqrt(dx*dx+dz*dz)
      data[i/4]=Math.max(data[i/4],Math.min(255,128+distance*120))
    })
  }
  windowTexture(){
    if(!this.windows)return null
    const texture=new T.DataTexture(this.windows,this.W,this.H)
    // Each pair holds brightness and switch-on distance for one house.
    // Nearest sampling keeps the activation times at the edges discrete.
    texture.needsUpdate=true
    return texture
  }
  pavementTexture(){
    if(!this.pavement)return null
    const texture=new T.DataTexture(this.pavement,this.W,this.H,T.RedFormat)
    texture.minFilter=texture.magFilter=T.LinearFilter
    texture.needsUpdate=true
    return texture
  }
  pool(x:number,z:number,r:number,colour:number,power:number){
    const rgb=new T.Color(colour).toArray()
    this.patch(x,z,r,(dx,dz,i)=>{
      const f=power*Math.max(0,1-(dx*dx+dz*dz)/(r*r))**3
      for(let j=0;j<3;j++)this.data[i+j]=Math.min(255,this.data[i+j]+f*rgb[j])
    })
  }
  texture(directOnly=false){
    const {W,H}=this
    const data=this.data.slice()
    if(directOnly){
      const direct=this.direct??new Uint8Array(W*H*3)
      for(let i=0;i<W*H;i++)for(let j=0;j<3;j++)data[i*4+j]=direct[i*3+j]
    }
    const tex=new T.DataTexture(data,W,H)
    tex.minFilter=tex.magFilter=T.LinearFilter
    tex.needsUpdate=true
    return tex
  }
  private patch(x:number,z:number,r:number,sample:(dx:number,dz:number,i:number)=>void){
    const {W,H,ppm}=this
    const u=(x+this.offset.x)*ppm+W*.5,v=(z+this.offset.z+8)*ppm+H*.5,w=r*ppm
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
      if(this.windowAt){
        const amount=Math.floor((direct+bounce)*118)
        if(!amount)return
        const data=this.windows??=new Uint8Array(this.data.length)
        const time=this.windowAt/4
        let slot=data[i]&&data[i+1]!==time?i+2:i
        if(data[slot]&&data[slot+1]!==time){
          // At a third overlapping house, keep the two strongest pools.
          slot=data[i]<data[i+2]?i:i+2
          if(amount<=data[slot])return
          data[slot]=0
        }
        data[slot]=Math.min(255,data[slot]+amount)
        data[slot+1]=time
        return
      }
      this.direct??=new Uint8Array(this.W*this.H*3)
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
