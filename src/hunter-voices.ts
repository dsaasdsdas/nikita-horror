import {lines} from './dialog'
export type HunterVoiceEvent = 'patrol' | 'noise' | 'search' | 'spotted' | 'chase' | 'lost' | 'stunned' | 'check' | 'win' | 'escape'
const events=['patrol','noise','search','spotted','chase','lost','stunned','check','win','escape']
export function attachVoice(rival:keyof typeof lines, subtitle:HTMLElement){
  let until=0
  let patrolIndex=Math.floor(Math.random()*8),pickupIndex=0,lastBarn=-Infinity
  function play(name:keyof typeof lines,index:number,force=false){
    if(!force && performance.now()<until-650)return
    until=performance.now()+Math.max(1800,lines[name][index].length*55)
    subtitle.textContent=name+' · '+lines[name][index]
    subtitle.hidden=false
  }
  return {
    say(event:HunterVoiceEvent,name=rival){
      if(name==='Буся'&&event==='noise')return
      if(name==='Буся'){
        if(event==='patrol'){
          if(performance.now()<until)return
          const choice=patrolIndex++%8
          play(name,choice===7?19:18-choice)
          return
        }
        if(event==='check'||event==='search'){
          if(performance.now()-lastBarn<120000||Math.random()>.15)return
          lastBarn=performance.now()
        }
      }
      const index=event==='patrol'&&Math.random()<.5?10:event==='chase'&&Math.random()<.5?11:events.indexOf(event)
      play(name,index,['spotted','lost','win','escape'].includes(event))
    },
    hero(index:number){play('Никита',index===1&&pickupIndex++%2===0?8:index,index>=2)},
    busy(){return performance.now()<until},
    update(){if(performance.now()>until)subtitle.hidden=true},
    stop(){subtitle.hidden=true;until=0}
  }
}
