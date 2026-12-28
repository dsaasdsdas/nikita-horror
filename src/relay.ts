import * as T from 'three'
import {board} from './forest14'

type Aim=(where:T.Vector3,range:number,tolerance:number)=>boolean
type Action={label:string,act:()=>void}
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const matte=(color:number)=>new T.MeshLambertMaterial({color})
const lamp=(color:number)=>new T.MeshBasicMaterial({color})
const stops=[
 [-15,12.25,'Машина у лагеря · открыть багажник'],
 [-15,12.25,'Включить магнитофон в багажнике'],
 [-5,1.3,'Реле · панель справа'],
 [-6.4,.15,'Реле · катушка слева'],
 [13,.9,'Под вышкой · вставить катушку'],
 [13,.9,'Вышка · настроить частоту'],
 [13,-8.4,'Сторожка · передать сигнал'],
 [1.86,-13.6,'Кордон · поднять шлагбаум'],
 [0,-14.9,'Пройти за шлагбаум']
] as const

export function relay(scene:T.Scene,blocks:T.Box3[],seed?:number,ripple?:(time:number)=>void){
 const dark=matte(0x192123),olive=matte(0x58613b),rust=matte(0xaa4926),steel=matte(0x647171)
 const amber=lamp(0xffba57),jade=lamp(0x68ffd1),red=lamp(0xec4737),cream=matte(0xdac395)
 function put(parent:T.Object3D,g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
   const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
 }
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,parent:T.Object3D=scene)=>put(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
 function solid(x:number,z:number,w:number,d:number,h=2.3){
   const b=new T.Box3(v(x-w/2,0,z-d/2),v(x+w/2,h,z+d/2));blocks.push(b);return b
 }
 function pivot(x:number,y:number,z:number){
   const o=new T.Group();scene.add(o);o.position.set(x,y,z);return o
 }
 // Forestry service van, the rear door pivots at the roof.
 const screens=[solid(-15,10.05,2.1,4.35,2.05)]
 box(-15,.65,10,2,.61,4.28,olive)
 box(-15,1.06,8.35,2,.28,1.08,olive)
 box(-15,1.38,9.78,1.88,1,1.86,dark)
 box(-15,1.96,10.48,2.05,.17,3.43,olive)
 box(-15,1.12,12,1.74,.19,.28,dark)
 box(-15,.52,12.22,2.18,.18,.2,steel)
 for(let j=0;j<5;j++)box(-15,.74+j*.057,7.838,1.07,.031,.062,dark)
 for(const s of [-1,1]){
   const x=-15+s*.953
   box(x,1.46,9.42,.067,.048,1.63,steel)
   box(x+s*.092,1.42,8.969,.25,.046,.05,olive)
   box(x+s*.219,1.48,8.949,.092,.19,.18,dark)
   for(let j=0;j<5;j++)box(x+s*.103,1.18,10.884+.119*j,.034,.445,.049,steel)
 }
 for(const z of [8.98,10.32,11.73])box(-15,2.21,z,2.16,.06,.086,steel)
 const lid=pivot(-15,1.9,12.06)
 box(0,-.55,0,1.84,1.1,.11,olive,lid)
 box(0,-.34,.067,1.51,.49,.05,dark,lid)
 box(0,-.79,.084,.44,.12,.08,steel,lid)
 const reels:T.Mesh[]=[]
 for(const s of [-1,1]){
   const x=-15+s*.98
   for(const z of [8.64,11.44]){
     put(scene,new T.CylinderGeometry(.445,.445,.29,12),dark,x,.45,z).rotation.z=Math.PI/2
     put(scene,new T.CylinderGeometry(.219,.219,.31,12),steel,x+s*.02,.45,z).rotation.z=Math.PI/2
   }
   box(x,1.38,11.39,.14,1.03,1.47,olive)
   for(const z of [9,10.07])box(x,1.43,z,.12,1,.1,olive)
   box(x,1.06,12.17,.16,.29,.07,red)
   box(x,2.12,10.45,.07,.21,3.23,steel)
   box(-15+s*.74,.97,7.84,.32,.24,.07,cream)
 }
 box(-15,1.22,11.62,1.22,.54,.51,dark)
 for(const x of [-15.31,-14.69]){
   put(scene,new T.CylinderGeometry(.18,.18,.05,12),steel,x,1.27,11.9).rotation.x=Math.PI/2
   reels.push(box(x,1.27,11.94,.26,.038,.03,amber,newGroup()))
 }
 function newGroup(){return pivot(0,0,0)}
 board(scene,'ЛЕС  •  17',-15,.65,12.225,.94)
 // Exterior service bay, separate from the existing bunker.
 screens.push(solid(-6,-.38,4,3.15,2.9))
 box(-6,1.45,-1.62,4,2.9,.48,steel)
 box(-6,2.84,-.25,4.35,.24,3.16,olive)
 for(const x of [-7.74,-4.73])box(x,1.37,-.14,x< -6?.51:1.55,2.74,2.68,steel)
 box(-6.48,.61,-.37,1.95,1.22,1.67,dark)
 box(-6.5,2.5,1,2.04,.47,.45,steel)
 board(scene,'РЕЛЕ   17',-6.49,2.51,1.26,1.8)
 const door=pivot(-6.48,1.14,1.11)
 box(0,0,0,2.02,2.28,.13,dark,door)
 for(let i=0;i<10;i++)box(0,-1+i*.22,.08,1.98,.175,.1,olive,door)
 for(let i=0;i<5;i++)box(-.8+i*.4,-.78,.15,.15,.29,.02,cream,door).rotation.z=-.42
 const coil=pivot(-6.42,1.53,.1)
 for(let i=0;i<7;i++)put(coil,new T.TorusGeometry(.23,.034,6,16),i%2?rust:amber,0,0,.052*i)
 const buttons:T.Mesh[]=[]
 for(let i=0;i<3;i++){
   const x=-5.26+i*.46
   buttons.push(box(x,1.48,1.27,.39,.45,.12,dark,newGroup()))
   const face=document.createElement('canvas');face.width=face.height=96
   const ctx=face.getContext('2d')!
   ctx.fillStyle='#ffedb9';ctx.font='bold 80px monospace';ctx.textAlign='center'
   ctx.fillText(String(i+1),48,76)
   const ink=new T.CanvasTexture(face);ink.colorSpace=T.SRGBColorSpace
   put(scene,new T.PlaneGeometry(.31,.31),new T.MeshBasicMaterial({map:ink,transparent:true}),x,1.53,1.345)
   box(x,1.37,1.34,.16,.035,.01,amber)
 }
 board(scene,'КОД',-4.8,1.98,1.25,1.37)
 const indicator=box(-4.8,1,1.25,1.34,.08,.04,red,newGroup())
 const dial=pivot(13,1.52,0)
 box(0,0,0,1.88,.75,.9,dark,dial)
 for(let i=0;i<7;i++)box(-.72+i*.24,.06,.465,.06,i%2?.13:.26,.03,i===4?jade:cream,dial)
 const pointer=box(-.72,0,.5,.043,.6,.05,red,dial)
 const rotor=pivot(13,8.95,0)
 box(0,0,0,.1,1.4,.1,steel,rotor)
 for(const s of [-1,1])box(s*.6,.5,0,1.2,.12,.16,amber,rotor)
 const radio=pivot(13,1.16,-9)
 box(0,0,0,1.38,.69,.74,olive,radio)
 box(-.23,.035,.39,.73,.32,.04,dark,radio)
 const meter=box(-.23,.035,.42,.55,.09,.04,red,radio)
 for(let i=0;i<4;i++)box(.25+i*.098,0,.393,.045,.36,.04,steel,radio)
 box(.51,.76,0,.036,.93,.036,steel,radio)
 board(scene,'СВЯЗЬ',13,.58,-8.43,1.21)
 // Fence and limits. Leave the actual exit lane free once the boom lifts.
 for(const side of [-1,1]){
   solid(13*side,-14,22,.25)
   solid(22.5*side,0,.4,33)
   solid(0,15.7*side,46,.4)
 }
 const gate=pivot(-1.95,1,-14)
 const beam=solid(0,-14,3.92,.21,1.22)
 box(1.95,0,0,3.9,.27,.25,rust,gate)
 for(let i=0;i<7;i++)box(.31+i*.55,0,.136,.21,.26,.028,cream,gate).rotation.z=-.4
 put(gate,new T.CylinderGeometry(.225,.225,.314,16),dark,0,0,0).rotation.x=Math.PI/2
 put(gate,new T.CylinderGeometry(.124,.124,.343,8),steel,0,0,0).rotation.x=Math.PI/2
 put(gate,new T.TorusGeometry(.182,.024,6,16),cream,1.95,0,.174)
 box(1.95,0,.176,.28,.052,.03,cream,gate)
 const latch=pivot(1.92,1.21,-13.66)
 box(0,0,0,.57,.72,.26,steel,latch)
 const led=box(0,.15,.15,.38,.12,.06,red,latch)
 box(0,-.12,.19,.32,.1,.16,dark,latch)
 const code=['312','123','231'][seed===undefined?Math.floor(Math.random()*3):seed%3]
 let stage=0,input='',freq=0,raise=0,open=0,trunk=0,time=0,playing=0
 const fx=grove(scene,box,solid)
 const goal=()=>stops[stage]
 function press(i:number,say:(s:string)=>void,sound:(s:string)=>void){
   if(stage!==2||!buttons[i])return
   input+=String(i+1);buttons[i].material=jade
   if(input===code){
     indicator.material=jade;sound('install');stage++;say('Затвор открыт. Возьми катушку слева.')
   }else if(input.length===3){
     input='';buttons.forEach(b=>b.material=dark);say('Код сброшен. Введи '+code+' заново.')
   }
 }
 return {
   screens,
   panel(p:T.Vector3,aim:Aim,say:(s:string)=>void,sound:(s:string)=>void){
     if(stage!==2||p.y<0||p.z<=1.3||!aim(buttons[1].position,2.85,1.08))return
     return {text:code+'  /  '+input.padEnd(3,'·'),enter(i:number){sound('click');press(i,say,sound)}}
   },
   hint(p:T.Vector3){
     if(stage===8&&raise<1)return 'Шлагбаум поднимается…'
     const [x,z,title]=goal()
     const suffix=stage===2?' · '+code+' / '+(input||'—'):stage===5?' · '+(88+freq)+' / 92 МГц':''
     return title+suffix+' · '+Math.ceil(Math.hypot(p.x-x,p.z-z))+' м'
   },
   goal,stage:()=>stage,code:()=>code,
   tick(dt:number,p:T.Vector3,win:()=>void){
     time+=dt;playing-=dt;ripple?.(time)
     if(stage>0)trunk=Math.min(1,trunk+dt*1.6)
     lid.rotation.x=-1.85*T.MathUtils.smoothstep(trunk,0,1)
     if(playing>0)for(const r of reels)r.rotation.z+=dt*6
     if(stage>=3)open=Math.min(1,open+dt*1.2)
     door.position.y=1.14-2.42*T.MathUtils.smoothstep(open,0,1)
     if(stage>=5)rotor.rotation.y+=dt*2
     if(stage>=6)meter.scale.x=.8+.24*Math.cos(time*10)
     if(stage===8){
       raise=Math.min(1,raise+dt*.75);gate.rotation.z=1.5*T.MathUtils.smoothstep(raise,0,1)
       if(raise===1)beam.makeEmpty()
       if(raise===1&&p.z< -14.48&&Math.abs(p.x)<2&&p.y>=0)win()
     }
     fx(time,p)
   },
   action(aim:Aim,p:T.Vector3,say:(s:string)=>void,sound:(s:string)=>void):Action|undefined{
     if(p.y<0)return
     function button(label:string,act:()=>void){return {label,act:()=>{sound('click');act()}}}
     function advance(s:string){stage++;say(s)}
     if(p.z>12&&aim(v(-15,1.2,12.1),2.85,1.12)){
       if(!stage)return button('Открыть багажник',()=>{sound('crate_open');advance('Внутри катушечный магнитофон. Включи запись.')})
       return button('Запись лесника · прослушать',()=>{
         playing=9;sound('code'+code);if(stage===1)stage=2
         say('Код наружной двери: '+code.split('').join(' · ')+'. Забери катушку для вышки. На обороте плёнки шёпот — «В три открывай вторую кассу».')
       })
     }
     for(const [i,key] of buttons.entries())if(stage<=2&&p.z>1.3&&aim(key.position,2.7,.224)){
       return button(stage<2?'Осмотреть замок':'Нажать '+(i+1)+' · '+input,()=>{
         if(stage<2){say('Код остался в машине лесника.');return}
         press(i,say,sound)
       })
     }
     if(stage===3&&p.z>1.3&&open>.8&&aim(v(-6.42,1.53,.35),3.35,.92))return button('Взять катушку',()=>{
       coil.visible=false;advance('Отнеси катушку к приёмнику под вышкой.')
     })
     if(p.z>.6&&aim(v(13,1.21,.68),2.8,1.02)){
       if(stage===4)return button('Установить катушку',()=>{
         sound('install');advance('Настрой 92 МГц. Нажимай действие, пока стрелка не совпадёт с зелёной отметкой.')
       })
       if(stage===5)return button('Повернуть ручку · '+(88+freq)+' МГц',()=>{
         pointer.position.x=-.72+.24*++freq
         if(freq===4){meter.material=jade;sound('install');advance('Сигнал чистый. Передай вызов из сторожки.')}
       })
       return button('Проверить приёмник',()=>say(stage<4?'Нужна катушка из наружного отсека.':'Частота 92 МГц. Связь есть.'))
     }
     if(p.z> -8.65&&aim(v(13,1.17,-8.6),2.8,.78))return button('Вызвать диспетчера',()=>{
       if(stage!==6){say(stage>6?'Разрешение получено.':'Нет сигнала. Нужна настройка вышки.');return}
       led.material=jade;fx.ready();sound('receipt');advance('Кордон отвечает. Нажми кнопку на правой стойке шлагбаума.')
     })
     if(aim(v(1.92,1.2,-13.5),2.6,.69)||aim(v(0,1,-13.85),2.6,.8))return button(stage===8?(raise<1?'Шлагбаум поднимается…':'Путь открыт'):'Поднять шлагбаум',()=>{
       if(stage===7){sound('engine');advance('Дождись подъёма и пройди между столбами.')}
       else say(stage<7?'Сначала получи разрешение по рации.':'Иди за шлагбаум.')
     })
     return fx.action(aim,say,button)
   }
 }
}

