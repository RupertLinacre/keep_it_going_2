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

// A busy renderer only needs to know that a newer pose exists. The page
// supplies that pose on the next available frame, even if the ride paused.
export class SceneFrames {
  private pending=true
  private busy=false
  private last=0
  private slow=false
  private yieldUntil=0

  request(){this.pending=true}
  resetClock(){this.last=0}

  // Return the time between real draw requests for adaptive quality.
  // null means the page should update the board and leave the scene alone.
  begin(now:number,input=false){
    if(input){
      // Give the board a paint before a synchronous draw. Leave time for
      // another digit after slow draws, without starving the animation.
      const delay=this.slow?90:1
      this.yieldUntil=Math.max(this.yieldUntil,this.last?Math.min(now+delay,this.last+180):now+delay)
    }
    if(!this.pending||this.busy||now<this.yieldUntil)return null
    this.pending=false
    this.busy=true
    const elapsed=this.last?now-this.last:0
    this.last=now
    return elapsed
  }

  finish(end=0,cost=0){
    this.busy=false
    this.slow=cost>20
    // Yield after a slow in-page draw even if the next frame is already due.
    this.yieldUntil=this.slow?end+Math.min(32,cost/2):0
  }
}
