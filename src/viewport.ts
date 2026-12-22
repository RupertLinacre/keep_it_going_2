// The keypad can make the canvas wider than tall even on a portrait phone.
// Only the page can see the orientation and the CSS layout.
export function viewport(canvas:HTMLCanvasElement){
  const mobile=document.body.classList.contains('touch')
  return {
    width:Math.max(1,canvas.clientWidth),height:Math.max(1,canvas.clientHeight),
    mobile,portrait:mobile&&matchMedia('(orientation: portrait)').matches,
    density:devicePixelRatio
  }
}
export type Viewport=ReturnType<typeof viewport>
