import {papers} from './story25'
import {trader} from './coast-trader'
import {hunters,inView,type HunterSpec} from './vision'
export {hunters}
import {passage,shafts} from './terrain'
import {dairy} from './beta'
import {hay} from './hay'
import {equipment} from './cache'
import {makeChest} from './relic'
import {door,sign} from './cycle'
import type {attachVoice} from './hunter-voices'
import * as T from 'three'
import { makeNavigation, type Bounds, type WalkSurface } from './night-navigation'
import { createHunterModel } from './characters'

const thoughts=[
 'Блять, я вообще за хлебом вышел.',
 'Ну всё, Никита, приехали.',
 'А можно обратно в меню?',
 'Я, конечно, спортсмен, но не настолько.',
 'У меня стамина закончилась, а у этой твари подписка на бесконечность.',
 'Да где этот ебаный ключ?',
 'Тихо, тихо, тихо... Я мебель.',
 'Я щас реально домой позвоню.',
 'Ну нахуй этот сельский туризм.',
 'Керил, если ты это устроил, я тебя запомнил.',
 'А ведь мог сейчас дома лежать.',
 'Чё я вообще в лесу забыл?',
 'О, бесплатное. Забираем.',
 'Сука, я сам себя испугался.',
 'Да хорош уже за мной бегать, я занят.',
 'Интересно, а тут Яндекс Такси работает?',
 'Всё, после этого случая я устраиваюсь на работу.',
 'Тимофен, какой нахуй зал, я и так набегался.',
 'Ну давай, заводись, родная.',
 'Если я отсюда выберусь, больше никогда не буду соглашаться на ваши идеи.'
]

const alfaParts = ['Рама', 'Двигатель', 'Колёса', 'Руль', 'Бак', 'Свеча зажигания'] as const
type Point = readonly [number, number, number?]
export type HidingSpot = { x: number, z: number, y?: number, face?: number, viewYaw?: number, label: string, crate?: boolean }
export type ExtraEscape = {
  id: string
  itemName: string
  item: Point
  deviceLabel: string
  device: Point
  success: string
}
export type QuestStep = {
  id: string
  itemName: string
  item: Point
  deviceLabel: string
  device: Point
  success: string
  hint: string
}
export type NightLayout = {
  relay?:ReturnType<typeof import('./relay').relay>
  tide?:(seconds:number,method:string,elapsed:number,depart:number)=>void
  bounds: Bounds
  start: Point
  trails?:readonly (readonly number[])[][]
  trunks?:T.Box3[]
  hunter: Point
  patrol: readonly Point[]
  supplies: readonly Point[]
  bike: Point
  gate: Point
  upper?: { bounds: Bounds; stairs: readonly { bottom: Point; top: Point }[] }
  hiding?: readonly HidingSpot[]
  extras?: readonly ExtraEscape[]
  quest?: readonly QuestStep[]
  keySpots?: readonly Point[]
  hint?: string
  secret?: { point: Point; title: string; text: string }
}
export const farmLayout: NightLayout = {
  bounds: { minX: -21.6, maxX: 21.6, minZ: -15.8, maxZ: 15.8 },
  start: [-7, 7.2], hunter: [16, -5],
  patrol: [[16, -5], [11, 4.65], [2, 9], [-6, 10], [-13, 1], [-10, -7], [-3.9, -5.2], [6, -6], [7, -11.3]],
  supplies: [[-4.5, 2], [0, 0], [3, 6], [2, 1], [-13, 1], [-13, -5], [-3, 9], [5, 11],
    [10, 5], [13, 1], [12, -6], [7, -12.8], [-19, 0], [-19, -8], [19, -3], [18, 12],
    [-16, -13], [-8, 14], [16, 13], [0, 14], [-12, 13], [-20, 12], [20, -12]],
  bike: [12.7, 4.6], gate: [-22, -7.5],
  secret: {
    point: [-9.8, -7.0],
    title: 'Записка из хлева',
    text: papers[0],
  },
  hiding: [
    { x: -1.5, z: -3.4, face: 0, label: 'деревянный ящик', crate: true },
    { x: -6.7, z: -5.15, face: Math.PI / 2, label: 'за столом доярки' },
    { x: -15.23, z: 9.28, face: Math.PI, viewYaw: .48, label: "в шкафу мастерской" },
  ],
  extras: [
    {
      id: 'tractor', itemName: 'Канистра с соляркой', item: [-4.2, -3.67, .022],
      deviceLabel: 'Завести трактор', device: [7, 4.2],
      success: 'Никита завёл трактор и уехал с фермы.',
    },
  ],
}

const position = ([x, z, y = 0]: Point) => new T.Vector3(x, y, z)
const horizontal = (a: T.Vector3, b: T.Vector3) => Math.hypot(a.x - b.x, a.z - b.z)
type Action = { label: string; act: () => void }
type Phase = 'idle' | 'preparing' | 'playing' | 'won' | 'lost'
type Brain = 'patrol' | 'noise' | 'search' | 'chase' | 'lost' | 'stunned' | 'checking'

