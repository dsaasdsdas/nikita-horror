// Run with Node 24. Logic checks only. Browser screenshots cover the ray and HUD.
import {registerHooks} from 'node:module'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {Scene, Vector3} from 'three'
registerHooks({resolve(id,ctx,next){return next(id==='./forest14'?id+'.ts':id,ctx)}})
const {relay}=await import('../src/relay.ts')
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){},arc(){},beginPath(){},fill(){}})})}
for(const [i,expected] of ['312','123','231'].entries()){
 const blocks=[],scene=new Scene(),random=Math.random
 Math.random=()=> (i+.2)/3
 let quest
 try{quest=relay(scene,blocks)}finally{Math.random=random}
 const p=new Vector3(),sounds=[]
 let wins=0
 const tick=(dt=1)=>quest.tick(dt,p,()=>wins++)
 function use(x,y,z){
   p.set(x,0,z+1.4)
   const action=quest.action(v=>v.distanceTo(new Vector3(x,y,z))<.035,p,()=>{},s=>sounds.push(s))
   action?.act()
   return action?.label
 }
 const press=n=>use(-5.26+.46*(+n-1),1.48,1.27)
 const gate=()=>use(1.92,1.2,-13.5)
 const radio=()=>use(13,1.17,-8.6)
 const tune=()=>use(13,1.21,.68)
 const take=()=>use(-6.42,1.53,.35)
 const van=()=>use(-15,1.2,12.1)
 const blocked=()=>blocks.some(b=>b.containsPoint(new Vector3(0,1,-14)))
 gate();radio();tune();press(1)
 assert.equal(quest.stage(),0)
 assert.equal(take(),undefined)
 assert.ok(blocked())
 van();tick();van();van()
 assert.equal(quest.stage(),2)
 assert.equal(quest.code(),expected)
 assert.equal(sounds.at(-1),'code'+expected)
 assert.ok(existsSync('public/assets/audio/code'+expected+'.mp3'))
 for(const d of '111')press(d)
 assert.equal(quest.stage(),2)
 for(const d of expected)press(d)
 assert.equal(quest.stage(),3)
 assert.equal(take(),undefined)
 tick();take()
 assert.equal(quest.stage(),4)
 tune();tune();tune();tune();radio();gate()
 assert.equal(quest.stage(),5)
 tune();radio()
 assert.equal(quest.stage(),7)
 assert.ok(blocked())
 assert.equal(scene.children.filter(o=>o.name==='trail-lamp'&&o.material.color.getHex()===0x75edbf).length,6)
 gate();tick(.4)
 assert.ok(blocked())
 tick(1.1)
 assert.ok(!blocked())
 assert.equal(wins,0)
 p.set(0,0,-14.7);tick()
 assert.equal(wins,1)
 console.log('OK',expected)
}
