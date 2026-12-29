import * as T from 'three'
import {Blocks} from './blocks'
import {people} from './people'
import {clamp,smooth,windowAt,streetTiming} from './story'

const tyre='#151931',dark='#27273e',silver='#afc4ce',glass='#25627f',cream='#fff1cb'
const red='#ff3248',yellow='#ffbd34',aqua='#86ebfa'
const up=.177
export const {cycleLength,walkStart,walkEnd}=streetTiming

// Both lanes, the crossing signal and the schoolchildren use a single clock.
// The second pair always stops short of the first marking, even after a seek.
export function trafficAt(t:number){
 const approach=1-(1-clamp((t-1.24)/3.172))**2
 const leave=clamp((t-11.885)/3.898)**1.61
 const left=-21+16.04*approach+26*leave
 const right=21-17.123*approach-24.885*leave
 return {left,right,car:18-t*9.41,scooter:-23.6+t*9.225,
   waiting:t>=4.412&&t<=11.885,walk:t>=walkStart&&t<walkEnd,
   slow:t>2.734&&t<=4.412}
}
export function pupilAt(t:number,i:number){
 const wait=smooth(.196+i*.305,3.727+i*.138,t)
 const move=clamp((t-4.746-i*.246)/5.582)
 const turn=clamp((t-10.405-i*.246)/4.025)
 const side=i%2===0?1:-1
 const x=[1.018,.372,-.291,-.976][i]+side*(1-wait)*.126+turn*10.234
 const z=-7.122+2.878*wait+8.696*move+.656*turn
 const y=up*(1-windowAt(z,-3.754,-3.215,3.221,3.75))+.023
 const stride=Math.sin((wait*3.14+move*8.696+turn*10.234)*7.573+i*.61)
 const step=Math.max(windowAt(wait,0,.26,.74,1),windowAt(move,0,.067,.943,1),windowAt(turn,0,.095,.914,1))
 const heading=1.544*smooth(0,.163,turn)+side*.456*windowAt(t,3.054,3.628,4.16,4.576)
 return {x,y,z,heading,stride:step*stride,move}
}

function wheels(parent:T.Group,x:number,z:number,r:number,bike=false){
 const axle=new Blocks()
 for(const side of bike?[0]:[-1,1]){
   const k=side*z
   for(let j=0;j<4;j++)axle.box(0,0,k,r*1.892,r*.797,bike?.159:.262,tyre,0,j*Math.PI/4)
   for(const dir of (bike?[-1,1]:[side])){
     const outside=k+dir*(bike?.082:.134)
     for(let j=0;j<3;j++)axle.box(0,0,outside,r*1.231,r*.514,.039,silver,0,j*Math.PI/3)
     axle.box(0,0,outside+.023*dir,r*.688,r*.69,.025,dark,0,.785)
     axle.box(r*.191,0,outside+.044*dir,r*.288,r*.29,.019,cream)
   }
 }
 const group=axle.finish()
 group.position.set(x,r,0);parent.add(group)
 return group
}

