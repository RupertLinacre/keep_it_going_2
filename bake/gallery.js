async page=>{
  await page.setViewportSize({width:1440,height:810})
  await page.goto('http://127.0.0.1:4298/bake/gallery.html')
  await page.waitForFunction(()=>window.frameCount)
  const count=await page.evaluate(()=>window.frameCount)
  for(let i=0;i<count;i++){
    const id=await page.evaluate(i=>window.renderFrame(i),i)
    await page.screenshot({path:'output/playwright/moon/frames/'+id+'.png',scale:'css'})
  }
  return count
}
