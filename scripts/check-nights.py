"""With Vite running, run python scripts/check-nights.py [http://localhost:5173].
Requires Python Playwright and Chromium. Uses a new browser context per night.
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:5173'
assets = set()
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
                                 args=['--enable-unsafe-swiftshader'])
    for level, mobile, mode in [(2,False,'key'), (1,False,'tractor'), (3,False,'rail'),
                                (2,False,'rope'), (2,False,'garage'), (1,True,'tractor')]:
        page = browser.new_page(viewport={'width': 800, 'height': 450},
                                is_mobile=mobile, has_touch=mobile)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.add_init_script(f"""localStorage.setItem('nikita-horror-save-v1',
            JSON.stringify({{profile:'Low',currentNight:{level},completed:{level-1}}}))""")
        page.goto(url)
        link = page.locator('.telegram')
        page.wait_for_selector('.telegram', state='attached')
        assert not link.is_visible()
        page.wait_for_selector('#new-game')
        assert link.is_visible() and link.get_attribute('href') == 'https://t.me/boshda'
        assert 'dusk.webp' in page.locator('#farm-start').evaluate('(o)=>getComputedStyle(o).backgroundImage')
        link.click(trial=True)
        page.click('#open-settings')
        assert not link.is_visible()
        page.click('button[type=submit]')
        assert link.is_visible()
        page.click('#new-game')
        if level == 1:
            assert not link.is_visible()
            page.click('#story-skip')
            assert not link.is_visible()
            page.click('#controls-done')
        assert not link.is_visible()
        page.click('#enter-farm')
        page.wait_for_selector('#inventory-panel')
        assert not link.is_visible()
        if mobile:
            page.tap('#view')
            assert page.evaluate('__nikita.player.thirdPerson')
            page.tap('#view')
        data = page.evaluate("""() => {
          const {scene,night,layout} = __nikita
          const names = []
          scene.traverse(o => {if(o.name.startsWith('rural:')) names.push(o.name.slice(6))})
          const routes = layout.patrol.map(([x,z,y]) => night.routeTo(x,z,y).length)
          return {names, routes, supplies:night.debug().supplyDebug.every(s=>s.ok)}
        }""")
        assets.update(data['names'])
        print(level, mobile, data['routes'], len(data['names']), flush=True)
        assert data['supplies']
        assert all(data['routes'])
        page.evaluate("""() => {
          const {scene,three:T}=__nikita
          scene.traverse(o=>{
            if(!o.name.startsWith('pickup:'))return
            const base = o.children[1]
            const bounds=new T.Box3().setFromObject(o.children[0],true)
            const surface=new T.Box3().setFromObject(base,true)
            if(Math.abs(bounds.min.y-surface.max.y)>.001) throw Error(o.name+' floats')
          })
        }""")
        if level == 1:
            poses = "()=>__nikita.scene.children.filter(c=>c.name.startsWith('cow:')).map(c=>c.children.find(o=>o.isGroup).rotation.y)"
            first = page.evaluate(poses)
            page.wait_for_timeout(950)
            second = page.evaluate(poses)
            assert len(first)==3 and all(a!=b for a,b in zip(first,second)), (first,second)
            page.evaluate("""() => {
              const {player,night} = __nikita
              function walk(x,z,angle) {
                player.freeze(true); player.freeze(false)
                player.setFeet(x,z,0); player.look(angle)
                document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}))
                for(let i=0;i<110;i++) player.update(1/60)
                document.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}))
                return player.feet()
              }
              for(const x of [-.82,.82,-.68,.68]){
                const p=walk(x,2.6,0)
                if(p.z > -1.9 || p.y!==0 || !night.navAt(x,0)) throw Error('yard '+x)
              }
              if(walk(7,5.4,0).z<4 || walk(0,14,Math.PI).z>16 ||
                 walk(-6,-1,0).z < -2.8) throw Error('solid obstacle')
              if(walk(5,-6,0).z < -7.7 || walk(7,-6,0).z > -10 ||
                 walk(7,-11,Math.PI).z < -7) throw Error('pen')
              if(!night.navAt(7,-11) || !night.routeTo(7,-11).length) throw Error('pen route')
            }""")
        if level == 2:
            page.evaluate("""() => {
              const {player,night}=__nikita
              for(const x of [-9,9]){
                player.freeze(true);player.freeze(false);player.setFeet(x,4,0)
                for(const direction of [0,Math.PI]){
                  player.look(direction)
                  document.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}))
                  for(let i=0;i<230;i++)player.update(1/60)
                  document.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}))
                  if(Math.abs(player.feet().y-(direction?0:3.2))>.01)throw Error('stairs '+JSON.stringify(player.feet()))
                  player.freeze(true);player.freeze(false)
                }
              }
              night.warpHunter(-4,-8)
              player.setFeet(4,8,0)
              night.skipPrepare()
              const h=night.debug().hunter
              for(let i=0;i<25;i++)night.update(.04)
              const end=night.debug()
              if(end.brain!=='patrol'||Math.hypot(end.hunter.x-h.x,end.hunter.z-h.z)<.1)throw Error('patrol '+end.brain)
              night.warpHunter(4,3)
              const a=night.debug().hunter
              player.setFeet(a.x,a.z+1.35,0)
              night.update(.02)
              if(night.debug().brain!=='chase')throw Error('no chase')
              player.setFeet(-4,3,0)
              night.update(.02)
              if(night.debug().brain!=='lost')throw Error('no lost '+night.debug().brain)
            }""")
            result = page.evaluate("""mode=>{
              const {player,night,layout}=__nikita
              const actions=[]
              function take(x,z,y,dz=1.3,yaw=0) {
                player.setFeet(x,z+dz,y)
                player.look(yaw,-.81)
                const a=night.action();actions.push(a?.label);a?.act()
              }
              if(mode==='key'){
                const k=night.debug().doorKey
                take(k.x,k.z,3.2)
                player.setFeet(0,10,0);player.look(Math.PI,-.36)
              }else if(mode==='rope'){
                take(-13,-1,0)
                player.setFeet(0,-9.65,3.2);player.look(0,-.32)
              }else{
                take(2,-9.93,0)
                player.setFeet(12.6,7.35,0);player.look(-Math.PI/2,-.33)
              }
              const a=night.action();actions.push(a?.label);a?.act()
              return [night.debug().phase,actions]
            }""",mode)
            print(mode,result,flush=True)
            assert result[0]=='won', result
            assert not link.is_visible()
        else:
            actions = page.evaluate("""() => {
              const {player, night, layout}=__nikita
              night.skipPrepare()
              night.warpHunter(0,12)
              const labels=[]
              function use(x,z,yaw,pitch){
                player.setFeet(x,z,0); player.look(yaw,pitch)
                const action=night.action()
                labels.push(action?.label)
                action?.act()
              }
              if(layout.quest){
                use(-13,-6.7,0,-.8); use(0,-7.4,0,-.37)
                use(13,8.3,0,-.8); use(9,-3.6,0,-.25)
              }else{
                use(-4.2,-2.36,0,-.8)
                night.drop()
                use(-4.2,-1.05,0,-.8)
                use(7,5.57,0,-.39)
              }
              return [night.debug().phase, labels]
            }""")
            print(mode,actions,flush=True)
            assert actions[0] == 'won', actions
            assert not link.is_visible()
        page.close()
    browser.close()
expected = {p.stem for p in (Path(__file__).resolve().parents[1] / 'public/assets/models/rural').glob('*.glb')}
assert assets and assets <= expected, assets - expected
assert not errors, errors
print('OK', len(assets), 'GLB')
