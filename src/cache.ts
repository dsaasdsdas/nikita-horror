import * as T from 'three'
import {sign} from './cycle'

export function equipment(scene:T.Scene,boxes:T.Box3[],level:number){
  const [x,z,kx,kz]=[[.35,9.2,-12,3],[6.9,8.35,-6.5,4.6],[3.75,9.6,-5.7,-6.6]][level-1]
  const title=['Арбалет','Пистолет для усыпления','Сигнальный фонарь'][level-1]
  const root=new T.Group(),lid=new T.Group(),key=new T.Group(),item=new T.Group()
  scene.add(root,key);root.add(lid,item)
  root.position.set(x,0,z);key.position.set(kx,.2,kz)
  lid.position.set(0,.63,-.35)
  const steel=new T.MeshStandardMaterial({color:0x426064}),edge=new T.MeshStandardMaterial({color:0x202929})
  const gold=new T.MeshStandardMaterial({color:0xffbb48,emissive:0x9a420a})
  const bright=new T.MeshBasicMaterial({color:0x94ffd7})
  function part(p:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);p.add(o);o.position.set(x,y,z);return o
  }
  part(root,steel,0,.28,0,1.35,.56,.73)
  part(root,edge,0,.57,0,1.3,.03,.69)
  part(lid,steel,0,.02,.35,1.4,.15,.78)
  for(const s of [-1,1]){
    part(root,edge,s*.53,.29,0,.105,.58,.77)
    part(lid,gold,s*.53,.025,.35,.1,.16,.79)
  }
  part(lid,gold,0,-.055,.76,.14,.23,.06)
  const plate=sign(root,'ЗАПЕРТО',0,.28,.371,.76)
  const openPlate=sign(root,'ОТКРЫТО',0,.28,.372,.76,'#94ffd7')
  openPlate.visible=false
  boxes.push(new T.Box3().setFromObject(root))
  const ring=new T.Mesh(new T.TorusGeometry(.098,.024,6,16),gold)
  key.add(ring);part(key,gold,.19,0,0,.24,.048,.045)
  part(key,gold,.285,-.058,0,.048,.094,.045)
  part(key,gold,.209,-.045,0,.033,.068,.045)
  part(key,steel,-.14,0,0,.13,.19,.04)
  item.visible=false
  function tube(x:number,y:number,r:number,len:number,mat:T.Material){
    const m=new T.Mesh(new T.CylinderGeometry(r,r,len,10),mat)
    m.rotation.z=Math.PI/2;m.position.set(x,y,0);item.add(m)
  }
  if(level===1)item.name='bowView'
  if(level===1){
    const oak=new T.MeshStandardMaterial({color:0x874329})
    const strip=new T.MeshStandardMaterial({color:0xe9b059})
    part(item,oak,.02,0,0,.83,.105,.109)
    part(item,edge,-.06,.052,0,.79,.035,.081)
    part(item,oak,.34,-.063,0,.31,.132,.124).rotation.z=-.23
    for(const s of [-1,1]){
      const arc=new T.QuadraticBezierCurve3(new T.Vector3(-.25,0,0),new T.Vector3(-.46,0,.28*s),new T.Vector3(-.12,0,.48*s))
      item.add(new T.Mesh(new T.TubeGeometry(arc,9,.036,6),steel))
      part(item,strip,-.12,0,.48*s,.075,.075,.055)
      const thread=new T.LineCurve3(new T.Vector3(-.12,0,.48*s),new T.Vector3(.13,.08,0))
      item.add(new T.Mesh(new T.TubeGeometry(thread,1,.006,4),edge))
    }
    tube(-.146,.092,.012,.54,strip)
    tube(-.401,.092,.021,.071,steel)
    const guard=new T.Mesh(new T.TorusGeometry(.067,.011,5,12),steel);guard.position.set(.12,-.05,0);item.add(guard)
    for(const x of [-.28,-.11,.15,.23])part(item,strip,x,0,0,.024,.135,.13)
  }else if(level===2){
    part(item,steel,0,.09,0,.58,.15,.12);part(item,edge,.18,-.07,0,.135,.27,.12).rotation.z=.2
    tube(-.321,.094,.049,.118,edge)
    tube(.006,.212,.04,.228,edge)
    tube(-.098,.212,.052,.04,steel)
    part(item,gold,.04,.16,0,.09,.067,.083)
    for(let i=0;i<4;i++)part(item,steel,.17+i*.008,-.064-.032*i,0,.146,.011,.133)
    const guard=new T.Mesh(new T.TorusGeometry(.075,.012,5,14),edge);guard.position.set(.071,-.035,0);item.add(guard)
    part(item,bright,-.13,.09,0,.11,.155,.13)
  }else{
    part(item,edge,0,0,0,.26,.45,.26);part(item,bright,0,.045,0,.29,.26,.29)
    part(item,gold,0,.26,0,.35,.09,.35)
    const handle=new T.Mesh(new T.TorusGeometry(.127,.017,6,16),steel);handle.position.set(0,.307,0);item.add(handle)
    for(const s of [-1,1])for(const x of [-.136,.136])part(item,edge,x,.046,s*.136,.027,.378,.027)
  }
  const lamp=new T.PointLight(0xffcc88,1.25,3);lamp.position.set(0,1.48,.46);root.add(lamp)
  let opened:number|undefined,found=false,equipped=false
  const target=new T.Vector3(x,.59,z)
  return {title,key,item,target,get found(){return found},get equipped(){return equipped},
    collect(){key.visible=false;found=true},
    label(){return !found?'Ящик закрыт · нужен ключ':opened===undefined?'Открыть ящик ключом':'Забрать · '+title},
    use(){
      if(!found)return 'На замке метка с латунным кольцом.'
      if(opened===undefined){
        opened=performance.now();item.visible=true;plate.visible=false;openPlate.visible=true
        return 'Открыто · '+title
      }
      equipped=true;item.visible=false
      return title+' · снаряжено'
    },
    update(now:number){
      if(opened===undefined)return
      const t=T.MathUtils.smoothstep(now-opened,0,650)
      lid.rotation.x=-1.98*t; item.position.y=.4+.53*t
      item.rotation.y=Math.sin(now*.001)*.32
      item.rotation.x=level===1?.46:0
    }}
}
