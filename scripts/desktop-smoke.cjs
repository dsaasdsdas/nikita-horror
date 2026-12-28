// Run from a fresh desktop profile with playwright-core available.
// Pass the packaged Windows executable, or the Electron binary and an app folder.
const {_electron} = require('playwright-core')
const path = require('node:path')
const assert = require('node:assert/strict')
;(async()=>{
 const game=await _electron.launch({
   executablePath:path.resolve(process.argv[2]),
   args:['--enable-unsafe-swiftshader',...(process.platform==='linux'?['--no-sandbox']:[]),...process.argv.slice(3)],
   timeout:90000
 })
 try{
   const w=await game.firstWindow({timeout:90000})
   w.setDefaultTimeout(120000)
   const errors=[]
   w.on('pageerror',err=>errors.push(err.message))
   w.on('console',m=>{if(/Shader Error|VALIDATE_STATUS|GL_INVALID/.test(m.text())) errors.push(m.text())})
   await w.waitForFunction(()=>document.querySelector('#enter-farm')?.disabled===false)
   const status=await w.evaluate(()=>{
     const gl=document.querySelector('#farm-view').getContext('webgl2')
     return [location.protocol,typeof window.__nikita,gl.getParameter(gl.VERSION)]
   })
   console.log(process.platform,status)
   assert.equal(status[0],'nikita:')
   assert.equal(status[1],'undefined')
   assert.match(status[2],/WebGL 2/)
   await w.click('#warning10 button')
   await w.click('#new-game')
   await w.waitForSelector('#cue25:not(:empty)')
   await w.screenshot({path:'Prologue25.jpg',quality:92})
   await w.click('#controls-done')
   await w.click('#enter-farm')
   await w.waitForSelector('#app.is-playing')
   await w.waitForTimeout(7300)
   await w.keyboard.press('KeyL')
   await w.waitForTimeout(2500)
   await w.screenshot({path:'Desktop25.jpg',quality:93})
   assert.equal(await w.isVisible('#app.is-playing'),true)
   assert.deepEqual(errors,[])
   console.log('OK: prologue, controls, farm, KeyL')
 }finally{await game.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
