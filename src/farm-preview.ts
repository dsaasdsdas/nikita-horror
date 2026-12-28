import {maize,harbour} from './edge-scenes'
import {harbourShop} from './harbour-shop'
import {records} from './records'
import {forestWolf} from './vision'
import {displays} from './showcase'
import {fieldKit} from './echo13'
import {createRadio} from './radio'
import {forestView,prepareView} from "./render-budget"
import {cinema} from './cinema25'
import {fieldLight} from './handlight'
import {tilesReady,surfaceRelief} from "./surfaces"
import {flight,storm} from './sky'
import {batchScenery,meadow,underground} from './terrain'
import {boutique,hands,type Wallet} from './beta'
import {inspectCoin} from './relic'
import {film} from './cycle'
import { propCaption } from './prop-labels'
import * as T from 'three'
import { attachFarmPlayer, defaultKeys } from './farm-player'
import { attachNight, farmLayout, hunters } from './night-play'
import { createHunterModel, createNikita, equipHunters } from './characters'
import {journal} from './journal'
import { attachVoice,recording } from './hunter-voices'
import { createHotbar } from './inventory-ui'
import { createAudio } from './audio'
import './farm-preview.css'
import './night-ui.css'
import './case25.css'
import {traces,finales,requirements,unlocked,choices,lineAt} from './story25'

const profiles = {
  Low: { resolution: .68, shadow: 0, distance: 25 },
  Medium: { resolution: .95, shadow: 512, distance: 32 },
  High: { resolution: 1.25, shadow: 1024, distance: 38 },
  Ultra: { resolution: 1.55, shadow: 2048, distance: 43 },
} as const
const names = ['Ферма', 'Побережье у дома БК и ДК', 'Лес · Кордон 17','Магнуз']
const codeKey = import.meta.env.VITE_ADMIN==='1'?'nikita-test-profile':'nikita-horror-save-v2'
const legacyKey = 'nikita-horror-save-v1'
const coarse = matchMedia('(pointer: coarse)').matches

function checksum(data:string){
  let n=2166136261
  for(let i=0;i<data.length;i++)n=Math.imul(n^data.charCodeAt(i),16777619)
  return (n>>>0).toString(36)
}
function decode(raw:string|null){
  if(!raw||raw.length>32768)return
  try{
    const obj=JSON.parse(raw)
    if(typeof obj?.payload!=='string'||obj.check!==checksum(obj.payload))return
    const data=JSON.parse(obj.payload)
    if(data&&typeof data==='object'&&!Array.isArray(data)&&Number.isInteger(data.completed)&&data.completed>=0&&data.completed<=3&&typeof data.profile==='string')return data
  }catch{return}
}
function readSave(){
  try{
    const data=decode(localStorage.getItem(codeKey))??decode(localStorage.getItem(codeKey+'.backup'))
    if(data)return data
    const old=localStorage.getItem(legacyKey)
    if(old&&old.length<=32768)return {...JSON.parse(old),wallet:undefined}
  }catch{return {}}
  return {}
}
const stored = readSave()
let introSeen=!!stored.introSeen
const clamp = (value: unknown, fallback: number, low: number, high: number) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : fallback
const actionIds=['sprint','crouch','dart','decoy','discard']
const validOrder=Array.isArray(stored.actionOrder)&&stored.actionOrder.length===actionIds.length&&actionIds.every(id=>stored.actionOrder.includes(id))
const book=records(stored.records)
const flags25=(n:unknown,max:number)=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<=max?n:0
const settings = {
  film25:stored.film25!==false,
  clues25:flags25(stored.clues25,511),ends25:flags25(stored.ends25,15),
  vertical:clamp(stored.vertical,1,.4,2),fov:clamp(stored.fov,67,55,90),
  autoRun:stored.autoRun===true,clock23:stored.clock23===true,
  reticle:clamp(stored.reticle,5,3,12),ring:stored.ring===true,mint:stored.mint===true,
  third23:stored.third23===true,
  actionOrder:(validOrder?stored.actionOrder:[...actionIds]) as string[],
  profile: (typeof stored.profile==='string'&&Object.hasOwn(profiles, stored.profile) ? stored.profile : coarse ? 'Low' : 'High') as keyof typeof profiles,
  nightmare:stored.nightmare===true,
  captions:stored.captions===true,daily:stored.daily===true,
  breath:clamp(stored.breath,1,0,1), steps:clamp(stored.steps,1,0,1),
  opacity:clamp(stored.opacity,1,.35,1),leftHand:stored.leftHand===true,
  doubleRun:stored.doubleRun===true, hints:stored.hints!==false, gentle:stored.gentle===true,
  volume: clamp(stored.volume, .8, 0, 1),
  music: clamp(stored.music, .55, 0, 1),
  voices: clamp(stored.voices, clamp(stored.effects, .8, 0, 1), 0, 1),
  effects: clamp(stored.effects, .8, 0, 1),
  ambient: clamp(stored.ambient, .6, 0, 1),
  musicOn: stored.musicOn !== false,
  effectsOn: stored.effectsOn !== false,
  ambientOn: stored.ambientOn !== false,
  mouse: clamp(stored.mouse, 1, .35, 2.5),
  touch: clamp(stored.touch, 1, .35, 2.5),
  touchSize: clamp(stored.touchSize, 1, .8, 1.2),
  minimap: typeof stored.minimap === 'boolean' ? stored.minimap : !coarse,
  keys: { ...defaultKeys },
}
for (const key of Object.keys(defaultKeys) as (keyof typeof defaultKeys)[]) {
  if (typeof stored.keys?.[key] === 'string' && /^[A-Za-z][A-Za-z0-9]{1,24}$/.test(stored.keys[key])) {
    settings.keys[key] = stored.keys[key]
  }
}
let tokens=Math.floor(clamp(stored.tokens,0,0,99999))
let completed = Math.floor(clamp(stored.completed, 0, 0, 3))
const value=(id:string,max:number)=>Math.floor(clamp(stored.wallet?.[id],0,0,max))
const wallet:Wallet={fat:value('fat',99999),skin:value('skin',7),owned:value('owned',127),worn:value('worn',7),seen:value('seen',7),free:value('free',Date.now()+300000)}
wallet.worn &= wallet.seen | 4 | (completed>=2?3:completed)
equipHunters(wallet.worn)
if(!(wallet.owned&(1<<(wallet.skin-1))))wallet.skin=0
function bonus(){
 if(tokens>=10&&wallet.free<=Date.now()){tokens-=10;wallet.free=Date.now()+300000}
}
bonus()
const notesFound: boolean[] = [0, 1, 2].map(index => Array.isArray(stored.notes) && stored.notes.includes(index))
const perfectNights: boolean[] = [0, 1, 2].map(index => Array.isArray(stored.perfect) && stored.perfect[index] === true)
if(perfectNights.some(Boolean))wallet.owned|=32
// Night selection lives in the save, never in the URL: a player cannot unlock
// or jump into a night by editing the address bar.
let currentNight = Math.floor(clamp(stored.currentNight, Math.min(completed + 1, 3), 1, 3))
currentNight = Math.min(currentNight, Math.min(completed + 1, 3))
const maxUnlocked = Math.min(completed + 1, 3)
function readChoice(){
  try{
    const raw=sessionStorage.getItem('cycle-choice')
    const admin=import.meta.env.VITE_ADMIN==='1' && raw?.startsWith('admin:')
    if(completed<3 && !admin)return null
    const id=admin?raw?.slice(6):raw
    return id&&['0','1','2','random','all'].includes(id)?id:null
  }catch{return null}
}
const loopChoice=readChoice()
const level = loopChoice?4:currentNight
const trio=loopChoice==='all'
const rival=level===3?forestWolf:hunters[level===4?(loopChoice==='random'?Math.floor(Math.random()*3):Math.floor(clamp(Number(loopChoice),0,0,2))):level-1]
const shift=level===4?Math.trunc(clamp(Number(sessionStorage.getItem('shift20')),0,0,9999)):0
sessionStorage.removeItem('shift20')
const today=Math.floor(Date.now()/86400000)
const manual=import.meta.env.VITE_ADMIN==='1'?Number(sessionStorage.getItem('layout20')):0
const seed=Number.isInteger(manual)&&manual>0&&manual<=2147483646?manual:settings.daily?today:1+Math.floor(Math.random()*2147483645)
const logbook=journal(stored.history,level,(trio?'Буся и Ася':rival.name)+(settings.nightmare?' · Кошмар':'')+(shift?' · сверхурочно':''))
let skip25=false
let movie:{start:number,draw:ReturnType<typeof film>,ending:boolean}|undefined
document.title = 'Ночь ' + level + ' · ' + names[level - 1]
const controls = Object.entries({
  forward: 'Вперёд', left: 'Влево', back: 'Назад', right: 'Вправо',
  sprint: 'Бег', crouch:'Присесть', interact: 'Действие', dart: 'Атака', view: 'Вид',
}) as [keyof typeof defaultKeys, string][]

function save() {
  try {
    const payload=JSON.stringify({
      ...settings, records:book.data, introSeen, completed, wallet, currentNight,
      notes: notesFound.flatMap((found, index) => found ? [index] : []),
      perfect: perfectNights, tokens, history:logbook.save(),
    })
    const previous=localStorage.getItem(codeKey)
    if(previous&&decode(previous)&&JSON.parse(previous).payload!==payload){
      try{localStorage.setItem(codeKey+'.backup',previous)}catch{ /* A full disk must not block writing the primary save. */ }
    }
    localStorage.setItem(codeKey,JSON.stringify({payload,check:checksum(payload)}))
    if(import.meta.env.VITE_ADMIN!=='1')try{localStorage.removeItem(legacyKey)}catch{ /* Primary save already committed. */ }
    return true
  } catch { return false }
}

