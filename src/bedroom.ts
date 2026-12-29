import * as T from 'three'
import {Blocks,random} from './blocks'
import {porch} from './porch'
import {banner} from './signs'
import {places} from './locations'
import {actionPose,choosing,encounter as game} from './encounter'
import {clamp,smooth,windowAt} from './story'
const navy='#221c3c',ink='#14132e',cedar='#854248',red='#fd4759',honey='#ffbb59',cream='#fff3c6',mint='#5ae4c1'
const base=new T.Vector3(places.bedroom,.829,-24.586)
const pi=Math.PI,mix=T.MathUtils.lerp

function cabin(root:T.Group){
 const shell=new Blocks(root),b=shell.box,n=shell.neon
 b(0,-1.46,-4.11,12.14,2.885,10.707,navy)
 for(let j=0;j<25;j++)b(0,-.037,.676-j*.412,11.97,.076,.4,j%2?'#a45a4c':'#b26751')
 const doors:T.Group[]=[],back:T.Group[]=[]
 for(const k of [-1,1]){
   b(k*3.805,2.402,0,4.461,4.833,.266,cedar)
   b(k*5.979,2.42,-4.397,.262,4.88,8.844,'#663755')
   for(let j=0;j<17;j++){
     b(k*3.852,.133+j*.279,.141,4.322,.262,.133,j%3?'#39536c':'#354565')
     b(k*5.82,.137+j*.279,-4.294,.19,.258,8.403,j%3?'#64436a':'#563d64')
   }
   b(3.951*k,2.38,-8.771,4.22,4.82,.325,'#64456a')
   for(const z of [0,-8.492]){
     b(k*1.726,1.761,z,.234,3.592,.736,'#502942')
     b(0,4.15,z,3.761,1.47,.326,cedar)
     n(k*1.726,1.791,z+.38,.045,3.556,.081,honey)
     const d=new Blocks()
     d.box(0,1.779,0,1.701,3.567,.177,'#0d575e')
     for(let j=0;j<5;j++)d.box(j*.328-.658,1.788,.09,.312,3.377,.079,j%2?'#177579':'#17646e')
     d.box(0,2.154,.121,1.311,1.571,.118,ink)
     for(let j=0;j<4;j++)d.neon((j%2-.5)*.571,1.801+Math.floor(j/2)*.711,.192,.504,.629,.06,z?'#5da5b9':'#ffbd68')
     d.box(-k*.624,1.084,.222,.124,.39,.201,honey)
     root.add(d.finish());(z?back:doors).push(d.group)
   }
   for(let j=0;j<7;j++)b(k*5.949,2.25,-.827-j*1.27,.344,4.67,.179,navy)
 }
 // Bed, blanket and nightstand.
 b(4.271,.272,-5.663,2.744,.521,4.446,cedar)
 b(4.271,.703,-5.663,2.658,.477,4.341,cream)
 b(4.271,1.007,-7.311,1.837,.246,.816,'#fffbee')
 b(4.271,.829,-5.092,2.688,.392,3.305,'#376d9b')
 for(let j=0;j<6;j++)b(4.27,1.033,-6.482+j*.494,2.697,.014,.116,mint)
 b(4.27,1.121,-7.861,2.81,1.827,.143,cedar)
 b(2.472,.514,-7.379,.933,1.035,.979,cedar)
 b(2.469,1.33,-7.397,.089,.658,.076,honey)
 n(2.469,1.78,-7.397,.597,.571,.596,'#ffc675')
 for(let j=0;j<7;j++){
   b(0,.007+j*.001,-4.783,5.97-j*.215,.008,4.446-j*.185,[navy,honey,red,navy,'#b55251','#ef9063','#813f61'][j])
 }
 // Writing desk under a shelf of books and a framed print.
 for(let i=0;i<4;i++){
   const y=.511+i*.862
   b(-3.919,y,-8.117,3.756,.117,.75,cedar)
   for(let j=0;j<16;j++){
     const h=.463+.203*Math.sin(j*3.71+i*1.22)
     b(-5.464+j*.209,y+h/2+.059,-8.086,.182,h,.398,[cream,'#819ee6',mint,red,honey,'#377690'][(j+i)%6])
     b(-5.464+j*.209,y+.148,-7.879,.162,.032,.034,'#f9d689')
   }
 }
 b(-3.898,3.884,-8.482,2.945,1.304,.181,navy)
 banner(root,-3.898,3.89,-8.369,2.739,.879,'PEUREULAK',honey,navy)
 b(-1.686,.703,-4.199,2.287,.127,.962,'#e79353')
 b(-1.686,.642,-4.199,2.287,.092,.999,cedar)
 for(const k of [-1,1])b(-1.686+k*.94,.311,-4.199,.156,.621,.735,cedar)
 b(-1.46,.335,-4.994,.834,.219,.713,cedar)
 b(-1.46,.817,-5.388,.798,1.033,.112,navy)
 b(-1.46,.151,-4.994,.438,.319,.468,navy)
 b(-2.457,.814,-4.281,.434,.084,.39,navy)
 b(-2.457,1.167,-4.281,.061,.679,.062,navy)
 b(-2.358,1.465,-4.281,.378,.062,.062,honey,0,-.31)
 b(-2.197,1.393,-4.281,.443,.298,.441,'#167378')
 n(-2.197,1.236,-4.281,.369,.043,.376,'#ffdf7c')
 for(let j=0;j<3;j++)b(-.824,.812+j*.088,-4.117,.411,.084,.544,[mint,red,honey][j],-.119*j)
 const sheet=new Blocks()
 sheet.box(0,0,0,.581,.021,.491,'#fff1cf')
 sheet.box(0,.015,-.146,.457,.008,.063,navy)
 for(let i=0;i<4;i++)sheet.box(0,.014,-.034+i*.059,.402,.006,.023,'#9b7462')
 root.add(sheet.finish())
 shell.finish()
 return (open:number,exit:number,hide:number)=>{
   doors.forEach((d,i)=>d.position.set((i?1:-1)*(.848+1.65*open),0,.001))
   back.forEach((d,i)=>d.position.set((i?1:-1)*(.848+1.713*exit),0,-8.383))
   sheet.group.position.set(-1.482,.788,-4.413-hide*.34)
   sheet.group.scale.setScalar(1-hide)
 }
}