type Build=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,parent?:T.Object3D)=>T.Mesh
function grove(scene:T.Scene,box:Build,solid:(x:number,z:number,w:number,d:number,h?:number)=>T.Box3){
 const flames=scene.children.filter(o=>o.name==='ember')
 const amber=lamp(0xffcb70),wood=matte(0x71442b),iron=matte(0x314047),green=lamp(0x75edbf)
 const fire=scene.children.find(o=>o instanceof T.PointLight&&o.position.x===-12) as T.PointLight
 const moon=new T.Mesh(new T.IcosahedronGeometry(1.63,2),new T.MeshBasicMaterial({color:0xffe6bc,fog:false}))
 moon.position.set(-5.3,9,-18);scene.add(moon)
 const stars=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:400},(_,i)=>v(21*Math.sin(i*53),6+13*Math.cos(i*31)**2,21*Math.cos(i*53)))),new T.PointsMaterial({color:0xf9eed0,size:.045,fog:false}))
 scene.add(stars)
 const sparks=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:40},()=>v(0,0,0))),new T.PointsMaterial({color:0xffaa44,size:.062}))
 scene.add(sparks)
 const insects=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:175},(_,i)=>v(19*Math.cos(i*12.23),.3+1.3*Math.sin(i*6.86)**2,13*Math.sin(i*8.13)))),new T.PointsMaterial({color:0xffef9c,size:.052}))
 scene.add(insects)
 const stone=new T.InstancedMesh(new T.DodecahedronGeometry(1),matte(0x46534a),118)
 const bush=new T.InstancedMesh(new T.ConeGeometry(.22,.6,5),matte(0x5e793b),354)
 const dummy=new T.Object3D()
 for(let i=0;i<118;i++){
   const x=(i%2?1:-1)*(1.53+Math.sin(i*3.13)**2*4.8),z=14*Math.cos(i*5.79)
   const size=.07+.17*(i%9)/9
   dummy.position.set(x,0,z);dummy.scale.set(size,.55*size,size*1.35);dummy.rotation.set(.1,i,.1);dummy.updateMatrix()
   stone.setMatrixAt(i,dummy.matrix)
   for(let j=0;j<3;j++){
     dummy.position.set(x*1.45,.12,z+.14*j)
     dummy.scale.set(.39,.39+.3*Math.cos(i)**2,.66);dummy.rotation.set(.3,i,j*.65-.65);dummy.updateMatrix()
     bush.setMatrixAt(i*3+j,dummy.matrix)
   }
 }
 scene.add(stone,bush)
 // Trail lamps, stamped letters and the abandoned camp.
 const bulbs:T.Mesh[]=[]
 for(const z of [-11,-7,-3,1,6,11]){
   const x=z===11?-2.65:1.55
   box(x,.42,z,.14,.84,.14,wood);solid(x,z,.15,.15,1)
   const lantern=box(x,.94,z,.21,.23,.21,amber);lantern.name="trail-lamp";bulbs.push(lantern)
   box(x,1.09,z,.29,.07,.29,iron)
 }
 const logs=new T.InstancedMesh(new T.CylinderGeometry(.19,.2,2.25,8),wood,6)
 for(let i=0;i<6;i++)logs.setMatrixAt(i,new T.Matrix4().makeRotationZ(1.57).setPosition(-18,.2+Math.floor(i/3)*.35,5+i%3*.42))
 scene.add(logs);solid(-18,5.42,2.3,1.32,.81)
 const pot=new T.Mesh(new T.CylinderGeometry(.24,.23,.31,12),iron);pot.position.set(-12,.96,5);scene.add(pot)
 for(const s of [-1,1])box(-12+.61*s,.78,5,.066,1.83,.07,iron).rotation.z=s*.48
 box(-12,1.34,5,.04,.5,.04,iron)
 solid(-12,5,1.45,1.4,1.5)
 const kettle=new T.Group();scene.add(kettle);kettle.position.set(-12,1.13,5)
 box(0,0,0,.49,.045,.49,iron,kettle);box(0,.06,0,.1,.1,.1,wood,kettle)
 box(-12,.78,8,.93,.12,.58,wood)
 const book=box(-12,.86,8,.81,.045,.48,matte(0xf0d4a0),scene)
 book.name='diary'
 box(-12,.89,8,.03,.008,.45,iron)
 for(let i=0;i<4;i++)box(-12.2,.89,7.88+i*.07,.24,.009,.012,iron)
 const mast=new T.Group();mast.position.set(6,0,5.4);scene.add(mast)
 box(0,1.85,0,.1,3.7,.1,iron,mast);solid(6,5.4,.15,.15)
 const sock=new T.Group();sock.position.y=3.55;mast.add(sock)
 for(let i=0;i<6;i++)box(i*.27,.03,0,.277,.48-i*.04,.32-i*.026,i%2?matte(0xe4c992):matte(0xb34724),sock)
 const campLight=new T.Group();scene.add(campLight);campLight.position.set(-10,.65,3.04)
 box(0,0,0,.4,.4,.4,iron,campLight);const glass=box(0,.38,0,.32,.4,.32,amber,campLight)
 box(0,.6,0,.43,.07,.43,iron,campLight)
 solid(-10,3.04,.21,.21,1.3)
 box(-10,.25,3.04,.14,.5,.14,wood)
 for(const x of [-10.65,-9.35])box(x,.59,2.69,.035,1.84,.035,wood).rotation.z=x< -10?-.5:.5
 const birds=new T.Group();scene.add(birds)
 for(let i=0;i<5;i++){
   for(const s of [-1,1])box(i*.6+s*.17,i*.13,i%2,.42,.055,.22,iron,birds)
 }
 let lift=0,flight=0,on=true,last=0
 // Weather gear shares the existing mast and woodpile footprints.
 const enamel=matte(0xae4526), ivory=matte(0xe4cc99)
 const rotor=new T.Group()
 rotor.position.set(0,2.7,.32);mast.add(rotor)
 box(0,2.7,.15,.23,.23,.32,iron,mast)
 for(let i=0;i<4;i++){
   const spoke=new T.Group();rotor.add(spoke);spoke.rotation.z=i*Math.PI/2
   box(0,.29,0,.115,.55,.045,ivory,spoke).rotation.y=.34
   box(0,.56,0,.12,.12,.052,enamel,spoke).rotation.y=.34
 }
 box(0,0,.06,.17,.17,.1,enamel,rotor)
 box(0,1.3,.14,.56,.71,.24,iron,mast)
 const dial=box(0,1.45,.27,.43,.22,.025,amber,mast)
 const needle=box(0,1.44,.29,.02,.17,.02,iron,mast)
 const lever=box(0,1.13,.37,.075,.075,.32,enamel,mast)
 let brake=false,spin=1
 const rack=new T.Group();rack.position.set(-18,0,5.84);scene.add(rack)
 for(const x of [-.94,.94])box(x,1.14,0,.1,2.28,.11,wood,rack)
 box(0,2.21,0,2.22,.13,.16,wood,rack)
 box(0,2.34,0,2.46,.11,.73,iron,rack).rotation.x=.17
 const pipes:T.Group[]=[]
 for(let i=0;i<5;i++){
   const joint=new T.Group();rack.add(joint);pipes.push(joint)
   joint.position.set((i-2)*.31,2.15,0)
   box(0,-.12,0,.018,.24,.018,iron,joint)
   const tube=new T.Mesh(new T.CylinderGeometry(.055,.055,.83-i*.084,8),i%2?ivory:enamel)
   tube.position.y=-.63+i*.042;joint.add(tube)
 }
 let swing=0
 // One instanced draw for leaves drifting across the trail.
 const leaves=new T.InstancedMesh(new T.OctahedronGeometry(1),matte(0xc18039),96)
 const leaf=new T.Object3D()
 leaf.scale.set(.071,.008,.033)
 leaves.boundingSphere=new T.Sphere(v(0,3,0),24)
 scene.add(leaves)
 const vapor=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xe6e1d3,size:.068,transparent:true,opacity:.32,depthWrite:false}))
 const drops=new T.BufferAttribute(new Float32Array(84),3)
 vapor.geometry.setAttribute('position',drops);vapor.position.set(-12,1.12,5);scene.add(vapor)
 vapor.geometry.boundingSphere=new T.Sphere(v(0,.5,0),1.2)
 function tick(time:number,p:T.Vector3){
   const delta=Math.max(0,time-last)
   for(let i=0;i<leaves.count;i++){
     const age=(i*.618+time*(.081+.008*(i%4)))%1
     leaf.position.set(13*Math.sin(i*37)+age*3+Math.sin(time+i),6*(1-age),13*Math.cos(i*13)+.58*Math.sin(time*1.6+i))
     leaf.rotation.set(time*2+i,age*14,i+.7*Math.sin(time*3+i))
     leaf.updateMatrix()
     leaves.setMatrixAt(i,leaf.matrix)
   }
   leaves.instanceMatrix.needsUpdate=true
   spin=T.MathUtils.damp(spin,brake?0:1,3,delta)
   rotor.rotation.z+=spin*delta*(3+.7*Math.sin(time))
   needle.rotation.z=.84-spin*(1.4+.12*Math.sin(time*5))
   lever.rotation.x=brake?.62:-.62
   swing*=Math.exp(-delta*.85)
   pipes.forEach((pipe,i)=>pipe.rotation.z=(.049+swing)*Math.sin(time*(4+i*.35)+i))
   for(let i=0;i<drops.count;i++){
     const u=(time*.72+i*.137)%1
     drops.setXYZ(i,.14*Math.cos(i+u*5)+u*u*.31,u*(.56+.31*lift),.13*Math.sin(i+time))
   }
   drops.needsUpdate=true
   flames.forEach((f,i)=>{f.scale.y=.94+.31*Math.cos(time*7+i);f.rotation.y=time*2+i})
   if(fire)fire.intensity=15+2*Math.cos(time*7)+Math.cos(time*11)
   const a=sparks.geometry.getAttribute('position')
   for(let i=0;i<a.count;i++){
     const u=(time*.52+i*.137)%1
     a.setXYZ(i,-12+Math.sin(i+time)*(.26+u*.36),.29+u*1.86,5+.41*Math.cos(i*11+u))
   }
   a.needsUpdate=true;sparks.frustumCulled=false
   insects.position.set(Math.sin(.42*time),.19*Math.sin(time),.74*Math.cos(time))
   kettle.position.y=1.13+.14*lift;lift=Math.max(0,lift-(time-last)*1.4);last=time
   sock.rotation.y=.6*Math.sin(time*.74)
   sock.children.forEach((s,i)=>s.position.y=.095*Math.sin(time*4-i*.64)-i*.04)
   if(p.z< -3&&p.y>=0&&flight===0)flight=time
   const age=time-flight;birds.visible=flight>0&&age<8
   if(birds.visible){
     birds.position.set(-7+age*1.86,2+age*1.12,-10-age*.58)
     birds.children.forEach((s,i)=>s.rotation.z=(i%2?1:-1)*.52*Math.cos(8*time+(i>>1)))
   }
 }
 tick.action=(aim:Aim,say:(s:string)=>void,button:(label:string,act:()=>void)=>Action)=>{
   if(aim(v(-13.5,1.68,-7.26),2.6,.6))return button('Считать журнал лесопилки',()=>say('Смена 17. Бригаду вывезли. Запись с кодом в багажнике. В бункер за катушкой не спускайся, она в наружном отсеке.'))
   if(aim(v(6,1.3,5.7),2.6,.47))return button(brake?'Отпустить тормоз':'Остановить ветряк',()=>{
     brake=!brake;dial.material=brake?iron:amber;say(brake?'Стрелка упала. В лесу стало тише.':'Ветер снова крутит лопасти.')
   })
   if(aim(v(-18,1.56,5.84),2.8,.89))return button('Коснуться подвесок',()=>{swing=.56;say('На трубках нацарапано «Смена 17».')})
   if(aim(v(-12,1,5),2.75,.48))return button('Приподнять крышку',()=>{lift=2;say('Вода ещё кипит. Куда все ушли?')})
   if(aim(v(-12,.89,8),2.65,.53))return button('Прочитать полевой журнал',()=>say('03:12. Катушку запер в отсеке рядом с люком. Когда свет вдоль тропы станет зелёным, иди к кордону.'))
   if(aim(v(-10,1,3.04),2.65,.38))return button('Фонарь у палатки',()=>{on=!on;glass.material=on?amber:iron;say(on?'Фонарь зажёгся.':'Фонарь погас.')})
   if(aim(v(6,2,5.4),3.7,.69))return button('Проверить ветер',()=>say('Ветер с перевала. На вышке ещё вращается антенна.'))
 }
 tick.ready=()=>bulbs.forEach(b=>b.material=green)
 return tick
}