export function attachNight(options: {
  kit13: ReturnType<typeof import('./echo13').fieldKit>
  scene: T.Scene
  camera: T.PerspectiveCamera
  blockers: T.Box3[]
  occluders: T.Mesh[]
  layout: NightLayout
  level: number
  rival: HunterSpec
  surfaceAt?: WalkSurface
  feet: () => T.Vector3
  eye: () => T.Vector3
  placePlayer: (x: number, z: number, y?: number, facing?:number) => void
  freeze: (frozen: boolean) => void
  fuelModel?: () => T.Group | undefined
  crateLid?: T.Object3D
  finish: (win: boolean, message: string) => void
  playSound: (frequency: number, duration: number) => void
  voice?: ReturnType<typeof attachVoice>
  nightmare:boolean
  shift:number
  seed:number
  fixed:boolean
  canSpeak:()=>boolean
  footCaption:(person:string,side:string)=>void
  hints?:()=>boolean
  lastDeath?:number
  trio?: boolean
  collect: () => void
  custom?:(kind:string)=>boolean
  scare?: (hunt?:boolean) => void
  sfx?: (name: string, distance?: number, hunter?: 'busya' | 'asya' | 'owl') => void
  clue?:(index:number)=>void
  note?: { found: boolean; collect: () => void; open: (title: string, text: string) => void }
}) {
  const { scene, camera, layout, level, rival, finish, playSound, feet, eye } = options
  let state=options.seed
  const placement=()=>((state=state*16807%2147483647)/2147483647)
  const relative=new T.Vector3(),ear=new T.Vector3()
  function footfallAt(p:T.Vector3,d:number,spec:HunterSpec){
    ear.copy(p);ear.y+=.8
    options.sfx?.(visible(ear,eye())?'footfall':'muffled',d,spec.kind)
    relative.copy(p).sub(camera.position).applyQuaternion(camera.quaternion.clone().invert())
    options.footCaption(spec.name,Math.abs(relative.x)>Math.abs(relative.z)?relative.x>0?'справа':'слева':relative.z>0?'сзади':'впереди')
  }
  const group = new T.Group()
  scene.add(group)
  group.visible = false
  const material = (color: number, emissive = 0) =>
    new T.MeshStandardMaterial({ color, emissive, roughness: .72 })
  const iron = material(0x4e6665)
  const rubber = material(0x252725)
  const painted = material(0x763d2c)
  const beacon = material(0x679e8f, 0x214f44)
  const amber = material(0xcb9e57, 0x422901)
  const paper = material(0xd8cfae, 0x6b5b32)

  function mesh(parent: T.Object3D, geometry: T.BufferGeometry, surface: T.Material, x: number, y: number, z: number) {
    const object = new T.Mesh(geometry, surface)
    object.position.set(x, y, z)
    parent.add(object)
    return object
  }

  const rack = position(layout.bike)
  const exit = position(layout.gate)
  const workshop = new T.Group()
  workshop.position.copy(rack)
  group.add(workshop)
  mesh(workshop, new T.BoxGeometry(2.6, .06, 1.3), iron, 0, .04, 0)

  let rackHint=false,immortal=false
  if(level===1){

    for(const x of [-.72,.72]){
      mesh(workshop,new T.TorusGeometry(.298,.022,6,24),iron,x,.36,0)
      mesh(workshop,new T.BoxGeometry(.055,.65,.085),iron,x,.38,0).rotation.z=x*.58
    }
    mesh(workshop,new T.BoxGeometry(1.05,.08,.09),iron,0,.46,0)
  }
  const assembled = new T.Group()
  workshop.add(assembled)

  function modelPart(parent: T.Object3D, index: number) {
    switch (index) {
      case 0: {
        const frame = mesh(parent, new T.CylinderGeometry(.05, .05, 1.45, 8), painted, 0, .66, 0)
        frame.rotation.z = Math.PI / 2
        for(const x of [-.42,.42])mesh(parent,new T.BoxGeometry(.066,.36,.076),painted,x,.73,0).rotation.z=x
        for(const x of [-.48,-.38,-.28,-.18])mesh(parent,new T.BoxGeometry(.018,.012,.31),iron,x,.924,0)
        mesh(parent, new T.BoxGeometry(.53, .12, .32), rubber, -.32, .86, 0)
        break
      }
      case 1:
        mesh(parent, new T.BoxGeometry(.37, .35, .34), iron, -.04, .44, 0)
        mesh(parent,new T.CylinderGeometry(.13,.13,.06,12),rubber,-.04,.44,.173).rotation.x=Math.PI/2
        for (let fin = 0; fin < 4; fin++) {
          mesh(parent, new T.BoxGeometry(.4, .022, .38), iron, -.04, .35 + fin * .065, 0)
        }
        break
      case 2:
        for (const x of [-.68, .68]) {
          for(let j=0;j<6;j++)mesh(parent,new T.BoxGeometry(.012,.49,.012),iron,x,.33,0).rotation.z=j*Math.PI/6
          mesh(parent, new T.TorusGeometry(.255, .072, 8, 20), rubber, x, .33, 0)
          mesh(parent, new T.CylinderGeometry(.076, .076, .12, 8), iron, x, .33, 0).rotation.x = Math.PI / 2
        }
        break
      case 3:
        for(const z of [-.22,.22])mesh(parent,new T.BoxGeometry(.083,.084,.12),rubber,.46,1.06,z)
        mesh(parent, new T.CylinderGeometry(.036, .042, .64, 8), iron, .55, .76, 0).rotation.z = .24
        mesh(parent, new T.CylinderGeometry(.033, .033, .49, 8), rubber, .46, 1.06, 0).rotation.x = Math.PI / 2
        break
      case 4:
        mesh(parent,new T.CylinderGeometry(.06,.06,.052,10),iron,.17,.968,0)
        mesh(parent, new T.SphereGeometry(.22, 12, 8), painted, .17, .83, 0).scale.set(1.4, .6, .8)
        break
      case 5:
        for(let i=0;i<4;i++)mesh(parent,new T.CylinderGeometry(.06,.06,.012,8),iron,.14,.56+i*.03,.17)
        mesh(parent, new T.CylinderGeometry(.042, .056, .17, 8), beacon, .14, .61, .17)
        break
    }
  }

  let rescue='',called=0,depart=0,answered=false
  function requestBoat(method:string){
    rescue=method;called=performance.now();progress()
    noise(feet(),35,called)
    notify(method==='rope'?'Сигнал принят. Катер идёт к причалу № 1.':'Луч виден с моря. Беги к причалу № 1!')
    feedbackUntil=called+4800

  }
  const signal=scene.getObjectByName('platform-signal')
  const gate = new T.Group()
  gate.position.copy(exit)
  group.add(gate)
  if (Math.abs(exit.x - layout.bounds.minX) < .5 || Math.abs(exit.x - layout.bounds.maxX) < .5) {
    gate.rotation.y = Math.PI / 2
  }
  gate.visible=level===1||level===4
  const leaf=door(gate,level===1)
  const chest=makeChest(scene,options.blockers,level===1?-8.96:level===4?-14:layout.tide?-10.2:layout.start[0]-1.45,level===1?1.63:level===4?11.8:layout.tide?13.83:layout.start[1]-1.65,level===1?0:(level===4||layout.tide)?Math.PI:0)
  const still=level===1?dairy(scene):undefined
  let bottle=false,drinkAt=-Infinity,milk=0,milkTime=0
  const cows=[[-4.2,-5.85],[4.87,-10.12],[9.22,-10]].map(([x,z])=>new T.Vector3(x,1.15,z))
  const code=3+options.seed%3
  const breaker=new T.Vector3(-8,1.42,3.83),receiver=new T.Vector3(-12.13,1.12,12.5)
  let powered=false,learned=false,rings=0,lastRing=0,insideWC=false,onRoof=false,lossTime=0
  let rareAt=level===2&&Math.random()<.2?performance.now()+40000+Math.random()*240000:Infinity
  const halo=new T.Mesh(new T.TorusGeometry(.42,.033,6,36),new T.MeshBasicMaterial({color:0xffd66b,transparent:true,opacity:.85,depthTest:false}))
  halo.rotation.x=Math.PI/2;halo.visible=false;halo.renderOrder=21;scene.add(halo)
  let haloUntil=0
  function highlight(point:T.Vector3){
    halo.position.copy(point);halo.position.y+=.16
    haloUntil=performance.now()+7000
  }
  const pen=level===1?hay(scene,options.blockers,options.occluders):undefined
  const glow=level===1?passage(scene):undefined
  const shelter = new T.Box3(new T.Vector3(2.54,-.2,12.05),new T.Vector3(5.46,2.05,14.33))
  const safe=()=>level===2&&shelter.containsPoint(feet())
  let decoyReady=0,footfall=0,beats=0
  function decoy(){
    if(level>2||phase!=='playing'||hiddenAt||feet().y< -.5)return
    const now=performance.now()
    if(safe()){notify('В убежище тихо.');return}
    if(now<decoyReady){notify('Шаги через '+Math.ceil((decoyReady-now)/1000)+' с');return}
    if(brain==='chase'&&bodyVisible(actor.position.clone().setY(1.48))){notify('Сначала скройся из виду.');return}
    const dir=camera.getWorldDirection(new T.Vector3()).setY(0).normalize()
    for(let i=8;i>=3;i--){
      const point=nav.snap(feet().addScaledVector(dir,i))
      if(!point||outside&&!outside.snap(point))continue
      if(brain==='chase'){brain='lost';memoryUntil=0}
      noise(point,50,now)
      decoyReady=now+22000;footfall=now;beats=5
      notify('Ложные шаги · '+i+' м');return
    }
    notify('Направь взгляд на свободный участок.')
  }
  const dealer=level===2?trader(scene):undefined
  let sheltered=false
  let tractorStage=0,warmUntil=0
  const ignition=new T.Group()
  if(level===1){
    const board=new T.Mesh(new T.BoxGeometry(1.16,.9,.13),iron)
    board.position.set(-14.86,1.44,10.92);scene.add(board)
    sign(scene,'ТРАКТОР',-14.86,1.72,11,1.04)
    const gold=new T.MeshBasicMaterial({color:0xffbb4e})
    const loop=new T.Mesh(new T.TorusGeometry(.105,.026,6,14),gold)
    loop.position.y=.12;ignition.add(loop)
    const shaft=new T.Mesh(new T.BoxGeometry(.045,.26,.055),gold)
    shaft.position.y=-.09;ignition.add(shaft)
    const tooth=new T.Mesh(new T.BoxGeometry(.14,.06,.05),gold)
    tooth.position.set(.05,-.2,0);ignition.add(tooth)
    ignition.position.set(-14.86,1.34,11.06);scene.add(ignition)
  }
  let removed=false
  const kit=level===1?equipment(scene,options.blockers,level):undefined
  let goatLine=0,ratReady=0,memoryUntil=0,releaseAt=0,ropeTied=false,goatReady=0,coinCount=0
  let nextPatrol=0,quietUntil=0,stillTime=0,nextMutter=0
  let nextHint=Infinity
  function progress(){nextHint=performance.now()+(options.nightmare?195000:90000)}
  let ammoInBox=level===2?1:Math.random()<.9?1:2
  const ammoName=(qty:number)=>qty===1?'Дротик':'Дротики'
  if(level!==1) workshop.visible=false
  const bell=new T.Group()
  group.add(bell);bell.visible=level===1
  bell.position.copy(position(layout.start)).add(new T.Vector3(1.3,0,-1.7))
  mesh(bell,new T.CylinderGeometry(.065,.14,.94,8),iron,0,.47,0)
  mesh(bell,new T.CylinderGeometry(.21,.21,.08,12),painted,0,.96,0)
  mesh(bell,new T.SphereGeometry(.14,12,8),amber,0,1.02,0)
  let bellUntil=0
  function unlock(message:string){
    phase='won'
    options.freeze(true)
    options.sfx?.('creak')
    const start=performance.now()
    function swing(){
      const f=Math.min(1,(performance.now()-start)/730)
      leaf.rotation.y=(level===1?-1:1)*1.45*Math.sin(f*Math.PI/2)
      if(f<1)requestAnimationFrame(swing)
      else if(level===1){
        const close=(now:number)=>{
          const progress=T.MathUtils.smoothstep(now-start,1050,1740)
          leaf.rotation.y=-1.45*(1-progress)
          if(progress<1)requestAnimationFrame(close)
          else {options.sfx?.('click');end(true,message)}
        }
        requestAnimationFrame(close)
      }else end(true,message)
    }
    swing()
  }

  const actor = new T.Group()
  group.add(actor)
  const hunterRig = createHunterModel(rival.kind)
  actor.add(hunterRig.group)
  actor.visible = false

  const ray = new T.Raycaster()
  const direction = new T.Vector3()
  const forward = new T.Vector3()
  const sight = new T.Vector3()
  const delta = new T.Vector3()
  const previousCamera = new T.Vector3()
  const lastKnown = new T.Vector3()
  const navStart = position(layout.start)
  let nav: ReturnType<typeof makeNavigation>
  let phase: Phase = 'idle'
  let quietWalk=0
  let memoryPlayed=false
  let brain: Brain = 'patrol'
  let deadline = 0
  let stunnedUntil = 0
  let protectedUntil = 0
  let interestUntil = 0
  let nextRoute = 0
  let nextListen=0
  const trailDirection=new T.Vector3()
  let nextStep = 0
  let nextAttack = 0
  let patrol = 0
  let outside:typeof nav|undefined
  const circuit:number[]=[]
  function waypoint(){
    if(!circuit.length){
      layout.patrol.forEach((p,i)=>{
        if(!outside||outside.snap(position(p)))circuit.push(i)
      })
      for(let i=circuit.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));[circuit[i],circuit[j]]=[circuit[j],circuit[i]]
      }
    }
    return circuit.pop()??0
  }
  const used=new Set<number>()
  let nextThought=0
  function thought(i:number,now:number){
    if(used.has(i)||now<nextThought||now<feedbackUntil||!options.canSpeak())return
    used.add(i);nextThought=now+38000
    notify('Никита · '+thoughts[i],now)
    feedbackUntil=now+Math.max(3000,thoughts[i].length*60)
  }
  let hp = 2
  let rounds = 0
  let key = false
  let running = false
  let route: T.Vector3[] = []
  let feedback = ''
  let feedbackUntil = 0
  let install: { object: T.Group; time: number } | undefined
  let speed = 0
  let travel = 0
  const parts = level===1 ? alfaParts : []
  const slots: (string | undefined)[] = [undefined, undefined, undefined]
  let selected = 0
  const isPart = (id: string) => id.startsWith('part')
  const partIndex = (id: string) => Number(id.slice(4))
  function give(id: string) {
    const free = slots.indexOf(undefined)
    if (free < 0) return false
    progress()
    slots[free] = id
    selected=free
    options.voice?.hero(1)
    options.sfx?.('pickup')
    return true
  }
  function take(id: string) {
    const at = slots.indexOf(id)
    if (at >= 0) slots[at] = undefined
  }
  function has(id: string) {
    return slots.includes(id)
  }
  function selectedId() {
    return slots[selected]
  }
  const fitted = new Set<number>()
  const loot: { object: T.Group; index: number }[] = []
  const extras: { def: ExtraEscape; object: T.Group; taken: boolean }[] = []
  const questItems: { def: QuestStep; object: T.Group; taken: boolean }[] = []
  let questIndex = 0
  const scans=[[1,-9,-2.22],[4,3.3,4.38],[6,11,6.18]]
  const ticket=[1,4,6]
  if(level===4)for(let i=2;i>0;i--){
    const j=Math.floor(placement()*(i+1))
    ;[ticket[i],ticket[j]]=[ticket[j],ticket[i]]
  }
  let stamps=0
  const receipt=()=>ticket.slice(stamps).map(i=>'0'+i).join(' → ')
  function rewind(){
    options.kit13.rewind();options.voice?.hero(20)
    stamps=0
    options.placePlayer(0,10,0,0)
    options.sfx?.('receipt')
    notify((options.lastDeath?'Прошлая смерть · '+new Date(options.lastDeath).toLocaleTimeString('ru-RU'):'03:00')+' · Пробей чек по рядам '+receipt())
  }
  let keyObject: T.Group | undefined
  let noteObject: T.Group | undefined
  let hideWitnessed = false
  let patrolStuckAt = 0
  let patrolStuckPos = new T.Vector3()
  let entryPoint:T.Vector3|undefined
  let hiddenAt: HidingSpot | undefined
  let crateAnim: { start: number, mode: 'enter' | 'exit', spot: HidingSpot, moved: boolean } | undefined
  let checkStart = 0
  let checkSpot: HidingSpot | undefined
  let nextCall = 0
  let ending = false
  let chaseActive=false
  let lossReason=''
  let lastCountdown = -1
  let nextAmbient = 0
  let lightEvent: { light: T.PointLight, intensity: number, until: number } | undefined
  let silhouette: T.Group | undefined
  let silhouetteUntil = 0
  let silhouetteMaterial: T.MeshBasicMaterial | undefined

  function notify(message: string, now = performance.now()) {
    feedback = message
    feedbackUntil = now + (message.length>55?6000:2100)
  }

  function clearAmbient() {
    if (lightEvent) {
      lightEvent.light.intensity = lightEvent.intensity
      lightEvent = undefined
    }
    if (silhouette) {
      silhouette.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()})
      silhouetteMaterial?.dispose()
      scene.remove(silhouette)
      silhouette = undefined
      silhouetteMaterial = undefined
    }
  }

  function ambientEvent(now: number) {
    if (hiddenAt || ending || brain === 'chase' || brain === 'checking' || brain === 'stunned') return
    const roll = Math.random()
    if(roll<.1){playSound(855,.5);notify('Издалека донёсся звон.',now);return}
    if(roll<.16){options.scare?.();options.sfx?.('light_pop');return}
    if (roll < .3) { options.sfx?.('distant_step'); return }
    if (roll < .55) { options.sfx?.('creak'); return }
    if (roll < .78) {
      if (lightEvent) return
      const lights: T.PointLight[] = []
      scene.traverse(object => {
        if (object instanceof T.PointLight && object.visible && object.intensity > 1.2) lights.push(object)
      })
      const nearby = lights.filter(light => light.position.distanceTo(feet()) < 24)
      const pool = nearby.length ? nearby : lights
      if (!pool.length) { options.sfx?.('distant_step'); return }
      const light = pool[Math.floor(Math.random() * pool.length)]
      lightEvent = { light, intensity: light.intensity, until: now + 2400 + Math.random() * 2600 }
      light.intensity = 0
      options.sfx?.('light_pop')
      return
    }
    if (silhouette) return
    const from = feet()
    camera.getWorldDirection(forward)
    const ahead = layout.patrol.filter(point => {
      const target = position(point)
      const distance = horizontal(from, target)
      const facing=target.clone().sub(from).normalize().dot(forward)
      return facing>.44&&facing<.88&&distance>5&&distance<15&&Math.abs(target.y-from.y)<1.6&&visible(eye(),target.setY(target.y+1.5))
    })
    if (!ahead.length) { options.sfx?.('distant_step'); return }
    const spot = position(ahead[Math.floor(Math.random() * ahead.length)])
    const shape = new T.Group()
    const shade = new T.MeshBasicMaterial({ color: 0x060807, transparent: true, opacity: .8, depthWrite: false })
    silhouetteMaterial = shade
    const torso = new T.Mesh(new T.CapsuleGeometry(.24, .82, 4, 8), shade)
    torso.position.y = .95
    shape.add(torso)
    const head = new T.Mesh(new T.SphereGeometry(.17, 8, 6), shade)
    head.position.y = 1.63
    shape.add(head)
    shape.position.copy(spot)
    shape.rotation.y = Math.atan2(from.x - spot.x, from.z - spot.z)
    scene.add(shape)
    silhouette = shape
    silhouetteUntil = now + 1600
  }

  const treeHit=new T.Vector3(),upSight=new T.Vector3(0,1,0)
  function visible(from: T.Vector3, to: T.Vector3) {
    direction.subVectors(to, from)
    const range = direction.length()
    if (range < .1) return true
    ray.set(from, direction.multiplyScalar(1 / range))
    ray.far = range - .08
    if(layout.trunks)for(const trunk of layout.trunks){
      const hit=ray.ray.intersectBox(trunk,treeHit)
      if(hit&&hit.distanceToSquared(from)<ray.far*ray.far)return false
    }
    return ray.intersectObjects(options.occluders, false).length === 0
  }

  // Five columns and five rows across the current silhouette. At 20% cover contact breaks.
  const sideSample=new T.Vector3(),bodySample=new T.Vector3()
  function bodyVisible(from:T.Vector3){
    const base=feet()
    if(safe()||pen?.inside(base))return false
    // Opaque to the hunter only. The player can still reach the coil inside the bay.
    if(layout.relay){
      direction.copy(base).addScaledVector(upSight,1.22).sub(from)
      const length=direction.length()
      ray.ray.set(from,direction.normalize())
      for(const screen of layout.relay.screens){
        if(ray.ray.intersectBox(screen,treeHit)&&treeHit.distanceToSquared(from)<length*length)return false
      }
    }
    const height=eye().y-base.y<1.24?1.19:1.62
    const side=sideSample.set(from.z-base.z,0,base.x-from.x).normalize()
    const sample=bodySample
    let blocked=0
    for(const row of [.08,.32,.55,.77,.94]){
      for(let col=-2;col<=2;col++){
        sample.copy(base).addScaledVector(side,col*(row>.9?.061:.106))
        sample.y+=height*row
        if(!visible(from,sample)&&++blocked>=5)return false
      }
    }
    return true
  }
  function lookingAt(point: T.Vector3, distance: number, tolerance = .65) {
    const origin = eye()
    delta.subVectors(point, origin)
    const range = delta.length()
    if (range > distance || range < .05) return false
    camera.getWorldDirection(forward)
    return forward.dot(delta) > 0 &&
      delta.clone().cross(forward).length() < tolerance && visible(origin, point)
  }

  function noise(source: T.Vector3, range: number, now: number) {
    if(removed||safe()||feet().y< -2)return
    if(phase==='playing')for(const a of pack){
      if(a.chasing||a.stun>now||horizontal(a.rig.group.position,source)>range)continue
      a.until=now+4200;a.target.copy(source);a.next=0
    }
    if (phase !== 'playing' || brain === 'chase' || brain === 'stunned' ||
        horizontal(actor.position, source) > range + level) return
    if(outside&&!outside.snap(source))return
    const estimate = source.clone()
    estimate.x += Math.random() * 1.6 - .8
    estimate.z += Math.random() * 1.6 - .8
    const heard = nav.snap(estimate) ?? nav.snap(source)
    if (!heard) return
    lastKnown.copy(heard)
    brain = 'noise'
    interestUntil = now + 9000
    nextRoute = 0
    options.voice?.say('noise')
    options.sfx?.('hunter_alert', horizontal(actor.position, feet()), rival.kind)
  }

  function end(won: boolean, message: string) {
    options.sfx?.('chase_stop')
    clearAmbient()
    phase = won ? 'won' : 'lost'
    finish(won, message)
  }

  function triggerScare(captor:HunterSpec=rival,model=actor,reason='') {
    if(ending)return
    ending=true;lossTime=performance.now();lossReason=reason||'Никита пойман. Искатель — '+captor.name+'.'
    model.visible=true
    clearAmbient();options.freeze(true);options.sfx?.('chase_stop')
    if(!reason&&captor.kind==='busya')options.voice?.say('win',captor.name)
    else if(!options.custom?.('loss')){playSound(92,1.2);playSound(47,2.2);options.sfx?.('stinger')}
  }

  function addFuel(object: T.Group) {
    const fuel = options.fuelModel?.()
    if (fuel) object.add(fuel)
    else {
      mesh(object, new T.BoxGeometry(.28, .36, .18), painted, 0, 0, 0)
      mesh(object, new T.BoxGeometry(.1, .05, .05), iron, 0, .21, 0)
      mesh(object, new T.CylinderGeometry(.028, .028, .14, 8), iron, .13, .18, 0)
    }
  }

  // The root stays at the support point. Keep the visual and aiming centre
  // separate so dropping a pickup can reuse it at any floor height.
  const pad = material(0x58402c)
  const falls=new Map<T.Group,{y:number,start:number}>()
  function release(item:T.Group,spot:T.Vector3){
    rest(item,spot)
    falls.set(item,{y:item.position.y,start:performance.now()})
    item.position.y+=.86
  }
  const floorRay = new T.Raycaster()
  const down = new T.Vector3(0, -1, 0)
  function rest(object: T.Group, at: T.Vector3) {
    floorRay.set(at.clone().addScaledVector(down, -.24), down)
    floorRay.far = .5
    const support = floorRay.intersectObjects(scene.children.filter(o => o !== group && o instanceof T.Mesh &&
      !(o instanceof T.InstancedMesh)), false)[0]
    object.position.copy(at)
    object.position.y = support?.point.y ?? at.y
    object.updateMatrixWorld(true)
  }

  function place(object: T.Group, label: string, width: number, flat = false) {
    const at = object.position.clone()
    const model = new T.Group()
    model.add(...object.children.slice())
    if (flat) model.rotation.x = Math.PI / 2
    const box = new T.Box3().setFromObject(model, true)
    const extent = box.getSize(new T.Vector3())
    const scale = Math.min(1, width / Math.max(extent.x, extent.y, extent.z))
    model.scale.setScalar(scale)
    const middle = box.getCenter(new T.Vector3())
    model.position.set(-middle.x, -box.min.y, -middle.z).multiplyScalar(scale)
    model.position.y += .028
    object.name = 'pickup:' + label
    object.add(model)
    const w = Math.max(.31, extent.x * scale + .1)
    const d = Math.max(.22, extent.z * scale + .08)
    if(!object.userData.loose){
    mesh(object, new T.BoxGeometry(w, .028, d), pad, 0, .014, 0)
    for (const side of [-1, 1]) mesh(object, new T.BoxGeometry(.012, .002, d), amber, side * (w / 2 - .025), .029, 0)
    }else model.position.y-=.027
    object.userData.center = .028 + extent.y * scale / 2
    group.add(object)
    rest(object, at)
  }

  const focus = new T.Vector3()
  function aimed(object: T.Group) {
    focus.copy(object.position)
    focus.y += object.userData.center
    return lookingAt(focus, 2.85, .42)
  }

  let training=false
  function start(practice=false) {
    training=practice
    if(training)removed=true
    if (phase !== 'idle') return
    nav = makeNavigation(layout.bounds, level===2?options.blockers.concat(shelter):options.blockers, navStart, options.surfaceAt)
    if(level===1){
      const exclusion=[[-4.2,-5.8,8.2,6],[-9,3,4.6,4.2],[17.5,5.5,6.4,4.8],[-16.8,8.4,5.4,4.6],[4,14,4,3.6]]
      const closed=exclusion.map(([x,z,w,d])=>new T.Box3(new T.Vector3(x-w/2,0,z-d/2),new T.Vector3(x+w/2,4,z+d/2)))
      outside=makeNavigation(layout.bounds,options.blockers.concat(closed),navStart)
    }
    const available = layout.supplies.map(position).filter(point => {
      const snapped = nav.snap(point)
      return snapped && horizontal(point, snapped) < .8
    })
    if (available.length < parts.length + 1) throw new Error('Недостаточно доступных мест для игровых предметов.')
    const hunterStart = nav.snap(position(layout.hunter))
    if (!hunterStart) throw new Error('На карте нет доступной точки старта Hunter.')
    actor.position.copy(hunterStart)
    for (let i = 0; level!==3 && i <= parts.length; i++) {
      const j = i + Math.floor(placement() * (available.length - i))
      if(i===parts.length){
        const prior=options.fixed?null:sessionStorage.getItem('lastDart'+level)
        const ok=available.slice(i).filter(v=>v.x+','+v.z!==prior&&loot.every(o=>horizontal(v,o.object.position)>.7))
        const v=ok[Math.floor(placement()*ok.length)]??available[j]
        available[j]=v;if(!options.fixed)sessionStorage.setItem('lastDart'+level,v.x+','+v.z)
      }
      const chosen = available[j]
      available[j] = available[i]
      const object = new T.Group()
      object.position.copy(chosen)
      if (i < parts.length) {
        const model = new T.Group()
        model.scale.setScalar(.78)
        modelPart(model, i)
        if (i === 0 || i === 2 || i === 3) model.rotation.x = Math.PI / 2
        object.add(model)
      } else {
        object.userData.loose=true

        object.rotation.y=.83
        mesh(object, new T.CylinderGeometry(.012, .012, .34, 6), iron, 0, 0, 0).rotation.x = Math.PI / 2
        mesh(object, new T.ConeGeometry(.03, .09, 6), amber, 0, 0, .2).rotation.x = Math.PI / 2
        for (const side of [-1, 1]) {
          mesh(object, new T.BoxGeometry(.005, .07, .09), beacon, 0, side * .03, -.15)
        }
      }
      place(object, parts[i] ?? ammoName(ammoInBox), object.userData.loose?.49:i === 2 ? .48 : .355)

      if(level===1&&i===0)object.position.set(-6.07,.846,12.41)
      if(level===1&&i===1)object.position.set(19.45,1.37,8.52)
      if(level===1&&i===3)object.position.set(7.5,1.2,-4.41)
      loot.push({ object, index: i })
    }
    const reserved=loot.map(o=>o.object.position)
    function vary(p:T.Vector3){
      const picks:T.Vector3[]=[]
      for(let j=0;j<32;j++){
        const a=j*2.4,r=.45+(j%8)*.22
        const q=nav?.snap(new T.Vector3(p.x+r*Math.sin(a),p.y,p.z+r*Math.cos(a)))
        if(q&&Math.abs(q.y-p.y)<.45&&horizontal(q,p)<2.2&&horizontal(q,p)>.34&&
          !reserved.some(v=>horizontal(q,v)<.75))picks.push(q)
      }
      if(options.nightmare&&picks.length){
        const origin=position(layout.start)
        picks.sort((a,b)=>horizontal(b,origin)-horizontal(a,origin))
        picks.length=Math.ceil(picks.length/4)
      }
      const chosen=picks[Math.floor(placement()*picks.length)]??p
      reserved.push(chosen);return chosen
    }
    for (const def of layout.extras ?? []) {
      const object = new T.Group()
      object.position.copy(layout.tide?position(def.item):vary(position(def.item)))
      if (def.id === 'rope') {
        const coil = new T.Group()
        for (let ring = 0; ring < 3; ring++) {
          const loop = mesh(coil, new T.TorusGeometry(.17 - ring * .02, .022, 6, 16), painted, 0, 0, 0)
          loop.rotation.x = Math.PI / 2
          loop.rotation.z = ring * .4
        }
        object.add(coil)
      } else if (def.id === 'tractor') {
        addFuel(object)
      } else {
        mesh(object, new T.TorusGeometry(.06, .018, 6, 12), amber, 0, .1, 0)
        mesh(object, new T.BoxGeometry(.02, .18, .02), amber, 0, -.02, 0)
        mesh(object, new T.BoxGeometry(.05, .02, .02), amber, .03, -.1, 0)
        mesh(object, new T.BoxGeometry(.05, .02, .02), amber, -.03, -.12, 0)
      }
      place(object, def.itemName, .32, def.id === 'garage')
      if(layout.tide||level===3)object.position.copy(position(def.item))
      extras.push({ def, object, taken: false })
    }
    for (const def of layout.quest ?? []) {
      const object = new T.Group()
      object.position.copy(layout.tide?position(def.item):vary(position(def.item)))
      if (def.id === 'fuel') {
        addFuel(object)
      } else if (def.id === 'battery') {
        mesh(object, new T.BoxGeometry(.34, .24, .22), rubber, 0, 0, 0)
        mesh(object, new T.BoxGeometry(.3, .03, .18), beacon, 0, .12, 0)
        for (const x of [-.1, .1]) mesh(object, new T.CylinderGeometry(.022, .022, .07, 8), amber, x, .17, 0)
      } else {
        mesh(object, new T.TorusGeometry(.07, .022, 6, 12), amber, 0, .1, 0)
        mesh(object, new T.BoxGeometry(.025, .24, .025), amber, 0, -.04, 0)
        mesh(object, new T.BoxGeometry(.1, .025, .025), amber, .05, -.15, 0)
        mesh(object, new T.BoxGeometry(.05, .025, .025), amber, -.04, -.17, 0)
      }
      place(object, def.itemName, .31, def.id === 'winch' || def.id === 'bikekey')
      if(layout.tide||level===3)object.position.copy(position(def.item))
      questItems.push({ def, object, taken: false })
    }
    if (layout.keySpots?.length) {
      const spot = layout.keySpots[Math.floor(placement() * layout.keySpots.length)]
      const object = new T.Group()
      object.position.copy(vary(position(spot)))
      mesh(object, new T.TorusGeometry(.075, .02, 6, 14), amber, 0, .09, 0)
      mesh(object, new T.BoxGeometry(.026, .26, .026), amber, 0, -.05, 0)
      mesh(object, new T.BoxGeometry(.11, .026, .026), amber, .05, -.16, 0)
      mesh(object, new T.BoxGeometry(.06, .026, .026), amber, -.03, -.18, 0)
      place(object, 'Ключ', .23, true)
      keyObject = object
    }
    const notePoint=layout.secret?vary(position(layout.secret.point)):null
    if (notePoint && options.note && !options.note.found) {
      const object = new T.Group()
      object.position.copy(notePoint)
      mesh(object, new T.BoxGeometry(.24, .012, .32), paper, 0, 0, 0)
      for (const line of [-.09, -.02, .05]) {
        mesh(object, new T.BoxGeometry(.16, .004, .012), amber, 0, .008, line)
      }
      place(object, 'Записка', .27)
      noteObject = object
    }
    if(kit)kit.key.position.copy(vary(kit.key.position)).setY(.2)
    previousCamera.copy(feet())
    group.visible = true
    deadline = performance.now() + (level===1?29200:level===3&&!options.nightmare?45000:20000)
    phase = 'preparing'
    if(training)beginHunt(performance.now())
  }

  function hide(spot: HidingSpot) {
    options.sfx?.('hide')
    options.voice?.hero(0)
    entryPoint=feet().clone()
    hiddenAt = spot
    checkSpot = undefined
    checkStart = 0
    const now = performance.now()
    const spotPos = new T.Vector3(spot.x, spot.y ?? 0, spot.z)
    const hunterEye = sight.copy(actor.position)
    hunterEye.y += rival.height * .78
    const facing=(entryPoint.x-actor.position.x)*Math.sin(actor.rotation.y)+(entryPoint.z-actor.position.z)*Math.cos(actor.rotation.y)
    const seen=phase==='playing' && (brain==='chase'||(
      inView(rival,horizontal(actor.position,entryPoint),facing)&&bodyVisible(hunterEye)))
    if(spot.crate){
      memoryUntil=0;brain='patrol';route=[];nextRoute=0;lastKnown.copy(position(layout.patrol[patrol]))
      for(const a of pack){a.chasing=false;a.until=0;a.next=0}
    }
    hideWitnessed = seen&&!spot.crate
    if (seen&&!spot.crate) {
      lastKnown.copy(spotPos)
      brain = 'noise'
      interestUntil = now + 9000
      nextRoute = 0
    }
    options.freeze(true)
    playSound(300, .1)

    if (spot.crate && options.crateLid) {
      crateAnim = { start: performance.now(), mode: 'enter', spot, moved: false }
      options.sfx?.('crate_open')
      notify('Вы открываете крышку ящика…')
    } else {
      options.placePlayer(spot.x, spot.z, spot.y,spot.viewYaw??Math.PI+(spot.face??0))
      notify('Вы спрятались. Действие — выйти.')
    }
  }

  function leaveHiding(spot: HidingSpot) {
    if (spot.crate && options.crateLid) {
      crateAnim = { start: performance.now(), mode: 'exit', spot, moved: false }
      options.sfx?.('crate_open')
      return
    }
    hiddenAt = undefined
    hideWitnessed = false
    options.freeze(false)
    const face = spot.face ?? 0
    if(entryPoint)options.placePlayer(entryPoint.x,entryPoint.z,entryPoint.y)
    else options.placePlayer(spot.x + Math.sin(face) * .95, spot.z + Math.cos(face) * .95, spot.y)
    entryPoint=undefined
    notify('Вы вышли из укрытия.')
  }

  function advanceInstall(now:number){
    if (install) {
      const progress = Math.min(1, (now - install.time) / 390)
      install.object.scale.setScalar(Math.max(.01, progress))
      if (progress >= 1) install = undefined
    }
  }

  function action(): Action | undefined {
    if (depart||ending || (phase !== 'preparing' && phase !== 'playing')) return
    if(dealer&&safe()){
      const conversation=dealer.action(lookingAt,line=>{options.clue?.(8);notify(line);feedbackUntil=performance.now()+Math.max(3000,line.length*64)})
      if(conversation)return conversation
    }
    if(!hiddenAt){const extra=options.kit13.action(feet(),lookingAt,options.placePlayer,notify);if(extra)return extra}
    if(layout.relay&&!hiddenAt){
      const task=layout.relay.action(lookingAt,feet(),notify,id=>{
        if(id.startsWith('code'))options.custom?.(id)
        else options.sfx?.(id)
      })
      if(task)return task
    }
    if(glow&&!hiddenAt){
      const p=feet(),below=p.y< -2
      if(p.y>6)return {label:'Спуститься по лестнице',act(){onRoof=false;options.placePlayer(16.5,-7.4,0,Math.PI)}}
      if(Math.hypot(p.x-16.5,p.z+8)<2.1)return {label:'Подняться на водонапорку',act(){onRoof=true;options.placePlayer(16.5,-9.3,7.55,0)}}
      for(const [i,[x,z]] of shafts.entries()){
        if(Math.hypot(p.x-x,p.z-z)>(below?1.86:1.55))continue
        if(!below&&!lookingAt(new T.Vector3(x,.13,z),2.6,.5))continue
        return {label:below?'Подняться · '+(i?'мастерская':'Сенька Бабкаёб'):'Спуститься в прокоп',act(){
          options.placePlayer(x,z,below?0:-4,below?(i?0:Math.PI):i?Math.PI:Math.PI/2)
          options.sfx?.('tunnel');progress()
        }}
      }
      if(below)return
    }
    if (hiddenAt) {
      return { label: crateAnim ? '…' : 'Выйти из укрытия', act() {
        if (crateAnim) return
        leaveHiding(hiddenAt!)
      } }
    }
    for (const spot of layout.hiding ?? []) {
      const here = feet()
      if (Math.abs(here.y - (spot.y ?? 0)) > .38 || Math.hypot(here.x - spot.x, here.z - spot.z) > 1.5) continue
      camera.getWorldDirection(forward)
      const toward = new T.Vector3(spot.x - here.x, 0, spot.z - here.z).normalize()
      if (forward.x * toward.x + forward.z * toward.z < .15) continue
      return { label: 'Спрятаться · ' + spot.label, act() { hide(spot) } }
    }
    if(still){
      const now=performance.now()
      if(still.bottle.visible&&lookingAt(still.target,2.4,.4))return {label:'Взять водку',act(){
        still.bottle.visible=false;bottle=true;options.voice?.hero(1);notify('Нажми действие ещё раз, чтобы выпить')
      }}
      if(bottle)return {label:'Выпить · Q вернуть на стол',act(){bottle=false;drinkAt=performance.now();options.sfx?.('drink');notify('Найди корову в хлеву')}}
      if(cows.some(cow=>horizontal(feet(),cow)<2.9&&lookingAt(cow,3.2,1.5))){
        if(now>milkTime)milk=0
        return {label:'Доить корову · '+milk+'/5 · 6 секунд',act(){
          if(!milk)milkTime=performance.now()+6000
          if(!milk)options.custom?.('milk')
          if(++milk===5){notify(now-drinkAt<21000?'Молоко помогло. В голове прояснилось.':'Подоил корову. Выпил свежее молоко.');drinkAt=-Infinity;milk=0}
        }}
      }
    }
    if(level===1&&lookingAt(new T.Vector3(18.78,.13,4.31),2.65,.42))return {label:'Позвать крысу',act(){
      if(performance.now()<ratReady)return
      scene.userData.ratAt=performance.now();ratReady=performance.now()+8120;options.clue?.(7);options.custom?.('rat');notify('Крыса: За крышку чё дашь? На ней написано «Возврат».')
    }}
    if(pen&&pen.inside(feet())&&lookingAt(pen.target,2.1,.82))return {label:'Погладить козу',act(){
      const now=performance.now()
      if(now<goatReady||!pen.lick())return
      options.clue?.(6)
      const line=goatLine++%3
      goatReady=now+[2700,3100,3900][line]
      options.custom?.(['goat','goatOld','coinGoat'][line])
      notify(['Сенька жуёт чек. «За тару тоже бабки дают!»','Э, сука, чё делаешь?','Монету закинь, да!'][line])
      noise(pen.target,13,now)
    }}

    if(kit&&!kit.found&&lookingAt(kit.key.position,2.55,.47))return {label:'Взять ключ с меткой',act(){
      if(phase!=='playing'){notify('Охота ещё не началась.');return}
      kit.collect();options.voice?.hero(1);progress();options.sfx?.('pickup');notify('Ключ на связке · подойдёт к ящику с полосами.')
    }}
    if(kit&&!kit.equipped&&lookingAt(kit.target,2.6,.72))return {label:kit.label(),act(){
      if(phase!=='playing'){notify('Во время осмотра ящик заперт');return}
      if(kit.found){progress();options.sfx?.('crate_open')}
      else options.sfx?.('click')
      notify(kit.use())
      if(kit.equipped)options.voice?.hero(1)
    }}
    if(chest.available()&&lookingAt(chest.target,2.65,.58))return {label:'Открыть сундук',act(){
      const won=chest.open()
      if(won===undefined)return
      options.sfx?.('crate_open')
      if(won){coinCount++;options.voice?.hero(1);options.collect();playSound(988,.45)}
      progress();notify(won?(training?'Тренировка · жетон не начисляется':'Никита · '+thoughts[12]+' Жетон добавлен в коллекцию'):'Внутри только пыль…')
      noise(chest.target,10,performance.now())
    }}
    if(layout.tide){
      if(depart)return
      if(lookingAt(new T.Vector3(0,.94,-14.89),3,1.44)){
        const ready=rescue&&performance.now()-called>=6000
        return {label:ready?'Сесть на катер и отплыть':rescue?'Катер подходит…':'Осмотреть причал',act(){
          if(!ready){notify(rescue?'Дождись швартовки.':'Подай сигнал светом маяка или звоном колокола.');return}
          depart=performance.now();options.freeze(true);options.sfx?.('chase_stop');options.sfx?.('engine')
          notify(rescue==='rope'?'Лоцман услышал колокол. Отходим!':'Лоцман заметил маяк. Отходим!')
        }}
      }
      if(lookingAt(receiver,2.4,.43))return {label:'Вкл. / выкл. радио',act(){options.custom?.('radio');options.clue?.(3);notify('Береговая: Рация кордона замкнула на кассу 03. Снимите трубку!')}}
      if(rescue)return
      if(!powered&&lookingAt(breaker,2.6,.65))return {label:'Отключить зарядку',act(){
        powered=true;options.sfx?.('light_pop');notify('Зарядка отключена. Забери аккумулятор из ящика в лодочной.')
      }}
      if(lookingAt(new T.Vector3(-19,1.17,3.48),3,1)){
        return {label:'Прочесть журнал сигналов',act(){learned=true;notify('Сигнал вызова · '+code+' удара подряд.');progress()}}
      }
      if(!has('extra_rope')&&lookingAt(new T.Vector3(12,1.46,-4.67),2.85,.94))
        return {label:'Осмотреть колокол',act(){notify('Оборван фал. Запасной канат хранили в лодочной.')}}
    }
    if(level===4&&lookingAt(new T.Vector3(0,2.55,-12.35),3.7,.42)){
      return {label:'Проверить табло',act(){
        options.sfx?.('receipt')
        notify('Смена 03:00. Ключ за шестым рядом, батарея за первым.')
      }}
    }
    if(level===1&&lookingAt(bell.position.clone().setY(1.06),2.6,.32))return {label:'Позвонить · отвлечь искателя',act(){
      if(performance.now()<bellUntil)return
      bellUntil=performance.now()+6500
      playSound(855,.7)
      noise(bell.position,38,performance.now())
      notify(layout.hint??'Ключ у Буси. Остановите её дротиком или соберите «Альфу».')
    }}
    const huntStarted = phase === 'playing'

    for (const item of questItems) {
      if (item.taken || !item.object.visible || !aimed(item.object)) continue
      if(layout.tide&&!powered)return {label:'Аккумулятор подключён',act(){
        highlight(breaker);notify('Сначала отключи зарядку в будке «Электрик».')
      }}
      return { label: 'Подобрать · ' + item.def.itemName, act() {
        if (!huntStarted) { notify('Охота ещё не началась.'); return }
        if (!give('quest_' + item.def.id)) { notify('Все три слота заняты. Освободите место (Q).'); return }
        item.taken = true
        item.object.visible = false
        playSound(460, .12)
        noise(feet(), 5, performance.now())
        notify(item.def.itemName + ' в слоте ' + (slots.indexOf('quest_' + item.def.id) + 1) + '.')
      } }
    }
    if(level===4&&questIndex===1&&stamps<3){
      for(const [id,x,z] of scans){
        if(lookingAt(new T.Vector3(x,1.36,z),2.6,.6))return {label:'Пробить чек · 0'+id,act(){
          if(id!==ticket[stamps]){rewind();return}
          stamps++;progress();options.sfx?.('receipt')
          notify(stamps===3?'Петля разорвана. С ключом к выходу!':'Далее · '+receipt())
        }}
      }
      if(lookingAt(exit.clone().setY(1),2.6,.8))return {label:'Сверить чек',act(){notify('Остались ряды '+receipt())}}
      return
    }
    const step = layout.quest?.[questIndex]
    if (step) {
      sight.copy(position(step.device)).y += .95
      if (lookingAt(sight, 2.6, .9)) {
        if (!has('quest_' + step.id)) return { label: 'Осмотреть · ' + step.itemName, act() {
          if(layout.tide&&!powered){highlight(breaker);notify('Отключи зарядку у электрика.');return}
          highlight(questItems[questIndex].object.position);notify('Нужен предмет · '+step.itemName)
        } }
        return { label: step.deviceLabel, act() {
          if (!huntStarted) { notify('Охота ещё не началась.'); return }
          take('quest_' + step.id)
          progress()
          questIndex++
          if(level===4&&questIndex===1){rewind();return}
          if(signal&&step.id==='battery'){
            signal.visible=true
            options.sfx?.('rail')
          }
          options.sfx?.(step.id==='train'?'rail':level===4?'receipt':'install')
          const next = layout.quest?.[questIndex]
          if (next) {
            notify(step.success + ' ' + next.hint)
          } else {
            if(layout.tide)requestBoat(step.id)
            else if(level===4)unlock(step.success)
            else end(true, step.success)
          }
        } }
      }
    }

    for (const extra of extras) {
      if (extra.taken || !extra.object.visible || !aimed(extra.object)) continue
      return { label: 'Подобрать · ' + extra.def.itemName, act() {
        if (!huntStarted) { notify('Охота ещё не началась.'); return }
        if (!give('extra_' + extra.def.id)) { notify('Все три слота заняты. Освободите место (Q).'); return }
        extra.taken = true
        extra.object.visible = false
        playSound(460, .12)
        noise(feet(), 5, performance.now())
        notify(extra.def.itemName + ' в слоте ' + (slots.indexOf('extra_' + extra.def.id) + 1) + '.')
      } }
    }
    if(level===1&&lookingAt(ignition.position,2.6,.57)&&tractorStage<2){
      return {label:tractorStage?'Взять ключ зажигания':'Осмотреть щиток трактора',act(){
        if(!tractorStage){notify('Сначала заправь трактор соляркой.');return}
        ignition.visible=false;tractorStage=2;progress();playSound(510,.22)
        notify('Ключ зажигания у тебя. Вернись к трактору.')
      }}
    }
    if(level===1&&tractorStage&&lookingAt(new T.Vector3(7,.95,4.2),2.6,.9)){
      if(tractorStage===1)return {label:'Найти ключ зажигания',act(){highlight(ignition.position);notify('У южной двери мастерской, на щитке снаружи.')}}
      if(tractorStage===2)return {label:'Запустить двигатель',act(){
        tractorStage=3;warmUntil=performance.now()+12000;progress()
        options.sfx?.('engine');noise(feet(),42,performance.now());notify('Никита · '+thoughts[18]+' Двигатель шумит. Продержись 12 секунд и вернись за руль.')
      }}
      if(performance.now()<warmUntil)return {label:'Прогрев · '+Math.ceil((warmUntil-performance.now())/1000)+' с',act(){notify('Пока двигатель греется, отойди от трактора.')}}
      return {label:'Уехать на тракторе',act(){options.sfx?.('engine');end(true,'Никита выбрался с фермы на тракторе.')}}
    }
    for (const extra of extras) {
      if (!extra.taken || !has('extra_' + extra.def.id)) continue
      sight.copy(position(extra.def.device)).y += .95
      if (!lookingAt(sight, 2.6, .9)) continue
      if(extra.def.id==='tractor')return {label:'Заправить трактор',act(){
        if(!huntStarted){notify('Дождись начала охоты.');return}
        take('extra_tractor');tractorStage=1;progress();highlight(ignition.position)
        notify('Теперь нужен ключ зажигания. Щиток снаружи у южной двери мастерской.')
      }}
      if(layout.tide&&extra.def.id==='rope'&&!learned)return {label:'Проверить фал',act(){
        highlight(new T.Vector3(-19,1.17,3.48));notify('Прочти журнал на контейнере 03.')
      }}
      if(layout.tide&&!ropeTied)return {label:'Закрепить фал',act(){
        ropeTied=true;lastRing=performance.now();noise(feet(),18,lastRing);notify('Фал закреплён. Сделай '+code+' удара с интервалом в секунду.')
      }}
      return { label:layout.tide?'Ударить в колокол · '+rings+'/'+code:extra.def.deviceLabel, act() {
        if(layout.tide){
          const now=performance.now()
          if(now-lastRing<380)return
          if(now-lastRing>2600)rings=0
          lastRing=now;playSound(382,.78);noise(feet(),40,now)
          if(++rings<code){notify('Звон · '+rings+'/'+code);return}
        }
        options.sfx?.(extra.def.id==='service'?'tunnel':extra.def.id==='tractor'?'engine':extra.def.id==='garage'?'car_start':'crate_open')
        if(layout.tide){take('extra_'+extra.def.id);requestBoat(extra.def.id)}
        else if(extra.def.id==='service')unlock(extra.def.success)
        else end(true, extra.def.success)
      } }
    }

    for (const { object, index } of loot) {
      if (!object.visible || !aimed(object)) continue
      const dart = index === parts.length
      return {
        label: 'Подобрать · ' + (dart ? ammoName(ammoInBox) : parts[index]),
        act() {
          if (!huntStarted) { notify('Охота ещё не началась.'); return }
          if (dart && has('darts')) { notify('Дротики уже в слоте.'); return }
          const id = dart ? 'darts' : 'part' + index
          if (!give(id)) { notify('Все три слота заняты. Освободите место (Q).'); return }
          object.visible = false
          if (dart) rounds = ammoInBox
          playSound(440, .11)
          noise(feet(), 5, performance.now())
          notify(dart ? 'Зарядов для атаки: '+rounds : parts[index] + ' в слоте ' + (slots.indexOf(id) + 1))
        },
      }
    }

    if (noteObject?.visible && layout.secret && options.note && aimed(noteObject)) {
      return { label: 'Прочитать · ' + layout.secret.title, act() {
        if (!noteObject || !layout.secret || !options.note) return
        noteObject.visible = false
        progress();options.voice?.hero(16+level);options.note.collect()
        options.note.open(layout.secret.title, layout.secret.text)
        playSound(520, .1)
        notify('Записка добавлена в дневник.')
      } }
    }

    if (keyObject?.visible && aimed(keyObject)) {
      return { label: 'Подобрать · ключ от главной двери', act() {
        if (!huntStarted) { notify('Охота ещё не началась.'); return }
        if (!give('key')) { notify('Все три слота заняты. Освободите место (Q).'); return }
        key = true
        keyObject!.visible = false
        playSound(590, .16)
        notify('Ключ от главной двери у вас. Возвращайтесь на первый этаж.')
      } }
    }
    if (layout.quest) {
      if(level===4&&lookingAt(exit.clone().setY(1),2.6,.8))return {label:'Проверить замок',act(){
        options.sfx?.('click')
        notify(step?.hint??'Дверь открыта.')
      }}
      return
    }

    sight.copy(actor.position).y += rival.height * .55
    if (huntStarted && !layout.keySpots && lookingAt(sight, 2.2) && brain === 'stunned' && !key) {
      return { label: 'Забрать ключ', act() {
        if (!give('key')) { notify('Все три слота заняты. Освободите место (Q).'); return }
        key = true
        playSound(590, .16)
        notify('Ключ у вас. Найдите запертый выход.')
      } }
    }
    sight.copy(exit).y += .95
    if (lookingAt(sight, 2.55, .85)) {
      if(training&&level===1&&!key)return {label:'Взять учебный ключ',act(){key=true;notify('Учебный ключ получен. Открой замок.')}}
      if(level===1&&key&&!releaseAt)return {label:'Открыть замок калитки',act(){
        releaseAt=performance.now()+4000;noise(exit,24,performance.now());notify('Замок заедает. Через 4 секунды подними засов.')
      }}
      if(level===1&&key&&performance.now()<releaseAt)return {label:'Замок заедает…',act(){notify('Дождись щелчка замка.')}}
      return { label: key ? 'Открыть выход' : 'Выход заперт', act() {
        if (!huntStarted) { notify('Охота ещё не началась.'); return }
        if (!key) {
          notify(layout.keySpots ? 'Дверь заперта. Ключ на верхней галерее.' : 'Ключ у искателя. Остановите его игровым дротиком.')
          return
        }

        playSound(320, .2)
        unlock(level===1?'Вы покинули ферму через калитку.':'Вы открыли дверь и покинули территорию.')
      } }
    }
    if(level!==1)return
    sight.copy(rack).y += .58
    if (!lookingAt(sight, 2.85, 1)) return
    advanceInstall(performance.now())
    if(install)return {label:'Установка…',act(){notify('Дождитесь окончания установки.')}}
    const selectedPart = selectedId() && isPart(selectedId()!) && !fitted.has(partIndex(selectedId()!))
      ? partIndex(selectedId()!) : undefined
    const index = selectedPart ?? slots.map(id => id && isPart(id) ? partIndex(id) : undefined)
      .find(part => part !== undefined && !fitted.has(part))
    if (index !== undefined) return { label: 'Установить · ' + parts[index], act() {
      if (!huntStarted) { notify('Собирать «Альфу» можно только после начала охоты.'); return }
      if (install) return
      const object = new T.Group()
      object.scale.setScalar(.01)
      assembled.add(object)
      modelPart(object, index)
      progress()
      fitted.add(index)
      take('part' + index)
      const time = performance.now()
      install = { object, time }
      noise(rack, 10, time)
      playSound(175, .16)
      options.sfx?.('install')
    } }
    if (fitted.size < parts.length) return { label: 'Сборка «Альфы»', act() {
      if (!huntStarted) { notify('Собирать «Альфу» можно только после начала охоты.'); return }
      notify('Принесите оставшиеся детали.')
    } }
    if (!running) return { label: 'Запустить двигатель', act() {
      if (!huntStarted) { notify('Охота ещё не началась.'); return }
      if (install) return
      running = true
      const now = performance.now()
      protectedUntil = now + 650
      noise(rack, 32, now)
      playSound(82, .9)
      options.sfx?.('engine')
      notify('Двигатель работает. Взаимодействуйте снова, чтобы уехать.')
    } }
    return { label: 'Уехать на «Альфе»', act() {
      if (!huntStarted) { notify('Охота ещё не началась.'); return }
      if (performance.now() < protectedUntil) return
      playSound(132, .5)
      options.sfx?.('escape')
      end(true, 'Вы собрали «Альфу» и уехали.')
    } }
  }

  function linedUp(){
    camera.updateMatrixWorld()
    const raycaster=new T.Raycaster()
    raycaster.setFromCamera(new T.Vector2(),camera)
    raycaster.far=11
    const hits=raycaster.intersectObjects([actor,...pack.map(a=>a.rig.group),...options.occluders],true)
    let o:T.Object3D|null=hits[0]?.object??null
    while(o){if(o===actor||pack.some(a=>a.rig.group===o))return o;o=o.parent}
    return null
  }
  function useDart() {
    if (depart||phase !== 'playing'||hiddenAt||ending||removed||feet().y< -2) return
    if(rounds===0||!has('darts')){notify('Нет зарядов.');return}
    const now = performance.now()
    if(kit&&!kit.equipped){notify('Нужно снаряжение из запертого ящика.');return}
    const aimedAt=linedUp()
    if(!aimedAt){notify('Наведи центр прицела на искателя.');return}
    rounds--
    if (rounds === 0) take('darts')
    playSound(520, .09)
    for(const a of pack)if(aimedAt===a.rig.group){
      a.stun=now+10000;a.chasing=false;options.voice?.say('stunned',a.spec.name);return
    }
    sight.copy(actor.position).y += rival.height * .6
    if (aimedAt===actor) {
      brain = 'stunned'
      stunnedUntil = now + 10000
      route = []
      options.voice?.say('stunned')
      options.sfx?.('stunned', horizontal(actor.position, feet()), rival.kind)
      notify(level===1?'Искатель остановлен. Подойдите и заберите ключ.':'Искатель остановлен.', now)
    } else {
      noise(feet(), 9, now)
      notify('Промах.', now)
    }
  }

  const pack=(options.trio?hunters.slice(1,2):[]).map((spec,i)=>{
    const rig=createHunterModel(spec.kind)
    group.add(rig.group)
    rig.group.visible=false
    rig.group.position.copy(position(layout.patrol[i?5:2]))
    return {rig,spec,index:i?6:3,route:[] as T.Vector3[],next:0,travel:0,chasing:false,memory:0,stun:0,target:new T.Vector3(),until:0}
  })
  function updatePack(dt:number,now:number){
    for(const a of pack){
      const model=a.rig.group,at=model.position
      a.rig.group.userData.stunned=now<a.stun
      if(now<a.stun){a.rig.pose(now*.001,a.travel,false,false,false);continue}
      const d=horizontal(at,feet())
      const front=(feet().x-at.x)*Math.sin(model.rotation.y)+(feet().z-at.z)*Math.cos(model.rotation.y)
      const sees=!hiddenAt && inView(a.spec,d,front,a.chasing)&&bodyVisible(at.clone().setY(1.55))
      if(sees)a.memory=now+3000
      const pursuing=sees||(!hiddenAt&&a.chasing&&now<a.memory)
      if(pursuing!==a.chasing){
        if(sees&&Math.random()<.8)options.custom?.('chase')
        options.voice?.say(sees?'spotted':'lost',a.spec.name)
        if(sees){options.sfx?.('stinger');options.scare?.()}
        a.next=0;a.chasing=pursuing
      }
      if(sees){a.until=now+5200;a.target.copy(feet())}
      if(now>=a.next){
        if(now>a.until){
          if(horizontal(at,position(layout.patrol[a.index]))<.7)a.index=(a.index+(a.spec.kind==='owl'?1:8))%layout.patrol.length
          a.target.copy(position(layout.patrol[a.index]))
        }
        a.route=nav.route(at,a.target)
        if(sees&&!a.route.length){
          for(const gap of [.2,.45,.7]){
            a.route=nav.route(at,a.target.clone().lerp(at,gap/Math.max(.7,d)))
            if(a.route.length)break
          }
        }
        a.next=now+(sees?280:800)
      }
      while(a.route.length&&horizontal(at,a.route[0])<.001)a.route.shift()
      const next=a.route[0]
      if(next){
        const diff=next.clone().sub(at),len=diff.length()
        const amount=Math.min(len,dt*pressure*(pursuing?a.spec.run:a.spec.walk))
        if(len>.001){at.addScaledVector(diff,amount/len);model.rotation.y=Math.atan2(diff.x,diff.z)}
        if(len<=amount)a.route.shift()
        if(d<12&&Math.floor(a.travel/.82)!==Math.floor((a.travel+amount)/.82))footfallAt(a.rig.group.position,d,a.spec)
        a.travel+=amount
      }
      a.rig.pose(now*.001,a.travel,!!next,sees,now<a.until)
      if(sees&&d<1.05&&now>=nextAttack){
        a.rig.group.userData.strike=now
        if(!immortal)hp--;nextAttack=now+2300;playSound(67,.26)
        if(hp<=0){triggerScare(a.spec,model);return}
      }
    }
  }

  const pressure=1+Math.min(.13,options.shift*.017)
  function updateHunter(dt: number, now: number) {
    if (brain === 'stunned') {
      actor.rotation.z = .14
      hunterRig.group.userData.stunned=now<stunnedUntil
      if (now < stunnedUntil){hunterRig.pose(now*.001,travel,false,false,false);return}
      actor.rotation.z = 0
      brain = 'search'
      lastKnown.copy(actor.position)
      interestUntil = now + 3500
      nextRoute = 0
    }

    sight.copy(actor.position).y += rival.height * .78
    const target = feet()
    if(safe()&&!sheltered){
      for(const a of pack){a.memory=a.until=a.next=0;a.route=[];a.chasing=false}
      brain='patrol';memoryUntil=interestUntil=0;route=[];nextRoute=0
      hideWitnessed=false;patrol=waypoint()
    }
    sheltered=safe()
    delta.subVectors(target, sight)
    const distance = horizontal(target, actor.position)
    const angle = Math.cos(actor.rotation.y) * delta.z + Math.sin(actor.rotation.y) * delta.x
    const spotted = !hiddenAt && inView(rival,distance,angle,brain==='chase') && bodyVisible(sight)
    if (spotted) {
      memoryUntil=now+3000
      if (brain !== 'chase') {
        nextCall=now+3200
        playSound(116, .25)
        options.scare?.()
        if(Math.random()<.8)options.custom?.('chase')
        options.voice?.say('spotted')
        options.sfx?.('stinger')
        nextRoute = 0
      }

      if(brain==='chase'&&now>nextCall){options.voice?.say('chase');nextCall=now+6500}
      if(level===3){
        if(brain!=='chase')trailDirection.setScalar(0)
        else if(horizontal(target,lastKnown)>.015)trailDirection.subVectors(target,lastKnown).setY(0).normalize()
      }
      brain = 'chase'
      lastKnown.copy(target)
      interestUntil = now + (rival.kind==='owl'?9800:rival.kind==='asya'?5700:7500)
    } else if (brain === 'chase'&&(hiddenAt||now>=memoryUntil)) {
      if(pen?.inside(lastKnown)){
        lastKnown.set(4,0,11.6)
        interestUntil=now+6500
      }
      // Follow the last observed heading, never the hidden player's live position.
      if(level===3&&!hiddenAt&&trailDirection.lengthSq()>.5){
        const ahead=nav.snap(lastKnown.clone().addScaledVector(trailDirection,2.4))
        if(ahead&&nav.clear(lastKnown,ahead))lastKnown.copy(ahead)
      }
      brain = 'lost'
      options.voice?.say('lost')
      options.sfx?.('hunter_lost')
      nextRoute = 0
    }

    if (brain === 'patrol') {
      lastKnown.copy(position(layout.patrol[patrol]))
      if (now >= nextPatrol) {
        nextPatrol = now + 58000 + Math.random() * 34000
        options.voice?.say('patrol')
      }
      if (actor.position.distanceTo(lastKnown) < .7) {
        patrol=waypoint()
        lastKnown.copy(position(layout.patrol[patrol]))
        nextRoute = 0
      }
      if (now - patrolStuckAt > 2200) {
        if (horizontal(actor.position, patrolStuckPos) < .18) {
          patrol = waypoint()
          lastKnown.copy(position(layout.patrol[patrol]))
          nextRoute = 0
          route = []
        }
        patrolStuckAt = now
        patrolStuckPos.copy(actor.position)
      }
    } else if (brain !== 'chase' && brain !== 'checking' && now >= interestUntil) {
      brain = 'patrol'
      patrolStuckAt = now
      patrolStuckPos.copy(actor.position)
      nextRoute = 0
    } else if ((brain === 'noise' || brain === 'lost') && horizontal(actor.position, lastKnown) < .7) {
      brain = 'search'
      interestUntil = now + 4200
      route = []
      options.sfx?.('search')
      options.voice?.say(hideWitnessed?'check':'search')
    }
    if (brain === 'search' && now >= nextRoute && horizontal(actor.position, lastKnown) < 1.4) {
      // Fan out around the last known position instead of standing still.
      const angle = Math.random() * Math.PI * 2
      const radius = 2 + Math.random() * 4.5
      const spot = nav.snap(new T.Vector3(lastKnown.x + Math.cos(angle) * radius, lastKnown.y, lastKnown.z + Math.sin(angle) * radius))
      if (spot){
        const searchNav=outside?.snap(actor.position)?outside:nav
        route=searchNav?.route(actor.position,spot)??[]
      }
      // Search expires even when the last known point is unreachable.
      nextRoute = now + 900
    }

    // A hiding spot near a searching hunter becomes the next place to check,
    // but only if the hunter actually saw the player climb in.
    if (hiddenAt && hideWitnessed && (brain === 'search' || brain === 'noise' || brain === 'lost') &&
        horizontal(actor.position, new T.Vector3(hiddenAt.x, 0, hiddenAt.z)) < 8.5) {
      brain = 'checking'
      checkSpot = hiddenAt
      checkStart=0
      lastKnown.set(hiddenAt.x, hiddenAt.y ?? 0, hiddenAt.z)
      nextRoute = 0

      options.sfx?.('hunter_check', horizontal(actor.position, feet()), rival.kind)
    }
    if (brain === 'checking' && checkSpot) {
      if (!hiddenAt) {
        brain = 'search'
        checkStart = 0
        hideWitnessed = false
        nextRoute = 0
      } else if (horizontal(actor.position, new T.Vector3(checkSpot.x, 0, checkSpot.z)) < 1.25) {
        if(!checkStart)checkStart=now
        if(now-checkStart<=3000){
          hunterRig.pose(now*.001,travel,false,false,true)
          actor.rotation.y+=Math.sin((now-checkStart)*.0042)*dt*1.6
          return
        }
        if(Math.random()<.5){
          hideWitnessed=false;checkStart=0;checkSpot=undefined;brain='patrol'
          patrol=waypoint();nextRoute=0;nextPatrol=now+35000;return
        }
        {
          checkStart = 0
          const spot = checkSpot
          checkSpot = undefined
          hiddenAt = undefined
          hideWitnessed = false
          options.freeze(false)
          const face = spot.face ?? 0
          options.placePlayer(spot.x + Math.sin(face) * 1.4, spot.z + Math.cos(face) * 1.4, spot.y)
          nextAttack = now + 2600
          playSound(64, .35)
          options.sfx?.('caught', horizontal(actor.position, feet()), rival.kind)
          hunterRig.group.userData.strike=now
          if(!immortal)hp--
          if (hp <= 0) {
            triggerScare()
          } else {
            notify('Искатель нашёл вас в укрытии. Осталось одно попадание.', now)
            brain = 'chase'
            lastKnown.copy(feet())
            interestUntil = now + 7000
            nextRoute = 0
          }
        }
      }
    }

    if (now >= nextRoute) {
      if (brain !== 'search' || route.length === 0) {
        const roam=outside&&(brain==='patrol'||brain==='noise')&&outside.snap(actor.position)
        route = brain === 'search' ? [] : roam&&outside?outside.route(actor.position,lastKnown):nav.route(actor.position, lastKnown)
        // The player fits closer to a wall than the hunter. Stop short of the
        // target if necessary, still validating every segment on the grid.
        if (!route.length && brain === 'chase') {
          for (const t of [.18, .35, .58]) {
            const near = lastKnown.clone().lerp(actor.position, t / Math.max(distance, .6))
            route = nav.route(actor.position, near)
            if (route.length) break
          }
        }
      }
      nextRoute = now + (brain === 'chase' ? 280 : 720)
    }
    while(route.length&&horizontal(actor.position,route[0])<.001)route.shift()
    const next = route[0]
    if (next) {
      delta.subVectors(next, actor.position)
      const left = Math.hypot(delta.x, delta.z)
      if (left < .001) route.shift()
      else {
        const pace = brain === 'chase' ? (level===2&&rival.kind==='asya'?3.32:rival.run) : rival.walk
        const amount = Math.min(left, pace * pressure * dt * (level===3&&!options.nightmare ? .94 : 1))
        actor.position.addScaledVector(delta, amount / left)
        actor.rotation.y = Math.atan2(delta.x, delta.z)
        if(amount>=left)route.shift()
        if(distance<12&&Math.floor(travel/.82)!==Math.floor((travel+amount)/.82))footfallAt(actor.position,distance,rival)
        travel += amount
      }
    }
    const ground = options.surfaceAt
      ? options.surfaceAt(actor.position.x, actor.position.z, actor.position.y) : actor.position.y
    if (ground !== undefined) actor.position.y = ground
    hunterRig.pose(now * .001, travel, !!next, brain === 'chase', brain === 'search' || brain === 'noise'||(brain==='lost'&&!!pen?.inside(target)))

    if (distance < 1.05 && Math.abs(target.y + 1.1 - sight.y) < 1.15 && spotted && now >= nextAttack) {
      nextAttack = now + 2300
      hunterRig.group.userData.strike=now
      if(!immortal)hp--
      playSound(67, .26)
      if (hp <= 0) triggerScare()
      else notify('Осталось одно попадание.', now)
    }
  }

  function beginHunt(now: number) {
    if (phase !== 'preparing') return
    progress()
    phase = 'playing'
    deadline = training||level===3?Infinity:now + Math.max(180000,600000-options.shift*35000)
    actor.visible = !removed
    patrol = waypoint()
    lastKnown.copy(position(layout.patrol[patrol]))
    brain = 'patrol'
    route = []
    nextRoute = 0
    nextPatrol = now + 22000 + Math.random()*16000
    patrolStuckAt = now
    patrolStuckPos.copy(actor.position)
    hideWitnessed = false
    nextAmbient = now + 16000 + Math.random() * 12000
    if(!removed)options.scare?.(true)
    notify('',now)
    for(const a of pack)a.rig.group.visible=!removed
  }

  function update(dt: number,visualDt=dt) {
    const clock=performance.now()
    dealer?.tick(clock*.001,feet())
    if((phase==='playing'||phase==='preparing')&&layout.relay&&!ending){
      options.scene.userData.answered=layout.relay.stage()>=7
      layout.relay.tick(visualDt,feet(),()=>end(true,'Вы вышли за кордон.'))
      if(phase!=='playing'&&phase!=='preparing')return
    }
    if(beats&&clock>=footfall&&phase==='playing'){
      options.sfx?.('distant_step');footfall=clock+340;beats--
    }
    if(phase==='playing'||phase==='preparing')options.kit13.update(dt,feet(),name=>options.custom?.(name),notify)
    for(const [item,f] of falls){
      const offset=Math.max(0,.86-4.9*((clock-f.start)/1000)**2)
      item.position.y=f.y+offset
      if(!offset)falls.delete(item)
    }
    const away=depart?(clock-depart)/1000:0
    layout.tide?.(clock/1000,rescue,(clock-called)/1000,away)
    if(rescue&&!answered&&clock-called>2850&&phase==='playing'){
      answered=true
      playSound(890,.12)
      notify('Береговая служба • Сигнал приняли. Встречай у первого причала.')
      feedbackUntil=clock+3500
    }
    if(depart){
      camera.position.set(-4+away*.32,2.4+away*.41,-11+away*.37)
      camera.lookAt(away*1.35,.8,-16-away*.5)
      if(away>=7&&phase==='playing')end(true,rescue==='rope'?'Лоцман услышал колокол и вывез Никиту за мыс.':'По свету маяка катер нашёл причал. Никита покинул берег.')
      return
    }
    if(level!==3&&!ending&&clock>rareAt&&phase==='playing'&&!removed){rareAt=Infinity;options.custom?.('asya')}
    if(level===1){
      const p=feet(),wc=Math.abs(p.x+19)<.86&&Math.abs(p.z+4)<.91
      if(wc&&!insideWC){notify('Ебать тут запах, фуу!');feedbackUntil=clock+3900}
      insideWC=wc
      if(onRoof&&p.y<6){
        onRoof=false
        if(!immortal)hp--
        nextAttack=clock+2300;notify('Падение · −1 здоровье')
        if(hp<=0)triggerScare(rival,actor,'Падение с водонапорки.')
      }
    }
    halo.visible=clock<haloUntil
    if(halo.visible)halo.scale.setScalar(1+Math.sin(clock*.008)*.18)
    glow?.(feet())
    chest.update(performance.now())
    if(level===1&&!rackHint&&horizontal(feet(),rack)<3&&!options.voice?.busy()&&fitted.size<parts.length){
      rackHint=true;options.voice?.hero(10)
    }
    pen?.update(performance.now())
    kit?.update(performance.now())
    if(phase==='won'&&level===1){
      camera.position.set(exit.x+1.94,1.24,exit.z-.26)
      camera.lookAt(exit.x,.86,exit.z)
    }
    if (phase !== 'preparing' && phase !== 'playing') return
    const now = performance.now()
    if (ending) {
      const t=T.MathUtils.smoothstep(now-lossTime,0,4100),p=feet()
      camera.position.set(p.x+t*3,p.y+1.6+t*20,p.z+.35+4*t)
      camera.lookAt(p.x,.4+p.y,p.z)
      if(now-lossTime>4200)end(false,lossReason)
      return
    }
    if(options.hints?.()!==false&&!rescue&&phase==='playing'&&now>=nextHint&&now>feedbackUntil&&!hiddenAt&&brain!=='chase'){
      const q=layout.quest?.[questIndex]
      const scan=level===4&&questIndex===1?scans.find(s=>s[0]===ticket[stamps]):undefined
      const point=layout.relay?.goal()
      const target=point?new T.Vector3(point[0],1,point[1]):tractorStage===1?ignition.position:tractorStage>1||has('extra_tractor')?new T.Vector3(7,1,4.2):scan?new T.Vector3(scan[1],1.36,scan[2]):key?exit:has('extra_rope')?new T.Vector3(learned?12:-19,1,learned?-4.67:3.4):
        q?(has('quest_'+q.id)?position(q.device):layout.tide&&!powered?breaker:questItems[questIndex]?.object.position):
        slots.some(id=>id&&isPart(id))?rack:loot.find(i=>i.index<parts.length&&i.object.visible)?.object.position??rack
      if(target)highlight(target)
      const message=layout.relay?.hint(feet())||q?.hint||'Ищи золотое кольцо.'
      notify(message,now);feedbackUntil=now+5300;progress()
    }
    if (!training&&phase === 'preparing') {
      const remaining = Math.ceil((deadline - now) / 1000)
      if (remaining <= 5 && remaining > 0 && remaining !== lastCountdown) {
        lastCountdown = remaining
        playSound(remaining === 1 ? 1180 : 880, .14)
        options.sfx?.('tick')
      }
    }
    if (phase === 'preparing' && now >= deadline) beginHunt(now)
    if (now >= deadline) {
      triggerScare(rival,actor,'Время вышло.')
      return
    }
    advanceInstall(now)
    if (crateAnim && options.crateLid) {
      const t = (now - crateAnim.start) / 1000
      const open = Math.min(1, t / .35)
      const close = t > .55 ? Math.max(0, 1 - (t - .55) / .3) : 1
      options.crateLid.rotation.x = -1.15 * Math.min(open, close)
      if (!crateAnim.moved && t > .38) {
        crateAnim.moved = true
        if (crateAnim.mode === 'enter') {
          options.placePlayer(crateAnim.spot.x, crateAnim.spot.z - 1.05, crateAnim.spot.y,Math.PI)
          options.sfx?.('crate_close')
          notify('Крышка закрыта. Действие — выйти.')
        } else {
          hiddenAt = undefined
          hideWitnessed = false
          options.freeze(false)
          if(entryPoint)options.placePlayer(entryPoint.x,entryPoint.z,entryPoint.y)
          else options.placePlayer(crateAnim.spot.x,crateAnim.spot.z+.55,crateAnim.spot.y)
          entryPoint=undefined
          notify('Вы вышли из ящика.')
        }
      }
      if (t > .92) {
        options.crateLid.rotation.x = 0
        crateAnim = undefined
      }
    }
    const target = feet()
    speed = dt > 0 ? horizontal(target, previousCamera) / dt : 0
    previousCamera.copy(target)
    if (speed > .5 && now >= nextStep) {
      nextStep = now + (speed > 3.2 ? 260 : 425)

      if(level===3&&speed>3.2&&speed<10&&now>=nextListen&&!hiddenAt&&brain!=='chase'){
        nextListen=now+1800
        noise(target,9,now)
      }
      options.sfx?.(level===4?'step_stone':level===2&&Math.abs(target.x)<2&&target.z< -8?'step_wood':'step')
    }
    if(feet().y< -2&&chaseActive){
      chaseActive=false;brain='patrol';route=[];nextRoute=0
      options.sfx?.('chase_stop')
    }
    if (phase === 'playing'&&!removed&&feet().y>=-2){
      if(level===1){
        scene.userData.hunter=actor.position
        scene.userData.engine=tractorStage===3&&warmUntil>now
      }
      stillTime=speed<.05?stillTime+dt:0
      if(stillTime>6&&now>nextMutter&&brain==='search'&&!hiddenAt&&!safe()&&horizontal(feet(),actor.position)<6&&!visible(sight.copy(actor.position).setY(1.3),eye())){
        nextMutter=now+45000
        options.voice?.say('check')
      }
      updateHunter(dt,now)
      if(!ending)updatePack(dt,now)
      const chasing=brain==='chase'||pack.some(a=>a.chasing)
      if(!memoryPlayed&&!ending){
        const calm=!chasing&&!hiddenAt&&!depart&&!rescue&&brain==='patrol'&&now>feedbackUntil&&
          speed<3&&horizontal(feet(),actor.position)>10&&!options.voice?.busy()&&options.canSpeak()
        quietWalk=calm?quietWalk+dt:Math.max(0,quietWalk-dt)
        if(quietWalk>=5){
          memoryPlayed=true
          options.voice?.hero(12+options.seed%5)
        }
      }
      if(!ending&&!depart&&!rescue&&!safe()&&feet().y>=0){
        if(chasing&&!chaseActive)thought(14,now)
        else if(hiddenAt)thought(6,now)
        else if(!chasing&&now>=nextThought&&now>feedbackUntil&&Math.random()<dt*.026){
          const pool=[0,1,2,3,7,9,10,13,15,16,17,19,...(level===3?[11]:level===1?[5,8]:[])]
          const choices=pool.filter(i=>!used.has(i))
          if(choices.length)thought(choices[Math.floor(Math.random()*choices.length)],now)
        }
      }
      if(chasing!==chaseActive){
        if(!chasing)quietUntil=now+5500
        chaseActive=chasing
        options.sfx?.(chasing?'chase_start':'chase_stop')
      }
    }
    if (phase === 'playing' &&!removed&&feet().y>=-2&& now >= nextAmbient&&now>=quietUntil&&!chaseActive) {
      ambientEvent(now)
      nextAmbient = now + 22000 + Math.random() * 22000
    }
    if (lightEvent && now >= lightEvent.until) {
      lightEvent.light.intensity = lightEvent.intensity
      lightEvent = undefined
    }
    if (silhouette) {
      camera.getWorldDirection(forward)
      direction.copy(silhouette.position).sub(eye());direction.y=0
      if(direction.normalize().dot(forward)>.94)silhouetteUntil=Math.min(now+100,silhouetteUntil)
      const left = silhouetteUntil - now
      if (left <= 0) {
        silhouette.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()})
        silhouetteMaterial?.dispose()
        scene.remove(silhouette)
        silhouette = undefined
        silhouetteMaterial = undefined
      } else if (silhouetteMaterial) {
        silhouetteMaterial.opacity = Math.min(.8, left / 500 * .8)
      }
    }
  }

  function hud() {
    const now = performance.now()
    const remaining = Math.ceil(Math.max(0, deadline - now) / 1000)
    const entries: { id: string, name: string, state: 'installed' | 'carried' | 'missing', count?: number }[] =
      parts.map((name, index) => ({
        id: 'part' + index,
        name,
        state: fitted.has(index) ? 'installed' : has('part' + index) ? 'carried' : 'missing',
      }))
    for (const extra of extras) {
      entries.push({ id: 'extra_' + extra.def.id, name: extra.def.itemName, state: has('extra_' + extra.def.id) ? 'carried' : 'missing' })
    }
    for (const [index, step] of (layout.quest ?? []).entries()) {
      entries.push({
        id: 'quest_' + step.id,
        name: step.itemName,
        state: index < questIndex ? 'installed' : has('quest_' + step.id) ? 'carried' : 'missing',
      })
    }
    if(level!==3)entries.push({ id: 'darts', name: ammoName(rounds), state: has('darts') ? 'carried' : 'missing', count: rounds })
    if(level===1)entries.push({
      id: 'key',
      name: layout.keySpots?.length ? 'Ключ от главной двери' : 'Ключ',
      state: key ? 'carried' : 'missing',
    })
    const quick = slots.map(id => {
      if (!id) return null
      if (id === 'darts') return { id, name: ammoName(rounds), count: rounds }
      if (id === 'key') return { id, name: 'Ключ', count: 0 }
      if (isPart(id)) return { id, name: parts[partIndex(id)], count: 0 }
      const extra = extras.find(item => 'extra_' + item.def.id === id)
      if (extra) return { id, name: extra.def.itemName, count: 0 }
      const quest = questItems.find(item => 'quest_' + item.def.id === id)
      return { id, name: quest?.def.itemName ?? 'Предмет', count: 0 }
    })
    if(kit?.found)quick.push({id:kit.equipped?'equipment':'marked',name:kit.equipped?kit.title:'Ключ от ящика',count:0})
    if(noteObject&&!noteObject.visible)quick.push({id:'note',name:'Записка',count:0})
    if(bottle)quick.push({id:'vodka',name:'Водка',count:0})
    if(coinCount)quick.push({id:'coin',name:'Жетон',count:coinCount})
    const questStates = (layout.quest ?? []).map((step, index) => ({
      name: step.itemName,
      state: (index < questIndex ? 'installed' : has('quest_' + step.id) ? 'carried' : 'missing') as 'installed' | 'carried' | 'missing',
    }))
    return {
      timer: training?'Тренировка · без наград':depart?'Отходим от берега':rescue?(now-called<6000?'Катер подходит':'К причалу № 1 · сесть на катер')+' · '+remaining+' с':level===3&&phase==='playing'?'Радиомаяк · '+((layout.relay?.stage()??0)+1)+'/9':(phase === 'preparing' ? 'Подготовка ' : '') +
        Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0'),
      quick,
      selected,
      partStates: questStates.length ? questStates : (parts.map((name, index) => ({
        name,
        state: fitted.has(index) ? 'installed' : has('part' + index) ? 'carried' : 'missing',
      })) as { name: string, state: 'installed' | 'carried' | 'missing' }[]),
      inventory: safe()?'Под навесом тихо':tractorStage===1?'Ключ · южная дверь мастерской':tractorStage===2?'Запусти двигатель трактора':tractorStage===3?(now<warmUntil?'Прогрев · '+Math.ceil((warmUntil-now)/1000)+' с':'Трактор готов · уезжай'):level===4&&questIndex===1&&stamps<3?'Чек · '+receipt():level===3?options.kit13.hud(feet())+(feet().y< -2?'Бункер · выход по лестнице':layout.relay?.hint(feet())??'Кордон открыт'):layout.tide?(rescue?'Причал № 1':'Маяк или колокол')+' · Дротик '+rounds:(kit?.equipped?kit.title+' · ':kit?.found?'Ключ от ящика · ':'')+(layout.quest
        ? 'Побег: этап ' + Math.min(questIndex + 1, layout.quest.length) + '/' + layout.quest.length +
          (level===3?'':' · '+ammoName(rounds)+': '+rounds)
        : level===2 ? (key?'Ключ от двери · ':'Галерея / окно / гараж · ') +ammoName(rounds)+': '+rounds : '«Альфа»: ' + fitted.size + '/6 · '+ammoName(rounds)+': '+rounds +
          (key ? (layout.keySpots?.length ? ' · Ключ от двери' : ' · Ключ у вас') : '')),
      cargo: entries.filter(slot => slot.state !== 'missing').map(slot =>
        slot.name + (slot.state === 'installed' ? ' ✓' : ' ↑')),
      slots: entries,
      chaseActive,hidden: Boolean(hiddenAt),crateView:hiddenAt?.crate,
      countdown: !training&&phase === 'preparing' && remaining > 0 ? remaining : 0,
      darts: rounds,
      hasKey: key,
      feedback: now < feedbackUntil ? feedback : '',
      damage: now < nextAttack - 1000,
      health: hp,
      hunter: brain,
    }
  }

  return {
    exhausted(){if(!training&&!ending&&!hiddenAt)thought(4,performance.now())},
    atShop(){return safe()&&!ending&&!rescue&&!hiddenAt&&(phase==='playing'||phase==='preparing')},
    bandage(){if(safe()&&hp===1)hp=2},
    chart(route:'battery'|'rope'):[number,number,string]{
      if(rescue)return [0,-14.85,'Причал № 1']
      if(route==='battery'){
        if(!powered)return [breaker.x,breaker.z,'Щиток']
        const pos=questItems[0].object.position
        return has('quest_battery')?[-12,-2.69,'Маяк']:[pos.x,pos.z,'Аккумулятор']
      }
      if(!has('extra_rope')){const pos=extras[0].object.position;return [pos.x,pos.z,'Фал']}
      if(!learned)return [-19,3.48,'Журнал 03']
      return [12,-4.67,'Колокол · '+rings+'/'+code]
    },
    keypad(){
      if(hiddenAt||ending||(phase!=='preparing'&&phase!=='playing'))return
      return layout.relay?.panel(feet(),lookingAt,notify,id=>options.sfx?.(id))
    },
    start, update, action, useDart, hud, decoy,
    extendPause(ms:number){
      const shift=(t:number)=>t?t+ms:t
      if(crateAnim)crateAnim.start+=ms
      if(install)install.time+=ms
      if(lightEvent)lightEvent.until+=ms
      if(ending)lossTime+=ms
      for(const f of falls.values())f.start+=ms
      footfall=shift(footfall)
      milkTime=shift(milkTime)
      deadline+=ms
      decoyReady=shift(decoyReady)
      warmUntil=shift(warmUntil)
      memoryUntil=shift(memoryUntil)
      interestUntil=shift(interestUntil)
      called=shift(called)
      depart=shift(depart)
      lastRing=shift(lastRing)
      releaseAt=shift(releaseAt)
      stunnedUntil=shift(stunnedUntil)
      protectedUntil=shift(protectedUntil)
      nextAttack=shift(nextAttack)
      nextHint=shift(nextHint)
      quietUntil=shift(quietUntil);nextMutter=shift(nextMutter)
      nextThought=shift(nextThought)
      nextAmbient=shift(nextAmbient)
      nextRoute=shift(nextRoute)
      nextPatrol=shift(nextPatrol)
      checkStart=shift(checkStart)
      nextCall=shift(nextCall)
      nextStep=shift(nextStep)
      patrolStuckAt=shift(patrolStuckAt)
      silhouetteUntil=shift(silhouetteUntil)
      feedbackUntil=shift(feedbackUntil)
      ratReady=shift(ratReady)
      goatReady=shift(goatReady)
      rareAt=shift(rareAt)
      haloUntil=shift(haloUntil)
      bellUntil=shift(bellUntil)
      drinkAt=shift(drinkAt)
      for(const a of pack){a.memory=shift(a.memory);a.until=shift(a.until);a.stun=shift(a.stun);a.next=shift(a.next)}
    },
    setPrepare(seconds: number) { if (phase === "preparing") deadline = performance.now() + seconds * 1000 },
    drinkAge:()=>performance.now()-drinkAt,
    hand(id:string){
      if(!id)return undefined
      if(id==='key'&&!keyObject)return kit?.key
      if(id==='vodka')return still?.bottle
      if(id==='coin')return chest.coin
      if(id==='equipment')return kit?.item
      if(id==='marked')return kit?.key
      const o=id==='key'?keyObject:id==='note'?noteObject:
        id.startsWith('extra_')?extras.find(e=>'extra_'+e.def.id===id)?.object:
        id.startsWith('quest_')?questItems.find(e=>'quest_'+e.def.id===id)?.object:
        loot.find(e=>e.index===(id==='darts'?parts.length:partIndex(id)))?.object
      return o?.children[0]
    },
    ...(import.meta.env.VITE_ADMIN==='1'?{admin(cmd:string){
      if(cmd==='time'&&phase==='playing')deadline+=60000
      if(cmd==='remove'||cmd==='restore'){
        removed=cmd==='remove'
        actor.visible=!removed&&phase==='playing'
        for(const a of pack){a.rig.group.visible=actor.visible;a.chasing=false}
        brain='patrol';route=[];nextRoute=0;chaseActive=false;options.sfx?.('chase_stop')
        notify(removed?'Искателей нет':'Искатели возвращены')
      }
      if(cmd==='god')immortal=!immortal
      if(cmd==='start')beginHunt(performance.now())
      if(cmd==='heal')hp=2
      if(cmd==='spawn'&&nav){actor.position.copy(nav.snap(feet().clone().add(new T.Vector3(2,0,2)))??actor.position);route=[];nextRoute=0}
      if(cmd==='key'&&level===1&&!key&&give('key'))key=true
      if(cmd==='kit'&&kit){kit.collect();kit.use();kit.use()}
      if(cmd==='quest'){
        const step=questItems[questIndex]
        const q=step??extras.find(e=>!e.taken)
        if(q&&!q.taken&&give((step?'quest_':'extra_')+q.def.id)){q.taken=true;q.object.visible=false}
      }
      if(cmd==='part'){const part=loot.find(i=>i.index<parts.length&&i.object.visible);if(part&&give('part'+part.index))part.object.visible=false}
      if(cmd==='win')end(true,'Тестовое завершение')
      return immortal
    }}:{}),
    departing:()=>!!depart,
    losing:()=>ending,
    finished:()=>!!depart||ending||phase==='won'||phase==='lost',
    select(index: number) { if (index >= 0 && index < 3) selected = index },
    selected: () => selected,
    returnBottle(){
      if(!still||!bottle)return
      bottle=false;still.bottle.visible=true
      notify('Бутылка снова на столе.')
    },
    drop() {
      if(depart)return
      if(feet().y< -2){notify('Оставлять предметы можно на поверхности.');return}
      if (phase !== 'playing' && phase !== 'preparing') return
      const id = selectedId()
      if (!id) return
      if (id === 'key') { notify('Ключ выбросить нельзя.'); return }
      const spot = feet().clone()
      if (options.surfaceAt && Math.abs((options.surfaceAt(spot.x, spot.z + .2, spot.y) ?? spot.y) - spot.y) > .035) {
        notify('Положите предмет на ровный пол.')
        return
      }
      if (id === 'darts') {
        if (rounds <= 0) return
        ammoInBox=rounds
        const dart = loot.find(item => item.index === parts.length)
        if (dart) { release(dart.object, spot); dart.object.visible = true }
        take('darts')
        rounds = 0
        notify(ammoInBox===1?'Дротик выброшен.':'Дротики выброшены.')
        return
      }
      if (isPart(id)) {
        const part = loot.find(item => item.index === partIndex(id))
        if (part) { release(part.object, spot); part.object.visible = true }
        take(id)
        notify('Деталь выброшена.')
        return
      }
      const quest = questItems.find(item => 'quest_' + item.def.id === id)
      if (quest) {
        quest.taken = false
        release(quest.object, spot)
        quest.object.visible = true
        take(id)
        notify('Предмет выброшен.')
        return
      }
      const extra = extras.find(item => 'extra_' + item.def.id === id)
      if (extra) {
        extra.taken = false
        release(extra.object, spot)
        extra.object.visible = true
        take(id)
        notify('Предмет выброшен.')
      }
    },
    ...(import.meta.env.DEV ? {
    previewRare(){rareAt=0},
    previewLoss(){triggerScare()},
    skipPrepare() { if (phase === 'preparing') beginHunt(performance.now()) },
    warpHunter(x: number, z: number) {
      const spot = nav?.snap(new T.Vector3(x, 0, z))
      if (spot) actor.position.copy(spot)
    },
    debugNoise(x: number, z: number) {
      noise(new T.Vector3(x, 0, z), 30, performance.now())
      return { brain, snap: Boolean(nav?.snap(new T.Vector3(x, 0, z))) }
    },
    navAt(x: number, z: number, y = 0) {
      const spot = nav?.snap(new T.Vector3(x, y, z))
      return spot ? { x: spot.x, y: spot.y, z: spot.z } : null
    },
    blockersAt(x: number, z: number) {
      return options.blockers
        .filter(box => x >= box.min.x - .01 && x <= box.max.x + .01 && z >= box.min.z - .01 && z <= box.max.z + .01)
        .map(box => [box.min.x, box.max.x, box.min.z, box.max.z, box.min.y, box.max.y])
    },
    routeTo(x: number, z: number, y = 0) {
      return nav?.route(actor.position, new T.Vector3(x, y, z)).map(point => [point.x, point.y, point.z]) ?? []
    },
    debugSetQuest(index: number, giveItem = true) {
      if (!layout.quest || index < 0 || index >= layout.quest.length) return false
      questIndex = index
      for (let i = 0; i < slots.length; i++) slots[i] = undefined
      if (giveItem) give('quest_' + layout.quest[index].id)
      return true
    },
    debugLook(x: number, y: number, z: number) {
      const origin = eye()
      const point = new T.Vector3(x, y, z)
      delta.subVectors(point, origin)
      const range = delta.length()
      camera.getWorldDirection(forward)
      return {
        range,
        dot: forward.dot(delta),
        cross: delta.clone().cross(forward).length(),
        visible: visible(origin, point),
      }
    },
    debug: () => ({
      kitPoint:kit?.key.position, nextHint,ammoInBox,kit:kit&&[kit.found,kit.equipped],brain, phase, chaseActive, pack:pack.map(a=>({name:a.spec.name,chasing:a.chasing,travel:a.travel})),loot: loot.filter(item => item.object.visible).length,
      lootItems: loot.filter(item => item.object.visible).map(item => ({
        index: item.index, x: item.object.position.x, y: item.object.position.y, z: item.object.position.z,
      })),
      hunter: { x: actor.position.x, y: actor.position.y, z: actor.position.z },
      slots: [...slots], selected, fitted: [...fitted], key, rounds, hp,
      hidden: Boolean(hiddenAt),crateView:hiddenAt?.crate, hideWitnessed,
      checking: brain === 'checking',
      questIndex,
      quest: questItems.map(item => ({ id: item.def.id, taken: item.taken, x: item.object.position.x, z: item.object.position.z })),
      doorKey: keyObject ? { x: keyObject.position.x, y: keyObject.position.y, z: keyObject.position.z, visible: keyObject.visible } : null,
      extras: extras.map(extra => ({ id: extra.def.id, taken: extra.taken, x: extra.object.position.x, z: extra.object.position.z })),
      nav: nav?.stats,
      supplyDebug: layout.supplies.map(point => {
        if (!nav) return { at: point, ok: false }
        const snapped = nav.snap(position(point))
        return { at: point, ok: Boolean(snapped) && horizontal(position(point), snapped!) < .8 }
      }),
    }),
    } : {}),
  }
}
