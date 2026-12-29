import * as T from 'three'
import {Blocks,glows,random} from './blocks'
import {places} from './locations'
import {banner,sign} from './signs'
import {traffic,cycleLength} from './traffic'
import {smooth,windowAt,streetTiming} from './story'
import {streetSound} from './sound'

const brick='#be3c40',roof='#df5340',navy='#17243d',cream='#fff1ce',sun='#ffbc3b'
const green='#09766b',teal='#31c7b0',ink='#26344c',white='#fff7de'
const mix=T.MathUtils.lerp
export type Survey={blend:number,gear:number,check:number,writing:number,facing:number,turn:number}

function schoolyard(road:T.Group){
 const yard=new Blocks(road),b=yard.box,n=yard.neon
 const lamps=glows(road)
 const rng=random(1934)
 // A two-lane street and level ramps connecting both pavements.
 b(0,-.916,-4.226,38.84,1.826,20.481,'#464457')
 b(0,-.223,-9.236,38.58,.808,7.434,'#c38f72')
 b(0,-.057,0,38.96,.115,6.852,'#474456')
 b(0,-.55,6.773,38.86,1.109,1.593,'#874a45')
 for(let j=-18;j<=18;j++){
   if(Math.abs(j)>2&&j%2===0)b(j,.012,0,1.13,.019,.084,'#ffcf65')
   for(const s of [-1,1]){
     const h=Math.abs(j)<2?.05:.181
     b(j,h/2,s*4.797,.997,h,2.792,'#d6af99')
     if(h===.05){
       b(j,.11,4.936*s,.997,.126,2.387,'#d6af99')
       b(j,.082,3.543*s,.997,.033,.447,'#d6af99',0,0,-s*.352)
     }
     for(let k=0;k<2;k++)if(Math.abs(j)>1){
       b(j+k*.5-.251,.099,3.414*s,.5,.201,.174,k?cream:'#37455a')
     }
     b(j,.197,s*5.557,.992,.029,.389,sun)
     for(let k=0;k<3;k++)b(j,.216,s*5.557+.104*k-.103,.868,.017,.037,'#ffe07b')
     b(j,.012,s*3.109,1.013,.016,.069,cream)
   }
 }
 for(let i=-5;i<=5;i++)b(0,.014,i*.56,3.215,.021,.342,white)
 for(const s of [-1,1]){
   b(s*2.529,.015,-s*1.636,.184,.028,2.831,cream)
   for(const k of [-1,1])b(s*1.277,.21,4.616*k,.338,.038,1.56,sun)
   for(let j=0;j<6;j++)b(s*(4.62+j*.737),.019,s*1.594,.156,.026,2.743,'#bf6a5a')
 }
 // Long classroom wings, tiled hip roofs and a central open entrance.
 for(const s of [-1,1]){
   const x=s*6.587
   b(x,2.552,-10.36,9.866,4.733,4.96,'#ffcf91')
   b(x,.659,-7.826,9.882,.896,.219,green)
   b(x,2.732,-7.792,10.021,.223,.317,brick)
   for(const y of [1.766,3.806]){
     for(let j=0;j<6;j++){
       const u=s*(2.631+j*1.576)
       b(u,y,-7.777,1.238,1.433,.229,'#314c5a')
       n(u,y,-7.636,1.052,1.237,.058,j%2?'#ffbc72':'#ffe09b')
       for(const k of [-1,1])b(u+k*.179,y,-7.586,.049,1.244,.058,green)
       b(u,y+.152,-7.582,1.096,.063,.063,green)
       b(u,y-.736,-7.629,1.337,.113,.353,'#b77651')
     }
   }
   for(let j=0;j<4;j++){
     const u=s*(1.823+j*3.18)
     b(u,2.673,-7.344,.27,4.967,.376,cream)
     b(u,.593,-7.339,.466,.862,.536,brick)
   }
   for(let j=0;j<12;j++){
     b(x,5.004+j*.154,-10.081,11.227-.368*j,.188,6.35-.538*j,j%2?brick:roof)
     b(x,5.034+j*.154,-6.923-.266*j,11.301-.367*j,.061,.066,'#ff8958')
   }
   b(x,4.91,-7.058,11.244,.221,.329,cream)
   for(let j=0;j<34;j++)b(s*(1.173+j*.324),4.958,-6.869,.107,.16,.129,'#ffd07e')
   // School boundary wall with shaded grille and gate lamps.
   b(s*7.363,.624,-5.753,10.151,.87,.372,'#d77754')
   b(s*7.37,1.073,-5.752,10.205,.139,.455,cream)
   for(let j=0;j<33;j++)b(s*(2.593+j*.29),1.495,-5.743,.082,.85,.105,green)
   b(s*7.343,1.831,-5.747,9.713,.094,.115,green)
   for(let j=0;j<4;j++){
     const x=s*(2.186+j*3.358),h=j?2.091:3.955
     b(x,.18+h*.5,-5.727,.516,h,.59,cream)
     b(x,.624,-5.716,.643,.892,.732,brick)
     b(x,h+.186,-5.751,.698,.176,.747,roof)
     n(x,h+.381,-5.754,.264,.23,.292,'#ffe196')
     if(!j)lamps.add(x,h+.373,-5.526,2.644)
   }
 }
 b(0,2.771,-11.334,4.18,5.351,2.47,cream)
 b(0,1.705,-10.001,2.969,3.201,.264,navy)
 b(0,5.447,-9.78,5.276,.261,5.461,brick)
 for(let j=0;j<14;j++){
   b(0,5.564+j*.157,-9.331,5.42-j*.373,.171,4.608-j*.305,j%2?roof:brick)
 }
 // Clock and the national flag are separate moving objects.
 b(0,5.848,-7.459,2.296,1.763,1.478,cream)
 b(0,6.684,-7.326,2.58,.179,1.74,roof)
 sign(road,0,5.85,-6.695,1.409,1.409,(g,w,h)=>{
   g.fillStyle=cream;g.fillRect(0,0,w,h)
   g.fillStyle=green;g.beginPath();g.arc(w*.5,h*.5,w*.485,0,2*Math.PI);g.fill()
   g.fillStyle=white;g.beginPath();g.arc(w*.5,h*.5,w*.413,0,2*Math.PI);g.fill()
   g.fillStyle=navy
   for(let i=0;i<12;i++){
     const r=i*Math.PI/6
     g.fillRect(w*(.481+.344*Math.sin(r)),h*(.481+.344*Math.cos(r)),.038*w,.038*h)
   }
   g.fillRect(.473*w,.219*h,.054*w,.318*h);g.fillRect(.481*w,.47*h,.261*w,.061*h)
 })
 b(0,3.705,-5.688,5.986,1.362,.619,green)
 b(0,4.449,-5.663,6.354,.178,.859,brick)
 for(const y of [3.038,4.337])n(0,y,-5.351,5.952,.062,.063,'#ffd380')
 banner(road,0,3.915,-5.36,5.648,.773,'SEKOLAH DASAR',white,green)
 banner(road,0,3.331,-5.359,3.162,.364,'P E U R E U L A K','#ffe16d',green)
 b(-3.796,3.534,-5.91,.069,6.769,.083,cream)
 n(-3.796,6.942,-5.91,.163,.153,.154,sun)
 const flag=Array.from({length:13},()=>{
   const cloth=new Blocks()
   cloth.box(0,.233,0,.163,.467,.061,'#ff3646')
   cloth.box(0,-.233,0,.163,.467,.061,white)
   const obj=cloth.finish();road.add(obj);return obj
 })
 // Trees away from the sight lines at each end of the crossing.
 for(const s of [-1,1]){
   for(const [dx,z,size] of [[6.81,-6.511,.84],[12.41,-8.58,1.47],[15.677,-6.48,1.17],[16.912,-10.328,.922]]){
     b(s*dx,1.51*size,z,.546*size,3.012*size,.461*size,'#65394a')
     for(let j=0;j<51;j++){
       const a=j*2.4,r=rng()*1.724
       b(s*dx+Math.cos(a)*r*size,(4.31+rng()*1.289-r*.901)*size,z+Math.sin(a)*r*size,1.076*size,.986*size,1.25*size,
         ['#17765c','#18906c','#55be6a','#87cc62','#0d725e'][j%5])
     }
   }
   // Portals at the ends of the street conceal the vehicle turnaround.
   const x=s*17.744
   b(x,1.32,4.109,3.73,2.63,.183,'#425a69')
   for(let i=0;i<9;i++){
     b(x-1.606+i*.399,1.369,4.22,.313,2.518,.146,'#146959')
     b(x-1.606+i*.399,2.67,4.23,.4,.217,.41,'#37b96e')
   }
   b(x,3.718,0,3.531,.644,8.317,'#3a5060')
   b(x,4.182,0,3.847,.414,8.613,'#337569')
   b(s*19.28,1.771,0,.339,3.591,7.631,navy)
   for(const side of [-1,1]){
     b(x,1.734,side*3.783,3.401,3.421,.546,ink)
     b(x,1.141,side*3.806,3.574,.212,.645,sun)
     n(x,3.367,side*1.564,3.28,.124,.169,cream)
     for(let j=0;j<5;j++)b(s*16.021,.461+j*.574,side*3.707,.18,.285,.517,j%2?sun:cream)
   }
   for(let j=0;j<14;j++)b(x,4.46,-3.92+.598*j,3.269,.412+.336*Math.sin(j*3.4),.74,j%2?'#218260':'#36ac68')
   for(let j=0;j<53;j++){
     const x=s*(4.101+j*.248)
     b(x,.496,-5.192,.317,.326+rng()*.347,.664,j%3?'#138163':'#69b85d')
     if(j%3===0)b(x,.824,-5.113,.141,.154,.157,j%2?'#ff8481':cream)
   }
   for(const x of [9.73,15.87]){
     b(s*x,2.6,-4.218,.121,4.996,.133,ink)
     b(s*x,5.069,-3.327,.139,.146,2.001,ink)
     n(s*x,4.981,-2.541,.379,.125,.734,'#fff1af')
     lamps.add(s*x,4.924,-2.56,3.475)
   }
 }
 yard.finish()
 const shine=lamps.finish()
 return (t:number)=>{
   shine.time.value=t
   flag.forEach((band,i)=>{
     band.position.set(-3.79-i*.137,6.271+.1*Math.sin(t*2.391-i*.335)*i/12,-5.937+.174*Math.sin(t*3.23-i*.54))
     band.rotation.y=-.469*Math.cos(t*3.23-i*.54)
   })
 }
}

