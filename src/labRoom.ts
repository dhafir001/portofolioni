import * as T from 'three'
import {Blocks,random} from './blocks'
import {banner,sign} from './signs'
import {people} from './people'

const dark='#191831',steel='#39375c',slate='#525184',plum='#6f4064',lilac='#a68cce'
const aqua='#62ffed',pink='#ff659b',cream='#fff3be',orange='#ff9d46',gold='#ffce66'
const wood='#ad5846',edge='#f49966',black='#0b1026'
const pi=Math.PI
function plant(s:Blocks,x:number,y:number,z:number,u:number){
 const b=s.box
 b(x,y+.21*u,z,.49*u,.42*u,.49*u,'#c56559')
 b(x,y+.42*u,z,.59*u,.1*u,.59*u,'#ffac71')
 b(x,y+.475*u,z,.49*u,.029*u,.49*u,dark)
 for(let j=-2;j<=2;j++){
   const h=1-Math.abs(j)*.18
   b(x+j*.116*u,y+(.44+h*.41)*u,z+.1*Math.cos(j*3)*u,.189*u,h*u,.17*u,['#27b096','#62e797','#168377','#95e16c','#29a678'][j+2],0,-.31*j)
 }
}
function chair(s:Blocks,x:number,z:number,fabric:string){
 const b=s.box
 b(x,.24,z,.153,.36,.153,slate)
 for(let j=0;j<5;j++){
   const a=j*1.257
   b(x+.183*Math.sin(a),.112,z+.183*Math.cos(a),.076,.065,.351,dark,a)
   b(x+.339*Math.sin(a),.065,z+.339*Math.cos(a),.122,.124,.098,black,a)
 }
 b(x,.347,z,.787,.135,.706,dark)
 b(x,.404,z,.723,.104,.678,fabric)
 b(x,.788,z+.402,.672,.828,.16,dark)
 b(x,.855,z+.314,.634,.695,.084,fabric)
 b(x,.934,z+.489,.441,.086,.031,slate)
 for(const k of [-1,1])b(x+.327*k,.887,z+.393,.06,.64,.179,fabric)
}
export function entrance(root:T.Group){
 const frame=new Blocks(root),b=frame.box,n=frame.neon
 // Recessed double sliding doors and a small landing over the sea.
 b(0,-.34,1.94,5.39,.67,4.41,steel)
 for(let j=0;j<10;j++)b(0,-.035,.218+j*.417,5.34,.084,.399,j%2?plum:'#734664')
 b(0,-1.96,-6,12.8,3.88,12.27,dark)
 b(0,4.26,-.126,12.36,2.03,.42,steel)
 for(const k of [-1,1]){
   b(k*3.84,1.77,-.22,4.75,3.63,.49,dark)
   b(k*6.08,2.54,-5.96,.44,5.25,11.97,steel)
   b(k*3.213,2.035,.06,2.799,2.738,.12,slate)
   b(k*3.213,2.035,.129,2.59,2.517,.07,'#183059')
   for(let j=0;j<10;j++){
     const x=k*(2.086+.248*j)
     b(x,1.21,.175,.229,.41+.51*Math.sin(j*1.32)**2,.04,'#4d60aa')
     for(let l=0;l<3;l++)n(x,1.077+l*.149,.201,.113,.051,.031,[gold,pink,aqua][(j+l)%3])
   }
   for(let j=0;j<3;j++)b(k*(1.918+1.289*j),2,.245,.076,2.64,.092,steel)
   b(k*3.208,2.63,.247,2.64,.073,.093,steel)
   b(k*3.208,3.099,.247,2.64,.123,.098,slate)
   b(k*3.2,.69,.286,2.97,.17,.54,plum)
   n(k*3.2,.763,.579,2.86,.047,.054,pink)
   for(const x of [1.588,4.878,5.913]){
     b(k*x,2.379,.203,.3,4.78,.45,steel)
     n(k*x,2.379,.438,.063,4.19,.058,x>4?pink:aqua)
   }
   for(let j=0;j<7;j++){
     const y=1+j*.444
     b(5.405*k,y,.136,.636,.343,.286,slate)
     n(5.405*k,y,.297,.42,.079,.094,j%3?aqua:gold)
   }
   b(k*2.08,.017,1.98,.13,.022,3.81,orange)
   plant(frame,k*2.088,.006,1.022,.946)
   b(k*1.565,1.296,.492,.28,.489,.094,dark)
   n(k*1.565,1.362,.553,.2,.167,.04,gold)
   for(let j=0;j<9;j++)n(k*(1.841+j*.458),3.444,.699,.258,.083,.119,j%2?gold:cream)
 }
 b(0,5.399,-5.81,12.831,.301,12.62,slate)
 b(0,5.299,.347,12.61,.079,.379,aqua)
 b(0,3.61,.406,11.6,.239,1.02,plum)
 b(0,4.468,.423,9.9,1.523,.317,dark)
 for(const s of [-1,1]){
   n(0,4.467+s*.684,.597,9.64,.062,.092,s>0?aqua:pink)
   // Pixel keycaps either side of the illuminated nameplate.
   b(4.079*s,4.453,.614,1.118,.973,.219,slate)
   b(4.079*s,4.48,.746,1.042,.828,.102,black)
   for(let j=-3;j<=3;j++)n((4.23-.082*Math.abs(j))*s,4.484+j*.086,.812,.163,.089,.06,aqua)
 }
 banner(root,0,4.472,.6,6.65,1.18,'LAB KOMPUTER',cream,dark)
 frame.finish()
 const doors=[-1,1].map(k=>{
   const door=new Blocks(),b=door.box,n=door.neon
   b(0,1.621,0,1.477,3.247,.172,steel)
   b(0,1.77,.096,1.273,2.716,.062,black)
   b(0,1.99,.144,1.15,1.931,.059,'#264476')
   n(-k*.628,1.656,.184,.062,2.828,.067,aqua)
   for(let j=-3;j<=3;j++)n((.06-.084*Math.abs(j))*k,1.75+j*.097,.192,.161,.098,.038,gold)
   for(let j=0;j<4;j++)b(0,.549+j*.106,.154,.72,.041,.034,slate)
   root.add(door.finish());return door.group
 })
 const host=people(root,1)
 return (t:number,opening:number)=>{
   doors.forEach((door,i)=>door.position.set((i?1:-1)*(.738+1.521*opening),0,-.15))
   host.actor(10,t,-1.74,.011,2.52,.54,0,'guest',.56+.287*Math.sin(t*2.14),1.05)
   host.finish()
 }
}

