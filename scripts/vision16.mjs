import assert from 'node:assert/strict'
import {hunters,inView} from '../src/vision.ts'
for(const [i,spec] of hunters.entries()){
 const limit=[13,15,17][i], old=Math.acos([.38,.54,.10][i])*180/Math.PI
 const test=(m,angle,chasing=false)=>inView(spec,m,m*Math.cos(angle*Math.PI/180),chasing)
 assert(test(limit,0))
 assert(!test(limit+.01,0))
 for(const sign of [-1,1]){
   assert(test(limit-.01,sign*(old+4.9)))
   assert(!test(limit-.01,sign*(old+5.1)))
 }
 assert(!test(2,180))
 assert(test(2,180,true))
 assert(!test(2.2,180,true))
 console.log(spec.name,limit,(2*old+10).toFixed(1))
}
