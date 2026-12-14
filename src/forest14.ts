import * as T from 'three'

// Painted timber and enamel plates. Each face has its own orientation.
export function board(scene:T.Scene,text:string,x:number,y:number,z:number,width:number,rotation=0){
 const c=document.createElement('canvas');c.width=640;c.height=144
 const g=c.getContext('2d')!,exit=text==='ВЫХОД',wood=y>0
 g.fillStyle=exit?'#08684f':wood?'#673923':'#343e38';g.fillRect(0,0,640,144)
 for(let i=0;i<330;i++){
   g.fillStyle=i%2?'#e1ac6f20':'#130c092e'
   g.fillRect(i*673%640,i*83%144,wood?12+i%120:2+i%8,i%3+1)
 }
 g.fillStyle=exit?'#f0fff2':'#ffe6b4'
 g.font='900 82px sans-serif';g.textAlign='center';g.textBaseline='middle'
 g.fillText(exit?'↑  ВЫХОД':text,320,77,535)
 for(const a of [23,617])for(const b of [22,122]){
  g.fillStyle='#241c17';g.beginPath();g.arc(a,b,8,0,7);g.fill()
  g.fillStyle='#ad9d7c';g.fillRect(a-5,b-5,10,7)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const panel=new T.Mesh(new T.BoxGeometry(width,width*.225,.055),new T.MeshLambertMaterial({color:wood?0x573b29:0x263336}))
 panel.position.set(x,y,z);panel.rotation.y=rotation
 const face=new T.Mesh(new T.PlaneGeometry(width,width*.225),new T.MeshBasicMaterial({map}))
 face.position.z=.029;panel.add(face);scene.add(panel)
}
export function archiveProps(scene:T.Scene){
 const metal=new T.MeshLambertMaterial({color:0x35433b}),glass=new T.MeshPhongMaterial({color:0x223845,shininess:65})
 const brass=new T.MeshLambertMaterial({color:0xb39c67})
 const box=(w:number,h:number,d:number)=>new T.BoxGeometry(w,h,d)
 function add(parent:T.Object3D,g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
  const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o
 }
 for(const s of [-1,1]){
  const mask=new T.Group();scene.add(mask);mask.position.set(-8.66,-3.81,3+s*.51);mask.rotation.y=Math.PI/2
  const rubber=new T.MeshLambertMaterial({color:s<0?0xbdb9a2:0x595c53})
  const shell=add(mask,new T.SphereGeometry(.24,12,10),rubber,0,.285,0)
  shell.scale.set(.85,1.19,.86)
  for(const k of [-1,1]){
    const lens=new T.Group();mask.add(lens);lens.position.set(.103*k,.336,.171);lens.rotation.y=k*.38
    add(lens,new T.TorusGeometry(.079,.014,5,14),brass,0,0,0)
    add(lens,new T.CircleGeometry(.076,14),glass,0,0,.006)
    add(lens,box(.04,.009,.006),rubber,-.019,.034,.01).rotation.z=.5
    if(s>0)add(mask,new T.TorusGeometry(.053,.011,4,10),metal,k*.186,.27,0).rotation.y=Math.PI/2
  }
  add(mask,new T.CylinderGeometry(.072,.081,.11,10),metal,0,.155,.191).rotation.x=.9
  add(mask,new T.CylinderGeometry(.108,.105,.15,12),metal,0,.077,.251)
  if(s>0)add(mask,new T.CylinderGeometry(.062,.063,.045,12),brass,0,.201,.233).rotation.x=Math.PI/2
  board(scene,s<0?'ГП-5':'ГП-5М',-8.2,-3.88,3+s*.51,.58,Math.PI/2)
  for(const z of [1.32,4.68])add(scene,box(.08,1.9,.08),metal,-9+s*.61,-4.05,z)
 }
 for(let i=0;i<5;i++){
  const z=1.96+i*.45
  add(scene,box(.65,.32,.4),metal,-8.92,-4.58,z)
  add(scene,box(.68,.05,.43),brass,-8.92,-4.42,z)
  add(scene,box(.05,.12,.08),brass,-8.58,-4.5,z)
 }
 for(let i=0;i<6;i++)add(scene,box(.39,.36,.078),i%2?rust():metal,-8.8,-3.01,2+i*.094).rotation.x=-.07
 function rust(){return new T.MeshLambertMaterial({color:0x955738})}
 const tape=new T.Group();scene.add(tape);tape.position.set(-5.12,-4,.99)
 add(tape,box(.44,.27,.078),metal,0,0,0)
 add(tape,box(.4,.16,.01),brass,0,.026,.043)
 for(const x of [-.11,.11])add(tape,new T.TorusGeometry(.042,.015,5,12),glass,x,.02,.055)
 return tape
}
