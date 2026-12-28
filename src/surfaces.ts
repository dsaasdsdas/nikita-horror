import * as T from 'three'

const tiles = new Map<string,T.Texture>()
const pending:Promise<void>[]=[]
export function tile(name:string, x=1, y=x) {
 const key=name+'@'+x+'x'+y
 let map=tiles.get(key)
 if(map)return map
 let done!:()=>void
 pending.push(new Promise<void>(resolve=>{done=resolve}))
 map=new T.TextureLoader().load(import.meta.env.BASE_URL+'assets/surfaces/'+name+'.webp',done,undefined,done)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(x,y)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=['wood','dirt','steel'].includes(name)?2:1
 tiles.set(key,map)
 return map
}
export const tilesReady=()=>Promise.all(pending)

export function marine(color:number) {
 const sand=color===0x887055,wood=color===0x694330
 const brass=color===0xe49e39
 const map=sand?tile('sand',15,8.33):wood?tile('wood'):tile('coat')
 const tint=sand?0xffffff:wood?0xffefe0:new T.Color(color).multiplyScalar(2.25)
 return new T.MeshStandardMaterial({map,color:tint,roughness:brass?.4:wood||sand?.94:.66,
    metalness:brass?.52:wood||sand?0:.14})
}

// A single, non-repeating contact + wear atlas shared over the outdoor floor.
// Its UVs remain independent of the tiled albedo. No decal geometry or depth fighting.
export function patina(scene:T.Scene,boxes:T.Box3[],farm:boolean){
 const floor=scene.children.find(o=>o.userData.terrain) as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
 if(!floor)return
 const c=document.createElement('canvas')
 c.width=1024;c.height=768
 const g=c.getContext('2d')!
 g.fillStyle='#eee';g.fillRect(0,0,c.width,c.height)
 g.setTransform(16,0,0,16,512,384)
 let seed=762
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function spot(x:number,z:number,w:number,h:number,alpha:number){
   g.save();g.translate(x,z);g.scale(w,h)
   const ink=g.createRadialGradient(0,0,.1,0,0,1)
   ink.addColorStop(0,'rgba(9,8,7,'+alpha+')');ink.addColorStop(1,'#11100f00')
   g.fillStyle=ink;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let i=0;i<580;i++)spot(random()*50-25,random()*32-16,.45+random()*3,.25+random()*1.7,.06+random()*.21)
 for(const box of boxes){
   const {min:a,max:b}=box
   if(a.y>.45||b.y<0||b.z-a.z>6&&b.x-a.x>6)continue
   const x=(a.x+b.x)/2,z=(a.z+b.z)/2,w=(b.x-a.x)/2,h=(b.z-a.z)/2
   spot(x,z,.58+w*1.35,.58+h*1.35,.8)
 }
 if(farm){
   spot(7,2.5,2.05,3.55,.98)
   for(const side of [-1,1]) for(let j=0;j<57;j++){
     g.save()
     const z=j*.175+1
     g.translate(7+side*.96+.14*(z-2.5)-.022*(z-2.5)**2,z)
     g.rotate(-.16+.044*(z-2.5))
     g.fillStyle='rgba(15,9,4,'+(.35*random()+.21)*(1-j/60)+')'
     for(const a of [-1,1]){g.rotate(a*.55);g.fillRect(a*.085-.1,-.04,.2,.08);g.rotate(-a*.55)}
     g.restore()
   }
 }else{
   for(let j=0;j<124;j++)spot(j*.45-27,-9+random()*.5,1.4,.85+random(),.39)
   for(const [x,z] of [[-8,5],[9,9],[5,-2]])spot(x,z,4.7,3.1,.69)
 }
 for(let i=0;i<38;i++){
    const x=(farm?-5:0)+Math.sin(i*.17)*.52+(i%2?.13:-.13),z=(farm? -2:-8)+i*.41
    g.fillStyle='rgba(25,20,16,'+(.18+random()*.35)+')'
    g.fillRect(x,z,.13,.18);g.fillRect(x,z+.24,.13,.08)
 }
 const shade=new T.CanvasTexture(c)
 shade.repeat.set((farm?180:54)/64,(farm?180:30)/48)
 shade.offset.set(.5-.5*shade.repeat.x,.5-.5*shade.repeat.y-(farm?0:6/48))
 if(!farm){
   // Static beach lighting and contact shade in one RGB light map.
   // Preserve the dynamic point lights for nearby fixtures and characters.
   g.globalCompositeOperation='multiply'
   g.fillStyle='#74879c'
   g.fillRect(-32,-24,64,48)
   g.globalCompositeOperation='screen'
   for(const [x,z,r] of [[-11,-3.2,5],[13,-4.5,4],[-6.3,4.15,3],[7.3,8.15,3],[6.7,-2.85,3]]){
     const glow=g.createRadialGradient(x,z,0,x,z,r)
     glow.addColorStop(0,'#ffb84cde');glow.addColorStop(.4,'#ff8b334d');glow.addColorStop(1,'#ff772200')
     g.fillStyle=glow;g.fillRect(x-r,z-r,r*2,r*2)
   }
   const beach=floor as T.Mesh
   beach.material=new T.MeshBasicMaterial({map:floor.material.map,lightMap:shade,lightMapIntensity:3.85})
   return
 }
 floor.material.aoMap=shade
 floor.material.needsUpdate=true
}

