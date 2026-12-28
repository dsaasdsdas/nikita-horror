// Integration test for the dev server only. Warps to targets, forces rewind and results.
const shots=process.env.SHOTS||'test-results/case25'
const {chromium}=require('playwright-core')
const check=require('node:assert/strict')
;(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
let page=await b.newPage({hasTouch:true,viewport:{width:1080,height:602},isMobile:true})
const shot=async n=>page.screenshot({path:shots+'/'+n+'.jpg',quality:92})
page.on('pageerror',err=>{console.error(err.message);process.exitCode=1})
page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(-500))})
try{
 await page.route('**/src/farm-preview.ts*',async r=>{
  const response=await r.fetch()
  let body=(await response.text()).replace('__nikita: {','__nikita: {kit13,renderer,frame,finish,verdict,endFilm,settings,notesFound,save,')
  await r.fulfill({response,body})
 })
 const flags=async()=>await page.evaluate(()=>[__nikita.settings.clues25,__nikita.notesFound,__nikita.settings.ends25])
 for(const n of [1,2,3,4]){
   if(n===1){
    await page.addInitScript(()=>{if(!localStorage.length)localStorage['nikita-horror-save-v1']=JSON.stringify({profile:'Low',introSeen:true,currentNight:1,completed:3})})
    await page.goto((process.env.VITE_URL||'http://127.0.0.1:5200/')+'?play')
   }else{
    await page.evaluate(n=>{
      const key='nikita-horror-save-v2'
      const data=JSON.parse(JSON.parse(localStorage[key]).payload)
      data.currentNight=Math.min(n,3)
      const payload=JSON.stringify(data);let hash=2166136261
      for(const c of payload)hash=Math.imul(hash^c.charCodeAt(0),16777619)
      localStorage[key]=JSON.stringify({payload,check:(hash>>>0).toString(36)})
      if(n===4)sessionStorage.setItem('cycle-choice','0')
    },n)
    await page.reload()
   }
   await page.waitForFunction(()=>document.querySelector('#enter-farm')?.disabled===false)
   if(await page.isVisible('#warning10 button'))await page.tap('#warning10 button')
   await page.tap('#enter-farm')
   await page.waitForSelector('#app.is-playing:not(.rising)')
   await page.waitForTimeout(740)
   console.log(n,await flags())
   await page.evaluate(()=>{
    const {player:a,night:h,kit13,renderer}=__nikita
    renderer.setAnimationLoop(null)
    window.face=(x,y,z,px,pz,py=0)=>{
      a.setFeet(px,pz,py);a.look(Math.atan2(px-x,pz-z),Math.atan2(y-a.eye().y,Math.hypot(px-x,pz-z)))
      __nikita.camera.updateMatrixWorld()
      return h.action()?.label
    }
    window.take=(...args)=>{
      const label=window.face(...args)
      if(label)__nikita.interact()
      return label
    }
    window.paper=()=>{
      const point=h.hand('note').parent.position
      for(let j=0;j<12;j++){
        const xyz=[point.x,point.y,point.z,point.x+Math.sin(j*.52)*1.13,point.z+Math.cos(j*.52)*1.13]
        if(window.face(...xyz)?.startsWith('Прочитать'))return window.take(...xyz)
      }
      return point
    }
   })
   if(n<4){
     console.log('paper',await page.evaluate(()=>paper()))
     if(await page.isVisible('#note-close')){await shot('paper'+n);await page.tap('#note-close')}
   }
   if(n===1){
     console.log(await page.evaluate(()=>[take(4,1,14.32,4,13.4),take(18.78,.13,4.31,18,5.25)]))
   }else if(n===2){
     console.log(await page.evaluate(()=>[take(-12.13,1.12,12.5,-11,12.5),take(4,1.37,13.8,4,12.75)]))
   }else if(n===3){
     console.log(await page.evaluate(()=>take(-5.12,-4,.99,-5.12,2.25,-5)))
     await page.evaluate(()=>__nikita.finish(true,'Смена №17'))
     await page.waitForTimeout(2850)
     await page.evaluate(()=>__nikita.endFilm())
     await shot('ending0')
     await page.click('#verdict25 button')
   }else{
     await page.evaluate(()=>__nikita.verdict())
     check.equal(await page.locator('#verdict25 button:disabled').count(),1)
     console.log('locked',await page.locator('#verdict25 button:disabled').allTextContents())
     await shot('choices-locked')
     await page.evaluate(()=>document.querySelector('#verdict25').close())
     console.log(await page.evaluate(()=>{
        __nikita.kit13.rewind()
        return take(6.8,1.65,9.53,6.8,11)
     }))
     await page.evaluate(()=>__nikita.finish(true,'Смена №17'))
     console.log('after evidence',await flags())
     check.equal((await flags())[0],504)
     check.deepEqual((await flags())[1],[true,true,true])
     for(const i of [1,2,3]){
       if(i!==1)await page.evaluate(()=>__nikita.verdict())
       if(i===1)await shot('choices')
       await page.locator('#verdict25 button').nth(i).click({timeout:4000})
       await shot('ending'+i)
       await page.click('#verdict25 button')
     }
     console.log('ends',await flags())
     check.equal((await flags())[2],15)
     await page.reload()
     await page.waitForFunction(()=>!!window.__nikita)
     check.deepEqual(await flags(),[504,[true,true,true],15])
   }
 }
}finally{await b.close()}
})()
