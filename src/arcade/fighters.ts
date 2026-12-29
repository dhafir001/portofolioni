import {Art,ink,ivory,amber,mint,pink,rand,clamp} from './pixel'

// Power, footwork, endurance and effective jab distance, in ring units.
const make=(name:string,alias:string,skin:number,hair:string,color:string,power:number,speed:number,tank:number,reach:number)=>
 ({name,alias,skin,hair,color,power,speed,tank,reach})
export const roster=[
 make('Arga','Bara Laut',1,'#2f2038','#ff424b',8,8,8,86),
 make('Jati','Si Kilat',2,'#281d31','#39deff',6,10,9,82),
 make('Bayu','Palu Baja',3,'#221932','#ffad29',10,6,8,87),
 make('Rizal','Angin Utara',0,'#e25b3b','#71eb96',7,8,8,94),
 make('Tio','Badai',1,'#322445','#bb76ff',9,9,6,84),
 make('Nando','Benteng',3,'#241624','#3f8afa',8,6,10,89),
 make('Raka','Sang Elang',2,'#f3ab38','#fa507f',9,7,7,93),
 make('Seno','Ombak',0,'#172137','#2de5b9',7,9,9,85),
 make('Aldo','Serigala',1,'#b1c0d2','#ff6b29',9,8,7,89),
 make('Damar','Guntur',3,'#312243','#ffda4b',10,7,7,82),
 make('Bimo','Panah',2,'#971a40','#6ab5ff',6,10,8,92),
 make('Yuda','Karang',0,'#3b2244','#e645ff',8,7,10,84)
]
const tones=[['#ffc691','#cd694c','#8d3945'],['#ee9b5f','#bd5343','#803141'],['#cf7344','#93353b','#5c2335'],['#a05539','#733243','#431934']]
const stripe='#ffffff55',shadow='#19092c62'
export function face(p:Art,id:number,x:number,y:number,hit=false){
 const f=roster[id],hair=f.hair,[a,b,c]=tones[f.skin]
 p.at(x,y,1,()=>{
   p.slab(-17,-16,33,33,ink,5);p.slab(-15,-14,29,29,c,4)
   p.slab(-11,-12,25,26,b,4);p.slab(-6,-9,20,21,a,3)
   p.slab(-17,-2,7,9,b);p.box(-15,0,3,4,c);p.box(1,6,7,1,b)
   if(id!==5){
     p.slab(-16,-18,33,13,ink,3);p.slab(-15,-16,31,10,hair,2)
     p.box(-15,-10,6,12,hair);p.box(-15,-9,4,8,shadow)
     p.box(-10,-15,17,2,stripe)
   }else{p.box(-7,-13,16,2,a);p.box(-3,-12,9,2,stripe)}
   switch(id){
     case 0:case 8:case 10:
       for(let j=0;j<5;j++){
         const dx=j*6-15,dy=-21-((id+j)%3)*2
         p.line(dx,dy,dx+3,-15,ink,6);p.line(dx+1,dy+1,dx+4,-14,hair,5);p.box(dx+1,dy+2,2,3,stripe)
       }break
     case 1:case 6:
       p.slab(-5,-27,15,16,ink);p.slab(-3,-25,11,15,hair);p.box(0,-24,3,7,stripe)
       p.box(-15,-12,12,9,c);p.box(-13,-9,9,1,a);break
     case 2:case 9:
       for(let j=0;j<7;j++){
         const dx=-14+j*5,y=-12-Math.sin(.53*j)*6
         p.oval(dx,y,6,6,ink);p.oval(dx,y,5,5,hair);p.box(dx-2,y-4,4,1,stripe)
       }break
     case 3:case 7:
       p.slab(-13,-24,23,13,hair,4);p.box(-9,-22,13,2,stripe);p.box(5,-11,6,8,hair);break
     case 4:p.oval(-7,-23,7,6,ink);p.box(-10,-27,6,7,hair);p.box(-13,-20,13,3,f.color);break
     case 11:p.box(-16,-20,32,9,hair);p.box(-14,-19,27,2,stripe);p.box(-12,-11,24,5,hair)
   }
   if([1,3,9,11].includes(id)){
     p.line(-16,-9,-26,-5,f.color,4);p.box(-17,-12,34,5,f.color);p.box(-15,-12,29,1,ivory)
     p.box(5,-12,4,5,ivory)
   }
   if([2,5,6,8].includes(id)){
     p.slab(-9,8,23,8,hair,3);p.box(-10,3,4,8,hair);p.box(-6,7,4,5,hair)
   }
   for(const x of [-5,9]){
     p.box(x,-2,5,5,hit?c:ivory);p.box(x+2,-2,3,5,ink)
     if(hit){p.box(x,-3,6,7,a);p.box(x,0,6,2,ink)}
     p.line(x-1,x<0?-6:-3,x+5,x<0?-3:-6,ink,2)
   }
   p.box(5,2,4,2,b);p.box(2,8,8,3,ink);p.box(3,8,6,1,ivory)
   p.box(-6,4,6,2,id%3===0?ivory:b)
 })
}
export function glove(p:Art,x:number,y:number,col:string){
 p.slab(x-12,y-11,24,23,ink,5);p.slab(x-10,y-9,20,19,col,4)
 p.slab(x-12,y+2,10,10,ink);p.slab(x-10,y+3,8,7,col)
 p.box(x-8,y+6,15,3,shadow);p.box(x-8,y+1,3,5,shadow)
 p.box(x-4,y-8,9,2,stripe);p.box(x+5,y-6,3,3,ivory)
 p.box(x-10,y+10,15,6,ink);p.box(x-8,y+10,12,4,ivory);p.box(x-5,y+11,6,2,col)
}
export function portrait(p:Art,id:number,t:number){
 const f=roster[id]
 p.shade(0,p.h,'#211732','#423062',f.color)
 for(let i=-3;i<12;i++)p.line(i*9,0,i*9-22,p.h,'#12092750',4)
 p.at(p.w/2,p.h-4+Math.sin(t*3)*1.4,1,()=>{
   p.slab(-26,-4,51,25,ink,5);p.slab(-24,-2,47,21,tones[f.skin][0],5)
   face(p,id,0,-15)
   glove(p,-20,0,f.color);glove(p,20,-4,f.color)
 })
}
export function arena(p:Art,t:number,display?:string){
 const {w,h}=p,base=h*.67
 p.shade(0,h,'#0c102a','#482364','#23133c')
 for(const d of [-1,1]){
   const x=w*(d<0?.14:.86)
   for(let y=38;y<base;y+=4)p.box(x+d*(y-38)*(.3+.28*Math.cos(t))-y*.23,y,y*.46,4,'#76bbff15')
   p.slab(x-39,18,80,24,ink)
   for(let i=0;i<10;i++)p.box(x-36+i%5*15,21+Math.floor(i/5)*10,11,7,ivory)
   p.halo(x,27,76,'#7beaff72')
 }
 // The portrait layout has headroom for the suspended arena clock.
 if(display&&h>355){
   const y=Math.round((base-90+54)*.5)-26
   for(const d of [-1,1]){
     p.box(w/2+d*55,51,3,y-49,ink)
     p.box(w/2+d*55,52,1,y-51,'#596397')
   }
   p.slab(w/2-76,y-5,152,64,ink,6)
   p.slab(w/2-73,y-2,146,58,'#78456a',4)
   p.slab(w/2-70,y+1,140,52,'#160f31',4)
   for(let i=-7;i<8;i++){
     const c=(i+Math.floor(t*5))%4?i<0?pink:mint:amber
     p.box(w/2+i*9-2,y+4,5,2,c);p.box(w/2+i*9-2,y+47,5,2,c)
   }
   p.text(display,w/2,y+27,30,amber,116)
 }
 for(let j=0;j<4;j++){
   const y=base-80+j*22
   p.box(0,y+2,w,22,'#211638')
   for(let i=0;i<w/12;i++){
     const seed=j*335+i,x=12*i+j%2*6,head=y+Math.sin(t*4+i)*2+rand(seed)*6
     p.slab(x-4,head-7,9,10,ink);p.slab(x-6,head+2,13,15,['#563156','#22224d','#4d366d'][seed%3])
     p.box(x-3,head-3,6,4,'#95546a')
     if(rand(seed)>.8)p.box(x-6,head-9,2,10,seed%2?pink:mint)
     if(Math.sin(t*4+seed*17)>.999){p.star(x,head,5,ivory);p.halo(x,head,13,'#d4faff99')}
   }
 }
 p.shade(base,h-base,'#283067','#5463a6','#333674')
 p.oval(w/2,h*.83,w*.24,h*.12,'#7079b8');p.oval(w/2,h*.83,w*.23,h*.11,'#424785')
 for(const side of [-1,1]){
   const x=side===1?w-31:14
   p.slab(x,base-96,17,102,ink);p.slab(x+3,base-92,11,86,side===1?mint:pink)
 }
 for(let j=0;j<3;j++){
   const y=base-76+j*31
   p.box(0,y,w,7,ink);p.box(0,y+1,w,4,[pink,ivory,'#338cee'][j]);p.box(0,y+1,w,1,stripe)
 }
}
export function boxer(p:Art,id:number,t:number,step:number,block:boolean,dodge:number,hit:number,kind:number,extend:number,down:number,reach:number){
 const f=roster[id],[a,b,c]=tones[f.skin],bob=Math.sin(t*6)*1.6+Math.abs(step)*3
 const bend=dodge*13+bob+down*17,lean=extend*10-dodge*10-hit*7
 p.c.save()
 p.c.rotate(-down*1.48)
 for(const s of [1,-1]){
   const x=17*s+step*5*s,lift=clamp(step*s)*4
   p.line(s*6-6,-39+bend*.4,x-6,-17-lift,ink,13);p.line(s*6-4,-38+bend*.4,x-4,-17-lift,b,9)
   p.box(x-3,-24-lift,6,12,a);p.slab(x-7,-15-lift,14,15,ink)
   p.slab(x-5,-14-lift,10,13,f.color);p.slab(x-7,-10-lift,22,10,ink)
   p.box(x-5,-4-lift,18,3,ivory);p.box(x-2,-9-lift,5,2,ivory)
 }
 p.at(0,bend,1,()=>{
   p.slab(-18+lean,-70,38,23,ink,5);p.slab(-16+lean,-68,34,23,b,5)
   p.slab(-13+lean*.5,-62,30,28,b,4);p.slab(-6+lean,-67,22,14,a,3)
   for(let i=0;i<2;i++)p.box(lean*.6+2,-51+6*i,10,4,a)
   p.slab(-16,-42,34,18,ink);p.slab(-14,-40,30,14,f.color)
   p.box(-14,-41,30,5,ivory);p.box(1,-41,6,5,amber);p.box(-11,-35,3,9,ivory)
   face(p,id,lean+3,-82,hit>.3||down>.2)
   for(const s of [1,-1]){
     const moving=kind===0?s===1:s===-1
     const r=moving?extend:0
     const gx=lean+(s===1?24:-5)+r*(reach-(s===1?50:21))
     const gy=(block?-78:s===1?-63:-68)+r*(kind===2?17:-13)-Math.sin(r*Math.PI)*(kind===1?10:0)
     const elbow=(gx+lean+s*15)*.49-5
     p.line(lean+s*14-5,-67,elbow,-50-r*17,c,13);p.line(elbow,-50-r*17,gx-5,gy+2,c,12)
     p.line(lean+s*14-4,-66,elbow+1,-50-r*17,a,9);p.line(elbow+1,-50-r*17,gx-3,gy+2,b,9)
     p.slab(lean+s*14-6,-68,13,14,a,4);p.box(lean+s*14-3,-67,7,2,stripe)
     glove(p,gx,gy,f.color)
   }
 })
 p.c.restore()
}
export function wrestle(p:Art,tilt:number,t:number,effort:number[],other=1,first=0){
 const tx=tilt*60,ty=-79+Math.abs(tilt)**2*59
 for(const s of [-1,1]){
   const k=s<0?0:1,id=k===0?first:other
   const col=k?mint:pink,[a,b,c]=tones[roster[id].skin]
   p.at(s*98,0,1,()=>{
     const lean=5+tilt*15*s+effort[k]*5
     p.slab(-27,-67,60,86,ink,9);p.slab(-25,-65,56,84,col,9)
     p.box(-23,-44,20,60,shadow);p.box(10,-40,5,50,ivory)
     face(p,id,lean,-79+Math.sin(t*6)*2,tilt*s>.75)
     p.slab(-13,-63,37,25,ink,6);p.slab(-11,-61,33,21,b,6)
     p.line(3,-55,86,-21,c,22);p.line(4,-56,85,-21,a,17)
     p.oval(44,-36,24,15+effort[k]*3,b);p.oval(45,-40,22,12+effort[k]*3,a)
     p.box(38,-49,12,3,stripe)
   },-s)
   p.line(s*7-10,-24,tx+s*6-10,ty-3,c,21);p.line(s*7-8,-25,tx+s*6-8,ty-2,a,16)
   p.slab(tx+s*6-10,ty-1,21,10,ink);p.box(tx+s*6-8,ty,17,7,col)
 }
 p.slab(tx-14,ty-16,30,20,ink,4);p.slab(tx-12,ty-14,26,16,'#dd7848')
 for(let j=0;j<4;j++){p.slab(tx-11+j*6,ty-16+j%2*3,5,12,'#ffbf7d',1);p.box(tx-10+j*6,ty-14+j%2*3,3,2,ivory)}
 p.slab(-107,-10,214,11,ink);p.box(-103,-8,94,6,pink);p.box(9,-8,94,6,mint)
 p.slab(-130,-2,260,44,ink,5);p.slab(-127,1,254,38,'#712945');p.box(-124,2,248,6,'#e18756')
 for(let i=-3;i<4;i++)p.star(i*25,21,5,i===0?amber:ivory)
}
