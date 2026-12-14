import * as T from 'three'

const captions: Record<string, string> = {
  adjustable_wrench: 'Разводной ключ', barrel_03: 'Стальная бочка', can_rusted: 'Ржавая банка',
  cardboard_box_01: 'Картонная коробка', drawer_cabinet: 'Шкаф с ящиками', metal_jug: 'Бидон',
  metal_stool_01: 'Металлический табурет', painted_wooden_cabinet: 'Тумба',
  painted_wooden_chair_01: 'Крашеный стул', painted_wooden_chair_02: 'Стул с высокой спинкой',
  pot_enamel_01: 'Эмалированная кастрюля', small_oil_can_01: 'Маслёнка',
  watering_can_metal_01: 'Лейка', wicker_basket_01: 'Плетёная корзина',
  wine_barrel_01: 'Винная бочка', wooden_barrels_01: 'Деревянная бочка',
  wooden_bookshelf_worn: 'Стеллаж', wooden_bucket_01: 'Ведро', wooden_bucket_02: 'Кадка',
  wooden_crate_01: 'Деревянный ящик', wooden_lantern_01: 'Фонарь', wooden_stool_01: 'Табурет',
  wooden_table_02: 'Рабочий стол', compost_bag_02: 'Мешок', handsaw_wood: 'Ножовка',
  rusted_spade_01: 'Лопата', small_wooden_table_01: 'Стол', street_rat: 'Крыса',
  vintage_oil_lamp: 'Керосиновая лампа', wooden_bowl_01: 'Миска', wooden_broom: 'Метла',
  wooden_cutting_board: 'Разделочная доска', wooden_ladder_02: 'Стремянка', wooden_spoon: 'Ложка',
  tree_stump_01: 'Пень', tree_stump_02: 'Пень', dead_tree_trunk_02: 'Поваленное дерево',
  namaqualand_boulder_02: 'Валун', namaqualand_boulder_03: 'Валун',
}

// Only static scenery participates. Interactive prompts always take precedence.
export function propCaption(scene: T.Scene, camera: T.Camera, occluders: T.Mesh[]) {
  const names = new Map<T.Object3D, string>()
  const targets = new Set<T.Mesh>(occluders.filter(o => !(o instanceof T.InstancedMesh)))
  for (const root of scene.children) {
    const label = root.name.startsWith('cow:') ? 'Корова' : captions[root.name.replace(/^rural:/, '')]
    if (!label) continue
    root.traverse(child => {
      if (!(child instanceof T.Mesh)) return
      names.set(child, label)
      targets.add(child)
    })
  }
  const meshes = [...targets]
  const ray = new T.Raycaster()
  const center = new T.Vector2()
  let last = -Infinity
  let caption = ''
  return (time: number) => {
    if (time - last > 110) {
      last = time
      camera.updateMatrixWorld()
      ray.setFromCamera(center, camera)
      ray.far = 3.2
      const hit = ray.intersectObjects(meshes, false)[0]
      caption = hit ? names.get(hit.object) ?? '' : ''
    }
    return caption
  }
}
