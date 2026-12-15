import * as T from 'three'
import {equipHunters,createNikita,createHunterModel,type CharacterRig} from './characters'
import {farmBottle} from './bottle'
export type Wallet={fat:number,free:number,skin:number,owned:number,worn:number,seen:number}
export function boutique(w:Wallet,progress:()=>number,tokens:()=>number,save:()=>void){
 const d=document.createElement('dialog')
 d.className='boutique';document.body.append(d)
 const names=['Полярная ночь','Лагуна','Графит','Июль','Закат','Иней','Проводник'],cost=[2,1,1,1,2]
 const roster=['Буся · Спасатель','Ася · Прилив','Пердосрюк · Затмение']
 let timer=0,mode=false
 const pictures=new Map<number,string>()
 function picture(i:number){
  const key=i+(mode?names.length:0)
  if(!pictures.has(key)){
   const r=new T.WebGLRenderer({alpha:true,antialias:true})
   r.setSize(300,360)
   const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,5/6,.1,10)
   const model=mode?createHunterModel((['busya','asya','owl'] as const)[i],true):createNikita(i+1)
   scene.add(model.group,new T.HemisphereLight(0xfffaff,0x9393bf,2.4))
   const sun=new T.DirectionalLight(0xffdda2,2.3);sun.position.set(3,5,4);scene.add(sun)
   model.group.rotation.y=-.32
   const size=new T.Box3().setFromObject(model.group)
   cam.position.set(0,size.getCenter(new T.Vector3()).y,size.getSize(new T.Vector3()).y*1.95)
   r.render(scene,cam);pictures.set(key,r.domElement.toDataURL());r.dispose();r.forceContextLoss()
  }
  return pictures.get(key)!
 }
 function draw(){
  const free=w.free>Date.now()
  d.innerHTML='<header>NIKITA　 /　 СЕЗОН 22 <button id="leave-b">Закрыть ×</button></header><h2>'+(mode?'Искатели':'Никита')+'</h2><p>'+w.fat+' ЖИРтонов　 ◆ '+tokens()+' жетонов Fortnite　 <b></b></p><section></section>'
  const tab=document.createElement('button')
  tab.textContent=mode?'К Никите':'К искателям'
  tab.onclick=()=>{mode=!mode;draw()}
  d.querySelector('header')!.append(tab)
  d.dataset.seekers=String(mode)
  for(let i=0;i<(mode?roster:names).length;i++){
   const bit=1<<i
   const own=mode?i===2||progress()>i||!!(w.seen&bit):!!(w.owned&bit)
   const button=document.createElement('button')
   const trophy=!mode&&i>4&&!own
   button.disabled=trophy
   const price=mode?2:cost[i]
   const wearing=mode?!!(w.worn&bit):w.skin===i+1
   button.classList.toggle('wearing',wearing)
   button.setAttribute('aria-pressed',String(wearing))
   button.innerHTML='<img src="'+picture(i)+'" alt=""><em>'+(mode?roster[i]:names[i])+'</em><span>'+(trophy?(i===5?'Побег без урона':'Два разных побега'):own?wearing?'✓ Снять':'Надеть':free?'Бесплатно':'Купить · '+price+' ЖТ')+'</span>'
   button.onclick=()=>{
    if(!own){
     if(free&&w.free<=Date.now()){draw();return}
     if(!free){
      if(w.fat<price){d.querySelector('b')!.textContent='Нужно ещё '+(price-w.fat)+' ЖТ';return}
      w.fat-=price
     }
     if(mode)w.seen|=bit;else w.owned|=bit
    }
    if(mode){w.worn^=bit;equipHunters(w.worn)}
    else w.skin=w.skin===i+1?0:i+1
    save();draw()
   }
   d.querySelector('section')!.append(button)
  }
  d.insertAdjacentHTML('beforeend','<small>Победа даёт 1 ЖТ, в цикле — 2. За 10 жетонов автоматически включается бесплатный магазин на 5 минут.</small>')
  d.querySelector('header button')!.addEventListener('click',()=>d.close())
  window.clearInterval(timer)
  if(free){
   const tick=()=>{const t=Math.ceil((w.free-Date.now())/1000);if(t<=0){draw();return}
    d.querySelector('b')!.textContent='Бесплатно ещё '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
   timer=window.setInterval(tick,1000);tick()
  }
 }
 d.onclose=()=>window.clearInterval(timer)
 return (seekers:boolean)=>{mode=seekers;d.showModal();draw()}
}

