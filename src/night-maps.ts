import {papers} from './story25'
import {routes,lanes,clearing,forestry,hides} from './forest-trails'
import {relay} from './relay'
import {board} from './forest14'
import {marine as marineSurface,tile,shopFinish,cartonLabels} from './surfaces'
import { ruralProps } from './rural'
import * as T from 'three'
import type { NightLayout } from './night-play'
import { placeFurniture } from './house-furniture'

export type WalkSurface = (x: number, z: number, height: number) => number | undefined

function createLocation(color: number, fogFar = 34) {
  const scene = new T.Scene()
  scene.background = new T.Color(color)
  scene.fog = new T.Fog(color, 5, fogFar)
  const blockers: T.Box3[] = []
  const occluders: T.Mesh[] = []
  const moon = new T.DirectionalLight(0xa7bbdc, 1.1)
  moon.position.set(-14, 18, 9)
  moon.castShadow = true
  moon.shadow.camera.left = moon.shadow.camera.bottom = -22
  moon.shadow.camera.right = moon.shadow.camera.top = 22
  moon.shadow.camera.far = 60
  moon.shadow.normalBias = .023
  scene.add(moon, new T.HemisphereLight(0xb9cfda, 0x555044, .92))

  function box(x: number, y: number, z: number, w: number, h: number, d: number, mat: T.Material, solid = false) {
    const object = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
    object.position.set(x, y, z)
    object.castShadow = object.receiveShadow = true
    scene.add(object)
    if (solid) blockers.push(new T.Box3().setFromObject(object))
    if (solid || (w > .65 && d > .65)) occluders.push(object)
    return object
  }

  function lamp(x: number, y: number, z: number, color: number, intensity: number) {
    const light = new T.PointLight(color, intensity, 11, 2)
    light.position.set(x, y, z)
    scene.add(light)
    box(x, y + .1, z, .14, .19, .14, new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .7 }))
  }
  return { scene, blockers, occluders, moon, box, lamp, propsReady: Promise.resolve() }
}

function surface(color: number, repeat = 2) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#' + color.toString(16).padStart(6, '0')
  ctx.fillRect(0, 0, 64, 64)
  for (let i = 0; i < 520; i++) {
    ctx.fillStyle = i % 2 ? '#00000019' : '#ebd4ac14'
    ctx.fillRect((i * 71) % 64, (i * 97 + Math.floor(i / 17)) % 64, 1 + i % 5, 1 + i % 2)
  }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.repeat.setScalar(repeat)
  return new T.MeshStandardMaterial({ map: texture, roughness: .93 })
}

