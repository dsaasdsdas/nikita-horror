import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {rigid} from "./render-budget"
import {tile} from './surfaces'
import { dressYard, fuelProp, ruralProps } from './rural'
import * as T from 'three'
import { placeFurniture } from './house-furniture'

function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function strawMap() {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')!
  const random=randomSource(83)
  ctx.fillStyle='#ab884d'
  ctx.fillRect(0,0,256,256)
    for (let i = 0; i < 2200; i++) {
      const x = random() * 256, y = random() * 256
      ctx.strokeStyle = i % 3 ? '#55331255' : '#ffe59b99'
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 6 + random() * 36, y + random() * 18 - 9)
      ctx.stroke()
    }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 4
  return map
}

export function createFarm() {
  const scene = new T.Scene()
  scene.background = new T.Color(0x17232d)
  scene.fog = new T.Fog(0x17232d, 10, 38)

  const blockers: T.Box3[] = []
  const occluders: T.Mesh[] = []
  const material = (color: number) => new T.MeshStandardMaterial({ color, roughness: .92 })
  const surface = (name:'timber'|'dirt'|'straw'|'metal', color=0xffffff) =>
    new T.MeshStandardMaterial({color,map:name==='straw'?strawMap():name==='timber'?tile('wood'):name==='metal'?tile('steel'):tile('dirt',48),
      roughness:name==='metal'?.62:.94,metalness:name==='metal'?.24:0})
  const dirt = surface('dirt')
  const timber = surface('timber')
  const siding = surface('timber', 0xb4c0af)
  const straw = surface('straw')
  const metal = surface('metal')
  const trim = material(0x483528)
  const concrete = material(0x77756b)
  const rubber = material(0x242624)
  const paint = material(0x543629)
  const fabric = material(0x49575a)
  const glass = new T.MeshStandardMaterial({ color: 0x516a67, emissive: 0x3f4e46, emissiveIntensity: .35, roughness: .4 })
  const bulb = new T.MeshStandardMaterial({ color: 0xffd297, emissive: 0xffab54, emissiveIntensity: 2 })

  function mesh(geometry: T.BufferGeometry, mat: T.Material, x: number, y: number, z: number) {
    const object = new T.Mesh(geometry, mat)
    object.position.set(x, y, z)
    object.castShadow = object.receiveShadow = true
    scene.add(object)
    return object
  }

  function block(x: number, z: number, width: number, depth: number, height: number, mat: T.Material, bottom = 0, solid = false) {
    const object = mesh(new T.BoxGeometry(width, height, depth), mat, x, bottom + height / 2, z)
    if (solid) {
      blockers.push(new T.Box3(
        new T.Vector3(x - width / 2, bottom, z - depth / 2),
        new T.Vector3(x + width / 2, bottom + height, z + depth / 2),
      ))
      occluders.push(object)
    }
    return object
  }

  const ground = mesh(new T.PlaneGeometry(180, 180), dirt, 0, -.015, 0)
  ground.rotation.x = -Math.PI / 2
  ground.castShadow = false
  ground.userData.terrain=true
  // The original support height is still used by the dropped-item ray.
  const pad=mesh(new T.PlaneGeometry(15,12),dirt,4.8,-.008,2.1)
  pad.rotation.x=-Math.PI/2
  pad.visible=false

  function building(x: number, z: number, width: number, depth: number, height: number, gap: number, wall: T.Material) {
    const front = z + depth / 2
    const back = z - depth / 2
    const panel = (width - gap) / 2
    block(x, back, width, .24, height, wall, 0, true)
    for (const sign of [-1, 1]) {
      const side = x + sign * width / 2
      block(side, z, .24, depth, height, wall, 0, true)
      block(x + sign * (gap + panel) / 2, front, panel, .24, height, wall, 0, true)
      block(x + sign * (gap / 2 + .08), front + .14, .16, .2, 2.55, trim)
      block(side, front + .14, .19, .22, height, trim)
    }
    block(x, front, gap, .24, height - 2.55, wall, 2.55)
    block(x, front + .14, gap + .32, .25, .18, trim, 2.55)
    block(x, z, width, depth, .045, concrete, -.04)
    const rise = width * .24
    const slope = Math.atan2(rise, width / 2)
    for (const sign of [-1, 1]) {
      const roof = block(x + sign * width / 4, z, Math.hypot(width / 2, rise) + .45, depth + .65, .15, metal, height + rise / 2)
      roof.rotation.z = -sign * slope
    }
    const gable = new T.Shape()
    gable.moveTo(-width / 2, 0)
    gable.lineTo(width / 2, 0)
    gable.lineTo(0, rise)
    gable.closePath()
    for (const end of [back, front]) {
      mesh(new T.ExtrudeGeometry(gable, { depth: .12, bevelEnabled: false }), wall, x, height, end)
    }
    block(x, z, .16, depth + .66, .13, trim, height + rise + .1)
  }

  // Both building fronts face the same yard. Their openings sit in the collision geometry.
  building(-4.2, -5.8, 8.2, 6, 3.35, 2.5, timber)
  building(-9, 3, 4.6, 4.2, 2.85, 1.4, siding)

  // Dairy bay. Low rails leave the cow visible from the milking aisle.
  for (const x of [-5.37, -3.03]) {
    for (const z of [-8.45, -5.94]) block(x, z, .14, .14, 1.54, timber, 0, true)
    for (const y of [.44, 1.08]) block(x, -7.2, .11, 2.52, .13, trim, y, true)
  }
  block(-4.2, -5.9, 2.34, .43, .52, timber, 0, true)
  block(-4.2, -5.9, 2.25, .36, .12, straw, .52)
  for (const z of [-5.7, -6.1]) block(-4.2, z, 2.4, .065, .14, trim, .48)
  for (const z of [-4.3, -6.95]) {
    block(-4.2, z, 8, .2, .22, trim, 2.8)
    for (const x of [-7.98, -.42]) {
      block(x, z, .17, .2, 2.8, timber, 0, true)
      block(x + (x < -4 ? .33 : -.33), z, .12, .17, 1.05, trim, 1.99).rotation.z = x < -4 ? -.8 : .8
    }
  }
  const warm = new T.PointLight(0xffbf79, 16, 7)
  warm.position.set(-4.2, 2.39, -6.95)
  scene.add(warm)
  block(-4.2, -6.95, .04, .04, .32, metal, 2.5)
  mesh(new T.CylinderGeometry(.09, .27, .14, 12), trim, -4.2, 2.52, -6.95)
  mesh(new T.SphereGeometry(.093, 8, 6), bulb, -4.2, 2.42, -6.95)
  // Two different storage bays flank the feeding area.
  block(-6.86, -7.99, 2.02, .72, .87, timber, 0, true)
  block(-6.86, -7.99, 2.09, .77, .09, trim, .87)
  block(-1.61, -8.45, 1.95, .28, 1.2, timber, 0, true)
  for (const y of [.67, 1.16]) block(-1.61, -8.21, 2, .5, .07, trim, y)
  block(-4.2, -3.36, 1.86, .87, .016, fabric, .006)
  for (const x of [-7.27, -6.93, -6.59]) block(x, -7.6, .055, .05, .58, metal, .13)

  // Living quarters interior behind the porch window. Keep the doorway corridor clear.

  for(const z of [1.73,2.1,2.47])block(-7.75,z,.06,.24,.07,metal,.78)
  block(-10.42, 5.24, 1.03, .12, .84, trim, 1.12)
  block(-10.42, 5.32, .88, .06, .69, glass, 1.2)
  block(-10.42, 5.38, .05, .05, .69, trim, 1.2)
  block(-10.42, 5.38, .88, .05, .05, trim, 1.52)
  block(-7.38, 2.15, .7, 1.15, 1.75, siding, 0, true)
  block(-7.76, 2.15, .04, .96, .12, trim, .92)


  // Livestock is separate from the hunter rigs.
  const hideWhite = material(0xe7e2d5)
  const hideBlack = material(0x262523)
  const hideShade = material(0xcdc6b6)
  const pink = material(0xc99a8c)
  const bone = material(0xd8cfb6)
  const hoof = material(0x1b1a18)
  const eye = new T.MeshStandardMaterial({ color: 0x141210, roughness: .35 })

  let rat:T.Object3D|undefined
  const herd: { jaw:T.Mesh,eyes:T.Mesh[],head: T.Group, tail: T.Mesh, tuft: T.Mesh }[] = []
  const glance=new T.Vector3()
  function animateHerd(time: number) {
    workshopGlass.rotation.x=scene.userData.engine?.033*Math.sin(52*time):0
    if(rat){
      const dt=time-(scene.userData.ratAt??-1e4)*.001
      const call=dt<3?Math.sin(dt*Math.PI/3):0
      rat.rotation.y=-1.17+.083*Math.sin(time*5)+call*.83
      rat.position.y=.012+.004*Math.abs(Math.sin(time*9))+call*.047*Math.abs(Math.sin(dt*8))
      rat.position.x=18.78-.104*call
    }
    herd.forEach(({ head, tail, tuft,jaw,eyes }, i) => {
      const t = time + i * 2.3
      const seeker=scene.userData.hunter
      const watching=seeker&&head.parent!.position.distanceToSquared(seeker)<49
      if(watching)head.parent!.worldToLocal(glance.copy(seeker))
      const yaw=watching?T.MathUtils.clamp(Math.atan2(glance.x,glance.z),-.76,.76):Math.sin(t*.65)*.14
      head.rotation.y+=(yaw-head.rotation.y)*.09
      head.rotation.x = .1 + i * .045 + Math.pow(Math.max(0, Math.sin(t * .47)), 4) * .32
      jaw.position.y=-.24+.014*Math.sin(t*5.7)
      jaw.position.x=.018*Math.sin(t*2.85)
      for(const eye of eyes)eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(t*1.14)),315)
      tail.rotation.z = .24 * Math.sin(t * 2.3)
      tail.position.x = Math.sin(tail.rotation.z) * .38
      tuft.position.x = tail.position.x * 2
    })
  }
  function cow(x: number, z: number, variant: number, rot = Math.PI) {
    const group = new T.Group()
    group.name = 'cow:' + variant
    group.position.set(x, 0, z)
    group.rotation.y = rot
    group.scale.setScalar(.95 + variant * .035)
    scene.add(group)
    const body = new T.Mesh(new T.CapsuleGeometry(.5, 1.12, 8, 14), hideWhite)
    body.rotation.x = Math.PI / 2
    body.position.y = 1.05
    body.castShadow = body.receiveShadow = true
    group.add(body)
    const chest = new T.Mesh(new T.SphereGeometry(.5, 12, 10), hideWhite)
    chest.position.set(0, 1.08, .58)
    chest.scale.set(1, .96, 1.05)
    chest.castShadow = true
    group.add(chest)
    const rump = new T.Mesh(new T.SphereGeometry(.47, 12, 10), hideWhite)
    rump.position.set(0, 1.05, -.58)
    rump.scale.set(1, .94, 1.02)
    group.add(rump)
    const neck = new T.Mesh(new T.CylinderGeometry(.23, .3, .55, 10), hideWhite)
    neck.position.set(0, 1.25, .78)
    neck.rotation.x = .55
    neck.castShadow = true
    group.add(neck)
    const head = new T.Group()
    head.position.set(0, 1.34, 1.02)
    head.rotation.x = .1 + variant * .045
    head.rotation.z = (variant - 1) * .06
    group.add(head)
    const skull = new T.Mesh(new T.SphereGeometry(.29, 12, 9), hideWhite)
    skull.scale.set(.86, .9, 1.15)
    skull.position.set(0, 0, .06)
    skull.castShadow = true
    head.add(skull)
    const blaze = new T.Mesh(new T.BoxGeometry(.18, .28, .04), hideShade)
    blaze.position.set(0, .06, .3)
    head.add(blaze)
    const muzzle = new T.Mesh(new T.SphereGeometry(.18, 12, 8), pink)
    muzzle.scale.set(1.09, .76, .98)
    muzzle.position.set(0, -.13, .32)
    muzzle.castShadow = true
    head.add(muzzle)
    const jaw=new T.Mesh(new T.SphereGeometry(.144,10,7),hideWhite)
    jaw.scale.set(1.11,.57,1.04);jaw.position.set(0,-.24,.294);head.add(jaw)
    const eyes:T.Mesh[]=[]
    for (const side of [-1, 1]) {
      const nostril = new T.Mesh(new T.SphereGeometry(.028, 6, 5), hideBlack)
      nostril.position.set(side * .09, -.11, .48)
      head.add(nostril)
      const pupil = new T.Mesh(new T.SphereGeometry(.042, 8, 6), eye)
      pupil.position.set(side * .18, .09, .3)
      head.add(pupil);eyes.push(pupil)
      const glint=new T.Mesh(new T.SphereGeometry(.009,5,4),hideWhite)
      glint.position.set(.007*side,.012,.037);pupil.add(glint)
      const ear = new T.Mesh(new T.SphereGeometry(.12, 8, 6), hideWhite)
      ear.position.set(side * .3, .13, .03)
      ear.scale.set(.9, .55, .65)
      ear.rotation.z = side * .35
      head.add(ear)
      if (side === 1) {
        const tag = new T.Mesh(new T.BoxGeometry(.067, .09, .016), material([0xd5a747, 0x9b5631, 0xb7af72][variant]))
        tag.position.set(.34, .075, .089)
        tag.rotation.z = -.16
        head.add(tag)
      }
      const horn = new T.Mesh(new T.ConeGeometry(.05, .18, 7), bone)
      horn.position.set(side * .15, .27, .02)
      horn.rotation.z = side * -.5
      head.add(horn)
    }
    const forelock = new T.Mesh(new T.SphereGeometry(.13, 8, 6), hideShade)
    forelock.position.set(0, .25, .22)
    forelock.scale.set(1, .55, .8)
    head.add(forelock)
    for (const side of [-1, 1]) {
      for (const dz of [-.42, .42]) {
        const upper = new T.Mesh(new T.CylinderGeometry(.1, .08, .5, 9), hideWhite)
        upper.position.set(side * .35, .62, dz)
        upper.castShadow = true
        group.add(upper)
        const lower = new T.Mesh(new T.CylinderGeometry(.07, .058, .4, 8), hideWhite)
        lower.position.set(side * .35, .24, dz)
        group.add(lower)
        const shoe = new T.Mesh(new T.BoxGeometry(.15, .1, .2), hoof)
        shoe.position.set(side * .35, .05, dz + .02)
        shoe.castShadow = true
        group.add(shoe)
      }
    }
    const spots = [
      [[-.4, 1.18, -.42], [.42, 1.0, -.18], [-.38, .95, .3], [.4, 1.15, .55]],
      [[.42, 1.2, -.5], [-.4, 1.0, -.15], [.38, .95, .28], [-.42, 1.16, .52], [.36, 1.1, .02]],
      [[-.42, 1.05, -.55], [.4, 1.2, -.3], [-.36, 1.12, .12], [.42, .98, .4], [-.3, 1.22, .55]],
    ][variant % 3]
    for (const [sx, sy, sz] of spots) {
      const spot = new T.Mesh(new T.SphereGeometry(.3, 9, 7), hideBlack)
      spot.position.set(sx, sy, sz)
      spot.scale.set(.45, .7, .95)
      group.add(spot)
    }
    const udder = new T.Mesh(new T.SphereGeometry(.19, 9, 7), pink)
    udder.position.set(0, .62, -.34)
    udder.scale.set(1, .8, 1.2)
    group.add(udder)
    for (const side of [-1, 1]) {
      const teat = new T.Mesh(new T.CylinderGeometry(.025, .02, .11, 6), pink)
      teat.position.set(side * .07, .5, -.32)
      group.add(teat)
    }
    const tail = new T.Mesh(new T.CylinderGeometry(.028, .018, .82, 7), hideWhite)
    tail.position.set(0, .86, -1.04)
    tail.rotation.x = .38 + variant * .06
    group.add(tail)
    const tuft = new T.Mesh(new T.SphereGeometry(.075, 6, 5), hideBlack)
    tuft.position.set(0, .46, -1.2)
    group.add(tuft)
    herd.push({ head, tail, tuft,jaw,eyes })
    if (variant === 0) {
      const collar = new T.Mesh(new T.TorusGeometry(.25, .025, 6, 16), hoof)
      collar.position.set(0, 1.31, .72)
      collar.rotation.x = .2
      group.add(collar)
      const bell = new T.Mesh(new T.ConeGeometry(.07, .11, 8), new T.MeshStandardMaterial({ color: 0xa8833f, roughness: .45, metalness: .5 }))
      bell.position.set(0, 1.13, .76)
      group.add(bell)
    }
    rigid(head);rigid(group,[tail,tuft])
    blockers.push(new T.Box3(new T.Vector3(x - .62, 0, z - 1.2), new T.Vector3(x + .62, 1.55, z + 1.2)))
    occluders.push(body, head.children[0] as T.Mesh)
  }
  cow(-4.2, -7.35, 0, 0)
  // North paddock. Rail segments have their own bounds and open ends.
  function rail(x: number, z: number, w: number, d: number) {
    for (const y of [.48, 1.05]) block(x, z, w, d, .15, timber, y, true)
    const n = Math.ceil(Math.max(w, d) / 1.85)
    for (let i = 0; i <= n; i++) {
      const q = i / n - .5
      if (w < d && (i === 0 || i === n)) continue
      block(x + (w > d ? w * q : 0), z + (w < d ? d * q : 0), .18, .18, 1.36, trim, 0, true)
    }
  }
  rail(7, -14, 8, .12)
  rail(3, -11, .12, 6)
  rail(11, -11, .12, 6)
  rail(4.5, -8, 3, .12)
  rail(9.5, -8, 3, .12)
  cow(4.87, -11.38, 1, .08)
  cow(9.22, -11.26, 2, -.09)
  for (const [x, fill] of [[4.87, straw], [9.22, material(0x355d64)]] as const) {
    block(x, -9.48, 2.04, .72, .45, timber, 0, true)
    block(x, -9.48, 1.92, .61, .046, fill, .45)
    for (const z of [-9.82, -9.14]) block(x, z, 2.05, .07, .16, trim, .415)
    for (const dx of [-.99, .99]) block(x + dx, -9.48, .07, .65, .16, trim, .415)
  }
  for (const x of [3.95, 5.34]) {
    block(x, -13.35, 1.32, .78, .65, straw, 0, true)
    for (const dx of [-.37, .37]) block(x + dx, -13.35, .036, .8, .665, trim)
  }
  const penLight = new T.PointLight(0xffcb8b, 34, 10)
  penLight.position.set(6, 3.06, -8.42)
  scene.add(penLight)
  block(6, -8, .13, .13, 3.38, trim)
  block(6, -8.24, .12, .63, .1, timber, 3.28)
  mesh(new T.CylinderGeometry(.08, .3, .16, 12), metal, 6, 3.2, -8.43)
  mesh(new T.SphereGeometry(.095, 8, 6), bulb, 6, 3.1, -8.43)

  // Detailed tractor, parked off the straight yard route.
  const tractorPaint = material(0x8a4a33)
  const tractorMetal = material(0x767d78)
  tractorPaint.roughness=.54;tractorPaint.metalness=.19
  tractorMetal.metalness=.48;tractorMetal.roughness=.52
  const tractor = new T.Group()
  tractor.position.set(7, 0, 2.5)
  tractor.rotation.y = .14
  scene.add(tractor)
  const tractorPart = (geometry: T.BufferGeometry, mat: T.Material, x: number, y: number, z: number) => {
    const part = new T.Mesh(geometry, mat)
    part.position.set(x, y, z)
    part.castShadow = part.receiveShadow = true
    tractor.add(part)
    return part
  }
  tractorPart(new T.BoxGeometry(1.15, .34, 2.85), tractorMetal, 0, .83, 0)
  tractorPart(new RoundedBoxGeometry(1.05,.62,1.3,2,.119), tractorPaint, 0, 1.04, -.92)
  tractorPart(new T.BoxGeometry(.92, .5, .07), tractorMetal, 0, 1.02, -1.58)
  for (let slat = 0; slat < 5; slat++) {
    tractorPart(new T.BoxGeometry(.84, .035, .02), rubber, 0, .85 + slat * .085, -1.62)
  }
  tractorPart(new T.BoxGeometry(1.2, .12, 1.25), tractorMetal, 0, .96, .45)
  for (const x of [-.52, .52]) {
    for (const z of [-.06, .96]) tractorPart(new T.BoxGeometry(.08, 1.12, .08), trim, x, 1.58, z)
    tractorPart(new T.BoxGeometry(.045, .86, .9), glass, x * 1.04, 1.62, .45)
  }
  tractorPart(new RoundedBoxGeometry(1.32,.1,1.42,1,.045), tractorPaint, 0, 2.16, .45)
  tractorPart(new T.BoxGeometry(1.05, .8, .045), glass, 0, 1.62, -.08)
  tractorPart(new T.BoxGeometry(1.05, .8, .045), glass, 0, 1.62, .98)
  tractorPart(new T.BoxGeometry(.46, .16, .46), fabric, 0, 1.12, .36)
  tractorPart(new T.BoxGeometry(.46, .5, .12), fabric, 0, 1.38, .6)
  const wheel = tractorPart(new T.TorusGeometry(.17, .028, 6, 14), rubber, 0, 1.34, -.2)
  wheel.rotation.x = .55
  tractorPart(new T.CylinderGeometry(.028, .028, .42, 6), metal, 0, 1.18, -.08).rotation.x = .55
  for (const side of [-1, 1]) {
    const fender = tractorPart(new T.TorusGeometry(.86, .1, 6, 14, Math.PI), tractorPaint, side * .8, .8, .95)
    fender.rotation.y = Math.PI / 2
    tractorPart(new T.BoxGeometry(.1, .1, .55), metal, side * .8, .28, 1.45)
  }
  for (const [z, radius, width] of [[.95, .8, .42], [-1.15, .43, .3]] as const) {
    for (const side of [-1, 1]) {
      const x = side * (radius > .6 ? .82 : .68)
      const tire = tractorPart(new T.CylinderGeometry(radius, radius, width, 20), rubber, x, radius, z)
      tire.rotation.z = Math.PI / 2
      const rim = tractorPart(new T.CylinderGeometry(radius * .58, radius * .58, width + .03, 16), tractorMetal, x, radius, z)
      rim.rotation.z = Math.PI / 2
      for (let i = 0; i < 14; i++) {
        const angle = i * Math.PI / 7
        const tread = tractorPart(new T.BoxGeometry(width + .04, .09, .13), rubber,
          x, radius + Math.cos(angle) * radius, z + Math.sin(angle) * radius)
        tread.rotation.x = angle
      }
      const outer=x+side*(width*.5+.021)
      const hub=tractorPart(new T.CylinderGeometry(radius*.24,radius*.24,.12,12),tractorPaint,outer,radius,z)
      hub.rotation.z=Math.PI/2
      const ring=tractorPart(new T.TorusGeometry(radius*.52,.025,5,20),trim,outer,radius,z)
      ring.rotation.y=Math.PI/2
      for(let j=0;j<6;j++){
        const a=Math.PI*j/3
        tractorPart(new T.CylinderGeometry(.026,.026,.057,6),rubber,outer,radius+Math.cos(a)*radius*.34,z+Math.sin(a)*radius*.34).rotation.z=Math.PI/2
      }
      // Wheel offsets are local to the translated and rotated tractor.
      tire.updateWorldMatrix(true, false)
      blockers.push(new T.Box3().setFromObject(tire))
      occluders.push(tire)
    }
  }
  tractorPart(new T.CylinderGeometry(.045, .06, 1.05, 8), metal, .56, 1.7, -1.12)
  for (const side of [-1, 1]) {
    const lamp = tractorPart(new T.SphereGeometry(.1, 10, 8),
      new T.MeshStandardMaterial({ color: 0xf0cf9a, emissive: 0xe0a558, emissiveIntensity: 1.1 }), side * .33, 1.12, -1.6)
    lamp.castShadow = false
    tractorPart(new T.BoxGeometry(.34, .08, .5), metal, side * .72, .42, .35)
  }
  tractorPart(new T.BoxGeometry(.34, .3, .28), metal, 0, .66, 1.5)
  blockers.push(new T.Box3(new T.Vector3(6.15, 0, 1.0), new T.Vector3(7.85, 2.2, 4.0)))
  occluders.push(tractor.children[0] as T.Mesh, tractor.children[1] as T.Mesh, tractor.children[13] as T.Mesh)
  for(const s of [-1,1]){
    tractorPart(new T.CylinderGeometry(.04,.04,.48,7),metal,s*.64,1.77,-.085).rotation.z=-s*1.19
    tractorPart(new RoundedBoxGeometry(.16,.274,.063,1,.03),trim,s*.838,1.874,-.085)
    tractorPart(new T.TorusGeometry(.098,.021,7,14),metal,s*.369,1.06,-1.623)
    for(let i=0;i<7;i++)tractorPart(new T.BoxGeometry(.032,.19,.041),rubber,s*.522,1.064,-1.27+.1*i).rotation.x=.26
  }
  rigid(tractor)

  block(8.3, -4.6, 2.4, 1.15, 1.08, timber, 0, true)
  block(8.3, -4.6, 2.5, 1.25, .12, trim, 1.08)
  const furnitureReady = placeFurniture(scene, blockers, occluders, [
    { model: 'table_small', x: -6.4, z: -3.9, size: 1.1 },
    { model: 'chair_A', x: -5.4, z: -3.9, size: .8, rot: -Math.PI / 2 },
    { model: 'table_small', x: -7.2, z: 3.4, size: .8 },
    { model: 'chair_A', x: -7.9, z: 3.4, size: .72, rot: Math.PI / 2 },
    { model: 'shelf_B_large_decorated', x: -18.9, z: 9.8, size: 1.3, rot: Math.PI / 2 },
    { model: 'table_small', x: -15.6, z: 7.1, size: 1.0 },
  ])
  const props = ruralProps(scene, blockers, occluders)

  // Collection point beside the western fence, away from the escape gate.
  props.add('wooden_ladder_02', { x: -20.9, y: 0, z: 2.85, size: 1.8, turn: 1.25, solid: true })
  props.add('wooden_crate_01', { x: -20.55, y: 0, z: 1.7, size: 1.32, turn: .23, solid: true })
  props.add('wine_barrel_01', { x: -20.86, y: 0, z: .69, size: 1, solid: true })
  props.add('compost_bag_02', { x: -19.79, y: 0, z: 2.56, size: .67, turn: .6, solid: true })
  // Round bales beside the grain store and along the far track.
  for (const [x, z] of [[-11.4, -12.9], [-13, -12.9], [19, 13.77], [20.54, 13.77]]) {
    const roll = mesh(new T.CylinderGeometry(.7, .7, 1.47, 18), straw, x, .69, z)
    roll.rotation.z = Math.PI / 2
    blockers.push(new T.Box3().setFromObject(roll))
    occluders.push(roll)
    for (const dx of [-.47, .47]) {
      mesh(new T.CylinderGeometry(.711, .711, .037, 18, 1, true), trim, x + dx, .69, z).rotation.z = Math.PI / 2
    }
  }
  // Sorting table by the silos. The outer track stays passable.
  props.add('wooden_table_02', { x: 20.48, z: -5.2, y: 0, size: [1.73, .89, .78], turn: Math.PI / 2, solid: true })
  props.add('wicker_basket_01', { x: 20.41, z: -5.63, y: .89, size: .52, support: 'wooden_table_02' })
  props.add('metal_jug', { x: 20.5, z: -4.78, y: .89, size: .36, support: 'wooden_table_02' })
  props.add('painted_wooden_chair_01', { x: 19.51, z: -5.17, y: 0, size: .99, turn: 1.38, solid: true })
  props.add('wooden_barrels_01', { x: 20.71, z: -6.79, y: 0, size: 1.13, solid: true })
  props.add('metal_stool_01', { x: -7.65, y: 0, z: 13.32, size: .77, solid: true })
  props.add('wooden_crate_01', { x: -6.66, y: .255, z: 12.4, size: .86 })
  props.add('wooden_bucket_01', { x: -14.67, y: 0, z: 10.11, size: .5, solid: true })
  props.add('wooden_bucket_02', { x: 15.58, y: 0, z: 8.44, size: .58, solid: true })
  // Windbreak beyond the fence. Two batches, no inaccessible collision geometry.
  const wind = randomSource(911)
  const trunks = new T.InstancedMesh(new T.CylinderGeometry(.12, .29, 1, 7), trim, 110)
  const pine = new T.InstancedMesh(new T.ConeGeometry(1, 1, 8), material(0x243b31), 330)
  const dummy = new T.Object3D()
  for (let i = 0; i < trunks.count; i++) {
    const side = i % 2 ? 1 : -1
    const x = i < 66 ? wind() * 52 - 26 : side * (24 + wind() * 5)
    const z = i < 66 ? side * (18.6 + wind() * 5) : wind() * 40 - 20
    const h = 4 + wind() * 7
    dummy.position.set(x, h * .33, z)
    dummy.scale.set(1, h * .66, 1)
    dummy.updateMatrix()
    trunks.setMatrixAt(i, dummy.matrix)
    for (let j = 0; j < 3; j++) {
      const w = h * (.22 - j * .038)
      dummy.position.y = h * (.42 + j * .18)
      dummy.rotation.y = wind() * 6
      dummy.scale.set(w, h * .49, w)
      dummy.updateMatrix()
      pine.setMatrixAt(i * 3 + j, dummy.matrix)
    }
  }
  trunks.userData.trees=pine.userData.trees=true
  scene.add(trunks, pine)
  props.scatter('shrub_03', Array.from({ length: 60 }, (_, i) =>
    [wind() * 41 - 20.5, (i % 2 ? 1 : -1) * (15.25 + .5 * wind()), 1.5 + wind() * 1.4, i]))

  const fenceMaterial = surface('timber', 0xaeb0a2)
  for (const [x, z, width, depth] of [[0, -16.2, 44, .22], [0, 16.2, 44, .22], [-22, -12.25, .22, 7.9], [-22,4.75,.22,22.9], [22, 0, .22, 32.4]]) {
    for(const y of [.23,.64,1.05])block(x,z,width,depth,.21,fenceMaterial,y)
    block(x,z,width,depth,.075,trim,1.28)
    blockers.push(new T.Box3(new T.Vector3(x - width / 2, 0, z - depth / 2), new T.Vector3(x + width / 2, 1.3, z + depth / 2)))
    const horizontal = width > depth
    const length = Math.max(width, depth)
    for (let along = -length / 2; along <= length / 2; along += 2.45) {
      block(x + (horizontal ? along : 0), z + (horizontal ? 0 : along), .23, .23, 1.48, trim)
    }
  }

  // Raised beds along the south fence, outside the patrol and supply lanes.
  const greens=new T.MeshStandardMaterial({color:0x709646,emissive:0x122206})
  const crops=new T.Group();scene.add(crops)
  const carrot=new T.MeshStandardMaterial({color:0xde7727,emissive:0x4c1704})
  for(const x of [-4.6,-2.35]){
    block(x,13.4,1.75,3,.19,dirt,0,true)
    for(let i=0;i<36;i++){
      const blade=mesh(new T.ConeGeometry(.035,.13+.14*Math.abs(Math.sin(i)),3),greens,x+(i%2?1:-1)*.98,.09,12+i*.079)
      blade.rotation.z=Math.sin(i*7)*.55
    }
    for(const side of [-1,1]){
      block(x+side*.88,13.4,.09,3.1,.39,trim,0,true)
      block(x,13.4+side*1.5,1.85,.1,.39,trim,0,true)
      for(const z of [11.9,14.9])block(x+side*.88,z,.14,.14,.57,trim)
      for(let i=0;i<5;i++){
        const px=x+side*.39,z=12.25+i*.56
        mesh(new T.DodecahedronGeometry(x<-3?.128:.219),x<-3?carrot:greens,px,.239,z)
        for(let j=0;j<4;j++){
          const a=j*1.57+i
          const leaf=mesh(new T.OctahedronGeometry(1),greens,px+.088*Math.sin(a),.385,z+.088*Math.cos(a))
          leaf.scale.set(.07,.22,.043);leaf.rotation.set(.65*Math.cos(a),0,-.65*Math.sin(a))
        }
      }
    }
  }
  // Unpickable plants have no physics. Merge the two beds by material.
  for(const o of [...scene.children])if(o instanceof T.Mesh&&(o.material===carrot||o.material===greens))crops.add(o)
  for(const mat of [carrot,greens]){
    const src=crops.children.filter((o):o is T.Mesh=>o instanceof T.Mesh&&o.material===mat)
    for(const shape of new Set(src.map(o=>o.geometry.type))){
      const group=src.filter(o=>o.geometry.type===shape)
      const geo=shape==='ConeGeometry'?new T.ConeGeometry(.035,1,3):group[0].geometry
      const draw=new T.InstancedMesh(geo,mat,group.length)
      draw.receiveShadow=true
      group.forEach((o,i)=>{
        o.updateMatrix()
        const scale=shape==='ConeGeometry'?(o.geometry as T.ConeGeometry).parameters.height:1
        draw.setMatrixAt(i,o.matrix.clone().scale(new T.Vector3(1,scale,1)))
      })
      scene.add(draw)
    }
  }
  for(const o of [...crops.children]){o.visible=false;scene.add(o)}
  scene.remove(crops)
  // The door occupies the gap between the two runs of fence.
  blockers.push(new T.Box3(new T.Vector3(-22,0,-8.32),new T.Vector3(-21.46,2,-6.68)))
  block(-23,-7.5,4,1.6,.08,dirt,-.08)
  // Silo and grain store across the yard.
  const silo = mesh(new T.CylinderGeometry(2.1, 2.3, 7.4, 22), metal, 16.5, 3.7, -10.5)
  silo.castShadow = true
  mesh(new T.CylinderGeometry(2.41,2.4,.15,28),metal,16.5,7.475,-10.5)
  for(const x of [16.14,16.86])block(x,-8.01,.082,.08,8.35,trim)
  blockers.push(new T.Box3(new T.Vector3(14.1, 0, -12.9), new T.Vector3(18.9, 7.4, -8.1)))
  occluders.push(silo)
  for (let rung = 0; rung < 21; rung++) {
    block(16.5,-8.01,.76,.096,.067,metal,.27+rung*.375)
  }
  // Grain store with a wide sliding entrance, high transom and plank canopy.
  block(17.5,3.1,6.6,.2,3.44,siding,0,true)
  block(17.5,5.5,6.6,5,.06,timber,-.04)
  for(const a of [-1,1]){
    block(17.5+a*3.2,5.5,.18,4.94,3.44,timber,0,true)
    block(17.5+a*2.18,7.9,2.15,.18,3.26,siding,0,true)
    block(17.5+a*2.27,8.07,1.96,.14,2.59,paint)
    for(const y of [.12,2.42])block(17.5+a*2.27,8.18,2,.09,.13,trim,y)
    for(let i=0;i<8;i++)block(17.5+a*(1.38+i*.255),8.16,.031,.045,2.45,timber)
    block(17.5+a*2.27,8.22,.11,.08,2.95,trim,-.2).rotation.z=a*.64
    block(17.5+a*1.63,5.55,3.78,5.78,.18,metal,3.83).rotation.z=-a*.3
  }
  block(17.5,7.9,2.39,.22,.93,trim,2.55)
  block(17.5,8.04,1.97,.1,.49,glass,2.78)
  for(const x of [17,17.5,18])block(x,8.13,.052,.09,.59,timber,2.73)
  for(const z of [3.1,7.9])for(let i=-11;i<=11;i++)block(17.5+i*.275,z,.27,.15,.13+(11-Math.abs(i))*.087,timber,3.36)
  block(17.5,8.34,6.96,.97,.12,metal,3.24).rotation.x=.12
  block(19.8, 8.6, 3.6, .85, 1.25, timber, 0, true)
  block(19.8, 8.6, 3.7, .9, .12, trim, 1.25)

  // Hay bales, barrels and a workbench around the extended yard.
  for (const [x, z, stack, turn] of [[-14.5, -9, 2, 0], [-12.6, -9, 1, 0], [7.2, 12.5, 2, .25], [9.1, 12.3, 1, -.15], [-19.45, 11.72, 2, 0], [13, 9.5, 1, .3]] as const) {
    for (let tier = 0; tier < stack; tier++) {
      const bale = block(x, z, 1.32, .8, .68, straw, tier * .68, true)
      bale.rotation.y = turn
      for (const band of [-.38, .38]) {
        const strap = block(x + Math.cos(turn) * band, z - Math.sin(turn) * band, .026, .83, .698, trim, tier * .68)
        strap.rotation.y = turn
      }
    }
  }
  for (const [x, z, radius, height] of [[-13, -3.4, .42, 1.05], [-12.1, -3.6, .36, .92], [11.8, 3.6, .44, 1.1], [-17.6, 4.2, .4, 1]]) {
    const proxy = mesh(new T.CylinderGeometry(radius, radius * .92, height, 14), paint, x, height / 2, z)
    const style = x === -13 ? 'wooden_barrels_01' : x === -12.1 ? 'wine_barrel_01' : 'barrel_03'
    props.add(style, { x, y: 0, z, size: [radius * 2, height, radius * 2], turn: x, replace: proxy })
    blockers.push(new T.Box3(new T.Vector3(x - radius, 0, z - radius), new T.Vector3(x + radius, height, z + radius)))
  }
  const bench = block(-6.8, 12.4, 3.2, .9, .12, timber, .73)
  occluders.push(bench)
  blockers.push(new T.Box3(new T.Vector3(-8.4, 0, 11.95), new T.Vector3(-5.2, .85, 12.85)))
  for (const x of [-8.23, -5.37]) {
    for (const z of [12.1, 12.7]) block(x, z, .15, .16, .73, trim)
  }
  block(-6.8, 12.4, 2.85, .56, .075, timber, .18)
  block(-6.8, 12.75, 2.85, .09, .16, trim, .57)
  block(-8.1, 12.2, .12, .1, .5, metal, .85)
  block(-8.05, 12.15, .38, .04, .05, metal, 1.18)
  block(-5.5, 12.5, .12, .1, .5, metal, .85)
  block(-5.45, 12.45, .4, .04, .05, metal, 1.18)

  // Sleeping alcove in the small cabin.
  block(-10.52,2.63,1.1,2.17,.37,timber,0,true)
  block(-10.52,2.63,1.09,2.13,.14,material(0xd0b899),.37)
  block(-10.52,2.98,1.12,1.43,.12,material(0x485a61),.51)
  block(-10.52,1.91,.86,.43,.16,material(0xe4d6ba),.51)
  block(-9.1,1.07,1.33,.06,1.13,trim,1.17)
  block(-9.1,1.12,1.2,.06,.98,glass,1.25)
  block(-9.1,1.17,.056,.06,1.05,trim,1.22)
  block(-9.1,1.17,1.2,.06,.056,trim,1.71)
  props.add('vintage_oil_lamp',{x:-7.25,z:3.4,y:.64,size:.32})
  const bedside=new T.PointLight(0xffad5f,4,4);bedside.position.set(-7.54,1.23,3.37);scene.add(bedside)
  // Yard privy, entrance faces the south track.
  for(const x of [-19.94,-18.06])block(x,-4,.13,2.12,2.48,timber,0,true)
  block(-19,-5,2,.14,2.48,timber,0,true)
  block(-19,-4,2.24,2.39,.14,trim,2.47).rotation.x=.1
  block(-19,-4,1.86,2,.05,timber)
  block(-19,-4.56,1.8,.72,.56,timber,0,true)
  mesh(new T.CylinderGeometry(.235,.235,.03,16),material(0x080705),-19,.575,-4.5)
  const seat=mesh(new T.TorusGeometry(.26,.044,6,16),trim,-19,.595,-4.5);seat.rotation.x=Math.PI/2
  block(-19.89,-3.9,.26,.38,.04,trim,.88)
  mesh(new T.CylinderGeometry(.083,.083,.15,10),material(0xe8dbc6),-19.84,1,-3.9)
  const workshopGlass=block(-16.8,10.84,1.98,.044,.32,glass,2.54)
  workshopGlass.name="workshop-glass"
  for(const x of [-17.79,-16.8,-15.81])block(x,10.88,.054,.04,.35,trim,2.53)
  // Through workshop. Keep the centre aisle clear between both doors.
  for(const x of [-19.5,-14.1]){
    block(x,8.4,.19,4.7,2.88,timber,0,true)
    for(const z of [6.1,8.4,10.7])block(x, z,.27,.25,3,trim)
    for(const y of [.22,2.48])block(x,8.4,.24,4.72,.092,trim,y)
  }
  for(const z of [6.1,10.7]){
    for(const side of [-1,1]){
      block(-16.8+side*1.94,z,1.52,.18,2.8,timber,0,true)
      block(-16.8+side*1.18,z,.14,.26,2.8,trim)
      for(let j=0;j<5;j++)block(-16.8+side*(1.34+.275*j),z,.023,.20,2.5,trim)
    }
    block(-16.8,z,5.6,.24,.31,trim,2.52)
    for(let i=-9;i<=9;i++)block(-16.8+i*.28,z,.275,.14,.2+.064*(9-Math.abs(i)),timber,2.83)
  }
  for(const side of [-1,1])block(-16.8+side*1.45,8.4,3.15,5.4,.14,metal,3.18).rotation.z=-side*.26
  for(const z of [6.32,8.4,10.43])block(-16.8,z,5.6,.16,.17,trim,2.76)

  block(-15.85,7.1,1.14,.66,.8,timber,0,true)
  for(const x of [-19.34,-14.26])for(let j=0;j<12;j++)block(x,6.35+j*.36,.08,.032,2.73,trim)
  block(-15.23,9.87,1.36,.88,2.1,trim,0,true)
  for(const s of [-1,1]){
    block(-15.23+s*.33,9.4,.63,.075,1.99,timber,.05)
    block(-15.23+s*.09,9.34,.04,.055,.27,metal,.87)
    for(let i=0;i<5;i++)block(-15.23+s*.33,9.34,.42,.045,.04,trim,1.41+i*.09)
  }
  block(-15.23,9.86,1.46,1,.09,trim,2.09)
  const workLight=new T.PointLight(0xffbf79,6,6)
  workLight.position.set(-15.85,1.42,7.1)
  scene.add(workLight)

  // Water trough, pallets and a fuel drum near the silo.
  block(14.6, -6.2, 2.3, .85, .55, metal, 0, true)
  block(14.6, -6.2, 2.1, .7, .04, new T.MeshStandardMaterial({ color: 0x24312f, roughness: .35 }), .55)
  // Detailed wooden barrel with staves, iron hoops and a plank lid.
  const drum = new T.Group()
  drum.position.set(14.2, 0, -1.4)
  scene.add(drum)
  const profile = [
    new T.Vector2(.29, 0), new T.Vector2(.4, .07), new T.Vector2(.44, .26),
    new T.Vector2(.455, .48), new T.Vector2(.43, .7), new T.Vector2(.36, .9), new T.Vector2(.31, .96),
  ]
  const drumBody = new T.Mesh(new T.LatheGeometry(profile, 20), timber)
  drumBody.castShadow = drumBody.receiveShadow = true
  drum.add(drumBody)
  for (const [y, radius] of [[.14, .435], [.3, .452], [.48, .458], [.72, .44], [.87, .375]] as const) {
    const hoop = new T.Mesh(new T.TorusGeometry(radius, .024, 6, 20), metal)
    hoop.position.y = y
    hoop.rotation.x = Math.PI / 2
    hoop.castShadow = true
    drum.add(hoop)
  }
  const lid = new T.Mesh(new T.CylinderGeometry(.32, .32, .045, 18), timber)
  lid.position.y = .985
  lid.castShadow = lid.receiveShadow = true
  drum.add(lid)
  for (let plank = -2; plank <= 2; plank++) {
    const seam = new T.Mesh(new T.BoxGeometry(.018, .012, .58), trim)
    seam.position.set(plank * .12, 1.01, 0)
    seam.rotation.y = .2
    drum.add(seam)
  }
  const bung = new T.Mesh(new T.CylinderGeometry(.05, .055, .07, 10), metal)
  bung.position.set(.16, 1.03, -.08)
  drum.add(bung)
  blockers.push(new T.Box3(new T.Vector3(13.7, 0, -1.9), new T.Vector3(14.7, 1.02, -.9)))
  occluders.push(drumBody)
  block(10.2, 6.4, .9, .6, .55, straw, 0, true)

  // Large wooden hiding crate with a hinged lid, like a cupboard you climb into.
  const crate = new T.Group()
  crate.position.set(-1.5, 0, -4.5)
  scene.add(crate)
  const crateBody = new T.Mesh(new T.BoxGeometry(1.75, 1.3, 1.45), timber)
  crateBody.position.y = .65
  crateBody.castShadow = crateBody.receiveShadow = true
  crate.add(crateBody)
  for (const [x, z] of [[-.88, -.73], [.88, -.73], [-.88, .73], [.88, .73]]) {
    const post = new T.Mesh(new T.BoxGeometry(.12, 1.36, .12), trim)
    post.position.set(x, .68, z)
    post.castShadow = true
    crate.add(post)
  }
  const crateHinge = new T.Group()
  crateHinge.position.set(0, 1.31, -.75)
  crate.add(crateHinge)
  const crateLid = new T.Mesh(new T.BoxGeometry(1.85, .09, 1.55), timber)
  crateLid.position.set(0, .05, .76)
  crateLid.castShadow = true
  crateHinge.add(crateLid)
  const handle = new T.Mesh(new T.BoxGeometry(.3, .05, .05), metal)
  handle.position.set(0, .11, 1.5)
  crateHinge.add(handle)
  blockers.push(new T.Box3(new T.Vector3(-2.45, 0, -5.3), new T.Vector3(-.55, 1.3, -3.7)))
  occluders.push(crateBody)

  scene.add(new T.HemisphereLight(0xb8d6ed, 0x645147, 1.15))
  const moon = new T.DirectionalLight(0xa5bad8, 1.5)
  moon.position.set(-14, 19, 8)
  moon.castShadow = true
  moon.shadow.camera.left = moon.shadow.camera.bottom = -27
  moon.shadow.camera.right = moon.shadow.camera.top = 27
  moon.shadow.camera.far = 60
  moon.shadow.normalBias = .025
  scene.add(moon)

  const yardLamp = new T.PointLight(0xffc99a, 26, 13, 2)
  yardLamp.position.set(12.4, 3.1, 7.5)
  scene.add(yardLamp)
  block(12.4, 7.5, .13, .13, 3.1, trim)
  for(const [x,z,h] of [[12.4,7.5,3.1],[5.2,4.8,3]]){
    block(x,z,.13,.98,.12,timber,h)
    mesh(new T.CylinderGeometry(.085,.31,.16,10),metal,x,h-.14,z+.41)
    mesh(new T.SphereGeometry(.119,8,6),bulb,x,h-.25,z+.41)
  }

  const tractorLamp = new T.PointLight(0xffd2a0, 18, 9, 2)
  tractorLamp.position.set(5.2, 3.0, 4.8)
  scene.add(tractorLamp)
  block(5.2, 4.8, .12, .12, 3.0, trim)


  const shedLamp = new T.PointLight(0xffc081, 32, 11, 2)
  shedLamp.position.set(-4.2, 2.45, -2.5)
  scene.add(shedLamp)
  block(-4.2, -2.65, .49, .25, .09, metal, 2.51)
  block(-4.2, -2.6, .29, .15, .09, bulb, 2.42)

  const porch = new T.PointLight(0xa9d6d3, 15, 7.5, 2)
  porch.position.set(-9, 2.5, 5.55)
  scene.add(porch)
  block(-9, 5.39, .3, .3, .15, glass, 2.52)

  const lampSwitch = block(-2.72, -2.61, .19, .1, .25, metal, 1.22)
  block(-2.72, -2.54, .072, .045, .1, glass, 1.295)

  const fuel = fuelProp()
  props.add('wooden_bucket_02', { x: -6.39, z: -7.99, y: .96, size: .53 })
  props.add('metal_jug', { x: -7.22, z: -8.05, y: .96, size: .46 })
  props.add('metal_jug', { x: -7.56, z: -7.87, y: .96, size: .37, turn: 1.9 })
  props.add('wicker_basket_01', { x: -1.96, z: -8.21, y: .74, size: .49 })
  props.add('small_oil_can_01', { x: -1.1, z: -8.2, y: 1.23, size: .32 })
  props.add('wooden_lantern_01', { x: -2.29, z: -8.21, y: 1.23, size: .47 })
  props.add('wooden_broom', { x: -.42, z: -5.91, y: .005, size: 1.53, turn: -Math.PI / 2 })
  props.add('compost_bag_02', { x: -7.48, z: -6.88, y: .005, size: .69, solid: true })
  dressYard(scene, props)
  const propsReady = Promise.all([furnitureReady, props.ready(), fuel.ready]).then(() => { rat=scene.getObjectByName('rural:street_rat');moon.shadow.needsUpdate = true })
  return { fuel, animateHerd, scene, blockers, occluders, moon, shedLamp, bulb, lampSwitch, propsReady, crate: { group: crate, lid: crateHinge } }
}
