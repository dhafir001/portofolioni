import * as T from 'three'
import {Blocks,glows} from './blocks'
import {people} from './people'
import {places} from './locations'
import {banner,sign} from './signs'
import {smooth,windowAt} from './story'

export const voyage={age:0,racing:false}
const navy='#111933',ink='#271d43',gold='#ffbd51',ivory='#fff3ce',teal='#137784',mint='#5bffea',red='#f04454'
const mix=T.MathUtils.lerp,port=places.port,sea=-26.95
const V=T.Vector3

function address(parent:T.Group,portrait:boolean){
 const w=portrait?4.68:8.06,h=portrait?3.28:2.78
 const root=new T.Group();parent.add(root)
 const rim=new Blocks(root),b=rim.box,n=rim.neon
 root.position.set(0,portrait?4.833:4.514,.094)
 b(0,0,-.175,w+.384,h+.375,.36,navy)
 for(const s of [-1,1]){
   n(0,s*(h/2+.091),.019,w+.253,.059,.097,gold)
   n(s*(w/2+.087),0,.026,.064,h+.228,.067,gold)
   for(const k of [-1,1]){
    b(s*w/2,k*h/2,.082,.271,.271,.21,ink,0,.785)
    n(s*w/2,k*h/2,.2,.158,.158,.064,mint,0,.785)
   }
 }
 rim.finish()
 const screen=sign(root,0,0,.047,w,h,(g,W,H)=>{
   const bg=g.createLinearGradient(0,0,0,H)
   bg.addColorStop(0,'#0b4456');bg.addColorStop(1,'#111635')
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   g.textAlign='center';g.textBaseline='middle'
   const label=(text:string,y:number,size:number,c:string,mono=false)=>{
     g.font=mono?'bold '+H*size+'px "IBM Plex Mono",monospace':H*size+'px "Jersey 10",monospace'
     g.fillStyle=c;g.fillText(text,W/2,H*y,W*.914)
   }
   label('HUBUNGI SAYA',.206,portrait?.238:.277,ivory)
   label('mdhafirhawari@gmail.com',.459,portrait?.083:.103,mint,true)
   label('WA  +62 853-7170-6933',.626,portrait?.079:.09,ivory,true)
   label('GitHub   /   x90d-dev',.776,.073,ivory,true)
   label('KETUK UNTUK MEMBUKA',.914,.096,gold)
 })
 return {root,screen}
}

