import {unlocked,traces,finales,lineAt} from '../src/story25.ts'
import assert from 'node:assert/strict'
for(let bits=0;bits<512;bits++){
 const flags=traces.map((_,i)=>Boolean(bits&1<<i))
 assert.deepEqual(unlocked(flags),[true,(bits&63)===63,true,(bits&448)===448])
}
assert.equal(finales.length,4)
for(const ending of [true,false]){
 for(let t=0;t<(ending?27:11.8);t+=.1)assert.ok(lineAt(t,ending))
}
console.log('OK: 512 evidence combinations, 4 endings and film captions')
