import * as T from 'three'
import {Blocks,doorway,glows,random} from './blocks'
import {places} from './locations'
import {people} from './people'
import {sign,banner} from './signs'
import {beats,smooth,windowAt} from './story'
import unsam from '../assets/logo unsam.png'

const ink='#111637',navy='#192149',green='#145668',teal='#21babe',sky='#8efbe5'
const gold='#edaa40',pale='#ffe59b',ivory='#fff1cf',red='#ba2548',oak='#853d39'
const mix=T.MathUtils.lerp
const level=1.12
const tread=.393,firstEdge=7.204
export type Ceremony={
 blend:number,inside:boolean,facing:number,climbing:number,step:number,deck:number,leaving:boolean,dress:number,adjust:number,
 transfer:number,bow:number,accept:number,raise:number,carried:number,diploma:number,
 source:T.Vector3,screen?:T.Mesh<T.PlaneGeometry>
}

function campusGate(parent:T.Group,logo:T.Texture){
 const facade=new Blocks(parent),b=facade.box,n=facade.neon
 const doors:T.Group[]=[]
 const lights=glows(parent)
 // Covered portico, terracotta roofs and two rows of lit windows.
 b(0,-1.341,-.84,17.58,2.634,7.136,ink)
 b(0,-.17,2.701,17.64,.346,.16,oak)
 b(0,-.344,4.74,5.66,.64,5.756,'#613544')
 b(0,-.106,3.768,5.74,.24,7.837,'#ca915d')
 for(let j=0;j<15;j++){
   b(0,.007,.25+j*.468,5.63,.024,.456,j%2?'#dea76f':'#e6b880')
 }
 b(0,.028,3.42,2.117,.026,7.19,red)
 for(const s of [-1,1]){
   b(s*1.003,.044,3.416,.063,.013,7.208,pale)
   b(s*5.17,2.927,-1.23,6.656,5.971,2.13,'#e29560')
   b(s*5.46,2.817,-.071,5.858,5.746,.205,'#f8cd95')
   b(s*5.501,2.653,.093,5.971,.256,.45,'#a34f46')
   b(s*5.465,.095,.11,5.866,.463,.423,oak)
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
     const x=s*(3.233+j*1.11),y=1.51+k*2.58
     b(x,y,.106,.92,1.679,.124,green)
     n(x,y,.186,.729,1.49,.058,(j+k)%3?'#ffda7e':'#ff9a5f')
     b(x,y,.237,.059,1.537,.075,oak)
     b(x,y+.233,.239,.772,.072,.062,oak)
   }
   for(let j=0;j<10;j++){
     const y=5.571+j*.171
     b(s*5.259,y,-1.064,7.221-j*.368,.215,3.946-j*.373,j%2?'#086078':'#168a8e')
   }
   b(s*5.437,5.489,.971,6.848,.165,.19,oak)
   for(let j=0;j<23;j++)b(s*(2.387+j*.279),5.336,.963,.189,.24,.222,j%3?'#e97742':pale)
   const x=s*2.132
   b(x,2.516,.189,.469,5.029,.682,'#ebba7d')
   b(x,2.312,.523,.315,4.69,.116,oak)
   n(x,2.323,.611,.069,3.646,.036,pale)
   for(const h of [.356,3.974]){
     b(x,h,.195,.705,.449,.872,green)
     b(x,h+.183,.188,.774,.083,.944,gold)
   }
   for(let j=0;j<3;j++){
     b(s*(2.213+.158*j),4.955,.616,.136,1.942,.149,'#744135')
     n(s*(2.213+.158*j),4.93,.701,.053,1.677,.046,pale)
   }
   // The pair slide behind the wide piers on either side of the aisle.
   const leaf=new Blocks()
   leaf.box(0,1.949,.012,1.927,3.924,.223,oak)
   leaf.box(0,1.974,.145,1.787,3.72,.082,green)
   for(let j=-3;j<=3;j++)leaf.box(j*.237,1.974,.194,.197,3.541,.069,'#193f53')
   for(let j=0;j<3;j++){
     const d=1.033-.279*j
     leaf.box(0,2.415,.247+j*.026,d,d,.071,j===1?ink:gold,0,.785)
   }
   leaf.neon(0,2.417,.355,.243,.243,.027,pale,0,.785)
   leaf.box(-s*.763,1.415,.331,.081,.594,.109,gold)
   for(const y of [.47,3.401])leaf.box(0,y,.219,1.752,.093,.053,gold)
   const door=leaf.finish();parent.add(door);doors.push(door)
   for(let j=0;j<3;j++){
     const z=1.031+j*1.981
     b(2.672*s,.438,z,.263,.883,.267,oak)
     b(2.672*s,.963,z,.433,.136,.442,ink)
     n(2.672*s,1.243,z,.307,.492,.305,'#ffda78')
     b(2.672*s,1.544,z,.489,.136,.496,green)
     b(2.672*s,1.682,z,.227,.141,.267,gold)
     lights.add(2.672*s,1.254,z+.168,2.126)
   }
   b(2.66*s,.655,3.299,.106,.137,4.491,oak)
   b(2.66*s,.733,3.301,.117,.04,4.493,gold)
   for(let j=0;j<27;j++){
     const a=j*2.41
     b(s*(3.01+j*.189),.426+Math.sin(a)*.093,1.078+.13*Math.cos(a),.44,.458,.54,j%2?'#16756a':'#36a266')
     b(s*(3.01+j*.189),.634+Math.sin(a)*.093,1.184+.13*Math.cos(a),.177,.224,.204,j%3?'#ff7680':ivory)
   }
 }
 b(0,5.046,-.168,5.174,2.332,.794,ink)
 b(0,4.513,.672,6.187,1.168,.361,green)
 for(const h of [3.952,5.078])n(0,h,.875,6.22,.062,.087,pale)
 banner(parent,0,4.535,.867,5.895,.867,'UNIVERSITAS SAMUDRA',ivory,green)
 for(let j=0;j<13;j++){
   const w=6.973-j*.487
   b(0,5.223+.149*j,.07,w,.167,1.146,green)
   b(0,5.223+.149*j,.749,w,.056,.205,teal)
   for(const s of [-1,1])b(s*w*.5,5.257+.149*j,.581,.331,.203,1.614,j%2?'#bf4138':'#da6b38')
 }
 b(0,7.219,.183,.203,.44,.27,gold)
 const crest=new T.Mesh(new T.PlaneGeometry(1.563,1.563),new T.MeshBasicMaterial({map:logo,alphaTest:.16}))
 crest.position.set(0,5.977,.991);parent.add(crest)
 facade.finish()
 return {doors,lamps:lights.finish()}
}