const redLight='#ff425b'
function signals(road:T.Group){
 const poles=new Blocks(road),b=poles.box
 const lights=[0,1,2].map(()=>new Blocks()),go=new Blocks(),stop=new Blocks()
 for(const s of [-1,1]){
   const x=s*3.751,z=-3.981
   b(x,1.749,z,.134,3.178,.146,ink)
   b(x,.497,z,.263,.648,.303,navy)
   b(x,2.955,z,.676,1.698,.466,navy)
   b(x,3.825,z,.823,.108,.667,ink)
   for(let j=0;j<3;j++){
     const y=3.47-j*.52
     b(x,y,z+.24,.391,.392,.052,['#652436','#634434','#15474b'][j])
     lights[j].neon(x,y,z+.277,.382,.382,.059,[redLight,sun,'#58ff96'][j])
     b(x,y+.227,z+.306,.512,.073,.36,ink)
   }
   b(x,1.719,z+.122,.669,.68,.298,ink)
   for(const [icon,tint,pixels] of [
     [go,'#64ffcf',['0001100','0001100','0011000','0111100','1011010','0100100','1000010']],
     [stop,redLight,['0011100','0011100','0001000','0111110','1011101','0010100','0010100']]
   ] as const){
     pixels.forEach((line,h)=>[...line].forEach((cell,w)=>{
       if(cell==='1')icon.neon(x+(w-3)*.073,1.716-(h-3)*.073,z+.29,.079,.079,.062,tint)
     }))
   }
   const sx=s*6.942
   b(sx,1.486,-4.116,.109,2.727,.094,ink)
   b(sx,2.646,-4.122,1.126,1.126,.165,navy,0,.785)
   b(sx,2.646,-4.004,1.028,1.028,.114,sun,0,.785)
   const walk=['000011000','000011000','001100110','011110110','101101100','001111110','010010100','100010010']
   walk.forEach((line,h)=>[...line].forEach((cell,w)=>{
     if(cell==='1')b(sx+(w-4)*.082,2.659-(h-3)*.082,-3.935,.093,.09,.058,ink)
   }))
 }
 poles.finish()
 for(const lamp of [...lights,go,stop])road.add(lamp.finish())
 return ({waiting,slow,walk}:ReturnType<ReturnType<typeof traffic>>)=>{
    lights[0].group.visible=waiting
    lights[1].group.visible=slow
    lights[2].group.visible=!waiting&&!slow
    go.group.visible=walk
    stop.group.visible=!walk
 }
}

