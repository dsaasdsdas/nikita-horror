import {rigid} from './render-budget'
import {makePair} from './pair'
import * as T from 'three'

export type CharacterRig = {
  group: T.Group
  head: T.Group
  arms: [T.Mesh, T.Mesh]
  legs: [T.Mesh, T.Mesh]
  height: number
}

function part(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, x: number, y: number, z: number) {
  const object = new T.Mesh(geometry, material)
  object.position.set(x, y, z)
  object.castShadow = true
  parent.add(object)
  return object
}

const surface = (color: number, roughness = .8) => new T.MeshStandardMaterial({ color, roughness })

export function createNikita(outfit=0) {
  const group = new T.Group()
  const skin=surface(0xe4ac87), shade=surface(0xb8755b), hair=surface(0xb48548)
  const jacket=surface(0x56565d), seam=surface(0x373740), lining=surface(0xf1e8cf)
  if(outfit)jacket.color.setHex([0,0x0878d4,0x2dabc6,0x555563,0x151d31,0x962538,0xb7dadf,0x36554a][outfit])
  const pants=surface(0x191922), shoe=surface(0x10111a), red=surface(0x902d32)
  const summer=outfit===4||outfit===5
  if(summer){
    pants.color.setHex(outfit===4?0xd4dedb:0x202639)
    shoe.color.setHex(0x152338)
    red.color.setHex(0xf6f2dd)
    seam.color.setHex(outfit===4?0x344055:0xf9cf71)
  }
  function oval(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const o=part(parent,new T.SphereGeometry(1,12,8),m,x,y,z)
    o.scale.set(w,h,d)
    return o
  }
  function strip(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    return part(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
  }
  const torso=new T.Group(),head=new T.Group()
  group.add(torso);torso.position.y=.73
  torso.add(head);head.position.y=.65
  oval(torso,pants,0,-.045,0,.225,.134,.163)
  oval(torso,jacket,0,.19,0,.266,.364,.194)
  if(summer){
    const crest=surface(outfit===4?0xa82d3b:0x1b2b47)
    strip(torso,lining,0,.194,.197,.126,.112,.014)
    for(let i=-1;i<=1;i++)strip(torso,crest,.037*i,.18,.208,.023,.074,.011)
    strip(torso,shoe,0,.232,.208,.12,.028,.012)
    for(let i=-1;i<=1;i++)strip(torso,lining,.034*i,.233,.216,.011,.011,.008)
    for(const side of [-1,1]){
      strip(torso,lining,.076*side,.311,.183,.134,.012,.014).rotation.z=side*.16
      strip(torso,seam,.116*side,.021,.156,.095,.019,.017)
    }
  }else if(outfit<2){
  for(let j=0;j<5;j++){
    const r=[.241,.262,.268,.261,.247][j]
    oval(torso,jacket,0,-.044+j*.117,.006,r,.129,r*.77)
  }
  oval(torso,red,0,.454,-.084,.275,.14,.181)
  oval(torso,lining,0,.471,-.082,.259,.123,.19)
  }else{
    for(const side of [-1,1])strip(torso,jacket,.078*side,.447,.142,.118,.123,.04).rotation.z=side*.57
    strip(torso,seam,.117,.301,.175,.057,.024,.021)
  }
  part(torso,new T.CylinderGeometry(.085,.096,.18,10),skin,0,.475,0)
  if(outfit<2){
  strip(torso,seam,0,.088,.212,.019,.426,.018)
  strip(torso,lining,0,.37,.203,.145,.184,.026).rotation.x=-.26
  strip(torso,seam,0,.36,.235,.012,.166,.012)
  for(const side of [-1,1])strip(torso,lining,side*.039,.385,.24,.009,.124,.012).rotation.z=side*.09
  strip(torso,lining,0,.28,.244,.017,.041,.013)
  }
  for(const s of [-1,1]){
    if(outfit<2){
    oval(torso,lining,s*.126,.42,.122,.056,.182,.075).rotation.z=-s*.58
    oval(torso,jacket,s*.178,.393,.113,.063,.17,.078).rotation.z=-s*.47
    strip(torso,seam,s*.16,.075,.17,.022,.15,.025).rotation.z=-s*.53
    }
    oval(head,skin,s*.153,-.016,0,.033,.049,.03)
  }
  oval(head,skin,0,.014,0,.163,.185,.151)
  oval(head,skin,0,-.06,.023,.146,.119,.135)
  oval(head,skin,0,-.045,.154,.021,.022,.015)
  oval(head,shade,0,-.098,.153,.042,.006,.005)
  for(const s of [-1,1]){
    oval(head,lining,s*.061,-.012,.144,.031,.011,.008).name='eye'
    oval(head,seam,s*.057,-.012,.151,.013,.014,.006).name='eye'
    oval(head,lining,s*.054,-.008,.157,.003,.003,.002).name='eye'
    oval(head,surface(0x735138),s*.062,.023,.143,.044,.009,.006).rotation.z=-s*.1
  }
  oval(head,hair,0,.097,-.022,.187,.144,.174)
  const locks=[hair,surface(0xc19555),surface(0xc8a060),surface(0xa97e46)]
  // Overlapping tapered strands swept across the forehead.
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20
    const front=Math.max(0,Math.cos(a))
    const y=.019+.052*front+.013*Math.sin(5*a)-.02*Math.sin(a)*front
    const shape=new T.CatmullRomCurve3([
      new T.Vector3(-.043,.222,-.035),
      new T.Vector3(.137*Math.sin(a)-.024,.173,.125*Math.cos(a)-.01),
      new T.Vector3(.177*Math.sin(a),y+.031,.167*Math.cos(a)),
      new T.Vector3(.18*Math.sin(a)+.008,y-.041,.163*Math.cos(a))
    ])
    const strand=new T.TubeGeometry(shape,7,.022,5,false)
    const points=strand.attributes.position
    for(let row=0;row<=7;row++){
      const centre=shape.getPointAt(row/7)
      for(let j=0;j<6;j++){
        const idx=row*6+j
        const v=new T.Vector3().fromBufferAttribute(points,idx).sub(centre).multiplyScalar(row===7?.06:row===6?.82:1).add(centre)
        points.setXYZ(idx,v.x,v.y,v.z)
      }
    }
    strand.computeVertexNormals()
    part(head,strand,locks[(i*7)%4],0,0,0)
  }
  function limb(side:number,arm:boolean){
    const p=arm?torso:group
    const base=part(p,new T.CylinderGeometry(arm?.069:.082,arm?.09:.096,arm?.43:.586,10),arm?(outfit>=2?skin:jacket):summer?skin:pants,side*(arm?.276:.11),arm?.391:.648,0)
    base.geometry.translate(0,arm?-.18:-.265,0)
    if(arm){
      for(let j=0;j<(outfit>=2?2:5);j++)oval(base,jacket,side*.018,-j*.086,0,.092-j*.004,.099,.106-j*.004)
      oval(base,seam,side*.016,outfit>=2?-.15:-.391,0,.073,.049,.081)
      oval(base,skin,side*.016,-.456,.01,.055,.083,.061)
      for(let j=0;j<4;j++)oval(base,skin,side*.018,-.507+.004*j,-.021+j*.022,.028,.036,.014)
      if(side<0){
        part(base,new T.CylinderGeometry(.076,.076,.036,10),shoe,0,-.392,0)
        strip(base,lining,-.065,-.392,.014,.021,.036,.043)
      }
      oval(base,skin,-side*.024,-.445,.042,.026,.046,.026)
    }else{
      oval(base,pants,0,-.138,0,.112,.23,.124)
      if(summer){
        part(base,new T.CylinderGeometry(.108,.113,.19,10),pants,0,-.205,0)
        strip(base,seam,side*.098,-.189,0,.019,.19,.04)
        oval(base,lining,0,-.485,0,.097,.076,.102)
      }else oval(base,pants,0,-.442,0,.091,.143,.099)
      oval(base,shoe,0,-.551,.04,.096,.091,.158)
      oval(base,red,0,-.619,.04,.098,.029,.16)
      for(let i=0;i<3;i++)strip(base,summer?lining:jacket,0,-.479-.011*i,.119+.017*i,.094,.009,.014)
    }
    return base
  }
  if(outfit===6||outfit===7){
    const trim=surface(outfit===6?0x204872:0xffae41)
    const panel=surface(outfit===6?0xf8ffff:0x18272a)
    for(const side of [-1,1]){
      strip(torso,trim,side*.102,.235,-.178,.045,.36,.038).rotation.z=side*.19
      strip(torso,trim,side*.119,.22,.174,.046,.33,.041).rotation.z=-side*.16
    }
    if(outfit===6){
      oval(head,trim,0,.146,0,.19,.107,.18)
      oval(head,panel,0,.244,0,.044,.052,.044)
      for(let i=0;i<3;i++)strip(torso,panel,0,.23,.206,.014,.14,.012).rotation.z=i*Math.PI/3
    }else{
      strip(torso,panel,0,.192,-.212,.291,.302,.13)
      strip(torso,trim,0,.25,-.284,.271,.039,.023)
      strip(torso,trim,0,.21,.206,.123,.123,.012).rotation.z=.785
      strip(torso,panel,0,.21,.219,.08,.08,.012).rotation.z=.785
    }
  }
  if(outfit===1)strip(torso,seam,0,.224,.219,.205,.065,.016)
  const arms:[T.Mesh,T.Mesh]=[limb(-1,true),limb(1,true)]
  const legs:[T.Mesh,T.Mesh]=[limb(-1,false),limb(1,false)]
  rigid(head)
  rigid(torso,arms)
  for(const arm of arms)rigid(arm)
  return {group,head,arms,legs,height:1.62} satisfies CharacterRig
}