save()
const root = document.querySelector<HTMLElement>('#app')!
root.innerHTML = `
  <canvas id="farm-view" tabindex="0" aria-label="Игровая сцена от первого лица"></canvas>
  <div class="night-falloff" aria-hidden="true"></div>
  <header class="farm-hud" hidden>
    <div><h1>Ночь ${level}. ${names[level - 1]}</h1><p id="clock23-time" hidden></p><p id="night-timer"></p><p id="inventory"></p><p id="shelter-way" style="color:#85ffbe;font-weight:bold" hidden></p><p id="cargo" hidden></p></div>
    <div class="farm-options">
      <output id="telemetry" aria-label="Частота кадров и интервал кадра"></output>
      <canvas id="night-map" width="150" height="100" aria-label="Карта местности"></canvas>

    </div>
  </header>
  <div id="relay-pad" hidden aria-label="Замок реле">
    <output></output><button>1</button><button>2</button><button>3</button>
  </div>
  <div id="inventory-panel" class="inventory-panel" aria-label="Инвентарь" hidden></div>
  <div id="countdown" class="countdown" role="status" hidden></div>
  <div class="night-bars" hidden>
    <div class="night-bar night-health" aria-label="Здоровье"><span id="health-fill"></span><b id="health-text">2</b></div>
    <div class="night-bar night-stamina" aria-label="Выносливость"><span id="stamina-fill"></span><b id="stamina-text">100</b></div>
  </div>
  <div class="farm-reticle" aria-hidden="true"></div>
  <div class="night-damage" aria-hidden="true"></div>
  <div id="rotate">↻　Поверните телефон горизонтально</div>
  <div id="scare" class="scare" aria-hidden="true"><img src="assets/scare/nikita-face.png" alt=""><b id="hunt-title" hidden>Охота началась…</b></div>
  <output id="direction20" hidden></output><p id="subtitle" class="subtitle" role="status" hidden></p>
  <p id="prompt" class="farm-prompt" role="status" hidden></p>
  <p id="feedback" role="status" hidden></p>
  <button id="exit-hide" hidden>Выйти из укрытия</button>
  <div class="farm-touch" aria-label="Сенсорное управление">
    <div id="stick-zone"><button id="joystick" aria-label="Движение"><span></span></button></div>
    <button id="pause-touch" aria-label="Пауза и настройки"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="7" stroke-width="3"/><circle cx="12" cy="12" r="2"/><path stroke-width="3" d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg></button>
    <button id="rear23" aria-label="Удерживай, чтобы оглянуться">↶</button>
    <button id="view" aria-label="Сменить вид">Вид</button>
    <div class="farm-actions">
      <button id="sprint">Бег</button><button id="crouch" aria-label="Присесть" aria-pressed="false">Сесть</button>
      <button id="dart" ${level===3?'style="display:none"':''} aria-label="Атака">◎</button><button id="decoy" ${level>2?'style="display:none"':''}>Шаги</button><button id="discard" aria-label="Бросить">Сброс</button><button id="interact">Действие</button>
    </div>
  </div>
  <div id="loading" class="loading" role="status" aria-live="polite">
    <h2>Nikita Horror</h2>
    <p id="loading-step">Загрузка движка…</p>
    <div class="loading-track"><span id="loading-fill"></span></div>
    <p class="loading-note">Если потерял след, проверь мастерскую.</p>
  </div>
  <div id="farm-start" class="farm-start" hidden>
    <section aria-labelledby="game-title">
      <h1 id="game-title">Nikita<br>Horror</h1>
      <p id="menu-description">Три ночи и «День сурка». · Жетоны: ${tokens}</p>
      <div class="night-picker" role="group" aria-label="Выбор ночи">
        ${[1, 2, 3].map(night => '<button type="button" data-night="' + night + '"' +
          (night > maxUnlocked ? ' disabled aria-disabled="true"' : '') +
          ' class="' + (night === level ? 'is-current' : '') + (night <= maxUnlocked && night <= completed ? ' is-done' : '') +
          (night<=maxUnlocked && perfectNights[night - 1] ? ' is-perfect' : '') + '"' +
          ' aria-pressed="' + (night === level) + '" aria-label="Ночь ' + night + ' · ' + names[night - 1] +
          (night > maxUnlocked ? ', закрыто' : night <= maxUnlocked && night <= completed ? ', пройдена' : '') + '">' +
          '<b>Ночь ' + night + '</b><span>' + names[night - 1] +
          '</span><small>' + (night > maxUnlocked ? 'Закрыто' : night<=maxUnlocked && perfectNights[night - 1] ? 'Без царапин' : night <= maxUnlocked && night <= completed ? 'Пройдена' : 'Доступна') + '</small></button>').join('')}
      </div>
      <p id="secret-progress" class="secret-progress" ${notesFound.some(Boolean) ? '' : 'hidden'}>Записки: ${notesFound.filter(Boolean).length}/3</p>
      <div id="collection" hidden><h2>Предметы</h2>
      <canvas id="medal" width="512" height="512"></canvas>
      <h3>Жетон «03:00» · ×${tokens}</h3>
      <p>Портрет того, кто снова вышел за газировкой. Иногда в золотом сундуке вместо пыли остаётся этот жетон. Он сохраняется между ночами и не занимает слот.</p>
      <p>Потяни мышью или пальцем, чтобы повернуть.</p><button id="leave-items">В меню</button></div>
      <div id="menu-actions"  class="night-menu">
        <button id="new-game">Начать</button><button id="resume" ${completed > 0 && completed < 3 ? '' : 'hidden'}>Продолжить</button>
        <button id="shop">Магазин</button><button id="roster">Искатели</button>
        <button id="items" ${tokens?'':'hidden'}>Предметы</button><button id="cycle"  ${completed<3?"hidden":""}>День сурка</button><button id="open-settings">Настройки</button>
        <a class="telegram" href="https://t.me/boshda" target="_blank" rel="noopener noreferrer" aria-label="Telegram автора"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 3.3 2.9 10.5c-1 .4-1 1 .1 1.3l4.8 1.5 1.8 5.5c.2.7.4.9 1 .4l2.7-2.6 5.3 3.9c1 .5 1.7.2 1.9-.9l3.4-15.2c.2-1-.4-1.5-1.2-1.1ZM9.7 13.9l9.3-5.9-7.6 6.9-.3 3.1-1.4-4.1Z"/></svg></a>
      </div>
      <div id="loop" hidden><h2>День сурка</h2><p>03:00 · Магнуз снова открыт. Кто выйдет на смену?</p>
        <div class="night-menu">${[...hunters.map(h=>h.name),'Случайный','Буся и Ася'].map((n,i)=>'<button data-cycle="'+i+'">'+n+'</button>').join('')}
        <button id="loop-back">В меню</button></div></div>
      <div id="story" hidden></div>
      <div id="controls-screen" hidden>
        <h2>Управление</h2>
        <p>Удерживай Z / X, чтобы выглянуть от первого лица. Если назначить на них другое действие, наклон отключится.</p>
        <div class="controls-grid">
          ${controls.map(([key, label]) => '<label>' + label + '<button type="button" data-bind="' + key + '"></button></label>').join('')}
        </div>
        <div class="controls-actions">
          <button id="controls-reset">Сбросить клавиши</button>
          <button id="controls-done">Продолжить</button>
        </div>
      </div>
      <div id="briefing" hidden>
        <h2>Ночь ${level}. ${names[level - 1]}</h2>
        <canvas id="cast-canvas" class="cast-canvas" width="560" height="300" aria-label="Представление искателя"></canvas>
        <p id="cast"></p>
        <p>${level === 1
          ? 'Соберите «Альфу», заправьте трактор или заберите ключ у оглушённой Буси и откройте западную калитку.'
          : level === 2
            ? 'Вызови катер одним из двух сигналов. Дай свет маяком на западе или верни голос колоколу на востоке. Дождись катера и садись с края причала № 1. Ася слышит сигнал.'
            : level===3?'Через '+(settings.nightmare?20:45)+' секунд выйдет Пердосрюк. Он слышит бег и видит далеко в стороны. За деревьями двигайся шагом. Иди налево по тропе к задней двери машины. У реле вводи код с записи. Люк в земле можно обойти. Открой багажник и послушай запись. На кордон пропускают только после сеанса связи.':'Батарея и ключ за дальними рядами. Включи кассу. Время откатится. Пробей чек у торцов рядов в указанном порядке и открой служебную дверь.'}</p>
        <details class="secret-guide"><summary>Заметки Никиты · что можно проверить</summary>
          <p>Золотой сундук открывается один раз за ночь. В одном из десяти случаев внутри жетон.</p>
          <p>${level===1?'Ящик с полосами открывается ключом с меткой. Внутри — '+['арбалет','пистолет для усыпления','сигнальный фонарь'][level-1]+'. ':''}${[
            'Ищи раму «Альфы» у восточного склада. В мастерской есть бутылка. Если всё плывёт, подойди к кормушке и пять раз нажми действие за шесть секунд. За низким лазом у южной ограды кто-то жуёт сено. Пригнись у входа в «Сенька Бабкаёб». Погладь козу. Под ногами люк в мастерскую. Собери шесть деталей «Альфы», заправь трактор, забери ключ у южной двери мастерской и прогрей двигатель 12 секунд или забери ключ у оглушённой Буси и открой калитку.',
            'Справа от старта, рядом с лодочной, есть навес с тюками. Присядь и пролезь под балкой со стороны моря. За прилавком барыга. Действие — поговорить, клавиша на кнопке «Лавка» — купить бинт или схему. Покупки необязательны. Дом с радио больше не защищает. Выбери один путь. Отключи зарядку у электрика, возьми аккумулятор в лодочной и отнеси на маяк. Или возьми фал в лодочной, прочти журнал на контейнере 03, закрепи фал и ударь в колокол указанное число раз с интервалом в секунду. Иди на конец причала 01 и сядь на катер.',
            '1. От места появления иди налево к зелёной машине. 2. Открой багажник и включи магнитофон. Запомни три цифры. 3. Найди люк Б-17. На стене рядом нажми кнопки с этими цифрами по порядку. 4. Возьми катушку за открытой дверью. 5. Справа от главной тропы найди высокую деревянную вышку. Вставь катушку в приёмник под ней. Нажми действие ещё четыре раза, пока не будет 92 МГц. 6. Пройди в домик за вышкой и включи рацию на столе. 7. Вернись на главную тропу и иди к шлагбауму. Нажми кнопку на правом столбике, дождись подъёма и пройди вперёд. Это выход. Бункер исследовать необязательно.',
            'Касса вернёт тебя ко входу. На соседней кассе смотри запись прошлой петли. На торцах рядов 01, 04 и 06 есть считыватели. Следуй порядку в чеке. Ошибка сбросит отметки, но оставит ключ. После трёх отметок иди к служебной двери.'
          ][level-1]}</p></details>
        <p id="control-hint"  class="farm-keyboard"></p>
        <p class="farm-gestures">Слева движение, справа обзор. ${level===3?'После подготовки время не ограничено.':'Кнопка «Атака» использует найденный заряд.'}</p>
        <p id="load-status" role="status">Подготовка локации…</p>
        <label><input type="checkbox" id="practice23"> Тренировка без охоты, таймера и наград</label>
        <button id="enter-farm" disabled>Начать ночь</button>
      </div>
      <div id="result" hidden>
        <h2 id="result-title"></h2><p id="result-text"></p>
        <button id="result-primary"></button><button id="result-menu">В меню</button>
      </div>
      <div id="finale" hidden>
        <div class="finale-caption"><b id="finale-title">Никита на свободе</b><span id="finale-text">Три ночи позади. Пора домой.</span></div>
        <button id="finale-skip">Пропустить</button>
      </div>
      <form id="settings" hidden>
        <header class="settings20"><h2>Настройки</h2><button type="submit">Готово</button></header>
        <details class="prefs20" id="book23"><summary>Достижения и статистика</summary><section id="medals23"></section></details>
        <details class="prefs20"><summary>Камера и прицел</summary>
          <small>Удерживай R или ↶, чтобы оглянуться на бегу. Вид от третьего лица запоминается.</small>
          <label>Угол обзора <input id="fov" type="range" min="55" max="90"></label>
          <label>Чувствительность по вертикали <input id="vertical" type="range" min=".4" max="2" step=".05"></label>
          <label>Размер прицела <input id="reticle" type="range" min="3" max="12"></label>
          <label>Прицел кольцом <input id="ring" type="checkbox"></label>
          <label>Мятный прицел <input id="mint" type="checkbox"></label>
          <label>Секундомер <input id="clock23" type="checkbox"></label>
          <label>Бег при полном наклоне джойстика вперёд <input id="autoRun" type="checkbox"></label>
        </details>
        <details class="prefs20"><summary>Управление и доступность</summary>
          <label>Сторона шагов искателя <input id="captions" type="checkbox"></label>
          <label>Джойстик справа <input id="leftHand" type="checkbox"></label>
          <div class="order20" id="order20"></div><button type="button" id="reset20">Сбросить порядок кнопок</button>
          <label>Двойной наклон вперёд для бега <input id="doubleRun" type="checkbox"></label>
          <label>Видимость кнопок <input id="opacity" type="range" min=".35" max="1" step=".05"></label>
          <label>Подсказки после 90 секунд <input id="hints" type="checkbox"></label>
          <label>Смягчить вспышки и качание <input id="gentle" type="checkbox"></label>
          <small>Поменяй кнопки местами, перетащив одну на другую. Озвучка Никиты временная, синтезированная.</small>
          <label>Дыхание <input id="breath" type="range" min="0" max="1" step=".05"></label>
          <label>Шаги <input id="steps" type="range" min="0" max="1" step=".05"></label>
          <button type="button" id="stereoL">◀ Левый</button> <button type="button" id="stereoR">Правый ▶</button>
        </details>
        <details class="prefs20" id="case25"><summary>Дело №17 · улики и концовки</summary><section></section></details>
        <details class="prefs20" id="archive20"><summary>Журнал, повторы и сохранение</summary>
          <output id="ready20"></output>
          <label>Кошмар · дальние тайники и редкие подсказки <input id="nightmare" type="checkbox"></label>
          <label>Задание дня · пройди ночь без урона <input id="daily" type="checkbox"></label>
          <p>Общая расстановка №${today} · смена в 00:00 UTC. Изменение перезапустит меню.</p>

          <button type="button" id="export20">Экспорт</button>
          <label>Импорт JSON <input type="file" id="import20" accept=".json"></label>
          <button type="button" id="intro20" ${!introSeen?'hidden':''}>Предыстория</button>
          <button type="button" id="ending20" ${completed<3?'hidden':''}>Финал</button>
          <div id="runs20"></div>
        </details>
        <label>Фото жетона <input id="coin-image" type="file" accept="image/png,image/jpeg,image/webp"></label>
        <label ${coarse?'hidden':''}>Киноэффекты · High / Ultra <input id="film25" type="checkbox"></label>
        <label>Графика <select id="menu-profile">
          ${Object.keys(profiles).map(name => '<option>' + name + '</option>').join('')}
        </select></label>
        <label>Общая громкость <input id="volume" type="range" min="0" max="1" step=".05"></label>
        <label>Музыка <input id="music" type="range" min="0" max="1" step=".05"></label>
        <label>Голоса <input id="voices" type="range" min="0" max="1" step=".05"></label>
        <label>Звуковые эффекты <input id="effects" type="range" min="0" max="1" step=".05"></label>
        <label>Окружение <input id="ambient" type="range" min="0" max="1" step=".05"></label>
        <label>Музыка включена <input id="musicOn" type="checkbox"></label>
        <label>Редкая Ася <input type="file" id="asya-file" accept="audio/*"></label>
        <label>Потрачено <input type="file" id="loss-file" accept="audio/*"></label>
        <label>Звуки включены <input id="effectsOn" type="checkbox"></label>
        <label>Окружение включено <input id="ambientOn" type="checkbox"></label>
        <label>Чувствительность мыши <input id="mouse" type="range" min=".35" max="2.5" step=".05"></label>
        <label>Чувствительность жестов <input id="touch" type="range" min=".35" max="2.5" step=".05"></label>
        <label>Размер сенсорных кнопок <input id="touchSize" type="range" min=".8" max="1.2" step=".05"></label>
        <label>Мини-карта <input id="minimap" type="checkbox"></label>
        <fieldset>
          <legend>Клавиши</legend>
          ${controls.map(([key, label]) => '<label>' + label + '<button type="button" data-bind="' + key + '"></button></label>').join('')}
        </fieldset>

        <button type="button" id="quit-night" hidden>Выйти в меню</button>
      </form>
    </section>
  </div>
  <div id="note" class="note-sheet" role="dialog" aria-modal="false" aria-labelledby="note-title" hidden>
    <article>
      <h2 id="note-title"></h2>
      <p id="note-text"></p>
      <button id="note-close" type="button">Закрыть</button>
    </article>
  </div><aside id="cue25"></aside><dialog id="verdict25"></dialog>`