function shape(p:T.Object3D,g:T.BufferGeometry,c:number,x:number,y:number,z:number){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.55}))
 p.add(m);m.position.set(x,y,z);return m
}
export function dairy(scene:T.Scene){
 const bench=new T.Group();scene.add(bench);bench.position.set(-15.85,.81,7.1)
 const cyl=(p:T.Group,r:number,h:number,c:number,x:number,y:number)=>shape(p,new T.CylinderGeometry(r,r,h,12),c,x,y,0)
 cyl(bench,.215,.38,0xad602c,.29,.19)
 shape(bench,new T.SphereGeometry(.216,12,8),0xd38843,.29,.38,0).scale.y=.54

 const coil=new T.CatmullRomCurve3(Array.from({length:52},(_,i)=>new T.Vector3(.05+.082*Math.cos(i*.38),.44+i*.005,.082*Math.sin(i*.38))))
 shape(bench,new T.TubeGeometry(coil,55,.01,5,false),0xe6a16b,0,0,0)
 shape(bench,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.29,.47,0),new T.Vector3(.29,.74,0),new T.Vector3(.14,.74,0),new T.Vector3(.13,.695,0)]),12,.014,6,false),0xad602c,0,0,0)
 const bottle=farmBottle();bench.add(bottle);bottle.position.set(-.26+Math.random()*.16,0,.08+Math.random()*.15)
 const target=bottle.getWorldPosition(new T.Vector3()).setY(.99)
 return {target,bottle}
}
export function hands(scene:T.Scene,camera:T.Camera,avatar:CharacterRig){
 const pivot=new T.Group(),palm=new T.Group(),holder=new T.Group()
 pivot.visible=false
 scene.add(camera);camera.add(pivot);pivot.add(palm)
 shape(palm,new T.CylinderGeometry(.057,.085,.33,9),0x353544,0,-.076,.125).rotation.x=-2.08
 shape(palm,new T.SphereGeometry(.067,9,7),0xe1a27d,0,0,0).scale.set(.87,.86,1)
 shape(palm,new T.CapsuleGeometry(.019,.055,3,7),0xf3b995,-.046,.023,-.026).rotation.z=.76
 for(let i=0;i<4;i++)shape(palm,new T.CapsuleGeometry(.013,.05,2,6),0xf3b995,-.034+i*.023,.017,-.071).rotation.x=.6
 let previous:T.Object3D|undefined
 return (source:T.Object3D|undefined,third:boolean,lift:number)=>{
  pivot.visible=!!source&&!third;holder.visible=!!source
  if(!source)return
  if(previous!==source){
   previous=source;holder.clear()
   const m=source.clone();if(source.name==='bowView')m.rotation.set(0,-Math.PI/2,0);m.visible=true;m.position.set(0,0,0)
   const box=new T.Box3().setFromObject(m),scale=.285/Math.max(.05,...box.getSize(new T.Vector3()).toArray())
   holder.add(m);m.scale.multiplyScalar(scale);m.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-scale)
  }
  pivot.position.set(.19-.17*lift,-.164+.13*lift,-.435+.19*lift)
  pivot.rotation.x=lift*1.68
  const arm=avatar.arms[1]
  if(third){arm.add(holder);arm.rotation.x=-1.24-.92*lift;holder.position.set(0,-.48,.06);holder.rotation.set(1.24,0,0)}
  else{pivot.add(holder);holder.position.set(0,.082,-.043);holder.rotation.set(0,source.name==="Северная 03-00"?-.39:0,0)}
 }
}
