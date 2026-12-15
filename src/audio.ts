type Bus = 'music' | 'sfx' | 'ambient'

export type GameAudio = ReturnType<typeof createAudio>

export function createAudio() {
  let context: AudioContext | undefined
  let master: GainNode | undefined
  const buses: Partial<Record<Bus, GainNode>> = {}
  const volumes = { breath:1, steps:1, master: .8, music: .5, sfx: .8, ambient: .6 }
  let noise: AudioBuffer | undefined
  let ambientNodes: AudioNode[] = []
  let chase: { gain: GainNode, nodes: AudioNode[], timer: number } | undefined
  let heartbeatTimer: number | undefined
  let themeTimer: number | undefined
  let level = 1
  let musicElement: HTMLAudioElement | undefined
  let car: { nodes: AudioScheduledSourceNode[], engine: OscillatorNode, wobble: OscillatorNode, gain: GainNode, timer: number } | undefined

  function ensure() {
    if (!context) {
      context = new AudioContext()
      master = context.createGain()
      master.gain.value = volumes.master
      master.connect(context.destination)
      for (const name of ['music', 'sfx', 'ambient'] as Bus[]) {
        const gain = context.createGain()
        gain.gain.value = volumes[name]
        gain.connect(master)
        buses[name] = gain
      }
      const length = context.sampleRate * 2
      noise = context.createBuffer(1, length, context.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
    }
    if (context.state === 'suspended') void context.resume()
    return context
  }

  function setVolumes(values: Partial<typeof volumes>) {
    Object.assign(volumes, values)
    if (!context || !master) return
    master.gain.value = volumes.master
    buses.music!.gain.value = volumes.music
    buses.sfx!.gain.value = volumes.sfx
    buses.ambient!.gain.value = volumes.ambient
    if (musicElement) musicElement.volume = volumes.music * volumes.master
  }

  function tone(freq: number, duration: number, type: OscillatorType, gain: number, bus: Bus, slideTo?: number) {
    const ctx = ensure()
    const oscillator = ctx.createOscillator()
    const envelope = ctx.createGain()
    const now = ctx.currentTime
    oscillator.type = type
    oscillator.frequency.setValueAtTime(freq, now)
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + duration)
    envelope.gain.setValueAtTime(.0001, now)
    envelope.gain.exponentialRampToValueAtTime(Math.max(.00001,gain), now + .012)
    envelope.gain.exponentialRampToValueAtTime(.0001, now + duration)
    oscillator.connect(envelope).connect(buses[bus]!)
    oscillator.start(now)
    oscillator.stop(now + duration + .02)
  }

  function burst(duration: number, filterType: BiquadFilterType, frequency: number, q: number, gain: number, bus: Bus) {
    const ctx = ensure()
    const source = ctx.createBufferSource()
    source.buffer = noise!
    const filter = ctx.createBiquadFilter()
    filter.type = filterType
    filter.frequency.value = frequency
    filter.Q.value = q
    const envelope = ctx.createGain()
    const now = ctx.currentTime
    envelope.gain.setValueAtTime(.0001, now)
    envelope.gain.exponentialRampToValueAtTime(Math.max(.00001,gain), now + .01)
    envelope.gain.exponentialRampToValueAtTime(.0001, now + duration)
    source.connect(filter).connect(envelope).connect(buses[bus]!)
    source.start(now)
    source.stop(now + duration + .02)
  }

  function animal(name: string, kind: 'busya' | 'asya', distance = 0) {
    const attenuation = 1 / (1 + Math.max(0, distance - 2) / 5)
    if (kind === 'busya') {
      if (name === 'alert') {
        for (let i = 0; i < 2; i++) window.setTimeout(() => burst(.16, 'bandpass', 780, 1.2, .5 * attenuation, 'sfx'), i * 170)
        tone(190, .12, 'square', .16 * attenuation, 'sfx', 120)
      } else if (name === 'growl') {
        tone(72, .8, 'sawtooth', .3 * attenuation, 'sfx', 52)
        burst(.7, 'lowpass', 300, .7, .22 * attenuation, 'sfx')
      } else if (name === 'whine') {
        tone(880, .5, 'sine', .18 * attenuation, 'sfx', 520)
      } else if (name === 'sniff') {
        burst(.09, 'highpass', 2200, .8, .18 * attenuation, 'sfx')
      } else {
        burst(.12, 'bandpass', 720, 1.1, .4 * attenuation, 'sfx')
      }
    } else {
      if (name === 'alert') {
        tone(660, .38, 'sine', .3 * attenuation, 'sfx', 420)
        tone(990, .2, 'sine', .12 * attenuation, 'sfx', 700)
      } else if (name === 'hiss') {
        burst(.45, 'highpass', 3600, .6, .4 * attenuation, 'sfx')
      } else if (name === 'purr') {
        tone(58, .9, 'triangle', .28 * attenuation, 'sfx', 52)
      } else if (name === 'growl') {
        tone(140, .6, 'sawtooth', .22 * attenuation, 'sfx', 110)
      } else {
        tone(720, .42, 'sine', .3 * attenuation, 'sfx', 430)
      }
    }
  }

  function step(surface: 'wood' | 'dirt' | 'stone' = 'dirt', crouch = false) {
    if(!volumes.steps)return
    const gain = volumes.steps*(crouch ? .08 : .16)
    burst(.07, 'lowpass', surface === 'wood' ? 900 : surface === 'stone' ? 1400 : 600, .9, gain, 'sfx')
    if (surface === 'wood' && Math.random() < .18) tone(320 + Math.random() * 120, .09, 'triangle', .05*volumes.steps, 'sfx', 240)
  }

  function creak() {
    tone(150 + Math.random() * 90, .5 + Math.random() * .4, 'sawtooth', .05, 'ambient', 90)
  }

  function beep(freq: number, duration: number) {
    tone(freq, duration, 'sine', .1, 'sfx')
  }

  function tick() {
    tone(1200, .05, 'square', .12, 'sfx')
  }

  function stinger() {
    burst(.5, 'bandpass', 1400, .8, .4, 'sfx')
    tone(520, .6, 'sawtooth', .22, 'sfx', 90)
    tone(740, .5, 'square', .12, 'sfx', 130)
  }

  function scream() {
    const ctx = ensure()
    const now = ctx.currentTime
    // Loud distorted shout layer.
    const source = ctx.createBufferSource()
    source.buffer = noise!
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(900, now)
    filter.frequency.exponentialRampToValueAtTime(2200, now + .5)
    filter.Q.value = 2
    const envelope = ctx.createGain()
    envelope.gain.setValueAtTime(.0001, now)
    envelope.gain.exponentialRampToValueAtTime(1.1, now + .03)
    envelope.gain.exponentialRampToValueAtTime(.0001, now + 1.3)
    source.connect(filter).connect(envelope).connect(buses.sfx!)
    source.start(now)
    source.stop(now + 1.4)
    tone(320, 1.1, 'sawtooth', .5, 'sfx', 120)
    if (typeof speechSynthesis !== 'undefined') {
      try {
        const shout = new SpeechSynthesisUtterance('ааааааа')
        shout.lang = 'ru-RU'
        shout.pitch = .4
        shout.rate = .85
        shout.volume = 1
        speechSynthesis.cancel()
        speechSynthesis.speak(shout)
      } catch { /* optional */ }
    }
  }

  function startChase() {
    if (!context || chase) return
    const ctx = context
    const gain = ctx.createGain()
    gain.gain.value = .0001
    gain.gain.exponentialRampToValueAtTime(.5, ctx.currentTime + .6)
    gain.connect(buses.music!)
    const drone = ctx.createOscillator()
    drone.type = 'sawtooth'
    drone.frequency.value = 55
    const pulse = ctx.createGain()
    pulse.gain.value = .5
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 2.2
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = .35
    lfo.connect(lfoGain).connect(pulse.gain)
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 320
    drone.connect(filter).connect(pulse).connect(gain)
    drone.start()
    lfo.start()
    heartbeatTimer = window.setInterval(() => {
      tone(52, .18, 'sine', .5, 'sfx', 40)
      window.setTimeout(() => tone(46, .14, 'sine', .35, 'sfx', 38), 180)
    }, 700)
    chase = { gain, nodes: [drone, lfo], timer: heartbeatTimer }
  }

  function stopChase() {
    if (!chase || !context) return
    chase.gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .5)
    for (const node of chase.nodes) {
      if ('stop' in node) (node as OscillatorNode).stop(context.currentTime + .6)
    }
    window.clearInterval(chase.timer)
    heartbeatTimer = undefined
    chase = undefined
  }

  function ambientStart(theme: number) {
    const ctx = ensure()
    if (ambientNodes.length) return
    level = theme
    const wind = ctx.createBufferSource()
    wind.buffer = noise!
    wind.loop = true
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420 + theme * 90
    const gain = ctx.createGain()
    gain.gain.value = .0001
    gain.gain.exponentialRampToValueAtTime(.16, ctx.currentTime + 3)
    wind.connect(filter).connect(gain).connect(buses.ambient!)
    wind.start()
    ambientNodes = [wind, filter, gain]
    // Slow musical bed: two detuned low tones per night.
    const roots = [110, 98, 82]
    const root = roots[Math.min(2, theme - 1)]
    const drone = ctx.createOscillator()
    drone.type = 'sine'
    drone.frequency.value = root
    const droneGain = ctx.createGain()
    droneGain.gain.value = .0001
    droneGain.gain.exponentialRampToValueAtTime(.06, ctx.currentTime + 4)
    drone.connect(droneGain).connect(buses.music!)
    drone.start()
    const fifth = ctx.createOscillator()
    fifth.type = 'sine'
    fifth.frequency.value = root * 1.5
    const fifthGain = ctx.createGain()
    fifthGain.gain.value = .02
    fifth.connect(fifthGain).connect(buses.music!)
    fifth.start()
    ambientNodes.push(drone, droneGain, fifth, fifthGain)
    themeTimer = window.setInterval(() => {
      if (Math.random() < .5) creak()
      else if (Math.random() < .3) burst(.3, 'bandpass', 1800, .5, .04, 'ambient')
    }, 6000)
  }

  function ambientStop() {
    if (!context) return
    for (const node of ambientNodes) {
      if ('stop' in node) (node as OscillatorNode).stop()
      if ('disconnect' in node) (node as AudioNode).disconnect()
    }
    ambientNodes = []
    window.clearInterval(themeTimer)
    stopChase()
  }

  let finaleTimer: number | undefined
  function finaleStart() {
    const ctx = ensure()
    if (finaleTimer) return
    const melody = [440, 554, 659, 880, 659, 554, 494, 659]
    const bass = [110, 110, 165, 147, 110, 110, 165, 196]
    let step = 0
    const beat = () => {
      const note = melody[step % melody.length]
      tone(note, .16, 'triangle', .11, 'music')
      tone(note * .5, .18, 'square', .035, 'music')
      if (step % 2 === 0) tone(bass[Math.floor(step / 2) % bass.length], .28, 'sine', .12, 'music')
      if (step % 4 === 0) tone(72, .12, 'sine', .18, 'music', 42)
      if (step % 4 === 2) burst(.05, 'highpass', 5200, .8, .035, 'music')
      step++
    }
    beat()
    finaleTimer = window.setInterval(beat, 190)
    void ctx
  }

  function finaleStop() {
    window.clearInterval(finaleTimer)
    finaleTimer = undefined
  }

  function startMusic(theme: number) {
    if (!context || musicElement) return
    const element = new Audio(import.meta.env.BASE_URL + 'assets/audio/cycle'+theme+'.mp3')
    element.loop = true
    element.volume = volumes.music * volumes.master

    element.play().catch(() => {})
    musicElement = element
  }

  function stopMusic(fade = true) {
    if (!musicElement) return
    const element = musicElement
    musicElement = undefined
    if (!fade) { element.pause(); return }
    const from = element.volume
    const start = performance.now()
    const timer = window.setInterval(() => {
      const t = Math.max(0,Math.min(1, (performance.now() - start) / 900))
      element.volume = from * (1 - t)
      if (t >= 1) { window.clearInterval(timer); element.pause() }
    }, 50)
  }

  function carStart() {
    const ctx = ensure()
    if (car) return
    const gain = ctx.createGain()
    gain.gain.value = .0001
    gain.gain.exponentialRampToValueAtTime(.12, ctx.currentTime + .5)
    gain.connect(buses.sfx!)
    const engine = ctx.createOscillator()
    engine.type = 'sawtooth'
    engine.frequency.value = 46
    const wobble = ctx.createOscillator()
    wobble.frequency.value = 9
    const wobbleGain = ctx.createGain()
    wobbleGain.gain.value = 5
    wobble.connect(wobbleGain).connect(engine.frequency)
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 220
    engine.connect(filter).connect(gain)
    engine.start()
    wobble.start()
    const rumble = ctx.createBufferSource()
    rumble.buffer = noise!
    rumble.loop = true
    const rumbleFilter = ctx.createBiquadFilter()
    rumbleFilter.type = 'lowpass'
    rumbleFilter.frequency.value = 160
    const rumbleGain = ctx.createGain()
    rumbleGain.gain.value = .05
    rumble.connect(rumbleFilter).connect(rumbleGain).connect(buses.sfx!)
    rumble.start()
    car = { nodes: [engine, wobble, rumble], engine, wobble, gain, timer: window.setInterval(() => {
      if (Math.random() < .5) burst(.05, 'highpass', 3000, 1, .02, 'sfx')
    }, 900) }
  }

  function carDrive() {
    if (!car || !context) return
    car.gain.gain.exponentialRampToValueAtTime(.16, context.currentTime + 1)
    car.engine.frequency.linearRampToValueAtTime(58, context.currentTime + 2)
    car.wobble.frequency.linearRampToValueAtTime(11, context.currentTime + 2)
  }

  function carStop() {
    if (!car || !context) return
    const ctx = context
    const entry = car
    car = undefined
    entry.gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .8)
    window.clearInterval(entry.timer)
    window.setTimeout(() => {
      for (const node of entry.nodes) {
        try { node.stop() } catch { /* already stopped */ }
      }
    }, 900)
    tone(300, .2, 'square', .05, 'sfx', 120)
  }

  function play(name: string, distance = 0, hunter?: 'busya' | 'asya' | 'owl') {
    if(name==='muffled'){
      const v=.12*volumes.steps*Math.max(0,1-distance/12)**1.4
      if(v>.002)burst(.15,'lowpass',360,.6,v,'sfx')
      return
    }
    if(name==='footfall'){
      const v=.23*volumes.steps*Math.max(0,1-distance/12)**1.4
      if(v<.002)return
      if(hunter==='asya')burst(.21,'bandpass',1700,.7,v*.55,'sfx')
      else{
        tone(hunter==='busya'?104:135,.1,'sine',v*.68,'sfx',53)
        burst(.108,'lowpass',550,.71,v,'sfx')
        if(hunter==='owl')burst(.047,'highpass',3300,.51,v*.29,'sfx')
      }
      return
    }
    if(hunter==='owl'){
      tone(name==='stunned'?470:328,.42,'sine',.17,'sfx',180)
      window.setTimeout(()=>tone(221,.48,'sine',.1,'sfx',169),240)
      return
    }
    const ctx = ensure()
    if (ctx.state !== 'running') return
    switch (name) {
      case 'drink':
      {
        const sample=new Audio(import.meta.env.BASE_URL+'assets/audio/'+name+'.mp3')
        ctx.createMediaElementSource(sample).connect(buses.sfx!)
        void sample.play().catch(error=>console.warn('Goat audio',error))
        break
      }
      case 'cloth': burst(.24,'bandpass',980,.8,.084,'sfx');break
      case 'horn': tone(73,2,'sine',.12,'ambient',68);tone(110,1.8,'sine',.06,'ambient',102);break
      case 'step': step('dirt'); break
      case 'step_wood': step('wood'); break
      case 'step_stone': step('stone'); break
      case 'distant_step': step('dirt', true); break
      case 'creak': tone(135, .9, 'sawtooth', .04, 'sfx', 82); burst(.6, 'bandpass', 380, 1, .05, 'sfx'); break
      case 'light_pop': burst(.08, 'highpass', 2600, 1, .05, 'sfx'); tone(110, .35, 'square', .025, 'sfx', 55); break
      case 'crate_open': tone(180, .5, 'sawtooth', .08, 'sfx', 120); burst(.35, 'bandpass', 900, 1, .1, 'sfx'); break
      case 'crate_close': burst(.25, 'lowpass', 500, .8, .3, 'sfx'); tone(90, .25, 'triangle', .25, 'sfx', 60); break
      case 'install': tone(420, .12, 'square', .12, 'sfx', 300); break
      case 'engine': tone(70, 1, 'sawtooth', .35, 'sfx', 110); break
      case 'escape': tone(330, .6, 'triangle', .25, 'sfx', 660); break
      case 'caught': animal('growl', hunter ?? 'busya', distance); break
      case 'tick': tick(); break
      case 'stinger': stinger(); break
      case 'scream': scream(); break
      case 'chase_start': startChase(); break
      case 'car_start': carStart(); break
      case 'car_drive': carDrive(); break
      case 'car_stop': carStop(); break
      case 'music_start': startMusic(level); break
      case 'music_stop': stopMusic(); break
      case 'finale_start': finaleStart(); break
      case 'finale_stop': finaleStop(); break
      case 'chase_stop': stopChase(); break
      case 'hunter_alert': animal('alert', hunter ?? 'busya', distance); break
      case 'hunter_check': animal(hunter === 'asya' ? 'hiss' : 'sniff', hunter ?? 'busya', distance); break
      case 'hunter_lost': animal('whine', hunter ?? 'busya', distance); break
      case 'stunned': animal(hunter === 'asya' ? 'purr' : 'whine', hunter ?? 'busya', distance); break
      case 'meow': animal('meow', 'asya', distance); break
      case 'bark': animal('bark', 'busya', distance); break
      case 'pickup': burst(.125,'highpass',2100,.4,.06,'sfx');tone(613,.16,'triangle',.1,'sfx',821);break
      case 'rail': tone(392,1,'triangle',.24,'sfx',370); tone(494,.85,'triangle',.16,'sfx',465);break
      case 'tunnel': burst(1.2,'bandpass',540,1,.19,'sfx');tone(78,1,'sine',.32,'sfx',35);break
      case 'receipt': tone(1080,.28,'sine',.16,'sfx',1540);burst(.34,'highpass',2100,.4,.06,'sfx');break
      case 'hide': tone(130,.4,'sine',.18,'sfx',55);burst(.23,'lowpass',700,.4,.09,'sfx');break
      case 'search': tone(255,.56,'triangle',.12,'sfx',162);break
      case 'click': tone(600, .05, 'square', .08, 'sfx'); break
      default: tone(440, .1, 'sine', .1, 'sfx')
    }
  }

  let previousEnergy=100, nextBreath=0, recovery=0, inhale=true
  function breathe(energy:number){
    const ctx=context
    if(!ctx||ctx.state!=='running')return
    const now=ctx.currentTime, running=energy<previousEnergy
    previousEnergy=energy
    if(running)recovery=now+1.1+3*(1-energy/100)
    if(now>=recovery){inhale=true;return}
    if(now<nextBreath&&!(energy===0&&running))return
    const effort=1-energy/100
    const length=((inhale?.48:.64)-effort*.23)*(.94+Math.random()*.12)
    const air=ctx.createBufferSource(), throat=ctx.createBiquadFilter(), level=ctx.createGain()
    air.buffer=noise!
    throat.type='bandpass'
    throat.Q.value=.82
    const pitch=(inhale?930:510)+effort*160+Math.random()*65
    throat.frequency.setValueAtTime(pitch,now)
    throat.frequency.exponentialRampToValueAtTime(pitch*(inhale?1.32:.58),now+length)
    const peak=volumes.breath*0.8*(.09+.37*effort*effort)*(inhale?.8:1)*(energy===0?1.45:1)*Math.min(1,recovery-now)
    level.gain.setValueAtTime(0,now)
    level.gain.linearRampToValueAtTime(peak,now+length*.29)
    level.gain.linearRampToValueAtTime(peak*.68,now+length*.58)
    level.gain.linearRampToValueAtTime(0,now+length)
    if(!inhale&&effort>.32){
      const voice=ctx.createOscillator(),fold=ctx.createGain()
      voice.type='triangle'
      voice.frequency.setValueAtTime(102+effort*34+Math.random()*8,now)
      voice.frequency.exponentialRampToValueAtTime(77+effort*14,now+length)
      fold.gain.setValueAtTime(0,now)
      fold.gain.linearRampToValueAtTime(.034*effort,now+length*.2)
      fold.gain.linearRampToValueAtTime(0,now+length*.88)
      voice.connect(fold).connect(level)
      voice.start(now);voice.stop(now+length)
    }
    air.connect(throat).connect(level).connect(buses.sfx!)
    air.start(now,Math.random(),length)
    nextBreath=now+length+(inhale?.045:.28-.18*effort)
    inhale=!inhale
  }

  function stereo(side:number){
    const ctx=ensure(),pan=ctx.createStereoPanner(),osc=ctx.createOscillator(),gain=ctx.createGain()
    pan.pan.value=side;osc.frequency.value=480
    gain.gain.value=.12;gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.4)
    osc.connect(gain).connect(pan).connect(buses.sfx!)
    osc.start();osc.stop(ctx.currentTime+.4)
  }
  function rain(wet:number,roof:number){
    if(wet<.04)return
    burst(.48,roof?'bandpass':'highpass',roof===1?950:roof===2?3100:2300,.55,.064*wet,'ambient')
    if(roof===2)tone(1320+Math.random()*580,.052,'sine',.013*wet,'ambient',800)
    if(roof===1)burst(.06,'lowpass',530,1,.08*wet,'ambient')
  }
  function thunder(sheltered:boolean){
    if(!context||context.state!=='running'||!volumes.ambient||!volumes.master)return
    const gain=sheltered?.36:1
    burst(.61,'lowpass',640,.62,.32*gain,'ambient')
    burst(1.95,'lowpass',164,1.3,1.12*gain,'ambient')
    tone(72,1.65,'sine',.085*gain,'ambient',37)
  }
  return { stereo,rain,thunder,breathe, start: ensure, play, beep, setVolumes, ambientStart, ambientStop, startChase, stopChase, startMusic, stopMusic, level: () => level }
}
