import * as T from 'three'

// One draw call for every meadow, with deterministic gaps around paths and props.
export function meadow(scene:T.Scene, blockers:T.Box3[],farm:boolean,forest:boolean){
 const blade=new T.BufferGeometry()
 blade.setAttribute('position',new T.Float32BufferAttribute([-.034,-.48,0,.034,-.48,0,.063,.52,.034,0,-.48,-.032,0,-.48,.032,-.064,.32,.022],3))
 blade.setAttribute('color',new T.Float32BufferAttribute([.35,.31,.23,.39,.33,.23,1,.92,.7,.42,.4,.32,.4,.4,.28,.84,.83,.62],3))
 const m=new T.InstancedMesh(blade,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),6000)
 const temp=new T.Object3D(),color=new T.Color()
 let seed=127, count=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<1200;i++){
  const x=(rand()-.5)*(farm?42:46),z=(rand()-.5)*29
  if(Math.abs(x)<1.9||Math.abs(z)<1.1||(!farm&&z< -8.6)||blockers.some(b=>x>b.min.x-.3&&x<b.max.x+.3&&z>b.min.z-.3&&z<b.max.z+.3))continue
  if(!farm&&[[-10,12,3.3,2.8],[-8,5,3,2],[5,-2,3,2],[9,9,3,2],[17,11,3.3,1.5],[-16,11,3.3,1.5]].some(([cx,cz,w,d])=>Math.abs(x-cx)<w&&Math.abs(z-cz)<d))continue
  if(farm&&[[-4,-6,5,4],[-9,3,3,3],[17,5,4,3],[-17,8,4,3],[4,14,3,2],[13,5,3,2]].some(([cx,cz,w,d])=>Math.abs(x-cx)<w&&Math.abs(z-cz)<d))continue
  for(let j=0;j<5;j++){
   const h=.09+rand()*.28
   temp.position.set(x+rand()*.44,h*.39,z+rand()*.36)
   temp.scale.set(1,h,1);temp.rotation.set(rand()-.5,j,rand()-.5);temp.updateMatrix()
   m.setMatrixAt(count,temp.matrix);m.setColorAt(count++,color.setHSL((forest?.24:farm?.16:.11)+rand()*.035,.29,.19+rand()*.16))
  }
 }
 m.name="meadow";m.userData.fullCount=count;m.count=count;scene.add(m)
}

export const shafts=[[4,13.55],[-17,8.35]]
export function passage(scene:T.Scene){
 const dirt=new T.MeshLambertMaterial({color:0x654636}),wood=new T.MeshLambertMaterial({color:0x92603b})
 const light=new T.MeshBasicMaterial({color:0xffbc56})
 function block(x:number,y:number,z:number,w:number,h:number,d:number,mat:T.Material=wood){
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);scene.add(o)
 }
 for(const [x,z] of shafts){
  block(x,.039,z,1.14,.074,1.14,dirt)
  for(let i=-2;i<=2;i++)block(x+i*.21,.086,z,.19,.04,1.07)
  for(const s of [-1,1])block(x,.12,z+.37*s,1.07,.04,.07,light)
  for(const s of [-1,1])block(x>0?5.77:x+s*.36,-2.8,x>0?z+s*.36:7.46,.08,2.4,.08)
  for(let i=0;i<7;i++)block(x>0?5.77:x,-3.78+i*.33,x>0?z:7.46,x>0?.07:.77,.07,x>0?.77:.07)
 }
 for(const y of [-4.1,-1.55]){
  block(-6,y,13.55,24.5,.2,2.44,dirt);block(-17,y,9.76,2.3,.2,5.36,dirt)
 }
 block(-6,-2.8,14.7,24,2.4,.15,dirt);block(-5,-2.8,12.4,22,2.4,.15,dirt)
 block(-18.1,-2.8,11,.2,2.5,7.7,dirt);block(-15.9,-2.8,9.85,.2,2.4,5.25,dirt)
 block(-17,-2.8,7.25,2.3,2.4,.2,dirt);block(6,-2.8,13.55,.2,2.4,2.3,dirt)
 for(let i=0;i<9;i++){
  const x=4-i*2.5
  for(const s of [-1,1])block(x,-2.8,13.55+s,.14,2.4,.14)
  block(x,-1.89,13.55,.17,.19,2.1)
  block(x,-2.1,13.98,.16,.22,.16,light)
 }
 const glow=new T.PointLight(0xff9137,6,6);scene.add(glow)
 return (p:T.Vector3)=>{glow.visible=p.y< -2;glow.position.copy(p);glow.position.y+=1.55}
}
export function underground(x:number,z:number,y:number){
 if(y>6&&Math.hypot(x-16.5,z+10.5)<2.33)return 7.55
 if(y> -2)return 0
 return (Math.abs(z-13.55)<.69&&x>=-17.67&&x<5.55)||(Math.abs(x+17)<.68&&z>7.72&&z<14.23)?-4:undefined
}

// Keep source transforms for collision and visibility rays. Only batch fixed scenery.
export function batchScenery(scene:T.Scene){
 const groups=new Map<T.Material,T.Mesh<T.BoxGeometry,T.Material>[]>()
 for(const o of scene.children){
  if(!(o instanceof T.Mesh)||o instanceof T.InstancedMesh||!(o.geometry instanceof T.BoxGeometry)||!o.visible||o.name||o.children.length||o.material.transparent||Array.isArray(o.material))continue
  const list=groups.get(o.material)??[]
  list.push(o);groups.set(o.material,list)
 }
 for(const [mat,items] of groups){
  if(items.length<4)continue
  const batch=new T.InstancedMesh(new T.BoxGeometry(),mat,items.length)
  batch.castShadow=batch.receiveShadow=true
  const transform=new T.Matrix4(),scale=new T.Vector3()
  items.forEach((o,i)=>{
   o.updateMatrixWorld(true)
   const {width,height,depth}=o.geometry.parameters
   batch.setMatrixAt(i,transform.copy(o.matrix).scale(scale.set(width,height,depth)))
   o.visible=false
  })
  scene.add(batch)
 }
}
