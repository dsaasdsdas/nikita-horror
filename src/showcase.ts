import * as T from 'three'
import {createNikita,animateWalk,createHunterModel} from './characters'

// Only the selected location is resident. The menu uses its own camera.
export function showcase(scene:T.Scene,level:number,getSkin:()=>number){
 const cam=new T.PerspectiveCamera(54,1,.08,52)
 const stage=new T.Group()
 stage.visible=false;scene.add(stage)
 let skin=getSkin(),hero=createNikita(skin)
 stage.add(hero.group)
 const rival=level===3?undefined:createHunterModel(level===2?'asya':'busya')
 if(rival)stage.add(rival.group)
 // Right third of the screen stays clear of the menu controls.
 const [x,z]=[[0,11],[-1,4],[-11.7,9.7],[.5,8]][level-1]
 const fill=new T.DirectionalLight(0xffcb92,1.35)
 fill.position.set(x+2,4,z+3);stage.add(fill)
 return (renderer:T.WebGLRenderer,aspect:number,t:number)=>{
   if(skin!==getSkin()){
     stage.remove(hero.group);skin=getSkin();hero=createNikita(skin);stage.add(hero.group)
   }
   cam.aspect=aspect;cam.updateProjectionMatrix()
   const offset=Math.min(2.4,1.09*aspect)
   cam.position.set(x-offset+.23*Math.cos(.32*t),1.37,z+3.46)
   cam.lookAt(x-offset,1.08,z)
   hero.group.position.set(x+.29*Math.sin(t*.6),.02,z+.14*Math.cos(t*.6))
   hero.group.rotation.y=-.63+.38*Math.sin(t*.6)
   animateWalk(hero,.37,t)
   if(rival){
     rival.group.position.set(x+1.25*Math.sin(.53*t),0,z-3.1)
     rival.group.rotation.y=Math.cos(t*.53)*1.15
     rival.pose(t,t*.64,true,false,false)
   }
   stage.visible=true
   try{renderer.render(scene,cam)}finally{stage.visible=false}
 }
}

export function displays(scene:T.Scene,camera:T.PerspectiveCamera,blocks:T.Box3[]){
 const stone=new T.MeshLambertMaterial({color:0xb8a789}),base=new T.MeshLambertMaterial({color:0x312c29})
 function build(){
   const g=new T.Group()
   function part(geometry:T.BufferGeometry,x:number,y:number,z:number){
     const m=new T.Mesh(geometry,stone);m.position.set(x,y,z);g.add(m);return m
   }
   part(new T.IcosahedronGeometry(.2,1),0,1.72,0).scale.set(.81,1.26,.9)
   part(new T.CylinderGeometry(.076,.1,.21,7),0,1.47,0)
   part(new T.CylinderGeometry(.28,.155,.52,8),0,1.22,0).scale.z=.59
   part(new T.IcosahedronGeometry(.23,1),0,.92,0).scale.set(1,.8,.68)
   for(const s of [-1,1]){
     part(new T.CylinderGeometry(.101,.057,.78,7),s*.13,.47,0).rotation.z=s*.07
     part(new T.CylinderGeometry(.077,.046,.68,7),s*.314,1.12,0).rotation.z=s*.16
     part(new T.IcosahedronGeometry(.079,0),s*.37,.75,0).scale.y=1.53
   }
   const stand=new T.Mesh(new T.CylinderGeometry(.37,.39,.11,12),base)
   stand.position.y=.055;g.add(stand);scene.add(g)
   return g
 }
 const sites=[[-4.5,4.7],[.5,4.8],[5.3,-1],[-5.7,-6.8],[1,-7.8],[12.8,-3.1],[-10.8,7.7],[4.6,7.9]]
 const models=[build(),build(),build()]
 const screen=new T.Frustum(),matrix=new T.Matrix4(),sphere=new T.Sphere(new T.Vector3(),1.14)
 const seen=(x:number,z:number)=>{sphere.center.set(x,1,z);return screen.intersectsSphere(sphere)}
 const indices=[0,1,2],armed=[false,false,false]
 let elapsed=0,changes=0
 function place(i:number,j:number){
   const [x,z]=sites[j];indices[i]=j;models[i].position.set(x,0,z)
 }
 indices.forEach((j,i)=>place(i,j))
 return {models,count:()=>changes,update(dt:number,p:T.Vector3){
   elapsed+=dt;if(elapsed<.13)return
   elapsed=0;camera.updateMatrixWorld()
   screen.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   models.forEach((m,i)=>{
     if(seen(m.position.x,m.position.z)){armed[i]=true;return}
     if(!armed[i]||m.position.distanceTo(p)<2.1)return
     for(let k=1;k<sites.length;k++){
       const j=(indices[i]+k)%sites.length,[x,z]=sites[j]
       if(indices.includes(j)||seen(x,z)||Math.hypot(p.x-x,p.z-z)<2.4)continue
       if(blocks.some(b=>b.distanceToPoint(sphere.center)<.51))continue
       place(i,j);m.rotation.y=Math.atan2(p.x-x,p.z-z);armed[i]=false;changes++;break
     }
   })
 }}
}
