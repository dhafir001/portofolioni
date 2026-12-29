import * as T from 'three'
import {Blocks} from './blocks'
import {createPaper} from './paper'
import {clamp,smooth,windowAt} from './story'
import type {Swimming} from './swim'
import type {Screening} from './cinema'
import type {SiteVisit} from './stadium'
import type {VisitCV} from './bedroom'
import {encounter as game} from './encounter'
import type {Computing} from './lab'
import type {Survey} from './school'
import {onSteps,type Ceremony} from './campus'
import {regalia} from './regalia'

export function traveller(scene:T.Scene){
 const person=new T.Group(),torso=new T.Group()
 const pelvis=new T.Group(),skeleton=new T.Group()
 person.add(pelvis);pelvis.add(skeleton);skeleton.add(torso);scene.add(person)
 skeleton.position.y=-.56;pelvis.position.y=.56
 const suit='#28284e',hair='#21192e',skin='#ffb076',white='#fff2df',red='#ff3547',gold='#ffac44'
 const body=new Blocks(torso),b=body.box
 b(0,.78,0,.56,.61,.36,suit)
 b(0,.805,.183,.21,.44,.036,white)
 for(const s of [-1,1]){
   b(s*.214,.8,.19,.16,.58,.075,'#39416f')
   b(s*.139,.79,.238,.028,.46,.024,'#9797bf')
   b(s*.212,.83,.241,.052,.37,.03,'#a4573b')
   b(s*.213,.73,.26,.06,.056,.025,gold)
 }
 const bag=new Blocks()
 bag.box(0,.85,-.236,.54,.56,.29,'#9c493d')
 bag.box(0,.87,-.397,.45,.3,.044,'#cf6844')
 bag.box(0,.93,-.424,.07,.12,.039,gold)
 bag.box(0,.69,-.419,.36,.075,.048,'#673249')
 const pack=bag.finish();torso.add(pack)
 const collar=new Blocks()
 collar.box(0,1.086,0,.75,.175,.55,red)
 collar.box(.05,1.15,0,.71,.105,.61,'#ff673c')
 collar.box(-.04,1.016,.02,.59,.081,.59,'#bb203d')
 torso.add(collar.finish())
 body.finish()
 const head=new Blocks(),h=head.box
 const face=head.group
 torso.add(face);face.position.y=1.487
 h(0,.015,0,.78,.643,.631,skin)
 h(0,-.282,.012,.669,.093,.548,skin)
 h(0,.236,-.046,.922,.432,.761,hair)
 h(0,.033,-.19,.87,.46,.4,hair)
 h(.01,.445,-.048,.74,.095,.61,hair)
 for(let j=-4;j<=4;j++){
  const y=.227+Math.cos(j*1.21)*.041
  h(j*.096,y,.342,.104,.17+Math.sin(j*1.55)*.118,.123,hair)
  h(j*.096,.392+Math.cos(j)*.049,.237,.11,.118,.25,j%3?'#362540':hair)
 }
 h(-.176,.477,.102,.291,.122,.39,hair,0,.19)
 h(-.293,.347,.38,.19,.051,.033,'#58405a')
 h(.192,.32,.41,.113,.034,.019,'#553351')
 h(-.027,-.22,.334,.121,.024,.017,'#822f42')
 h(.05,-.201,.331,.044,.027,.017,'#822f42')
 for(let j=0;j<6;j++){
    h(.14+.054*j,.445-.018*j,.28,.093,.069,.116,j<4?'#583555':'#c97257',0,-.12)
    h(-.3-j*.024,.37-.052*j,.185,.105,.109,.27,'#392039')
 }
 h(.078,.49,-.254,.183,.09,.196,hair,.21,.18)
 h(-.207,.472,-.214,.261,.106,.193,hair,.16,-.28)
 h(.3,.49,.048,.109,.054,.256,'#fcab67')
 const eyes=new Blocks()
 for(const s of [-1,1]){
   h(s*.407,-.103,.01,.111,.175,.168,skin)
   h(s*.397,.03,.131,.077,.282,.292,hair)
   h(s*.204,.056,.33,.159,.027,.03,hair,0,s*.091)
   h(s*.244,-.141,.33,.106,.038,.023,'#ef805e')
   eyes.box(s*.19,0,.335,.152,.122,.028,white)
   eyes.box(s*.174,0,.353,.095,.145,.024,'#26152e')
   eyes.neon(s*.172-.015,.032,.369,.03,.036,.01,'#fff9e3')
 }
 const surprise=new Blocks(),sweat=new Blocks(),sleep=new Blocks(),boxingGloves:T.Group[]=[]
 for(const s of [-1,1]){
   surprise.box(s*.195,.079,.366,.182,.041,.029,hair,0,s*.438)
   for(const angle of [-.78,.78])sleep.box(s*.19,-.063,.372,.166,.038,.026,hair,0,angle)
 }
 surprise.box(0,-.218,.361,.136,.093,.026,'#56203b')
 surprise.neon(0,-.245,.379,.09,.032,.018,'#ff8374')
 sweat.neon(.354,.019,.378,.055,.137,.039,'#78f6ff')
 sweat.neon(.354,-.019,.382,.094,.081,.045,'#78f6ff')
 face.add(surprise.finish(),sweat.finish(),sleep.finish())
 const secret=new Blocks()
 secret.box(0,0,0,.665,.472,.052,'#f69649')
 secret.box(0,.03,.038,.598,.4,.029,'#fff4d2')
 secret.box(0,-.013,.072,.677,.341,.027,'#e27042')
 secret.box(0,-.033,.095,.124,.124,.033,'#ae2c40',0,.785)
 secret.neon(0,-.033,.113,.056,.056,.028,'#fff5bc',0,.785)
 torso.add(secret.finish())
 const lids=eyes.finish()
 lids.position.y=-.063;face.add(lids);head.finish()
 // Hard hat sits on the head joint, vest and clipboard on the upper body.
 const hat=new Blocks(),jacket=new Blocks(),clip=new Blocks()
 hat.box(0,.308,.041,1.116,.081,1.041,'#ff9217')
 hat.box(0,.352,.041,1.122,.064,1.041,'#ffeb53')
 hat.box(0,.478,0,1.015,.239,.911,'#ffbc1c')
 hat.box(0,.625,0,.838,.105,.786,'#ffd031')
 hat.box(0,.689,0,.6,.067,.667,'#ffdd44')
 for(const i of [-.235,0,.235])hat.box(i,.69,0,.079,.12,.723,'#fff062')
 hat.box(0,.493,.464,.212,.213,.03,'#148779')
 hat.neon(0,.493,.482,.051,.158,.016,white)
 hat.neon(0,.493,.482,.16,.05,.017,white)
 for(const s of [-1,1]){
   jacket.box(0,0,s*.26,.602,.559,.066,'#ff6818')
   jacket.box(0,-.146,s*.305,.62,.119,.025,'#fcf83d')
   jacket.neon(0,-.146,s*.325,.612,.05,.016,'#edfcff')
   for(const k of [-1,1]){
    jacket.box(k*.185,.108,s*.302,.115,.386,.03,'#e2ff4a')
    jacket.neon(k*.185,.108,s*.324,.056,.39,.016,'#f7fffa')
   }
 }
 jacket.box(0,0,.314,.04,.557,.018,'#45263a')
 jacket.box(-.181,.045,.342,.158,.123,.024,'#113657')
 jacket.neon(-.181,.05,.359,.12,.061,.018,'#83f5e9')
 jacket.box(0,.332,0,.59,.178,.459,suit)
 clip.box(0,0,0,.55,.491,.036,'#804735')
 clip.box(0,0,-.028,.49,.438,.026,white)
 clip.box(0,.225,0,.254,.085,.135,'#9eaed5')
 for(let i=0;i<4;i++)clip.box(.037,.122-i*.072,-.051,.31,.016,.024,suit)
 const helmet=hat.finish(),vest=jacket.finish(),notes=clip.finish()
 const stylus=new Blocks()
 stylus.box(0,.026,0,.041,.313,.042,'#ffbc16')
 stylus.box(0,.199,0,.051,.043,.05,'#ff5550')
 stylus.box(0,-.148,0,.024,.046,.024,'#36233f')
 const pen=stylus.finish()
 face.add(helmet);torso.add(vest,notes)
 const graduate=regalia(scene,torso,face)
 // Each chain is fitted to its planted foot or its target hand.
 const V=T.Vector3
 const axis=new V(0,1,0),down=new V(0,-1,0)
 const a=new V(),bent=new V(),joint=new V(),delta=new V()
 function link(mesh:T.Group,start:T.Vector3,end:T.Vector3){
   delta.subVectors(end,start)
   mesh.position.copy(start)
   mesh.scale.y=Math.max(.02,delta.length())
   mesh.quaternion.setFromUnitVectors(down,delta.normalize())
 }
 function solve(upper:T.Group,lower:T.Group,root:T.Vector3,tip:T.Vector3,pole:T.Vector3,len:number){
   a.subVectors(tip,root)
   const d=a.length();a.normalize()
   bent.copy(pole).addScaledVector(a,-a.dot(pole)).normalize()
   joint.lerpVectors(root,tip,.5).addScaledVector(bent,Math.sqrt(Math.max(.00032,len*len-d*d*.25)))
   link(upper,root,joint);link(lower,joint,tip)
 }
 const limbs=[-1,1].map(s=>{
   function bone(size:number,tint:string,flag=false){
     const seg=new Blocks()
     seg.box(0,-.5,0,size,1.18,size,tint)
     if(flag){
       seg.box(s*size*.51,-.42,0,.012,.19,.148,red)
       seg.box(s*size*.51,-.61,0,.012,.19,.148,white)
     }
     return seg.finish()
   }
   const thigh=bone(.216,'#2e294b'),shin=bone(.19,'#26213e')
   const sleeve=bone(.202,'#393c67',s===1),cuff=bone(.177,suit)
   const academic=bone(.221,'#24203c'),wide=bone(.248,'#191831')
   const piping=new Blocks(wide)
   piping.box(0,-.782,0,.254,.138,.254,'#078c92')
   piping.box(0,-.93,0,.254,.078,.254,'#ffbf42')
   piping.finish();torso.add(academic,wide)
   const shoe=new Blocks()
   shoe.box(0,.01,.03,.224,.132,.313,'#492b40')
   shoe.box(0,-.052,.033,.239,.054,.337,white)
   shoe.box(0,.071,.09,.208,.052,.13,'#a54e42')
   shoe.box(0,.057,.18,.128,.047,.029,gold)
   const foot=shoe.finish()
   const palm=new Blocks()
   palm.box(0,0,0,.161,.159,.165,skin)
   palm.box(-s*.074,.042,.049,.089,.08,.111,'#ffca8a')
   for(let i=0;i<3;i++)palm.box(.031*s,i*.046-.047,.088,.114,.042,.039,i===0?'#d7744c':'#ffbd86')
   const hand=palm.finish()
   const glove=new Blocks()
   glove.box(0,.024,.03,.286,.314,.291,'#1a57ae')
   glove.box(0,.054,.125,.276,.218,.143,'#4abafb')
   glove.box(-s*.123,.014,.046,.114,.147,.199,'#275aca')
   glove.box(0,-.118,-.051,.226,.096,.229,'#fff7dd')
   boxingGloves.push(glove.finish());hand.add(glove.group)
   torso.add(hand,sleeve,cuff);skeleton.add(thigh,shin,foot)
   return {s,thigh,shin,sleeve,cuff,academic,wide,foot,hand,hip:new V(),shoulder:new V(),pole:new V(),target:new V()}
 })
 const tails=Array.from({length:19},(_,i)=>{
   const seg=new Blocks()
   seg.box(0,0,0,.097,.158-i*.002,.063,i===16?'#ffb853':red)
   seg.box(0,-.062,0,.1,.043,.068,'#b9193b')
   const obj=seg.finish();torso.add(obj);return obj
 })
 limbs[1].hand.add(pen)
 pen.position.set(.019,.059,.102);pen.rotation.set(-.394,.043,-.421)
 const machine=new Blocks()
 machine.box(0,0,0,.46,.37,.316,white)
 machine.box(0,0,.14,.41,.273,.108,'#1d1a3c')
 machine.box(0,.21,0,.035,.155,.036,hair)
 machine.neon(0,.313,0,.078,.075,.078,gold)
 for(const s of [-1,1]){
   machine.neon(s*.085,.017,.201,.054,.117,.024,'#4cffff')
   machine.box(s*.256,0,0,.088,.183,.193,gold)
 }
 machine.neon(0,-.209,0,.198,.097,.174,'#23faff')
 const drone=machine.finish();scene.add(drone)
 const shadow=new T.Mesh(new T.CircleGeometry(.49,12),new T.MeshBasicMaterial({transparent:true,opacity:.48,color:0x221335,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.scale.y=.66;scene.add(shadow)
 const {paper,fold}=createPaper();torso.add(paper)

 const scarf=new V(),prev=new V(),target=new V()
 const mix=T.MathUtils.lerp
 let facing=0,spin=0,scarfYaw=0
 return (pos:T.Vector3,heading:number,amount:number,phase:number,t:number,time:number,dt:number,narrow:boolean,
         jump:number,bend:number,swim:Swimming,wallLook:number,lookX:number,reset:boolean,reach:number,inside:number,film?:Screening,work?:SiteVisit,ceremony?:Ceremony,study?:Survey,pc?:Computing,cv?:VisitCV)=>{
   const gear=work?.gear??study?.gear??0,don=work?.don??0,check=work?.check??study?.check??0
   const writing=study?.writing??0
   const write=cv?.writing??0,shy=cv?.shy??0,fall=cv?.fall??0
   pen.visible=check>.35||write>.15
   surprise.group.visible=!!cv&&!cv.ko&&(cv.caught>.46||cv.throwing||cv.hit>.18)
   sweat.group.visible=surprise.group.visible
   sweat.group.position.y=-.09+.067*Math.sin(t*4)
   sleep.group.visible=!!cv&&cv.ko
   secret.group.visible=shy>.01
   secret.group.position.set(.09,1.048-.316*shy,.478-.909*smooth(.366,.969,shy))
   secret.group.rotation.set(.4-.4*shy,0,-.095)
   secret.group.scale.setScalar(shy)
   for(const glove of boxingGloves)glove.visible=!!cv&&(cv.boxing||cv.ko)
   const dress=ceremony?.dress??0,formal=dress>.018
   const suited=gear>.015||formal
   const liftHat=study?0:smooth(.27,.96,gear)
   helmet.visible=liftHat>0
   helmet.position.y=(1-liftHat)*.447
   helmet.rotation.z=(1-liftHat)*.163
   helmet.scale.setScalar(Math.min(1,liftHat*1.85))
   vest.visible=gear>.015
   vest.position.y=.779
   vest.scale.y=smooth(0,.47,gear)
   pack.visible=collar.group.visible=!suited
   notes.visible=check>0
   notes.scale.setScalar(check*(study?1.259:1))
   notes.rotation.set(.93+.422*writing,0,-.076)
   notes.position.set(-.097,.85+.08*check,.502)
   const sit=cv?.seat??pc?.sit??film?.sit??0,transaction=film?Math.max(film.pay,film.take):0
   const open=windowAt(time,3.39,3.92,5.41,5.91)
   const squeeze=windowAt(time,3.92,4.31,4.43,4.98)
   const lift=windowAt(time,4.4,5.03,5.39,5.84)
   const still=(1-amount)*(1-open)*(swim?0:1)*(1-sit)*(1-transaction)
   const alert=windowAt(t%8.9,2.1,2.5,3.6,4.1)*still*(1-dress)
   const goodbye=smooth(35.032,35.157,time)
   const wave=Math.max(goodbye*(.71+.29*Math.cos(t*1.64)),windowAt(t%10.7,5.62,6.1,7.48,7.96)*still*(1-gear)*(1-dress))
   const presenting=wallLook*still*(1-wave)*(.61+.32*Math.sin(t*1.84))
   const walk=amount*(1-open)*(1-sit)
   const gap=Math.atan2(Math.sin(heading-facing),Math.cos(heading-facing))
   const speed=1-Math.exp(-dt*(swim?14:10))
   facing+=gap*(reset?1:speed)
   spin+=(gap-spin)*(1-Math.exp(-dt*6))
   person.position.copy(pos);person.rotation.y=facing
   person.position.y+=jump*.98+fall*.338
   person.rotation.x=-fall*1.52+(cv?.toss??0)*1.09
   person.rotation.z=(cv?.hit??0)*game.side*.235+(cv?.toss??0)*.14
   const wet=swim?.wet??0,stroke=swim?.stroke??0,paddle=swim?.paddle??0
   const climbing=swim?.climbPose??0,climb=swim?.climb??0
   const curl=swim?.sit??0
   const compress=bend+(swim?.compress??0)
   const breath=Math.sin(t*2.52)
   const bob=walk*(.032*Math.cos(phase*2)-.008)-.139*compress-.063*sit
   const lean=walk*.115+.29*compress+jump*.15+reach*.15+.122*transaction+.247*Math.sin(sit*Math.PI)+sit*(pc?.047:-.043)+.158*(ceremony?.bow??0)
   pelvis.position.set(.026*Math.sin(phase)*walk+.022*still*Math.sin(t*1.55),.56+bob,0)
   pelvis.rotation.set((swim?.pitch??0)+lean,0,paddle*.155*Math.cos(stroke))
   torso.position.set(.016*breath*still,.017*breath*(1-walk),0)
   torso.rotation.set(-.024*breath+climbing*.32,-Math.sin(phase)*.19*walk+.086*still*Math.sin(t*1.43),-.05*Math.sin(phase)*walk-.063*spin)
   pack.position.y=.036*Math.cos(phase*2-.85)*walk+.009*breath
   pack.scale.z=1-.73*sit
   pack.rotation.x=.07*jump-.042*walk*Math.cos(phase*2)
   face.rotation.y=(Math.sin(t*.91)*.147+.58*alert+.41*lookX)*still+.27*presenting+.24*spin*(1-sit)*(1-open)-.37*paddle*Math.sin(stroke)
   face.rotation.z=-.067*breath*still+.12*alert-.039*walk*Math.sin(phase)
   face.rotation.x=.047*Math.sin(t*1.77)+squeeze*.27-.065*walk-.22*alert-.94*wet-.21*climbing-.15*jump-.21*sit+.18*transaction
   face.rotation.y+=sit*.146*Math.sin(t*.92)
   if(pc){
     face.rotation.x+=pc.sit*.078+pc.typing*(.259+.051*Math.sin(t*3.7))
     face.rotation.y-=pc.mouse*.105
   }
   if(cv){
     face.rotation.x+=write*.688+shy*.089-cv.hit*.274
     face.rotation.z+=shy*.104
     face.rotation.y+=shy*.29*Math.sin(t*7.61)-.127*write
     torso.rotation.y+=shy*.288
     torso.rotation.x+=write*.118-cv.hit*.179
     if(cv.boxing||cv.ko)torso.rotation.y+=game.side*(cv.hit*.329-cv.jab*.412)
   }
   face.rotation.x+=don*.132+check*(study?.066+writing*(.293+.062*breath):.307+.055*breath)
   if(study)face.rotation.y+=study.turn*(1-writing)*.319
   if(ceremony){
     face.rotation.y*=1-ceremony.accept
     face.rotation.x+=ceremony.bow*.215-ceremony.raise*.089+ceremony.adjust*.156
   }
   lids.scale.y=1-.93*Math.max(windowAt(t%4.18,3.89,3.95,4.01,4.1),squeeze,swim?.splash??0)
   lids.visible=!cv?.ko
   shadow.position.copy(pos);shadow.position.y+=.022;shadow.visible=!cv?.throwing&&(!swim||(swim.u<.115||swim.u>.91))
   shadow.scale.set(1-jump*.31,.68-jump*.2,1)
   const size=open*(.49-.32*squeeze+lift*.55)*(narrow?.91:1)
   paper.visible=open>.01
   paper.position.set(.2*(1-open),.84+lift*.435,.39+open*.12+lift*.13)
   paper.scale.setScalar(size);paper.rotation.set(-.48*(1-lift),.14*(1-lift),.024*Math.cos(t)-.052*(1-lift))
   fold(squeeze,lift,t)
   for(const {s,thigh,shin,sleeve,cuff,academic,wide,foot,hand,hip,shoulder,pole,target:v} of limbs){
     const f=((phase/(Math.PI*2)+(s<0?.5:0))%1+1)%1
     const swing=f<.5?0:Math.sin((f-.5)*Math.PI*2)
     const stride=(f<.5?.5-2*f:smooth(.5,1,f)-.5)*walk
     const tuck=jump*(s===1?.19:.1)+curl*.22
     // A linear stance followed by a curved recovery keeps the supporting sole still.
     hip.set(s*.141,.556,.019+stride*.055)
     foot.position.set(s*(.152+.016*still),.08-bob+.182*swing*walk+tuck,.49*stride+.17*jump*s+.164*curl)
     foot.position.x-=pelvis.position.x
     foot.position.lerp(target.set(s*(.155+.065*Math.sin(stroke)),.101+.145*s*Math.cos(stroke),s*.15*Math.sin(stroke)),wet)
     foot.position.lerp(target.set(s*.16,.24+.124*s*Math.sin(climb*10),.18),climbing)
     foot.position.lerp(target.set(s*.176,.236+.026*s*Math.cos(t*2),.356),sit)
     if(pc)foot.position.y-=.065*pc.sit
     if(ceremony?.climbing)onSteps(foot.position,s,ceremony,bob)
     foot.rotation.x=.43*swing*walk*Math.sin(f*6.28-3)+jump*.34+.78*wet
     if(ceremony?.climbing)foot.rotation.x*=1-ceremony.climbing
     foot.rotation.y=s*.056*(1-walk)
     solve(thigh,shin,hip,foot.position,pole.set(s*.24,.11,1),.271)
     shoulder.set(s*.344,.963,.01)
     const armSwing=-stride*.83
     v.set(s*(.405+.016*breath),.461+.11*Math.abs(armSwing)+.021*breath,.081+armSwing)
     v.lerp(target.set(s*.65,1.51+.05*Math.sin(t*7),.22),s===1?wave:0)
     if(s===1)v.x+=wave*.134*Math.sin(t*9.4)
     if(s===1)v.lerp(target.set(.78,1.21+.08*breath,.235),presenting)
     if(s===1)v.lerp(target.set(.74,1.52+.038*breath,-.2),inside*wallLook*still)
     v.lerp(target.set(s*.48,.64,-.33),compress)
     v.lerp(target.set(s*.676,1.31+s*.135,.14),jump)
     if(swim){
       const launch=windowAt(swim.u,.087,.153,.204,.26)
       v.lerp(target.set(s*(swim.second?.24:.21),swim.second?.42:1.52,swim.second?.33:.07),launch)
       // Alternating crawl. The elbow lifts in recovery, the leading arm reaches ahead.
       v.lerp(target.set(s*(.47+.148*Math.cos(stroke)),.98+s*.54*Math.sin(stroke),-.34*s*Math.cos(stroke)),wet)
       v.lerp(target.set(s*.49,1.29-climb*.69+.095*s*Math.cos(climb*9),.414),climbing)
     }
     v.lerp(target.set(s*size*.488,paper.position.y-size*.205,paper.position.z+.046),open)
     v.lerp(target.set(s*.23,1.04,.59),reach)
     if(film&&s===1){
       v.lerp(target.set(.472,1.16,.562),transaction)
       v.lerp(target.set(.671,1.449,.32),film.pass)
     }
     v.lerp(target.set(s*.437,.697,.201),sit)
     v.lerp(target.set(s*.529,1.69+.16*(1-liftHat),.222),don)
     if(s<0)v.lerp(target.set(-.357,.873,.471),check)
     else{
       v.lerp(target.set(.068+.12*Math.sin(t*7)*(study?writing:1),1.035+.029*Math.cos(t*11),.488),check)
       v.lerp(target.set(.784,1.36+.043*breath,-.196),work?.present??0)
     }
     if(pc){
       // Facing into the scene, local -X is the mouse hand.
       const m=s<0?pc.mouse:0,key=t*17.81+s*1.6
       const reach=mix(.195+.042*Math.sin(key*.41),.609,m)
       const tap=pc.typing*(.032*Math.sin(key)+.008*Math.sin(key*2))
       v.lerp(target.set(s*reach,.99+tap-.025*m,.466+.078*m+.032*Math.cos(key*.38)*pc.typing),pc.sit)
     }
     if(ceremony){
       const {adjust,accept,raise,carried}=ceremony
       v.lerp(target.set(s*.549,1.8+.161*(1-dress),.222),adjust)
       v.lerp(target.set(s*.222,.996,.566),accept)
       if(s===1){
         v.lerp(target.set(.466,.81,.424),carried)
         v.lerp(target.set(.687,1.473+.063*breath,.196),raise)
       }else v.lerp(target.set(-.634,.775+.06*breath,.109),raise)
     }
     if(cv){
       v.lerp(target.set(s*.171+(s>0?.119*Math.sin(t*8.384):0),s<0?.959:.989+.031*Math.sin(t*12),.502),write)
       v.lerp(target.set(s*.27,.788,-.364),shy)
       if(cv.boxing||cv.ko){
         const arm=s===game.side?cv.jab:0
         v.set(s*(.337-.177*cv.block-.222*arm),1.18+.09*s+.175*cv.block+.036*Math.sin(t*7+s),.482+.513*arm)
         v.lerp(target.set(s*.619,.478,0),fall)
       }
       v.lerp(target.set(s*.631,1.574+.183*Math.cos(t*14)*s,.078),cv.lift)
     }
     if(s===1)v.lerp(target.set(.637+.161*Math.sin(t*8.67),1.574+.089*Math.cos(t*8.67),.306),goodbye)
     hand.position.copy(v)
     hand.rotation.set(-.46*wet+(pc?.sit??0)*.42,-.18*s*wave,s*(.1+.22*jump))
     sleeve.visible=cuff.visible=!formal
     academic.visible=wide.visible=formal
     solve(formal?academic:sleeve,formal?wide:cuff,shoulder,v,pole.set(s*(.54+wet),-.75,-.82),.28)
   }
   graduate(ceremony,t,limbs[1].hand,walk)
   // Follow the previous segment so wind and turns propagate along the cloth.
   scarfYaw+=((walk+wet)*1.19-scarfYaw)*(1-Math.exp(-dt*6))
   prev.set(.23,1.087,-.201)
   tails.forEach((piece,i)=>{
     piece.visible=!suited
     if(suited)return
     const k=i/18
     const yaw=clamp(scarfYaw*.82)*1.52+.17*Math.sin(i*.39-t*4.1)+spin*k*.47
     const pitch=.31*Math.sin(i*.38-t*5.12)+.19*Math.cos(i*.19-t*3.62)+.092-.45*k*jump
     scarf.set(Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.sin(yaw)*Math.cos(pitch))
     scarf.lerp(target.set(.19,-.94,-.23),wet)
     scarf.lerp(target.set(.27,-.78,-.34),sit)
     piece.rotation.set(0,yaw,pitch,'YXZ')
     piece.rotation.z-=wet*1.29
     prev.addScaledVector(scarf,.068)
     piece.position.copy(prev)
   })
   drone.visible=(!cv||cv.blend<.78)&&open<.6&&sit<.95&&!suited&&(!pc||!pc.inside)
   const orbit=t*.75
   drone.position.set(pos.x+1.08+.24*Math.cos(orbit)+inside*(.31*wallLook-.21),pos.y+2.12-wallLook*(.72+inside*.47)+.154*Math.sin(t*2.55)+open,pos.z+.34*Math.sin(orbit)+inside*.09)
   drone.position.y=Math.max(.63,drone.position.y)
   drone.position.x-=goodbye*2.388
   drone.position.y-=goodbye*.232
   if(film){
    drone.position.y+=film.sit*1.24
    drone.position.x+=.62*windowAt(time,14.29,14.436,14.883,15.069)-.38*windowAt(time,15.08,15.134,15.412,15.521)
   }
   drone.rotation.set(.09+.081*Math.sin(t*2),-.48+.29*Math.sin(orbit),.14*Math.sin(t*2.1)-.21*walk)
 }
}