// Store surfaces have fixed fluorescent fixtures. Bake broad pools, shelf contacts
// and tile seams once. Dynamic lights still illuminate the shelves and actors.
export function shopFinish(ceiling:boolean) {
 const c=document.createElement('canvas')
 const w=c.width=ceiling?512:1024,h=c.height=ceiling?384:768
 const g=c.getContext('2d')!
 g.setTransform(w/33,0,0,(ceiling?-1:1)*h/27,w*.5,h*.5)
 let seed=105
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 g.fillStyle=ceiling?'#14181d':'#3e3b36';g.fillRect(-17,-14,34,28)
 for(let i=-16;i<=16;i++)for(let j=-13;j<=13;j++){
  g.fillStyle=rnd()>.48?'#12131518':'#bcc1ae0d'
  g.fillRect(i,j,1,1)
  g.strokeStyle='#060b0e60';g.lineWidth=.024;g.strokeRect(i,j,1,1)
 }
 for(let j=0;j<17500;j++){
   g.fillStyle=j%2?'#0206092a':'#d0c4bd18'
   g.fillRect(rnd()*33-16.5,rnd()*27-13.5,.04+rnd()*.086,.038)
 }
 function pool(x:number,z:number,rx:number,rz:number,tint:string){
   g.save();g.translate(x,z);g.scale(rx,rz)
   const light=g.createRadialGradient(0,0,0,0,0,1)
   light.addColorStop(0,tint);light.addColorStop(1,tint.slice(0,7)+'00')
   g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(const x of [-9,-3,3,9]){
   for(let j=-9;j<=9;j+=2)pool(x,j,ceiling?1.27:3.88,2.65,ceiling?'#caf2e24d':'#97bdac24')
   if(!ceiling)for(const z of [-4,3])pool(x,z,2.22,3.8,'#020a0bfa')
 }
 pool(-9,-8,4,5,'#aa271c94');pool(10,9,5,4,'#ff934472');pool(0,-10,3.8,4,'#4de7bc89')
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map,toneMapped:false})
}

// One small atlas, with gutters. The four texture transforms share a GPU texture.
export function cartonLabels(){
 const c=document.createElement('canvas');c.width=512;c.height=128
 const g=c.getContext('2d')!
 const inks=['#755139','#772924','#786b4a','#274c4d']
 const titles=['МУКА','ТОМАТ','САХАР','СОЛЬ']
 const atlas=new T.CanvasTexture(c)
 atlas.colorSpace=T.SRGBColorSpace
 return titles.map((title,i)=>{
   g.save();g.translate(128*i,0)
   g.fillStyle=inks[i];g.fillRect(0,0,128,128)
   g.fillStyle='#efe2b897'
   for(const y of [16,97])g.fillRect(5,y,118,5)
   g.font='bold 21px sans-serif';g.textAlign='center'
   g.fillText(title,64,62)
   g.fillRect(40,70,48,1);g.fillRect(47,76,34,2)
   for(let j=0;j<12;j++)g.fillRect(87+j*2,106,1,7)
   const d=g.createLinearGradient(0,0,0,128)
   d.addColorStop(0,'#000000ad');d.addColorStop(.38,'#0e11143d');d.addColorStop(.92,'#00000075');d.addColorStop(1,'#000000d6')
   g.fillStyle=d;g.fillRect(0,0,128,128)
   g.restore()
   const map=atlas.clone()
   map.repeat.set(118/512,118/128);map.offset.set((128*i+5)/512,5/128)
   return new T.MeshBasicMaterial({map,toneMapped:false})
 })
}

