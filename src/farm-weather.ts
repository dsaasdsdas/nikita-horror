// Independent of loot and patrols. Fixed runs replay the same weather.
export function farmForecast(seed?:number){
  let state=seed??0
  const roll=()=>seed===undefined?Math.random():((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
  const pick=(previous:number)=>{
    const clear=previous===0?0:5, fog=previous===1?0:3, rain=previous===2?0:2
    const n=roll()*(clear+fog+rain)
    return n<clear?0:n<clear+fog?1:2
  }
  const key='farmRainStart'
  let last=-1
  if(seed===undefined){
    try{if(sessionStorage.getItem(key)==='1')last=2}catch{ /* Storage can be disabled. */ }
  }
  let phase=pick(last),next=pick(phase),elapsed=0,duration=80+roll()*60
  if(seed===undefined){
    try{sessionStorage.setItem(key,phase===2?'1':'0')}catch{ /* Random weather still works. */ }
  }
  return {
    get phase(){return phase},
    get next(){return next},
    progress:()=>elapsed/duration,
    advance(dt:number){
      elapsed+=dt
      while(elapsed>=duration){
        elapsed-=duration
        phase=next
        next=pick(phase)
        duration=80+roll()*60
      }
    }
  }
}
