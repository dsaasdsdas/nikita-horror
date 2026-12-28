import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {createNikita,animateWalk} from './characters'

export function sign(parent:T.Object3D,text:string,x:number,y:number,z:number,width:number,color='#ffdc96'){
  const c=document.createElement('canvas')
  c.width=512;c.height=100
  const p=c.getContext('2d')!
  p.fillStyle='#19282b';p.fillRect(0,0,512,100)
  p.strokeStyle=p.fillStyle=color;p.lineWidth=4;p.strokeRect(6,6,500,88)
  p.font='bold 58px sans-serif';p.textAlign='center';p.fillText(text,256,71,474)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const plate=new T.Mesh(new T.PlaneGeometry(width,width/5),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  parent.add(plate);plate.position.set(x,y,z)
  return plate
}

export function door(frame:T.Group,picket=false){
  const leaf=new T.Group();frame.add(leaf);leaf.position.x=-.74
  const c=document.createElement('canvas');c.width=128;c.height=256
  const p=c.getContext('2d')!
  p.fillStyle='#996039';p.fillRect(0,0,128,256)
  for(let i=0;i<900;i++){
    p.fillStyle=i%2?'#37180944':'#f0bd702e'
    p.fillRect(i*73%128,i*i*7%273,1,6+i%71)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const wood=new T.MeshStandardMaterial({map,emissive:0x241006})
  const metal=new T.MeshStandardMaterial({color:0x516064,metalness:.45,roughness:.48})
  const brass=new T.MeshStandardMaterial({color:0xe7ad53,emissive:0x412603})
  function bar(parent:T.Group,x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material){
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o
  }
  if(picket){
    for(let i=0;i<9;i++){
      const h=1.19+.13*Math.sin(i*Math.PI/8)
      bar(leaf,.082+i*.164,h/2+.065,0,.144,h,.083,wood)
    }
    for(const side of [-1,1]){
      bar(frame,.83*side,.75,0,.18,1.5,.21,wood)
      for(const y of [.29,1.04]){
        bar(leaf,.74,y,.068*side,1.47,.12,.064,wood)
        bar(leaf,.22,y,.114*side,.52,.072,.036,metal)
        bar(frame,-.744,y,side*.11,.068,.21,.075,metal)
        for(const x of [.06,.21,.41,1.4])bar(leaf,x,y,side*.14,.028,.028,.024,brass)
      }
    }
    bar(leaf,.74,.66,-.078,1.44,.095,.045,wood).rotation.z=.46
    bar(leaf,1.39,.86,.084,.19,.24,.069,metal)
    bar(leaf,1.48,.86,.15,.4,.055,.056,brass)
    bar(leaf,1.32,.93,.15,.044,.14,.05,brass)
    bar(frame,.818,.86,.15,.057,.14,.106,metal)
    const light=new T.PointLight(0xffbd77,4,4)
    light.position.set(.66,1.78,.74);frame.add(light)
    return leaf
  }
  for(let i=0;i<8;i++)bar(leaf,.0925+i*.185,.97,0,.181,1.92,.1,wood)
  for(const s of [-1,1]){
    bar(frame,s*.82,1,0,.16,2.1,.22,wood)
    for(const y of [.23,1.68]){
      bar(leaf,.74,y,s*.07,1.47,.14,.05,wood)
      bar(leaf,.29,y,s*.105,.58,.075,.025,metal)
      for(const x of [.09,.27,.5,1.38])bar(leaf,x,y,s*.122,.035,.035,.028,brass)
      bar(frame,-.744,y,s*.1,.068,.25,.075,metal)
    }
    bar(leaf,.74,.96,s*.07,1.72,.108,.04,wood).rotation.z=.82
    bar(leaf,1.31,1,s*.075,.135,.29,.05,metal)
    bar(leaf,1.31,1.06,s*.13,.06,.06,.13,brass)
    bar(leaf,1.23,1.06,s*.195,.22,.043,.05,brass)
  }
  bar(frame,0,2.03,0,1.92,.16,.28,wood)
  const bulb=new T.PointLight(0xffc275,5,4)
  bulb.position.set(0,2.26,frame.rotation.y||frame.position.z<0?1:-1);frame.add(bulb)
  return leaf
}

export function film(ending:boolean,sound:(id:string)=>void,say:(id:number)=>void,outfit=0){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.05,60)
  scene.background=new T.Color(0x101b30);scene.fog=new T.Fog(0x101b30,10,35)
  const hero=createNikita(outfit)
  scene.add(hero.group,new T.HemisphereLight(0xaccaff,0x443647,1.45))
  const cube=(x:number,y:number,z:number,w:number,h:number,d:number,color:number,lit=false)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,emissive:lit?color:0}))
    mesh.position.set(x,y,z);scene.add(mesh);return mesh
  }
  const lamp=new T.PointLight(0xffbb72,24,9);scene.add(lamp)
  cube(0,-.1,0,70,.2,60,0x232836)
  cube(-12,1.8,-2,9,3.6,.15,0x364052)
  cube(-12,.29,0,3.4,.58,1.65,0x56362a);cube(-12,.62,0,3.4,.16,1.6,0xcac1aa)
  cube(-12.86,.75,0,.62,.1,1.1,0xffefd5)
  cube(-14,.48,0,.75,.96,.8,0x593824);cube(-14,1.36,0,.49,.5,.5,0xffae52,true)
  sign(scene,'03 : 00',-13.25,2.1,-1.89,1.65,'#ff815b')
  cube(-14,.98,0,.07,.63,.07,0x211d19)
  cube(-14,1.38,0,.52,.06,.52,0xa4764a)
  cube(-12,.29,.85,3.54,.18,.09,0x9a6544)
  cube(-10.2,2,-1.85,1.72,2,.08,0x224462,true)
  cube(-10.2,2,-1.79,.075,2,.08,0x151f26)
  cube(-10.2,2,-1.79,1.72,.075,.08,0x151f26)
  for(const x of [-11.2,-9.2])cube(x,2,-1.61,.39,2.38,.2,0x572c38)
  for(let i=0;i<5;i++)cube(-11.5+i*.38,.013,1.68,.22,.025,.75,0x814135)
  for(let i=0;i<26;i++)cube(6+i*.08,.01,-1.05+i*.13,.09,.005,.14,0x515e71)
  for(let j=0;j<7;j++){
    cube(14,3.95-j*.49,-1.98,9,.03,.06,0x25343c)
  }
  cube(0,2,-4,11,4,4,0x47535c)
  cube(0,1.39,-1.96,2.62,2.8,.07,0x0d1318)
  for(const side of [-1,1]){
    for(let j=0;j<3;j++){
      const x=side*(1.97+1.37*j)
      cube(x,1.51,-1.89,1.32,2.44,.14,0x193741)
      cube(x,.32,-1.73,1.38,.64,.34,0x422321)
      cube(x+.68*side,1.55,-1.75,.09,2.9,.18,0x13181c)
      for(let i=0;i<2;i++){
        cube(x,.81+i*.75,-1.76,1.31,.07,.19,0x191816)
        for(let k=0;k<5;k++)cube(x-.5+k*.24,1+i*.75,-1.77,.16,.29+.08*(k%2),.12,[0x89523e,0x44503e,0xab844b][(j+k+i)%3])
      }
    }
    cube(side*1.35,1.45,-1.73,.14,2.9,.24,0x191413)
  }
  cube(0,2.9,-1.6,11.1,.19,.85,0x833323)
  cube(0,3.47,-1.93,5.25,1.06,.16,0x201c1a)
  const doors=[-1,1].map(side=>{
    const d=cube(side*.64,1.39,-1.64,1.27,2.78,.13,0x20363d)
    d.add(new T.Mesh(new T.BoxGeometry(1.13,2.53,.145),new T.MeshStandardMaterial({color:0x274448,emissive:0x0c1819})))
    return d
  })
  for(const x of [-6.4,6.4]){
    for(let i=0;i<4;i++)cube(x,1.5,-4-i*2.7,1.9,3+i,2,0x1d2b37)
    cube(x*.81,1.5,-1.49,.18,3,.18,0x89332c)
  }
  sign(scene,'М А Г Н У З',0,3.45,-1.83,5,'#ff7950')
  for(let i=-5;i<=5;i++)cube(i,.012,4,.57,.02,2.6,0xa9a89a)
  for(const x of [-5,5]){
    cube(x,2,2,.09,4,.09,0x161b22);cube(x,4,2,.44,.28,.44,0xffb956,true)
  }
  cube(14,2,-2,10,4,.2,0x41605b)
  for(let i=0;i<4;i++){
    cube(14,.42+i*.82,-1.46,9,.09,.8,0xb7ae91)
    for(let j=0;j<21;j++)cube(10+j*.4,.73+i*.82,-1.4,.28,.53,.38,[0xbd502c,0x94b67e,0xe7bc55,0x446896][(i+j)%4])
  }
  cube(12.21,.49,1.25,3.2,.98,.85,0x34434a)
  cube(12.21,1,1.25,3.28,.08,.92,0xbdb6a2)
  cube(12.85,1.14,1.29,.55,.19,.42,0x242a34)
  cube(12.85,1.36,1.38,.47,.28,.09,0x192125)
  sign(scene,'03 : 00',12.85,1.36,1.43,.44,'#88ffc0')
  const can=new T.Mesh(new T.CylinderGeometry(.098,.098,.312,12),new T.MeshStandardMaterial({color:0xe75d1e}))
  scene.add(can)
  for(const s of [-1,1]){
    const rim=new T.Mesh(new T.CylinderGeometry(.096,.096,.018,12),new T.MeshStandardMaterial({color:0xd9d3be}))
    can.add(rim);rim.position.y=s*.156
  }
  sign(scene,'КАССА   03',14,3.38,-1.83,3)
  const pull=new T.Mesh(new T.TorusGeometry(.025,.007,5,12),new T.MeshStandardMaterial({color:0xccc6a9,metalness:.45}))
  pull.rotation.x=Math.PI/2;pull.position.set(0,.17,.025);can.add(pull)
  const paper=cube(14.41,1.103,.743,.184,.016,.421,0xefe8c9)
  paper.rotation.y=.27
  const label=sign(can,'ГАЗЯВА',0,0,.099,.183,'#fff3ce')
  label.scale.y=1.5
  const torso=hero.head.parent!
  const phone=new T.Mesh(new RoundedBoxGeometry(.172,.31,.033,2,.016),new T.MeshStandardMaterial({color:0x151921,roughness:.3,metalness:.55}))
  const screen=cube(0,0,0,.155,.282,.008,0x7ed2f7,true)
  const blue=new T.PointLight(0x84d8ff,.5,1.2)
  const caller=document.createElement('canvas')
  caller.width=180;caller.height=320
  const g=caller.getContext('2d')!
  const shade=g.createLinearGradient(0,0,0,320)
  shade.addColorStop(0,'#274c59');shade.addColorStop(1,'#101427')
  g.fillStyle=shade;g.fillRect(0,0,180,320)
  g.fillStyle='white';g.textAlign='center';g.font='19px sans-serif';g.fillText('02:57',90,35)
  g.font='bold 34px sans-serif';g.fillText('ЛЁХА',90,103)
  g.font='16px sans-serif';g.fillText('Кордон 17',90,136)
  for(const s of [-1,1]){g.fillStyle=s<0?'#ce3929':'#46bf78';g.beginPath();g.arc(90+s*42,256,26,0,2*Math.PI);g.fill()}
  const face=new T.CanvasTexture(caller);face.colorSpace=T.SRGBColorSpace
  screen.material.map=screen.material.emissiveMap=face
  phone.add(screen,blue)
  screen.position.z=-.019;blue.position.z=-.1
  hero.arms[0].add(phone)
  phone.position.set(.03,-.466,.085)
  phone.rotation.x=1.56
  // The bed sequence uses a separate knee pivot, leaving the walking rig intact.
  const shins=hero.legs.map(leg=>{
    const shin=new T.Group()
    shin.position.y=-.32;leg.add(shin)
    for(const child of leg.children.slice()){
      if(child.position.y<-.32){shin.add(child);child.position.y+=.32}
    }
    const original=leg.geometry
    const short=new T.CylinderGeometry(.1,.105,.36,10).translate(0,-.135,0)
    const trouser=new T.Mesh(new T.CylinderGeometry(.098,.105,.34,10),leg.material)
    trouser.position.y=-.13;leg.add(trouser)
    return {shin,leg,trouser,original,short}
  })
  let farm:T.Scene|undefined
  if(ending)void import('./farm').then(m=>{
    farm=m.createFarm().scene
    const light=new T.PointLight(0xffcd93,5,5)
    light.position.set(-6,2,8.4);farm.add(light)
  })
  let last=-1,spoken=-1
  return (renderer:T.WebGLRenderer,t:number)=>{
    const line=ending&&t>=22.5?7:t>=(ending?11.2:1.55)?5:ending&&t>.94?6:-1
    if(line!==spoken){say(line);spoken=line}
    if(ending&&t>=22.5&&farm){
      if(hero.group.parent!==farm)farm.add(hero.group)
      hero.group.position.set(-7,0,7.2)
      hero.group.rotation.set(0,.39,0)
      torso.rotation.x=torso.rotation.z=0;animateWalk(hero,0,t)
      hero.head.rotation.x=0;hero.head.rotation.y=Math.sin(t*4)*.52
      camera.position.set(-5.85,1.62,9.5-(t-22.5)*.16)
      camera.lookAt(-7,1.24,7.2)
      renderer.render(farm,camera)
      return t>27.95
    }
    if(ending)t=t<2.2?Math.max(0,t-1.05):t<12.5?1.15+(t-2.2)*1.85/10.3:3+(t-12.5)*.9
    const sit=ending?T.MathUtils.smoothstep(t,0,1.08):1
    for(const eye of hero.head.children)if(eye.name==='eye'){
      if(eye.userData.rest===undefined)eye.userData.rest=eye.scale.y
      eye.scale.y=eye.userData.rest*(.07+.93*T.MathUtils.smoothstep(sit,0,.25))
    }
    phone.visible=t<3&&sit>.72
    for(const {shin,leg,trouser,original,short} of shins){
      trouser.visible=t<3
      leg.geometry=t<3?short:original
      shin.rotation.x=t<3?sit*1.52:0
    }
    const shot=t<3?0:t<8?1:2
    can.visible=shot===2
    if(shot>last){sound(['tick','distant_step','click'][shot]);last=shot}
    const h=hero.group
    animateWalk(hero,shot===1?2:0,t)
    hero.arms[0].rotation.y=0;hero.arms[0].rotation.z=0
    h.rotation.set(0,0,0)
    torso.rotation.x=torso.rotation.z=0
    hero.head.rotation.x=0
    if(!shot){
      const a=sit
      h.position.set(-12,.18+.07*(1-a),.18+.45*a)
      h.rotation.y=(1-a)*Math.PI/2
      torso.rotation.x=-(1-a)*1.53
      for(const leg of hero.legs)leg.rotation.x=-1.55
      hero.head.rotation.x=.39*a+.016*(1-a)*Math.sin(performance.now()*.004)
      hero.arms[0].rotation.x=-a*1.72
      hero.arms[0].rotation.z=.22
      hero.arms[0].rotation.y=.29
      lamp.position.set(-13.6,1.9,1)
      camera.position.set(-10.05,1.66+.85*(1-a),3.72-t*.16);camera.lookAt(-12,.94,.46)
    }else if(shot===1){
      doors.forEach((d,i)=>d.position.x=(i?1:-1)*(.64+1.23*T.MathUtils.smoothstep(t,6.6,7.8)))
      h.position.set(0,0,6-(t-3)*1.46);h.rotation.y=Math.PI
      camera.position.set(3.2-(t-3)*.51,2,11-(t-3)*1.35);camera.lookAt(0,1.85,-1)
      lamp.position.set(0,3,1)
    }else{
      const reach=T.MathUtils.smoothstep(t,8,8.85)
      const lift=T.MathUtils.smoothstep(t,8.85,9.87)
      const fall=T.MathUtils.smoothstep(t,10.48,11.76)
      h.position.set(14+.17*fall,.29*fall,.35)
      h.rotation.z=-1.52*fall
      hero.arms[0].rotation.x=-1.72*reach-.48*lift
      hero.arms[0].rotation.z=.22*lift
      hero.head.rotation.x=.24*reach-.32*lift
      can.position.set(13.71+.1*lift+.54*fall,1.209+.205*lift-1.3*fall,.89-.15*lift+.23*fall)
      can.rotation.set(-.37*lift,.37,1.56*fall)
      camera.position.set(15.67+.12*fall,1.68+.46*fall,3.25-(t-8)*.21+fall*.58)
      camera.lookAt(14.03+.86*fall,1.25-fall*.91,.18)
      const close=T.MathUtils.smoothstep(t,8,8.35)*(1-T.MathUtils.smoothstep(t,9.12,9.62))
      camera.position.lerp(can.position.clone().add(new T.Vector3(.175,.05,.46)),close)
      camera.lookAt(new T.Vector3(14.03+.86*fall,1.25-fall*.91,.18).lerp(can.position,close))
      lamp.position.set(14,3,2);lamp.intensity=t>10.1?23-22*T.MathUtils.smoothstep(t,10.15,11.79):23
      if(t>10.6&&last===2){sound('hide');last=3}
    }
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
    lamp.color.setHex(0xffbb72)
    renderer.render(scene,camera)
    return ending?t>=16.8:t>=11.8
  }
}
