import {lines} from './dialog'
export type HunterVoiceEvent = 'patrol' | 'noise' | 'search' | 'spotted' | 'chase' | 'lost' | 'stunned' | 'check' | 'win' | 'escape'
const events=['patrol','noise','search','spotted','chase','lost','stunned','check','win','escape']
const busyaFiles=[18,17,16,15,14,13,12,2,11,10,8,1,0,9,7,6,5,4,3]
const patrol=[0,10,11,12,13,14,15,16,17,18]
export function attachVoice(rival:keyof typeof lines, subtitle:HTMLElement, busya?:HTMLAudioElement){
  let until=0
  let patrolIndex=Math.floor(Math.random()*patrol.length),pickupIndex=0,lastBarn=-Infinity
  function play(name:keyof typeof lines,index:number,force=false){
    if(!force && performance.now()<until-650)return
    until=performance.now()+Math.max(1800,lines[name][index].length*55)
    busya?.pause()
    if(name==='Буся'&&busya){
      busya.src=import.meta.env.BASE_URL+'assets/audio/busya/'+busyaFiles[index]+'.mp3'
      busya.onloadedmetadata=()=>{if(Number.isFinite(busya.duration))until=Math.max(until,performance.now()+busya.duration*1000)}
      void busya.play().catch(()=>{ /* The subtitle remains available when playback is blocked. */ })
    }
    subtitle.textContent=name+' · '+lines[name][index]
    subtitle.hidden=false
  }
  return {
    say(event:HunterVoiceEvent,name=rival){
      if(name==='Буся'){
        if(event==='patrol'){
          if(performance.now()>=until)play(name,patrol[patrolIndex++%patrol.length])
          return
        }
        if(event==='search'){
          if(performance.now()-lastBarn<30000)return
          lastBarn=performance.now()
        }
        play(name,events.indexOf(event),['spotted','win','escape','stunned','lost'].includes(event))
        return
      }
      const index=event==='patrol'&&Math.random()<.5?10:event==='chase'&&Math.random()<.5?11:events.indexOf(event)
      play(name,index,['spotted','lost','win','escape'].includes(event))
    },
    hero(index:number){play('Никита',index===1&&pickupIndex++%2===0?8:index,index>=2)},
    busy(){return performance.now()<until},
    update(){if(performance.now()>until)subtitle.hidden=true},
    stop(){busya?.pause();subtitle.hidden=true;until=0}
  }
}