// Generate a seamless micro-normal and packed occlusion, roughness, metalness
// detail once per surface. Preserve the authored colour, UV scale and baked AO.
export function surfaceRelief(scene:T.Scene,maxAnisotropy:number){
 const packed=new Map<string,[T.Texture,T.Texture]>()
 function derive(image:HTMLImageElement,key:string):[T.Texture,T.Texture]{
  const c=document.createElement('canvas'),n=c.width=c.height=512
  const g=c.getContext('2d')!
  g.drawImage(image,0,0,n,n)
  const pixels=g.getImageData(0,0,n,n).data
  const height=new Float32Array(n*n)
  const normal=new Uint8Array(n*n*4),orm=new Uint8Array(normal.length)
  for(let i=0;i<height.length;i++)height[i]=(pixels[4*i]+2*pixels[4*i+1]+pixels[4*i+2])/1020
  for(let i=0;i<height.length;i++){
    const x=i%n,y=Math.floor(i/n),j=i*4
    const a=height[y*n+(x+n-1)%n],b=height[y*n+(x+1)%n]
    const u=height[((y+n-1)%n)*n+x],d=height[((y+1)%n)*n+x]
    const nx=(a-b)*2.5,ny=(d-u)*2.5,k=127/Math.hypot(nx,ny,1)
    normal[j]=128+nx*k;normal[j+1]=128+ny*k;normal[j+2]=128+k
    const pits=T.MathUtils.clamp((a+b+u+d)*.25-height[i],-.2,.2)
    orm[j]=255-Math.max(0,pits*335)
    orm[j+1]=Math.min(255,244-height[i]*(key==='steel'?90:33)+pits*70)
    orm[j+2]=Math.min(255,242-pits*60)
    orm[j+3]=normal[j+3]=255
  }
  function texture(bytes:Uint8Array){
    const t=new T.DataTexture(bytes,n,n)
    t.flipY=true;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
    t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true
    return t
  }
  return [texture(normal),texture(orm)]
 }
 const changes:((enabled:boolean)=>void)[]=[]
 const materials=new Set<T.MeshStandardMaterial>()
 scene.traverse(o=>{if(o instanceof T.Mesh&&o.geometry.attributes.uv&&o.material instanceof T.MeshStandardMaterial)materials.add(o.material)})
 for(const m of materials){
   const map=m.map,img=map?.image
   if(!map||!(img instanceof HTMLImageElement)||!img.naturalWidth)continue
   const name=img.src.match(/surfaces\/(wood|coat|dirt|steel|sand)\.webp/)?.[1]
   if(!name)continue
   if(!packed.has(name))packed.set(name,derive(img,name))
   const [normal,orm]=packed.get(name)!.map(base=>{
     const t=base.clone();t.repeat.copy(map.repeat);t.offset.copy(map.offset);t.needsUpdate=true;return t
   })
   map.anisotropy=Math.min(maxAnisotropy,8);map.needsUpdate=true
   const original={normalMap:m.normalMap,roughnessMap:m.roughnessMap,metalnessMap:m.metalnessMap,aoMap:m.aoMap}
   if(!m.normalMap){m.normalMap=normal;m.normalScale.setScalar(name==='steel'?.48:.76)}
   m.roughnessMap??=orm
   if(m.metalness>0)m.metalnessMap??=orm
   m.aoMap??=orm
   m.needsUpdate=true
   const detail={normalMap:m.normalMap,roughnessMap:m.roughnessMap,metalnessMap:m.metalnessMap,aoMap:m.aoMap}
   changes.push(enabled=>{Object.assign(m,enabled?detail:original);m.needsUpdate=true})
 }
 let active=true
 return (enabled:boolean)=>{
   if(enabled===active)return
   active=enabled
   for(const set of changes)set(enabled)
 }
}