export function createHouse() {
  const map = createLocation(0x121a1f, 44)
  const { scene, box, lamp } = map
  const wall = surface(0x55564d)
  const wood = surface(0x4b3b2e, 5)
  const trim = surface(0x382c24)
  const hall = surface(0x6b5a43)
  const counter = surface(0x7d7c72)
  const metal = surface(0x4a5150, 3)
  const upper = 3.2

  // Foundation, outer shell and ceilings.
  box(0, -.11, 0, 30.4, .2, 22.4, wood)
  for (const y of [1.6, 4.8]) {
    for (const x of [-15, 15]) box(x, y, 0, .24, 3.2, 22.24, wall, true)
    for (const z of [-11, 11]) {
      if (z < 0) box(0, y, z, 30.24, 3.2, .24, wall, true)
      else {
        box(-8.05, y, z, 14.1, 3.2, .24, wall, true)
        box(8.05, y, z, 14.1, 3.2, .24, wall, true)
      }
    }
  }
  box(0, 6.28, 0, 30.4, .25, 22.4, trim)
  // Front door frame and lintel.
  box(0, 2.95, 11, 2.3, .6, .26, trim)
  box(-1.15, 1.3, 10.96, .16, 2.6, .3, trim, true)
  box(1.15, 1.3, 10.96, .16, 2.6, .3, trim, true)

  const segZ = (x: number, z0: number, z1: number, y = 1.6, height = 3.2) =>
    box(x, y, (z0 + z1) / 2, .18, height, z1 - z0, wall, true)
  const segX = (z: number, x0: number, x1: number, y = 1.6, height = 3.2) =>
    box((x0 + x1) / 2, y, z, x1 - x0, height, .18, wall, true)

  // Ground floor partitions: central hall, six rooms and two stairwells.
  for (const x of [-2.8, 2.8]) {
    segZ(x, -10.8, -7.6)
    segZ(x, -6.2, -.2)
    segZ(x, 1.2, 6.8)
    segZ(x, 8.2, 10.8)
  }
  segX(4.8, -14.8, -13.6)
  segX(4.8, -11.4, -2.8)
  segX(4.8, 2.8, 11.4)
  segX(4.8, 13.6, 14.8)
  segX(-3.2, -14.8, -2.8)
  segX(-3.2, 2.8, 14.8)
  // Small ground-floor bathroom in the utility wing.
  segZ(-10.8, -3.2, -1.6)
  segZ(-10.8, -.4, .4)
  segX(.4, -14.8, -10.8)
  // Stairwells: one central staircase, like the Granny house.
  segZ(-1.25, -3.2, 4.8)
  segZ(1.25, -3.2, 4.8)

  // Upper floor partitions.
  for (const x of [-2.8, 2.8]) {
    segZ(x, -10.8, -7.6, 4.8)
    segZ(x, -6.2, -.2, 4.8)
    segZ(x, 1.2, 6.8, 4.8)
    segZ(x, 8.2, 10.8, 4.8)
  }
  segX(4.8, -14.8, -2.8, 4.8)
  segX(4.8, 2.8, 14.8, 4.8)
  segX(-3.2, -14.8, -2.8, 4.8)
  segX(-3.2, 2.8, 14.8, 4.8)
  segZ(6.4, -3.2, -.2, 4.8)
  segZ(6.4, 1.2, 4.8, 4.8)

  // Upper floor slabs, with an opening above the main staircase.
  const slab = (x: number, z: number, w: number, d: number) => box(x, 3.2, z, w, .2, d, wood)
  slab(-6, 0, 9.6, 21.6)
  slab(6, 0, 9.6, 21.6)
  slab(0, -7.05, 2.4, 7.5)
  slab(0, 7.85, 2.4, 5.9)
  slab(-12.8, 7.8, 4, 6)
  slab(-12.8, -7, 4, 7.6)
  slab(12.8, 7.8, 4, 6)
  slab(12.8, -7, 4, 7.6)
  slab(12.8, .8, 4, 8)

  // Main staircase in the hall, service staircase by the kitchen.
  for (let i = 0; i < 16; i++) {
    const height = (i + 1) * .2
    const z = 4.8 - (i + .5) * .5
    box(0, height / 2, z, 2.2, height, .5, hall)
  }
  for (const x of [-1.25, 1.25]) box(x, 1.7, .8, .1, 3.4, 8.2, trim)
  // Handrails.
  for (const x of [-1.16, 1.16]) {
    box(x, 2.25, -3.0, .07, .07, .6, trim)
    box(x, 2.25, 4.5, .07, .07, .6, trim)
  }

  // Granny-style landmarks: front porch, fireplace and old television.
  box(0, .04, 11.9, 6.4, .12, 2.2, wood)
  box(0, .16, 12.3, 6.4, .18, 1.4, hall)
  box(0, .28, 12.7, 6.4, .2, .8, hall)
  for (const x of [-2.9, 2.9]) box(x, 1.45, 12.4, .22, 2.9, .22, trim, true)
  box(0, 2.95, 12.4, 6.6, .18, 2.8, trim)
  box(-14.35, 1.0, 8.5, .9, 1.5, 2.3, surface(0x6b6a62), true)
  box(-14.05, 1.55, 8.5, .2, 1.0, 1.6, surface(0x1b1a18))
  box(-14.35, 2.35, 8.5, .6, 1.5, 1.4, surface(0x6b6a62))
  const ember = new T.PointLight(0xff8a3c, 8, 4.5, 2)
  ember.position.set(-13.6, .9, 8.5)
  scene.add(ember)
  box(-14.0, .62, 8.5, .3, .12, 1.1, surface(0x3a2a1e))
  box(-6.0, .5, 10.55, 1.7, .7, .5, trim, true)
  box(-6.0, 1.0, 10.62, 1.5, .85, .1, surface(0x1b2020))
  box(-6.0, 1.0, 10.56, 1.35, .7, .03, new T.MeshStandardMaterial({ color: 0x26353a, emissive: 0x14242a, emissiveIntensity: .5 }))
  const furnitureReady = placeFurniture(scene, map.blockers, map.occluders, [
    // Living room.
    { model: 'couch_pillows', x: -11.8, z: 6.2, size: 2.2 },
    { model: 'armchair_pillows', x: -8.2, z: 6.0, size: 1.4, rot: Math.PI },
    { model: 'table_medium', x: -11.6, z: 8.6, size: 1.6 },
    { model: 'chair_A', x: -12.8, z: 8.6, size: .8, rot: Math.PI / 2 },
    { model: 'chair_A', x: -10.4, z: 8.6, size: .8, rot: -Math.PI / 2 },
    { model: 'rug_rectangle_A', x: -11.6, z: 8.6, size: 3.0, solid: false },
    { model: 'lamp_standing', x: -14.2, z: 9.9, size: 1.6 },
    { model: 'shelf_B_large_decorated', x: -14.2, z: 5.2, size: 1.6, rot: Math.PI / 2 },
    { model: 'cactus_medium_A', x: -3.6, z: 10.2, size: .9 },
    { model: 'pictureframe_large_A', x: -11.6, z: 10.84, y: 1.5, size: 1.1, solid: false },
    { model: 'book_set', x: -11.6, z: 8.6, y: .8, size: .32, solid: false },
    // Kitchen.
    { model: 'table_medium', x: 8.6, z: 7.8, size: 1.8 },
    { model: 'chair_A', x: 7.4, z: 7.8, size: .8, rot: Math.PI / 2 },
    { model: 'chair_A', x: 9.8, z: 7.8, size: .8, rot: -Math.PI / 2 },
    { model: 'shelf_B_large_decorated', x: 4.0, z: 10.2, size: 1.6 },
    { model: 'cactus_medium_A', x: 13.8, z: 10.2, size: .9 },
    { model: 'pictureframe_large_A', x: 8.0, z: 10.84, y: 1.5, size: 1.0, solid: false },
    // Dining room.
    { model: 'table_medium', x: -8.6, z: -7.4, size: 2.0 },
    { model: 'chair_A', x: -10.0, z: -7.4, size: .8, rot: Math.PI / 2 },
    { model: 'chair_A', x: -7.2, z: -7.4, size: .8, rot: -Math.PI / 2 },
    { model: 'chair_A', x: -8.6, z: -8.8, size: .8 },
    { model: 'chair_A', x: -8.6, z: -6.0, size: .8, rot: Math.PI },
    { model: 'cabinet_medium_decorated', x: -13.8, z: -9.8, size: 1.1 },
    { model: 'cabinet_medium_decorated', x: -6.0, z: -9.8, size: 1.1 },
    { model: 'shelf_B_large_decorated', x: -4.2, z: -9.9, size: 1.6 },
    { model: 'rug_rectangle_A', x: -8.6, z: -7.4, size: 3.2, solid: false },
    { model: 'lamp_standing', x: -13.9, z: -4.4, size: 1.6 },
    // Workshop.
    { model: 'shelf_B_large_decorated', x: 4.6, z: -4.0, size: 1.4, rot: -Math.PI / 2 },
    { model: 'cabinet_medium_decorated', x: 13.8, z: -9.6, size: 1.1 },
    // Utility room and back hall.
    { model: 'shelf_B_large_decorated', x: -10.0, z: 3.8, size: 1.4 },
    { model: 'cabinet_medium_decorated', x: -13.9, z: 2.4, size: 1.1 },
    { model: 'shelf_B_large_decorated', x: 4.2, z: 3.6, size: 1.4 },
    { model: 'cabinet_medium_decorated', x: 9.8, z: 3.9, size: 1.0 },
    { model: 'rug_rectangle_A', x: 0, z: 7.6, size: 2.6, solid: false },
    // Master bedroom.
    { model: 'bed_double_A', x: -11.6, z: 7.6, y: 3.2, size: 2.1 },
    { model: 'cabinet_medium_decorated', x: -13.8, z: 9.8, y: 3.2, size: 1.1 },
    { model: 'cabinet_medium_decorated', x: -4.0, z: 10.0, y: 3.2, size: 1.2 },
    { model: 'rug_rectangle_A', x: -9.0, z: 7.8, y: 3.2, size: 3.0, solid: false },
    { model: 'lamp_standing', x: -14.0, z: 5.2, y: 3.2, size: 1.6 },
    { model: 'armchair_pillows', x: -6.0, z: 9.8, y: 3.2, size: 1.4, rot: Math.PI },
    // Bedroom two.
    { model: 'bed_double_A', x: -11.6, z: -7.6, y: 3.2, size: 2.1 },
    { model: 'cabinet_medium_decorated', x: -13.8, z: -9.8, y: 3.2, size: 1.1 },
    { model: 'table_small', x: -5.0, z: -9.8, y: 3.2, size: 1.3 },
    { model: 'chair_A', x: -5.0, z: -8.6, y: 3.2, size: .8, rot: Math.PI },
    { model: 'shelf_B_large_decorated', x: -4.0, z: -4.4, y: 3.2, size: 1.4 },
    // Bedroom three.
    { model: 'bed_double_A', x: 11.6, z: 7.6, y: 3.2, size: 2.1 },
    { model: 'cabinet_medium_decorated', x: 13.8, z: 9.8, y: 3.2, size: 1.1 },
    { model: 'table_small', x: 7.6, z: 9.8, y: 3.2, size: 1.3 },
    { model: 'chair_A', x: 7.6, z: 8.6, y: 3.2, size: .8, rot: Math.PI },
    { model: 'rug_rectangle_A', x: 11.0, z: 8.0, y: 3.2, size: 2.8, solid: false },
    // Study.
    { model: 'table_small', x: 7.6, z: -8.0, y: 3.2, size: 1.4 },
    { model: 'chair_A', x: 7.6, z: -6.8, y: 3.2, size: .8, rot: Math.PI },
    { model: 'shelf_B_large_decorated', x: 4.0, z: -9.9, y: 3.2, size: 1.6 },
    { model: 'cabinet_medium_decorated', x: 13.6, z: -5.0, y: 3.2, size: 1.1 },
    { model: 'rug_rectangle_A', x: 8.0, z: -7.0, y: 3.2, size: 2.8, solid: false },
    // Upper landing and laundry.
    { model: 'cabinet_medium_decorated', x: 10.1, z: 4.2, y: 3.2, size: 1.1 },
    { model: 'shelf_B_large_decorated', x: -4.0, z: -2.8, y: 3.2, size: 1.4 },
    { model: 'cactus_medium_A', x: 9.9, z: -2.7, y: 3.2, size: .8 },
  ])

  // Built-in kitchen, workshop, bathroom and laundry fixtures.
  box(14.2, .46, 7.6, .7, .92, 5.2, counter, true)
  box(14.2, .95, 7.6, .74, .07, 5.3, trim)
  box(14.1, 1.05, 5.2, .68, 2.1, .9, surface(0x8d9691), true)
  box(5.6, .5, -10.1, 4.2, .9, 1.0, trim, true)
  box(5.6, .98, -10.1, 4.3, .1, 1.05, metal)
  box(14.75, 1.1, -6.2, .12, 2.2, 2.4, surface(0x3d4343))
  box(-6.2, .5, 3.8, 1.1, 1.0, 1.0, metal, true)
  box(-4.0, .6, 3.6, .8, 1.2, .8, metal, true)
  box(-14.2, .4, -1.0, .55, .8, .65, surface(0xcfd4cb), true)
  box(-14.2, .85, -2.2, .55, .18, .8, surface(0xcfd4cb), true)
  box(-11.6, .35, -2.4, 1.9, .7, .9, surface(0xcfd4cb), true)
  box(3.6, 3.55, 3.8, 1.4, .7, .9, surface(0xcfd4cb), true)
  box(3.4, 3.6, -2.2, .55, .8, .65, surface(0xcfd4cb), true)
  box(5.8, 4.05, 1.6, .55, .18, .8, surface(0xcfd4cb), true)
  box(13.6, .55, -9.6, 1.2, 1.0, 1.0, trim, true)
  box(9.8, .55, -2.4, 1.1, 1.0, 1.1, trim, true)

  // Windows, curtains and a little exterior trim.
  const glass = new T.MeshStandardMaterial({ color: 0x8fa7a1, emissive: 0x2c4741, roughness: .35 })
  const frame = surface(0x2f2823)
  for (const [x, z, w] of [[-11.6, 10.96, 2.0], [8.0, 10.96, 1.8], [-11.6, -10.96, 2.0], [8.0, -10.96, 1.8]]) {
    box(x, 1.8, z, w, 1.2, .05, glass)
    box(x, 1.8, z + (z > 0 ? -.03 : .03), w + .18, .08, .04, frame)
    box(x, 1.8, z + (z > 0 ? -.03 : .03), .08, 1.2, .04, frame)
    box(x, 1.2, z, w + .24, .14, .14, frame)
  }
  for (const [x, z] of [[-15, 7.4], [15, 7.4], [-15, -7.4], [15, -7.4]]) {
    box(x, 1.8, z, .05, 1.2, 1.8, glass)
    box(x + (x > 0 ? -.03 : .03), 1.2, z, .14, .14, 2.0, frame)
  }
  for (const [x, z] of [[-6.4, 10.86], [6.4, 10.86], [-6.4, -10.86], [6.4, -10.86]]) {
    box(x, 2.15, z, .3, 1.9, .09, surface(0x4a3f3a))
  }

  for (const y of [2.55, 5.75]) {
    lamp(0, y, 0, 0xe8b382, 24)
    lamp(-9.4, y, 7.2, 0xe3b98c, 17)
    lamp(8.6, y, 7.4, 0xf0bd83, 18)
    lamp(-8.6, y, -7.0, 0xc9b79c, 17)
    lamp(7.4, y, -7.0, 0xb6c5b8, 15)
    lamp(-11.6, y, .8, 0xd9b38b, 14)
    lamp(10.8, y, .8, 0xd9b38b, 14)
  }
  scene.updateMatrixWorld(true)

  const surfaceAt: WalkSurface = (x, z, height) => {
    const stair = Math.abs(x) < 1.15 && z > -3.35 && z < 4.85
    if (stair) {
      const rise = Math.max(0, Math.min(upper, (4.8 - z) * .4))
      if (Math.abs(rise - height) < .3) return rise
      if (height < .24) return 0
      return undefined
    }
    if (height > 2.92) {
      if (Math.abs(x) < 1.2 && z > -3.3 && z < 4.9) return undefined
      return upper
    }
    return height < .24 ? 0 : undefined
  }

  const layout: NightLayout = {
    bounds: { minX: -14.4, maxX: 14.4, minZ: -10.8, maxZ: 10.8 },
    start: [0, 9.4], hunter: [0, -8],
    patrol: [[0, 9], [-7, 7], [7, 7], [-7, -7], [7, -7], [0, 1], [-12, -6], [12, -6],
      [0, -9, 3.2], [8, -7, 3.2], [-8, 7, 3.2]],
    supplies: [[-7.6, 9.0], [7.4, 9.0], [-5.6, -7.4], [7.2, -7.6], [-6.0, 1.6], [5.6, 1.6],
      [1.8, 6.2], [-12.6, -0.9], [-8.2, 8.4, 3.2], [8.8, 8.8, 3.2], [-8.2, -8.4, 3.2],
      [9.6, -8.8, 3.2], [8.6, 1.6, 3.2], [-5.6, 0.4, 3.2], [0, -7.0, 3.2]],
    bike: [12.0, -6.4], gate: [0, 10.6],
    upper: {
      bounds: { minX: -14.4, maxX: 14.4, minZ: -10.8, maxZ: 10.8 },
      stairs: [
        { bottom: [0, 4.8], top: [0, -3.2, 3.2] },
      ],
    },
    hiding: [
      { x: -13.8, z: 9.8, y: 3.2, face: Math.PI, label: 'шкаф в спальне' },
      { x: -13.8, z: -9.8, y: 3.2, face: 0, label: 'шкаф в детской' },
      { x: 13.8, z: 9.8, y: 3.2, face: Math.PI, label: 'шкаф в южной спальне' },
      { x: 10.1, z: 4.2, y: 3.2, face: Math.PI, label: 'шкаф на площадке' },
      { x: -13.9, z: 2.4, face: 0, label: 'шкаф в подсобке' },
      { x: -6.0, z: -9.8, face: 0, label: 'буфет в столовой' },
    ],
    extras: [
      {
        id: 'rope', itemName: 'Верёвка', item: [6.4, -4.4],
        deviceLabel: 'Спуститься по верёвке', device: [0, 9.8, 3.2],
        success: 'Никита привязал верёвку к окну и спустился со второго этажа.',
      },
      {
        id: 'garage', itemName: 'Ключ от гаража', item: [13.2, 9.2],
        deviceLabel: 'Открыть ворота гаража', device: [14.4, -6.2],
        success: 'Никита открыл гараж и вывел машину.',
      },
    ],
    keySpots: [
      [-11.6, 9.8, 3.2], [11.6, 9.8, 3.2], [-6.8, -9.6, 3.2],
      [8.8, -9.6, 3.2], [9.2, 3.4, 3.2], [-6.6, 3.6, 3.2],
    ],
    secret: {
      point: [8.6, -8.2, 3.2],
      title: 'Записка из кабинета',
      text: '«Магнуз» закрывается в три. Но холодильники не гудят уже вторую неделю. Хозяин знает больше, чем говорит. Он сам отдаёт им тех, кто заходит последним».',
    },
    hint: 'Главная дверь заперта. Ключ спрятан где-то на втором этаже.',
  }
  return { ...map, layout, surfaceAt, propsReady: furnitureReady }
}

