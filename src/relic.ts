import * as T from 'three'


export function makeChest(scene:T.Scene, blockers:T.Box3[], x:number,z:number,yaw=0){
  const root=new T.Group(), lid=new T.Group(), coin=new T.Group()
  root.position.set(x,0,z);root.rotation.y=yaw
  scene.add(root);root.add(lid,coin)
  lid.position.set(0,.52,-.32)
  const brass=new T.MeshStandardMaterial({color:0xe9aa53,emissive:0x794009})
  const iron=new T.MeshStandardMaterial({color:0x283876})
  const oak=new T.MeshStandardMaterial({color:0xa5521b,emissive:0x210b03})
  function bar(p:T.Object3D,m:T.Material,w:number,h:number,d:number,x:number,y:number,z:number){
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),m)
    o.position.set(x,y,z);p.add(o)
  }
  bar(root,iron,1.08,.1,.66,0,.06,0)
  for(const s of [-1,1]){
    for(let i=0;i<3;i++)bar(root,oak,1.06,.139,.055,0,.165+i*.145,s*.305)
    bar(root,oak,.06,.47,.6,s*.5,.28,0)
    bar(root,iron,.09,.52,.7,s*.37,.26,0)
    bar(lid,brass,.083,.21,.69,s*.37,.09,.32)
    for(const y of [.08,.44])bar(root,brass,.044,.044,.03,s*.37,y,.357)
  }
  bar(lid,oak,1.09,.18,.66,0,.09,.32)
  bar(lid,brass,.16,.24,.048,0,.005,.676)
  bar(lid,iron,.046,.09,.05,0,-.02,.68)
  blockers.push(new T.Box3().setFromObject(root))
  const glow=new T.PointLight(0xffaf3e,0,3)
  root.add(glow);glow.position.y=.79
  coin.visible=false
  decorateCoin(coin,brass)
  for(const s of [-1,1]){
    bar(root,brass,1.14,.056,.055,0,.08,s*.35)
    bar(root,brass,1.14,.056,.055,0,.505,s*.35)
    for(const x of [-.49,.49])bar(root,brass,.075,.48,.06,x,.28,s*.35)
  }
  const shine=new T.MeshBasicMaterial({color:0x78edff})
  bar(lid,shine,.1,.1,.064,0,.012,.694)
  for(let i=0;i<5;i++){
    const angle=(i-2)*.5
    const cap=new T.Mesh(new T.BoxGeometry(1.09,.068,.186),oak)
    cap.position.set(0,.08+.248*Math.cos(angle),.32+.31*Math.sin(angle))
    cap.rotation.x=angle;lid.add(cap)
    for(const x of [-.37,.37])bar(cap as T.Object3D,brass,.09,.096,.194,x,0,0)
  }
  const sparks=Array.from({length:28},(_,i)=>{
    const star=new T.Mesh(new T.OctahedronGeometry(.016+i%3*.006),i%2?shine:brass)
    star.visible=false;root.add(star);return star
  })
  let start:number|undefined,won=false
  return {coin,
    target:new T.Vector3(x,.48,z),
    available:()=>start===undefined,
    open(){
      if(start!==undefined)return
      start=performance.now()
      won=Math.random()<.10
      return won
    },
    update(now:number){
      if(start===undefined)return
      const t=(now-start)/1000
      lid.rotation.x=-1.95*T.MathUtils.smoothstep(t,0,.58)
      const fade=1-T.MathUtils.smoothstep(t,2.9,3.6)
      glow.intensity=(won?6:1)*fade*T.MathUtils.smoothstep(t,0,.45)
      sparks.forEach((star,i)=>{
        const a=i*2.4+t
        star.visible=won&&t>.25&&t<2.4
        star.position.set(Math.sin(a)*.43,.6+((t+i*.18)%1.3),Math.cos(a)*.31)
        star.scale.setScalar(fade*(1+.55*Math.sin(t*9+i)))
      })
      coin.visible=won&&t>.24&&t<3.6
      if(coin.visible){
        coin.position.y=.33+.94*T.MathUtils.smoothstep(t,.24,.95)+.045*Math.sin(t*7)
        coin.rotation.x=-.24;coin.rotation.y=2*Math.PI*T.MathUtils.smoothstep(t,.24,1.28)
        coin.scale.setScalar(fade*1.52)
      }
    },
  }
}

function decorateCoin(coin:T.Group,brass:T.Material){
  const rim=new T.Mesh(new T.TorusGeometry(.18,.028,6,24),brass)
  const core=new T.Mesh(new T.CylinderGeometry(.17,.17,.038,24),new T.MeshBasicMaterial({color:0x235556}))
  core.rotation.x=Math.PI/2;coin.add(rim,core)
  let photo=import.meta.env.BASE_URL+'assets/coin.webp'
  try{const jpg=localStorage.getItem('coin-portrait');if(jpg&&jpg.length<750000&&jpg.startsWith('data:image/jpeg;base64,'))photo=jpg}catch{ /* use bundled portrait */ }
  const map=new T.TextureLoader().load(photo)
  map.colorSpace=T.SRGBColorSpace
  const face=new T.MeshBasicMaterial({map})
  for(const s of [-1,1]){
    const disk=new T.Mesh(new T.CircleGeometry(.17,40),face)
    disk.position.z=.022*s;disk.rotation.y=s<0?Math.PI:0;coin.add(disk)
  }
}

export function inspectCoin(canvas:HTMLCanvasElement){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.01,3)
  camera.position.z=.82
  const coin=new T.Group()
  decorateCoin(coin,new T.MeshStandardMaterial({color:0xf2bc59,metalness:.45,roughness:.34}))
  const light=new T.DirectionalLight(0xffe1ac,3)
  light.position.set(-2,3,2)
  scene.add(coin,light,new T.HemisphereLight(0xffedce,0x985b39,1.8))
  let drag=false
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=true}
  canvas.onlostpointercapture=()=>{drag=false}
  canvas.onpointermove=e=>{
    if(!drag)return
    coin.rotation.y+=e.movementX*.019
    coin.rotation.x=T.MathUtils.clamp(coin.rotation.x+e.movementY*.016,-1.34,1.34)
  }
  renderer.setAnimationLoop(()=>{if(canvas.offsetWidth)renderer.render(scene,camera)})
}