// Both sides of the proscenium use the university emblem supplied in assets.
function backdrop(parent:T.Group,portrait:boolean,logo:T.Texture){
 const w=portrait?4.865:9.541,h=portrait?5.231:3.972
 const y=3.698+h*.5
 const frame=new Blocks()
 for(const side of [-1,1]){
  frame.box(side*(w*.5+.147),y,0,.346,h+.384,.382,ink)
  frame.neon(side*(w*.5+.082),y,.211,.062,h+.262,.047,pale)
  for(const j of [-1,1]){
    frame.box(side*(w*.5+.11),y+j*h*.499,.223,.323,.323,.124,gold,0,.785)
    frame.neon(side*(w*.5+.11),y+j*h*.499,.305,.185,.185,.054,ivory,0,.785)
  }
  frame.box(0,y+side*(h*.5+.117),0,w+.312,.295,.334,green)
  frame.neon(0,y+side*(h*.5+.06),.204,w+.191,.069,.045,pale)
 }
 const group=frame.finish();parent.add(group);group.position.z=-14.757
 const screen=sign(group,0,y,.151,w,h,(g,W,H)=>{
   const rad=g.createRadialGradient(W/2,0,0,W/2,H*.26,W*.661)
   rad.addColorStop(0,'#115871');rad.addColorStop(.68,'#12294a');rad.addColorStop(1,'#0d1835')
   g.fillStyle=rad;g.fillRect(0,0,W,H)
   g.strokeStyle='#1a4a61'
   g.lineWidth=portrait?5:3
   for(let j=0;j<15;j++){
     g.beginPath();g.arc(W/2,-H*.67,H*(1+j*.078),.085,3.052);g.stroke()
   }
   g.textAlign='center'
   const words=(text:string,y:number,size:number,color:string,max=.89)=>{
     g.fillStyle=color;g.font=size*W+'px "Jersey 10", monospace'
     g.fillText(text,W/2,y*H,W*max)
   }
   const P=portrait
   for(const s of [-1,1]){
     g.fillStyle=gold
     const x=s===1?W*.955:W*.045
     for(let j=0;j<4;j++){
       g.save();g.translate(x,H*(.068+.288*j));g.rotate(.785);g.fillRect(-11,-11,22,22);g.restore()
     }
     const x1=W*(s===1?.605:.127)
     g.fillRect(x1,H*.181,W*.268,H*.006)
   }
   words('W I S U D A',P?.216:.223,P?.066:.042,pale)
   words(beats[2].title.toUpperCase(),P?.375:.411,P?.108:.082,ivory)
   words(beats[0].title,P?.533:.625,P?.137:.094,'#ffca62')
   words(P?'S-1 Teknik Sipil':'S-1 Teknik Sipil   •   Fakultas Sains dan Teknologi',P?.65:.781,P?.089:.046,sky)
   if(P)words('Fakultas Sains dan Teknologi',.741,.066,ivory)
   g.fillStyle='#143c52';g.fillRect(.043*W,.837*H,.914*W,.132*H)
   words('DESEMBER 2026    •    IPK 3.56 / 4.00',P?.921:.943,P?.061:.046,ivory,.855)
 })
 const emblem=new T.Mesh(new T.PlaneGeometry(portrait?1.106:1.063,portrait?1.106:1.063),new T.MeshBasicMaterial({map:logo,alphaTest:.16}))
 emblem.position.set(0,y+h*.52,.343)
 group.add(emblem)
 return {group,screen}
}