export function createStation() {
  const map = createLocation(0x0a191e, 37)
  const { scene, box, lamp, blockers, occluders } = map
  const props = ruralProps(scene, blockers, occluders)
  const iron = surface(0x354447, 3)
  const concrete = surface(0x5e625c, 7)
  const tile = surface(0x326060, 5)
  const enamel = surface(0x843d27, 4)
  const rail = surface(0xc18939, 3)
  const dark = surface(0x18272b)
  const glass = new T.MeshStandardMaterial({ color: 0x77989a, emissive: 0x36575f })
  const strip = new T.MeshStandardMaterial({ color: 0xe9f8ed, emissive: 0xacded0 })
  const bounds = { minX: -14.5, maxX: 14.5, minZ: -11.5, maxZ: 11.5 }
  const upper = 3.2
  function pendant(x: number, y: number, z: number, color: number, power: number) {
    const ceiling = y < 3 && z < -5 ? 3 : 7.59
    const length = ceiling - y - .18
    box(x, ceiling - length / 2, z, .04, length, .04, dark)
    box(x, y + .21, z, .47, .08, .39, iron)
    lamp(x, y, z, color, power)
  }
  function sign(label: string, x: number, y: number, z: number, w: number, angle = 0, danger = false) {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 96
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = danger ? '#762415' : '#103733'
    ctx.fillRect(0, 0, 512, 96)
    ctx.strokeStyle = ctx.fillStyle = '#f2e7c9'
    ctx.lineWidth = 3
    ctx.strokeRect(6, 6, 500, 84)
    ctx.font = 'bold 51px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(label, 256, 66, 474)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    const panel = new T.Mesh(new T.PlaneGeometry(w, w * 96 / 512), new T.MeshBasicMaterial({ map }))
    panel.position.set(x, y, z)
    panel.rotation.y = angle
    scene.add(panel)
  }

  box(0, -.11, 0, 30, .22, 24, concrete)
  box(0, 7.72, 0, 30, .25, 24, iron)
  for (const side of [-1, 1]) {
    if(side<0)box(0,3.8,-11.93,30,7.6,.26,concrete,true)
    else {
      for(const x of [-7.9,7.9]){
        box(x,3.8,11.93,14.2,7.6,.26,concrete,true)
        box(x,1.17,11.76,14.2,2.34,.08,tile)
      }
      box(0,4.8,11.93,1.6,5.6,.26,concrete)
      blockers.push(new T.Box3(new T.Vector3(-.8,0,11.56),new T.Vector3(.8,2,12)))
    }
    box(side * 14.93, 3.8, 0, .26, 7.6, 24, concrete, true)
    if(side<0)box(0, 1.17, side * 11.76, 29.6, 2.34, .08, tile)
    box(side * 14.76, 1.17, 0, .08, 2.34, 23.5, tile)
    for (let z = -9; z <= 9; z += 3) {
      box(side * 14.74, 5.37, z, .1, 2.2, 2.66, glass)
      box(side * 14.67, 5.37, z, .07, 2.2, .08, iron)
      box(side * 14.67, 5.37, z, .07, .09, 2.7, iron)
    }
    for (const x of [2.4, 5.7]) {
      box(side * x, .005, 1, .085, .01, 20, rail)
      box(side * x, 6.93, 0, .33, .36, 23.6, enamel)
    }
    // Long service bays have two doorways and a blind corner for hiding.
    box(side * 11.75, 1.38, 0, .19, 2.76, 5.4, tile, true)
    box(side * 12.48, 1.38, 2.64, 1.62, 2.76, .18, tile, true)
    props.add('drawer_cabinet', { x: side * 14.15, y: 0, z: 1.4, turn: -side * Math.PI / 2, size: 1.9, solid: true })
    props.add('barrel_03', { x: side * 13.94, y: 0, z: -1.78, size: 1.04, solid: true })
    props.add('metal_stool_01', { x: side * 12.32, y: 0, z: -2.05, size: .74, solid: true })
    props.add('wooden_crate_01', { x: side * 13, y: 0, z: 10.74, size: 1.34, solid: true })
    props.add('painted_wooden_cabinet', { x: side * 13, y: upper, z: -11.18, size: 1.45, solid: true })
  }
  for (const z of [-9, -4, 1, 6, 10]) {
    box(0, 7.26, z, 29.6, .49, .28, dark)
    for (const x of [-4, 4]) box(x, 6.91, z, 2.1, .1, .17, strip)
  }
  // Three pump islands split the hall into parallel chase loops.
  for (const [i, z] of [-3.1, 1.1, 5.3].entries()) {
    box(0, .18, z, 3.8, .36, 2.08, iron, true)
    box(0, 1.01, z, 3.42, 1.34, 1.53, i === 1 ? enamel : tile, true)
    for (const side of [-1, 1]) {
      const drum = new T.Mesh(new T.CylinderGeometry(.76, .76, .41, 18), iron)
      drum.rotation.z = Math.PI / 2
      drum.position.set(side * 1.49, 1.16, z)
      scene.add(drum)
      for (let j = 0; j < 5; j++) box(side * .98, .83 + j * .13, z + .778, .78, .063, .04, dark)
    }
    const pipe = new T.Mesh(new T.CylinderGeometry(.25, .25, 5.3, 12), enamel)
    pipe.position.set(0, 4.3, z)
    scene.add(pipe)
    for (const y of [1.84, 2.32, 5.84]) box(0, y, z, .65, .12, .65, iron)
    sign('НАСОС   0' + (i + 1), 0, 1.15, z + .8, 1.04)
  }
  // Gallery and two parallel stair flights. The grid samples the same slope as the player.
  box(0, 3.1, -8.4, 29.6, .2, 6.8, iron)
  for (const [x, w] of [[0, 15.4], [-12.55, 4.5], [12.55, 4.5]]) {
    for (const h of [.48, 1]) box(x, upper + h, -5.07, w, .08, .11, rail, true)
    for (let i = 0; i <= Math.ceil(w / 1.65); i++) {
      box(x - w / 2 + w * i / Math.ceil(w / 1.65), 3.7, -5.07, .09, 1.05, .09, rail)
    }
  }
  for (const x of [-9, 9]) {
    for (let i = 0; i < 20; i++) {
      const z = 2.8 - i * .4
      box(x, .08 + i * .16, z, 2.6, .16, .4, iron)
      box(x, .15 + i * .16, z + .18, 2.6, .022, .04, rail)
    }
    for (const edge of [x - 1.3, x + 1.3]) {
      for (let i = 0; i < 8; i++) {
        const h = 1.15 + i * .4
        box(edge, h / 2, 2.5 - i, .12, h, 1, tile, true)
      }
      box(edge, 2.66, -1, .14, .12, Math.hypot(8, 3.2), rail).rotation.x = Math.atan(.4)
    }
    // Close the dead space below each flight from the lower level.
    box(x, 1.48, -5, 2.65, 2.96, .13, iron, true)
    box(x, 4.46, -11.57, 2.7, 2.56, .15, glass)
    sign('ГАЛЕРЕЯ  ↑', x, 5.14, -11.46, 2.1)
    pendant(x, 5.85, -7, 0xaaffed, 33)
    pendant(x, 3.63, 4.28, 0xffb05b, 35)
  }
  // Switchboard and shutter at opposite ends of the building.
  for (const x of [-4, -2, 0, 2, 4]) {
    box(x, 1.29, -11.37, 1.85, 2.58, .63, tile, true)
    for (const h of [1.28, 1.82]) box(x, h, -11.03, 1.36, .29, .06, dark)
    box(x + .47, 1.82, -10.98, .12, .13, .07, strip)
  }
  box(14.68, 1.6, 7.35, .15, 3.2, 4.3, iron)
  for (let i = 0; i < 15; i++) box(14.57, .2 + i * .2, 7.35, .08, .045, 4.28, dark)
  sign('ГАРАЖ  02', 14.48, 3.62, 7.35, 3.2, -Math.PI / 2, true)
  sign('ВЫХОД', 0, 2.53, 11.54, 2.3, Math.PI)
  sign('НАСОСНАЯ  № 2', 0, 5.84, -11.54, 6.2)
  box(0, 4.52, -11.68, 2.9, 2.35, .13, glass)
  sign('АВАРИЙНЫЙ СПУСК', 0, 4.09, -11.55, 2.57, 0, true)
  pendant(0, 3.98, 3.21, 0x94e3d9, 48)
  pendant(0, 2.44, -8, 0xf98045, 28)
  pendant(0, 3.32, 10.36, 0xff9358, 23)
  scene.updateMatrixWorld(true)

  const surfaceAt: WalkSurface = (x, z, height) => {
    if (Math.abs(x) > 14.8 || Math.abs(z) > 11.8) return undefined
    if (Math.abs(Math.abs(x) - 9) < 1.3 && z >= -5 && z <= 3) {
      const y = (3 - z) * .4
      return Math.abs(y - height) < .29 ? y : undefined
    }
    if (height > 2.91 && z <= -5) return upper
    return height < .24 ? 0 : undefined
  }
  const layout: NightLayout = {
    bounds, start: [3.8, 9.75], hunter: [-4, -8],
    patrol: [[-4,-8], [-12,-6], [-13,4], [-9,4.5], [-9,-7,upper], [0,-9,upper],
      [9,-7,upper], [9,5], [13,8], [4,9], [4,-7], [-4,2]],
    supplies: [[-5,6], [4,-4], [6.8,1], [-4.7,-2], [-13,-5], [13,4], [6,10],
      [-6,-8,upper], [4,-9,upper], [12,-7,upper], [-11,8], [6,-6], [-6,9]],
    bike: [-9,9.3], gate: [0,11.46],
    upper: { bounds: { ...bounds, maxZ: -5 }, stairs: [
      { bottom: [-9,3], top: [-9,-5,upper] }, { bottom: [9,3], top: [9,-5,upper] },
    ] },
    hiding: [
      { x: -12.43, z: 1.87, face: Math.PI, label: 'за перегородкой' },
      { x: 12.43, z: 1.87, face: Math.PI, label: 'за перегородкой' },
      { x: 13, z: -10.24, y: upper, face: 0, label: 'у шкафа галереи' },
    ],
    extras: [
      { id: 'rope', itemName: 'Верёвка', item: [-13, -1],
        deviceLabel: 'Спуститься по верёвке', device: [0, -11.27, upper],
        success: 'Никита выбрался через окно насосной.' },
      { id: 'garage', itemName: 'Ключ от гаража', item: [2, -9.93],
        deviceLabel: 'Открыть ворота гаража', device: [14.2, 7.35],
        success: 'Никита открыл гараж и вывел машину.' },
    ],
    keySpots: [[-11,-9,upper], [-3,-10,upper], [6,-7.2,upper]],
    secret: { point: [-5,-10.65], title: 'Журнал смены', text: 'Третий насос выключили ещё осенью. Если услышишь его гул, уходи через гараж.' },
    hint: 'Ключ от выхода на галерее. К ней ведут две жёлтые лестницы.',
  }
  return { ...map, layout, surfaceAt, propsReady: props.ready() }
}

