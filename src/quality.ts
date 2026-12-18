// 0 is economy, 1 balanced, 2 full. Count time rather than frames so
// a high-refresh screen does not switch more often. Ignore isolated stalls.
export class Quality {
  level=2
  private elapsed=0
  private frames=0
  private slow=0
  private good=0
  private bad=0
  reset(level=this.level){
    this.level=level
    this.elapsed=this.frames=this.slow=this.good=this.bad=0
  }
  observe(ms:number){
    if(ms<=0||ms>250)return
    this.elapsed+=ms
    this.frames++
    if(ms>22)this.slow++
    if(this.elapsed<1500)return
    const ratio=this.slow/this.frames
    this.bad=ratio>.18?this.bad+1:0
    this.good=ratio<.025?this.good+1:0
    this.elapsed=this.frames=this.slow=0
    if(this.bad>=2&&this.level>0)this.reset(this.level-1)
    else if(this.good>=8&&this.level<2)this.reset(this.level+1)
  }
}