function auditorium(parent:T.Group,logo:T.Texture){
 const hall=new Blocks(parent),b=hall.box,n=hall.neon
 const light=glows(parent)
 const rug='#a61c42'
 b(0,-.179,-7.418,18.8,.367,18.842,'#51324b')
 b(0,.022,1.14,3.009,.022,2.197,rug)
 for(let j=0;j<18;j++)b(0,.006,-.21-j*.485,18.32,.031,.469,j%2?'#824048':'#70394b')
 b(0,.034,-3.653,3.009,.031,7.479,rug)
 for(const s of [-1,1])n(s*1.416,.056,-3.612,.058,.014,7.383,gold)
 // The tread depth and height match the motion curve used by the feet.
 b(0,level*.5,-12.645,18.574,level,7.284,oak)
 for(let j=0;j<5;j++){
   const top=level*(j+1)/5,z=-firstEdge-.206-tread*j
   b(0,top*.5,z,3.681,top,.412,'#b35a43')
   b(0,top-.014,z,2.956,.036,.415,rug)
   n(0,top-.024,z+.209,3.729,.042,.032,pale)
   for(const s of [-1,1])b(1.419*s,top+.009,z,.078,.027,.395,gold)
 }
 b(0,level+.006,-11.258,17.972,.02,4.41,'#9f2440')
 for(let j=0;j<3;j++)n(0,.206+j*.35,-8.992,18.54,.057,.027,gold)
 b(0,5.016,-16.43,18.7,10.2,.487,ink)
 b(0,10.055,-8.379,18.6,.245,16.842,ink)
 for(let j=-31;j<=31;j++){
   const x=j*.293
   b(x,5.419,-15.867,.319,8.836,.661+j%2*.164,[ink,'#23294d','#263662'][Math.abs(j)%3])
   if(j%4===0)n(x,5.331,-15.377,.038,8.382,.052,'#b28342')
   const d=Math.abs(Math.sin(j*.303))
   b(x,9.445,-14.683,.337,1.074+d*.739,.362,j%2?'#8a173c':'#b62b43')
   n(x,8.906-d*.363,-14.448,.336,.061,.114,gold)
 }
 const audience:number[][]=[]
 for(const s of [-1,1]){
   // Layered drapes, woven diamond borders, illuminated pilasters.
   b(s*9.17,5.01,-8.11,.25,10.11,16.543,navy)
   for(let j=0;j<7;j++){
     const z=-1.057-j*2.212
     b(s*8.931,4.93,z,.357,9.91,.462,'#453350')
     n(s*8.719,4.937,z,.066,8.878,.082,gold)
     b(0,9.861,z,18.48,.214,.205,'#5e4659')
     for(let k=0;k<6;k++)n(s*(.491+k*1.419),9.72,z,.324,.126,.333,ivory)
   }
   for(let j=0;j<10;j++){
     const x=s*(5.334+j*.396)
     b(x,5.275,-14.861,.446,8.815,.63+(j%2)*.36,[red,'#7e183d','#cf3349','#671137'][j%4])
     n(x,2.23+j*.256,-14.254,.42,.11,.183,gold)
   }
   for(let j=0;j<7;j++){
     const y=2.047+j*.883
     b(s*5.114,y,-14.437,.623,.623,.165,green,0,.785)
     b(s*5.114,y,-14.339,.432,.432,.077,gold,0,.785)
     b(s*5.114,y,-14.257,.235,.235,.068,ink,0,.785)
   }
   b(s*4.682,5.213,-14.226,.091,7.691,.081,gold)
   b(s*6.843,3.467,-12.635,.067,4.689,.081,gold)
   n(s*6.843,5.875,-12.635,.183,.19,.184,pale,0,.785)
   for(let k=0;k<9;k++){
     const x=s*(6.967+.173*k)
     for(const j of [-1,1])b(x,5.113+j*.283-.023*k,-12.65+.131*Math.sin(.79*k),.186,.579,.122,s===1?(j===1?red:ivory):j===1?teal:green)
   }
   // A bank of stage lamps and low flowers around the stairs.
   for(let j=0;j<6;j++){
     const x=s*(2.122+1.179*j)
     b(x,1.16,-9.416,.676,.359,.453,ink)
     n(x,1.268,-9.142,.386,.14,.077,pale)
     light.add(x,1.246,-9.06,1.622,'#ffb355')
   }
   for(let j=0;j<38;j++){
     const x=s*(2.115+.169*j)
     b(x,.557,-8.694,.302,.291,.419,j%2?green:'#21836d')
     b(x,.793+.138*Math.sin(j*1.574),-8.619,.205,.237,.258,[red,ivory,gold,'#ff7294'][j%4])
   }
   b(s*5.29,.244,-8.706,6.685,.451,.566,'#572739')
   for(let row=0;row<3;row++)for(let j=0;j<5;j++){
     const x=s*(2.638+j*1.24),z=-2.281-row*1.897
     b(x,.264,z,1.015,.435,.912,ink)
     b(x,.492,z-.067,1.021,.138,.863,'#c94759')
     b(x,.811,z+.375,1.012,.997,.199,'#702140')
     b(x,1.325,z+.375,.94,.077,.202,gold)
     for(const a of [-1,1])b(x+a*.522,.758,z,.112,.109,.792,'#61253b')
     audience.push([x,z])
   }
   light.add(s*4.629,8.532,-13.591,6.405,'#ffe096')
 }
 // Podium, microphone and crest at stage right.
 b(5.635,1.891,-10.079,1.325,1.518,.911,oak)
 b(5.635,2.668,-10.079,1.646,.194,1.026,'#ce7444')
 b(5.635,2.019,-9.569,.932,1.154,.128,green)
 b(5.847,3.021,-10.302,.049,.69,.046,ink,0,-.4)
 b(5.957,3.319,-10.303,.189,.122,.121,navy)
 const seal=new T.Mesh(new T.PlaneGeometry(.747,.747),new T.MeshBasicMaterial({map:logo,alphaTest:.19}))
 seal.position.set(5.635,2.037,-9.487);parent.add(seal)
 hall.finish()
 const panels=[backdrop(parent,false,logo),backdrop(parent,true,logo)]
 return {audience,panels,lamps:light.finish()}
}