export function school(scene:T.Scene){
 const road=new T.Group()
 const origin=road.position.set(places.school,0,-17.83);scene.add(road)
 const animate=schoolyard(road),vehicles=traffic(road),setLights=signals(road)
 const temp=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3()
 const local=(p:T.Vector3,x:number,y:number,z:number)=>p.set(x,y,z).add(origin)
 let clock=0,last=-1,previous=-1
 function project(camera:T.Camera,time:number){
   const hit=document.getElementById('survey-hit')
   if(!hit)return
   hit.hidden=time<11.003||time>11.564
   if(hit.hidden)return
   local(a,-1.739,.17,-3.314).project(camera)
   local(b,1.739,.17,3.324).project(camera)
   hit.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
 }
 function update(time:number,t:number,ratio:number,hero:T.Vector3,eye:T.Vector3,aim:T.Vector3,reduced:boolean):Survey|undefined{
   // The west tunnel is already there in the distance on the campus walk.
   road.visible=time>5.46&&time<12.23
   if(!road.visible){last=-1;previous=-1;return}
   // During a tour the action follows the scroll cue. At rest it keeps playing
   // in real time. A seek starts a fresh cycle at the corresponding instant.
   const {start,pace}=streetTiming
   const elapsed=(time-start)/pace
   const reset=last<0||Math.abs(previous-time)>.143||reduced
   const before=clock
   if(reset)clock=elapsed
   else if(time<start)clock=time===previous?clock+Math.min(.1,t-last):elapsed
   else if(previous<start)clock=elapsed
   else clock=Math.max(elapsed,clock+Math.min(.1,t-last))
   if(!reset&&!reduced&&time>11.01&&time<11.702)streetSound(before,clock)
   last=t;previous=time
   const phase=(clock%cycleLength+cycleLength)%cycleLength
   animate(t)
   setLights(vehicles(t,phase))
   const blend=windowAt(time,10.951,11.11,11.674,11.73)
   const gear=windowAt(time,11.071,11.149,11.898,11.959)
   if(!blend&&!gear)return
   const reach=smooth(10.964,11.166,time)
   const leave=smooth(11.554,11.735,time)
   const cross=windowAt(time,11.154,11.251,11.423,11.498)
   const write=windowAt(time,11.387,11.471,11.531,11.612)
   const note=windowAt(time,11.107,11.163,11.636,11.714)
   const narrow=ratio<1.094
   const x=mix(mix(-5.131,narrow?-2.736:-2.308,reach),8.183,leave)
   const z=mix(7.47,4.583,reach)+2.641*smooth(11.55,11.613,time)
   const step=windowAt(z,3.611,3.858,6.08,6.29)
   hero.lerp(local(temp,x,.018+.174*step,z),blend)
   const facing=1.919-.492*reach+.698*cross-.989*write
   const turn=windowAt(time,11.044,11.154,11.557,11.634)
   const check=note*(.83+.17*write)
   // First reveal the front gate, then follow the crossing and orbit to the
   // clipboard. Leave a clear line of sight to the students throughout.
   const wide=narrow?Math.max(19.49,8.233/ratio):15.413
   const offset=narrow?-1.492:-.773
   local(a,offset-1.743*(1-reach)+1.773*cross,5.336+2.784*cross,wide+.479*cross)
   local(b,offset*.421,1.832+1.152*(1-cross),-.853+1.252*cross)
   const close=windowAt(time,11.065,11.125,11.157,11.235)
   a.lerp(local(temp,x+(narrow?2.447:3.535),2.249,z+(narrow?5.916:3.687)),close)
   b.lerp(local(temp,x,1.391,z-.096),close)
   const children=windowAt(time,11.226,11.336,11.401,11.482)
   a.lerp(local(temp,narrow?-2.116:-1.369,4.128,narrow?14.127:10.971),children)
   b.lerp(local(temp,narrow?-.494:-.223,1.516,.635),children)
   a.lerp(local(temp,x+(narrow?.693:1.022),3.252,z+(narrow?4.932:3.736)),write)
   b.lerp(local(temp,x+.022,1.34,z-.081),write)
   const follow=smooth(11.54,11.642,time)
   a.lerp(local(temp,x+.254,3.316,z+8.31),follow)
   b.lerp(local(temp,x+.299,1.489,z-.46),follow)
   eye.lerp(a,blend);aim.lerp(b,blend)
   return {blend,gear,check,writing:write,facing,turn}
 }
 return {update,project}
}

