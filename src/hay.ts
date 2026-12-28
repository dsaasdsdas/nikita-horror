import * as T from 'three'
import {sign} from './cycle'
export function hay(scene:T.Scene,boxes:T.Box3[],walls:T.Mesh[]){
 const base=new T.Group();scene.add(base);base.position.set(4,0,14);base.updateMatrixWorld(true)
 const material=(color:number)=>new T.MeshStandardMaterial({color,flatShading:true})
 const straw=material(0xc9903d),wood=material(0x714127),cream=material(0xffe6ba),dark=material(0x382a29),pink=material(0xe56870)
 function piece(p:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,g:T.BufferGeometry=new T.BoxGeometry()){
  const a=new T.Mesh(g,m);a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);return a
 }
 function wall(x:number,y:number,z:number,w:number,h:number,d:number,m=wood){
  const a=piece(base,m,x,y,z,w,h,d);boxes.push(new T.Box3().setFromObject(a));walls.push(a)
 }
 for(const s of [-1,1]){
  wall(1.95*s,1,0,.13,2,3.55)
  wall(1.26*s,1,-1.7,1.42,2,.15)
  wall(1.42*s,.38,.4,.87,.76,1.74,straw)
  for(const z of [-.14,.91])piece(base,wood,s*1.42,.39,z,.89,.79,.055)
 }
 wall(0,1,1.73,4,2,.15);wall(0,1.59,-1.7,1.12,.82,.16)
 wall(0,2.06,0,4.24,.14,3.72)
 sign(base,'СЕНЬКА',0,1.62,-1.8,2.74).rotation.y=Math.PI
 for(let i=0;i<14;i++)piece(base,straw,Math.cos(i*13)*1.5,.018,Math.sin(i*17)*1.6,.035,.02,.4).rotation.y=i
 const light=new T.PointLight(0xffc97d,5,4);base.add(light);light.position.set(0,1.82,-.6)
 const head=new T.Group();base.add(head);head.position.set(0,.96,.53)
 const fleece=new T.IcosahedronGeometry(.5,1),tuft=new T.ConeGeometry(.5,1,6)
 const ears:T.Mesh[]=[]
 piece(base,cream,0,.62,1,.64,.59,1.08,fleece)
 piece(base,cream,0,.795,.686,.41,.69,.38,fleece).rotation.x=-.52
 const tail=piece(base,cream,0,.805,1.49,.12,.257,.16,fleece)
 for(let j=0;j<7;j++)piece(base,cream,Math.sin(j)*.15,.42,.68+j*.095,.18,.247,.23,tuft).rotation.z=Math.PI
 for(const s of [-1,1]){
  for(const z of [.68,1.3]){
    piece(base,cream,s*.19,.353,z,.173,.51,.187,fleece)
    piece(base,dark,s*.19,.165,z,.119,.29,.12,new T.CylinderGeometry(.56,.39,1,7))
    piece(base,dark,s*.19,.057,z-.023,.135,.117,.18,fleece)
  }
  const ear=piece(head,cream,s*.252,.07,0,.29,.135,.14,fleece);ears.push(ear)
  piece(ear,pink,0,0,-.224,.81,.56,.63,fleece)
  piece(head,dark,s*.078,-.084,-.304,.046,.023,.019,fleece)
  piece(head,dark,s*.135,.28,.05,.077,.41,.075,new T.ConeGeometry(1,1,6)).rotation.z=-s*.32
  piece(head,dark,s*.138,.036,-.164,.077,.081,.052,fleece)
  piece(head,cream,s*.145,.047,-.188,.013,.013,.011,fleece)
  piece(head,cream,s*.051,-.25,-.156,.116,.22,.102,tuft).rotation.z=Math.PI+s*.21
 }
 boxes.push(new T.Box3(new T.Vector3(3.63,0,14.06),new T.Vector3(4.37,1.26,15.5)))
 piece(head,cream,0,0,0,.5,.456,.443,fleece)
 piece(head,cream,0,-.116,-.21,.34,.19,.228,fleece)
 piece(head,cream,0,-.28,-.12,.09,.24,.085,new T.ConeGeometry(1,1,6)).rotation.z=Math.PI
 const tongue=piece(head,pink,0,-.202,-.3,.105,.04,.22)
 let start=-Infinity
 return {inside:(p:T.Vector3)=>Math.abs(p.x-4)<1.9&&p.z>12.3&&p.z<15.73,
 target:new T.Vector3(4,1,14.32),
 lick(){if(performance.now()-start<2100)return false;start=performance.now();return true},
 update(now:number){
 const t=(now-start)/1000,a=t<1.9?Math.sin(t*1.65)**2:0
 tail.rotation.x=.69+(.14+a*.41)*Math.sin(now*.013)
 ears.forEach((ear,i)=>ear.rotation.z=(i?1:-1)*(.33+.17*Math.sin(now*.004+i)+a*.35))
 head.rotation.x=-.054*Math.sin(now*.004)-a*.12
 head.rotation.z=.14*Math.sin(now*.003)+a*.25;head.position.z=.53-.43*a
 tongue.visible=a>.02;tongue.scale.z=.12+a*(.57+.32*Math.sin(t*19));tongue.position.z=-.29-tongue.scale.z/2
 tongue.rotation.x=.45*Math.sin(now*.017)
 }}
}
