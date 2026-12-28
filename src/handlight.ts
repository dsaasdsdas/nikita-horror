import * as T from 'three'
import {rigid} from './render-budget'

export function fieldLight(camera:T.PerspectiveCamera){
 const rig=new T.Group(),hand=new T.Group(),barrel=new T.Group()
 camera.add(rig);rig.add(hand);hand.add(barrel)
 rig.visible=false
 const skin=0xe0a47c,blue=0x323340,rubber=0x24252a,steel=0x8c8d89
 function piece(parent:T.Group,geometry:T.BufferGeometry,color:number,x:number,y:number,z:number){
  const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.72}))
  parent.add(m);m.position.set(x,y,z);return m
 }
 const cylinder=(r:number,s:number,h:number,n=12)=>new T.CylinderGeometry(r,s,h,n).rotateX(-Math.PI/2)
 const arm=piece(rig,cylinder(.057,.088,.36),blue,-.045,-.092,.148)
 arm.rotation.set(-.54,-.24,0)
 piece(rig,cylinder(.061,.066,.044),0x1e1e28,-.015,-.029,.049).rotation.copy(arm.rotation)
 piece(hand,new T.SphereGeometry(.06,10,7),skin,0,-.013,0).scale.set(.8,.86,1.08)
 const fingers=new T.Group();hand.add(fingers)
 for(let i=0;i<4;i++){
   const finger=piece(fingers,new T.CapsuleGeometry(.012,.036,3,7),skin,.03,-.013,.028-i*.023)
   finger.rotation.z=-.42
   piece(fingers,new T.CapsuleGeometry(.011,.013,2,7),0xeeb38d,.029,.012,.028-i*.023).rotation.z=.87
 }
 piece(hand,new T.CapsuleGeometry(.016,.052,3,7),0xedb48e,-.025,.016,-.016).rotation.x=-1.05
 barrel.position.set(0,.026,-.036)
 piece(barrel,cylinder(.033,.033,.212),rubber,0,0,.01)
 piece(barrel,cylinder(.054,.034,.064),0x484742,0,0,-.114)
 for(const z of [.099,.082,.07,-.07,-.082,-.132,-.152]){
   const r=z<-.1?.056:.035
   piece(barrel,cylinder(r,r,.009,16),z===.099||z===-.152?steel:0x15191b,0,0,z)
 }
 piece(barrel,cylinder(.031,.035,.01),0x373c40,0,0,.119)
 piece(barrel,new T.SphereGeometry(.012,8,6),0xbc5729,0,.033,-.047)
 rigid(barrel);rigid(fingers);rigid(hand)
 const light=new T.SpotLight(0xffe6bc,0,16,.446,.72,1.62)
 light.position.set(-.095,-.08,-.57)
 light.target.position.set(.03,-.1,-7)
 light.shadow.mapSize.setScalar(1024)
 light.shadow.camera.near=.1;light.shadow.bias=-.0003;light.shadow.normalBias=.018
 light.shadow.focus=1
 light.visible=false
 camera.add(light,light.target)
 let enabled=false,reach=-1e4,door=false,last=0,stagger=0,panic=0,turn=0
 return {
  light,
  toggle(){enabled=!enabled;return enabled},
  touch(label:string){reach=performance.now();door=/двер|откры|поднять|отодвин|завести/i.test(label)},
  hide(){light.visible=false;light.intensity=0;rig.visible=false},
  update(now:number,speed:number,run:boolean,third:boolean,hidden:boolean,hurt:boolean,chase:boolean,back:boolean,gentle:boolean){
   const t=now*.001,dt=Math.min(.09,t-last);last=t
   const grab=Math.sin(Math.PI*T.MathUtils.clamp((now-reach)/(door?620:420),0,1))
   turn=T.MathUtils.damp(turn,+back,14,dt)
   panic=T.MathUtils.damp(panic,+chase,4,dt)
   stagger=T.MathUtils.damp(stagger,+hurt,9,dt)
   const strength=gentle?.32:1
   const sway=strength*(.008*Math.min(speed,4)*Math.sin(t*(run?12:8))+.003*panic*Math.sin(t*46))
   hand.position.z=-.15*grab
   hand.rotation.set(grab*(door?.03:-.47),-.11,-grab*(door?.8:.21))
   barrel.visible=enabled
   rig.visible=!hidden&&!third&&(enabled||grab>.001||stagger>.05||run)
   rig.position.set(-.188+.094*grab+sway*.5,-.184+.044*grab+sway*.54-.054*turn-.038*stagger-(enabled?0:.052),-.37+.03*stagger)
   rig.rotation.set(.05+sway*2-.45*turn-.32*stagger,.06-.16*grab,sway*2+.29*stagger)
   light.visible=enabled&&!hidden;light.intensity=light.visible?22:0
   light.target.position.y=-.1+sway*2.7-.58*stagger
   return light.intensity>0
  }
 }
}