const find = <E extends HTMLElement = HTMLElement>(id: string) => root.querySelector<E>('#' + id)!
const overlay = find('farm-start')
const evidence=()=>traces.map((_,i)=>i<3?notesFound[i]:Boolean(settings.clues25&(1<<i)))
const file25=find('case25')
file25.ontoggle=()=>{
 const flags=evidence()
 const row=(name:string,text:string,got:boolean)=>got?'<details><summary>✓ '+name+'</summary><p>'+text+'</p></details>':'<p>○ '+name+'</p>'
 file25.querySelector('section')!.innerHTML='<h4>ВЫЗОВ · '+flags.slice(0,6).filter(Boolean).length+'/6</h4>'+
 traces.map(([name,text],i)=>(i===6?'<h4>ВОЗВРАТ · '+flags.slice(6).filter(Boolean).length+'/3</h4>':'')+row(name,text,flags[i])).join('')+
 '<h4>КОНЦОВКИ</h4>'+finales.map(([title,time,text],i)=>row(requirements[i],time+' · '+title+'\n'+text,!!(settings.ends25&(1<<i)))).join('')
}
function verdict(id?:number){
 const dialog=find<HTMLDialogElement>('verdict25')
 dialog.replaceChildren()
 const node=(tag:string,text:string)=>{
   const el=document.createElement(tag);el.textContent=text;dialog.append(el);return el
 }
 dialog.oncancel=e=>{if(id===undefined)e.preventDefault()}
 if(id===undefined){
   node('header','МАГНУЗ   /   КАССА 03   /   03:00')
   node('h2','Входящий вызов')
   node('p','На телефоне имя Лёхи. В динамике два свистка. Под ладонью шуршит чек. На этот раз ты помнишь, что будет дальше.')
   const flags=evidence(),ok=unlocked(flags)
   choices.forEach((name,i)=>{
     const n=i===1?flags.slice(0,6):flags.slice(6)
     const btn=node('button',name+(ok[i]?'':' · '+(i===1?'улики ':'встречи ')+n.filter(Boolean).length+'/'+n.length)) as HTMLButtonElement
     btn.disabled=!ok[i];btn.onclick=()=>verdict(i)
   })
 }else{
   settings.ends25|=1<<id;save()
   const [title,time,text]=finales[id]
   node('header','СМЕНА 17   /   '+time+'   /   ФИНАЛ 0'+(id+1))
   node('h2',title);node('p',text)
   node('button','Продолжить').onclick=()=>dialog.close()
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0;dialog.querySelector('button')?.focus({preventScroll:true})
}
const launchTime=new Date()
const ticketNight=launchTime.getHours()===3&&launchTime.getMinutes()===0
function secretReceipt(){
  const stamp=launchTime.toDateString()
  if(!ticketNight||sessionStorage.getItem('ticket0300')===stamp)return
  const receipt=document.createElement('dialog')
  receipt.id='ticket0300'
  receipt.innerHTML=`<form method="dialog"><strong>МАГНУЗ</strong>
    КАССА 02　/　03:00<br>СМЕНА № 17
    <hr>ГАЗЯВА　　　　 × 1<br>ВОЗВРАТ　　　 −1<hr>
    ИТОГО　　　　 0 ₽<p>Никита, ты уже забирал этот чек. Завтра.</p>
    <button>Забрать чек</button></form>`
  document.body.append(receipt)
  receipt.onclose=()=>{receipt.remove();gameAudio.play('receipt')}
  receipt.showModal()
  sessionStorage.setItem('ticket0300',stamp)
}
if(!sessionStorage.getItem('warning10')&&!(import.meta.env.DEV&&location.search.includes('play'))){
  const warning=document.createElement('dialog')
  warning.id='warning10'
  warning.innerHTML='<form method="dialog"><strong>Дисклеймер:</strong> если вы посмеялись с этой игры, вы реально ебанутый алкаш. Приятной игры!<button>Продолжить</button></form>'
  document.body.append(warning)
  warning.onclose=()=>{sessionStorage.setItem('warning10','1');warning.remove();secretReceipt()}
  warning.showModal()
}
const menu = find('menu-actions')
const loop=find('loop')
const story = find('story')
const briefing = find('briefing')
const controlsPanel = find('controls-screen')
const result = find('result')
const finaleOverlay = find('finale')
const finaleSkip = find<HTMLButtonElement>('finale-skip')
const noteOverlay = find('note')
const noteClose = find<HTMLButtonElement>('note-close')
const form = find<HTMLFormElement>('settings')
find<HTMLInputElement>('coin-image').onchange=async event=>{
  const file=(event.target as HTMLInputElement).files?.[0]
  if(!file)return
  try{
    const img=await createImageBitmap(file)
    const canvas=document.createElement('canvas');canvas.width=canvas.height=384
    const side=Math.min(img.width,img.height)
    canvas.getContext('2d')!.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,384,384)
    img.close()
    localStorage.setItem('coin-portrait',canvas.toDataURL('image/jpeg',.94))
    location.reload()
  }catch{alert('Не удалось сохранить фото. Попробуйте JPG или PNG.')}
}
const menuProfile = find<HTMLSelectElement>('menu-profile')
const enter = find<HTMLButtonElement>('enter-farm')
const telemetry = find<HTMLOutputElement>('telemetry')
const prompt = find('prompt')
const feedback = find('feedback')
const subtitle = find('subtitle')
const countdownEl = find('countdown')
const loading = find('loading')
const inventoryPanel = find('inventory-panel')
const hud = root.querySelector<HTMLElement>('.farm-hud')!
const mini = find<HTMLCanvasElement>('night-map')
const title = find('game-title')
const description = find('menu-description')

let canStart = false
let applyProfile = () => {}
menuProfile.value = settings.profile
const gameAudio = createAudio()
const menuTrack=new Audio(import.meta.env.BASE_URL+'assets/audio/menu.mp3')
menuTrack.loop=true
let inMenu=false
function menuPlayback(){
  if(inMenu&&settings.musicOn)void menuTrack.play().catch(()=>{})
  else menuTrack.pause()
}
document.addEventListener('pointerdown',()=>{if(inMenu&&menuTrack.paused)menuPlayback()})
const clips=new Map<string,HTMLAudioElement>()
let radioActive=false
const isVoice=(name:string)=>!['twig','chase','loss'].includes(name)
function registerClip(name:string,clip:HTMLAudioElement){
  clips.set(name,clip)
  if(isVoice(name)) for(const event of ['playing','pause','ended','error'])clip.addEventListener(event,applyAudioVolumes)
}
function clipVolume(name:string){
  return settings.effectsOn?(isVoice(name)?settings.voices:settings.effects)*settings.volume:0
}
function applyAudioVolumes() {
  const speaking=radioActive||Array.from(clips).some(([name,c])=>isVoice(name)&&!c.paused&&!c.ended&&!c.error)
  for(const [name,clip] of clips)clip.volume=clipVolume(name)
  menuTrack.volume=settings.music*settings.volume
  menuPlayback()
  gameAudio.setVolumes({
    breath:settings.breath,steps:settings.steps,master: settings.volume,
    music: settings.musicOn ? settings.music*(speaking?.3:1) : 0,
    sfx: settings.effectsOn ? settings.effects : 0,
    ambient: settings.ambientOn ? settings.ambient : 0,
  })
}
applyAudioVolumes()
if(!document.getElementById('warning10'))secretReceipt()
let selectSlot = (_index: number) => {}
const hotbar = createHotbar(inventoryPanel, index => selectSlot(index))

function playSound(frequency: number, duration: number) {
  gameAudio.beep(frequency, duration)
}

let countdownShown = 0
function showCountdown(value: number) {
  if (value === countdownShown) return
  countdownShown = value
  countdownEl.hidden = value === 0
  if (value > 0) {
    const word = value === 1 ? 'СЕКУНДА' : value >= 5 ? 'СЕКУНД' : 'СЕКУНДЫ'
    countdownEl.textContent = value + ' ' + word
    countdownEl.classList.remove('is-pulse')
    void countdownEl.offsetWidth
    countdownEl.classList.add('is-pulse')
  }
}

const collection=find('collection')
let viewed=false
find('items').onclick=()=>{
  show(collection)
  if(!viewed){inspectCoin(find<HTMLCanvasElement>('medal'));viewed=true}
}
find('leave-items').onclick=()=>show(menu)
function show(panel: HTMLElement) {
  find('archive20').hidden=!!root.classList.contains('is-playing')
  inMenu=panel===menu||panel===loop||(inMenu&&[form,collection].includes(panel))
  menuPlayback()
  for (const candidate of [collection, menu, loop, story, controlsPanel, briefing, result, form]) candidate.hidden = candidate !== panel
  title.hidden = description.hidden = panel !== menu
  overlay.classList.toggle('is-menu', panel === menu)
  overlay.hidden = false
  panel.querySelector<HTMLElement>('button:not([disabled]):not([hidden])')?.focus()
}

