import * as T from 'three'
import {farmForecast} from './farm-weather'
import {board} from './forest14'

const names=['Ясно','Туман','Дождь']
const roofs=[
 [],
 [[-4,-6,5,4],[-9,3,3,3],[17,5,4,3],[-17,8,4,3],[4,14,3,2],[13,5,3,2]],
 [[4,13.2,1.9,1.55],[-10,12,3.3,2.8],[-8,5,3,2],[5,-2,3,2],[9,9,3,2]],
 [[13,-9,3.4,2.5],[13,0,2.5,2.5],[-10,1,1.8,1.8],[-15,1,1.8,1.8]]
]
export function outdoors(level:number,scene:T.Scene,low:boolean,weatherSeed?:number){
 let seed=3151
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const farm=level===1?farmForecast(weatherSeed):undefined
 const start=farm?.phase??Math.floor(Math.random()*3)
 scene.name=names[start]
 const sky=scene.fog instanceof T.Fog?scene.fog:null
 const clear=sky?.color.clone()??new T.Color(0x192934)
 const grey=new T.Color(0x47535d)
 const drops=new T.InstancedMesh(new T.PlaneGeometry(.014,.29).rotateZ(-.17),
   new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,color:0xbad7ed}),low?780:1490)
 for(let i=0;i<drops.count;i++){
   let x:number,z:number
   do{x=random()*46-23;z=random()*32-16}while(roofs[level].some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d))
   drops.setMatrixAt(i,new T.Matrix4().makeRotationY(i*2.4).setPosition(x,random()*16-8,z))
 }
 drops.visible=false
 scene.add(drops)
 const wood=new T.MeshLambertMaterial({color:0x735038}),iron=new T.MeshLambertMaterial({color:0x333e40})
 const light=new T.MeshBasicMaterial({color:0xffba57})
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material,parent:T.Object3D=scene)=>{
   const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o)
   return o
 }
 const rotor=new T.Group()
 const forest=level===3
 // Light flurries in fog, with the same exclusion volumes as rain.
 const snow=forest&&!low?new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xe6f4ff,size:.044,depthWrite:false,transparent:true})):undefined
 if(snow){
   const locations=new Float32Array(3*760)
   const m=new T.Matrix4()
   for(let i=0;i<760;i++){
     drops.getMatrixAt(i,m)
     locations.set(m.elements.slice(12,15),3*i)
   }
   snow.geometry.setAttribute('position',new T.BufferAttribute(locations,3))
   snow.visible=false;scene.add(snow)
 }
 let switchOn=true
 const glow=new T.MeshBasicMaterial({color:0xffd184})
 const marker=forest?new T.Vector3(11.02,1.23,2.4):new T.Vector3(-20.55,1.02,1.7)
 const motes=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:62},()=>new T.Vector3((random()-.5)*2.1,random()*2.2,(random()-.5)*2.1))),new T.PointsMaterial({color:0xffb358,size:.032,transparent:true,opacity:.77,depthWrite:false}))
 if(level!==2){
   scene.add(rotor,motes)
   motes.position.copy(marker)
   if(!forest){
   box(marker.x,1.04,marker.z,.22,.38,.22,glow)
   for(const y of [.83,1.25])box(marker.x,y,marker.z,.29,.06,.29,iron)
   for(const s of [-1,1])box(marker.x+s*.118,1.05,marker.z,.024,.4,.26,iron)
   }
   if(forest){
     motes.position.set(11,.46,2.4)
     box(11.02,1.23,2.4,.51,.38,.16,iron)
     box(11.02,1.23,2.49,.39,.2,.04,glow)
     rotor.position.set(13,9.24,0)
     box(13,8.75,0,.1,1.2,.1,iron)
     for(let i=0;i<3;i++){
       const arm=new T.Group();rotor.add(arm);arm.rotation.z=i*Math.PI*2/3
       box(.42,0,0,.87,.045,.045,iron,arm)
       box(.84,0,0,.18,.16,.17,light,arm)
     }
     // The former service line follows the existing timber signposts.
     for(const z of [-10,-4,3,9]){
       box(1.7,2.53,z,.13,2.35,.13,wood)
       box(1.7,3.45,z,.74,.09,.11,wood)
       for(const dx of [-.26,.26])box(1.7+dx,3.56,z,.077,.14,.08,iron)
     }
     for(const [a,b] of [[-10,-4],[-4,3],[3,9]])for(const dx of [-.26,.26]){
       const pts=[]
       for(let i=0;i<=12;i++)pts.push(new T.Vector3(1.7+dx,3.62-.48*Math.sin(i*Math.PI/12),a+(b-a)*i/12))
       scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x101616})))
     }
     for(const x of [-10,-15]){
       for(let i=0;i<8;i++)box(x-1.42+i*.41,.023,2.98,.38,.05,.79,wood)
       for(const side of [-1,1])box(x+.55*side,.61,2.59,.78,1.46,.06,wood).rotation.z=side*.53
     }
     for(const side of [-1,1]){
       for(let k=0;k<6;k++)box(13+side*2.27,1.63+k*.18,-6.98,1.46,.13,.16,wood)
       for(let i=0;i<8;i++)box(13+side*1.94,.39+i*.68,2.12,.15,.12,.17,i%2?light:iron)
     }
     for(let i=0;i<10;i++)box(11.02,.47+i*.57,2.2,1.01,.082,.14,wood)
     box(10.49,3,2.2,.095,6,.12,wood);box(11.55,3,2.2,.095,6,.12,wood)
     board(scene,'17',13,5.25,2.23,1.45)
   }else{
     // Wind pump beyond the western fence.
     rotor.position.set(-24,7,6);rotor.rotation.y=1.22
     for(const s of [-1,1]){
       box(-24,3.5,6+s*.68,.18,7.2,.16,wood).rotation.x=-s*.15
       for(let i=0;i<5;i++)box(-24,i+1,6,.11,.08,2.18-i*.28,wood).rotation.x=s*.47
     }
     for(let i=0;i<12;i++){
       const a=Math.PI*i/6
       const vane=box(1.35*Math.cos(a),1.35*Math.sin(a),0,1.56,.31,.05,i%3?iron:wood,rotor)
       vane.rotation.set(.33,0,a,'ZXY')
     }
     board(scene,'ПРИЁМ МОЛОКА',-20.96,1.79,1.7,1.88,Math.PI/2)
     for(let i=0;i<9;i++){
       box(-22.8,.85,3+i*.47,.11,1.7,.3,wood).rotation.x=.08*Math.sin(i)
       box(-22.65,1.4,3+i*.47,.09,.085,.38,iron)
     }
   }
   const patches=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial(),forest?540:280)
   const obj=new T.Object3D(),color=new T.Color()
   for(let i=0;i<patches.count;i++){
     const x=random()*44-22,z=random()*30-15
     const edge=forest?Math.abs(x)>2.6&&Math.abs(z-4)>1.9&&Math.abs(x-13)>2:Math.abs(z)>13.75||Math.abs(x)>20.55
     const h=edge?.04+random()*.17:.009
     obj.position.set(x,h*.1,z);obj.scale.set(h*2.1+.05,h,h*1.65+.04);obj.rotation.y=random()*6;obj.updateMatrix()
     patches.setMatrixAt(i,obj.matrix);patches.setColorAt(i,color.setHex([0x525844,0x423e32,0x64614d,0x394135][i%4]))
   }
   scene.add(patches)
 }
 const horizon=level===1?new T.Points(new T.BufferGeometry().setFromPoints(
   Array.from({length:14},(_,i)=>new T.Vector3(i*1.03+6,3.8+Math.sin(i*1.33)*.3,-24+Math.cos(i)*2))
 ),new T.PointsMaterial({color:0xffbb60,size:.145,fog:false,transparent:true})):null
 if(horizon){horizon.visible=false;scene.add(horizon)}
 const ship=new T.Group(),net=new T.Group()
 let letter=0
 const mailbox=new T.Vector3(-21.26,1.18,-6.04)
 const shadow=new T.Group()
 const shade=new T.MeshBasicMaterial({color:0x070c0d})
 box(0,.92,0,.39,1.5,.25,shade,shadow)
 box(0,1.79,0,.27,.34,.26,shade,shadow)
 shadow.visible=false;scene.add(shadow)
 let haunt=37+random()*17,expires=0
 const coastName=new T.Group()
 if(level===1){
   box(mailbox.x,.59,mailbox.z,.11,1.17,.12,wood)
   box(mailbox.x,1.18,mailbox.z,.51,.39,.39,iron)
   box(mailbox.x+.262,1.23,mailbox.z,.023,.05,.28,light)
   box(mailbox.x,1.46,mailbox.z+.18,.08,.28,.05,new T.MeshLambertMaterial({color:0x99392a}))
 }
 if(level===2){
   const letters=document.createElement('canvas');letters.width=512;letters.height=128
   const c=letters.getContext('2d')!
   c.fillStyle='#2d231d';c.font='italic 93px serif';c.textAlign='center';c.fillText('СЕМЁН',256,100)
   const name=new T.Mesh(new T.PlaneGeometry(3,.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(letters),transparent:true,opacity:.8,depthWrite:false}))
   name.rotation.x=-Math.PI/2;coastName.add(name);coastName.position.set(-5,.035,-7.2);scene.add(coastName)
 }
 if(level===2){
   const hull=new T.MeshBasicMaterial({color:0x10191f,fog:false})
   const signal=new T.MeshBasicMaterial({color:0xff9951,fog:false})
   box(0,.15,0,9,.78,1.8,hull,ship)
   box(-3,1,0,1.8,1.3,1.36,hull,ship)
   box(-3,2,0,.1,1.4,.1,hull,ship)
   for(const x of [-3.6,-3,-2.4,4])box(x,1,0.93,.19,.12,.08,signal,ship)
   box(-3,2.7,0,.16,.12,.12,signal,ship)
   net.position.set(8.15,2.65,7.44)
   const grid=new T.Mesh(new T.PlaneGeometry(2.6,1.72,12,8),new T.MeshBasicMaterial({color:0x63968a,wireframe:true,transparent:true,opacity:.6}))
   grid.position.y=-.86;net.add(grid)
   ship.position.set(-18,-.18,-24)
   coastName.visible=false
   scene.add(net,ship)
 }
 const prints=new T.InstancedMesh(new T.CircleGeometry(1,7),new T.MeshBasicMaterial({color:0x191510,transparent:true,opacity:.65,depthWrite:false}),32)
 prints.count=0;prints.frustumCulled=false;scene.add(prints)
 let cursor=0,damp=0
 const prev=new T.Vector3(),sole=new T.Object3D()
 function print(i:number,x:number,z:number,angle:number){
   sole.position.set(x,.026,z);sole.rotation.set(-Math.PI/2,0,angle,'YXZ');sole.scale.set(.063,.144,1)
   sole.updateMatrix();prints.setMatrixAt(i,sole.matrix);prints.instanceMatrix.needsUpdate=true
 }
 let trail=false
 let elapsed=0
 function tick(dt:number,p:T.Vector3){
   elapsed+=dt
   if(horizon){
     horizon.visible=p.y>6
     if(horizon.visible)horizon.material.opacity=.72+.27*Math.sin(elapsed*3.1)
   }
   farm?.advance(dt)
   const cycle=farm?.progress()??elapsed/92
   const phase=farm?.phase??(start+Math.floor(cycle))%3,next=farm?.next??(phase+1)%3
   const blend=T.MathUtils.smoothstep(cycle%1,.78,1)
   const mix=(id:number)=>(phase===id?1-blend:0)+(next===id?blend:0)
   const wet=mix(2),fog=mix(1)
   if(shadow.visible&&(elapsed>expires||scene.userData.lookAway||p.y<0))shadow.visible=false
   if(elapsed>=haunt&&p.y===0){
     haunt=elapsed+48+random()*55
     if(!scene.userData.gentle&&Number.isFinite(scene.userData.facing)){
       const a=scene.userData.facing+(random()>.5?1:-1)*.86
       shadow.position.set(p.x-8*Math.sin(a),0,p.z-8*Math.cos(a))
       shadow.rotation.y=a;shadow.visible=true;expires=elapsed+1.35
       scene.userData.hauntAngle=a
     }
   }
   const budget=scene.userData.budget??0
   drops.count=Math.floor(drops.instanceMatrix.count*(1-budget*.19))
   const roof=roofs[level].findIndex(([x,z,w,h])=>Math.abs(p.x-x)<w&&Math.abs(p.z-z)<h)
   scene.userData.roof=roof<0?0:roof%2+1
   scene.userData.wet=p.y>=0?wet:0
   if(wet>.3)damp=32
   else damp-=dt
   if(forest&&!trail&&scene.userData.answered){
     trail=true
     for(let i=0;i<10;i++)print(i,-10-.21*i+(i%2?.1:-.1),3.48+i*.34,-.53)
     prints.count=10;cursor=10
   }
   if(damp>0&&roof<0&&p.y===0&&prev.distanceToSquared(p)>.36){
     const angle=Math.atan2(p.x-prev.x,p.z-prev.z),side=cursor%2?.105:-.105
     print(cursor,p.x+side*Math.cos(angle),p.z-side*Math.sin(angle),angle)
     cursor=cursor===31?(trail?10:0):cursor+1
     prints.count=Math.min(32,prints.count+1);prev.copy(p)
   }
   if(damp<=0){cursor=prints.count=trail?10:0}
   if(level===2){
     coastName.visible=Math.cos(elapsed/15)<-.5
     ship.position.set((elapsed*.91+8)%52-26,-.18+.04*Math.sin(elapsed),-24)
     ship.rotation.z=.018*Math.sin(elapsed*.67)
     scene.userData.ship=Math.abs(ship.position.x)<.7
     net.rotation.x=.14*Math.sin(elapsed*1.6)+.07*Math.sin(elapsed*3.1)
   }
   if(snow){
     snow.visible=scene.userData.pc25&&fog>.01&&p.y>=0
     if(snow.visible){snow.position.set(.35*Math.sin(elapsed*.67),8-(elapsed*1.25)%8,0);snow.material.opacity=fog*.69}
   }
   drops.visible=wet>.01&&p.y>=0
   if(drops.visible){drops.position.y=8-(elapsed*8)%8;drops.material.opacity=wet*.49}
   if(sky&&p.y>=0){sky.near=12-fog*9-wet*5;sky.color.copy(clear).lerp(grey,fog*.64+wet*.26)}
   if(level===2)return
   rotor.rotation[forest?'y':'z']+=dt*(.52+wet*1.45+.2*Math.sin(elapsed*.72))
   motes.visible=budget<3&&p.y>=0&&(forest||switchOn)
   motes.rotation.y=elapsed*.49;motes.position.y=(forest?.58:.38)+Math.sin(elapsed*1.45)*.26

 }
 return {tick,action(aim:(point:T.Vector3,d:number,r:number)=>boolean,say:(s:string)=>void){
   if(level===1&&aim(mailbox,2.32,.42))return {label:'Почтовый ящик · письмо '+(letter%3+1),act(){
     say(['17 ноября. Не открывай калитку, даже если снаружи ты сам.','18 ноября. Калитку открыли в 03:00. На дворе всё ещё семнадцатое.','16 ноября. Никита, письмо из завтрашней ночи уже у тебя в руках.'][letter++%3])
   }}
   if(level===2&&coastName.visible&&aim(coastName.position,3,1))return {label:'Рассмотреть надпись',act(){say('Семён. Так звали лоцмана, пропавшего в ту ночь. Следы уходят в воду.')}}
   if(level===2||!aim(marker,2.25,.31))return
   if(forest)return {label:'Свериться с метеостанцией',act(){
     const phase=(start+Math.floor(elapsed/92))%3
     say('Кордон 17 · '+names[phase]+'. Прогноз: '+names[(phase+1)%3].toLowerCase()+'.')
   }}
   return {label:switchOn?'Погасить фонарь':'Зажечь фонарь',act(){
     switchOn=!switchOn;glow.color.setHex(switchOn?0xffd184:0x30332b)
     say(switchOn?'На стекле проступили слова: «Если прогреваешь трактор, не стой у мотора».':'Фонарь погас.')
   }}
 }}
}
