import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {patina,tile} from './surfaces'

// Only merge rigid, untextured parts. Keep the original Mesh references for rays.
export function rigid(parent:T.Object3D, moving:T.Mesh[]=[]){
 const pieces:T.BufferGeometry[]=[]
 const sources:T.Mesh[]=[]
 for(const m of parent.children){
  if(!(m instanceof T.Mesh)||m.name==="eye"||moving.includes(m)||m.children.length||!m.visible)continue
  const mat=m.material
  if(!(mat instanceof T.MeshStandardMaterial)||mat.map||mat.transparent||mat.emissive.getHex()!==0||mat.metalness>.1)continue
  m.updateMatrix()
  const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
  geo.applyMatrix4(m.matrix)
  const colors=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)mat.color.toArray(colors,i)
  geo.setAttribute('color',new T.BufferAttribute(colors,3))
  pieces.push(geo);sources.push(m)
 }
 if(pieces.length<2)return
 const geometry=mergeGeometries(pieces)
 if(!geometry)return
 const result=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.89}))
 result.castShadow=result.receiveShadow=true
 sources.forEach(m=>{m.visible=false})
 parent.add(result)
}

// Static GLB primitives share GPU buffers. Do not instance pickups, actors or moving parts.
function propBatches(scene:T.Scene){
 const groups=new Map<T.BufferGeometry,T.Mesh[]>()
 for(const root of scene.children){
  if(!(root instanceof T.Group)||!/^rural:(wooden_barrels|barrel_|wooden_crate|wooden_bucket|namaqualand_boulder|metal_jug|wine_barrel|wooden_table|vintage_oil_lamp|wooden_lantern|can_rusted)/.test(root.name))continue
  root.updateMatrixWorld(true)
  root.traverseVisible(o=>{
   if(!(o instanceof T.Mesh)||o.material.transparent||Array.isArray(o.material))return
   const list=groups.get(o.geometry)??[]
   list.push(o);groups.set(o.geometry,list)
  })
 }
 for(const [geo,list] of groups){
  if(list.length<2||list.some(m=>m.material!==list[0].material))continue
  const mesh=new T.InstancedMesh(geo,list[0].material,list.length)
  mesh.receiveShadow=true
  mesh.userData.fixed=true
  list.forEach((m,i)=>{mesh.setMatrixAt(i,m.matrixWorld);m.visible=false})
  scene.add(mesh)
 }
}

function trimInstances(mesh:T.InstancedMesh){
 const grass=mesh.name==='meadow',leaf=mesh.name.startsWith('rural:')
 const tree=mesh.userData.trees
 const full=mesh.instanceMatrix.array.slice(), colors=mesh.instanceColor?.array.slice()
 const orig=mesh.geometry
 orig.computeBoundingSphere()
 const bounds:T.Sphere[]=[]
 const m=new T.Matrix4()
 const capacity=grass?mesh.userData.fullCount:mesh.instanceMatrix.count
 for(let i=0;i<capacity;i++){
   mesh.getMatrixAt(i,m)
   bounds.push(orig.boundingSphere!.clone().applyMatrix4(m))
 }
 // This function tests individual instances, so a stale batch bound must never discard them.
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.instanceColor?.setUsage(T.DynamicDrawUsage)
 let lastCount=-1
 const prev=new Int32Array(capacity).fill(-1)
 return (view:T.Frustum,cam:T.Camera,range:number,low:boolean)=>{
   let count=0,dirty=false
   const limit=mesh.userData.density??capacity
   const far=grass?(low?11:17):leaf?(low?15:22):range
   for(let i=0;i<limit;i++){
     const sphere=bounds[i],d=sphere.center.distanceToSquared(cam.position)
     if(d>(far+sphere.radius)**2||!view.intersectsSphere(sphere))continue
     if(grass&&d>49&&i%5>1)continue
     if(tree&&!(orig instanceof T.CylinderGeometry)&&d>21*21&&i%3===1)continue
     if(prev[count]!==i){
       dirty=true;prev[count]=i
       const target=mesh.instanceMatrix.array
       for(let j=0;j<16;j++)target[count*16+j]=full[i*16+j]
       if(colors&&mesh.instanceColor)for(let j=0;j<3;j++)mesh.instanceColor.array[count*3+j]=colors[i*3+j]
     }
     count++
   }
   if(dirty||lastCount!==count){
     mesh.instanceMatrix.needsUpdate=true
     if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
     lastCount=count
   }
   mesh.count=count
   mesh.visible=count>0
 }
}

