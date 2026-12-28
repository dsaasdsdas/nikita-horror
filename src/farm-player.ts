import * as T from 'three'
import { animateWalk, type CharacterRig } from './characters'

export const defaultKeys = {
  forward: 'KeyW', left: 'KeyA', back: 'KeyS', right: 'KeyD',
  sprint: 'ShiftLeft', crouch:'ControlLeft', interact: 'KeyE', dart: 'KeyF', view: 'KeyV',
}
export type PlayerOptions = {
  start: readonly [number, number, number?]
  surfaceAt?: (x: number, z: number, height: number) => number | undefined

  mouse: number
  vertical:number
  autoRun:boolean
  touch: number
  keys: typeof defaultKeys
  avatar?: CharacterRig
  onDart: () => void
  viewLocked?:()=>boolean
  onView: () => void
}

export function attachFarmPlayer(
  canvas: HTMLCanvasElement, camera: T.PerspectiveCamera, blockers: T.Box3[],
  ui: HTMLElement, onInteract: () => void, options: PlayerOptions,
) {
  const keys = new Set<string>()
  const bindings = options.keys
  const motionKey=(code:string)=>[bindings.forward,bindings.left,bindings.back,bindings.right,
    bindings.sprint,bindings.crouch,bindings.view].includes(code)||
    (bindings.crouch==='ControlLeft'&&code==='ControlRight')||
    (bindings.sprint==='ShiftLeft'&&code==='ShiftRight')
  const feet = new T.Vector2(options.start[0], options.start[1])
  let floor = options.start[2] ?? 0
  const velocity = new T.Vector2()
  const stick = new T.Vector2()
  const input = new T.Vector2()
  const eye = new T.Vector3()
  const ray = new T.Ray()
  const back = new T.Vector3()
  const hit = new T.Vector3()
  let lean=0
  const clearance=new T.Box3()
  let rear=false,sprinting=false
  let heading = -.3
  let pitch = 0
  let active = false
  let third = false
  let sprintPointer: number | undefined
  let movePointer: number | undefined
  let lookPointer: number | undefined
  let startX = 0
  let startY = 0
  let lastX = 0
  let lastY = 0
  let eyeHeight = 1.49
  let stamina = 100
  let lastPush=-Infinity, quickRun=false, pushed=false
  let sprintLocked = false
  let regenDelay = 0
  let speed = 0
  let walkTime = 0
  let crouch = false, touchLow=false
  const lowButton=ui.querySelector<HTMLButtonElement>('#crouch')!
  lowButton.onclick=()=>{touchLow=!touchLow;lowButton.setAttribute('aria-pressed',String(touchLow))}
  let frozen = false

  const joystick = ui.querySelector<HTMLButtonElement>('#joystick')!
  const stickZone=ui.querySelector<HTMLElement>('#stick-zone')!
  const knob = joystick.querySelector<HTMLElement>('span')!
  const sprint = ui.querySelector<HTMLButtonElement>('#sprint')!
  const interact = ui.querySelector<HTMLButtonElement>('#interact')!

  function blockedAt(x: number, z: number, ground: number, height: number) {
    return blockers.some(box => {
      if (box.max.y <= ground + .035 || box.min.y >= ground + height + .1) return false
      const dx = x - T.MathUtils.clamp(x, box.min.x, box.max.x)
      const dz = z - T.MathUtils.clamp(z, box.min.z, box.max.z)
      return dx * dx + dz * dz < .29 ** 2
    })
  }

  // Validate the spawn point; if it is blocked, step outward until a safe floor is found.
  ;(() => {
    const ground = options.surfaceAt ? options.surfaceAt(feet.x, feet.y, floor) : floor
    if (ground !== undefined && !blockedAt(feet.x, feet.y, ground, 1.49)) {
      floor = ground
      return
    }
    for (let ring = 1; ring <= 12; ring++) {
      for (let angle = 0; angle < 16; angle++) {
        const x = options.start[0] + Math.cos(angle / 16 * Math.PI * 2) * ring * .5
        const z = options.start[1] + Math.sin(angle / 16 * Math.PI * 2) * ring * .5
        const y = options.surfaceAt ? options.surfaceAt(x, z, floor) : floor
        if (y === undefined || blockedAt(x, z, y, 1.49)) continue
        feet.set(x, z)
        floor = y
        return
      }
    }
  })()

  function capture(target: HTMLElement, pointerId: number) {
    try {
      target.setPointerCapture(pointerId)
    } catch {
      // Synthetic or already-released pointers cannot be captured; dragging still works.
    }
  }

  function paintStick() {
    knob.style.transform = 'translate(' + (stick.x * 24) + 'px, ' + (-stick.y * 24) + 'px)'
  }

  function reset() {
    lastPush=-Infinity;quickRun=pushed=false
    rear=false
    keys.clear()
    lean=0
    stick.set(0, 0)
    paintStick()
    sprintPointer = movePointer = lookPointer = undefined
    velocity.set(0, 0)
  }

  function rotate(dx: number, dy: number, sensitivity: number) {
    heading = (heading - dx * sensitivity) % (Math.PI * 2)
    pitch = T.MathUtils.clamp(pitch - dy * sensitivity * options.vertical, -1.48, 1.48)
  }

  function lockMouse() {
    if (!canvas.requestPointerLock || document.pointerLockElement === canvas) return
    try {
      void Promise.resolve(canvas.requestPointerLock()).catch(() => {})
    } catch {
      // Dragging also works when pointer lock is unavailable.
    }
  }

  function toggleView() {
    if(options.viewLocked?.())return
    third = !third
    if (options.avatar) options.avatar.group.visible = third
    if (third) {
      if (document.pointerLockElement === canvas) document.exitPointerLock()
    } else if (active&&!matchMedia('(pointer:coarse)').matches) lockMouse()
    options.onView()
  }

  document.addEventListener('keydown', event => {
    if (!active || event.target instanceof HTMLSelectElement || event.target instanceof HTMLInputElement) return
    if (motionKey(event.code)||(['KeyZ','KeyX','KeyR'].includes(event.code)&&!Object.values(bindings).includes(event.code))) {
      event.preventDefault()
      keys.add(event.code)
    }
    if (event.repeat) return
    if (event.code === bindings.interact) onInteract()
    if (event.code === bindings.dart) options.onDart()
    if (event.code === bindings.view) toggleView()
  })
  document.addEventListener('keyup', event => keys.delete(event.code))
  document.addEventListener('mousemove', event => {
    if (active && document.pointerLockElement === canvas) {
      rotate(event.movementX, event.movementY, .002 * options.mouse)
    }
  })
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas) reset()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset()
  })
  window.addEventListener('blur', reset)

  canvas.addEventListener('pointerdown', event => {
    if (!active || lookPointer !== undefined || event.button !== 0) return
    if (event.pointerType === 'mouse') lockMouse()
    else if (event.clientX < canvas.getBoundingClientRect().width * .4) return
    lookPointer = event.pointerId
    lastX = event.clientX
    lastY = event.clientY
    capture(canvas, event.pointerId)
  })
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== lookPointer || document.pointerLockElement === canvas) return
    rotate(event.clientX - lastX, event.clientY - lastY,
      event.pointerType === 'mouse' ? .003 * options.mouse : .004 * options.touch)
    lastX = event.clientX
    lastY = event.clientY
  })
  canvas.addEventListener('lostpointercapture', event => {
    if (event.pointerId === lookPointer) lookPointer = undefined
  })

  stickZone.addEventListener('pointerdown', event => {
    if (movePointer !== undefined) return
    movePointer = event.pointerId
    startX = event.clientX
    startY = event.clientY
    capture(stickZone, event.pointerId)
  })
  stickZone.addEventListener('pointermove', event => {
    if (event.pointerId !== movePointer) return
    stick.set((event.clientX - startX) / 33, (startY - event.clientY) / 33).clampLength(0, 1)
    if(stick.length()<.19)stick.set(0,0)
    if(stick.y>.78&&!pushed){
      const now=performance.now()
      quickRun=ui.classList.contains('double-run')&&now-lastPush<360
      lastPush=now;pushed=true
    }
    if(stick.y<.34)pushed=quickRun=false
    paintStick()
  })
  stickZone.addEventListener('lostpointercapture', event => {
    if (event.pointerId !== movePointer) return
    movePointer = undefined
    pushed=quickRun=false
    stick.set(0, 0)
    paintStick()
  })

  sprint.addEventListener('pointerdown', event => {
    if (sprintPointer !== undefined) return
    sprintPointer = event.pointerId
    capture(sprint, event.pointerId)
  })
  sprint.addEventListener('lostpointercapture', event => {
    if (event.pointerId === sprintPointer) sprintPointer = undefined
  })
  interact.addEventListener('click', onInteract)
  ui.querySelector('#dart')?.addEventListener('click', options.onDart)
  ui.querySelector('#view')?.addEventListener('click', toggleView)

  function tryMove(x: number, z: number, height: number) {
    const ground = options.surfaceAt ? options.surfaceAt(x, z, floor) : floor
    if(floor>6&&ground===0){
      const dx=x-16.5,dz=z+10.5,k=2.78/Math.max(Math.abs(dx),Math.abs(dz))
      x=16.5+dx*k;z=-10.5+dz*k
    }
    if (ground === undefined || blockedAt(x, z, ground, height)) return
    feet.set(x, z)
    floor = ground
  }

  function placeCamera() {
    const yaw=heading+(!frozen&&(rear||keys.has("KeyR")&&!Object.values(bindings).includes("KeyR"))?Math.PI:0)
    const height = crouch ? .96 : 1.49
    eyeHeight = T.MathUtils.damp(eyeHeight, height, 18, 1 / 60)
    eye.set(feet.x, floor + eyeHeight, feet.y)
    if (!third) {
      if(Math.abs(lean)>.001){
        back.set(Math.cos(heading),0,-Math.sin(heading)).multiplyScalar(Math.sign(lean))
        ray.set(eye,back)
        let reach=Math.abs(lean)
        for(const box of blockers){
          clearance.copy(box).expandByScalar(.105)
          if(clearance.containsPoint(eye)){reach=0;break}
          if(ray.intersectBox(clearance,hit))reach=Math.min(reach,eye.distanceTo(hit))
        }
        lean=Math.sign(lean)*reach
        eye.addScaledVector(back,reach)
        eye.y-=reach*reach*.34
      }
      camera.position.copy(eye)
      camera.rotation.set(pitch, yaw, options.viewLocked?.()?0:-lean*.36, 'YXZ')
      return
    }
    const distance = crouch ? 2.1 : 3.2
    back.set(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    ray.set(eye, back)
    let reach = distance
    for (const box of blockers) {
      const result = ray.intersectBox(box, hit)
      if (result) reach = Math.min(reach, Math.max(.55, eye.distanceTo(hit) - .18))
    }
    camera.position.copy(eye).addScaledVector(back, reach)
    camera.position.y = Math.max(camera.position.y, floor + .35)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
  }

  function update(dt: number) {
    const low = !frozen && (touchLow || keys.has(bindings.crouch) || (bindings.crouch==="ControlLeft"&&keys.has("ControlRight")) ||
      (crouch && blockedAt(feet.x,feet.y,floor,1.49)))
    crouch = low
    const wantsSprint = !frozen && ((options.autoRun&&stick.y>.94) || quickRun || sprintPointer !== undefined || keys.has(bindings.sprint) ||
      (bindings.sprint === 'ShiftLeft' && keys.has('ShiftRight')))
    const lateral = frozen ? 0 : Number(keys.has(bindings.right)) - Number(keys.has(bindings.left)) + stick.x
    const forward = frozen ? 0 : Number(keys.has(bindings.forward)) - Number(keys.has(bindings.back)) + stick.y
    const moving = Math.hypot(lateral, forward) > .12
    if(floor< -2)stamina=100
    if (stamina <= 0) sprintLocked = true
    if (stamina > 22) sprintLocked = false
    const running = sprinting = wantsSprint && moving && !low && !sprintLocked
    if(!active||third||frozen||options.viewLocked?.())lean=0
    else {
      const held=(code:string)=>Number(keys.has(code)&&!Object.values(bindings).includes(code))
      const side=running?0:held('KeyX')-held('KeyZ')
      lean=T.MathUtils.damp(lean,side*.38,14,dt)
      if(!side&&Math.abs(lean)<.001)lean=0
    }
    if (running) {
      stamina = floor< -2?100:Math.max(0, stamina - dt * 16)
      regenDelay = .85
    } else {
      regenDelay -= dt
      if (regenDelay <= 0) stamina = Math.min(100, stamina + dt * (low ? 9 : 16))
    }
    const speedNow = low ? 1.45 : running ? 4.2 : 2.75
    const c = Math.cos(heading), s = Math.sin(heading)
    input.set(c * lateral - s * forward, -s * lateral - c * forward).clampLength(0, 1).multiplyScalar(speedNow)
    velocity.lerp(input, 1 - Math.exp(-dt * 13))

    const steps = Math.max(1, Math.ceil(dt * 100))
    if (active) {
      for (let i = 0; i < steps; i++) {
        tryMove(feet.x + velocity.x * dt / steps, feet.y, eyeHeight)
        tryMove(feet.x, feet.y + velocity.y * dt / steps, eyeHeight)
      }
    }
    speed = Math.hypot(velocity.x, velocity.y)
    walkTime += dt
    const avatar = options.avatar
    if (avatar) {
      avatar.group.position.set(feet.x, floor, feet.y)
      avatar.group.rotation.y = heading + Math.PI
      animateWalk(avatar, speed, walkTime, crouch)
      avatar.group.visible = third
    }
    placeCamera()
  }

  update(0)
  return {
    update,
    rear(value:boolean){rear=value},
    get lookingBack(){return rear||keys.has('KeyR')&&!Object.values(bindings).includes('KeyR')},
    get sprinting(){return sprinting},
    get stamina() { return stamina },
    get thirdPerson() { return third },
    get speed() { return speed },
    get crouching() { return crouch },
    eye: () => eye,
    feet: () => new T.Vector3(feet.x, floor, feet.y),
    toggleView,
    freeze(value: boolean) {
      frozen = value
      if (value) velocity.set(0, 0)
    },
    look(yaw: number, tilt = 0) {
      heading = yaw
      pitch = tilt
      update(0)
    },
    setFeet(x: number, z: number, y = floor) {
      feet.set(x, z)
      velocity.set(0,0)
      floor = y
      update(0)
    },
    start(useMouse: boolean) {
      active = true
      canvas.focus({ preventScroll: true })
      if (useMouse && !third) lockMouse()
    },
    stop() {
      active = false
      reset()
      if (document.pointerLockElement === canvas) document.exitPointerLock()
    },
  }
}
