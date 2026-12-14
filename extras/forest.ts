import * as T from 'three'
import {meadow} from '../src/terrain'
import {ruralProps} from '../src/rural'
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,innerWidth/innerHeight,.04,48)
const r=new T.WebGLRenderer({antialias:true})
r.setSize(innerWidth,innerHeight)
document.body.appendChild(r.domElement)
if(location.search==='?can'){
 const {film}=await import('../src/cycle')
 const draw=film(false,console.debug,console.debug)
 draw(r,8.71)
}else{
scene.background=new T.Color(0x263e50);scene.fog=new T.FogExp2(0x263e50,.091)
camera.position.set(1.3,1.33,4.2);camera.lookAt(0,.82,0)
scene.add(new T.HemisphereLight(0xbde5ff,0x29302a,.72))
const fire=new T.PointLight(0xff7926,9,9);scene.add(fire)
const props=ruralProps(scene,[],[])
let seed=3
function rand(){return (seed=seed*16807%2147483647)/2147483647}
function add(g:T.BufferGeometry,c:number,x:number,y:number,z:number,lit=false){
 const m=new T.Mesh(g,lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c,flatShading:true}))
 scene.add(m);m.position.set(x,y,z);return m
}
add(new T.CircleGeometry(41,32),0x413b2b,0,0,0).rotation.x=-Math.PI/2
meadow(scene,[],false,true)
for(let i=0;i<165;i++){
 const a=i*2.4,d=3.8+rand()*22,x=Math.cos(a)*d,z=Math.sin(a)*d,h=6+rand()*8
 add(new T.CylinderGeometry(.07,.16+rand()*.21,h,7),0x43332a,x,h/2,z)
 for(let j=0;j<4;j++)add(new T.ConeGeometry(1.8-j*.27,3.8,8),j%2?0x183529:0x142824,x,h*.53+j*1.31,z)
}
for(let i=0;i<13;i++){
 const a=i*6.28/13
 add(new T.DodecahedronGeometry(.15+rand()*.08),0x544d42,.75*Math.sin(a),.09,.75*Math.cos(a)).rotation.x=i
}
for(let i=0;i<7;i++){
 const a=i*2.4
 add(new T.CylinderGeometry(.089,.12,1,7),0x3f2616,.18*Math.sin(a),.18+.04*i,.18*Math.cos(a)).rotation.set(1.2,a,.12)
}
for(const [x,z] of [[-1.6,-.6],[2,-1],[-3,-3],[3,1]]){
 props.add('tree_stump_01',{x,z,y:0,size:.89})
 props.add('fern_02',{x:x-.45,z:z+.23,y:0,size:1.04})
}
props.add('dead_tree_trunk_02',{x:-.9,z:-2.2,y:0,size:2.68})
const particles=Array.from({length:92},(_,i)=>add(i<47?new T.IcosahedronGeometry(1):new T.TetrahedronGeometry(1),i<20?0xff6515:i<47?0xffce46:0xff9d27,0,0,0,true))
await props.ready()
r.setAnimationLoop(ms=>{
 const t=ms*.001
 fire.position.set(.1*Math.sin(t*5),.85,.06);fire.intensity=11+Math.sin(14*t)+1.4*Math.cos(23*t)
 particles.forEach((p,i)=>{
  const spark=i>=47,f=(t*(spark?.66:1.4+i%5*.21)+i*.618)%1
  const w=(spark?.53:i<20?.39:.24)*(1-f*.63),s=(spark?.018:.135)*(1-f)
  p.position.set(Math.sin(i*53)*w+f*f*(.12+Math.sin(t*7+i)*.13),.24+f*(spark?2.36:i<20?1.09:.78),Math.cos(i*53)*w)
  p.scale.set(s,s*(spark?2:2.8),s)
  p.rotation.z=Math.sin(i+t*7)*.29
 })
 r.render(scene,camera)
})
}