function windowView(room:T.Group){
 const sky=sign(room,0,3.01,-12.14,10.53,3.45,(g,W,H)=>{
   const rand=random(77)
   g.scale(W/360,H/118)
   const bg=g.createLinearGradient(0,0,0,118)
   bg.addColorStop(0,'#17205b');bg.addColorStop(.62,'#8552b3');bg.addColorStop(1,'#ff8379')
   g.fillStyle=bg;g.fillRect(0,0,360,118)
   for(let i=0;i<123;i++){
     g.fillStyle=i%2?cream:'#80b6ff'
     g.fillRect(Math.floor(rand()*360),Math.floor(rand()*80),1,1)
   }
   for(let j=-10;j<=10;j++){
     const r=Math.round(Math.sqrt(104-j*j))
     g.fillStyle=cream;g.fillRect(277-r,26+j,r*2,1)
   }
   for(let layer=0;layer<3;layer++)for(let x=0;x<360;x+=9){
     const y=35+layer*17+Math.floor(rand()*39)
     g.fillStyle=['#594288','#31386f','#181c46'][layer];g.fillRect(x,y,9,118-y)
     g.fillRect(x+1,y-2,6,3)
     if(layer===0)continue
     for(let j=y+3;j<118;j+=4)for(let c=1;c<9;c+=3)if(rand()>.58){
       g.fillStyle=rand()>.53?'#f6ae66':'#6be7ff';g.fillRect(x+c,j,2,2)
     }
   }
 })
 sky.material.map!.magFilter=T.NearestFilter
}

