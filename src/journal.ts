import type {Vector3} from 'three'

type Run={route:string,team:string,seconds:number,lost:number,won:boolean,time:number}
export function journal(raw:unknown,level:number,team:string){
 const recent:Run[]=[],best:Run[]=[]
 const valid=(r:Run)=>r&&typeof r.route==='string'&&r.route.length<=180&&typeof r.team==='string'&&r.team.length<=48&&typeof r.won==='boolean'&&[r.seconds,r.lost,r.time].every(v=>Number.isSafeInteger(v)&&v>=0&&v<9e12)
 if(Array.isArray(raw))for(const r of raw.slice(0,22)){
   if(!valid(r))continue
   const {route,team,seconds,lost,won,time}=r
   const clean={route,team,seconds,lost,won,time}
   if(recent.length<12)recent.push(clean)
   if(won&&!best.some(b=>b.team===team))best.push(clean)
   else if(won){const prev=best.find(b=>b.team===team)!;if(prev.seconds>seconds)Object.assign(prev,clean)}
 }
 const group=level+' · '+team
 let seconds=0,lastHp=2,damage=0
 const path:number[][]=[]
 function tick(dt:number,p:Vector3,hp:number){
   seconds+=dt
   damage+=Math.max(0,lastHp-hp);lastHp=hp
   const prev=path.at(-1)
   if(!prev||Math.hypot(p.x-prev[0],p.z-prev[1])>.42)path.push([p.x,p.z])
   if(path.length>3000)path.shift()
 }
 function finish(won:boolean,route:string,hp:number,container:HTMLElement){
   const run={won,team:group,seconds:Math.round(seconds),route:route.slice(0,180),lost:damage+Math.max(0,lastHp-hp),time:Date.now()}
   recent.unshift(run);recent.length=Math.min(12,recent.length)
   const prev=best.find(b=>b.team===group)
   if(won&&(!prev||prev.seconds>run.seconds)){
     if(prev)Object.assign(prev,run);else best.push(run)
   }
   const details=document.createElement('details'),summary=document.createElement('summary')
   summary.textContent='Маршрут · '+run.seconds+' с · потеряно HP '+run.lost
   details.append(summary)
   const map=document.createElement('canvas')
   map.width=360;map.height=216;map.style.cssText='max-width:100%;background:#101b1c'
   const c=map.getContext('2d')!
   c.strokeStyle='#e7c780';c.lineWidth=2;c.beginPath()
   for(const [x,z] of path)c.lineTo(180+x*6,108+z*6)
   c.stroke()
   for(const [i,color] of [[0,'#8becce'],[-1,'#ff8364']] as const){
     const p=path.at(i);if(!p)continue
     c.fillStyle=color;c.beginPath();c.arc(180+p[0]*6,108+p[1]*6,4,0,Math.PI*2);c.fill()
   }
   details.append(map)
   if(!won){
     const copy=document.createElement('button')
     copy.textContent='Скопировать отчёт о поимке'
     copy.onclick=async()=>{const text=group+' · '+route+' · '+run.seconds+' с · урон '+run.lost+' · X/Z '+path.at(-1)?.map(n=>n.toFixed(1)).join('/')
       try{await navigator.clipboard.writeText(text);copy.textContent='Скопировано'}catch{window.prompt('Отчёт',text)}}
     details.append(copy)
   }
   container.after(details)
 }
 function show(target:HTMLElement){
   target.replaceChildren()
   for(const [name,list] of [['Рекорды',best],['Последние попытки',recent]] as const){
     const title=document.createElement('strong');title.textContent=name;target.append(title)
     for(const r of list){
       const row=document.createElement('p')
       row.textContent=r.team+' · '+r.seconds+' с · −'+r.lost+' HP · '+r.route
       target.append(row)
     }
   }
 }
 return {tick,finish,show,save:()=>[...recent,...best.filter(b=>!recent.includes(b))],death:()=>recent.find(r=>!r.won)?.time}
}
