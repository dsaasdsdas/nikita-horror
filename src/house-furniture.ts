import * as T from 'three'

export type FurnitureItem = {
  model: string
  x: number
  z: number
  y?: number
  rot?: number
  size: number
  solid?: boolean
}

// `basis` is the dimension the placement `size` value refers to: horizontal
// furniture is sized by footprint, upright furniture by height.
type Build = { group: T.Group, width: number, depth: number, basis: number }

const woodCanvas = (() => {
  let canvas: HTMLCanvasElement | undefined
  return () => {
    if (canvas) return canvas
    canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#6b4c34'
    ctx.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 2600; i++) {
      const x = (i * 73) % 256
      const y = (i * 131) % 256
      ctx.fillStyle = i % 3 ? 'rgba(38,22,12,.18)' : 'rgba(232,196,150,.10)'
      ctx.fillRect(x, y, 1 + (i % 3), 6 + (i % 22))
    }
    for (let x = 0; x < 256; x += 64) {
      ctx.fillStyle = 'rgba(28,16,10,.35)'
      ctx.fillRect(x, 0, 2, 256)
    }
    return canvas
  }
})()

const clothCanvas = (() => {
  let canvas: HTMLCanvasElement | undefined
  return () => {
    if (canvas) return canvas
    canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#5d5548'
    ctx.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,.12)' : 'rgba(255,244,220,.07)'
      ctx.fillRect((i * 37) % 128, (i * 61) % 128, 1, 1)
    }
    return canvas
  }
})()

function wood(repeat = 2) {
  const map = new T.CanvasTexture(woodCanvas())
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.setScalar(repeat)
  return new T.MeshStandardMaterial({ map, color: 0xa88a6a, roughness: .86 })
}

function cloth(color = 0x8b8272) {
  const map = new T.CanvasTexture(clothCanvas())
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.setScalar(2)
  return new T.MeshStandardMaterial({ map, color, roughness: .96 })
}

const darkWood = new T.MeshStandardMaterial({ color: 0x3d2a1e, roughness: .82 })
const iron = new T.MeshStandardMaterial({ color: 0x555b58, roughness: .55, metalness: .35 })
const paper = new T.MeshStandardMaterial({ color: 0xcfc5ab, roughness: .92 })
const leaf = new T.MeshStandardMaterial({ color: 0x405c3e, roughness: .95, flatShading: true })