function celebration(parent:T.Group){
 const rng=random(426),spark=new T.Object3D()
 const count=246
 const flakes=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({fog:false}),count)
 flakes.frustumCulled=false
 parent.add(flakes)
 const paper=Array.from({length:count},(_,i)=>{
   flakes.setColorAt(i,new T.Color([gold,ivory,sky,'#fb4e77','#fddd53'][i%5]))
   return {side:i%2?1:-1,delay:rng()*.226,speed:2.44+rng()*4.075,vy:8.4+rng()*4.75,depth:rng()*4-12.117,a:rng()*6.284}
 })
 // Two launchers tied to the handover, with gravity and flutter on the descent.
 return (phase:number,t:number)=>{
   flakes.visible=phase>0&&phase<1
   if(!flakes.visible)return
   let visible=0
   paper.forEach(({side,delay,speed,vy,depth,a})=>{
     const age=phase*3.041-delay
     if(age<0)return
     const y=1.37+vy*age-4.93*age*age
     if(y<level)return
     const x=side*(4.231-speed*(1-Math.exp(-age*1.387)))+.121*Math.sin(6*t+a)
     spark.position.set(x,y,depth+.157*Math.sin(t*2+a))
     spark.rotation.set(a+t*4.7,age*8.76,t*4.36+a)
     spark.scale.set(.052,.113,.023)
     spark.updateMatrix();flakes.setMatrixAt(visible++,spark.matrix)
   })
   flakes.count=visible;flakes.instanceMatrix.needsUpdate=true
 }
}

