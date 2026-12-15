import assert from 'node:assert/strict'
import * as T from 'three'
import {flight,storm} from '../src/sky.ts'
const scene=new T.Scene(), fly=flight(scene)
const [flock,pig]=scene.children
assert.equal(flock.visible,false)
assert.equal(pig.visible,false)
fly(0,new T.Vector3())
assert(flock.visible&&flock.position.y>8&&pig.position.y>=10)
const birds=flock.children[0], matrix=new T.Matrix4()
for(let i=0;i<birds.count;i++){
 birds.getMatrixAt(i,matrix)
 assert(matrix.determinant()>0&&matrix.determinant()<.01)
}
for(const mode of ['clear','rain','gentle','sheltered','underground']){
 const moon=new T.DirectionalLight(0xffffff,1.1),sounds=[],flashes=[]
 let t=0
 const tick=storm(moon,24,roof=>sounds.push([t,roof]))
 for(;t<30;t+=.05){
  tick(.05,mode==='clear'?0:1,mode==='sheltered',mode==='gentle',mode==='underground')
  if(moon.intensity>1.1)flashes.push(t)
 }
 assert.equal(moon.intensity,1.1)
 assert.equal(flashes.length>0,mode==='rain')
 assert.equal(sounds.length,['clear','underground'].includes(mode)?0:1)
 if(mode==='rain')assert(sounds[0][0]-flashes[0]>1&&sounds[0][0]-flashes[0]<3)
 if(sounds.length)assert.equal(sounds[0][1],mode==='sheltered')
}
console.log('OK sky and storm')
