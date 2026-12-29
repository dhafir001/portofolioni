import * as T from 'three'
import {Blocks,glows} from './blocks'
import {banner} from './signs'

const ink='#1e1a3b',blue='#21385a',blueTrim='#326381',copper='#c97046',oak='#6e3647'
const gold='#ffbd59',cream='#fff0b7',jade='#418e78',coral='#f6626b'

// A little moon over the door marks the writer's room from across the water.
export function porch(root:T.Group){
 const shell=new Blocks(root),b=shell.box,n=shell.neon,lights=glows(root)
 const bulbs:T.Group[]=[]
 const windowBox=(k:number)=>{
  const x=k*3.964
  b(x,2.31,.274,2.528,2.54,.251,oak)
  b(x,2.345,.41,2.338,2.341,.104,ink)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    n(x+(i-1)*.727,1.593+j*.748,.478,.645,.678,.078,['#ec6e4d','#ffac54','#ffdc84'][j])
  }
  for(const s of [-1,1]){
    b(x+s*1.203,2.263,.442,.107,2.414,.132,copper)
    b(x+s*.981,2.758,.551,.222,1.347,.086,'#a83050')
    b(x+s*.814,3.093,.546,.177,.673,.082,'#e35161')
    b(x+s*.652,3.253,.553,.169,.351,.093,coral)
    n(x+s*.976,2.161,.623,.262,.079,.1,gold)
  }
  // Books, shadows and the flower box are separate from the glass.
  for(let j=0;j<6;j++){
    const h=.241+.263*Math.sin(j*2.13)**2
    b(x+(j-2.5)*.166,1.262+h/2,.62,.153,h,.159,[ink,'#704151','#263c55'][j%3])
    b(x+(j-2.5)*.166,1.33,.707,.104,.036,.033,gold)
  }
  for(let j=0;j<4;j++){
    b(x,3.622+j*.117,.709-.124*j,2.844,.127,.311,j===0?copper:blueTrim)
    if(!j)for(let m=-5;m<=5;m++)b(x+m*.243,3.513,.821,.135,.105,.114,m%2?oak:gold)
  }
  b(x,.921,.598,2.516,.455,.739,oak)
  b(x,.903,.994,2.453,.259,.087,copper)
  for(const y of [.681,1.117])b(x,y,.613,2.71,.117,.883,ink)
  for(let j=0;j<14;j++){
    const u=x-1.17+.181*j,h=.168+.247*Math.cos(j+k)**2
    b(u,1.122+h*.5,.86,.243,h,.392,[jade,'#286061','#6ab16a'][j%3])
    if(j%2===0){
      const c=[coral,cream,'#ef7ead',gold][j/2%4]
      b(u,1.12+h,1.069,.189,.102,.095,c)
      b(u,1.12+h,1.071,.105,.183,.102,c)
      n(u,1.12+h,1.13,.061,.067,.048,gold)
    }
  }
 }
 b(0,4.72,-4.372,12.622,.282,10.93,ink)
 for(let j=0;j<10;j++){
   const w=13.12-.335*j,z=1.233-.479*j,y=4.916+j*.19
   b(0,y,-4.635,w,.206,(z+4.635)*2,j%2?blue:'#1e455e')
   b(0,y+.059,z,w+.054,.067,.102,j===0?gold:blueTrim)
 }
 b(-4.087,6.333,-3.283,1.102,2.314,.992,oak)
 for(let j=0;j<6;j++)b(-4.087,6.314+j*.24,-3.283,1.16,.081,1.054,copper)
 b(-4.087,7.635,-3.283,1.399,.214,1.303,ink)
 for(const k of [-1,1]){
   windowBox(k)
   for(const x of [2.325,5.797]){
     b(k*x,2.318,.391,.266,4.682,.425,ink)
     b(k*x,2.345,.612,.144,4.253,.076,oak)
     for(const y of [.26,3.998,4.424]){
       b(k*x,y,.401,.427,.229,.516,copper)
       n(k*x,y+.106,.427,.433,.042,.524,gold)
     }
   }
   b(k*4.264,.279,.312,3.402,.526,.273,blue)
   n(k*4.264,.544,.426,3.415,.05,.133,copper)
   // Two porch lanterns with finials, shade and a warm pool of light.
   const x=2.29*k
   b(x,3.663,.886,.107,.134,1.02,ink)
   b(x,3.385,1.324,.077,.626,.067,oak)
   for(const h of [2.407,3.122]){
     b(x,h,1.324,.557,.138,.534,ink)
     n(x,h+.042,1.349,.57,.042,.554,gold)
   }
   n(x,2.76,1.324,.391,.648,.427,'#ffa842')
   n(x,2.757,1.393,.314,.484,.403,cream)
   n(x,2.242,1.324,.147,.147,.161,gold,0,.785)
   lights.add(x,2.741,1.62,1.83,'#ff9c38')
   for(let j=0;j<10;j++){
     const u=2.761+j*.377,y=4.611-.304*Math.sin(j*Math.PI/9)
     b(k*u,y,1.094,.394,.044,.053,ink,0,k*.117*(j-4.5)/4.5)
     if(j%2){
       const bulb=new Blocks()
       bulb.neon(0,0,0,.129,.165,.13,[cream,gold,'#6cffe2'][j%3])
       bulb.group.position.set(k*u,y-.108,1.101)
       root.add(bulb.finish());bulbs.push(bulb.group)
     }
   }
 }
 // A projecting gable and copper outline leave the centre aisle unobstructed.
 for(let j=0;j<15;j++){
   const w=6.42-.417*j,y=4.802+.152*j
   b(0,y,-.623,w,.178,4.156,j%2?blue:'#252745')
   for(const s of [-1,1]){
     b(s*w/2,y+.051,-.51,.409,.212,4.383,oak)
     b(s*w/2,y+.069,1.71,.422,.139,.201,copper)
     n(s*w/2,y+.103,1.813,.414,.039,.045,gold)
   }
 }
 // Pixel crescent, inset in a round attic window.
 for(let j=-5;j<=5;j++){
   const w=Math.round(Math.sqrt(30-j*j))*2+1
   b(0,5.723+.121*j,1.49,w*.123,.124,.111,copper)
   if(Math.abs(j)<5)b(0,5.723+.121*j,1.563,(w-2)*.122,.125,.073,ink)
 }
 const moon=['...###..','..###...','.###....','.###....','.###...#','..######','...####.']
 moon.forEach((row,j)=>[...row].forEach((v,i)=>{
   if(v==='#')n((i-3.89)*.104,5.741+(3-j)*.113,1.629,.106,.116,.047,cream)
 }))
 for(const k of [-1,1]){
   n(k*1.053,5.569,1.484,.112,.401,.076,gold)
   n(k*1.053,5.569,1.487,.313,.118,.076,cream)
 }
 b(0,4.085,.832,5.231,1.12,1.274,ink)
 for(const k of [-1,1]){
   b(0,4.085+k*.527,1.493,5.236,.083,.126,copper)
   n(0,4.085+k*.454,1.533,5.19,.041,.079,gold)
   b(k*2.577,4.084,1.52,.088,1.025,.119,copper)
   n(k*2.428,4.085,1.579,.186,.186,.083,gold,0,.785)
 }
 banner(root,0,4.072,1.477,4.487,.811,'KAMAR DHAFIR',cream,ink)
 // Slate walkway and little brass stars leading to the front door.
 for(let j=0;j<5;j++){
   b(0,.006,.468+j*.656,3.591,.029,.641,j%2?blue:blueTrim)
   for(const k of [-1,1])n(k*1.692,.024,.468+j*.656,.041,.021,.631,gold)
   if(j%2===0)b(0,.025,.468+j*.656,.176,.014,.176,gold,.785)
 }
 shell.finish()
 const lamps=lights.finish()
 return (t:number)=>{
   lamps.time.value=t;lamps.height.value=532
   bulbs.forEach((bulb,i)=>bulb.scale.setScalar(.94+.159*Math.sin(2.45*t+i)))
 }
}