export function roomSet(room:T.Group){
 const set=new Blocks(room),b=set.box,n=set.neon
 const rng=random(125)
 b(0,2.617,-12.327,12.6,5.24,.26,steel)
 windowView(room)
 for(let j=-2;j<=2;j++)b(j*2.59,2.93,-12.061,.112,3.641,.147,dark)
 b(0,1.245,-12.021,11.02,.113,.432,edge)
 b(0,4.805,-12.021,11.023,.117,.432,plum)
 b(0,2.34,-12.016,10.61,.066,.121,dark)
 for(let x=-6;x<6;x++)for(let j=0;j<12;j++)
   b(x+.5,-.053,-j-.49,.989,.109,.989,(x+j)%2?'#47426a':'#413a60')
 for(let j=0;j<4;j++){
   const z=-1.21-2.85*j
   b(0,4.994,z,11.99,.287,.294,dark)
   for(const k of [-1,1]){
     b(k*2.66,4.767,z,3.17,.15,.377,slate)
     n(k*2.66,4.668,z,2.87,.079,.316,cream)
   }
 }
 const stations:{x:number,z:number,yaw:number}[]=[]
 for(const k of [-1,1]){
   n(k*1.44,.014,-3.824,.056,.009,7.5,k<0?pink:aqua)
   n(k*5.81,4.408,-6,.09,.124,11.82,k>0?pink:aqua)
   for(let j=0;j<3;j++){
     const z=-2.118-2.632*j
     b(k*5.79,2.116,z,.129,3.67,2.294,dark)
     b(k*5.699,2.656,z,.19,.117,2.31,edge)
     for(let l=0;l<10;l++){
       const h=.25+rng()*.336
       b(k*5.59,2.719+h*.5,z-.971+l*.187,.286,h,.162,[wood,pink,steel,lilac,'#418596',orange][Math.floor(rng()*6)])
     }
     n(k*5.648,2.556,z,.13,.068,2.062,gold)
     station(k,j,z)
   }
 }
 // Angle the desks toward the walls so the students and their monitors are
 // visible together from the door, with an open lane down the centre.
 function station(k:number,j:number,centreZ:number){
     const desk=new Blocks(),b=desk.box,n=desk.neon
     const x=0,z=0,centreX=k*(j===2?3.211:2.677)
     const yaw=-k*.91
     stations.push({x:centreX,z:centreZ,yaw})
     chair(desk,x,z,'#5966af')
     b(x,.62,z-.834,2.221,.134,1.029,wood)
     b(x,.691,z-.834,2.244,.047,1.054,edge)
     for(const s of [-1,1])b(x+s*.948,.299,z-.828,.118,.618,.882,dark)
     b(x,.884,z-1.075,.168,.326,.182,dark)
     b(x,1.364,z-1.118,1.51,.893,.14,black)
     b(x,1.371,z-1.036,1.393,.754,.042,'#14244b')
     for(let l=0;l<8;l++){
       const w=.25+rng()*.667
       n(x-.604+w*.5+(l%3)*.062,1.649-l*.079,z-1.006,w,.031,.033,[aqua,pink,gold,lilac][(j+l)%4])
     }
     b(x,.741,z-.482,1.041,.053,.326,steel)
     for(let l=0;l<10;l++)b(x-.452+l*.1,.774,z-.482,.081,.032,.201,l===j?aqua:lilac)
     plant(desk,x+k*.885,.715,z-.95,.472)
     b(0,.008,-.416,2.191,.006,1.864,'#322d50')
     b(0,.012,-.416,1.901,.006,1.622,'#292745')
     room.add(desk.finish())
     desk.group.position.set(centreX,0,centreZ);desk.group.rotation.y=yaw
 }
 for(const k of [-1,1]){
   // Books, server blades, live status lamps and a leafy fern.
   b(k*5.016,1.725,-10.87,1.38,3.441,1.479,dark)
   for(let j=0;j<11;j++){
     const y=.255+j*.302
     b(k*5.016,y,-10.087,1.245,.264,.09,slate)
     b(k*5.016,y,-10.021,1.163,.203,.063,black)
     for(let i=0;i<5;i++)n(k*(4.598+i*.135),y,-9.98,.063,.046,.045,rng()>.45?aqua:orange)
   }
   plant(set,3.192*k,.016,-10.676,1.51)
   b(k*2.948,.032,-9.682,.175,.068,2.088,steel)
   b(k*2.948,.352,-9.682,.169,.656,1.707,plum)
 }
 // Main workstation. The seat rolls back so the traveller can step in from the side.
 const seat=new Blocks();chair(seat,0,0,'#cc515d');room.add(seat.finish())
 b(0,.61,-9.733,5.231,.142,1.997,wood)
 b(0,.697,-9.733,5.279,.047,2.023,edge)
 b(0,.72,-9.29,2.396,.017,.968,'#272747')
 n(0,.643,-8.713,5.19,.029,.032,gold)
 for(const k of [-1,1]){
   b(k*2.223,.31,-9.722,.569,.566,1.756,steel)
   for(let j=0;j<2;j++){
     b(k*2.223,.181+.278*j,-8.822,.512,.242,.049,plum)
     b(k*2.223,.213+.278*j,-8.77,.169,.027,.083,gold)
   }
 }
 b(0,.759,-10.24,1.164,.091,.769,'#af8497')
 b(0,1.13,-10.186,.678,.749,.414,'#e7af96')
 b(0,.797,-10.194,.967,.074,.594,'#ffd7ac')
 const fan=new Blocks()
 b(2.037,1.377,-9.876,.759,1.276,1.059,steel)
 b(2.037,1.377,-9.322,.649,1.177,.088,black)
 for(const y of [-.257,.257]){
   for(let j=0;j<16;j++){
     const a=j*pi/8
     n(2.037+.212*Math.cos(a),1.43+y+.212*Math.sin(a),-9.246,.065,.091,.049,j<8?pink:aqua,0,a)
   }
 }
 for(let i=0;i<4;i++)fan.box(0,0,0,.335,.034,.032,'#9e92ed',0,i*pi/4)
 const one=fan.finish(),two=one.clone()
 room.add(one,two)
 one.position.set(2.037,1.173,-9.247);two.position.set(2.037,1.687,-9.247)
 n(2.037,.897,-9.255,.356,.038,.044,gold)
 plant(set,-2.077,.726,-10.13,.912)
 for(let j=0;j<3;j++)b(-1.848,.768+.091*j,-9.332,.548,.084,.404,[plum,aqua,orange][j],-.089*j)
 // Retro mechanical keyboard with raised keys and a mouse on the character's right.
 b(-.515,.764,-8.964,.986,.067,.354,dark)
 const keytops=[cream,'#b2acd4','#7b729f']
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
   if(j===3&&i>2&&i<8)continue
   const space=j===3&&i===2
   b(-.962+.081*i+(space?.203:0),.81,-9.084+.079*j,space?.476:.069,.048,.065,
     space?gold:i===0||i===11?j%2?pink:aqua:keytops[j%3])
 }
 const mouse=new Blocks()
 mouse.box(0,0,0,.157,.086,.211,cream)
 mouse.box(0,.043,-.037,.029,.032,.083,dark)
 mouse.neon(0,0,.103,.104,.027,.018,aqua)
 room.add(mouse.finish())
 const students=people(room,stations.length+1)
 set.finish()
 return (t:number,sit:number,click:number)=>{
   seat.group.position.set(-.517,0,-7.879-sit*.57)
   mouse.group.position.set(.119+click*.022,.778,-8.954-click*.011)
   mouse.group.rotation.x=-click*.11
   one.rotation.z=t*4;two.rotation.z=-t*5
   stations.forEach(({x,z,yaw},i)=>students.actor([4,1,6,2,10,5][i],t,x,.07,z,pi+yaw,0,'coder',.55+.44*Math.sin(t*1.52+i),1.063))
   const patrol=t*.59
   students.actor(7,t,1.644,.014,-3.222+2.079*Math.sin(patrol),pi*(.5-.5*Math.tanh(6*Math.cos(patrol)))-.19,Math.sin(t*7)*Math.abs(Math.cos(patrol)),'guest',.21,1.033)
   students.finish()
 }
}
