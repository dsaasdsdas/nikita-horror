import * as T from 'three'

const talk=[
 'Барыга: Чё ты, как, ёпта?',
 'Никита: Я нормально, ёпта, нахуй. А ты тут чё забыл?',
 'Барыга: Работаю, бля. А ты чё, по ночам от Аси бегаешь?',
 'Никита: Да она меня уже заебала, если честно.',
 'Барыга: Так посиди, отдышись. Сюда эта хвостатая хуйня не залезет.',
 'Никита: Слушай, а отсюда вообще выбраться можно?',
 'Барыга: В будке электрика отключи зарядку. Аккумулятор в лодочной, тащи его к маяку.',
 'Барыга: Или бери фал и читай журнал на красном контейнере. Потом звони в колокол.',
 'Барыга: Катер к первому причалу приходит. Только не опоздай.',
 'Барыга: На той кассе молния в рацию влупила. Теперь вместо сдачи получаешь последнюю минуту. Пока не ответишь.',
 'Никита: А если сдать банку?',
 'Барыга: Ха! Крышка у крысы, чек у козла. Принесёшь оба — потолкуем.',
 'Никита: Ладно, спасибо, брат.',
 'Барыга: Давай, не сдохни там, ёпта.'
]
export function trader(scene:T.Scene){
 const coat=new T.MeshLambertMaterial({color:0x506048}),hat=new T.MeshLambertMaterial({color:0x8c4122})
 const skin=new T.MeshLambertMaterial({color:0xc0865d,emissive:0x301907}),beard=new T.MeshLambertMaterial({color:0x231e21})
 const eyes=new T.MeshBasicMaterial({color:0xe6be83})
 const head=new T.Group();head.position.set(4,1.56,13.97);scene.add(head)
 function piece(parent:T.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,mat:T.Material){
   const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);parent.add(o);o.position.set(x,y,z);return o
 }
 piece(scene,4,1.04,14,.58,.69,.34,coat)
 piece(scene,4,1.12,13.818,.045,.51,.02,hat)
 piece(head,0,0,0,.37,.45,.32,skin)
 piece(head,0,.22,0,.41,.19,.38,hat)
 piece(head,0,.143,-.04,.44,.085,.4,hat)
 piece(head,0,-.045,-.191,.069,.105,.08,skin)
 piece(head,0,-.17,-.036,.376,.19,.31,beard)
 const jaw=piece(head,0,-.216,-.129,.28,.112,.14,beard)
 for(const s of [-1,1]){
   piece(head,s*.089,.018,-.165,.082,.038,.02,eyes)
   piece(head,s*.087,.018,-.181,.026,.038,.02,beard)
   piece(head,s*.089,.066,-.174,.122,.035,.038,beard).rotation.z=s*.16
   piece(head,s*.082,-.099,-.182,.187,.055,.05,beard).rotation.z=-s*.18
   piece(scene,4+s*.325,1.124,13.872,.135,.395,.19,coat).rotation.x=.45
   piece(scene,4+s*.324,1.005,13.626,.15,.142,.42,coat)
   piece(scene,4+s*.316,1.002,13.368,.136,.112,.16,skin)
 }
 const target=new T.Vector3(4,1.37,13.8)
 let cursor=0,until=0,visits=0,near=false
 return {
   tick(t:number,p:T.Vector3){
     const distance=Math.hypot(p.x-4,p.z-13.8)
     if(!near&&distance<2.1){near=true;visits++;cursor=0}
     if(distance>3.7)near=false
     head.rotation.y=T.MathUtils.clamp(Math.atan2(4-p.x,13.97-p.z),-.62,.62)
     head.rotation.x=.06*Math.sin(t*2.7)+(p.z>12&&p.z<13.55?.13:0)
     jaw.position.y=-.216-(performance.now()<until?.018*(1+Math.sin(t*29)):0)
   },
   action(aim:(point:T.Vector3,d:number,r:number)=>boolean,say:(s:string)=>void){
     if(!aim(target,2.25,.84))return
     return {label:cursor?'Продолжить разговор':'Поговорить с барыгой',act(){
       const line=cursor===0&&visits>1?'Барыга: Опять ты? За консультацию два ЖИРтона. Да шучу я, заходи.':cursor===talk.length-1?'Барыга: Если на кассе пробьют три нуля, не бери чек. Опять в этой ночи застрянешь.':talk[cursor];say(line)
       until=line.startsWith('Барыга')?performance.now()+Math.min(3800,line.length*61):0
       cursor=(cursor+1)%talk.length
     }}
   }
 }
}