export function animateWalk(rig: CharacterRig, speed: number, time: number, crouch = false) {
  const gait = Math.min(1, speed / 2.8)
  const phase = Math.sin(time * (5 + gait * 5)) * gait
  rig.legs[0].rotation.x = phase * .75
  rig.legs[1].rotation.x = -phase * .75
  rig.arms[0].rotation.x = -phase * .6
  rig.arms[1].rotation.x = phase * .6
  const run=T.MathUtils.smoothstep(speed,2.7,4.7)
  const torso=rig.head.parent!
  torso.rotation.x=.16*run+(crouch?.17:0)
  torso.rotation.y=phase*.123
  rig.head.rotation.x=-torso.rotation.x*.77+.015*Math.sin(time*2.5)
  rig.arms[0].rotation.x-=run*.37
  rig.arms[1].rotation.x-=run*.37
  for(const eye of rig.head.children)if(eye.name==='eye'){
    eye.userData.rest??=eye.scale.y
    eye.scale.y=eye.userData.rest*(1-.96*Math.pow(Math.max(0,Math.sin(time*1.86)),280))
  }
  rig.group.scale.y = crouch ? .82 : 1
  rig.head.rotation.y = Math.sin(time * .35) * .06 * (1 - gait)
}

let coatTexture: T.CanvasTexture | undefined
function brushedCoat() {
  if (coatTexture) return coatTexture
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ede9df'
  ctx.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = i % 3 ? '#55372530' : '#fffcec9a'
    ctx.fillRect(i * 83 % 128, (i * 37 + Math.floor(i / 17)) % 128, 1, 2 + i % 7)
  }
  coatTexture = new T.CanvasTexture(canvas)
  coatTexture.colorSpace = T.SRGBColorSpace
  coatTexture.magFilter = T.NearestFilter
  return coatTexture
}