function vehicle(road:T.Group,bike:boolean,color:string,reverse:boolean){
 const body=new Blocks(),b=body.box,n=body.neon
 const shadow=(w:number,d:number)=>b(0,.012,0,w,.013,d,'#212037')
 if(bike){
   shadow(1.989,.547)
   // Scooter frame, exposed fork, lights and rear luggage rack.
   b(.006,.342,0,1.543,.14,.342,dark)
   b(-.389,.538,0,1.05,.339,.491,color)
   b(-.34,.739,0,.938,.104,.444,tyre)
   b(-.753,.481,.207,.531,.135,.173,silver,0,.127)
   b(-.784,.481,-.207,.531,.135,.172,silver)
   b(.573,.713,0,.259,.848,.409,color,0,.256)
   b(.672,.318,0,.089,.544,.208,silver,0,.281)
   b(.604,1.158,0,.349,.223,.351,color)
   b(.538,1.116,0,.111,.106,.804,tyre)
   n(.782,1.157,0,.056,.136,.311,cream)
   n(-.921,.659,0,.066,.09,.287,red)
   b(-.849,.718,0,.37,.063,.478,tyre)
   // Small helmeted rider leaning over the handlebars.
   b(-.163,1.072,0,.453,.619,.481,'#237b7b',0,-.15)
   b(-.386,1.076,0,.206,.453,.423,'#d98435',0,-.15)
   b(-.074,1.614,0,.531,.493,.516,'#ef9b67')
   b(-.162,1.722,0,.523,.537,.626,cream)
   b(-.047,1.928,0,.584,.168,.549,cream)
   b(.179,1.75,0,.214,.236,.588,glass)
   b(.245,1.792,0,.128,.045,.607,aqua)
   for(const s of [-1,1]){
     b(-.057,1.639,s*.305,.232,.215,.085,tyre)
     b(-.054,1.635,s*.359,.102,.107,.03,color)
     b(.168,1.165,s*.277,.611,.154,.168,'#3ca2a4',0,-.263)
     b(.462,1.093,s*.306,.148,.168,.156,'#ffb176')
     b(.058,.78,s*.202,.544,.174,.163,dark)
     b(.298,.577,s*.219,.181,.384,.147,dark)
     b(.349,.393,s*.217,.322,.12,.186,cream)
     b(.574,1.224,s*.344,.042,.345,.044,silver,0,.257)
     b(.514,1.42,s*.344,.156,.106,.135,dark)
   }
 }else{
   shadow(3.937,1.827)
   b(0,.475,0,3.961,.451,1.676,dark)
   b(0,.801,0,4.061,.611,1.781,color)
   b(-.139,1.206,0,3.156,.364,1.728,color)
   b(-.214,1.512,0,2.825,.578,1.612,glass)
   b(-.293,1.85,0,2.838,.159,1.677,cream)
   b(-.336,1.943,0,2.413,.057,1.471,color)
   b(1.181,1.511,0,.202,.781,1.553,glass,0,.473)
   b(2.042,.771,0,.073,.321,.91,tyre)
   b(2.086,.629,0,.047,.116,.439,cream)
   for(const s of [-1,1]){
     const zz=s*.817
     b(-.187,1.55,zz,.109,.587,.083,dark)
     b(-1.524,1.54,zz,.156,.609,.098,color)
     b(1.211,1.543,zz,.116,.699,.077,cream,0,.463)
     b(-.216,1.712,zz,2.527,.063,.029,aqua)
     b(.732,1.458,zz,.328,.359,.023,'#aa775c')
     b(.702,1.605,zz,.377,.155,.036,tyre)
     b(.846,1.428,zz+s*.023,.044,.078,.034,dark)
     b(1.23,1.231,s*.958,.278,.199,.197,color)
     b(.109,.922,s*.903,.224,.064,.033,silver)
     b(-1.273,.922,s*.903,.224,.064,.033,silver)
     b(-.041,.551,s*.902,3.729,.078,.032,cream)
     b(1.987*s,.439,0,.157,.214,1.823,silver)
     n(2.056,.791,s*.642,.062,.194,.438,'#fff2ab')
     n(-2.044,.883,s*.691,.051,.212,.327,red)
   }
 }
 const car=body.finish();road.add(car)
 car.rotation.y=reverse?Math.PI:0
 const axles=[-1,1].map(side=>wheels(car,side*(bike?.734:1.253),.84,bike?.283:.396,bike))
 const brake=new Blocks()
 for(const s of [-1,1])brake.neon(bike?-.963:-2.092,bike?.648:.877,s*(bike?.076:.688),.053,bike?.091:.237,bike?.144:.359,'#ff9685')
 const stop=brake.finish();car.add(stop)
 return (x:number,braking=false)=>{
   car.visible=Math.abs(x)<18.192
   if(!car.visible)return
   const k=1-smooth(15.421,18.182,Math.abs(x))
   car.position.set(x,-(1-k)*2.33,reverse?1.727:-1.711)
   car.scale.setScalar(Math.max(k,.001))
   stop.visible=braking
   for(const wheel of axles)wheel.rotation.z=(reverse?x:-x)/(bike?.283:.396)
 }
}

export function traffic(road:T.Group){
 const car=vehicle(road,false,'#ef5061',true),scooter=vehicle(road,true,'#35d1c4',false)
 const taxi=vehicle(road,false,yellow,false),bike=vehicle(road,true,'#ef4646',true)
 const crowd=people(road,6)
 return (t:number,phase:number)=>{
   const traffic=trafficAt(phase)
   car(traffic.car);scooter(traffic.scooter)
   taxi(traffic.left,traffic.waiting||traffic.slow)
   bike(traffic.right,traffic.waiting||traffic.slow)
   for(let i=0;i<4;i++){
     const p=pupilAt(phase,i)
     const scale=(.802+.032*(i%3))*Math.max(.001,windowAt(phase,0,.573,15.27,cycleLength))
     crowd.actor(i+2,t,p.x,p.y,p.z,p.heading,p.stride,'pupil',
       (i===0||i===3)?.85*windowAt(p.move,.025,.182,.742,.974):0,scale)
   }
   // The duty teacher stays on the pavement throughout the crossing.
   crowd.actor(5,t,2.791,.198,-4.019,-.508,0,'worker',.81*windowAt(phase,4.36,4.765,10.99,11.684),1.029)
   crowd.actor(2,t,-3.241,.207,-6.14,.427,0,'guest',.68*windowAt(phase,1.084,1.816,3.374,4.06),1.034)
   crowd.finish()
   return traffic
 }
}