export function bedroom(scene:T.Scene){
 const root=new T.Group();root.position.copy(base);scene.add(root)
 const updateRoom=cabin(root),lightPorch=porch(root),rng=random(81)
 const hands=[-1,1].map(k=>{
   const glove=new Blocks()
   glove.box(0,0,0,.438,.455,.509,red)
   glove.box(0,.147,-.04,.367,.226,.469,'#ff7759')
   glove.box(-k*.197,-.061,-.067,.204,.262,.301,'#c6274b')
   glove.box(0,-.131,.194,.371,.176,.34,'#a71a46')
   glove.box(0,-.12,.33,.413,.326,.19,cream)
   glove.box(0,-.145,.547,.315,.309,.357,'#ab603b')
   scene.add(glove.finish());return glove.group
 })
 const bursts=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),76)
 bursts.frustumCulled=false;root.add(bursts)
 const drops=Array.from({length:76},(_,i)=>{
   bursts.setColorAt(i,new T.Color(i<56?[cream,'#7ffffe','#49dafa'][i%3]:i%2?honey:cream))
   return [rng()*pi*2,.42+rng()*1.66,rng()]
 })
 const temp=new T.Object3D(),p=new T.Vector3(),cam=new T.Vector3(),look=new T.Vector3()
 const door=document.getElementById('cv-hit')
 return {
  project(camera:T.Camera,time:number){
   if(!door)return
   door.hidden=time<32.025||time>32.423
   if(door.hidden)return
   const a=p.set(-1.664,3.587,.32).add(base).project(camera)
   const b=cam.set(1.664,0,.32).add(base).project(camera)
   door.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
  },
  update(time:number,t:number,ratio:number,hero:T.Vector3,eye:T.Vector3,aim:T.Vector3){
   root.visible=time>30.81&&time<34.81
   if(root.visible)lightPorch(t)
   const blend=windowAt(time,31.981,32.149,34.165,34.267)
   hands.forEach(h=>h.visible=false)
   if(!blend){if(root.visible)updateRoom(0,0,0);return}
   const returning=time>33.55,at=returning?32.549-(time-33.55)*.649:time
   const u=clamp((at-32.165)/.62)
   const {boxing,ko,air,block,jab,lift,flight,hit,fall}=actionPose()
   const engaged=choosing(time)&&game.mode!=='secret'
   const play=engaged?smooth(0,.316,game.age):0
   const open=smooth(.104,.34,u),walk=smooth(.204,.718,u),sit=smooth(.862,1,u)
   const notice=returning?0:smooth(32.901,33.017,time)
   const hide=returning?0:smooth(33.004,33.113,time)
   const stand=returning?1:smooth(33.034,33.195,time)
   const standUp=stand*(1-smooth(33.586,33.892,time))
   const seat=sit*(1-standUp)
   const writing=returning?0:windowAt(time,32.738,32.805,32.937,33.015)
   const shy=hide*(1-play),caught=notice*(1-play)
   const fight=boxing||ko||game.mode==='lost'
   const q=air?clamp((game.age-1.064)/1.31):0
   const splash=air?windowAt(game.age,2.353,2.462,2.706,3.364):0
   const toss=air?windowAt(game.age,.914,1.538,2.361,2.731):0
   const down=air?smooth(2.36,2.72,game.age):0
   const sway=boxing?.273*Math.sin(game.age*3.21):0
   const x=(returning?.036:-1.46*smooth(.702,.888,u)+1.496*standUp)+sway-.154*game.side*hit
   const bob=air?smooth(2.69,3.489,game.age):0
   const y=.037+.961*lift+4*q*(1-q)*1.307-3.178*q-1.476*down+bob*(.842+.055*Math.cos(t*2.66))
   const z=4.314-2.683*smooth(0,.198,u)-6.615*walk+(returning?.637*walk:1.159*smooth(.875,1,standUp))+.162*jab-.205*hit+.36*lift-10.144*q
   hero.lerp(p.set(x,y,z).add(base),blend)
   updateRoom(open,air?smooth(.74,1.216,game.age):0,hide)
   const portrait=ratio<1.12
   const travel=smooth(.328,.855,u),through=smooth(.046,.343,u)
   const frame=portrait?Math.max(12.36,8.624/ratio):12.668
   cam.set(-.28+through*.28-travel*(portrait?.849:.454),mix(3.227,1.896,through)+travel*.178,mix(frame,6.498,through)-travel*(portrait?6.401:7.227))
   look.set(returning?0:-1.419*smooth(.582,.908,u),mix(2.898,1.229,through)+.004*travel,mix(.327,z-.17,through))
   cam.lerp(p.set(.128,1.477,portrait?1.243:.432),standUp)
   look.lerp(p.set(0,.917,-3.825),standUp)
   if(fight){
     const zoom=ko?1:play
     const shake=Math.max(hit,game.age-game.damage<.21?1:0)*.028
     cam.lerp(p.set(.054*Math.sin(t*2)+shake*Math.sin(t*67),1.365+.265*fall,portrait?.71:-.237),zoom)
     look.lerp(p.set(0,1.035-.492*fall,-3.825),zoom)
   }
   if(air){
     const chase=smooth(1.166,2.652,game.age)
     cam.lerp(p.set(.185,1.72+lift*.819-.742*flight, (portrait?1.287:.427)-10.531*chase),play)
     look.lerp(p.set(-.276*toss,Math.max(-1.335,y+1.096-.613*toss),z),play)
   }
   aim.lerp(look.add(base),blend);eye.lerp(cam.add(base),blend)
   const punch=boxing?windowAt(game.age-game.last,0,.076,.104,.284):0
   hands.forEach((glove,i)=>{
     const k=i?1:-1
     const strike=game.side===k?punch:0
     const raise=air?windowAt(game.age,0,.246,1.108,1.523):0
     glove.visible=boxing||raise>.01
     if(!glove.visible)return
     const width=portrait?Math.min(.255,ratio*.572):.625
     glove.position.set(k*mix(width,.089,strike)+sway*strike,.825+strike*.615+lift*.627+.047*Math.sin(game.age*5+i),mix(cam.z-base.z-1.681,z+.551,strike)).add(base)
     if(air)glove.position.set(k*.407,y+.623,z+.252).add(base)
     glove.rotation.set(-.38+.395*strike,-k*.276,k*.186)
     glove.scale.setScalar(air?raise:play*(portrait?.722:1))
   })
   bursts.visible=!!(splash||hit||fall)
   if(bursts.visible){
     drops.forEach(([a,r,v],i)=>{
       const drop=i<56,age=game.age-2.351
       const spin=game.age*3+i*2.399
       const radius=drop?age*r:hit?1-hit*.71:.533
       const size=drop?splash*(.041+.116*v):(hit+fall)*(.035+.058*v)
       if(drop)temp.position.set(Math.sin(a)*radius*1.58,-1.616+Math.max(0,age*(3.6+r)-5.3*age*age),-13.3+Math.cos(a)*radius)
       else temp.position.set(x+Math.cos(spin)*radius,1.467-.762*fall+Math.sin(spin)*(hit?.574:.137),z+.499+.691*fall)
       temp.scale.set(size,size*(drop?1.451:1),size);temp.rotation.z=spin;temp.updateMatrix();bursts.setMatrixAt(i,temp.matrix)
     })
     bursts.instanceMatrix.needsUpdate=true
   }
   const facing=returning?0:pi*(1-smooth(.632,.855,u))-.897*windowAt(u,.545,.613,.738,.856)
   return {blend,seat,writing,shy,caught,facing,boxing,ko,hit,block,jab,fall,lift,toss,
     throwing:air,inside:u>.49&&!air}
  }
 }
}
export type VisitCV=NonNullable<ReturnType<ReturnType<typeof bedroom>['update']>>