export function ferry(scene:T.Scene){
 const root=new T.Group(),ship=new T.Group()
 scene.add(root);root.position.set(port,0,sea);root.add(ship)
 const deck=new Blocks(ship),b=deck.box,n=deck.neon
 const lights=glows(ship)
 // Stepped bow, anti-fouling paint and a wide teak promenade.
 for(let j=0;j<9;j++){
   const width=16.55+j*.438,d=3.723+j*.29
   b(j*.127,-.98+j*.235,-.284,width,.244,d,j<3?'#ae304a':j===6?ivory:navy)
 }
 b(1.08,1.022,-.27,20.22,.166,6.152,teal)
 for(let j=0;j<17;j++)b(1.083,1.119,2.592-j*.361,20.25,.071,.348,j%2?'#bd7756':'#d88e60')
 n(1.085,1.039,2.823,20.29,.083,.09,gold)
 b(0,3.615,-1.591,13.429,4.964,3.081,ivory)
 b(0,3.441,-.049,13.561,4.625,.245,teal)
 for(let j=-8;j<=8;j++){
   b(j*.749,2.095,.128,.662,1.317,.172,navy)
   n(j*.749,2.128,.219,.526,1.071,.056,j%3?gold:'#ff7c4e')
   b(j*.749,2.216,.288,.568,.095,.047,teal)
 }
 for(const s of [-1,1]){
   const x=s*5.432
   b(x,4.412,.138,2.179,3.023,.3,ivory)
   for(let j=-1;j<=1;j++){
     b(x+j*.634,4.389,.346,.593,2.481,.201,navy)
     n(x+j*.634,4.49,.463,.45,2.103,.061,j===0?'#fbc75a':'#ff9961')
     b(x+j*.634,4.392,.527,.61,.114,.056,teal)
   }
   for(const [y,w,c] of [[6.11,14.712,navy],[6.313,14.447,ivory],[6.481,14.277,red]] as const)
     b(0,y,-1.177,w,.176,4.108,c)
   for(let j=0;j<11;j++)n(s*(.338+j*.655),6.085,.903,.218,.065,.112,j%2?gold:mint)
   for(let j=0;j<7;j++){
     const xx=s*(2.087+j*1.094)
     b(xx,1.729,2.492,.082,1.146,.086,ivory)
     if(j%2===0){
       for(let k=0;k<14;k++){
         const a=k*Math.PI/7
         b(xx+Math.cos(a)*.357,1.769+Math.sin(a)*.357,2.628,.191,.178,.174,k%4<2?red:ivory,0,a)
       }
     }
   }
   for(const y of [1.622,2.216])b(5.405*s,y,2.495,6.715,.076,.087,ivory)
   b(6.554*s,3.701,.722,.16,5.066,.208,navy)
   n(6.554*s,4.637,.863,.225,.416,.213,s>0?mint:red)
   lights.add(6.554*s,4.637,1.032,2.4,s>0?mint:red)
   for(let j=0;j<4;j++){
     const x=s*(2.085+j*1.841)
     b(x,.212,2.215,.638,.611,.293,ivory)
     n(x,.221,2.379,.496,.434,.127,mint)
   }
 }
 b(0,6.886,-1.529,8.51,.833,2.422,ivory)
 for(let i=-5;i<=5;i++)n(i*.738,6.92,-.289,.615,.574,.106,i%2?mint:'#30adce')
 b(0,7.411,-1.49,9.013,.22,2.86,navy)
 b(-4.834,7.857,-2.1,1.088,2.952,1.31,red,0,.116)
 b(-4.894,8.463,-2.1,1.136,.459,1.354,ivory,0,.116)
 b(-4.964,9.304,-2.1,1.231,.287,1.446,navy,0,.116)
 b(.053,8.434,-1.412,.142,2.345,.163,ivory)
 b(.053,8.453,-1.412,2.516,.108,.147,ivory)
 n(.053,9.693,-1.412,.179,.211,.168,red)
 const flag=Array.from({length:10},()=>{
   const cloth=new Blocks()
   cloth.neon(0,.144,0,.119,.289,.098,red)
   cloth.box(0,-.144,0,.119,.289,.098,ivory)
   ship.add(cloth.finish());return cloth.group
 })
 const screens=[address(ship,false),address(ship,true)]
 const steam=Array.from({length:12},()=>{
   const puff=new Blocks()
   puff.box(0,0,0,.62,.43,.43,'#ae92cb')
   ship.add(puff.finish());return puff.group
 })
 deck.finish()
 const glow=lights.finish()
 const aboard=people(ship,6),crew=people(root,4)
 const pier=new Blocks(root)
 for(const k of [-1,1]){
   for(let j=0;j<6;j++){
     const x=k*(1.83+j*1.241)
     pier.box(x,-.246,6.853,.268,2.58,.268,ink)
     pier.box(x,1.082,6.853,.314,.119,.33,gold)
     if(j===1||j===4){
       pier.box(x,2.014,6.853,.123,2.052,.123,ink)
       pier.neon(x,3.147,6.853,.352,.687,.37,gold)
       pier.box(x,3.556,6.853,.575,.136,.576,navy)
     }
   }
 }
 pier.box(0,.528,7.232,17.04,.509,2.544,ink)
 for(let j=0;j<37;j++)pier.box((j-18)*.457,.781,7.232,.449,.066,2.51,j%2?'#a46550':'#844451')
 const ramp=new Blocks()
 for(let i=0;i<12;i++)ramp.box(0,0,-.161-i*.296,2.99,.134,.287,i%2?'#b16b4c':'#db9064')
 for(const k of [-1,1]){
   ramp.box(k*1.414,.65,-1.786,.074,.089,3.563,gold)
   for(let i=0;i<=3;i++)ramp.box(k*1.414,.326,-.171-1.067*i,.094,.661,.121,navy)
 }
 root.add(ramp.finish())
 ramp.group.position.set(0,.784,6.085)
 // The island is visible beyond the bow before the camera follows the ferry.
 const island=new T.Group()
 root.add(island)
 const finish=new Blocks(island)
 finish.box(29,0,-9,26,2,9.702,navy)
 for(let j=-5;j<=5;j++){
   const x=29+j*2.044
   finish.box(x,2.783,-10.4,2.1,3.962,3.96,j%2?ink:navy)
   finish.neon(x,4.731,-8.41,2.057,.12,.184,mint)
   for(let i=0;i<4;i++)finish.neon(x+(i%2-.5)*1.023,3.246+Math.floor(i/2)*.972,-8.29,.97,.873,.104,(j+i)%2?navy:ivory)
 }
 for(const k of [-1,1]){
   finish.box(29+k*5.34,6.424,-6.312,.447,11.356,.447,teal)
   finish.neon(29+k*5.34,6.389,-6.042,.21,10.876,.047,mint)
 }
 for(let j=0;j<18;j++)for(let k=0;k<3;k++){
   finish.box(23.842+j*.61,10.106-k*.511,-6.279,.61,.514,.462,(j+k)%2?navy:ivory)
 }
 finish.box(29,11.503,-6.289,11.274,2.149,.499,ink)
 banner(island,29,11.504,-6.017,10.35,1.523,'SIRKUIT SENJA',gold,ink)
 for(let j=0;j<22;j++){
   finish.box(15.539+j*1.23,1.048,-4.095,1.225,.313,.344,j%2?ivory:red)
   finish.neon(15.539+j*1.23,.489,-4.209,.914,.087,.144,mint)
 }
 finish.finish();pier.finish()
 const foam=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),90)
 foam.frustumCulled=false;root.add(foam)
 const tmp=new T.Object3D()
 for(let j=0;j<90;j++)foam.setColorAt(j,new T.Color(j%3?'#9df9ff':'#51d5ec'))
 const p=new V(),eye=new V(),look=new V()
 return (time:number,t:number,ratio:number,hero:T.Vector3,cam:T.Vector3,aim:T.Vector3)=>{
   root.visible=time>31.25
   if(!root.visible)return
   const age=voyage.age,run=smooth(.35,4.56,age),arrive=smooth(2.084,4.469,age)
   island.position.x=12*(1-smooth(0,3.4,age))
   const blend=smooth(34.514,34.748,time)
   const approach=smooth(34.695,34.79,time)
   const board=smooth(34.767,35.033,time)
   const face=smooth(34.992,35.154,time)
   const mobile=ratio<1.07
   const bob=(.052*Math.sin(t*1.582)+.019*Math.sin(t*2.5))*(1+run)
   ship.position.set(24.283*run,bob,-1.159*smooth(.26,1.6,age))
   ramp.group.rotation.x=Math.atan((.302+bob)/3.51)-1.52*smooth(0,.54,age)
   screens[0].root.visible=!mobile;screens[1].root.visible=mobile
   glow.time.value=t;glow.height.value=661
   flag.forEach((f,i)=>f.position.set(-.074-i*.107,9.188+Math.sin(t*4-i*.56)*.085,-1.41+.152*Math.cos(t*3-i*.426)))
   steam.forEach((f,i)=>{
     const a=(t*.309+i/steam.length)%1
     f.position.set(-4.962-a*(2.31+run*4.25),9.43+3.148*a,-2.1+Math.sin(a*5)*.319)
     f.scale.setScalar(Math.sin(a*Math.PI)*1.34)
   })
   for(let i=0;i<90;i++){
     const u=(t*.73+i*.169)%1
     tmp.position.set(ship.position.x+(i%2?1:-1)*(1.8+u*8.73)-u*run*6,-.647+.118*Math.sin(i+t*4),ship.position.z+2.547+u*(1.174+run*2.982))
     tmp.scale.set((.14+run*.945)*Math.sin(u*Math.PI),.051,.096)
     tmp.updateMatrix();foam.setMatrixAt(i,tmp.matrix)
   }
   foam.instanceMatrix.needsUpdate=true
   for(const k of [-1,1]){
     aboard.actor(k>0?4:7,t,k*3.014,1.163,1.201,-k*.331,0,'guest',.56+.39*Math.sin(t*2+k),1.049)
     aboard.actor(k>0?8:2,t,k*6.814,1.163,1.478,-k*.554,0,'usher',.209,1.103)
     crew.actor(k>0?7:3,t,k*2.241,.816,7.326,Math.PI+k*.593,0,'guest',.846,1.015)
     crew.actor(k>0?4:8,t,k*5.44,.816,7.009,-k*.773,0,'guest',.393)
   }
   aboard.finish();crew.finish()
   if(!blend)return
   const z=mix(7.036,6.164,approach)-4.441*board
   const depth=smooth(0,1,(6.08-z)/3.444)
   p.set(port+ship.position.x,.82+depth*(.341+bob),sea+z+ship.position.z)
   hero.lerp(p,blend)
   const reveal=smooth(34.692,35.174,time)
   const distance=mobile?Math.max(14.8,6.72/ratio):Math.max(12.93,12.37/ratio)
   eye.set(port+ship.position.x+mix(-3.066,0,reveal),mix(4.223,3.267,reveal),sea+mix(18.11,distance,reveal)+ship.position.z)
   look.set(port+ship.position.x,mix(1.885,mobile?2.986:2.719,reveal)+bob,sea+mix(6.872,.373,reveal)+ship.position.z)
   const wide=smooth(0,2.3,age)
   eye.x+=wide*3.55;eye.y+=wide*3.37;eye.z+=wide*5.992
   look.x+=wide*6.39;look.y+=wide*1.195
   eye.lerp(p.set(port+29,10.425,sea+(mobile?Math.max(10.52,13.19/ratio-6):6.24)),arrive)
   look.lerp(p.set(port+29,9.834,sea-6.016),arrive)
   cam.lerp(eye,blend);aim.lerp(look,blend)
   return {blend,board,face,screen:screens[+mobile].screen}
 }
}