function box(parent: T.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, mat: T.Material) {
  const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
  mesh.position.set(x, y, z)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

function cylinder(parent: T.Object3D, r: number, h: number, x: number, y: number, z: number, mat: T.Material, segments = 10) {
  const mesh = new T.Mesh(new T.CylinderGeometry(r, r, h, segments), mat)
  mesh.position.set(x, y, z)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

function table(size: number): Build {
  const group = new T.Group()
  const woodMat = wood(1.5)
  const w = size, d = size * .62
  box(group, w, .08, d, 0, .76, 0, woodMat)
  box(group, w * .9, .1, d * .86, 0, .69, 0, darkWood)
  for (const x of [-w * .43, w * .43]) {
    for (const z of [-d * .36, d * .36]) box(group, .07, .72, .07, x, .36, z, darkWood)
  }
  return { group, width: w, depth: d, basis: w }
}

function chair(): Build {
  const group = new T.Group()
  const woodMat = wood(1)
  const w = .46, d = .46
  box(group, w, .06, d, 0, .45, 0, woodMat)
  for (const x of [-w * .4, w * .4]) {
    for (const z of [-d * .4, d * .4]) box(group, .05, .45, .05, x, .225, z, darkWood)
  }
  for (const x of [-w * .4, w * .4]) box(group, .05, .62, .05, x, .78, -d * .42, darkWood)
  for (const y of [.62, .82, 1.02]) box(group, w * .84, .055, .04, 0, y, -d * .42, woodMat)
  box(group, w * .86, .04, .04, 0, .48, d * .38, darkWood)
  return { group, width: w, depth: d, basis: 1.05 }
}

function bed(): Build {
  const group = new T.Group()
  const woodMat = wood(1.2)
  const w = 1.35, d = 2.0
  box(group, w, .18, d, 0, .28, 0, woodMat)
  box(group, w * .92, .2, d * .9, 0, .43, .02, cloth(0xa79c88))
  box(group, w * .94, .07, d * .62, 0, .52, .18, cloth(0x6e6658))
  box(group, w * .5, .13, .32, 0, .53, -.68, paper)
  box(group, w, .8, .09, 0, .5, -d / 2 + .04, darkWood)
  for (const x of [-w * .45, w * .45]) {
    for (const z of [-d * .45, d * .45]) box(group, .08, .26, .08, x, .13, z, darkWood)
  }
  return { group, width: w, depth: d, basis: d }
}

function cabinet(height = 1.75, width = .95): Build {
  const group = new T.Group()
  const woodMat = wood(1.4)
  const w = width, d = .48
  box(group, w, height, d, 0, height / 2, 0, woodMat)
  box(group, w + .06, .06, d + .05, 0, height + .02, 0, darkWood)
  for (const side of [-1, 1]) {
    box(group, w * .44, height * .78, .025, side * w * .23, height * .52, d / 2 + .012, wood(1))
    box(group, w * .28, height * .34, .02, side * w * .23, height * .68, d / 2 + .03, darkWood)
    box(group, w * .28, height * .28, .02, side * w * .23, height * .3, d / 2 + .03, darkWood)
    cylinder(group, .018, .07, side * w * .06, height * .52, d / 2 + .045, iron, 8).rotation.x = Math.PI / 2
  }
  for (const x of [-w * .42, w * .42]) for (const z of [-d * .38, d * .38]) box(group, .07, .1, .07, x, .05, z, darkWood)
  return { group, width: w, depth: d, basis: height }
}

function shelf(width = 1.4, height = 1.8): Build {
  const group = new T.Group()
  const woodMat = wood(1.4)
  const w = width, d = .34
  box(group, .06, height, d, -w / 2, height / 2, 0, woodMat)
  box(group, .06, height, d, w / 2, height / 2, 0, woodMat)
  box(group, w, height, .04, 0, height / 2, -d / 2, darkWood)
  for (let i = 0; i < 4; i++) {
    const y = .18 + i * (height - .3) / 3
    box(group, w, .05, d, 0, y, 0, woodMat)
    const count = 3 + i % 3
    for (let b = 0; b < count; b++) {
      const bw = .07 + (b * 13 % 5) * .012
      const bh = .2 + (b * 7 % 4) * .035
      box(group, bw, bh, .18, -w / 2 + .12 + b * (w - .3) / count, y + bh / 2 + .025, 0, b % 3 === 0 ? cloth(0x5b4a3c) : b % 3 === 1 ? cloth(0x4b5560) : paper)
    }
  }
  return { group, width: w, depth: d, basis: height }
}

function couch(): Build {
  const group = new T.Group()
  const fabric = cloth(0x7d7668)
  const w = 1.9, d = .85
  box(group, w, .28, d, 0, .25, 0, fabric)
  box(group, w, .62, .18, 0, .62, -d / 2 + .09, fabric)
  for (const side of [-1, 1]) {
    box(group, .17, .5, d, side * (w / 2 - .085), .48, 0, fabric)
    box(group, .07, .2, .07, side * (w / 2 - .12), .1, d / 2 - .1, darkWood)
    box(group, .07, .2, .07, side * (w / 2 - .12), .1, -d / 2 + .1, darkWood)
  }
  for (let i = -1; i <= 1; i++) {
    box(group, w * .28, .13, d * .78, i * w * .3, .45, .02, cloth(0x8a8272))
    box(group, w * .25, .34, .14, i * w * .3, .66, -d / 2 + .24, cloth(0x746c5e))
  }
  return { group, width: w, depth: d, basis: w }
}

function armchair(): Build {
  const group = new T.Group()
  const fabric = cloth(0x6f685b)
  const w = .9, d = .85
  box(group, w, .3, d, 0, .26, 0, fabric)
  box(group, w, .68, .17, 0, .64, -d / 2 + .085, fabric)
  for (const side of [-1, 1]) box(group, .16, .48, d, side * (w / 2 - .08), .48, 0, fabric)
  for (const x of [-w * .38, w * .38]) for (const z of [-d * .38, d * .38]) box(group, .07, .16, .07, x, .08, z, darkWood)
  return { group, width: w, depth: d, basis: w }
}

function rug(size: number): Build {
  const group = new T.Group()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#5a4034'
  ctx.fillRect(0, 0, 128, 128)
  ctx.strokeStyle = '#8c6d54'
  ctx.lineWidth = 3
  for (let i = 8; i < 128; i += 16) {
    ctx.strokeRect(i, i, 128 - i * 2, 128 - i * 2)
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const mat = new T.MeshStandardMaterial({ map, roughness: .98 })
  const mesh = new T.Mesh(new T.PlaneGeometry(size, size * .65), mat)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = .012
  mesh.receiveShadow = true
  group.add(mesh)
  return { group, width: size, depth: size * .65, basis: size }
}

function lamp(): Build {
  const group = new T.Group()
  const base = cylinder(group, .22, .06, 0, .03, 0, iron, 12)
  base.castShadow = true
  cylinder(group, .028, 1.55, 0, .8, 0, iron, 8)
  const shade = new T.Mesh(new T.CylinderGeometry(.2, .32, .32, 12, 1, true), cloth(0xb59a70))
  shade.position.y = 1.58
  shade.castShadow = true
  group.add(shade)
  const glow = new T.Mesh(new T.SphereGeometry(.09, 8, 6), new T.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb45e, emissiveIntensity: 1.4 }))
  glow.position.y = 1.42
  group.add(glow)
  return { group, width: .6, depth: .6, basis: 1.74 }
}

function picture(): Build {
  const group = new T.Group()
  box(group, 1.0, .72, .05, 0, 0, 0, darkWood)
  const art = new T.Mesh(new T.PlaneGeometry(.84, .56), new T.MeshStandardMaterial({ color: 0x5f6350, roughness: .9 }))
  art.position.z = .03
  group.add(art)
  const hill = new T.Mesh(new T.CircleGeometry(.2, 12), new T.MeshStandardMaterial({ color: 0x3f4b3c }))
  hill.position.set(-.15, -.12, .035)
  group.add(hill)
  return { group, width: 1.0, depth: .08, basis: 1.0 }
}

function books(): Build {
  const group = new T.Group()
  for (let i = 0; i < 6; i++) {
    const w = .26 + (i % 3) * .05
    const h = .05 + (i % 2) * .02
    const mesh = box(group, w, h, .19, (i % 3) * .04 - .04, h / 2 + (i > 2 ? .08 : 0), (i % 2) * .05, i % 3 === 0 ? cloth(0x5a4638) : i % 3 === 1 ? cloth(0x46525a) : paper)
    mesh.rotation.y = (i % 4) * .08
  }
  return { group, width: .5, depth: .35, basis: .5 }
}

function cactus(): Build {
  const group = new T.Group()
  const pot = cylinder(group, .2, .28, 0, .14, 0, new T.MeshStandardMaterial({ color: 0x6b4b37, roughness: .9 }), 10)
  pot.castShadow = true
  cylinder(group, .07, .62, 0, .6, 0, leaf, 8)
  const arm = cylinder(group, .05, .3, .13, .58, 0, leaf, 8)
  arm.rotation.z = -.9
  const arm2 = cylinder(group, .045, .26, -.11, .5, 0, leaf, 8)
  arm2.rotation.z = .9
  return { group, width: .5, depth: .5, basis: .76 }
}

function build(model: string): Build {
  switch (model) {
    case 'bed_double_A': return bed()
    case 'cabinet_medium_decorated': return cabinet()
    case 'couch_pillows': return couch()
    case 'armchair_pillows': return armchair()
    case 'table_medium': return table(1.5)
    case 'table_small': return table(1.0)
    case 'chair_A': return chair()
    case 'shelf_B_large_decorated': return shelf()
    case 'rug_rectangle_A': return rug(1.6)
    case 'lamp_standing': return lamp()
    case 'pictureframe_large_A': return picture()
    case 'book_set': return books()
    case 'cactus_medium_A': return cactus()
    default: return table(1.2)
  }
}

export function placeFurniture(
  scene: T.Scene, blockers: T.Box3[], occluders: T.Mesh[], items: FurnitureItem[],
) {
  for (const item of items) {
    const { group, basis } = build(item.model)
    const scale = item.size / Math.max(basis, .01)
    group.scale.setScalar(scale)
    group.rotation.y = item.rot ?? 0
    group.position.set(item.x, item.y ?? 0, item.z)
    group.name = 'furniture:' + item.model
    group.updateMatrixWorld(true)
    scene.add(group)
    if (item.solid !== false) {
      const bounds = new T.Box3().setFromObject(group)
      bounds.expandByScalar(-.015)
      blockers.push(bounds)
    }
    group.traverse(child => {
      if (child instanceof T.Mesh) occluders.push(child)
    })
  }
  return Promise.resolve()
}