// Soft shafts from the proscenium swing inward at the presentation.
function spotlights(parent:T.Group){
 const pivot=new T.Group()
 parent.add(pivot)
 const beams=[-1,1].flatMap(s=>[0,1].map(k=>{
   const geo=new T.ConeGeometry(1.47,9.747,16,1,true)
   geo.translate(0,-4.874,0)
   const mat=new T.ShaderMaterial({
     transparent:true,depthWrite:false,blending:T.AdditiveBlending,
     uniforms:{tint:{value:new T.Color(k?'#49dfff':'#ffbe54')},amount:{value:0}},
     vertexShader:`varying float depth;
       void main(){
         depth=uv.y;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,
     fragmentShader:`varying float depth;uniform float amount;uniform vec3 tint;
       void main(){
         gl_FragColor=vec4(tint, amount*pow(depth,1.7));
       }`
   })
   const cone=new T.Mesh(geo,mat)
   cone.position.set(s*(k?7.14:4.845),8.61,-11.99+k*1.92)
   pivot.add(cone)
   return {s,k,cone}
 }))
 return (t:number,joy:number)=>{
   for(const {s,k,cone} of beams){
     cone.rotation.z=s*(.186+joy*(k?.38:.271)+.081*Math.sin(t*1.135+k*2))
     cone.rotation.x=.024*Math.sin(t*1.4)
     cone.material.uniforms.amount.value=.174+.151*joy
   }
 }
}

export function campus(scene:T.Scene){
 const campus=new T.Group(),arch=new T.Group(),hall=new T.Group()
 const origin=campus.position.set(places.campus,.606,-22.68)
 scene.add(campus);campus.add(arch,hall)
 const badge=new T.TextureLoader().load(unsam)
 badge.colorSpace=T.SRGBColorSpace;badge.anisotropy=4
 const gate=campusGate(arch,badge),room=auditorium(hall,badge)
 const ushers=people(arch,2),crowd=people(hall,room.audience.length+7)
 const pop=celebration(hall),lighting=spotlights(hall)
 const showThroughGate=doorway(campus,hall,3.884,3.941)
 const p=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),source=new T.Vector3()
 const at=(v:T.Vector3,x:number,y:number,z:number)=>v.set(x,y,z).add(origin)
 function projectDoor(camera:T.Camera,time:number){
   const hit=document.getElementById('campus-hit')
   if(!hit)return
   hit.hidden=time<7.056||time>7.262
   if(hit.hidden)return
   at(a,-1.91,3.898,.399).project(camera)
   at(b,1.91,.033,.399).project(camera)
   hit.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
 }
 function update(time:number,t:number,ratio:number,hero:T.Vector3,cam:T.Vector3,aim:T.Vector3):Ceremony|undefined{
   campus.visible=time<11.18
   if(!campus.visible)return
   const narrow=ratio<1.064
   const leaving=time>8.25
   const u=leaving?7.959-(time-8.25)*2.904:time
   const blend=windowAt(time,6.94,7.086,8.541,8.6)
   const slide=smooth(7.171,7.281,u)
   const inside=u>=7.406
   arch.visible=!inside
   hall.visible=slide>0
   showThroughGate(!inside)
   gate.doors.forEach((door,i)=>{
     door.position.x=(i?1:-1)*(.961+2.091*slide)
     door.position.z=-.61*smooth(0,.29,slide)
   })
   gate.lamps.time.value=t;room.lamps.time.value=t
   if(arch.visible){
     ushers.actor(3,t,-1.918,.038,2.651,.816,0,'student',.238+.183*Math.sin(t),1.097)
     ushers.actor(6,t,1.881,.038,1.249,-.524,0,'student',0,1.047)
     ushers.finish()
   }
   if(!blend)return
   const approach=smooth(7.031,7.236,u)
   const enter=smooth(7.212,7.392,u)
   const adjust=windowAt(u,7.346,7.399,7.428,7.475)
   const dress=smooth(7.358,7.441,u)
   const march=smooth(7.456,7.698,u)
   const z=7.54-5.553*approach-6.947*enter-6.374*march
   const x=-.783*smooth(7.575,7.686,u)+.322*smooth(7.82,7.951,u)
   const step=(-z-firstEdge)/tread
   let y=.044
   for(let j=0;j<5;j++)y+=(level-.028)/5*smooth(j-.48,j+.48,step)
   hero.lerp(at(p,x,y,z),blend)
   const climbing=windowAt(step,-1.91,-.92,5.03,5.99)
   const bow=windowAt(time,7.699,7.746,7.755,7.801)
   const give=windowAt(time,7.66,7.73,7.803,7.844)
   const accept=windowAt(time,7.72,7.774,7.812,7.858)
   const transfer=smooth(7.774,7.803,time)
   const raise=windowAt(time,7.831,7.904,8.25,8.295)
   const carried=(1-raise)*(1-accept)*transfer*dress
   const diploma=smooth(7.603,7.652,time)*dress
   const applause=windowAt(time,7.784,7.827,8.258,8.323)
   const present=windowAt(time,7.859,7.963,8.25,8.302)
   const professorTurn=smooth(7.799,7.883,time)
   const facing=leaving?-.22*(1-smooth(7.851,7.962,u)):
     Math.PI*(1-windowAt(u,7.294,7.367,7.443,7.515))-
     2.021*smooth(7.62,7.703,u)-1.201*smooth(7.811,7.885,u)
   at(source,.837-.586*give,level+1.194*(.58+.342*give),-11.532+.127+.149*give)
   const panel=room.panels[+narrow]
   panel.group.visible=true;room.panels[+!narrow].group.visible=false
   if(hall.visible){
     room.audience.forEach(([x,z],i)=>{
       const joy=applause* (.89+.11*Math.sin(t*3+i))
       crowd.actor(i,t,x,.086,z,Math.PI+x*.061,0,'graduate',joy,1.01+(i%3)*.044)
     })
     for(const side of [-1,1]){
       for(let i=0;i<2;i++)crowd.actor(2+i+(side+1)*2,t,side*(2.433+i*1.069),level+.01,-12.966,-side*.283,0,side===1?'faculty':'student',applause,1.129+i*.062)
     }
     crowd.actor(12,t,5.674,level+.019,-10.92,-.394,0,'faculty',applause,1.174)
     crowd.actor(11,t,.845+.484*professorTurn,level+.018,-11.529-.229*professorTurn,
       -.957+.617*professorTurn,0,'lecturer',applause,1.194,give)
     crowd.actor(9,t,-5.036,level+.015,-11.415,.626,0,'student',applause,1.107)
     crowd.finish()
     pop((time-7.795)/.194,t)
     lighting(t,applause)
   }
   // The threshold is framed between the two pillars. The lens follows the
   // aisle up to the treads and moves sideways for the actual handover.
   const reveal=smooth(7.129,7.339,u)
   const change=windowAt(u,7.309,7.379,7.432,7.511)*(leaving?0:1)
   const wide=windowAt(u,7.426,7.527,7.59,7.683)
   const exchange=smooth(7.594,7.708,u)
   const gap=mix(narrow?Math.max(22.46,10.36/ratio):18.037,z+(narrow?6.54:5.463),reveal)
   const threshold=smooth(7.316,7.406,u)
   at(a,change*(narrow?.22:.55),mix(3.775,2.346,reveal)-.391*change,mix(gap,.12,threshold))
   at(b,0,mix(3.414,1.428,reveal)-.224*change,mix(1.076,z,reveal))
   const pan=Math.sin(march*Math.PI)
   a.lerp(at(p,(narrow?-.24:-1.042)*pan,3.835+.356*pan,z+(narrow?8.96:7.732)),wide)
   b.lerp(at(p,0,y+(narrow?2.33:2.069),z-2.014),wide)
   const handoff=narrow?Math.max(8.339,4.526/ratio):4.949
   a.lerp(at(p,narrow?.148:-.551+1.046*smooth(7.677,7.873,u),3.04,-11.301+handoff),exchange)
   b.lerp(at(p,0,2.458,-11.306),exchange)
   const span=narrow?Math.max(13.223,6.446/ratio):Math.max(10.534,12.387/ratio)
   const focus=narrow?4.492:4.174
   a.lerp(at(p,.136*Math.sin(.61*t),focus+.104,-14.607+span*1.207107),present)
   b.lerp(at(p,0,focus,-14.607),present)
   cam.lerp(a,blend);aim.lerp(b,blend)
   return {blend,inside,climbing,step,deck:y,leaving,facing,dress,adjust,bow,accept,transfer,raise,carried,diploma,source,
     screen:present>.94?panel.screen:undefined}
 }
 return {update,projectDoor}
}

// The planted shoe stays on one tread, while the other clears the riser
// and lands two treads higher. Scrolling back retraces the same arc.
export function onSteps(foot:T.Vector3,side:number,visit:Ceremony,bob:number){
 const {step,climbing,leaving,deck}=visit
 const index=Math.floor(step),u=step-index
 const swing=side===(index%2===0?1:-1)
 const height=(i:number)=>i<=0?.044:Math.min(5,i)*level/5+.016
 const along=swing?index-.5+2*smooth(.1,.918,u):index+.5
 const high=swing?mix(height(index),height(index+2),smooth(.008,.715,u))+.123*Math.sin(Math.PI*u):height(index+1)
 foot.y=mix(foot.y,.08-bob+high-deck,climbing)
 foot.z=mix(foot.z,(leaving?-1:1)*tread*(along-step)-.031,climbing)
}

