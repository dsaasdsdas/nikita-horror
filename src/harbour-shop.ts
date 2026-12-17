type Route='battery'|'rope'
type Offer=Route|'bandage'
const products:Record<Offer,[string,string]>={
 battery:['Схема маяка','Покажу щиток, аккумулятор и маяк. Оттуда — к катеру.'],
 rope:['Схема колокола','Отмечу фал, журнал и колокол. Код всё равно прочти сам.'],
 bandage:['Бинт','Верну одно сердце прямо сейчас. Последний бинт на смене.']
}
export function harbourShop(root:HTMLElement,game:{
  shortcut?:string,balance:()=>number,free:()=>boolean,charge:()=>boolean,
  allowed:()=>boolean,health:()=>number,heal:()=>void,
  pause:()=>boolean,resume:()=>void
}){
 const shortcut=game.shortcut??'KeyT'
 const button=document.createElement('button')
 button.id='trade24';button.hidden=true
 button.textContent=matchMedia('(pointer:coarse)').matches?'Лавка':shortcut.slice(3)+' · Лавка'
 const dialog=document.createElement('dialog')
 dialog.id='counter24'
 dialog.innerHTML=`<header><strong>ПРИЧАЛ 01　/　ЛАВКА</strong><button aria-label="Закрыть лавку">Уйти ×</button></header>
 <small></small><section></section><p role="status"></p><footer><button>Назад</button><button>Купить</button></footer>`
 root.append(button,dialog)
 const [exit,back,buy]=dialog.querySelectorAll('button')
 const list=dialog.querySelector('section')!,line=dialog.querySelector('p')!,foot=dialog.querySelector('footer')!
 let selected:Offer|undefined,route:Route|undefined,used=false,price=0
 function render(message:string){
   selected=undefined
   foot.hidden=true;list.hidden=false
   line.textContent=message
   price=game.free()?0:1
   dialog.querySelector('small')!.textContent='Кошелёк · '+game.balance()+' ЖТ　 /　 Только на эту ночь'
   list.replaceChildren()
   for(const id of ['battery','rope','bandage'] as const){
     const key=document.createElement('button')
     const reason=id==='bandage'?(used?'Продано':game.health()>=2?'Здоровье полное':''):route?(route===id?'Куплено':'Схема уже выбрана'):''
     key.disabled=!!reason
     key.textContent=products[id][0]+'　·　'+(reason||(price?'1 ЖТ':'Бесплатно'))
     key.onclick=()=>{
       selected=id
       line.textContent=products[id][1]
       list.hidden=true;foot.hidden=false
       buy.textContent=price?'Подтвердить · 1 ЖТ':'Взять бесплатно'
       buy.disabled=game.balance()<price
       if(buy.disabled)line.textContent+=' Не хватает ЖИРтонов.'
       back.focus()
     }
     list.append(key)
   }
 }
 buy.onclick=()=>{
   const id=selected
   if(!dialog.open||!id||!game.allowed())return
   if(id==='bandage'?used||game.health()>=2:!!route)return
   if(price!==(game.free()?0:1))return render('Цена изменилась. Выбери ещё раз.')
   if(price&&!game.charge())return render('Покупка не прошла. Деньги остались у тебя.')
   if(id==='bandage'){used=true;game.heal()}else route=id
   render(id==='bandage'?'Барыга: Перевязал. Береги себя, ёпта.':'Барыга: Следи за стрелкой. Она показывает направление по прямой.')
 }
 back.onclick=()=>render('Барыга: Бери, пока Ася не видит.')
 exit.onclick=()=>dialog.close()
 dialog.onclose=game.resume
 function open(){
   if(button.hidden||dialog.open||!game.allowed()||!game.pause())return
   render(game.health()<2?'Барыга: Видок у тебя, брат. Бинт нужен?':'Барыга: Чё ищешь? Схему бери одну на выбор.')
   dialog.showModal()
 }
 button.onclick=open
 window.addEventListener('keydown',e=>{
   if(e.code===shortcut&&!e.repeat&&!e.defaultPrevented&&!button.hidden){e.preventDefault();open()}
 })
 return {update(visible:boolean){button.hidden=!visible},route:()=>route}
}
