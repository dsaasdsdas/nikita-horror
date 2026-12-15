import * as T from 'three'
export function flight(scene:T.Scene){
 const flock=new T.Group(),pig=new T.Group()
 scene.add(flock,pig)
 const showPig=Math.random()<.2
 // Keep sky actors off the ground until their first world transforms are ready.
 flock.visible=pig.visible=false
 pig.name='sky-pig'
 const wings:T.Mesh[]=[]
 const bodyGeo=new T.IcosahedronGeometry(1,1),wingMat=new T.MeshLambertMaterial({color:0x15141a,flatShading:true})
 function oval(p:T.Group,c:number,x:number,y:number,z:number,a:number,b:number,d:number){
  const o=new T.Mesh(bodyGeo,c===0x15141a?wingMat:new T.MeshLambertMaterial({color:c,flatShading:true}))
  o.position.set(x,y,z);o.scale.set(a,b,d);p.add(o);return o
 }
 const birds=new T.InstancedMesh(bodyGeo,wingMat,24)
 flock.add(birds)
 const pieces:T.Mesh[]=[]
 for(let i=0;i<8;i++){
  const g=new T.Group();flock.add(g);g.position.set(-i*.97,Math.sin(i)*.42,Math.sin(i*3)*3)
  oval(g,0x15141a,0,0,0,.24,.1,.11)
  for(const s of [-1,1])wings.push(oval(g,0x15141a,0,0,s*.27,.15,.035,.38))
  for(const o of g.children)if(o instanceof T.Mesh){o.visible=false;pieces.push(o)}
  g.updateMatrix()
 }
 birds.boundingSphere=new T.Sphere(new T.Vector3(-3.4,0,0),6)
 const pose=new T.Matrix4()
 oval(pig,0x9d4227,0,0,0,1.52,.23,.49)
 oval(pig,0xd99054,-.22,.04,0,.46,.08,2)
 oval(pig,0xe68c85,0,.58,0,.67,.44,.4)
 oval(pig,0xfab199,.52,.76,0,.36,.33,.32)
 oval(pig,0x9c514f,.84,.71,0,.14,.12,.17)
 for(const s of [-1,1]){
  oval(pig,0x171317,.67,.83,.26*s,.047,.05,.045)
  oval(pig,0xdc796d,.41,1.05,.17*s,.13,.2,.08)
  for(const x of [-.35,.35])oval(pig,0xce7e72,x,.32,.32*s,.1,.23,.095)
 }
 return (t:number,p:T.Vector3)=>{
  flock.position.set(p.x+(t*3%38)-15,8.5,p.z-10+Math.sin(.19*t)*4)
  wings.forEach((o,j)=>{o.rotation.x=Math.sin(t*7+(j>>1))*(j%2?1:-1)*.81;o.position.y=.23*Math.sin(t*7+(j>>1))})
  pieces.forEach((o,i)=>{
    o.updateMatrix()
    birds.setMatrixAt(i,pose.multiplyMatrices(o.parent!.matrix,o.matrix))
  })
  birds.instanceMatrix.needsUpdate=true
  flock.visible=true
  pig.visible=showPig
  pig.position.set(p.x+t*4%90-40,11+Math.sin(t),p.z-9)
 }
}

// A single diffuse flash uses the existing moon. Delay the sound in game time.
export function storm(moon:T.DirectionalLight,seed:number,thunder:(sheltered:boolean)=>void){
 const base=moon.intensity
 let clock=0,wetTime=0,flash=-Infinity,echo=Infinity
 let wait=9+seed%12
 const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 return (dt:number,wet:number,sheltered:boolean,gentle:boolean,underground:boolean)=>{
  clock+=dt
  if(wet>.68&&!underground)wetTime+=dt
  else wetTime=0
  if(wetTime>=wait){
   wetTime=0
   wait=31+next()*29
   flash=gentle||sheltered?-Infinity:clock
   echo=clock+1.1+next()*1.8
  }
  if(gentle||sheltered||underground)flash=-Infinity
  const age=clock-flash
  moon.intensity=base+(age<.8?2.6*T.MathUtils.smoothstep(age,0,.1)*Math.exp(-5*Math.max(0,age-.1)):0)
  if(clock>=echo){
   echo=Infinity
   if(!underground)thunder(sheltered)
  }
 }
}
