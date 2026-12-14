import * as T from 'three'

function paper(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const p=canvas.getContext('2d')!
  const red='#941e1e', ink='#102c34',cream='#ffedbd'
  p.fillStyle=cream;p.fillRect(0,0,512,512)
  for(const inset of [9,22,32]){
    p.strokeStyle=inset===22?red:ink;p.lineWidth=inset===9?10:4
    p.strokeRect(inset,inset,512-2*inset,512-2*inset)
  }
  function text(s:string,y:number,size:number,color:string){
    p.fillStyle=color;p.textAlign='center';p.font='bold '+size+'px Georgia,serif'
    p.fillText(s,256,y,430)
  }
  text('С Е В Е Р Н А Я',86,43,ink)
  p.fillStyle=red;p.beginPath();p.arc(256,186,78,0,Math.PI*2);p.fill()
  p.fillStyle=cream;p.beginPath();p.arc(233,157,48,0,Math.PI*2);p.fill()
  p.fillStyle=red;p.beginPath();p.arc(252,144,45,0,Math.PI*2);p.fill()
  for(let i=0;i<17;i++){
    const x=48+26*i,y=220-(i%4)*19-24*Math.cos(i)
    p.fillStyle=ink;p.beginPath();p.moveTo(x,y);p.lineTo(x-25,257);p.lineTo(x+25,257);p.fill()
  }
  p.fillStyle=red;p.fillRect(36,260,440,121)
  text('ВОДКА',357,106,cream)
  text('40%    •    03:00    •    0,5 л',444,36,ink)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}

export function farmBottle(){
  const bottle=new T.Group()
  bottle.name='Северная 03-00'
  const glass=new T.MeshStandardMaterial({color:0x326c5f,roughness:.21,flatShading:true,metalness:.18})
  const profile=[[0,0],[.056,0],[.067,.006],[.07,.018],[.07,.234],[.069,.245],[.063,.262],[.042,.282],[.03,.295],[.026,.31],[.024,.379],[.029,.382],[.029,.39],[.024,.394],[0,.394]]
  const shell=new T.Mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),16),glass)
  bottle.add(shell)
  function band(y:number,r:number,h:number,color:number,metalness=.1){
    const material=new T.MeshStandardMaterial({color,metalness,roughness:.35,flatShading:true})
    const strip=new T.Mesh(new T.CylinderGeometry(r,r,h,16),material)
    strip.position.y=y;bottle.add(strip)
  }
  band(.018,.0705,.012,0x203e39)
  band(.028,.0705,.004,0x7bb09c)
  band(.311,.027,.009,0xc0a164,.58)
  band(.36,.026,.031,0x96281d)
  band(.376,.027,.006,0xd7b576,.6)
  band(.405,.031,.034,0xb42b22,.35)
  band(.419,.0316,.005,0xe6b870,.55)
  band(.394,.0314,.003,0x5c1915)
  const label=new T.Mesh(new T.CylinderGeometry(.0715,.0715,.149,12,1,true,-1.23,2.46),
    new T.MeshStandardMaterial({map:paper(),roughness:.83}))
  label.position.y=.142;bottle.add(label)
  return bottle
}