function ambience(scene:T.Scene,farm:boolean){
 const sky=tile('sky')
 // A pre-graded sky needs no ACES or linear conversion on the coast.
 if(!farm)sky.colorSpace=T.NoColorSpace
 const moonDir=new T.Vector3()
 const dome=new T.Mesh(new T.SphereGeometry(1,48,20),farm?new T.MeshBasicMaterial({
   map:sky,side:T.BackSide,depthWrite:false,toneMapped:false,fog:false,color:0xc1dbed
 }):new T.ShaderMaterial({
   uniforms:{stars:{value:sky},moonDir:{value:moonDir}},
   side:T.BackSide,depthWrite:false,
   vertexShader:`
    varying vec2 coord;
    varying float halo;
    uniform vec3 moonDir;
    void main(){
      coord=uv;
      float c=max(dot(position,moonDir),0.);
      halo=pow(c,44.)*.19+pow(c,150.)*.25;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99999;
    }`,
   fragmentShader:`
    varying vec2 coord;
    varying float halo;
    uniform sampler2D stars;
    void main(){
      gl_FragColor=vec4(texture2D(stars,coord).rgb*vec3(.73,.85,1.)+halo*vec3(.95,.78,.62),1.);
    }`
 }))
 dome.renderOrder=900
 dome.frustumCulled=false
 scene.add(dome)
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d')!,glow=g.createRadialGradient(32,32,0,32,32,32)
 glow.addColorStop(0,'#fff');glow.addColorStop(.14,'#ffffff82');glow.addColorStop(.44,'#ffffff32');glow.addColorStop(1,'#ffffff00')
 g.fillStyle=glow;g.fillRect(0,0,64,64)
 const map=new T.CanvasTexture(c)
 function halo(x:number,y:number,z:number,size:number,color:number,opacity:number){
   const sprite=new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
   sprite.position.set(x,y,z);sprite.scale.setScalar(size);scene.add(sprite)
   return sprite
 }

 const lightSources:T.PointLight[]=[]
 scene.traverse(o=>{if(o instanceof T.PointLight)lightSources.push(o)})
 const flares=lightSources.filter(l=>l.parent===scene&&l.intensity>0&&l.position.y>1)
   .map(l=>{
     const {x,y,z}=l.position,pole=x===5.2||x===12.4
     return {l,o:halo(x,y-(pole?.26:.03),z+(pole?.48:.12),1.9,l.color.getHex(),.42)}
   })
 const dust:number[]=[]
 if(farm)for(const {o} of flares)for(let j=0;j<38;j++){
  const t=dust.length*13.85
  dust.push(o.position.x+Math.sin(t)*1.6,o.position.y-1+Math.sin(t*7),o.position.z+Math.cos(t*2.7)*1.32)
 }
 const particles=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dust,3)),
   new T.PointsMaterial({size:.023,color:0xffd587,transparent:true,opacity:.48,depthWrite:false}))
 if(farm)scene.add(particles)

 // Preserve original lights for switches and story events. The shader sees a fixed
 // four-light pool. Unit intensity avoids adding proxy lights to the flicker lottery.
 const pool:T.PointLight[]=[]
 if(farm){
   for(const l of lightSources)l.layers.set(5)
   for(let i=0;i<4;i++){const light=new T.PointLight(0,1,1);scene.add(light);pool.push(light)}
 }
 const ranks=lightSources.map(l=>({l,p:new T.Vector3(),score:0}))
 const aux=new T.Sphere()
 return (cam:T.PerspectiveCamera,view:T.Frustum,low:boolean)=>{
   if(!farm)moonDir.set(6,9,-19).sub(cam.position).normalize()
   dome.position.copy(cam.position);dome.scale.setScalar(cam.far-.4);dome.updateMatrixWorld()
   for(const {o,l} of flares)o.visible=l.visible&&l.intensity>.01&&o.position.distanceToSquared(cam.position)<550
   if(!farm)return
   const t=performance.now()*.00052
   particles.visible=!low
   particles.position.set(.13*Math.sin(t),.19*Math.sin(t*1.7),.12*Math.cos(t))
   particles.updateMatrixWorld()
   for(const r of ranks){
    const l=r.l
    let visible=true
    for(let root:T.Object3D|null=l;root;root=root.parent)if(!root.visible)visible=false
    r.p.setFromMatrixPosition(l.matrixWorld)
    aux.center.copy(r.p);aux.radius=l.distance*.4
    r.score=visible?l.intensity*(view.intersectsSphere(aux)?1:.12)/(1+r.p.distanceToSquared(cam.position)):0
   }
   ranks.sort((a,b)=>b.score-a.score)
   pool.forEach((proxy,i)=>{
     const {l,p,score}=ranks[i]
     proxy.position.copy(p);proxy.updateMatrixWorld()
     proxy.color.copy(l.color).multiplyScalar(score>0?l.intensity:0)
     proxy.distance=l.distance;proxy.decay=l.decay
   })
 }
}

export function forestView(scene:T.Scene){
 const view=new T.Frustum(),vp=new T.Matrix4()
 const batches=scene.children.filter((o):o is T.InstancedMesh=>o instanceof T.InstancedMesh&&
    (o.userData.trees||o.name==='meadow')).map(trimInstances)
 scene.onBeforeRender=(_renderer,_scene,camera)=>{
   view.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   const range=scene.fog instanceof T.Fog?scene.fog.far:38
   for(const run of batches)run(view,camera,range,range<=25||scene.userData.budget>=2)
 }
}

