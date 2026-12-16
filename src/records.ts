const medals=[
 ['Первый съёб','Впервые сбеги'],['Тише мыши','Сбеги без погони'],['Бессмертный','Сбеги без урона'],
 ['Механик','Уедь на тракторе'],['Радист','Пройди кордон'],['Дежавю','Заверши петлю'],
 ['Не сегодня','Сбеги с одним сердцем'],['Пешком полезнее','Сбеги без бега'],['Марафонец','Преодолей 10 км'],
 ['Куда я попал','Спустись в бункер'],['Бизнесмен','Накопи 50 ЖИРтонов'],['В тени','Спрячься 25 раз'],
 ['Ночная смена','Выиграй в «Кошмаре»'],['Домой до рассвета','Пройди все четыре локации']
]
type Pos={x:number,y:number,z:number}
export function records(raw:unknown){
 const source=(raw&&typeof raw==='object'?raw:{}) as Record<string,unknown>
 function count(k:string){
   const n=source[k]
   return typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<1e10?n:0
 }
 const data={seconds:count('seconds'),meters:count('meters'),hides:count('hides'),wins:count('wins'),runs:count('runs'),maps:count('maps')&15,awards:count('awards')&16383}
 let prev:Pos|undefined,inside=false,chased=false,sprinted=false,damage=false
 const fresh:string[]=[]
 function unlock(i:number,ok=true){
   if(ok&&!(data.awards&(1<<i))){data.awards|=1<<i;fresh.push(medals[i][0])}
 }
 function tick(dt:number,p:Pos,hiding:boolean,pursuit:boolean,running:boolean,hp:number){
   chased ||= pursuit;sprinted ||= running;damage ||= hp<2
   data.seconds+=Math.min(.5,dt)
   if(prev&&!inside&&!hiding){
     const d=Math.hypot(p.x-prev.x,p.z-prev.z)
     if(d<1&&Math.abs(p.y-prev.y)<.5)data.meters+=d
   }
   if(!prev)prev={x:p.x,y:p.y,z:p.z}
   else {prev.x=p.x;prev.y=p.y;prev.z=p.z}
   if(hiding&&!inside)data.hides++
   inside=hiding
   unlock(8,data.meters>=10000);unlock(9,p.y< -2);unlock(11,data.hides>=25)
 }
 function finish(win:boolean,level:number,hp:number,route:string,fat:number,hard:boolean){
   data.runs++
   unlock(10,fat>=50)
   if(win){
     data.wins++;data.maps|=1<<(level-1)
     unlock(0);unlock(1,!chased);unlock(2,!damage&&hp===2);unlock(3,route.includes('трактор'))
     unlock(4,level===3);unlock(5,level===4);unlock(6,hp===1);unlock(7,!sprinted);unlock(12,hard);unlock(13,data.maps===15)
   }
   return fresh.length?'\n★ '+fresh.join(' · '):''
 }
 function show(el:HTMLElement){
   el.replaceChildren()
   const stats=document.createElement('p')
   stats.textContent='Победы '+data.wins+' / '+data.runs+'   ·   '+Math.floor(data.seconds/60)+' мин   ·   '+(data.meters/1000).toFixed(2)+' км   ·   Укрытия '+data.hides
   el.append(stats)
   medals.forEach(([name,desc],i)=>{
     const row=document.createElement('div'),earned=!!(data.awards&(1<<i))
     row.classList.toggle('earned',earned)
     const title=document.createElement('strong')
     title.textContent=(earned?'★ ':'◇ ')+name
     row.append(title,document.createTextNode(desc));el.append(row)
   })
 }
 return {data,tick,finish,show}
}
