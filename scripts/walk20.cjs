// Requires Vite dev and playwright-core. No player or hunter teleportation.
// Feed the existing frame callback simulated time at 30 Hz, rendering only captures.
// Preparation, stamina, collisions, perception, damage and countdowns stay enabled.
const { chromium } = require('playwright-core'),
  n = Number(process.argv[2] || 2)
;(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
    args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
  })
  let p = await b.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 844, height: 390 },
  })
  p.on('pageerror', (e) => {
    console.error(e.message)
    process.exitCode = 1
  })
  p.on('console', (m) => {
    if (m.text().startsWith('>>')) console.log(m.text())
  })
  p.setDefaultTimeout(45000)
  try {
    await p.route('**/src/farm-preview.ts*', async (r) => {
      let response = await r.fetch(),
        body = await response.text()
      body = body
        .replace('__nikita: {', '__nikita: {blockers,renderer,frame,')
        .replaceAll(
          'renderer.render(scene, camera);',
          'if(!window.drive||window.capture)renderer.render(scene, camera);',
        )
      await r.fulfill({ response, body })
    })
    await p.addInitScript((n) => {
      if (!localStorage.length)
        localStorage['nikita-horror-save-v1'] = JSON.stringify({
          introSeen: true,
          profile: 'Low',
          currentNight: Math.min(3, n),
          completed: n - 1,
        })
    }, n)
    let won = false
    for (let k = 0; k < Number(process.env.ATTEMPTS || 3); k++) {
      try {
        await p.goto(process.env.VITE_URL || 'http://127.0.0.1:5200/')
        if (!k) await p.tap('#warning10 button')
        if (n === 4) {
          await p.tap('#cycle')
          await p.tap('[data-cycle="0"]')
        } else await p.tap('#new-game')

        if (n === 1 && (await p.isVisible('#controls-done')))
          await p.tap('#controls-done')
        await p.tap('#enter-farm')
        await p.waitForTimeout(n < 3 ? 4800 : 500)
        if (n === 2) {
          await p.evaluate(() => {
            Object.defineProperty(document, 'hidden', {
              value: true,
              configurable: true,
            })
            document.dispatchEvent(new Event('visibilitychange'))
            delete document.hidden
            document.dispatchEvent(new Event('visibilitychange'))
          })
          await p.tap('#settings button[type=submit]')
          await p.waitForSelector('#farm-start', { state: 'hidden' })
        }
        if (!k)
          await p.exposeFunction('photo', async (name) => {
            await p.screenshot({
              path:
                (process.env.SHOTS || 'test-results') + '/' + n + name + '.jpg',
              quality: 90,
            })
          })
        await p.evaluate(async (n) => {
          const {
            player: a,
            night: h,
            layout: l,
            blockers,
            three: T,
          } = __nikita
          window.drive = true
          __nikita.renderer.setAnimationLoop(null)
          let sim = performance.now()
          const deferred = []
          performance.now = () => sim
          window.requestAnimationFrame = (fn) => deferred.push(fn)
          const advance = () => {
            sim += 1000 / 30
            for (const fn of deferred.splice(0)) fn(sim)
            __nikita.frame(sim)
          }

          const log = (...v) => console.log('>>', JSON.stringify(v)),
            wait = async (ms) => {
              for (let i = 0; i < ms; i += 1000 / 30) advance()
            },
            f = () => a.feet(),
            d = () => h.debug(),
            frame = async () => advance()
          const { makeNavigation } = await import('/src/night-navigation.ts')
          let nav = makeNavigation(l.bounds, blockers, f())
          const key = (code, down) =>
            document.dispatchEvent(
              new KeyboardEvent(down ? 'keydown' : 'keyup', {
                code,
                bubbles: true,
              }),
            )
          const shot = async (id) => {
            window.capture = true
            await frame()
            await frame()
            await photo(id)
            window.capture = false
          }
          const check = () => {
            if (d().hp < 1 || d().phase === 'lost') throw Error('lost')
          }
          log('start', f(), nav.stats, d().quest, d().extras)
          let driving = false
          function run(v) {
            if (v === driving) return
            driving = v
            key('KeyW', v)
            key('ShiftLeft', v)
          }
          async function walk(x, z) {
            if (f().z > 12.2 && Math.abs(f().x - 4) < 1.9) {
              key('ControlLeft', true)
              a.look(0)
              run(true)
              let t = performance.now()
              while (f().z > 11.45 && performance.now() - t < 2100)
                await frame()
              run(false)
              key('ControlLeft', false)
            }
            if (x === 4 && z === 13.4) {
              await walk(4, 11.5)
              key('ControlLeft', true)
              run(true)
              let t = performance.now()
              while (f().z < 13.45 && performance.now() - t < 3600) {
                a.look(Math.atan2(f().x - 4, f().z - 13.8))
                await frame()
              }
              run(false)
              await wait(190)
              key('ControlLeft', false)
              log('pen', f(), d().hp)
              return
            }
            let goal = new T.Vector3(x, 0, z),
              path = nav.route(f(), goal)
            if (!path.length) path = [goal]
            for (let point of path) {
              let last = f(),
                t = performance.now()
              while (f().distanceTo(point) > 0.21) {
                if (d().phase === 'won') {
                  run(false)
                  return
                }
                check()
                let pos = f()
                a.look(Math.atan2(pos.x - point.x, pos.z - point.z))
                run(true)
                if (n === 2 && x < -10 && pos.z > 3 && d().brain !== 'chase') key('ShiftLeft', false)
                if (n === 3 && l.relay.stage() === 4) key('ShiftLeft', false)
                if (n === 4) {
                  let { hunter, brain } = d()
                  key(
                    'ShiftLeft',
                    Math.hypot(pos.x - hunter.x, pos.z - hunter.z) <
                      (brain === 'chase' ? 6 : 3),
                  )
                }
                await frame()
                if (f().distanceTo(last) > 0.23) {
                  last = f()
                  t = performance.now()
                }
                if (performance.now() - t > 3000) {
                  run(false)
                  throw Error('stuck ' + JSON.stringify([f(), point, goal]))
                }
              }
            }
            run(false)
            await wait(180)
          }
          async function use(x, y, z, match, side = 0) {
            let candidates = []
            for (let r of [1.48, 1.94, 1.05, 2.25])
              for (let i = 0; i < 16; i++) {
                let u = (i * Math.PI) / 8,
                  point = new T.Vector3(
                    x + r * Math.sin(u),
                    0,
                    z + r * Math.cos(u),
                  )
                if (side && point.z < z + 0.7) continue
                if (nav.clear(point, point)) candidates.push(point)
              }
            candidates.sort((a, b) => a.distanceTo(f()) - b.distanceTo(f()))
            let labels = new Set()
            for (let point of [f(), ...candidates]) {
              if (point.distanceTo(f()) > 0.35) await walk(point.x, point.z)
              let pos = f(),
                r = Math.hypot(pos.x - x, pos.z - z)
              for (let offset of [0, 0.28, -0.22, 0.53]) {
                a.look(
                  Math.atan2(pos.x - x, pos.z - z),
                  Math.atan2(y + offset - a.eye().y, r),
                )
                let label = h.action()?.label
                labels.add(label)
                if (label && label.includes(match)) {
                  log(
                    label,
                    d().phase,
                    d().hp,
                    d().hunter,
                    Math.round(a.stamina),
                  )
                  key('KeyE', true)
                  key('KeyE', false)
                  await wait(100)
                  return
                }
              }
            }
            throw Error('action ' + JSON.stringify([match, ...labels, f()]))
          }
          async function ready() {
            while (d().phase === 'preparing') await wait(100)
          }
          async function get(item) {
            await use(item.x, 0.2, item.z, 'Подобрать')
          }
          if (n === 1) {
            let t = d().extras[0]
            await walk(t.x, t.z + 1)
            await ready()
            a.look(0.75)
            h.decoy()
            await get(t)
            await walk(-2, 6)
            await use(7, 0.95, 4.2, 'Заправить', 1)
            await walk(4, 13.4)
            let started = performance.now()
            while (performance.now() - started < 120000) {
              let { hunter: r } = d()
              if (performance.now() - started > 6000 && (r.x > 10 || r.z < -3))
                break
              if ((performance.now() - started) % 23500 < 440) {
                a.look(-1.36)
                h.decoy()
              }
              await wait(310)
            }
            log('barn', d().hunter)
            await walk(-13, 13.4)
            await use(-14.86, 1.34, 11.06, 'ключ зажигания', 1)
            await walk(-12, 13.7)
            if (d().brain !== 'chase') await wait(4100)
            else {
              await walk(-17, 14)
              await walk(-12, 14)
            }
            await walk(4, 13.4)
            started = performance.now()
            while (performance.now() - started < 90000) {
              let { hunter: r } = d()
              if (
                performance.now() - started > 6000 &&
                Math.hypot(r.x - 5, r.z - 8) > 11
              )
                break
              if ((performance.now() - started) % 23600 < 450) {
                a.look(1.55)
                h.decoy()
              }
              await wait(320)
            }
            log('before', f(), d().hp, d().hunter)
            await walk(4, 11)
            await use(7, 0.95, 4.2, 'Запустить', 1)
            let start = performance.now()
            await walk(4, 13.4)
            a.look(Math.PI, -0.15)
            await shot('tractor')
            await wait(Math.max(0, 12300 - performance.now() + start))
            started = performance.now()
            while (performance.now() - started < 90000) {
              let { hunter: r } = d()
              if (Math.hypot(r.x - 5, r.z - 8) > 8) break
              if ((performance.now() - started) % 23600 < 450) {
                a.look(1.55)
                h.decoy()
              }
              await wait(320)
            }
            log('ready', d().hunter)
            await walk(4, 11.3)
            await use(7, 0.95, 4.2, 'Уехать', 1)
          }
          if (n === 2) {
            await use(-8, 1.42, 3.83, 'зарядку')
            await walk(9, 8)
            await ready()
            a.look(-1.6)
            h.decoy()
            await use(10.73, 0.88, 8.08, 'Подобрать')
            await walk(4, 11.3)
            await walk(4, 13.4)
            if (!h.hud().inventory.includes('Под навесом'))
              throw Error('shelter not active')
            a.look(Math.PI, 0.07)
            const chat = h.action()
            if (!chat?.label.includes('барыгой'))
              throw Error('merchant not reachable')
            key('KeyE', true)
            key('KeyE', false)
            await wait(150)
            await shot('shelter')
            await wait(7000)
            log('shelter', d().brain, d().hp, h.hud().inventory)
            await walk(4, 11)
            if (h.hud().inventory.includes('Под навесом'))
              throw Error('shelter still active')
            await use(-12, 0.95, -2.69, 'Подключить')
            let time = performance.now()
            a.look(1.58)
            h.decoy()
            await shot('light')
            await walk(-8, -10)
            await walk(0, -12.2)
            await walk(0, -13.35)
            await wait(Math.max(50, 6300 - performance.now() + time))
            await use(0, 0.94, -14.89, 'Сесть')
            await wait(7600)
          }
          if (n === 3) {
            let van = () => use(-15, 1.2, 12.1, '', 1)
            await van()
            await wait(800)
            await van()
            await shot('record')
            for (let v of l.relay.code())
              await use(-5.26 + 0.46 * (+v - 1), 1.48, 1.27, v, 1)
            await wait(950)
            await use(-6.42, 1.53, 0.35, 'катушку', 1)
            for (let i = 0; i < 5; i++) await use(13, 1.21, 0.68, '', 1)
            await use(13, 1.17, -8.6, 'диспетчера', 1)
            await use(1.92, 1.2, -13.5, 'шлагбаум')
            await walk(0, -12.8)
            await wait(900)
            nav = makeNavigation(l.bounds, blockers, f())
            await walk(0, -14.95)
          }
          if (n === 4) {
            let [bat, pass] = d().quest
            await walk(pass.x, pass.z + 1)
            await ready()
            await get(pass)
            let t0 = performance.now()
            while (
              d().hunter.z < 2 &&
              performance.now() - t0 < 70000 &&
              d().brain !== 'chase'
            )
              await wait(250)
            log('approach', d().hunter)
            await walk(-10, -10)
            await get(bat)
            await walk(-14, 1)
            await walk(-14, 8)
            await use(10, 0.95, 9.63, 'кассу')
            log('after', f(), d().hunter, d().brain, a.stamina)
            let t1 = performance.now()
            while (
              d().hunter.z > -3 &&
              performance.now() - t1 < 33000 &&
              d().brain !== 'chase'
            )
              await wait(300)
            let order = h.hud().inventory.match(/0[146]/g)
            log(order)
            for (let i of order) {
              let [x, z] = {
                '01': [-9, -2.22],
                '04': [3.3, 4.38],
                '06': [11, 6.18],
              }[i]
              await use(x, 1.36, z, 'Пробить')
            }
            await walk(1, -6)
            await use(0, 0.95, -12.35, 'служебную')
            await wait(1500)
          }
          await wait(550)
          log('result', d().phase, d().hp, h.hud().inventory)
          if (d().phase !== 'won') throw Error('no win')
          await shot('finish')
        }, n)
        won = true
        break
      } catch (err) {
        console.log(k, err.message.slice(0, 130))
        await p.evaluate(() => {
          sessionStorage.removeItem('cycle-choice')
          localStorage.clear()
        })
      }
    }
    if (!won) throw Error('Route did not finish')
  } finally {
    await b.close()
  }
})()
