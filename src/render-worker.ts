import {gameRenderer,type Frame,type Start} from './game-render'

let draw:ReturnType<typeof gameRenderer>
self.onmessage=({data}:MessageEvent<Start|Frame>)=>{
  if('canvas' in data){
    draw=gameRenderer(data.canvas,data.lighting,()=>self.postMessage('redraw'))
    return
  }
  draw(data)
  self.postMessage('drawn')
}