function setProfile(value: keyof typeof profiles) {
  settings.profile = value
  menuProfile.value = value
  save()
  applyProfile()
}
menuProfile.addEventListener('change', () => setProfile(menuProfile.value as keyof typeof profiles))
find('book23').addEventListener('toggle',()=>book.show(find('medals23')))
root.style.setProperty('--sight23',settings.reticle+'px')
for (const key of ['vertical','reticle','fov','opacity','breath','steps','volume', 'music', 'voices', 'effects', 'ambient', 'mouse', 'touch', 'touchSize'] as const) {
  const input = find<HTMLInputElement>(key)
  input.value = String(settings[key])
  input.addEventListener('input', () => {
    settings[key] = input.valueAsNumber
    root.style.setProperty('--sight23',settings.reticle+'px')
    root.style.setProperty('--opacity',String(settings.opacity))
    root.style.setProperty('--touch-size', String(settings.touchSize))
    applyAudioVolumes()
    save()
  })
}
root.style.setProperty('--opacity',String(settings.opacity))
root.style.setProperty('--touch-size', String(settings.touchSize))
const minimap = find<HTMLInputElement>('minimap')
minimap.checked = settings.minimap
minimap.addEventListener('change', () => {
  settings.minimap = minimap.checked
  mini.hidden = !settings.minimap
  save()
})
mini.hidden = !settings.minimap
for (const key of ['musicOn', 'effectsOn', 'ambientOn'] as const) {
  const box = find<HTMLInputElement>(key)
  box.checked = settings[key]
  box.addEventListener('change', () => {
    settings[key] = box.checked
    applyAudioVolumes()
    save()
  })
}
let pendingBinding: keyof typeof defaultKeys | undefined
function refreshBindings() {
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-bind]')) {
    const key = button.dataset.bind as keyof typeof defaultKeys
    button.textContent = pendingBinding === key ? 'Нажмите клавишу' : settings.keys[key]
  }
  find('control-hint').textContent = (level<=2? 'Ложные шаги G · ':'')+(coarse?'':'Фонарь L · Оглянуться R · ')+controls.filter(([key])=>level!==3||key!=='dart').map(([key, label]) => label + ' ' + settings.keys[key]).join(' · ')
}
refreshBindings()
root.addEventListener('click', event => {
  if (!(event.target instanceof HTMLButtonElement) || !event.target.dataset.bind) return
  pendingBinding = event.target.dataset.bind as keyof typeof defaultKeys
  refreshBindings()
})
window.addEventListener('keydown', event => {
  if (!pendingBinding || (form.hidden && controlsPanel.hidden) || event.repeat) return
  event.preventDefault()
  event.stopImmediatePropagation()
  if (!/^(KeyQ|KeyG|KeyL|F8|Digit[123]|Numpad[123])$/.test(event.code) && event.code !== 'F2' && event.code !== 'Escape' && event.code !== 'Tab' && event.code !== 'Unidentified') {
    const previous = settings.keys[pendingBinding]
    const duplicate = controls.find(([key]) => key !== pendingBinding && settings.keys[key] === event.code)
    if (duplicate) settings.keys[duplicate[0]] = previous
    settings.keys[pendingBinding] = event.code
    save()
  }
  pendingBinding = undefined
  refreshBindings()
}, true)
let resumeNight:(()=>void)|undefined
form.addEventListener('submit', event => {
  event.preventDefault()
  pendingBinding = undefined
  refreshBindings()
  if(resumeNight){resumeNight();return}
  show(menu)
})
find('open-settings').addEventListener('click', () => show(form))
find('controls-reset').addEventListener('click', () => {
  Object.assign(settings.keys,defaultKeys)
  save()
  refreshBindings()
})
find('controls-done').addEventListener('click', () => openBriefing())

const narration=new Audio()
registerClip('narration',narration);applyAudioVolumes()
const storyVoice=attachVoice('Буся',subtitle,narration)
const order=find('order20')
function paintOrder(){
  order.replaceChildren()
  const actions=root.querySelector('.farm-actions')!
  settings.actionOrder.forEach((id,i)=>{
    const original=find(id)
    actions.insertBefore(original,find('interact'))
    original.style.gridColumn='auto';original.style.gridRow='auto'
    const tile=document.createElement('button');tile.type='button';tile.textContent=original.getAttribute('aria-label')||original.textContent
    tile.onpointerdown=e=>{tile.setPointerCapture(e.pointerId);tile.classList.add('held')}
    tile.onlostpointercapture=()=>tile.classList.remove('held')
    tile.onpointerup=e=>{
      const dest=document.elementFromPoint(e.clientX,e.clientY)
      const j=Array.from(order.children).findIndex(el=>el===dest)
      if(j<0||i===j)return
      const ids=settings.actionOrder
      ;[ids[i],ids[j]]=[ids[j],ids[i]]
      paintOrder();save()
    }
    order.append(tile)
  })
}
paintOrder()
find('reset20').onclick=()=>{settings.actionOrder=[...actionIds];paintOrder();save()}
const nightmare=find<HTMLInputElement>('nightmare')
nightmare.checked=settings.nightmare
nightmare.onchange=()=>{settings.nightmare=nightmare.checked;settings.daily=false;save();location.reload()}
const daily=find<HTMLInputElement>('daily')
daily.checked=settings.daily
daily.onchange=()=>{settings.daily=daily.checked;settings.nightmare=false;save();sessionStorage.removeItem('layout20');location.reload()}
for(const key of ['film25','ring','mint','autoRun','clock23','captions','leftHand','doubleRun','hints','gentle'] as const){
 const box=find<HTMLInputElement>(key)
 box.checked=settings[key]
 const update=()=>{settings[key]=box.checked;root.classList.toggle(key==='doubleRun'?'double-run':key,box.checked)}
 update();box.onchange=()=>{update();save()}
}
find('stereoL').onclick=()=>gameAudio.stereo(-1)
find('stereoR').onclick=()=>gameAudio.stereo(1)
logbook.show(find('runs20'))
find('export20').onclick=()=>{
 try{
   save()
   const raw=localStorage.getItem(codeKey)
   if(!raw||!decode(raw))throw Error()
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,game:'NIKITA',raw})],{type:'application/json'}))
   a.download='Nikita-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch{alert('Не удалось сохранить файл.')}
}
const restore=find<HTMLInputElement>('import20')
restore.onchange=async()=>{
 try{
   const f=restore.files?.[0];if(!f)return
   if(f.size>65536)throw Error()
   const obj=JSON.parse(await f.text())
   if(obj.version!==2||obj.game!=='NIKITA'||typeof obj.raw!=='string'||!decode(obj.raw))throw Error()
   if(!confirm('Заменить текущий прогресс сохранением из файла?'))return
   const prev=localStorage.getItem(codeKey)
   if(prev&&decode(prev))localStorage.setItem(codeKey+'.backup',prev)
   localStorage.setItem(codeKey,obj.raw);sessionStorage.removeItem('cycle-choice');location.reload()
 }catch{alert('Не удалось импортировать сохранение. Проверь файл и версию.')}finally{restore.value=''}
}
let replay=false
find('intro20').onclick=()=>{if(introSeen){replay=true;runFilm(false)}}
find('ending20').onclick=()=>{if(completed>=3){replay=true;runFilm(true)}}
const openShop=boutique(wallet,()=>completed,()=>tokens,save)
find('shop').onclick=()=>{bonus();save();openShop(false)}
find('roster').onclick=()=>{bonus();save();openShop(true)}
function runFilm(ending:boolean){
  if(!replay&&!ending&&introSeen){openBriefing();return}

  show(story)
  story.hidden=ending
  finaleOverlay.hidden=!ending
  overlay.classList.add('is-finale')
  root.classList.add('is-cinema')
  gameAudio.start()
  gameAudio.play('finale_start')
  movie={start:performance.now(),draw:film(ending,id=>gameAudio.play(id),id=>storyVoice.hero(id),wallet.skin),ending}
}
function endFilm(){
  if(!movie)return
  const ending=movie.ending
  movie=undefined
  if(!ending)introSeen=true
  find("cue25").textContent=""
  storyVoice.stop()
  root.classList.remove('fade-out')
  gameAudio.play('finale_stop')
  overlay.classList.remove('is-finale')
  root.classList.remove('is-cinema')
  finaleOverlay.hidden=true

  save()
  if(replay){replay=false;show(menu);return}
  show(ending?loop:controlsPanel)
  if(ending&&!skip25)verdict(0)
}
find('cycle').onclick=()=>{
  if(completed<3)return
  if(level===4){show(loop);return}
  sessionStorage.setItem('cycle-choice','all')
  location.reload()
}
find('loop-back').onclick=()=>{sessionStorage.removeItem('cycle-choice');location.reload()}
for(const button of root.querySelectorAll<HTMLButtonElement>('[data-cycle]'))button.onclick=()=>{
  const admin=import.meta.env.VITE_ADMIN==='1' && level===4 && completed<3
  if(completed<3 && !admin)return
  const choice=button.dataset.cycle==='4'?'all':button.dataset.cycle==='3'?'random':button.dataset.cycle!
  sessionStorage.setItem('cycle-choice',admin?'admin:'+choice:choice)
  sessionStorage.setItem('nikita-auto-brief','1')
  location.reload()
}
finaleSkip.onclick=endFilm

function openBriefing() {
  find('cast').textContent = (trio?'Буся · Ася':rival.name + ' · ' + rival.nick)+(settings.nightmare?' · Кошмар':settings.daily?' · Задание дня без урона':'')+(shift?' · Смена '+(shift+1):'')
  show(briefing)
  startCast()
  overlay.scrollTop=0
  if (canStart) enter.focus({preventScroll:true})
}
for (const button of root.querySelectorAll<HTMLButtonElement>('[data-night]')) {
  button.addEventListener('click', () => {
    const night = Number(button.dataset.night)
    if (!Number.isFinite(night) || night > maxUnlocked) return
    if (night === level) { if(level===1)runFilm(false);else openBriefing(); return }
    currentNight = night
    save()
    sessionStorage.removeItem('nikita-auto-brief')
    location.href = location.pathname
  })
}
find('new-game').addEventListener('click', () => {
  if (level === 1) {
    runFilm(false)
    return
  }
  openBriefing()
})
find('resume').addEventListener('click', () => {
  const next = Math.min(completed + 1, 3)
  if (next === level) { openBriefing(); return }
  currentNight = next
  save()
  sessionStorage.setItem('nikita-auto-brief', '1')
  location.href = location.pathname
})
find('result-menu').onclick=()=>{sessionStorage.removeItem('cycle-choice');location.reload()}
function openNote(title: string, text: string) {
  find('note-title').textContent = title
  find('note-text').textContent = text
  noteOverlay.hidden = false
  noteClose.focus()
}
noteClose.addEventListener('click', () => { noteOverlay.hidden = true })
const bootStarted = performance.now()
function revealAfterLoading() {
  const wait = Math.max(0, 950 - (performance.now() - bootStarted))
  window.setTimeout(() => {
    loading.hidden = true
    if (import.meta.env.DEV) {
      Object.assign(window, { __loadTime: Math.round(performance.now() - bootStarted) })
    }
    let autoBrief=false
    try{
      autoBrief=sessionStorage.getItem('nikita-auto-brief')==='1'
      sessionStorage.removeItem('nikita-auto-brief')
    }catch{autoBrief=false}
    const devPlay = import.meta.env.DEV && new URLSearchParams(location.search).has('play')
    if(autoBrief&&level===1&&!devPlay)runFilm(false)
    else if (autoBrief || devPlay) openBriefing()
    else if(level===4)show(loop)
    else show(menu)
  }, wait)
}
function loadingStep(text: string, percent: number) {
  find('loading-step').textContent = text
  find('loading-fill').style.width = percent + '%'
}

