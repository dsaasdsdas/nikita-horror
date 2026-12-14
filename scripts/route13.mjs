import {makeNavigation} from '../src/night-navigation.ts'
import {Box3, Vector3} from 'three'
const p=(x,z)=>new Vector3(x,0,z)
const bounds={minX:-6,maxX:6,minZ:-6,maxZ:6}
const wall=new Box3(p(-1,-2),new Vector3(1,3,2))
const nav=makeNavigation(bounds,[wall],p(-5,0))
let hits=0,stalls=0
for(let gap of [.291,.30,.32,.35,.37,.45]){
 for(let i=-20;i<=20;i++){
  const to=p(1+gap,i/10)
  let a=p(-4,1)
  const route=nav.route(a,to)
  if(!route.length||route.at(-1).distanceTo(to)>1.05)stalls++
  for(const b of route){
   if(!nav.clear(a,b))hits++
   a=b
  }
 }
}
console.log({stalls,hits})
if(stalls||hits)process.exitCode=1