type HunterKind='busya'|'asya'|'owl'
let equipped=0
export function equipHunters(mask:number){equipped=mask}

export function createHunterModel(kind:HunterKind,preview=false) {
  const rig=kind==='owl'?originalOwl('wolf'):makePair(kind)
  const bit=kind==='busya'?1:kind==='asya'?2:4
  const body=rig.head.parent!
  const gear=new T.Group()
  body.add(gear)
  gear.position.y=rig.head.position.y-.49
  const tint=surface(bit===1?0xcc4121:bit===2?0x155f80:0x452a60)
  const trim=surface(bit===1?0xffdb70:bit===2?0xa5f4ee:0xe9a64a)
  const black=surface(0x141923)
  const width=bit===1?.37:bit===2?.31:.29
  function band(y:number,r:number,h:number,m:T.Material){
    const mesh=part(gear,new T.CylinderGeometry(r*.96,r,h,12),m,0,y,0)
    mesh.scale.z=.28/r
  }
  band(0,width,.46,tint)
  band(.207,width+.012,.05,trim)
  band(-.185,width+.014,.049,black)
  if(bit===1){
    for(const side of [-1,1]){
      part(gear,new T.BoxGeometry(.061,.32,.053),trim,.14*side,.004,.231).rotation.z=-side*.26
      part(gear,new T.BoxGeometry(.128,.102,.056),black,.134*side,-.11,.249)
    }
    part(gear,new T.BoxGeometry(.025,.43,.018),black,0,0,.282)
  }else if(bit===2){
    for(const side of [-1,1]){
      part(gear,new T.BoxGeometry(.069,.34,.036),trim,.102*side,.089,.261).rotation.z=-side*.55
      part(gear,new T.BoxGeometry(.065,.21,.046),tint,.044*side,-.144,.288).rotation.z=side*.25
    }
    part(gear,new T.OctahedronGeometry(.065),black,0,-.041,.304)
  }else{
    for(const side of [-1,1]){
      part(gear,new T.IcosahedronGeometry(.137,0),tint,.265*side,.136,.013)
      for(let j=0;j<3;j++)part(gear,new T.ConeGeometry(.049,.24,5),trim,side*(.21+j*.056),.226,.036).rotation.z=-side*(.18+j*.38)
    }
    part(gear,new T.OctahedronGeometry(.102),trim,0,.025,.291)
    part(gear,new T.OctahedronGeometry(.059),black,0,.025,.345)
  }
  const pose=rig.pose
  gear.visible=preview||!!(equipped&bit)
  rig.pose=(time,travel,moving,chasing,searching)=>{
    gear.visible=preview||!!(equipped&bit)
    pose(time,travel,moving,chasing,searching)
    const age=(time*1000-(rig.group.userData.strike??-1e4))/540
    if(age>=0&&age<1){
      const swing=Math.sin(age*Math.PI)
      rig.arms[1].rotation.x-=swing*1.21;body.rotation.x+=swing*.28
      rig.head.rotation.x-=swing*.13
    }
    if(rig.group.userData.stunned){
      body.rotation.x=.48;rig.head.rotation.x=.36+.076*Math.sin(time*4)
      rig.arms[0].rotation.x=rig.arms[1].rotation.x=.19
    }
  }
  return rig
}
function originalOwl(kind:string){
  const owl=kind==='owl'
  const dog = kind === 'busya'
  const group = new T.Group()
  const height = owl ? 2.35 : dog ? 2.5 : 2.1
  group.scale.setScalar(height / 2.2)
  const fur = new T.MeshStandardMaterial({ color: owl ? 0x34304a : dog ? 0xa85733 : 0x555f69, roughness: .92 })
  fur.map = brushedCoat()
  const furLight = new T.MeshStandardMaterial({ color: owl ? 0xb99674 : dog ? 0xc47a4e : 0xa9a59a, roughness: .95 })
  const cloth = new T.MeshStandardMaterial({ color: dog ? 0x4d3426 : 0x5c6470, roughness: .95 })
  const eye = new T.MeshStandardMaterial({ color: 0xebb76e, emissive: 0x9a4c13, emissiveIntensity: .6 })
  const steel = new T.MeshStandardMaterial({ color: 0x777d78, metalness: .65, roughness: .38 })
  const wood = new T.MeshStandardMaterial({ color: 0x6d4c2f, roughness: .8 })

  const torso = new T.Group()
  torso.position.y = 1.0
  group.add(torso)
  const chest = part(torso, new T.CapsuleGeometry(.27, .46, 4, 10), fur, 0, .12, 0)
  chest.scale.z = .72
  part(torso, new T.CylinderGeometry(.19, .235, .42, 10), cloth, 0, -.22, 0)
  const head = new T.Group()
  head.position.y = .58
  torso.add(head)
  const skull = part(head, new T.SphereGeometry(.25, 14, 10), fur, 0, 0, 0)
  skull.scale.set(1, .96, .96)
  const muzzle = part(head, new T.SphereGeometry(.13, 10, 8), furLight, 0, -.09, .2)
  muzzle.scale.set(1, .72, dog ? 1.35 : 1.65)
  part(head, new T.IcosahedronGeometry(.057, 0), surface(0x15151a, .3), 0, -.059, .397).scale.set(1.28,.78,.7)
  group.name = 'hunter:' + kind
  const shadow = surface(dog ? 0x4c261c : 0x696977)
  const brass = surface(0xc38f49, .49)
  const bib = part(torso, new T.SphereGeometry(.21, 10, 8), furLight, 0, .15, .12)
  bib.scale.set(.79, 1.16, .45)
  part(torso, new T.CylinderGeometry(.235, .235, .069, 12), shadow, 0, -.18, 0)
  part(torso, new T.BoxGeometry(.115, .085, .032), brass, 0, -.18, .234)
  const tag = part(torso, new T.CylinderGeometry(.049, .049, .02, dog ? 8 : 4), brass, 0, .31, .245)
  tag.rotation.x = Math.PI / 2
  const ears: T.Mesh[] = []
  const elbows:T.Bone[]=[],knees:T.Bone[]=[]
  const arms: T.Mesh[] = []
  const legs: T.Mesh[] = []
  for (const side of [-1, 1]) {
    part(head, new T.SphereGeometry(.038, 8, 6), eye, side * .1, .05, .215)
    part(head, new T.SphereGeometry(.016, 6, 5), surface(0x0d0b09, .3), side * .1, .05, .248)
    const ear = part(head, dog
      ? new T.CapsuleGeometry(.075, .34, 4, 8)
      : new T.ConeGeometry(.1, .24, 6), fur, side * .16, .27, -.02)
    ear.rotation.z = -side * (dog ? .16 : .3)
    if (dog) ear.rotation.x = -.12
    ears.push(ear)
    const lining = part(ear, dog ? new T.CapsuleGeometry(.043, .234, 3, 6)
      : new T.ConeGeometry(.06, .16, 5), shadow, 0, .014, .047)
    lining.scale.z = .56
    const brow = part(head, new T.SphereGeometry(.058, 7, 5), shadow, side * .107, .103, .202)
    brow.scale.set(1.19, .36, .51)
    brow.rotation.z = side * .36
    const cheek = part(head, new T.SphereGeometry(.085, 8, 6), furLight, side * .117, -.056, .161)
    cheek.scale.set(1.15, .79, .84)
    part(head, new T.SphereGeometry(.009, 5, 4), brass, side * .096, .062, .261)
    part(head, new T.ConeGeometry(.048,.12,5), shadow, side * .158, .245, .015)
    const arm = part(torso, new T.CapsuleGeometry(.085,.18,3,8),fur,side*.31,.2,.02)
    arm.geometry.translate(0,-.104,0);arm.rotation.z=side*.16;arms.push(arm)
    const elbow=new T.Bone()
    arm.add(elbow);elbow.position.y=-.23;elbows.push(elbow)
    part(elbow,new T.CapsuleGeometry(.079,.111,3,8),fur,0,-.083,0)
    part(elbow,new T.SphereGeometry(.092,8,6),furLight,0,-.227,.034)
    const leg=part(group,new T.CapsuleGeometry(.119,.177,3,8),fur,side*.132,.68,0)
    legs.push(leg);leg.geometry.translate(0,-.123,0)
    const knee=new T.Bone()
    leg.add(knee);knee.position.y=-.29;knees.push(knee)
    part(knee,new T.CapsuleGeometry(.084,.152,3,8),fur,0,-.133,-.012)
    part(knee,new T.SphereGeometry(1,9,7),furLight,0,-.293,.048).scale.set(.108,.083,.162)
    for(let i=-1;i<=1;i++){
      part(knee,new T.IcosahedronGeometry(1,0),shadow,i*.066,-.313,.149).scale.set(.051,.046,.081)
      part(knee,new T.ConeGeometry(.016,.054,5),furLight,i*.066,-.321,.231).rotation.x=Math.PI/2
      part(elbow,new T.IcosahedronGeometry(1,0),furLight,i*.052,-.274,.064).scale.set(.038,.065,.044)
    }
  }
  part(torso, new T.TorusGeometry(.235, .028, 6, 14), cloth, 0, .38, 0).rotation.x = Math.PI / 2
  const tail = part(group, dog
    ? new T.CapsuleGeometry(.05, .42, 3, 8)
    : new T.CapsuleGeometry(.035, .55, 3, 8), fur, 0, .62, -.3)
  tail.rotation.x = dog ? -.9 : .96
  if (!dog && !owl && kind!=='wolf') {
    for (const side of [-1, 1]) {
      for (const tilt of [-.12, 0, .12]) {
        const whisker = part(head, new T.CylinderGeometry(.003, .003, .19, 4), furLight, side * .12, -.075, .24)
        whisker.rotation.z = side * (1.1 + tilt)
        whisker.rotation.y = side * .3
      }
    }
  }
  if(owl){
    tail.visible=false
    muzzle.visible=false
    skull.scale.set(1.34,1.14,1)
    part(head,new T.ConeGeometry(.076,.19,5),brass,0,-.074,.304).rotation.x=-2.7
    for(const side of [-1,1]){
      part(head,new T.TorusGeometry(.117,.034,6,12),furLight,side*.138,.051,.23)
      part(head,new T.SphereGeometry(.076,10,8),eye,side*.138,.05,.255)
      part(head,new T.SphereGeometry(.038,8,6),surface(0x100914),side*.138,.05,.32)
      for(let j=0;j<5;j++){
        const feather=part(arms[side===1?1:0],new T.ConeGeometry(.109,.86-j*.07,5),j%2?shadow:fur,side*j*.063,-.29,-.06)
        feather.rotation.z=Math.PI+side*j*.09
      }
    }
  } else if (dog) {
    const bat = part(torso, new T.CylinderGeometry(.045, .026, .95, 8), wood, .36, -.02, .24)
    bat.rotation.x = .9
    bat.rotation.z = -.25
  } else {
    const blade = part(torso, new T.BoxGeometry(.055, .78, .012), steel, .37, -.06, .26)
    blade.rotation.x = .95
    blade.rotation.z = -.2
    part(torso, new T.BoxGeometry(.05, .17, .05), wood, .3, .3, .44)
  }
  // Keep the carried props attached to the animated hand.
  for (const child of torso.children.slice()) {
    if (child instanceof T.Mesh && (child.material === steel || child.material === wood)) arms[1].attach(child)
  }
  // Faceted winter coat. The moving jaw hinges behind the cheek pads.
  const charcoal = surface(0x252731)
  const frost = surface(0xc7c5b9)
  const jaw = new T.Group()
  head.add(jaw)
  jaw.position.set(0,-.138,.118)
  part(jaw,new T.IcosahedronGeometry(1,1),charcoal,0,-.031,.127).scale.set(.101,.046,.15)
  part(jaw,new T.IcosahedronGeometry(1,0),furLight,0,-.064,.132).scale.set(.094,.046,.15)
  for(const side of [-1,1]){
    part(head,new T.ConeGeometry(.019,.083,5),frost,side*.075,-.183,.304).rotation.x=Math.PI
    const mask=part(head,new T.IcosahedronGeometry(1,0),charcoal,side*.121,.063,.177)
    mask.scale.set(.115,.062,.042)
    mask.rotation.z=side*.36
    for(let i=0;i<3;i++){
      const tuft=part(head,new T.ConeGeometry(.105,.29,5),[shadow,furLight,charcoal][i],side*(.205-i*.019),.008-i*.073,.026)
      tuft.rotation.set(.46,0,-side*(2.08+i*.22))
      const mane=part(torso,new T.ConeGeometry(.137,.39,5),i===0?shadow:fur,side*(.25-i*.048),.307-i*.073,.006)
      mane.rotation.z=-side*(2.38+i*.14)
      part(elbows[side===1?1:0],new T.ConeGeometry(.014,.081,5),frost,(i-1)*.052,-.332,.079).rotation.x=2.74
    }
    const ruff=part(torso,new T.ConeGeometry(.121,.39,6),frost,side*.066,.22,.19)
    ruff.rotation.z=-side*2.88
    ruff.scale.z=.48
  }
  part(tail,new T.IcosahedronGeometry(1,1),shadow,0,-.05,0).scale.set(.116,.345,.115)
  part(tail,new T.ConeGeometry(.092,.22,6),frost,0,-.365,0).rotation.x=Math.PI
  const scar=surface(0xa85946)
  const leather=surface(0x482921)
  const pendant=new T.Group()
  torso.add(pendant);pendant.position.set(0,.32,.282)
  part(pendant,new T.CylinderGeometry(.061,.061,.014,8),brass,0,-.045,0).rotation.x=Math.PI/2
  for(const s of [-1,1]){
    part(pendant,new T.BoxGeometry(.012,.065,.01),charcoal,.016*s,-.044,.01).rotation.z=s*.35
    const shoulder=part(torso,new T.IcosahedronGeometry(1,0),shadow,.293*s,.084,0)
    shoulder.scale.set(.143,.19,.153)
    const cuff=part(elbows[s<0?0:1],new T.CylinderGeometry(.092,.083,.086,8),leather,0,-.13,0)
    part(cuff,new T.BoxGeometry(.044,.045,.02),brass,0,0,.085)
    part(head,new T.IcosahedronGeometry(1,0),charcoal,s*.036,-.065,.425).scale.set(.018,.012,.007)
    for(let i=0;i<3;i++){
      const blade=part(head,new T.ConeGeometry(.047,.19,4),i===1?frost:shadow,s*(.064+.052*i),.202-.019*i,.097)
      blade.rotation.set(-.56,0,-s*.55)
      part(jaw,new T.ConeGeometry(.011,.041,5),frost,s*(.024+.018*i),-.004,.251-.009*i)
      part(head,new T.IcosahedronGeometry(.006,0),charcoal,s*(.066+.014*i),-.093+.009*(i%2),.341-.019*i)
    }
  }
  for(const offset of [-.032,.067])part(head,new T.BoxGeometry(.014,.081,.013),scar,-.1+offset*.39,.051+offset,.237).rotation.z=-.42
  part(ears[1],new T.TorusGeometry(.026,.007,4,9),brass,.053,-.029,.056)
  for(const pivot of [...knees,...elbows])rigid(pivot)
  rigid(head,ears)
  rigid(torso,[...arms,...legs])
  rigid(pendant)
  rigid(jaw)
  function pose(t: number, travel: number, moving: boolean, chasing: boolean, searching: boolean) {
    pendant.rotation.z=Math.sin(travel*6.6)*.28
    eye.emissiveIntensity=chasing?1.55:searching?.88:.54
    tail.rotation.x=chasing?1.28:.86+.12*Math.sin(t*2.15)
    const stride = moving ? Math.sin(travel * 6.6) * (chasing ? .64 : .38) : 0
    const breath = Math.sin(t * (chasing ? 5 : 2.45))
    torso.position.y = 1 + .014 * breath + .049 * Math.abs(stride)
    torso.rotation.x = chasing ? .185 : .028 * breath
    torso.rotation.y = stride * .19
    head.rotation.x = chasing ? -.12 : .043 * breath
    head.rotation.z = owl ? Math.sin(t*1.7)*(searching?.38:.12) : dog ? .04*breath : .08*stride
    head.rotation.y = searching ? Math.sin(t * 5) * .43 : .065 * Math.sin(t * 1.73)
    jaw.rotation.x=(chasing?.34:.045)+.043*breath
    tail.rotation.z = Math.sin(t * (moving ? 5 : 2)) * .39
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1
      ears[i].rotation.x = (chasing ? -.68 : searching ? .19*Math.sin(t*7+side) : 0) + .09 * stride + side * .055 * Math.sin(t * 3)
      legs[i].rotation.x = -side * stride
      knees[i].rotation.x=moving?Math.max(0,-side*Math.cos(travel*6.6))*(chasing?.83:.44):.07
      elbows[i].rotation.x=-.19-(chasing?.55:0)+.16*side*stride
      if(owl) arms[i].rotation.z=side*(chasing?.81+.23*breath:.14+.08*breath)
      arms[i].rotation.x = side * stride * .72 + .045 * breath - (chasing ? .36 : 0)
    }
  }
  return { group, head, arms: arms as [T.Mesh, T.Mesh], legs: legs as [T.Mesh, T.Mesh], height, pose }

}