let castReady = false
function startCast() {
  if (castReady) return
  const canvas = find<HTMLCanvasElement>('cast-canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
  if (!context) return
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true })
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.toneMapping = T.ACESFilmicToneMapping
  const scene = new T.Scene()
  scene.fog = new T.Fog(0x0f1718, 3.6, 9.5)
  const camera = new T.PerspectiveCamera(34, canvas.width / canvas.height, .1, 24)
  camera.position.set(0, 1.5, 4.3)
  camera.lookAt(0, 1.15, 0)
  const key = new T.DirectionalLight(0xffdfb6, 2.4)
  key.position.set(2.4, 3.2, 3.2)
  const rim = new T.PointLight(0x86bcb2, 22, 10, 2)
  rim.position.set(-2.6, 2.1, -1.8)
  scene.add(key, rim, new T.HemisphereLight(0x9fb4bd, 0x35302a, .85))
  const floor = new T.Mesh(new T.CircleGeometry(3.6, 36), new T.MeshStandardMaterial({ color: 0x19211f, roughness: .96 }))
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)
  const rigs=(trio?hunters.slice(0,2):[rival]).map((spec,i)=>{
    const rig=createHunterModel(spec.kind)
    rig.group.position.x=trio?(i-.5)*1.24:0
    scene.add(rig.group)
    return rig
  })
  for(const rig of rigs) rig.pose(0,0,false,false,false)
  renderer.render(scene, camera)
  castReady = true
}

declare const __ASSET_HASHES__:Record<string,string>
async function verifyAssets(){
  // Check the production files against hashes embedded at build time.
  const entries=Object.entries(__ASSET_HASHES__)
  let next=0
  await Promise.all(Array.from({length:5},async()=>{
    while(next<entries.length){
      const [path,integrity]=entries[next++]
      const r=await fetch(import.meta.env.BASE_URL+path,{integrity,redirect:"error",cache:'force-cache'})
      if(!r.ok)throw new Error('Не удалось загрузить '+path)
      await r.body?.pipeTo(new WritableStream())
    }
  }))
}