import { sign } from './cycle'

export function createJunction(store:boolean){
  const map=createLocation(store?0x231522:0x182338,store?27:38)
  const {scene,box,lamp}=map
  const shelves=(color:number)=>new T.MeshStandardMaterial({map:tile('coat'),color:new T.Color(color).multiplyScalar(2.07),roughness:.7,metalness:.1})
  const metal=shelves(0x485259),wood=new T.MeshStandardMaterial({map:tile('wood'),roughness:.88}),cream=shelves(0xdbccab)
  const red=shelves(0x994535),teal=shelves(0x275754)
  const bounds={minX:-16,maxX:16,minZ:-13,maxZ:13}
  box(0,-.12,0,33,.24,27,store?shopFinish(false):metal).renderOrder=12
  for(const s of [-1,1]){
    box(s*16.1,1.9,0,.2,3.8,26,store?teal:metal,true)
    if(s>0)box(0,1.9,13.1,32,3.8,.2,store?wood:metal,true)
    box(s*8.4,1.9,-13.1,15.2,3.8,.2,store?wood:metal,true)
  }
  box(0,2.9,-13.1,1.6,1.8,.2,metal)
  map.blockers.push(new T.Box3(new T.Vector3(-.8,0,-13.2),new T.Vector3(.8,2,-12.45)))
  for(const x of [-.88,.88])box(x,1,-12.7,.16,2,.83,metal,true)
  box(0,-.08,-16,2,.16,6,metal)
  const glow=new T.MeshBasicMaterial({color:store?0xffefa4:0xff8a4c})
  const layout:NightLayout={
    bounds,start:[0,10],hunter:[-12,-9],
    patrol:store?[[-12,-9],[0,-9],[13,-7],[12,7],[1,7],[1,-3],[-5,-3],[-5,6.6],[-13,7]]:
      [[-12,-9],[-6,-9],[0,-5],[6,-8],[13,-8],[13,7],[6,9],[0,6],[-7,6],[-13,7]],
    supplies:[[2,9],[-13,5],[13,-4],[-4,-8]],bike:[0,0],gate:[0,-12.35],
    hiding:store?[{x:-12,z:2.72,face:0,label:'в шкафу'},{x:7,z:5.22,face:0,label:'в шкафу'}]:
      [{x:-7,z:-3,face:Math.PI,label:'за вагоном'},{x:7,z:3,face:0,label:'за вагоном'}],
    quest:store?[
      {id:'battery',itemName:'Батарея кассы',item:[-13,-8],deviceLabel:'Включить кассу',device:[10,9.63],success:'Чек напечатан.',hint:'Батарея у дальнего левого угла. Касса справа у входа.'},
      {id:'pass',itemName:'Ключ смены',item:[12,-9],deviceLabel:'Открыть служебную дверь',device:[0,-12.35],success:'Дверь открылась. За ней снова ночь.',hint:'Ключ за правыми стеллажами. Выход под зелёной вывеской.'}
    ]:[
      {id:'battery',itemName:'Аккумулятор',item:[-13,-8],deviceLabel:'Подать ток на стрелку',device:[0,-8.53],success:'Стрелка переведена.',hint:'Батарея слева за вагоном. Щит под часами.'},
      {id:'train',itemName:'Ключ машиниста',item:[13,7],deviceLabel:'Запустить дрезину',device:[9,-4.43],success:'Дрезина увезла Никиту с разъезда.',hint:'Ключ справа у южной стены. Дрезина на правом пути.'}
    ],
    extras:store?[]:[{id:'service',itemName:'Ключ тоннеля',item:[-12,9],device:[0,-12.35],deviceLabel:'Войти в тоннель',success:'В темноте слышен последний поезд.'}],
    secret:store?undefined:{point:[3,7],title:'График движения',text:'03:00. Состав исчез в тоннеле. Запасной ключ оставил у левой стены со стороны входа.'},
    hint:store?'Включите кассу и откройте служебную дверь.':'Ищите ключ тоннеля у входа слева или запустите дрезину.'
  }
  sign(scene,store?'ВЫХОД':'ТОННЕЛЬ',0,2.52,-12.36,3,'#89ffcb')
  if(store){
    const black=new T.MeshLambertMaterial({color:0x151d21})
    const amber=new T.MeshBasicMaterial({color:0xff9f51})
    const cold=new T.MeshBasicMaterial({color:0x88cdca})
    const labels=cartonLabels()
    box(0,4.12,0,32,.24,26,shopFinish(true))
    for(const z of [-10,-3,4,11]){
      box(0,3.88,z,32,.22,.21,black)
      for(const x of [-11,0,11]){
        box(x,3.68,z,2.4,.21,.56,metal)
        box(x,3.562,z,2.23,.035,.43,z===4?amber:cold)
      }
    }
    // Stacked drinks in the windows. The shelves share two instanced draws.
    const cans=new T.InstancedMesh(new T.CylinderGeometry(.104,.104,.323,10),new T.MeshStandardMaterial({roughness:.36,metalness:.48}),144)
    const rims=new T.InstancedMesh(new T.CylinderGeometry(.107,.107,.021,10),new T.MeshStandardMaterial({color:0xc2bda5,roughness:.32,metalness:.6}),144)
    const canPose=new T.Matrix4()
    for(let i=0;i<144;i++){
      const x=3.92+(i%36)*.296,y=.58+Math.floor(i/36)*.465
      cans.setMatrixAt(i,canPose.makeTranslation(x,y,-11.876))
      rims.setMatrixAt(i,canPose.makeTranslation(x,y+.153,-11.876))
      cans.setColorAt(i,new T.Color([0xbc4622,0xe29d28,0x337984,0x9c2c24][Math.floor(i/9)%4]))
    }
    scene.add(cans,rims)
    for(let j=0;j<4;j++)box(9.1,.397+j*.465,-11.852,11.02,.04,.32,metal)
    // Rear cold cases
    for(const side of [-1,1]){
      const x=side*9
      box(x,1.35,-12.49,12,2.7,.94,black,true)
      box(x,2.54,-11.99,12,.25,.13,teal)
      sign(scene,side<0?'ЗАМОРОЗКА':'НАПИТКИ',x,2.53,-11.91,2.45)
      for(let j=0;j<8;j++){
        const u=x-5.23+1.49*j
        box(u,1.28,-11.99,1.39,2.15,.06,teal)
        box(u+.54,1.23,-11.9,.05,.69,.07,metal)
        box(u,2.28,-11.94,1.27,.035,.04,cold)
      }
      for(const z of [-7,6]){
        box(15.62*side,1.42,z,.73,2.84,8,wood,true)
        for(let i=0;i<5;i++)box(15.23*side,.22+.56*i,z,.22,.08,8,black)
      }
    }
    // Two offset rows and a transverse bakery island.
    let section=0
    const aisles=['КОФЕ','КРУПЫ','КОНСЕРВЫ','ЧАЙ','СОКИ','СЛАДОСТИ']
    for(const [x,z] of [[-9,-4.6],[-7,3.7],[-2.4,-3],[3.3,2],[8,-4.2],[11,3.8]]){
      box(x,1,z,1.42,2,4.36,wood,true)
      for(let r=0;r<4;r++){
        const y=.18+.49*r
        box(x,y,z,1.67,.075,4.42,black)
        for(let k=0;k<8;k++){
          if((section*13+k*7+r)%9===0)continue
          const h=.23+.065*((r+k)%3)
          box(x,y+.04+h/2,z-1.87+k*.53,1.52,h,.455,labels[(k+r+section)%4])
        }
      }
      box(x,1.07,z+2.2,1.66,2.14,.11,section%2?red:teal)
      sign(scene,aisles[section],x,1.92,z+2.27,1.58)
      sign(scene,'0'+(section+1),x,.86,z+2.27,.74,'#ffc079')
      if([0,3,5].includes(section)){
        box(x,1.36,z+2.28,.75,.46,.18,black)
        box(x,1.29,z+2.38,.54,.04,.02,amber)
        sign(scene,'ЧЕК  0'+(section+1),x,1.44,z+2.39,.65,'#ffb363')
      }
      section++
    }
    box(-3.9,.46,8.2,4.6,.92,1.45,wood,true)
    box(-3.9,.95,8.2,4.76,.11,1.55,black)
    for(let i=0;i<18;i++){
      const loaf=new T.Mesh(new T.DodecahedronGeometry(.19),i%2?wood:cream)
      loaf.scale.set(1,.7,1.53);loaf.position.set(-5.75+i%9*.45,1.14,7.88+Math.floor(i/9)*.64);scene.add(loaf)
    }
    sign(scene,'ПЕКАРНЯ',-3.9,.55,8.945,2)
    for(const [x,z] of [[-12,2],[7,4.5]]){
      box(x,1.15,z,1.59,2.3,.96,black,true)
      for(const s of [-1,1]){
        box(x+s*.38,1.15,z+.5,.735,2.22,.075,teal)
        for(let k=0;k<5;k++)box(x+s*.38,1.46+k*.096,z+.55,.52,.044,.035,black)
        box(x+s*.09,1,z+.58,.052,.28,.09,metal)
      }
      sign(scene,'ШКАФ',x,2.08,z+.55,1.21)
    }
    for(const x of [6.8,10]){
      box(x,.49,9,2.67,.98,1.26,red,true)
      box(x,1,9,2.8,.1,1.32,black)
      box(x,1.26,9,.69,.43,.42,metal)
      box(x,1.31,9.23,.57,.23,.04,black)
      box(x+.823,1.1,9.27,.45,.12,.43,metal)
      for(let j=0;j<12;j++)box(x+.679+j%4*.097,1.172,9.159+Math.floor(j/4)*.109,.078,.04,.077,j===11?red:black)
      const roll=new T.Mesh(new T.CylinderGeometry(.132,.132,.276,14),cream)
      roll.rotation.z=Math.PI/2;roll.position.set(x-.706,1.17,8.94);scene.add(roll)
      box(x-.706,1.06,9.37,.244,.017,.644,cream)
      box(x-.706,.871,9.68,.244,.386,.017,cream)
      for(let j=0;j<6;j++)box(x-.706,.986-j*.048,9.693,j===5?.078:.189,.011,.008,black)
      sign(scene,x===10?'03 : 00':'ЗАКРЫТО',x,1.31,9.26,.55,'#8de4c8')
      sign(scene,x===10?'КАССА  03':'КАССА  02',x,.63,9.65,1.79)
    }
    box(0,3.13,-12.88,5.9,.84,.21,red)
    sign(scene,'М А Г Н У З',0,3.18,-12.75,4.4,'#ffb171').name='store-sign'
    lamp(-9,3.32,-8,0xff7055,25);lamp(9,3.34,9,0xffbf89,31)
    lamp(-3,3.35,5,0x93dfff,21)
  }else{
    for(const x of [-9,9]){
      for(let z=-12;z<=12;z++)box(x,.024,z,2.6,.048,.22,wood)
      for(const s of [-1,1])box(x+s*.78,.065,0,.1,.09,26,metal)
      const z=x<0?-1:2
      box(x,1.62,z,3,2.72,10,x<0?red:teal,true)
      box(x,3.08,z,3.18,.23,10,metal)
      for(const s of [-1,1]){
        box(x+s*1.52,1.3,z,.06,.22,10,cream)
        for(let j=-4;j<=4;j+=2){
          box(x+s*1.52,2.14,z+j,.06,.86,1.47,metal)
          box(x+s*1.56,2.14,z+j,.04,.68,1.28,j===2?glow:surface(0x14202b))
        }
      }
      sign(scene,x<0?'ПУТЬ  1':'ПУТЬ  2',x,2,z+5.02,2)
      lamp(x*.68,3.3,z,0xffb76b,36)
    }
    for(const s of [-1,1]){
      for(let j=-3;j<=3;j++){
        box(s*15.8,2,j*4,.3,4,.23,metal)
        box(s*15.8,2.8,j*4+1.7,.1,1.1,2.9,teal)
      }
      for(const z of [-8,0,8]){
        box(0,3.8,z,8.7,.21,.23,wood)
        box(s*1.7,3.59,z,.1,.08,2,glow)
      }
      for(const z of [-4,2]){
        box(s*2.25,.4,z,.76,.14,2.44,wood,true)
        for(const offset of [-1,1])box(s*2.25,.18,z+offset,.63,.36,.15,metal)
        box(s*2.55,.76,z,.15,.57,2.44,wood)
      }
      box(s*5,.01,0,.14,.02,26,cream)
    }
    box(0,3.95,0,9,.23,21,metal)
    for(const x of [-4,4])for(const z of [-7,0,7])box(x,2,z,.24,4,.24,wood,true)
    for(const x of [-1.9,1.9])box(x,3.67,4,.036,.49,.036,metal)
    sign(scene,'РАЗЪЕЗД   03',0,3.22,4,5)
    box(0,1,-9,1.3,2,.75,teal,true)
    sign(scene,'03 : 00',0,1.65,-8.6,1.28)
    for(const s of [-1,1])box(s*.28,1,-8.59,.18,.22,.11,s>0?red:glow)
    box(9,.51,-6,2.6,.77,3,red,true);box(9,1.18,-6.8,2.3,.57,.72,wood)
    for(const x of [8,10]){
      box(x,1.48,-7,.11,2,.11,metal)
      box(x,.65,-4.46,.3,.28,.09,glow)
    }
    box(9,2.5,-6,2.6,.12,3,red);sign(scene,'ДРЕЗИНА',9,2.32,-4.47,1.8)
    lamp(9,2,-4,0xff6345,18)
    // Passenger information and a signal wired to the switch cabinet.
    box(2.24,.82,6,.12,1.64,.12,metal,true)
    box(2.24,1.55,6,2.1,1.17,.16,wood,true)
    sign(scene,'ОТПРАВЛЕНИЕ',2.24,1.89,6.1,1.88,'#f8cb7c')
    sign(scene,'03:00   ПУТЬ 2',2.24,1.52,6.1,1.88)
    sign(scene,'ДРЕЗИНА   →',2.24,1.15,6.1,1.88,'#98d5c6')
    const signal=box(9,2.88,-4.76,.36,.36,.16,new T.MeshBasicMaterial({color:0x55ff95}))
    signal.name='platform-signal';signal.visible=false
    box(9,2.87,-4.89,.52,.57,.09,metal)
    box(9,2.88,-4.83,.34,.34,.08,new T.MeshBasicMaterial({color:0xe9432e}))
    const soot=surface(0x1d2124)
    for(const side of [-1,1]){
      const x=side*9,z=side<0?-1:2
      for(const axle of [-3.6,-2.58,2.58,3.6])for(const offset of [-1,1]){
        const wheel=new T.Mesh(new T.CylinderGeometry(.31,.31,.18,12),soot)
        wheel.rotation.z=Math.PI/2;wheel.position.set(x+offset*.85,.35,z+axle);scene.add(wheel)
      }
      for(const end of [-1,1]){
        box(x,1.47,z+5.025*end,1.07,2.25,.04,metal)
        box(x,1.92,z+5.055*end,.81,.82,.035,soot)
        for(const offset of [-1,1])box(x+offset*1.14,.86,z+5.03*end,.19,.19,.066,glow)
      }
      for(let j=0;j<13;j++)box(side*4.68,.016,-12+j*2,.24,.02,1.14,cream)
      for(let j=0;j<6;j++){
        const z=-9+j*3.6
        box(side*1.64,3.71,z,.28,.17,1.78,metal)
        box(side*1.64,3.6,z,.17,.05,1.65,glow)
      }
    }
    lamp(1.7,3.2,6,0xffc880,17)
  }
  scene.updateMatrixWorld(true)
  lamp(0,3,-10,0x6fffdb,23)
  return {...map,layout,surfaceAt:undefined}
}

