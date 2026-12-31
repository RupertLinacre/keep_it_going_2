// Restart automation at the current level, including half-finished fades.
// Older browsers may not implement cancelAndHoldAtTime.
export function hold(param:AudioParam,now:number){
  const level=param.value
  if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(now)
  else param.cancelScheduledValues(now)
  // An explicit starting point keeps a following linear ramp from
  // replacing the previous exponential approach on a moving layer.
  param.setValueAtTime(level,now)
}

// Approximate a raised cosine with short linear ramps. Unlike a value curve,
// this can be interrupted by mute or a quick reversal at any sample.
export function fade(param:AudioParam,now:number,seconds:number){
  const level=param.value
  hold(param,now)
  param.linearRampToValueAtTime(level*.854,now+seconds*.25)
  param.linearRampToValueAtTime(level*.146,now+seconds*.75)
  param.linearRampToValueAtTime(0,now+seconds)
}

export function envelope(param:AudioParam,start:number,length:number,level:number,attack:number,release:number){
  param.setValueAtTime(0,start)
  param.linearRampToValueAtTime(level,start+Math.min(attack,length*.25))
  param.setValueAtTime(level,start+length-Math.min(release,length*.4))
  param.linearRampToValueAtTime(0,start+length)
}