async function boot() {
  const verified=import.meta.env.PROD?verifyAssets().then(()=>true,()=>false):Promise.resolve(true)
  loadingStep('Загрузка движка…', 18)
  const canvas = find<HTMLCanvasElement>('farm-view')
  const context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' })
  if (!context) throw new Error('Браузер не предоставил контекст WebGL 2.')
  const renderer = new T.WebGLRenderer({ canvas, context })
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.18
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  loadingStep('Загрузка локации…', 45)
  const farm = level === 1 ? (await import('./farm')).createFarm() : undefined
  const other = farm ? undefined : await import('./night-maps').then(m => level===4?m.createJunction(true):level===3?m.forest(seed):m.coast())
  const map = farm ?? other!
  function clue(index:number){
    if(practice||settings.clues25&(1<<index))return
    settings.clues25|=1<<index
    save()
  }
  const kit13=fieldKit(level,map.scene,map.blockers,renderer,()=>settings.effectsOn?settings.effects*settings.volume:0,wallet.skin,settings.daily||manual>0?seed:undefined,clue)
  if(level<4)find('briefing').querySelector('h2')!.textContent+=' · '+map.scene.name
  batchScenery(map.scene)
  if(level<4)meadow(map.scene,map.blockers,!!farm,level===3)
  const layout = other?.layout ?? farmLayout
  const { scene, blockers, occluders, moon, propsReady } = map
  loadingStep('Подготовка моделей…', 72)
  const camera = new T.PerspectiveCamera(67, 1, .06, 50)
  const pc=()=>!coarse&&(settings.profile==='High'||settings.profile==='Ultra')
  const filmFX=coarse?undefined:cinema(renderer,camera,scene)
  const torch=coarse?undefined:fieldLight(camera)
  let economy=false
  let shining=false,shadowAt=0
  let relief:ReturnType<typeof surfaceRelief>|undefined
  const ray = new T.Raycaster()
  const vector = new T.Vector3()
  const center = new T.Vector2()
  let lampOn = true
  const fly=level<4?flight(scene):undefined
  const weatherSound=level<4?storm(moon,seed,gameAudio.thunder):undefined
  const crops=level===1?maize(scene,blockers):undefined
  const waves=level===2?harbour(scene):undefined
  let flightTime=0
  let rising=0
  let started = false

  function resize() {
    const width = Math.max(1, root.clientWidth)
    const height = Math.max(1, root.clientHeight)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
  }

  let adaptiveScale=1,quality=0,stable=0
  function adjust(){
    const base=profiles[settings.profile]
    const distance=Math.max(Math.min(base.distance,29),base.distance-quality*4)
    if(scene.fog instanceof T.Fog)scene.fog.far=distance
    camera.far=distance+7;camera.updateProjectionMatrix()
    scene.userData.budget=quality
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,base.resolution)*adaptiveScale)
    const size=pc()&&!economy?Math.min(base.shadow*2,renderer.capabilities.maxTextureSize):Math.min(base.shadow,quality===0?2048:quality===1?1024:512)
    scene.userData.pc25=pc()
    if(torch)torch.light.castShadow=pc()
    if(pc()&&canStart&&!relief)relief=surfaceRelief(scene,renderer.capabilities.getMaxAnisotropy())
    relief?.(pc()&&!economy)
    renderer.shadowMap.enabled=size>0&&quality<3
    if(size&&moon.shadow.mapSize.x!==size){
      moon.shadow.map?.dispose();moon.shadow.map=null;moon.shadow.mapSize.setScalar(size)
    }
    renderer.shadowMap.needsUpdate=moon.shadow.needsUpdate=true
  }
  applyProfile = () => {
    adaptiveScale=1;quality=stable=0;economy=false

    for (const item of scene.children) {
      if(item instanceof T.InstancedMesh&&item.name==='meadow')item.count=Math.floor(item.userData.fullCount*(settings.profile==='Low'?.36:settings.profile==='Medium'?.7:1))
      if(item instanceof T.InstancedMesh&&item.name==="meadow")item.userData.density=item.count
      if (!(item instanceof T.InstancedMesh) || !item.name.startsWith('rural:')) continue
      const density = settings.profile === 'Low' ? .35 : settings.profile === 'Medium' ? .7 : 1
      item.count = Math.ceil(item.instanceMatrix.count * density)
      item.userData.density=item.count
    }
    adjust()
    resize()
  }

  function targetLamp() {
    if (!farm) return false
    camera.updateMatrixWorld()
    const lamp = farm.lampSwitch.position
    vector.subVectors(lamp, camera.position)
    const distance = vector.length()
    if (distance > 2.25 || distance < .05) return false
    ray.setFromCamera(center, camera)
    if (ray.ray.distanceToPoint(lamp) > .19 || ray.ray.direction.dot(vector) <= 0) return false
    ray.set(camera.position, vector.divideScalar(distance))
    ray.far = distance - .1
    return ray.intersectObjects(occluders, false).length === 0
  }

  let practice=false,seconds23=0
  const timer23=find('clock23-time')
  function finish(win: boolean, message: string, skipped = false) {
    clips.get('asya')?.pause()
    kit13.stop();radio.stop();for(const [id,s] of clips)if(id!=='loss')s.pause()
    root.classList.remove('spent','at-sea','is-hidden')
    started = false
    player.stop();torch?.hide()
    hold(undefined,false,0);find('exit-hide').hidden=true
    noteOverlay.hidden=true
    showCountdown(0)
    player.freeze(false)
    gameAudio.stopChase()
    voice.stop()
    gameAudio.ambientStop()
    gameAudio.stopMusic()
    root.classList.remove('is-playing', 'is-hit', 'is-third', 'is-scare')
    hud.hidden = true
    inventoryPanel.hidden = true
    root.querySelector<HTMLElement>('.night-bars')!.hidden = true
    prompt.hidden = feedback.hidden = true
    canvas.classList.remove('drunk')
    if(practice){
      find('result-title').textContent='Тренировка завершена'
      find('result-text').textContent=message+' Прогресс и награды не менялись.'
      const back=find('result-primary')
      back.hidden=false;back.textContent='К выбору ночи';back.onclick=()=>location.reload()
      show(result);return
    }
    if(!skipped){logbook.finish(win,message,night.hud().health,find('result-text'));save()}
    result.className=win?'':'caught lost-'+level
    let reward=settings.daily&&win&&!skipped?(night.hud().health===2?' · Задание дня выполнено!':' · Задание дня осталось') : ''
    if(win&&!skipped){
      const before=wallet.owned
      if(night.hud().health===2)wallet.owned|=32
      if(new Set(logbook.save().filter(r=>r.won).map(r=>r.route)).size>=2)wallet.owned|=64
      if(before!==wallet.owned)reward+=' · Новый облик в магазине!'
      const amount=level===4?2:1,rare=Math.random()<.1
      wallet.fat+=amount;if(rare)tokens++;bonus();save()
      reward+='  +'+amount+' ЖТ'+(rare?' · +1 жетон Fortnite':'')
    }
    if(win&&!skipped&&level!==3){
      voice.say('escape')
      const afterEscape=window.setInterval(()=>{
        if(voice.busy())return
        window.clearInterval(afterEscape)
        if(!started&&!result.hidden)voice.hero(11)
        else voice.stop()
      },120)
    }
    if(!skipped){
      reward+=book.finish(win,level,night.hud().health,message,wallet.fat,settings.nightmare)
      save()
    }
    if (win && level!==4) {
      completed = Math.max(completed, level)
      if (!skipped && night.hud().health === 2) perfectNights[level - 1] = true
      currentNight = Math.min(level + 1, 3)
      save()
    }
    if(win&&level===3){skip25=skipped;voice.hero(11);window.setTimeout(()=>{voice.stop();runFilm(true)},2350);return}
    find('result-title').textContent=win?(level===4?'Смена окончена':'Ночь пройдена'):'Пойман'
    find('result-text').textContent = message+reward+(win?'':level===2?'\nПопробуй другой сигнал — маяк или колокол.':'\nСначала оторвись от погони, потом прячься.')
    const primary = find<HTMLButtonElement>('result-primary')
    if(level===4&&win&&!skipped){
      const overtime=document.createElement('button')
      overtime.textContent='Остаться на смену №'+(shift+2)+' · сложнее'
      overtime.onclick=()=>{
        sessionStorage.setItem('shift20',String(shift+1))
        sessionStorage.setItem('nikita-auto-brief','1')
        location.reload()
      }
      primary.after(overtime)
    }
    primary.hidden = win && level === 3
    primary.textContent = win&&level===2?'К выбору ночи':level===4?'Выбрать искателя':win ? 'Следующая ночь' : 'Повторить ночь'
    primary.onclick = () => {
      if(win&&level===2){location.href=location.pathname;return}
      if(level===4){show(loop);return}
      if (win) completed = Math.min(3, Math.max(completed, level))
      if(!win&&level===1){introSeen=true;sessionStorage.setItem('retry11','1')}
      currentNight = win ? Math.min(level + 1, 3) : level
      save()
      sessionStorage.setItem('nikita-auto-brief', '1')
      location.href = location.pathname
    }
    show(result)
    if(level===4&&!skipped)verdict(win?undefined:2)
  }

  const avatar = createNikita(wallet.skin)
  const initialSkin=wallet.skin
  const hold=hands(scene,camera,avatar)
  let extraHand='',lastQuick=''
  const hintCycle=['Присядь перед низким лазом','Шаги не выдают тебя. Звонок слышен издалека','Открой золотой сундук до побега','Смотри под ноги у рабочих столов']
  let tip=0
  const timer=window.setInterval(()=>{
    if(loading.hidden){clearInterval(timer);return}
    loading.querySelector('.loading-note')!.textContent=hintCycle[tip++%hintCycle.length]
  },1300)
  avatar.group.visible = false
  scene.add(avatar.group)

  const radio=createRadio(()=>settings.musicOn?settings.music*settings.volume:0,()=>clipVolume("radio"),active=>{radioActive=active;applyAudioVolumes()})
  const pausedClips=new Set<HTMLAudioElement>()
  for(const name of ['asya','loss','goat','milk','goatOld','coinGoat','rat','chase','keeper141','twig',...(level===3?['code312','code123','code231']:[])]){
    const line=['goat','goatOld','coinGoat'].indexOf(name)
    const source=line>=0?recording('goat',line):name==='rat'?recording('rat',0):undefined
    registerClip(name,new Audio(source??import.meta.env.BASE_URL+'assets/audio/'+name+'.mp3'))
    const input=find<HTMLInputElement>(name+'-file')
    if(!input)continue
    input.onchange=()=>{
      const f=input.files?.[0]
      if(!f||!f.type.startsWith('audio/')||f.size>16*1024*1024)return
      const old=clips.get(name)
      if(old){
        old.pause()
        pausedClips.delete(old)
        if(old.src.startsWith('blob:'))URL.revokeObjectURL(old.src)
      }
      registerClip(name,new Audio(URL.createObjectURL(f)))
    }
  }
  const busya=new Audio()
  registerClip('busya',busya)
  busya.volume=clipVolume('busya')
  const voice = attachVoice(rival.name,subtitle,busya)
  let lastFlash=-Infinity
  let soundTimer=0
  const night = attachNight({kit13,
    canSpeak:()=>!radioActive&&noteOverlay.hidden&&Array.from(clips.values()).every(c=>c.paused||c.ended),
    nightmare:settings.nightmare,shift,seed,fixed:!!manual||settings.daily,footCaption:(person,side)=>{
      if(!settings.captions)return
      const text=find("direction20");text.textContent=person+" · "+side;text.hidden=false
      clearTimeout(soundTimer);soundTimer=window.setTimeout(()=>text.hidden=true,850)
    },
    hints:()=>settings.hints,lastDeath:logbook.death(),
    scene, camera, blockers, occluders, layout, level, rival,trio,
    fuelModel: "fuel" in map ? map.fuel.clone : undefined,
    surfaceAt: other?.surfaceAt,
    feet: () => player.feet(),
    eye: () => player.eye(),
    placePlayer: (x, z, y, facing) => {player.setFeet(x,z,y);if(facing!==undefined)player.look(facing)},
    freeze: value => player.freeze(value),
    voice,
    custom:name=>{
      if(name==='radio'){void radio.toggle();return true}
      if(name==='loss')radio.stop()
      if(name.startsWith('code'))clips.get('keeper141')?.pause()
      if(name==='keeper141'&&Array.from(clips).some(([id,a])=>id.startsWith('code')&&!a.paused))return true
      const clip=clips.get(name)
      if(!clip)return false
      if(name==='loss')clips.get('asya')?.pause()
      if(name==='chase'&&!clip.paused)return true
      clip.currentTime=0
      clip.volume=clipVolume(name)
      void clip.play().catch(error=>{if(error.name!=='AbortError')gameAudio.play('stinger')})
      return true
    },
    sfx: (name, distance, hunter) => gameAudio.play(name, distance, hunter),
    clue,
    note: {
      found: notesFound[level - 1],
      collect: () => { if(practice)return;notesFound[level - 1] = true; save() },
      open: openNote,
    },
    crateLid: farm?.crate.lid,
    collect:()=>{if(practice)return;tokens++;bonus();save()},
    scare: (hunt=false) => {
      if(root.classList.contains('is-scare')||performance.now()-lastFlash<4500)return
      find('hunt-title').hidden=!hunt
      lastFlash=performance.now()
      root.classList.add('is-scare')
      window.setTimeout(() => root.classList.remove('is-scare'), 850)
    },
    finish, playSound,
  })
  let restoreMouse=false
  function interact() {
    if (!started||pausedAt||rising||!noteOverlay.hidden) return
    const action = night.action()
    if (action) {
      const wasHidden=night.hud().hidden
      torch?.touch(action.label)
      action.act()
      if(!wasHidden&&night.hud().hidden){
        restoreMouse=document.pointerLockElement===canvas
        if(restoreMouse)document.exitPointerLock()
      }else if(wasHidden&&restoreMouse&&action.label!=='…'){
        restoreMouse=false
        player.start(true)
      }
      return
    }
    if (!farm || !targetLamp()) return
    lampOn = !lampOn
    farm.shedLamp.intensity = lampOn ? 32 : 0
    farm.bulb.emissiveIntensity = lampOn ? 2 : 0
    playSound(240, .08)
  }

  const keypad=find('relay-pad')
  const digits=keypad.querySelector('output')!
  function enterDigit(i:number){
    if(!started||pausedAt||rising||!noteOverlay.hidden||document.querySelector('dialog[open]'))return false
    const panel=night.keypad()
    if(!panel)return false
    panel.enter(i)
    keypad.hidden=!night.keypad()
    return true
  }
  keypad.querySelectorAll('button').forEach((key,i)=>{
    key.onpointerdown=e=>e.stopPropagation()
    key.onclick=()=>{enterDigit(i);canvas.focus()}
  })
  const exitHide=find('exit-hide')
  exitHide.onclick=()=>{if(night.hud().hidden)interact();canvas.focus()}
  selectSlot = index => {const id=index>=3?night.hud().quick[index]?.id:'';extraHand=id&&extraHand!==id?id:'';night.select(index)}
  function discard(){
    if(extraHand==='vodka')night.returnBottle()
    else if(extraHand)extraHand=''
    else if(!extraHand)night.drop()
  }
  find('discard').onclick=discard
  find('decoy').onclick=()=>night.decoy()
  document.addEventListener('keydown', event => {
    if(!noteOverlay.hidden&&(event.code==='Escape'||event.code===settings.keys.interact)){
      noteOverlay.hidden=true;canvas.focus();return
    }
    if (!started || event.repeat || night.finished()||!noteOverlay.hidden) return
    if(pausedAt||document.querySelector('dialog[open]'))return
    if(event.code==='KeyL'&&torch&&!Object.values(settings.keys).includes(event.code)){
      torch.toggle();gameAudio.play('pickup')
    }
    if(event.code==='KeyG')night.decoy()
    if (/^(Digit|Numpad)[123]$/.test(event.code)){
      if(enterDigit(Number(event.code.slice(-1))-1))return
      extraHand=""
    }
    if (event.code === 'Digit1' || event.code === 'Numpad1') night.select(0)
    else if (event.code === 'Digit2' || event.code === 'Numpad2') night.select(1)
    else if (event.code === 'Digit3' || event.code === 'Numpad3') night.select(2)
    else if (event.code === 'KeyQ') discard()
  })
  const player = attachFarmPlayer(canvas, camera, blockers, root, interact, {
    viewLocked:()=>!!rising, start: layout.start, surfaceAt: farm?underground:other?.surfaceAt, keys: settings.keys,
    avatar,
    get mouse() { return settings.mouse },
    get vertical(){return settings.vertical},get autoRun(){return settings.autoRun},
    get touch() { return settings.touch },
    onDart: night.useDart,
    onView: () => {
      const third = player.thirdPerson
      settings.third23=third;save()
      root.classList.toggle('is-third', third)
      feedback.textContent = third ? 'Вид от третьего лица' : 'Вид от первого лица'
      feedback.hidden = false
      window.setTimeout(() => { if (feedback.textContent?.startsWith('Вид от')) feedback.hidden = true }, 1400)
    },
  })
  const rear=find('rear23')
  rear.onpointerdown=e=>{e.preventDefault();rear.setPointerCapture(e.pointerId);player.rear(true)}
  rear.onlostpointercapture=()=>player.rear(false)
  let pausedAt=0,freeCursor=false,locked=false
  const market=level===2?harbourShop(root,{
    shortcut:[..."TYUBNMLJKHIOP"].map(k=>"Key"+k).find(code=>!Object.values(settings.keys).includes(code)),
    balance:()=>wallet.fat,free:()=>practice||wallet.free>Date.now(),
    allowed:()=>started&&night.atShop(),health:()=>night.hud().health,heal:night.bandage,
    charge:()=>{
      if(wallet.fat<1)return false
      wallet.fat--
      if(save())return true
      wallet.fat++;return false
    },
    pause:()=>{
      if(pausedAt||rising)return false
      pauseSettings()
      if(!pausedAt)return false
      overlay.hidden=true;return true
    },
    resume:()=>resumeNight?.()
  }):undefined
  find('pause-touch').onclick=pauseSettings
  const quit=find('quit-night')
  quit.onclick=()=>{save();sessionStorage.removeItem('cycle-choice');location.href=location.pathname}
  function pauseSettings(){
    if(!started||pausedAt||!noteOverlay.hidden||document.querySelector('dialog[open]')||night.finished())return
    pausedAt=performance.now();kit13.stop();player.stop();quit.hidden=false
    for(const clip of clips.values()){
      if(!clip.paused&&!clip.ended){pausedClips.add(clip);clip.pause()}
    }
    root.classList.add('paused');show(form);overlay.scrollTop=0
    resumeNight=()=>{
      const diff=performance.now()-pausedAt
      for(const clip of pausedClips)void clip.play().catch(error=>console.warn('Не удалось продолжить запись',error))
      pausedClips.clear()
      night.extendPause(diff);kit13.resume();if(rising)rising+=diff
      resetTiming();pausedAt=0;freeCursor=false;resumeNight=undefined
      overlay.hidden=true;quit.hidden=true;root.classList.remove('paused')
      player.start(!coarse&&!player.thirdPerson)
    }
  }
  window.addEventListener('keydown',e=>{
    if(!started||e.repeat||document.querySelector('dialog[open]')||!noteOverlay.hidden)return
    if(e.code==='Escape'){
      e.preventDefault();e.stopImmediatePropagation()
      if(resumeNight)resumeNight();else pauseSettings()
    }else if(e.code==='F2'&&!pausedAt){
      e.preventDefault();freeCursor=!freeCursor
      if(freeCursor)document.exitPointerLock();else player.start(true)
    }
  },true)
  document.addEventListener('pointerlockchange',()=>{
    const had=locked;locked=document.pointerLockElement===canvas
    if(locked)freeCursor=false
    if(had&&!locked&&!player.thirdPerson&&!freeCursor&&!restoreMouse&&!night.hud().hidden&&document.hasFocus())pauseSettings()
  })
  if(import.meta.env.VITE_ADMIN==='1'&&night.admin){
    const panel=document.createElement('dialog')
    panel.className='beta-admin';document.body.append(panel)
    const commands:Record<string,string>={remove:'Убрать искателей',restore:'Вернуть искателей',time:'Ещё минута',god:'Бог',heal:'Здоровье',start:'Охота',spawn:'Вызвать искателя',key:'Ключ',part:'Деталь',kit:'Снаряжение',quest:'Задание',home:'На старт',jump:'Телепорт',win:'Завершить',close:'Закрыть'}
    panel.innerHTML='<h2>Пульт тестера</h2><p>До старта доступен выбор ночи. Координаты X и Z.</p><input type=number placeholder=X><input type=number placeholder=Z>'
    panel.insertAdjacentHTML('beforeend','<canvas id="perf20" width="300" height="70"></canvas><output></output>')
    const formSeed=document.createElement('button')
    formSeed.textContent='Расстановка №'+seed+' · повторить по номеру'
    formSeed.onclick=()=>{
      if(started){alert('Открой пульт в меню до старта ночи.');return}
      const raw=window.prompt('Номер расстановки, 0 для случайной',String(seed));if(raw===null)return
      const next=Number(raw)
      if(!Number.isInteger(next)||next<0||next>2147483646||started)return
      sessionStorage.setItem('layout20',String(next));location.reload()
    }
    panel.append(formSeed)
    for(const [cmd,label] of Object.entries(commands)){
      if(level===3&&['time'].includes(cmd))continue
      if(level!==1&&['part','key','kit'].includes(cmd))continue
      const b=document.createElement('button');panel.append(b);b.textContent=label
      b.onclick=()=>{
        if(cmd==='close'){panel.close();return}
        if(cmd==='jump'){const [x,z]=Array.from(panel.querySelectorAll('input'),i=>i.valueAsNumber);if(started&&Number.isFinite(x+z)&&x>=layout.bounds.minX&&x<=layout.bounds.maxX&&z>=layout.bounds.minZ&&z<=layout.bounds.maxZ)player.setFeet(x,z,0);return}
        if(cmd==='home'){player.setFeet(layout.start[0],layout.start[1],0);return}
        if(!started||rising)return
        const god=night.admin!(cmd);if(cmd==='god')b.textContent=label+(god?' ✓':'')
        if(cmd==='win')panel.close()
      }
    }
    for(const n of [1,2,3,4]){
      const b=document.createElement('button');panel.append(b);b.textContent=n===4?'Цикл':'Ночь '+n
      b.onclick=()=>{completed=Math.max(2,completed);currentNight=Math.min(n,3);save();sessionStorage.removeItem('cycle-choice');if(n===4)sessionStorage.setItem('cycle-choice',completed<3?'admin:all':'all');sessionStorage.setItem('nikita-auto-brief','1');location.reload()}
    }
    const adminButton=document.createElement('button')
    adminButton.textContent='Админка · F8'
    adminButton.onclick=()=>{if(!panel.open)panel.showModal()}
    menu.prepend(adminButton)
    const down=new Set<string>()
    const closePanel=()=>{panel.close();down.clear();if(started)canvas.focus()}
    panel.addEventListener('close',()=>{down.clear();if(started)canvas.focus()})
    panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
    window.addEventListener('keydown',e=>{
      down.add(e.code)
      const chord=!e.repeat&&(e.code==='F8'||(e.shiftKey&&down.has('BracketLeft')&&down.has('Backslash')))
      if(chord){
        e.preventDefault();e.stopImmediatePropagation();down.clear()
        if(panel.open){closePanel();return}
        if(document.pointerLockElement)document.exitPointerLock()
        panel.showModal()
      }else if(panel.open){
        e.stopImmediatePropagation()
        if(e.code==='Escape'){e.preventDefault();closePanel()}
      }
    },true)
    window.addEventListener('keyup',e=>down.delete(e.code),true)
    window.addEventListener('blur',()=>down.clear())
    document.addEventListener('pointerlockchange',()=>{
      if(panel.open&&document.pointerLockElement)document.exitPointerLock()
    })

  }
  window.addEventListener('resize', resize)
  applyProfile()

  enter.addEventListener('click', () => {
    try {
      if(coarse){
        const orientation=screen.orientation as ScreenOrientation & {lock?:(value:string)=>Promise<void>}
        void (root.requestFullscreen?.()??Promise.resolve()).then(()=>orientation?.lock?.('landscape')).catch(()=>undefined)
      }
      if(wallet.skin!==initialSkin){
      const body=createNikita(wallet.skin)
      avatar.group.removeFromParent()
      Object.assign(avatar,body);avatar.group.visible=false;scene.add(avatar.group)
      }
      const retry=sessionStorage.getItem('retry11')
      sessionStorage.removeItem('retry11')
      practice=find<HTMLInputElement>('practice23').checked
      night.start(practice)
      if(settings.third23&&!player.thirdPerson)player.toggleView()
      gameAudio.start()
      gameAudio.play('click')
      gameAudio.ambientStart(level)
      gameAudio.play('music_start')
      started = true
      overlay.hidden = true
      hud.hidden = false
      inventoryPanel.hidden = false
      root.querySelector<HTMLElement>('.night-bars')!.hidden = false
      root.classList.add('is-playing')
      player.start(!coarse&&!player.thirdPerson)
      if(level<=2&&!retry){
        player.look(level===1?-.75:0,0);rising=performance.now();player.freeze(true);root.classList.add('rising')
      }
    } catch (error) {
      find('load-status').textContent = error instanceof Error ? error.message : 'Не удалось начать ночь.'
      find('load-status').hidden=false
      enter.disabled = true
    }
  })

  const mapCanvas = mini.getContext('2d')!
  const plan = document.createElement('canvas')
  plan.width = 300
  plan.height = 200
  const fog = document.createElement('canvas')
  fog.width = plan.width
  fog.height = plan.height
  const fogCtx = fog.getContext('2d')!
  fogCtx.fillStyle = '#05090a'
  fogCtx.fillRect(0, 0, fog.width, fog.height)
  let planDrawn = false

  function mapPoint(x: number, z: number) {
    const { bounds } = layout
    return [
      (x - bounds.minX) / (bounds.maxX - bounds.minX) * plan.width,
      (z - bounds.minZ) / (bounds.maxZ - bounds.minZ) * plan.height,
    ] as const
  }
  function planRect(x1: number, z1: number, x2: number, z2: number, fill: string, stroke?: string) {
    const [ax, ay] = mapPoint(x1, z1)
    const [bx, by] = mapPoint(x2, z2)
    planDrawn = true
    if (fill) { plan.getContext('2d')!.fillStyle = fill; plan.getContext('2d')!.fillRect(ax, ay, bx - ax, by - ay) }
    if (stroke) { plan.getContext('2d')!.strokeStyle = stroke; plan.getContext('2d')!.lineWidth = 1.4; plan.getContext('2d')!.strokeRect(ax, ay, bx - ax, by - ay) }
  }
  function planLine(x1: number, z1: number, x2: number, z2: number, color: string, width = 1.4) {
    const [ax, ay] = mapPoint(x1, z1)
    const [bx, by] = mapPoint(x2, z2)
    const context = plan.getContext('2d')!
    context.strokeStyle = color
    context.lineWidth = width
    context.beginPath()
    context.moveTo(ax, ay)
    context.lineTo(bx, by)
    context.stroke()
  }
  function drawPlan() {
    const context = plan.getContext('2d')!
    context.clearRect(0, 0, plan.width, plan.height)
    const { bounds } = layout
    context.fillStyle = '#111b1c'
    context.fillRect(0, 0, plan.width, plan.height)
    if (level === 1) {
      planRect(bounds.minX, bounds.minZ, bounds.maxX, bounds.maxZ, '#1b2a26')
      planRect(-8.3, -8.8, -.1, -2.8, '#2a3833', '#7d9287')
      planRect(-11.3, .9, -6.7, 5.1, '#2a3833', '#7d9287')
      planRect(14.3, 3.1, 20.7, 7.9, '#2a3833', '#7d9287')
      planRect(-19.5, 6.1, -14.1, 10.7, '#2a3833', '#7d9287')
      planRect(-5.4, -8.5, -3, -5.8, '#3a3327')
      planRect(3, -14, 11, -8, '#374731', '#a2a979')
      planLine(6,-8,8,-8,'#1b2a26', 3)
      planLine(-2.6, -4.9, -1.9, -4.1, '#a8946a', 2)
      planLine(16.5, -12.9, 16.5, -8.1, '#6f7c74', 2)
      planLine(7, 2.5, 7, 5.4, '#6f7c74', 2)
      planRect(-21.4, -8.2, -20.8, -6.8, '#c9a86a')
    } else if(level===2||level===3){
      planRect(-24,-16,24,16,level===2?'#60513e':'#19382c')
      if(level===2){planRect(-24,-16,24,-9,'#29526a');planRect(-1.5,-16,1.5,-9,'#aa8455')}
      for(const line of layout.trails??[])for(let i=1;i<line.length;i++){
        planLine(line[i-1][0],line[i-1][1],line[i][0],line[i][1],'#97774f',9)
      }
      for(const b of blockers)if(b.max.z> -9&&b.max.y>0)planRect(b.min.x,b.min.z,b.max.x,b.max.z,'#797265')
      for(const [x,z] of level===3?[[-15,11],[-6,1],[13,0],[13,-9],[0,-14]]:[[-12,-3],[12,-5],[0,-14]])planRect(x-.65,z-.5,x+.65,z+.5,'#ffcb71')
    } else {
      planRect(bounds.minX, bounds.minZ, bounds.maxX, bounds.maxZ, '#18241f')
      for(const b of blockers)planRect(b.min.x,b.min.z,b.max.x,b.max.z,'#515756')
      planRect(-1,-12.6,1,-12,'#8bdbae')
    }
  }

  const shelterWay=find('shelter-way')
  const facing14=new T.Vector3()
  let lastReveal = -Infinity
  function reveal(x: number, z: number) {
    const [px, py] = mapPoint(x, z)
    const radius = 26
    const gradient = fogCtx.createRadialGradient(px, py, radius * .35, px, py, radius)
    gradient.addColorStop(0, 'rgba(0,0,0,1)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')
    fogCtx.globalCompositeOperation = 'destination-out'
    fogCtx.fillStyle = gradient
    fogCtx.beginPath()
    fogCtx.arc(px, py, radius, 0, Math.PI * 2)
    fogCtx.fill()
    fogCtx.globalCompositeOperation = 'source-over'
  }
  function drawMap(now: number) {
    if (!mapCanvas || !settings.minimap) return
    if (!planDrawn) drawPlan()
    const p = player.feet()
    if (now - lastReveal > 260) {
      lastReveal = now
      reveal(p.x, p.z)
    }
    mapCanvas.clearRect(0, 0, mini.width, mini.height)
    mapCanvas.drawImage(plan, 0, 0, mini.width, mini.height)
    mapCanvas.drawImage(fog, 0, 0, mini.width, mini.height)
    if(level===2){
      const [x,y]=mapPoint(4,13.2),sx=x*mini.width/plan.width,sy=y*mini.height/plan.height
      mapCanvas.fillStyle='#153927';mapCanvas.fillRect(sx-11,sy-9,22,18)
      mapCanvas.fillStyle='#67ffad';mapCanvas.fillRect(sx-7,sy-2,14,4);mapCanvas.fillRect(sx-2,sy-7,4,14)
    }
    const route=market?.route()
    const objective=route?night.chart(route):layout.relay?.goal()
    if(objective&&p.y>=0){
      const [x,z]=objective
      const [a,b]=mapPoint(x,z)
      mapCanvas.save()
      mapCanvas.translate(a*mini.width/plan.width,Math.min(mini.height-6,b*mini.height/plan.height))
      mapCanvas.rotate(Math.PI/4)
      mapCanvas.fillStyle='#78ffcd';mapCanvas.fillRect(-3,-3,6,6)
      mapCanvas.strokeStyle='#78ffcd';mapCanvas.strokeRect(-5,-5,10,10)
      mapCanvas.restore()
    }
    const [px, py] = mapPoint(p.x, p.z)
    mapCanvas.save()
    mapCanvas.translate(px / plan.width * mini.width, py / plan.height * mini.height)
    mapCanvas.fillStyle = '#f3d39b'
    mapCanvas.beginPath()
    mapCanvas.moveTo(0, -4)
    mapCanvas.lineTo(3, 3)
    mapCanvas.lineTo(-3, 3)
    mapCanvas.closePath()
    mapCanvas.fill()
    mapCanvas.restore()
  }

  let previous: number | undefined
  const samples: number[] = []
  let sampledMs = 0
  function resetTiming() {
    previous = undefined
    samples.length = 0
    sampledMs = 0
  }
  document.addEventListener('visibilitychange', ()=>{resetTiming();if(document.hidden)pauseSettings()})
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    renderer.setAnimationLoop(null)
    telemetry.value = 'Контекст WebGL потерян'
  })
  canvas.addEventListener('webglcontextrestored', () => {
    applyProfile()
    resetTiming()
    renderer.setAnimationLoop(frame)
  })

  let caption: ReturnType<typeof propCaption> | undefined
  let wasLow=false,rainWait=0,passedShip=false
  const mannequins=level===4?displays(scene,camera,blockers):undefined
  let lastMenuDraw=-Infinity
  function frame(now: number) {
    const elapsed = previous === undefined ? 0 : now - previous
    previous = now
    if (document.hidden||pausedAt) return
    if(!started&&!movie)voice.update()
    if(movie){
      const time=Math.max(0,now-movie.start)/1000
      storyVoice.update()
      root.classList.toggle('fade-out',movie.ending&&time>26.7)
      const cue=find('cue25'),line=lineAt(time,movie.ending)
      if(cue.textContent!==line)cue.textContent=line
      if(movie.draw(renderer,time))endFilm()
      return
    }
    if(!started&&overlay.hidden)return
    if(!started&&now-lastMenuDraw<66)return
    if(!started)lastMenuDraw=now
    if (started) {
      const dt = Math.min(elapsed / 1000, .05)
      farm?.animateHerd(now * .001)
      if(camera.fov!==settings.fov){camera.fov=settings.fov;camera.updateProjectionMatrix()}
      player.update(dt)
      flightTime+=Math.min(.32,elapsed/1000)
      fly?.(flightTime,player.feet())
      crops?.(flightTime,camera);waves?.(flightTime)
      if(rising){
        const t=Math.max(0,(performance.now()-rising)/4200)
        if(t<1){
          const ease=(a:number,b:number)=>T.MathUtils.smoothstep(t,a,b)
          const sit=ease(.17,.52),stand=ease(.62,.95),brace=Math.sin(Math.PI*ease(.47,.86))
          camera.position.y=.34+.53*sit+.62*stand-.09*brace+.028*Math.sin(16*t)*(1-t)
          camera.rotation.x=.21*(1-sit)-.38*brace-.08*Math.sin(10*t)*(1-t)
          camera.rotation.y=(level===1?-.75:0)+.14*Math.sin(9*t)*(1-stand)
          camera.rotation.z=.69*(1-sit)-.08*brace+.03*Math.sin(18*t)*(1-t)
          renderer.render(scene,camera);return
        }
        rising=0;root.classList.remove('rising');player.look(level===1?-.75:0,0);player.freeze(false);night.setPrepare(level===1?25:20);voice.hero(9)
      }
      mannequins?.update(dt,player.feet())
      scene.userData.gentle=settings.gentle
      scene.userData.facing=camera.rotation.y
      scene.userData.lookAway=Math.cos(camera.rotation.y-scene.userData.hauntAngle)>.86
      night.update(dt,Math.min(elapsed/1000,.32))
      if(night.losing()&&started){
        root.classList.add('spent')
        hold(undefined,false,0);torch?.hide()
        renderer.render(scene,camera)
        return
      }
      if(night.departing()){
        root.classList.toggle('at-sea',started)
        hold(undefined,false,0);torch?.hide()
        if(started){
          feedback.textContent=night.hud().feedback
          feedback.hidden=!feedback.textContent
          renderer.render(scene,camera)
        }
        return
      }
      const age=night.drinkAge()
      const drunk=!settings.gentle&&age>=900&&age<21000
      canvas.classList.toggle('drunk',drunk)
      if(drunk&&!settings.gentle){
        camera.rotation.z+=.185*Math.sin(age*.003)
        camera.rotation.x+=.105*Math.cos(age*.004)
        camera.rotation.y+=.16*Math.sin(age*.0017)
      }
    }
    if (started) {
      const state = night.hud()
      if(state.hidden){
        camera.position.copy(player.eye())
        camera.position.y-=.24
        if(state.crateView){
          camera.position.set(-2.48,1.12,-4.18)
          camera.rotation.set(-.05,2.2,0,'YXZ')
        }
      }
      const action = night.action()
      if(market){
        market.update(night.atShop())
        const route=market.route()
        if(route){
          const [x,z,name]=night.chart(route),p=player.feet()
          camera.getWorldDirection(facing14)
          const dx=x-p.x,dz=z-p.z
          const turn=Math.atan2(facing14.x*dz-facing14.z*dx,facing14.x*dx+facing14.z*dz)
          shelterWay.classList.add('bearing24')
          shelterWay.style.setProperty('--bearing',Math.round(turn*57.29578)+'deg')
          const text=name+' · '+Math.ceil(Math.hypot(dx,dz))+' м'
          shelterWay.hidden=false
          if(shelterWay.textContent!==text)shelterWay.textContent=text
        }
      }
      const lamp = !action && targetLamp()
      const label = action?.label ?? (lamp ? (lampOn ? 'Выключить свет' : 'Включить свет') : '')
      exitHide.hidden=!state.hidden||label==='…'
      const info = label || state.hidden ? '' : caption?.(now)
      prompt.hidden = !label && !info
      if (info) prompt.textContent = info
      if (label) prompt.textContent = (coarse ? 'Действие' : settings.keys.interact.replace(/^Key/, '')) + ' · ' + label
      if (find('night-timer').textContent !== state.timer) find('night-timer').textContent = state.timer
      if (find('inventory').textContent !== state.inventory) find('inventory').textContent = state.inventory
      if(layout.relay){
        const p=player.feet()
        const inside=p.y<0
        const panel=night.keypad()
        keypad.hidden=!panel
        if(panel){
          const display=(coarse?'':'Клавиши 1–3 · ')+panel.text
          if(digits.textContent!==display)digits.textContent=display
        }
        shelterWay.hidden=inside
        camera.getWorldDirection(facing14)
        const [gx,gz]=layout.relay.goal()
        const x=gx-p.x,z=gz-p.z
        const turn=Math.atan2(facing14.x*z-facing14.z*x,facing14.x*x+facing14.z*z)
        const label=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(4*turn/Math.PI)+8)%8]+'  '+['Багажник','Запись','Реле','Катушка','Вышка','92 МГц','Рация','Шлагбаум','Выход'][layout.relay.stage()]
        if(shelterWay.textContent!==label)shelterWay.textContent=label
      }
      const ids=state.quick.map(x=>x?.id??'').join(',')
      if(ids!==lastQuick){
        const prev=lastQuick.split(',')
        extraHand=state.quick.find((it,j)=>j>=3&&it&&!prev.includes(it.id))?.id??''
        lastQuick=ids
      }
      const age=night.drinkAge()
      const selected=extraHand||state.quick[state.selected]?.id
      hold(state.hidden?undefined:night.hand(age<1100?'vodka':selected??''),player.thirdPerson,age<1100?Math.sin(Math.PI*age/1100):0)
      shining=torch?.update(now,player.speed,player.sprinting,player.thirdPerson,state.hidden,state.damage,state.chaseActive,player.lookingBack,settings.gentle)??false
      hotbar.update(state.quick, extraHand?state.quick.findIndex(i=>i?.id===extraHand):state.selected, state.partStates)
      showCountdown(state.countdown)
      if (feedback.textContent !== state.feedback) feedback.textContent = state.feedback
      feedback.hidden = !state.feedback
      root.classList.toggle('is-hit', state.damage)
      root.classList.toggle('is-hidden', state.hidden)
      if (find('health-text').textContent !== String(state.health)){
        find('health-fill').style.width = (state.health / 2 * 100) + '%'
        find('health-text').textContent = String(state.health)
      }
      seconds23+=elapsed/1000
      timer23.hidden=!settings.clock23
      if(settings.clock23)timer23.textContent='⏱ '+Math.floor(seconds23/60)+':'+(seconds23%60).toFixed(1).padStart(4,'0')
      if(!practice)book.tick(elapsed/1000,player.feet(),state.hidden,state.chaseActive,player.sprinting,state.health)
      logbook.tick(elapsed/1000,player.feet(),state.health)
      if(!wasLow&&player.crouching)gameAudio.play('cloth')
      wasLow=player.crouching
      weatherSound?.(Math.min(elapsed/1000,.32),scene.userData.wet??0,!!scene.userData.roof,settings.gentle,player.eye().y<0)
      rainWait-=Math.min(elapsed/1000,.05)
      if(rainWait<=0&&level<4){rainWait=.22;gameAudio.rain(scene.userData.wet??0,scene.userData.roof??0)}
      if(level===2&&scene.userData.ship!==passedShip&&scene.userData.ship!==undefined){
        passedShip=scene.userData.ship;if(passedShip)gameAudio.play('horn')
      }
      if(player.stamina<=0)night.exhausted()
      gameAudio.breathe(player.stamina)
      const stamina = Math.round(player.stamina)
      if (find('stamina-text').textContent !== String(stamina)){
        find('stamina-fill').style.width = stamina + '%'
        find('stamina-text').textContent = String(stamina)
      }
      root.classList.toggle('is-tired', stamina < 22)
      voice.update()
      drawMap(now)
    }
    if (!started) return
    if (started && elapsed > 0) {
      samples.push(elapsed)
      sampledMs += elapsed
    }
    if (sampledMs >= 1000) {
      samples.sort((a, b) => a - b)
      const p95 = samples[Math.ceil(samples.length * .95) - 1]
      telemetry.value = Math.round(samples.length * 1000 / sampledMs) + ' FPS · p95 ' + p95.toFixed(1) + ' мс'
      const slow=p95>26&&sampledMs/samples.length>19
      stable=p95<20&&sampledMs/samples.length<17.6?stable+1:0
      const floor=coarse?Math.min(.81,.8/profiles[settings.profile].resolution):.67
      const next=Math.max(floor,Math.min(1,adaptiveScale+(slow?(p95>45?-.105:-.055):stable>=3?.035:0)))
      if(Math.abs(next-adaptiveScale)>.001){
        adaptiveScale=next
        const reduced=!coarse&&settings.profile==='High'&&(economy?next<.91:next<=.68)
        economy=reduced
        const tier=reduced?1:coarse?(next<.65?3:next<.8?2:next<.94?1:0):0
        if(quality!==tier){quality=tier;adjust()}
        else renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,profiles[settings.profile].resolution)*next)
      }
      if(import.meta.env.VITE_ADMIN==='1'){
        const graph=document.querySelector<HTMLCanvasElement>('#perf20')
        if(graph){
          const c=graph.getContext('2d')!,info=renderer.info.render
          c.drawImage(graph,-4,0);c.clearRect(296,0,4,70)
          c.fillStyle='#ffbc63';c.fillRect(296,70,3,-Math.min(70,p95))
          c.fillStyle='#77eae5';c.fillRect(296,70-Math.min(69,info.calls/5),4,2)
          graph.nextElementSibling!.textContent='p95 '+p95.toFixed(1)+' мс · вызовы '+info.calls+' · △ '+info.triangles
        }
      }
      samples.length = 0
      sampledMs = 0
    }
    if(pc()&&(shining||!economy&&now>=shadowAt)){
      renderer.shadowMap.needsUpdate=true
      moon.shadow.autoUpdate=false
      moon.shadow.needsUpdate=now>=shadowAt
      if(moon.shadow.needsUpdate)shadowAt=now+(adaptiveScale<.78?850:145)
    }
    if(pc()&&!economy&&filmFX&&settings.film25)filmFX(now,shining,settings.gentle)
    else renderer.render(scene,camera)
  }

  renderer.setAnimationLoop(frame)
  if (import.meta.env.DEV) {
    Object.assign(window, { __nikita: { mannequins, night, player, camera, scene, layout, interact, three: T, playerFeet: () => player.feet() } })
  }
  await propsReady
  if(level===3)forestView(scene)
  if(level===1||level===2)prepareView(scene,camera,blockers,level===1)
  await tilesReady()
  if(pc()){
    relief=surfaceRelief(scene,renderer.capabilities.getMaxAnisotropy())
    if(renderer.extensions.has('KHR_parallel_shader_compile'))await renderer.compileAsync(scene,camera)
  }
  if(!await verified)throw new Error("Не удалось проверить ресурсы.")
  caption = propCaption(scene, camera, occluders)
  applyProfile()
  renderer.shadowMap.needsUpdate = true
  loadingStep('Готово', 100)
  canStart = true
  enter.disabled = false
  find('load-status').hidden = true
  revealAfterLoading()
}

