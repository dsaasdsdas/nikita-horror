const lines=['фу сука некст','и это же кто то слушает','ооооо вот это заебись']
const path=import.meta.env.BASE_URL+'assets/audio/'
export function createRadio(volume:()=>number,voice:()=>number,onActive:(active:boolean)=>void){
  const caption=document.createElement('div')
  caption.id='receiver-caption'
  document.body.append(caption)
  let ctx:AudioContext|undefined, playing=false, run=0
  let buffers:Promise<AudioBuffer[]>|undefined
  let sources:AudioBufferSourceNode[]=[]
  const final=new Audio()
  const stop=()=>{
    ++run
    playing=false
    onActive(false)
    caption.textContent=''
    sources.forEach(s=>s.stop())
    sources=[]
    final.pause()
    final.currentTime=0
  }
  final.onended=stop
  async function toggle(){
    if(playing){stop();return}
    const id=++run
    playing=true
    onActive(true)
    const ac=ctx??=new AudioContext()
    caption.textContent='Радио · настройка…'
    try{
      await ac.resume()
      if(id!==run)return
      if(!final.src)final.src=path+'three.mp3'
      const clips=await (buffers??=Promise.all(['one','two','say1','say2','say3'].map(async name=>
        ac.decodeAudioData(await (await fetch(path+name+'.mp3')).arrayBuffer()))))
      if(id!==run)return
      const start=ac.currentTime+.06
      function schedule(i:number,time:number,duration=clips[i].duration){
        const src=ac.createBufferSource(), gain=ac.createGain()
        src.buffer=clips[i]
        gain.gain.value=i<2?volume()*.66:voice()
        src.connect(gain).connect(ac.destination)
        src.start(start+time,0,duration)
        sources.push(src)
        return src
      }
      const second=4+clips[2].duration,third=second+5+clips[3].duration
      const update=(s:AudioBufferSourceNode,text:string)=>s.onended=()=>{
        if(id===run)caption.textContent=text
      }
      caption.textContent='VILLIAN, madk1d · ДИНАСТИЯ'
      update(schedule(0,0,4),'Никита · '+lines[0])
      update(schedule(2,4),'Lil Uzi Vert · 20 Min')
      update(schedule(1,second,5),'Никита · '+lines[1])
      schedule(3,second+5).onended=()=>{
        if(id!==run)return
        caption.textContent='Нурминский · Белый 500'
        final.volume=volume()*.48
        void final.play().catch(()=>{if(id===run){stop();caption.textContent='Радио · включи ещё раз'}})
      }
      update(schedule(4,third+1.6),'')
      const timer=window.setTimeout(()=>{if(id===run)caption.textContent='Никита · '+lines[2]},(third+1.6)*1000)
      sources[4].addEventListener('ended',()=>clearTimeout(timer))
    }catch{
      if(id===run){buffers=undefined;stop();caption.textContent='Радио · включи ещё раз'}
    }
  }
  return {toggle,stop}
}
