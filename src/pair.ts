import * as T from 'three'

export function makePair(kind:'busya'|'asya'){
  const dog=kind==='busya', group=new T.Group()
  group.name='hunter:'+kind
  const mat=(color:number,emissive=0)=>new T.MeshStandardMaterial({color,emissive,flatShading:true})
  const coat=mat(dog?0x9d5031:0xc2c3bd),dark=mat(dog?0x542a20:0x555460),light=mat(dog?0xe0ad74:0xfff0d7)
  const cloth=coat,black=mat(0x151519),iris=mat(0xffcc66,0xff740a)
  function joint(parent:T.Object3D,x:number,y:number,z=0){
    const bone=new T.Bone();parent.add(bone);bone.position.set(x,y,z);return bone
  }
  function shape(p:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,g:T.BufferGeometry=new T.DodecahedronGeometry(1)){
    const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=true;return o
  }
  const body=joint(group,0,.87),head=joint(body,0,.8,.05)
  shape(body,cloth,0,.26,0,dog?.37:.294,.49,.224)
  shape(body,cloth,0,.03,0,.29,.23,.197)
  shape(body,light,0,.325,.105,.211,.339,.15)
  shape(head,coat,0,0,0,.314,dog?.326:.298,.284)
  if(dog)shape(head,light,0,.083,.237,.066,.187,.055)
  const arms:T.Bone[]=[],legs:T.Bone[]=[],elbows:T.Bone[]=[],knees:T.Bone[]=[],ears:T.Bone[]=[]
  for(const s of [-1,1]){
    const ear=joint(head,s*.205,.164)
    ears.push(ear)
    if(dog){
      shape(ear,coat,0,.112,0,.182,.412,.092,new T.ConeGeometry(1,1,6))
      shape(ear,mat(0xc78271),0,.117,.045,.125,.301,.067,new T.ConeGeometry(1,1,6))
    }else{
      shape(ear,coat,0,.068,0,.146,.324,.136,new T.ConeGeometry(1,1,4))
      shape(ear,mat(0xab696d),0,.068,.063,.078,.215,.067,new T.ConeGeometry(1,1,4))
    }
    shape(head,dark,.124*s,.042,.212,.118,.098,.064)
    shape(head,iris,.119*s,.037,.27,dog?.075:.055,dog?.074:.052,.025)
    shape(head,black,.119*s,.037,.294,dog?.046:.012,dog?.052:.041,.013)
    shape(head,coat,.126*s,.119,.245,.13,.04,.05).rotation.z=s*.31
    shape(head,light,.074*s,-.091,.262,.111,.098,dog?.097:.077)
    if(!dog)for(const i of [-1,0,1])shape(head,dark,.227*s,-.088+i*.025,.309,.255,.006,.007,new T.BoxGeometry()).rotation.z=i*s*.19
    const arm=joint(body,s*(dog?.314:.263),.465)
    const elbow=joint(arm,0,-.331)
    arms.push(arm);elbows.push(elbow)
    shape(arm,cloth,0,-.123,0,.137,.232,.145)
    shape(elbow,coat,0,-.125,0,.103,.219,.106)
    shape(elbow,dark,0,-.225,0,.112,.065,.114)
    shape(elbow,light,0,-.321,.027,.105,.127,.106)
    for(let i=-1;i<=1;i++)shape(elbow,light,i*.057,-.39,.071,.043,.07,.058)
    const leg=joint(group,s*.148,.824),knee=joint(leg,0,-.365)
    legs.push(leg);knees.push(knee)
    shape(leg,cloth,0,-.16,0,.143,.263,.155)
    shape(knee,coat,0,-.163,0,.107,.232,.114)
    shape(knee,dark,0,-.342,.04,.132,.122,.193)
    for(let i=-1;i<=1;i++)shape(knee,light,i*.068,-.38,.171,.053,.065,.082)
  }
  shape(head,black,0,-.044,dog?.351:.334,.072,.054,.047)
  const tail=joint(body,0,.08,-.14)
  shape(tail,coat,0,.102,-.237,.072,.074,dog?.26:.397).rotation.x=.38
  function pose(t:number,travel:number,moving:boolean,chasing:boolean,searching:boolean){
    const phase=travel*(dog?4.7:5.3),step=moving?Math.sin(phase):0
    body.position.y=.87+.012*Math.sin(3*t)+.028*Math.abs(step)
    body.rotation.x=chasing?.2:.04;body.rotation.y=.12*step
    head.rotation.x=-body.rotation.x+.045*Math.cos(t*2)
    head.rotation.y=(searching?.5:.086)*Math.sin(t*(searching?4:1.55))
    tail.rotation.y=Math.sin(t*4)*.43
    for(let i=0;i<2;i++){
      const side=i?1:-1
      legs[i].rotation.x=side*step*(chasing?.67:.43)
      knees[i].rotation.x=moving?.57*Math.max(0,side*Math.cos(phase)):0
      arms[i].rotation.z=side*(chasing?.35:.18)
      arms[i].rotation.x=-side*step*.51-(chasing?.62:0)
      elbows[i].rotation.x=-.24-(chasing?.48:0)+.08*Math.sin(t*3+i)
      ears[i].rotation.z=side*(dog?-.59:-.31)+.085*step
    }
  }
  pose(0,0,false,false,false)
  const height=dog?2.16:1.98
  group.scale.setScalar(height/new T.Box3().setFromObject(group).getSize(new T.Vector3()).y)
  return {group,head,arms,legs,height,pose}
}
