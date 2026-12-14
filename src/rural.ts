import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

type Dimensions = [number, number, number]
type Placement = {
  x: number, y: number, z: number, size: Dimensions | number,
  turn?: number, solid?: boolean, replace?: T.Object3D, flat?: boolean, support?: string
}
type Patch = [number, number, number, number]

  const loader = new GLTFLoader()
  const pending = new Map<string, Promise<T.Group>>()
  function load(name: string) {
    let source = pending.get(name)
    if (!source) {
      source = loader.loadAsync(import.meta.env.BASE_URL + 'assets/models/rural/' + name + '.glb')
        .then(({ scene }) => {
          scene.updateMatrixWorld(true)
          const size = new T.Box3().setFromObject(scene).getSize(new T.Vector3())
          if (!(size.x > 0 && size.y > 0 && size.z > 0)) throw new Error('Empty model')
          return scene
        })
      pending.set(name, source)
      source.catch(()=>pending.delete(name))
    }
    return source
  }

export function ruralProps(scene: T.Scene, blockers: T.Box3[], occluders: T.Mesh[]) {
  const jobs: Promise<void>[] = []

  // Fit the static visual to its support. A replacement keeps the original
  // collision proxy, so navigation is identical even if a download fails.
  function add(name: string, p: Placement) {
    jobs.push(Promise.all([load(name), p.support ? load(p.support) : undefined]).then(([source]) => {
      const model = source.clone()
      if (p.flat) model.rotation.x = Math.PI / 2
      const box = new T.Box3().setFromObject(model)
      const extent = box.getSize(new T.Vector3())
      const center = box.getCenter(new T.Vector3())
      model.position.set(-center.x, -box.min.y, -center.z)
      const group = new T.Group()
      group.name = 'rural:' + name
      group.add(model)
      if (typeof p.size === 'number') group.scale.setScalar(p.size / Math.max(extent.x, extent.y, extent.z))
      else group.scale.fromArray(p.size).divide(extent)
      group.position.set(p.x, p.y, p.z)
      group.rotation.y = p.turn ?? 0
      group.updateMatrixWorld(true)
      const old = new Set<T.Mesh>()
      p.replace?.traverse(child => { if (child instanceof T.Mesh) old.add(child) })
      const obstructs = p.solid || occluders.some(mesh => old.has(mesh))
      if (p.solid) blockers.push(new T.Box3().setFromObject(group))
      for (let i = occluders.length - 1; i >= 0; i--) {
        if (old.has(occluders[i])) occluders.splice(i, 1)
      }
      p.replace?.removeFromParent()
      group.traverse(child => {
        if (!(child instanceof T.Mesh)) return
        child.castShadow = !!(p.solid || p.replace)
        child.receiveShadow = true
        if (obstructs) occluders.push(child)
      })
      scene.add(group)
    }).catch(error => console.warn('Не загружена модель', name, error)))
  }

  // One draw per source primitive for all clumps, no physics or AI occlusion.
  function scatter(name: string, patches: Patch[]) {
    jobs.push(load(name).then(source => {
      const bounds = new T.Box3().setFromObject(source)
      const center = bounds.getCenter(new T.Vector3())
      const origin = new T.Matrix4().makeTranslation(-center.x, -bounds.min.y, -center.z)
      source.traverse(child => {
        if (!(child instanceof T.Mesh)) return
        const batch = new T.InstancedMesh(child.geometry, child.material, patches.length)
        batch.name = 'rural:' + name
        const transform = origin.clone().multiply(child.matrixWorld)
        patches.forEach(([x, z, scale, angle], i) => {
          const matrix = new T.Matrix4().makeRotationY(angle).scale(new T.Vector3().setScalar(scale))
          batch.setMatrixAt(i, matrix.setPosition(x, -.018, z).multiply(transform))
        })
        batch.receiveShadow = true
        scene.add(batch)
      })
    }).catch(error => console.warn('Не загружена растительность', name, error)))
  }

  return { add, scatter, ready: () => Promise.all(jobs).then(() => { scene.updateMatrixWorld(true) }) }
}