export function coast(){
 const map=createLocation(0x182940,42)
 const {scene,box,blockers,lamp}=map
 const props=ruralProps(scene,blockers,map.occluders)
 const wood=marineSurface(0x694330),tar=marineSurface(0x253539),paint=marineSurface(0xac3520),ivory=marineSurface(0xf3dbab),brass=marineSurface(0xe49e39)
 const glow=new T.MeshBasicMaterial({color:0xffce81})
 const shape=(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,parent:T.Object3D=scene)=>{
   const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
 }
 const drum=(x:number,y:number,z:number,r:number,b:number,h:number,m:T.Material)=>shape(new T.CylinderGeometry(r,b,h,14),m,x,y,z)
 const bound=(x:number,z:number,w:number,d:number,h=3)=>blockers.push(new T.Box3(new T.Vector3(x-w/2,-1,z-d/2),new T.Vector3(x+w/2,h,z+d/2)))
 box(0,-.23,6,54,.43,30,marineSurface(0x887055)).userData.terrain=true
 const sea=new T.MeshBasicMaterial({map:tile("sea",11,5),vertexColors:true})
 const water=shape(new T.PlaneGeometry(180,48,88,36),sea,0,-.31,-31)
 water.rotation.x=-Math.PI/2
 const glitter={value:0},sweep={value:0}
 if(!matchMedia('(pointer:coarse)').matches)sea.onBeforeCompile=shader=>{
   shader.uniforms.seaTime=glitter;shader.uniforms.beacon=sweep
   shader.vertexShader='varying vec3 seaP;\n'+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nseaP=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 seaP; uniform float seaTime,beacon;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
     vec3 toEye=normalize(cameraPosition-seaP);
     vec3 n=normalize(vec3(.09*sin(seaP.x*1.9+seaTime)+.035*cos(seaP.z*9.),1.,.115*sin(seaP.z*3.1-seaTime*1.84)+.045*cos(seaP.x*6.+seaTime)));
     vec3 reflected=reflect(-toEye,n);
     float fresnel=pow(1.-clamp(dot(toEye,n),0.,1.),4.);
     float lunar=pow(max(0.,dot(reflected,normalize(vec3(6.,9.,-19.)-seaP))),38.);
     vec3 lightDir=normalize(vec3(-12.,11.8,-6.)-seaP);
     float arc=pow(max(0.,dot(-normalize(lightDir.xz),vec2(sin(seaTime*.87),cos(seaTime*.87)))),48.);
     outgoingLight=mix(outgoingLight,vec3(.039,.101,.132),.58*fresnel)+vec3(.86,.91,1.)*.62*lunar;
     outgoingLight+=vec3(1.,.72,.34)*beacon*arc*(.26+pow(max(0.,dot(lightDir,reflected)),14.));
     #include <opaque_fragment>
   `)
 }
 const pos=water.geometry.getAttribute('position')
 const ripple=new T.BufferAttribute(new Float32Array(pos.count*3),3).setUsage(T.DynamicDrawUsage)
 water.geometry.setAttribute('color',ripple)
 function fence(x:number,z:number,length:number,side=false){
  bound(x,z,side?.22:length,side?length:.22,1.32)
  for(let j=0;j<=length;j+=2)box(x+(side?0:j-length/2),.73,z+(side?j-length/2:0),.18,1.46,.18,wood)
  for(const y of [.4,.95,1.25])box(x,y,z,side?.11:length,.137,side?length:.11,wood)
 }
 fence(0,16,48)
 for(const s of [-1,1]){
  fence(24*s,4,26,true)
  bound(s*12.9,-13,22.2,8)
  fence(s*12.9,-8.92,22.2)
  for(let i=0;i<5;i++){
   const x=s*(2.2+i*3.9)

   props.add('namaqualand_boulder_0'+(2+i%2),{x,z:-10.5-i%2,y:-.54,size:1.75+i*.29,turn:i})
  }
 }
 bound(0,-15,4,1)
 for(let i=0;i<15;i++)box(0,.03,-9.1-i*.38,3.55,.09,.364,wood)
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const z=-9.2-i*1.65
  drum(1.62*s,.55,z,.11,.14,1.15,wood)
  if(i<3)box(1.62*s,.88,z-.825,.08,.08,1.66,ivory)
  if(i===3)drum(1.62*s,1.2,z,.135,.135,.19,glow)
 }
 // Lighthouse, open battery cradle and insulators.
 // Diffuse, weathered masonry. Keep PBR on the brass hardware and painted steel.
 const bands=[ivory,paint].map(m=>new T.MeshLambertMaterial({color:m.color,map:m.map}))
 for(let i=0;i<5;i++)map.occluders.push(drum(-12,1.1+2.2*i,-6,2.1-.19*(i+1),2.1-.19*i,2.2,bands[i%2]))
 bound(-12,-6,4,4,11)
 for(let i=0;i<4;i++)box(-12,2.3+i*2.35,-4.06-.2*i,.46,.74,.1,tar)
 drum(-12,11,-6,1.72,1.72,.24,tar)
 drum(-12,13,-6,.12,1.6,1.02,paint)
 const lens=drum(-12,11.8,-6,1,1,1.37,tar)
 for(let i=0;i<10;i++){
   const a=i*Math.PI/5
   drum(-12+Math.sin(a)*1.57,11.51,-6+Math.cos(a)*1.57,.034,.045,.93,tar)
   drum(-12+Math.sin(a)*1.02,11.8,-6+Math.cos(a)*1.02,.043,.047,1.4,tar)
 }
 for(const y of [11.52,11.98])shape(new T.TorusGeometry(1.57,.034,6,30),ivory,-12,y,-6).rotation.x=Math.PI/2
 const ray=new T.Group();scene.add(ray);ray.position.set(-12,11.8,-6)
 const beam=shape(new T.CylinderGeometry(3,.28,26,24,1,true),new T.MeshBasicMaterial({color:0xffedac,transparent:true,opacity:.16,side:T.DoubleSide,depthWrite:false}),0,-2,13,ray)
 beam.rotation.x=1.73
 box(-12,.41,-3.22,1.47,.82,.83,tar,true)
 for(const x of [-12.55,-11.45]){
  drum(x,1,-3.24,.083,.12,.43,brass)
  for(let i=0;i<3;i++)drum(x,.92+i*.11,-3.24,.145,.145,.05,ivory)
 }
 const installed=box(-12,1,-3.18,.79,.37,.45,paint)
 box(-12,1.78,-3.84,2.2,.49,.16,tar)
 for(const x of [-12.78,-11.22])box(x,1.78,-4.1,.08,.15,.52,wood)
 box(-11,2.43,-3.67,.09,.09,1.03,tar)
 box(-11,2.36,-3.2,.23,.08,.23,tar)
 sign(scene,'МАЯК  /  12 В',-12,1.78,-3.74,2.15)
 lamp(-11,2.22,-3.2,0xff963c,9)
 box(5,.83,-1.6,1.8,.1,.76,wood,true)
 for(const x of [4.25,5.75])for(const z of [-1.85,-1.35])box(x,.4,z,.1,.8,.1,wood,true)
 // Brass fog bell suspended between two uprights
 for(const x of [10.82,13.18])box(x,1.65,-5,.21,3.3,.22,wood,true)
 box(12,3.2,-5,3.18,.25,.29,wood)
 sign(scene,'ТУМАННЫЙ КОЛОКОЛ',12,3.21,-4.82,2.85)
 const bell=new T.Group();scene.add(bell);bell.position.set(12,3,-5)
 shape(new T.CylinderGeometry(.13,.14,.54,8),tar,0,-.2,0,bell)
 const profile=[[.1,0],[.31,-.07],[.36,-.18],[.4,-.48],[.5,-.69],[.65,-.79],[.65,-.85],[.59,-.84],[.45,-.69],[.35,-.49],[.25,-.11],[.1,0]]
 shape(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24),brass,0,-.4,0,bell)
 for(const [h,r] of [[-.61,.369],[-1.08,.51]])shape(new T.TorusGeometry(r,.024,5,24),brass,0,h,0,bell).rotation.x=Math.PI/2
 shape(new T.CylinderGeometry(.68,.72,.11,14),brass,0,-1.23,0,bell)
 shape(new T.SphereGeometry(.15,10,7),tar,0,-1.42,0,bell)
 const cord=shape(new T.CylinderGeometry(.032,.032,1.28,7),ivory,0,-2,0,bell)
 box(13.13,2.76,-4.77,.33,.1,.76,wood)
 box(13,2.67,-4.5,.08,.19,.08,tar)
 box(13,2.64,-4.5,.24,.06,.24,tar)
 lamp(13,2.5,-4.5,0xffbd63,8)
 // Fishing sheds on staggered slipways. Open fronts and side aisles.
 for(const [x,z,s] of [[-8,5,1],[9,9,-1],[5,-2,1]]){
  const siding=s>0?paint:tar
  box(x,1.43,z-1.82,5.64,2.86,.18,siding,true)
  box(x+2.72*s,1.43,z,.2,2.86,3.65,siding,true)
  for(const a of [-1,1]){
   box(x+2.68*a,1.44,z+1.66,.19,2.88,.18,wood,true)
   box(x+1.55*a,3.37,z,3.38,.17,4.55,tar).rotation.z=-a*.37
   box(x+1.55*a,3.33,z+2.29,3.38,.2,.08,ivory).rotation.z=-a*.37
  }
  box(x,2.78,z+1.68,5.69,.2,.19,wood)
  for(let i=0;i<11;i++)box(x-2.5+.5*i,1.39,z-1.82,.055,2.78,.26,wood)
  sign(scene,x<0?'ЭЛЕКТРИК':z<0?'СЕТИ':'ЛОДОЧНАЯ',x,2.66,z+1.8,2.43)
  const bx=x+1.67*s,bz=z-.96
  box(bx,.38,bz,1.18,.76,.81,wood,true)
  box(bx,.8,bz,1.25,.08,.88,tar)
  props.add(x<0?'red-metal-toolbox':z<0?'fishing-reel':'low-poly-camping-lantern',{x:bx,y:.84,z:bz,size:x<0?.65:.33})
  if(x<0){
    box(-8,1.42,3.55,.91,.93,.29,tar,true)
    box(-8,1.42,3.72,.63,.54,.08,ivory)
    box(-8,1.42,3.81,.18,.34,.15,paint)
    sign(scene,'12 В',-8,1.79,3.735,.56)
  }else if(z<0){
    props.add('ship-anchor',{x:3.37,z:-2.89,y:0,size:1.04,solid:true})
  }else{
    box(10.73,.34,8.05,1.1,.68,.85,wood,true)
    box(10.73,.86,7.68,1.1,.36,.1,wood)
    box(10.73,.78,8.43,1.1,.2,.08,wood)
  }
  const ring=shape(new T.TorusGeometry(.38,.095,6,20),paint,x+2.65,1.69,z+1.82)
  for(let i=0;i<4;i++)shape(new T.TorusGeometry(.38,.103,6,4,.4),ivory,0,0,0,ring).rotation.z=i*Math.PI/2
 }
 const pine=new T.MeshLambertMaterial({color:0x193631})
 const trunks=new T.InstancedMesh(new T.CylinderGeometry(.11,.21,3,8),wood,32)
 const crowns=new T.InstancedMesh(new T.DodecahedronGeometry(1),pine,96)
 trunks.count=32;crowns.count=96;trunks.userData.fullCount=32;crowns.userData.fullCount=96;trunks.userData.trees=crowns.userData.trees=true
 scene.add(trunks,crowns)
 for(let i=0;i<32;i++){
  const x=i<32?(i%2?25:-25):-18+(i-32)*2,z=i<32?Math.floor(i/2)*1.58-7:18
  const h=4.4+Math.sin(i*17)*1.32
  trunks.setMatrixAt(i,new T.Matrix4().makeTranslation(x,1.5,z))
  for(let j=0;j<3;j++)crowns.setMatrixAt(i*3+j,new T.Matrix4().makeTranslation(x+Math.sin(j*3+i)*.76,2.8+j*.66+h*.12,z+Math.cos(j*2+i)*.72).scale(new T.Vector3().setScalar(1.48-j*.13)))
 }
 const rust=marineSurface(0x72332b),marine=marineSurface(0x365966)
 for(const [x,z] of [[19,-4],[-19,2],[17,11],[-18.5,11]]){
   const m=x>0?marine:rust
   if(z===11){
     for(const side of [-1,1]){
       box(x,1.24,z+side*1.22,6,2.48,.13,m,true)
       box(x,2.48,z+side*1.24,6.12,.13,.18,tar)
       for(let r=0;r<20;r++)box(x-2.85+r*.3,1.21,z+side*1.31,.08,2.42,.09,m)
     }
     box(x,2.55,z,6,.14,2.58,tar,true)
     box(x,.008,z,6,.016,2.4,tar)
     props.add('wooden-shipping-pallet',{x:x-.85,z:z+.77,y:.016,size:[1.32,.14,.56],solid:true})
     props.add('cardboard_box_01',{x:x-.95,z:z+.78,y:.156,size:.48})
     props.add('wooden_bucket_02',{x:x+1.55,z:z-.85,y:.016,size:.46,solid:true})
     continue
   }
   box(x,1.28,z,6,2.56,2.48,m,true)
   for(let j=0;j<23;j++)box(x-2.85+j*.26,1.28,z,.108,2.49,2.57,m)
   for(const a of [-1,1]){
    box(x,1.28+a*1.22,z,6.14,.14,2.66,tar)
    box(x+a*2.9,1.28,z,.14,2.58,2.68,tar)
    for(const b of [-1,1]){
      box(x+a*3.03,1.25,z+b*.57,.07,2.29,1.08,m)
      box(x+a*3.09,1.25,z+b*.44,.054,2.18,.065,ivory)
    }
   }
   sign(scene,x===-19?'КОНТЕЙНЕР  03':'БК   •   '+Math.abs(x)+'  /  40',x,1.72,z+1.35,2.22)
 }
 props.scatter('fern_02',Array.from({length:52},(_,i)=>[(i%2?1:-1)*(21+Math.sin(i)*2),-7+i*.42,.65+Math.sin(i)*.27,i]))
 props.scatter('shrub_03',Array.from({length:34},(_,i)=>[i*1.32-22,14.7,.8+Math.sin(i)*.28,i]))
 // The landward side of the port.
 const field=new T.MeshLambertMaterial({color:0x626137})
 box(0,-.19,40,190,.27,99,field)
 box(0,-.65,-41,190,.32,78,marineSurface(0x193e54))
 const ridge=new T.Group();scene.add(ridge);ridge.name='ridge'
 const rock=new T.MeshBasicMaterial({color:0x2a3749,fog:false}),snow=new T.MeshBasicMaterial({color:0x8c9eb2,fog:false})
 for(let i=-6;i<=6;i++){
   const h=7+4*Math.cos(i*3.35)+2*Math.sin(i*7)
   const x=i*6
   shape(new T.ConeGeometry(7,h,7),rock,x,h/2-1,0,ridge)
   shape(new T.ConeGeometry(2.16,h*.3,7),snow,x,h*.85-.98,0,ridge)
 }
 for(let i=0;i<34;i++)box(i*1.5-25,.015,24,1.25,.1,12,field)
 for(const [x,z] of [[-5,-3],[14,2],[-14,7],[3,6]]){
   props.add('wooden_barrels_01',{x,z,y:0,size:.98,solid:true})
 }
 props.add('pallet-jack',{x:17,z:6,y:0,size:1.48,solid:true})
 box(-19,1.17,3.4,.74,.48,.12,wood)
 sign(scene,'ЖУРНАЛ',-19,1.17,3.48,.7)
 // Keeper's house. Door faces the sea.
 for(const x of [-13,-7])box(x,1.55,12,.18,3.1,5,wood,true)
 box(-10,1.55,14.5,6.1,3.1,.18,wood,true)
 for(const side of [-1,1]){
   const center=-10+side*1.98
   box(center,.52,9.5,2.04,1.04,.18,wood,true)
   box(center,2.71,9.5,2.04,.78,.18,wood,true)
   for(const edge of [-1,1])box(center+edge*.91,1.68,9.5,.22,1.28,.18,wood,true)
   box(center,1.04,9.5,1.8,.1,.36,wood,true)
   box(-10+side*1.57,3.62,12,3.45,.18,5.6,tar).rotation.z=-side*.35

   box(-10+side*1.97,1.72,9.32,.07,1.14,.08,wood)
   box(-10+side*1.97,1.72,9.32,1.24,.07,.08,wood)
 }
 for(let i=0;i<10;i++)for(const z of [9.5,14.5])box(-10,3.1+i*.11,z,6.1-i*.59,.12,.18,wood)
 box(-10,2.76,9.5,2,.66,.2,wood)
 box(-10,.009,12,6,.018,5,wood)
 box(-7.97,.26,12.86,1.39,.52,2.46,wood,true)
 box(-7.97,.6,12.86,1.36,.16,2.43,ivory)
 box(-7.97,.73,12.54,1.4,.14,1.71,marine)
 box(-7.97,.77,13.75,.9,.18,.4,ivory)
 box(-12.2,.84,12.5,1.04,.12,1.97,wood,true)
 for(const x of [-12.56,-11.84])for(const z of [11.71,13.29])box(x,.41,z,.09,.82,.09,wood,true)
 props.add('vintage-wooden-radio',{x:-12.13,z:12.5,y:.9,size:[.42,.44,.7],turn:Math.PI/2})
 props.add('wooden_stool_01',{x:-11.22,z:13.33,y:.018,size:.61,solid:true})
 box(-10,2.95,12,.05,.97,.05,tar)
 lamp(-10,2.45,12,0xffbb79,13)
 scene.children.filter(o=>o instanceof T.PointLight).at(-1)!.name='house-lamp'
 // A windbreak for drying nets beside the slipway. Open towards the sea.
 // Clear height 1.17 m. Both entry and exit require crouching.
 box(4,1.68,12.06,3.04,1.02,.18,wood,true)
 for(const s of [-1,1])box(4+s*1.04,.59,12.06,.96,1.18,.18,wood,true)
 for(let i=0;i<5;i++)box(4,1.23+i*.204,11.948,3.19,.042,.054,tar)
 box(4,.46,13.47,2.9,.92,.16,wood,true)
 box(4,.9,13.47,2.9,.08,.51,wood,true)
 for(const x of [3,3.18,4.87])box(x,1.05,13.45,.12,.22,.12,marine)
 const straw=new T.MeshLambertMaterial({color:0x927241})
 box(4,1.04,14.4,3.2,2.08,.14,wood,true)
 for(const x of [2.46,5.54]){
   box(x,.66,13.2,.15,1.32,2.5,wood,true)
   box(x,1.13,12.08,.15,2.26,.15,wood,true)
   box(x,1.7,13.2,.13,.22,2.5,wood)
   box(x,1.98,13.2,.13,.13,2.5,wood)
 }
 box(4,2.22,13.2,3.53,.14,2.98,tar).rotation.x=.095
 for(let i=0;i<8;i++){
   box(2.64+i*.39,2.3,13.2,.05,.04,2.96,wood).rotation.x=.095
   box(2.64+i*.39,1.04,14.31,.04,2.06,.04,tar)
 }
 for(const [x,y] of [[2.03,.33],[2.03,.98],[1.2,.33]]){
   box(x,y,13.5,.8,.65,1.55,straw,true)
   for(const z of [13,14])box(x,y,z,.82,.67,.05,tar)
 }
 box(-10.8,.85,14.18,1.1,.12,.43,wood,true)
 box(-10.8,1,14.14,.55,.26,.13,tar)
 box(-10.8,1,14.05,.42,.18,.04,ivory)
 sign(scene,'ПРИЧАЛ   01',0,2.8,-8.7,3.4)
 for(const x of [-1.76,1.76])box(x,1.43,-8.8,.14,2.86,.14,wood,true)
 // Pilot launch with a flared hull, wheelhouse, windows and navigation lights.
 const ship=new T.Group();scene.add(ship)
 const part=(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material)=>shape(new T.BoxGeometry(w,h,d),m,x,y,z,ship)
 const hull=shape(new T.CylinderGeometry(1.45,1.04,.94,8),paint,0,.03,0,ship)
 hull.scale.set(2.48,1,1)
 part(0,.5,0,6.1,.11,2.32,ivory)
 part(.34,1,0,2.9,1,1.98,ivory)
 part(.34,1.49,0,2.91,.73,1.95,tar)
 for(const x of [-1.1,-.16,.83,1.78])part(x,1.5,0,.09,.82,2,ivory)
 part(.34,1.96,0,3.4,.15,2.29,paint)
 part(0,2.56,0,.09,1.29,.09,tar);part(0,3.19,0,.23,.22,.23,glow)
 for(const x of [-2.4,-1.3,1.3,2.4])shape(new T.TorusGeometry(.28,.11,8,14),tar,x,.37,1.21,ship)
 for(const x of [-2.41,2.4]){
  for(const z of [-1,1]){
    part(x,1.06,z,1.15,.048,.048,brass)
    for(const s of [-1,1])part(x+s*.56,.81,z,.043,.5,.043,brass)
  }
  part(x,1.06,0,.048,.048,2,brass)
 }
 const mast=shape(new T.CylinderGeometry(.021,.028,2.4,8),tar,.18,2.63,0,ship)
 mast.rotation.z=.08
 part(0,2.68,0,1.08,.044,.061,ivory)
 const lampGlass=new T.MeshBasicMaterial({color:0xff9e4f})
 shape(new T.CylinderGeometry(.12,.122,.16,10),lampGlass,.1,3.83,0,ship)
 for(const x of [-.67,.31,1.28]){
    const blade=part(x,1.46,1.002,.027,.41,.035,ivory)
    blade.rotation.z=-.66
 }
 for(const s of [-1,1]){
    part(.32,.54,s*1.18,5.83,.078,.073,tar)
    part(.29,1.888,s*1.01,3.24,.088,.054,ivory)
    shape(new T.SphereGeometry(.094,8,6),new T.MeshBasicMaterial({color:s<0?0xc22323:0x47daac}),1.74,2.066,s*.938,ship)
 }
 const floatRing=shape(new T.TorusGeometry(.24,.065,7,24),paint,-1.62,1.22,1.09,ship)
 for(let i=0;i<4;i++)shape(new T.TorusGeometry(.24,.071,7,5,.36),ivory,0,0,0,floatRing).rotation.z=i*Math.PI/2
 shape(new T.CylinderGeometry(.013,.032,1.56,7),tar,1.38,2.74,0,ship).rotation.z=-.23
 sign(ship,'БЕРЕГОВАЯ СЛУЖБА',.3,.92,1.01,2.54)
 shape(new T.SphereGeometry(1.47,20,12),new T.MeshBasicMaterial({color:0xffe6c6,fog:false}),6,9,-19)
 const layout:NightLayout={
  bounds:{minX:-23.75,maxX:23.75,minZ:-15.75,maxZ:15.75},start:[0,12],hunter:[14,-6],
  patrol:[[14,-6],[10,1],[13,11],[0,13],[-10,7.8],[-10,1],[-9,-7],[0,-7]],
  supplies:[[3,3],[-3,9],[9,-4],[-9,-4]],bike:[0,0],gate:[0,-14],
  quest:[{id:'battery',itemName:'Аккумулятор',item:[10.73,8.08,.68],device:[-12,-2.69],deviceLabel:'Подключить питание маяка',hint:'На западе берег обслуживал электрик.',success:'Свет маяка заметили в море.'}],
  extras:[{id:'rope',itemName:'Фал',item:[7.33,8.36,.84],device:[12,-4.67],deviceLabel:'Привязать фал и ударить в колокол',success:'С катера услышали звон.'}],
  secret:{point:[-2,6],title:'Журнал сигналов',text:papers[1]+' Катер дежурит за мысом. Подай свет маяком или найди журнал на контейнере 03 и звони по нему. Когда увидишь его огни, иди на край причала № 1. Сам по себе сигнал тебя не спасёт.'},
  tide(t,method,elapsed,depart){
   const light=method==='battery'
   ray.visible=installed.visible=light;lens.material=light?glow:tar;ray.rotation.y=t*.87
   cord.visible=method==='rope';bell.rotation.z=cord.visible&&elapsed<4?Math.sin(elapsed*5)*.51:0
   // Analytic derivatives of the same two travelling waves.
   // Broad blue moon path modulated by wave slope, without an extra reflection pass.
   for(let j=0;j<pos.count;j++){
     const a=pos.getX(j)*.8+t*1.4,b=pos.getY(j)*1.5-t*1.67
     pos.setZ(j,.085*Math.sin(a)+.065*Math.cos(b))
     const sx=Math.cos(a),sy=Math.sin(b)
     const k=(pos.getX(j)-5+.21*pos.getY(j))*.29
     const sheen=.25+.22*sy+(1.5+sx+sy*.5)/(1+k*k)
     ripple.setXYZ(j,.25+sheen*1.6,.32+sheen*.9,.4+sheen*.85)
   }
   ripple.needsUpdate=true
   pos.needsUpdate=true

   sea.map!.offset.x=t*.026;glitter.value=t;sweep.value=Number(light)
   lampGlass.color.setScalar(.28+.7*Math.max(0,Math.sin(t*4)))
   ship.visible=!!method
   ship.position.set((method==='rope'?1:-1)*17*(1-T.MathUtils.smoothstep(elapsed,0,6))+depart*1.4,-.23+.065*Math.sin(t*2),-16.04-depart*.54)
   ship.rotation.y=depart>0?.36*T.MathUtils.smoothstep(depart,0,1.7):0
   ship.rotation.x=.037*Math.sin(t*1.67)
  }
 }
 layout.tide!(0,'',0,0)
 scene.updateMatrixWorld(true)
 return {...map,layout,surfaceAt:undefined,propsReady:props.ready()}
}

// Кордон 17. Тропы от поляны расходятся к лагерю и пожарной вышке.
export function forest(layoutSeed?:number){
 const map=createLocation(0x152931,39)
 const {scene,box,lamp,blockers}=map
 const bark=marineSurface(0x56372b),pine=marineSurface(0x254437),rust=marineSurface(0xa04322)
 const steel=marineSurface(0x344048),sand=marineSurface(0xb78b4b)
 const lit=new T.MeshBasicMaterial({color:0xffce81})
 const earth=matchMedia('(pointer:coarse)').matches?T.MeshLambertMaterial:T.MeshStandardMaterial
 const ground=box(0,-.18,0,132,.34,132,new earth({map:tile('coat',35,35),color:0x54603b}))
 ground.userData.terrain=true
 const trail=new earth({map:tile('coat',6,2),color:0x997755})
 const road=new T.InstancedMesh(new T.BoxGeometry(),trail,lanes.length)
 lanes.forEach(({x,z,length,angle},i)=>{
   road.setMatrixAt(i,new T.Matrix4().makeRotationY(angle).scale(new T.Vector3(1.86,.012,length+.94)).setPosition(x,-.008,z))
 })
 road.userData.terrain=true
 scene.add(road)
 let seed=171
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const trees:number[][]=[]
 const trunks:T.Box3[]=[]
 for(let i=-14;i<=14;i++)for(let j=-13;j<=13;j++){
  const x=i*3+rand()*1.8,z=j*3+rand()*1.8
  if(Math.abs(x)<24&&Math.abs(z)<17&&(Math.abs(x)<3||Math.abs(z-4)<2.7||Math.abs(x-13)<5&&z> -13||Math.abs(x+12)<6&&z>0))continue
  if(x> -9&&x< -3&&z> -3&&z<3||x>2&&x<5&&z>7&&z<11)continue
  if(Math.abs(x)<24&&Math.abs(z)<17&&clearing(x,z))continue
  trees.push([x,z,.7+rand()*.78])
  if(Math.abs(x)<23&&Math.abs(z)<16){
    const trunk=new T.Box3(new T.Vector3(x-.24,0,z-.24),new T.Vector3(x+.24,5,z+.24))
    blockers.push(trunk);trunks.push(trunk)
  }
 }
 for(let k=0;k<4;k++){
  const g=k?new T.ConeGeometry(2.2-k*.35,3.8,7):new T.CylinderGeometry(.13,.21,4,6)
  const batch=new T.InstancedMesh(g,k?pine:bark,trees.length)
  batch.userData.trees=true
  trees.forEach(([x,z,r],i)=>{
    batch.setMatrixAt(i,new T.Matrix4().makeScale(r,r,r).setPosition(x,(k?2.45+k*1.25:2)*r,z))
    batch.setColorAt(i,new T.Color().setScalar(.65+rand()*.65))
  })
  scene.add(batch)
 }
 // Lower whorls have broken tips and patches of lichen.
 const understory=trees.filter(([x,z])=>Math.abs(x)<27&&Math.abs(z)<20)
 const limbs=new T.InstancedMesh(new T.ConeGeometry(1,1,5),pine,understory.length*7)
 const branch=new T.Object3D()
 let count=0
 for(const [x,z,r] of understory)for(let i=0;i<7;i++){
   const a=i*2.39+x,h=2.5+.48*i
   const reach=(1.03+rand()*.45-i*.067)*r
   branch.position.set(x+Math.cos(a)*reach*.62,h*r,z+Math.sin(a)*reach*.62)
   branch.scale.set(.36*r,reach*1.48,.44*r)
   branch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.cos(a),-.44,Math.sin(a)).normalize())
   branch.updateMatrix()
   limbs.setMatrixAt(count,branch.matrix)
   limbs.setColorAt(count++,new T.Color().setScalar(.56+rand()*.74))
 }
 limbs.userData.trees=true;scene.add(limbs)
 // Лагерь
 for(const x of [-15,-10]){
  for(const s of [-1,1])box(x+s*.84,1,1,2.72,.12,3.4,sand).rotation.z=-s*.85
  box(x,.8,1,.09,1.6,3,bark,true)
 }
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5
  box(-12+Math.cos(a)*.69,.13,5+Math.sin(a)*.69,.39,.26,.38,steel).rotation.y=a
  const fire=new T.Mesh(new T.ConeGeometry(.15,.35+rand()*.55,5),i%2?lit:rust)
  fire.name="ember";fire.position.set(-12+.28*Math.sin(a),.33,5+.28*Math.cos(a));scene.add(fire)
 }
 lamp(-12,1,5,0xff882e,16)
 box(-12,.35,8,2,.7,1,bark,true)
 board(scene,'ЖУРНАЛ',-12,.4,8.52,1)
 // Вышка и дизель
 for(const x of [11,15])for(const z of [-2,2]){
  box(x,3,z,.29,6,.29,bark,true)
  box(x,3,0,.16,.17,7,bark).rotation.x=.94
 }
 box(13,6,0,5,.34,5,bark)
 box(13,7.1,0,4.2,2,4.2,rust)
 box(13,7.3,2.12,3.8,.66,.05,lit)
 box(13,8.22,0,5,.26,5,steel)
 for(const s of [-1,1]){
  box(13+s*1.23,7.31,2.16,.095,.722,.092,bark)
  box(13+s*2.116,7.31,.1,.049,.65,2.93,lit)
  box(13+s*2.41,6.69,0,.076,.081,4.91,steel)
  box(13+s*2.41,6.34,0,.076,.056,4.91,steel)
  for(let j=0;j<6;j++)box(13+s*2.41,6.43,-2.36+j*.949,.071,.637,.071,steel)
  box(13,6.69,s*2.411,4.9,.079,.077,steel)
  box(13,6.34,s*2.411,4.9,.057,.077,steel)
  for(let j=0;j<4;j++)box(11.57+j*.95,6.43,s*2.411,.07,.63,.07,steel)
  box(13,4.53,s*2,4.36,.16,.13,bark).rotation.z=.446*s
  box(13,4.53,s*2,4.36,.16,.13,bark).rotation.z=-.446*s
 }
 for(const x of [10.78,11.32])box(x,3,-2.18,.066,6,.067,steel)
 for(let j=0;j<16;j++)box(11.05,.28+.36*j,-2.18,.55,.055,.085,steel)
 box(13,.59,0,2.2,1.18,1.3,rust,true)
 for(let i=0;i<7;i++)box(12.25+i*.12,.49,.67,.06,.65,.05,steel)
 board(scene,'РАДИО',13.49,.86,.69,1)
 lamp(13,2.8,1,0xffb55e,12)
 // Сторожка
 box(13,1.5,-11,6,3,.25,bark,true)
 for(const x of [10,16])box(x,1.5,-9,.25,3,4,bark,true)
 box(13,3,-9,6.6,.24,5,steel)
 box(13,.4,-9,2.6,.8,1,bark,true)
 board(scene,'ЛЕСНИЧЕСТВО',13,2.92,-6.47,3)
 lamp(13,2,-9,0xffd685,10)
 for(const s of [-1,1]){
  box(s*2,1.8,-14,.34,3.6,.34,bark,true)
  box(s*2,2.38,-13.8,.27,.39,.24,lit)
  for(const y of [.5,1.25])box(s*13,y,-14,22,.24,.25,bark,true)
 }
 box(0,3.36,-14,5,.73,.4,bark)
 board(scene,'КОРДОН  17',0,3.36,-13.77,3.4)
 for(const [z,label] of [[9,'← МАШИНА    ВЫШКА →'],[3,'КОРДОН ↑   СВЯЗЬ →']] as const){
  box(1.7,1,z,.16,2,.16,bark,true)
  box(1.7,1.61,z,3,.64,.18,bark)
  board(scene,label,1.7,1.61,z+.11,2.9)
  board(scene,z===9?'← ВЫШКА    МАШИНА →':'← СВЯЗЬ    КОРДОН ↓',1.7,1.61,z-.11,2.9,Math.PI)
 }
 // Trail boards face the incoming player at each fork.
 for(const [x,z,angle,text] of [
   [-10.65,11.86,.86,'②  РЕЛЕ  ↗'],[-8.35,3.98,0,'РЕЛЕ  ↗'],
   [-2.64,2.1,-1.3,'③  ВЫШКА  ↗'],[15.75,2.87,-1.1,'④  СВЯЗЬ  ↖'],
   [11.24,-5.65,Math.PI,'КОРДОН  →']
 ] as const){
   box(x,.9,z,.1,1.8,.1,bark,true)
   board(scene,text,x,1.58,z,1.83,angle)
 }
 const ripple=forestry(scene,blockers,trunks)
 const layout:NightLayout={trails:routes,hiding:hides,bounds:{minX:-22,maxX:22,minZ:-15,maxZ:15},start:[0,13],hunter:[-8,-5],patrol:[[16,-5],[10,-9],[6,4],[0,-10],[-8,-5],[-12,7],[-4,10],[0,3],[11,7],[16,1]],supplies:[[0,6],[0,9]],bike:[0,0],gate:[0,-14],
 trunks,relay:relay(scene,blockers,layoutSeed,ripple),quest:[],
 secret:{point:[-12,6.6],title:'Копия чека',text:papers[2]+' 03:01. Смена №17. Итог — ноль. С обратной стороны записано твоим почерком «Я вышел. Теперь твоя очередь».'}}
 scene.updateMatrixWorld(true)
 return {...map,layout,surfaceAt:undefined}
}
