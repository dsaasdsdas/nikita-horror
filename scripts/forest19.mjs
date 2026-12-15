import assert from 'node:assert/strict'
import {hunters,forestWolf,inView} from '../src/vision.ts'
for(const side of [-1,1]){
 const sees=(metres,angle,chasing=false)=>inView(forestWolf,metres,metres*Math.cos(side*angle*Math.PI/180),chasing)
 assert(sees(24,109.9))
 assert(!sees(24,110.1))
 assert(!sees(24.01,0))
 assert(!sees(2,180))
 assert(sees(2,180,true))
 assert(!sees(2.2,180,true))
}
assert.deepEqual(hunters.map(h=>h.sight),[13,15,17])
console.log('Forest 24 m / 220°, loop unchanged')