export function dressYard(scene: T.Scene, props: ReturnType<typeof ruralProps>) {
  const { add, scatter } = props
  for (const child of scene.children) {
    const { x, z } = child.position
    if (child.name === 'furniture:table_small' && z !== 3.4) {
      const w = x === -6.4 ? 1.1 : 1
      add('wooden_table_02', { x, y: 0, z, size: [w, .8 * w, .62 * w], replace: child })
    }
    if (child.name === 'furniture:chair_A' && z === -3.9) {
      add('painted_wooden_chair_01', { x, y: 0, z, size: [.35, .84, .35], turn: -Math.PI / 2, replace: child })
    }
  }
  // Workshop, barn and grain store. Keep the centre aisles and hideouts free.
  add('drawer_cabinet', { x: -18.2, y: 0, z: 6.58, size: 1.65, solid: true })
  add('painted_wooden_chair_02', { x: -14.77, y: 0, z: 7.12, size: .98, turn: -1.32, solid: true })
  add('metal_stool_01', { x: -18.85, y: 0, z: 7.62, size: .75, solid: true })
  add('painted_wooden_cabinet', { x: 15.36, y: 0, z: 3.68, size: 1.4, solid: true })
  add('wooden_bookshelf_worn', { x: 19.42, y: 0, z: 3.7, size: 1.92, solid: true })
  // Heights correspond to the individual boards of the scaled shelf.
  for (const [name, x, y, size] of [
    ['wooden_crate_01', 19.23, .059, .66], ['wicker_basket_01', 19.61, .351, .42],
    ['wooden_bowl_01', 19.13, .606, .23], ['can_rusted', 19.71, .882, .17],
    ['can_rusted', 19.51, .882, .14], ['metal_jug', 19.08, 1.169, .29],
    ['cardboard_box_01', 19.6, 1.532, .39],
  ] as const) {
    add(name, { x, y, z: 3.74, size, support: 'wooden_bookshelf_worn' })
  }
  add('wooden_stool_01', { x: 20.08, y: 0, z: 6.97, size: .53, solid: true })
  add('metal_jug', { x: -6.69, y: .88, z: -3.95, size: .32 })
  add('can_rusted', { x: -6.27, y: .88, z: -3.79, size: .16 })
  add('wooden_bucket_01', { x: -7.89, y: 0, z: -5.9, size: .56, solid: true })
  add('wooden_bucket_02', { x: 15.36, y: .59, z: -6.2, size: .48 })
  add('watering_can_metal_01', { x: 13.95, y: .59, z: -6.2, size: .61, turn: 1.4 })
  add('wooden_crate_01', { x: 19.8, y: 1.37, z: 8.6, size: 1.04 })
  add('wicker_basket_01', { x: 18.59, y: 1.37, z: 8.55, size: .62 })
  add('cardboard_box_01', { x: 21, y: 1.37, z: 8.59, size: .67, turn: .18 })
  add('pot_enamel_01', { x: 15.47, support: 'painted_wooden_cabinet', y: 1.4 * 1.182 / 1.194, z: 3.71, size: .34 })
  add('wooden_broom', { x: 18.97, y: 0, z: 7.69, size: 1.43, turn: Math.PI })
  add('rusted_spade_01', { x: -18.48, y: 0, z: 10.49, size: 1.17, turn: Math.PI })
  add('compost_bag_02', { x: 14.93, y: 0, z: 7.17, size: .72, solid: true })
  add('wooden_ladder_02', { x: 17.48, y: 0, z: 3.78, size: 1.8, solid: true })
  add('street_rat', { x: 18.78, y: .012, z: 4.31, size: .46, turn: -1.17 })
  add('wooden_cutting_board', { x: 8.78, y: 1.2, z: -4.5, size: .58 })
  add('wooden_bowl_01', { x: 8.34, y: 1.2, z: -4.41, size: .29 })
  add('vintage_oil_lamp', { x: 9.16, y: 1.2, z: -4.93, size: .56 })
  add('wooden_crate_01', { x: -18.78, y: 0, z: 7.24, size: .92, solid:true })
  add('wooden_lantern_01', { x: -15.85, y: .8, z: 7.1, size: .47 })
  add('adjustable_wrench', { x: -6.54, y: .85, z: 12.39, size: .42, turn: 1.2, flat: true })
  add('small_oil_can_01', { x: -7.38, y: .85, z: 12.36, size: .28 })
  add('wooden_lantern_01', { x: -5.97, y: .85, z: 12.52, size: .5 })
  const grass: Patch[] = []
  for (let i = 0; i < 76; i++) {
    const x = -20.5 + (i * 13.27 % 41)
    const z = (i % 2 ? 1 : -1) * (15.66 - .5 * Math.sin(i * 7))
    grass.push([x, z, 1.65 + .6 * Math.cos(i), i])
  }
  for (const [x, z] of [[-13, -3.4], [11.8, 3.6], [7, 12.6], [-14.5, -9], [16.5, -10.5], [-19.45, 11.72]]) {
    for (let i = 0; i < 12; i++) {
      const r = (x === 16.5 ? 2.4 : .58) + .17 * Math.cos(i)
      grass.push([x + Math.sin(i * 2.4) * r, z + Math.cos(i * 2.4) * r, 1.1 + .4 * Math.sin(i), i])
    }
  }
  scatter('grass_medium_01', grass)
}

// Both quest items retain their original interaction pivot, visibility and
// inventory logic. Supply a clone only when the local GLB was decoded.
export function fuelProp() {
  let template: T.Group | undefined
  const ready = load('metal_jerrycan_green').then(source => {
      const scene=source.clone()
      const bounds = new T.Box3().setFromObject(scene)
      const scale = .39 / bounds.getSize(new T.Vector3()).y
      scene.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
      scene.scale.setScalar(scale)
      scene.name = 'rural:metal_jerrycan_green'
      template = scene
    }).catch(error => console.warn('Используется базовая канистра', error))
  return { ready, clone: () => template?.clone() }
}
