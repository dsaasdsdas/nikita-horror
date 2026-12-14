import { Box3, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const loader = new GLTFLoader()

export async function loadFarmCrate(x: number, z: number) {
  const path = 'assets/models/wooden_crate_02/wooden_crate_02_1k.gltf'
  const { scene } = await loader.loadAsync(import.meta.env.BASE_URL + path)
  const meshes: Mesh[] = []

  scene.traverse(object => {
    if (!(object instanceof Mesh)) return
    const material = object.material
    if (!(material instanceof MeshStandardMaterial) || !material.map || !material.normalMap ||
        !material.roughnessMap || !material.metalnessMap) {
      throw new Error('Для деревянного ящика нужны base color, normal и roughness/metallic.')
    }

    // The source glTF references only G/B of the packed ARM texture.
    material.aoMap = material.roughnessMap
    object.castShadow = true
    object.receiveShadow = true
    meshes.push(object)
  })

  if (!meshes.length) throw new Error('В glTF деревянного ящика отсутствует геометрия.')

  // The original long axis is Z. Rotate it to match the existing position in the yard.
  scene.rotation.y = Math.PI / 2
  const bounds = new Box3().setFromObject(scene)
  const size = bounds.getSize(new Vector3())
  if (bounds.isEmpty() || !Number.isFinite(size.x) || size.x <= 0) {
    throw new Error('Не удалось определить размеры деревянного ящика.')
  }
  const center = bounds.getCenter(new Vector3())
  const scale = 1.25 / size.x
  scene.scale.setScalar(scale)
  scene.position.set(x - center.x * scale, -bounds.min.y * scale, z - center.z * scale)
  bounds.setFromObject(scene)
  return { scene, meshes, bounds }
}
