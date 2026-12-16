import * as T from 'three'
import {board} from './forest14'

// Centre lines also define the clearings. The service lane skirts the hatch
// on the north side and the east fork goes around the receiver.
export const routes = [
  [[-18,8],[-20,1],[-20,-6],[-15,-6.5],[-10,-6],[-7,-9],[0,-10]],
  [[0,15],[0,-15]],
  [[0,13],[-5,12],[-10,13.3],[-15,13.3],[-17.8,12],[-18,8]],
  [[-10,13.3],[-9.1,8],[-9,5],[-8,2.25],[-4.5,2.25],[0,4],[13,4],[13,1.6]],
  [[13,3.8],[17,2],[17,-4],[13,-6.2],[13,-8]],
  [[13,-6.2],[8.6,-6.8],[6,-10],[2,-11.8],[0,-13]],
  [[0,9],[5,10],[9,8],[13,4]],
  [[0,-3],[6,-3],[8.6,-6.8]],
  [[-9,6.6],[-14,6.6],[-18,8]]
]
export const lanes=routes.flatMap(line=>line.slice(1).map(([x,z],i)=>{
  const [a,b]=line[i],dx=x-a,dz=z-b
  return {x:(x+a)/2,z:(z+b)/2,length:Math.hypot(dx,dz),angle:Math.atan2(dx,dz)}
}))
export const hides=[
  {x:-12,z:11,label:'Склад у машины'},
  {x:8.2,z:1.55,label:'Склад у мостков'},
  {x:4,z:-7.9,label:'Склад у кордона'}
]
const timber=[[-5.7,9],[6.2,-.25],[9.4,-4.3],[-4.7,-6.1],[18.8,5]]
export function clearing(x:number,z:number){
  return (x< -9.5&&x> -21&&z< -4&&z> -12.3)||lanes.some(l=>{
    const a=x-l.x,b=z-l.z,s=Math.sin(l.angle),c=Math.cos(l.angle)
    return Math.abs(a*c-b*s)<1.9&&Math.abs(a*s+b*c)<l.length*.5+1.4
  })||hides.some(h=>Math.abs(x-h.x)<1.6&&Math.abs(z-h.z)<2.5)
    ||timber.some(([a,b])=>Math.abs(x-a)<2.4&&Math.abs(z-b)<1.6)
    ||(x>2&&x<6&&z> -2&&z<9)
}

