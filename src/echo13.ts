import {outdoors} from './outdoors'
import {board,archiveProps} from './forest14'
import * as T from 'three'
import {sign} from './cycle'
import {createNikita,animateWalk} from './characters'

export function fieldKit(level:number,scene:T.Scene,blocks:T.Box3[],renderer:T.WebGLRenderer,volume:()=>number,skin:number,weatherSeed?:number,clue?:(index:number)=>void){
 const dark=new T.MeshLambertMaterial({color:0x233434}),rust=new T.MeshLambertMaterial({color:0xa94e29})
 const glow=new T.MeshBasicMaterial({color:0xffae55})
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,solid=false)=>{
   const o=new T.Mesh(new T.BoxGeometry(w,h,d),m)
   o.position.set(x,y,z);scene.add(o)
   if(solid)blocks.push(new T.Box3().setFromObject(o))
   return o
 }
 const weather=level<4?outdoors(level,scene,matchMedia('(pointer:coarse)').matches,weatherSeed):undefined
 const forest=level===3
 let tuning=false,heard=false,broken=0
 const staticSound=forest?new Audio(import.meta.env.BASE_URL+'assets/audio/static13.mp3'):undefined
 if(staticSound)staticSound.loop=true
 if(forest){
   box(1.7,.74,9.42,1.3,.12,.68,rust,true)
   box(1.7,1,9.46,.65,.41,.26,dark)
   box(1.56,1.07,9.6,.25,.08,.02,glow)
   for(let j=0;j<5;j++)box(1.83+j*.03,1,9.6,.014,.24,.02,rust)
   box(1.94,1.46,9.44,.02,.56,.02,dark)
   board(scene,'ПЕЛЕНГ',1.7,.73,9.78,.65)
   const cement=new T.MeshLambertMaterial({color:0x66716a})
   box(-6,.29,4,2.4,.58,2,cement,true)
   box(-6,.62,4,1.68,.11,1.56,dark)
   for(const s of [-1,1])box(-6+s*.74,.69,4,.09,.08,1.5,rust)
   board(scene,'Б–17',-6,.33,5.02,1.14)
   for(let i=0;i<15;i++){
     const x=-1.65-i*.34,z=7-i*.094+(i%2?.13:-.13)
     for(const j of [0,1,2,3])box(x+j*.076,.012,z,.055,.018,.137,dark).rotation.y=-.25
   }
   box(-6,-5.1,4,8,.2,9,cement)
   box(-6,-2,4,8,.2,9,cement)
   for(const s of [-1,1]){
     box(-6+s*4,-3.5,4,.25,3,9,cement,true)
     box(-6,-3.5,4+s*4.5,8,3,.25,cement,true)
     for(let j=0;j<4;j++)box(-6+s*3.79,-3.5,1+j*2,.24,3,.18,rust)
     box(-6+s*3.55,-2.36,4,.2,.2,8.9,dark)
   }
   for(const x of [-6.5,-5.5])box(x,-3.5,8,.09,3,.1,rust)
   for(let j=0;j<9;j++)box(-6,-4.8+j*.32,8,1,.07,.07,rust)
   board(scene,'ВЫХОД',-6,-2.35,7.9,1.2,Math.PI)
   box(-6,-4.55,.65,2.8,.9,1.25,dark,true)
   box(-6,-3.85,.94,.85,.53,.42,rust)
   box(-6,-3.81,1.16,.54,.11,.02,glow)
   board(scene,'АРХИВ   /   17',-6,-3,.03,2.5)
   for(let i=0;i<3;i++)box(-9,-4.5+i*.62,3,1.46,.14,3.8,rust)
   const bulb=new T.PointLight(0xff9a53,19,8);bulb.position.set(-6,-2.6,3);scene.add(bulb)
   box(-6,-2.45,3,1.5,.1,.25,glow)
 }
 const cassette=forest?archiveProps(scene):null
 if(forest)blocks.push(new T.Box3(new T.Vector3(-9.8,-5,1.1),new T.Vector3(-8.27,-3,4.9)))
 const houseLamp=scene.getObjectByName('house-lamp') as T.PointLight|undefined
 const tape=forest?new Audio(import.meta.env.BASE_URL+'assets/audio/tape14.mp3'):undefined
 let letter=-1
 const logo=scene.getObjectByName('store-sign') as T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>|undefined
 let anomaly=-1
 const odd=new T.Group()
 if(level===4){scene.add(odd);odd.visible=false}
 let record:T.Vector3[]=[],last:T.Vector3[]=[],tick=0,replay=0,view=0
 const cams=[[-11,3.4,11],[12,3.4,11],[0,3.4,-10]]
 const ghost=level===4?createNikita(skin):null
 const target=ghost?new T.WebGLRenderTarget(384,216):null
 const lens=new T.PerspectiveCamera(76,16/9,.08,45)
 let screen:T.Mesh|undefined
 if(ghost&&target){
   // Highlight the recorded player only in the archive render.
   const heat=new T.MeshBasicMaterial({color:0xffae56,depthTest:false,depthWrite:false,fog:false})
   ghost.group.traverse(o=>{if(o instanceof T.Mesh){o.material=heat;o.renderOrder=99;o.castShadow=false}})
   scene.add(ghost.group);ghost.group.visible=false
   box(6.8,1.65,9.4,2.12,1.27,.23,dark)
   screen=new T.Mesh(new T.PlaneGeometry(2,1.12),new T.MeshBasicMaterial({map:target.texture,toneMapped:false}))
   screen.position.set(6.8,1.65,9.53);scene.add(screen)
   sign(scene,'АРХИВ  •  03:00',6.8,2.4,9.5,1.42)
   for(const [x,y,z] of cams){
     box(x,3.7,z,.08,.6,.08,dark)
     box(x,y,z,.33,.28,.62,dark)
     box(x,y,z+(z>0?-.32:.32),.15,.15,.06,glow)
   }
 }
 function stop(){staticSound?.pause();tape?.pause()}
 return {
   stop,
   resume(){if(tuning&&!heard)void staticSound?.play().catch(()=>{})},
   rewind(){
     if(logo?.material.map){
       letter=(letter+1+Math.floor(Math.random()*5))%6
       const c=logo.material.map.image as HTMLCanvasElement
       const g=c.getContext('2d')!
       g.fillStyle='#19282b';g.fillRect(10,10,492,80)
       g.font='bold 58px sans-serif';g.textAlign='center'
       Array.from('МАГНУЗ').forEach((ch,i)=>{g.fillStyle=i===letter?'#273539':'#ffb171';g.fillText(ch,81+i*70,71)})
       logo.material.map.needsUpdate=true
     }
     anomaly=(anomaly+1+Math.floor(Math.random()*(anomaly<0?3:2)))%3
     odd.visible=true
     if(!odd.children.length)for(let i=0;i<7;i++){
       const item=new T.Mesh(new T.BoxGeometry(.37,.52,.34),i%2?rust:glow)
       odd.add(item)
     }
     if(scene.fog instanceof T.Fog)scene.fog.color.setHex([0x671a17,0x184856,0x201833][anomaly])
     last=record;record=[];replay=0;tick=0;view=0},
   action(p:T.Vector3,aim:(point:T.Vector3,d:number,r:number)=>boolean,move:(x:number,z:number,y:number,a:number)=>void,say:(s:string)=>void){
     const lamp=weather?.action(aim,say)
     if(lamp)return lamp
     if(level===2&&aim(new T.Vector3(-10.8,1,14.02),2.3,.42))return {label:'Журнал жильца',act(){
       say('12 мая. Ася ходила под окнами до рассвета. Ушёл к лодочной. Под балкой навеса есть лаз. Пригнись, иначе застрянешь.')
     }}
     if(forest){
       if(p.y< -2){
         if(tape&&cassette&&aim(cassette.position,2.5,.36))return {label:tape.paused?'Прослушать кассету 17':'Остановить запись',act(){
           if(!tape.paused){tape.pause();return}
           clue?.(4);tape.volume=volume();tape.currentTime=0;void tape.play().catch(()=>{})
           say('Лёха: Я выбрался. Ответь, Никит. Передатчик крутит последнюю минуту, пока не подтвердишь приём.')
         }}
         if(p.z>6&&Math.abs(p.x+6)<1.5&&aim(new T.Vector3(-6,-3.6,8),2.6,.9))return {label:'Подняться по лестнице',act(){move(-6,5.95,0,Math.PI)}}
         if(aim(new T.Vector3(-6,-3.85,1.15),2.5,.9))return {label:'Прочитать журнал',act(){say('17 ноября. Следы идут от костра. Здесь я один. Кто включил передатчик?')}}
       }else{
         if(aim(new T.Vector3(1.7,1,9.5),2.65,.67))return {label:tuning?'Отключить пеленгатор':'Взять пеленгатор',act(){
           tuning=!tuning
           if(tuning){heard=false;staticSound!.volume=volume()*.7;void staticSound?.play().catch(()=>{});say('Иди туда, где сильнее сигнал.')}else stop()
         }}
         if(aim(new T.Vector3(-6,.62,4),3.1,.94))return {label:'Спуститься в бункер',act(){move(-6,6.85,-5,0)}}
       }
     }
     if(ghost&&aim(new T.Vector3(6.8,1.65,9.53),3.4,1))return {label:last.length?'Камера '+(view+1)+' · сменить ракурс':'Проверить архив',act(){
       if(!last.length){say('Архив пуст. Включи соседнюю кассу.');return}
       clue?.(5);view=(view+1)%3;replay=0;say('На записи я опять сбрасываю звонок. Касса повторяет вызов · камера 0'+(view+1))
     }}
   },
   hud(p:T.Vector3){
     if(!tuning||p.y< -2)return ''
     const dx=13-p.x,dz=-9-p.z
     return 'Пеленг '+Math.max(1,Math.round(100-Math.hypot(dx,dz)*2.8))+'% '+['→','↘','↓','↙','←','↖','↑','↗'][(8+Math.round(Math.atan2(dz,dx)*4/Math.PI))%8]+' · '
   },
   update(dt:number,p:T.Vector3,sound:(s:string)=>unknown,say:(s:string)=>void){
     const t=performance.now()/1000
     if(houseLamp)houseLamp.intensity=13*(t%9<.47?.54+.35*Math.sin(32*t):1)
     if(odd.visible&&level===4)odd.children.forEach((item,i)=>{
       const a=t+i*Math.PI*2/7
       if(anomaly===0)item.position.set(i-3,2.2+.65*Math.sin(a),6)
       if(anomaly===1)item.position.set(2*Math.cos(a),1.35+.64*Math.cos(2*a),6+Math.sin(a))
       if(anomaly===2)item.position.set(i-3,3.38-.12*Math.sin(a),6)
       item.rotation.set(anomaly===2?Math.PI:a,.42*i,t*.55)
     })
     weather?.tick(dt,p)
     if(forest){
       if(broken<2&&p.y>=0&&Math.hypot(p.x+(broken?5:2),p.z-(broken?6:7))<1.6){broken++;sound('twig')}
       if(tuning&&staticSound){
         const dist=Math.hypot(p.x-13,p.z+9)
         staticSound.volume=volume()*Math.min(.8,dist/27)*(p.y<0||heard?0:1)
         if(!heard&&dist<5&&p.y>=0){heard=true;stop();sound('keeper141');say('Лесник: настрой вышку на девяносто два. Потом выходи на связь из сторожки.')}
       }
     }
     if(!ghost||!target||!screen)return
     tick-=dt
     if(tick>0)return
     tick=.15
     record.push(p.clone())
     if(record.length>4100)record.shift()
     if(!last.length||Math.hypot(p.x-6.8,p.z-9.5)>6)return
     const spot=last[replay],next=last[(replay+1)%last.length]
     ghost.group.position.copy(spot)
     ghost.group.rotation.y=Math.atan2(next.x-spot.x,next.z-spot.z)
     animateWalk(ghost,Math.min(4,spot.distanceTo(next)*6),replay*.15)
     lens.position.fromArray(cams[view]);lens.lookAt(spot.x,1,spot.z)
     lens.fov=T.MathUtils.clamp(330/lens.position.distanceTo(spot),15,74)
     lens.updateProjectionMatrix()
     const prev=renderer.getRenderTarget()
     ghost.group.visible=true;screen.visible=false
     try{renderer.setRenderTarget(target);renderer.render(scene,lens)}
     finally{renderer.setRenderTarget(prev);ghost.group.visible=false;screen.visible=true}
     replay=(replay+1)%last.length
   }
 }
}
