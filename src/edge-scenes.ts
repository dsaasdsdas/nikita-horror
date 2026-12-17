import * as T from 'three'

// Batch coloured pieces in local coordinates so the whole object can sway.
function pieces(parent:T.Object3D){
  const parts:{matrix:T.Matrix4,color:T.Color}[]=[]
  const piece=new T.Object3D()
  function add(x:number,y:number,z:number,w:number,h:number,d:number,tint:number,roll=0,yaw=0){
    piece.position.set(x,y,z);piece.rotation.set(0,yaw,roll);piece.scale.set(w,h,d)
    piece.updateMatrix()
    parts.push({matrix:piece.matrix.clone(),color:new T.Color(tint)})
  }
  function finish(){
    if(!parts.length)return
    const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length)
    parts.forEach(({matrix,color},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
    parent.add(mesh)
  }
  return {add,finish}
}

export function maize(scene:T.Scene,blocks:T.Box3[]){
  const rows:T.Group[]=[]
  const open=(x:number,z:number)=>!blocks.some(b=>b.max.y>.24&&b.min.y<1.6&&x>b.min.x-.22&&x<b.max.x+.22&&z>b.min.z-.22&&z<b.max.z+.22)
  for(let band=0;band<3;band++){
    const row=new T.Group()
    rows.push(row);scene.add(row)
    const {add,finish}=pieces(row)
    for(let i=band;i<18;i+=3)for(let j=0;j<10;j++){
      const n=i*31+j*19,x=10.6+i*.59+.08*Math.sin(n),z=9.57+j*.58+.12*Math.cos(n)
      if(Math.abs(x-17.5)<.97||Math.abs(z-12)<.69||Math.hypot(x-13.6,z-13.9)<1.02||!open(x,z))continue
      const h=1.48+.38*Math.sin(n*.4)
      add(x,h*.5,z,.042,h,.042,0x737340)
      add(x,h+.05,z,.056,.21,.057,0xc3a262,.08)
      for(let k=0;k<5;k++){
        const a=n+k*2.39,y=h*(.22+k*.14),l=.24-k*.014,c=k%2?0x576534:0x75803b
        add(x+l*.6*Math.cos(a),y,z-l*.6*Math.sin(a),l*1.52,.038,.11,c,.6,a)
        add(x+l*1.72*Math.cos(a),y+.034,z-l*1.72*Math.sin(a),l,.025,.073,c,-.49,a)
      }
      if(n%3)add(x+.06,h*.65,z,.076,.24,.093,0xd39839,-.29)
    }
    finish()
  }
  const stand=new T.Group()
  stand.position.set(13.6,0,13.9);scene.add(stand)
  const {add,finish}=pieces(stand)
  add(0,1,0,.105,2,.1,0x775031)
  add(0,1.51,0,2.1,.09,.08,0x654425,.05)
  add(0,1.26,0,.53,.74,.34,0x873828)
  for(let i=-2;i<=2;i++)add(i*.095,.85,0,.083,.15+.12*Math.cos(i*4),.28,0x623029)
  for(const s of [-1,1]){
    add(s*.56,1.51+s*.02,0,.64,.26,.23,0x813a2a,s*-.07)
    for(let i=0;i<5;i++)add(s*.93,1.39+i*.046,0,.26,.021,.036,0xe0b05a,i*.08)
    add(s*.12,1.28,.179,.033,.6,.015,0x462d22)
  }
  finish()
  const head=new T.Group()
  head.position.y=1.92;stand.add(head)
  const face=pieces(head)
  face.add(0,0,0,.41,.47,.39,0xb99864)
  for(const s of [-1,1])face.add(s*.082,.033,.203,.065,.09,.026,0x171610,s*.24)
  for(let i=-3;i<=3;i++)face.add(i*.04,-.11+.005*i*i,.204,.023,.052,.017,0x372119,.34)
  face.add(0,.22,0,.74,.052,.69,0x4b372a,-.06)
  face.add(0,.32,0,.46,.2,.44,0x382a22)
  face.finish()
  stand.rotation.y=-1.9
  let watched=false,next=0
  const forward=new T.Vector3(),towards=new T.Vector3()
  return (time:number,camera:T.Camera)=>{
    for(let i=0;i<3;i++)rows[i].rotation.z=.055*Math.sin(time*1.83+i*.55)+.021*Math.sin(time*3.1)
    camera.getWorldDirection(forward)
    towards.copy(head.position).add(stand.position).sub(camera.position)
    const near=towards.lengthSq()<225
    const dot=towards.normalize().dot(forward)
    if(near&&dot>.85)watched=true
    if(watched&&dot<-.12&&time>next){
      head.rotation.y=Math.atan2(-towards.x,-towards.z)-stand.rotation.y
      watched=false;next=time+10
    }
  }
}

export function harbour(scene:T.Scene){
  const iron=0x483e38,rust=0xa3502c
  const crane=new T.Group()
  scene.add(crane);crane.position.set(19,0,-12.8)
  const {add,finish}=pieces(crane)
  add(0,.01,0,4,.65,4,0x44484a)
  for(const s of [-1,1]){
    add(s*1.95,.28,0,.14,.15,4,0x8e7044)
    for(const z of [-1.6,1.6])add(s*1.72,.51,z,.18,.57,.18,iron)
  }
  for(const x of [-1,1])for(const z of [-1,1]){
    add(x,2.1,z,.23,5,.25,rust)
    add(x,2.2,0,.085,4.7,.1,iron,x*.42,Math.PI/2)
  }
  add(0,4.6,0,3.2,.36,3.2,iron)
  add(0,5.55,0,2.1,1.72,2,rust)
  add(0,5.83,1.01,1.76,.72,.05,0x25383d)
  add(-1.06,5.83,0,.04,.72,1.77,0x25383d)
  add(0,6.52,0,2.47,.16,2.45,iron)
  for(const s of [-1,1]){
    add(-3.68,7.36,s*.43,.14,9.3,.14,rust,1.14)
    for(let i=0;i<9;i++)add(-i*.86,5.69+i*.398,0,.09,.11,.91,iron)
  }
  add(-7.89,6.8,0,.046,4.96,.046,iron)
  add(-7.89,4.25,0,.4,.42,.3,rust)
  add(-7.89,3.94,0,.12,.32,.1,iron)
  add(-8.04,3.8,0,.37,.11,.1,iron)
  finish()
  const buoys=[-1,1].map(s=>{
    const buoy=new T.Group();scene.add(buoy);buoy.position.set(s*5,0,-19)
    const b=pieces(buoy)
    b.add(0,0,0,.84,.39,.84,iron)
    b.add(0,.48,0,.42,.71,.42,s>0?0x156958:0xad3925)
    b.add(0,.54,0,.44,.17,.44,0xdec8a1)
    b.add(0,1,0,.085,.58,.085,iron)
    b.finish()
    const light=new T.Mesh(new T.BoxGeometry(.21,.24,.21),new T.MeshBasicMaterial({color:s>0?0x6fffba:0xff5634}))
    buoy.add(light);light.position.y=1.32
    return {buoy,light}
  })
  const foam=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xb6d0cc,transparent:true,opacity:.58,depthWrite:false}),124)
  for(let i=0;i<124;i++){
    const x=(i%2?1:-1)*(2.2+i*.166)
    foam.setMatrixAt(i,new T.Matrix4().makeScale(.21+.39*Math.sin(i)**2,.022,.063+.11*Math.cos(i)**2).setPosition(x,-.184,-9.6+.32*Math.sin(i*31)))
  }
  scene.add(foam)
  return (t:number)=>{
    buoys.forEach(({buoy,light},i)=>{
      buoy.position.y=-.26+.11*Math.sin(t*1.45+i)
      buoy.rotation.z=.12*Math.sin(t*1.8+i)
      light.visible=(t+i*1.2)%2.4<.85
    })
    foam.position.z=.42*Math.sin(t*1.48)
    foam.material.opacity=.35+.26*Math.cos(t*1.48)
  }
}