export function prepareView(scene:T.Scene,mainCamera:T.PerspectiveCamera,boxes:T.Box3[],farm:boolean){
 let camera=mainCamera
 patina(scene,boxes,farm)
 dressing(scene,farm)
 propBatches(scene)
 const ridge=scene.getObjectByName("ridge")
 const atmosphere=ambience(scene,farm)
 const batches=scene.children.filter((o):o is T.InstancedMesh=>o instanceof T.InstancedMesh&&
   (o.userData.trees||o.userData.fixed||o.name==='meadow'||o.name.startsWith('rural:'))).map(trimInstances)
 const view=new T.Frustum(),vp=new T.Matrix4()
 const decor=scene.children.filter(o=>o instanceof T.Group&&o.name.startsWith('rural:')).map(o=>{
   const b=new T.Box3().setFromObject(o)
   const sphere=b.getBoundingSphere(new T.Sphere())
   return {o,sphere}
 })
 const walls=scene.children.filter((o):o is T.Mesh=>o instanceof T.Mesh&&o.geometry instanceof T.BoxGeometry&&
   !o.rotation.x&&!o.rotation.z&&!o.rotation.y&&o.geometry.parameters.height>2.25&&
   Math.max(o.geometry.parameters.width,o.geometry.parameters.depth)>2.1).map(o=>new T.Box3().setFromObject(o))
 // Only discard a prop when one opaque wall covers its entire bounding sphere.
 function behindWall(s:T.Sphere){
   const p=camera.position,q=s.center,r=s.radius
   for(const w of walls){
     const a=w.min,b=w.max,k=(b.x-a.x>b.z-a.z)?'z':'x',j=k==='x'?'z':'x'
     const v=q[k]-p[k]
     if(Math.abs(v)<=r)continue
     const f=((a[k]+b[k])*.5-p[k])/v
     if(f<=0||f>=1-r/Math.abs(v))continue
     const pad=f*r/(Math.abs(v)-r)
     const dx=q[j]-p[j],dy=q.y-p.y,px=p[j]+f*dx,py=p.y+f*dy
     const rx=pad*(Math.abs(v)+Math.abs(dx)),ry=pad*(Math.abs(v)+Math.abs(dy))
     if(px-rx>a[j]&&px+rx<b[j]&&py-ry>a.y&&py+ry<b.y)return true
   }
   return false
 }
 scene.onBeforeRender=(_renderer,_scene,active)=>{
   camera=active instanceof T.PerspectiveCamera?active:mainCamera
   vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   view.setFromProjectionMatrix(vp)
   const range=scene.fog instanceof T.Fog?scene.fog.far:38
   const low=range<=25||scene.userData.budget>=2
   if(ridge){ridge.position.set(camera.position.x*.8,-1,camera.position.z+camera.far-2);ridge.updateMatrixWorld()}
   atmosphere(camera,view,low)
   for(const run of batches)run(view,camera,range,low)
   for(const {o,sphere:s} of decor){
     const d2=s.center.distanceToSquared(camera.position)
     o.visible=d2<Math.min(range+s.radius,8+s.radius*32)**2&&view.intersectsSphere(s)&&!behindWall(s)
   }
 }
}

// Cosmetic geometry only, deliberately outside collision and prompt lists.
function dressing(scene:T.Scene,farm:boolean){
 const pebbles=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({flatShading:true}),130)
 const o=new T.Object3D(),color=new T.Color()
 let seed=64
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<130;i++){
   const s=.028+rand()**2*.105
   o.position.set(farm?Math.sin(i*18)*9+2:rand()*46-23,-.011,farm?2+Math.cos(i*13)*2:-8.7+rand()**2*2.7)
   o.scale.set(s,s*.48,s*.78)
   o.rotation.y=rand()*6.28
   o.updateMatrix()
   pebbles.setMatrixAt(i,o.matrix)
   pebbles.setColorAt(i,color.setHSL(.085,.12,.17+rand()*.23))
 }
 pebbles.userData.fixed=true
 scene.add(pebbles)
 if(farm)return
 const coils=new T.InstancedMesh(new T.TorusGeometry(1,.077,5,18),new T.MeshLambertMaterial({color:0xb38a5b}),12)
 for(let i=0;i<12;i++){
   const r=.21+i%6*.041
   o.position.set(i<6?1.02:-1.04,.113,i<6?-10.14:-13.48)
   o.rotation.set(Math.PI/2,0,i)
   o.scale.set(r,r,.31)
   o.updateMatrix()
   coils.setMatrixAt(i,o.matrix)
 }
 scene.add(coils)
 const fittings=new T.Group()
 for(const [x,z] of [[9,9],[5,-2]]){
   for(let j=0;j<4;j++){
     const px=x-2.22+.22*j,drop=.32+.14*(j%3)
     const string=new T.Mesh(new T.CylinderGeometry(.013,.013,drop,4),new T.MeshStandardMaterial({color:0xa27850}))
     string.position.set(px,2.7-drop*.5,z+1.69);fittings.add(string)
     const float=new T.Mesh(new T.OctahedronGeometry(.125),new T.MeshStandardMaterial({color:j%2?0xe16325:0xe6d6ad}))
     float.scale.y=1.56;float.position.set(px,2.66-drop,z+1.69);fittings.add(float)
   }
 }
 rigid(fittings);scene.add(fittings)
}