export function forestry(scene:T.Scene,blocks:T.Box3[],cover:T.Box3[]){
  const wood=new T.BoxGeometry(), log=new T.CylinderGeometry(1,1,1,9)
  const rock=new T.DodecahedronGeometry(1),leaf=new T.ConeGeometry(1,1,6)
  const matte=new T.MeshLambertMaterial(), enamel=new T.MeshBasicMaterial()
  const dummy=new T.Object3D()
  type Stamp={matrix:T.Matrix4,color:T.Color}
  const batches=new Map<T.BufferGeometry,Stamp[]>()
  function place(g:T.BufferGeometry,x:number,y:number,z:number,w:number,h:number,d:number,color:number,rz=0,ry=0){
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,ry,rz)
    dummy.updateMatrix()
    if(!batches.has(g))batches.set(g,[])
    batches.get(g)!.push({matrix:dummy.matrix.clone(),color:new T.Color(color)})
  }
  function shield(x:number,z:number,w:number,d:number,h:number){
    const bounds=new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,h,z+d/2))
    blocks.push(bounds);cover.push(bounds)
  }
  // Firewood with light end grain, growth rings and two retaining stakes per side.
  for(const [x,z] of timber){
    shield(x,z,3.18,1.24,1.84)
    for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){
      const y=.2+i*.365,b=z+j*.38,len=3+.13*Math.cos(i*13+j)
      place(log,x,y,b,.199,len,.199,(i+j)%2?0x543726:0x735039,Math.PI/2)
      for(const side of [-1,1]){
        const end=x+side*len*.5
        place(log,end,y,b,.164,.019,.164,0xc9945a,Math.PI/2)
        place(log,end+side*.012,y,b,.074,.013,.074,0x956039,Math.PI/2)
      }
    }
    for(const s of [-1,1])for(const t of [-1,1])place(wood,x+s*1.1,1,z+t*.6,.1,2,.1,0x322c27)
  }
  // Slatted timber blinds. The viewing slit is at eye height.
  const stripe=new T.BoxGeometry()
  for(const {x,z} of hides){
    shield(x,z,1.42,1.36,2.2)
    for(let i=0;i<10;i++){
      const y=.113+i*.214,c=i%2?0x554838:0x665339
      place(wood,x,y,z-.66,1.38,.207,.09,c)
      if(i!==7)place(wood,x,y,z+.66,1.38,.207,.09,c)
      for(const s of [-1,1])place(wood,x+s*.68,y,z,.09,.207,1.3,c)
    }
    place(wood,x,2.19,z,1.77,.14,1.72,0x293f3c)
    for(const s of [-1,1]){
      place(wood,x+s*.59,1.06,z+.727,.12,2.12,.08,0x332c23)
      place(stripe,x+s*.59,1.8,z+.78,.12,.17,.03,0xd3c58b)
    }
    board(scene,'УКРЫТИЕ',x,1.12,z+.73,1.02)
  }
  // Shallow bog. Flush planks keep both paths walkable.
  const pool=new T.CylinderGeometry(1,1,1,12)
  for(let i=0;i<13;i++){
    const z=.42+i*.56,x=3.88+.34*Math.sin(i*.65)
    place(pool,x,.005+i*.0004,z,1.14,.005,1.05,0x26474b)
    for(const s of [-1,1]){
      if(Math.abs(z-4)<1.37)continue
      const a=x+s*1.04
      place(rock,a,.045,z,.3,.16,.34,i%2?0x495242:0x39463d)
      for(let j=0;j<4;j++){
        const h=.41+.28*Math.sin(i+j)**2
        place(wood,a+j*.065,.5*h,z-.2,.034,h,.035,0x838348,.17*j-.26)
        place(log,a+j*.065-Math.sin(.17*j-.26)*h,h,z-.2,.034,.15,.034,0x8b562b,.17*j-.26)
      }
    }
  }
  for(let i=0;i<17;i++)place(wood,1.92+i*.25,.021,4,.232,.021,2.44+.1*Math.sin(i),i%3?0x906843:0x725336,0,.013*Math.sin(i))
  for(const z of [2.78,5.22])for(const x of [2,3.25,4.5,5.75]){
    place(log,x,.17,z,.078,.34,.078,0x513922)
    place(stripe,x,.31,z,.155,.05,.155,0xd7b879)
  }
  // Ferns around the sides of B-17. Preserve the landing and the service lane.
  for(const [x,z] of [[-7.3,4],[-7.22,4.84],[-6.93,5.19],[-5.01,5.13],[-4.71,4.48],[-4.62,3.8]]){
    for(let i=0;i<9;i++){
      const a=i*2.4,h=.48+.45*Math.sin(i*7+x)**2
      place(leaf,x+.22*Math.cos(a),.37*h,z-.22*Math.sin(a),.21,h,.14,i%2?0x4b6536:0x314d32,-.32-.43*(i%3),a)
    }
  }
  // West spur. Salvaged mill, open all the way through on both sides.
  const beams=0x59402c, tin=0x39474a
  for(const x of [-18.8,-15,-11.2])for(const z of [-10.65,-5.35]){
    place(wood,x,2,z,.24,4,.24,beams)
    shield(x,z,.24,.24,4)
    place(stripe,x,1.42,z,.249,.14,.249,0xc58237)
    place(wood,x+(x===-11.2?-.52:.52),3.49,z,.14,1.45,.14,beams,x===-11.2?-.78:.78)
  }
  for(const z of [-10.65,-5.35])place(wood,-15,3.98,z,8.48,.26,.24,beams)
  for(const s of [-1,1])for(let i=0;i<16;i++){
    place(wood,-15+s*2.15,4.59,-11.15+i*.42,4.56,.11,.41,i%3?tin:0x624536,-s*.245)
  }
  place(wood,-15,5.17,-8,.31,.16,6.99,tin)
  board(scene,'ЛЕСОПИЛКА  17',-15,4,-5.14,3.34)
  for(let i=0;i<11;i++)place(wood,-18.54+i*.33,1.5,-10.65,.31,3,.12,i%2?beams:0x6a4830)
  shield(-16.9,-10.65,3.62,.12,3)
  for(const x of [-16.7,-13.3])for(const z of [-8.39,-7.61])place(wood,x,.43,z,.15,.86,.15,tin)
  place(wood,-15,.9,-8,4.64,.18,1.08,tin)
  for(let i=0;i<12;i++)place(log,-17+i*.36,1.06,-8,.079,.99,.079,0x909075,Math.PI/2,Math.PI/2)
  place(log,-15.5,1.44,-8,.32,3.2,.32,beams,Math.PI/2)
  shield(-15,-8,4.64,1.08,1.72)
  for(const z of [-8.52,-7.48])place(wood,-13.5,1.59,z,.19,1.4,.15,0x994421)
  place(wood,-13.5,2.25,-8,.42,.19,1.27,0x994421)
  place(wood,-13.5,1.67,-7.36,.51,.6,.16,tin)
  place(stripe,-13.5,1.68,-7.26,.24,.18,.04,0xff9634)
  const beacon=new T.Mesh(new T.BoxGeometry(.4,.21,.4),new T.MeshBasicMaterial({color:0xffb156}))
  beacon.position.set(-15,3.57,-5.34);scene.add(beacon)
  for(let i=0;i<55;i++){
    const a=i*2.4,x=-19+1.6*Math.cos(a),z=-3+1.24*Math.sin(i*12.7),h=.09+.11*Math.cos(i)**2
    place(log,x,h/2,z,.027,h,.027,0xe9c89b)
    place(leaf,x,h,z,.089,.092,.089,i%2?0xa94420:0x99512c)
  }
  // Broken ridgeline outside the playable boundary.
  for(let i=0;i<74;i++){
    const a=i*2.4,r=26+4*Math.sin(i*17)**2
    place(rock,r*Math.cos(a),-.4,r*.8*Math.sin(a),3,2+5*Math.sin(i*11)**2,3.4,0x29393a,.21,a)
  }
  for(const [g,items] of batches){
    const mesh=new T.InstancedMesh(g,g===stripe?enamel:matte,items.length)
    items.forEach((v,i)=>{mesh.setMatrixAt(i,v.matrix);mesh.setColorAt(i,v.color)})
    scene.add(mesh)
  }
  // Moonlight ripples, kept together for one draw call.
  const shine=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0x789794}),24)
  for(let i=0;i<24;i++)shine.setMatrixAt(i,new T.Matrix4().makeScale(.08+.27*Math.sin(i)**2,.002,.023).setPosition(3.95+.64*Math.cos(i*8),.014,(i<12?.23:5.52)+i%12*.17))
  scene.add(shine)
  return (time:number)=>{beacon.visible=Math.sin(time*3.2)>-.74;shine.position.x=.105*Math.sin(time*1.7);shine.position.z=.044*Math.cos(time)}
}