if (import.meta.hot) import.meta.hot.accept(() => location.reload())

void boot().catch(error => {
  const notice = document.createElement('p')
  notice.className = 'farm-error'
  notice.setAttribute('role', 'alert')
  notice.textContent = error instanceof Error ? error.message : 'Не удалось запустить 3D-сцену.'
  root.replaceChildren(notice)
  console.error(error)
})

if(location.hostname!=='appassets.androidplatform.net'&&'serviceWorker' in navigator&&import.meta.env.PROD&&window.isSecureContext&&location.protocol.startsWith('http'))navigator.serviceWorker.register(import.meta.env.BASE_URL+'sw.js').catch(()=>{});

if(import.meta.env.PROD&&'serviceWorker' in navigator&&location.protocol.startsWith('http')&&window.isSecureContext){
 const checkReady=async()=>{
   try{
     const sw=navigator.serviceWorker.controller
     if(!sw)return
     const channel=new MessageChannel()
     channel.port1.onmessage=e=>{if(e.data===25)find('ready20').textContent='Можно играть без сети · v25';channel.port1.close()}
     sw.postMessage('offline-status',[channel.port2])
   }catch{find('ready20').textContent='Не удалось проверить кэш'}
 }
 navigator.serviceWorker.addEventListener('controllerchange',checkReady)
 void checkReady()
}
