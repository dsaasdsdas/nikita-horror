// The cone is stored as cos(half-angle). Add five degrees on either side once.
const widen=(cosine:number)=>Math.cos(Math.acos(cosine)+Math.PI/36)
export const hunters = [
  { kind:'busya',walk:1.55,run:3.42,cone:widen(.38),name: 'Буся', nick: 'ПулиОтБуси', color: 0xa85733, height: 2.2, sight: 13 },
  { kind:'asya',walk:1.82,run:3.92,cone:widen(.54),name: 'Ася', nick: 'АсяMode1337', color: 0xd1d5d0, height: 1.85, sight: 15 },
  {kind:'owl',walk:1.22,run:3.62,cone:widen(.1),name:'Пердосрюк',nick:'Лесной волк',color:0x34304a,height:2.08,sight:17},
] as const

// Только для кордона. В магазине сохраняются параметры обычной петли.
export const forestWolf={...hunters[2],sight:24,cone:Math.cos(110*Math.PI/180),walk:1.55} as const
export type HunterSpec=typeof hunters[number]|typeof forestWolf
export function inView(spec:HunterSpec,distance:number,forward:number,chasing=false){
  return distance<=spec.sight && (forward>distance*spec.cone || chasing&&distance<2.1)
}
