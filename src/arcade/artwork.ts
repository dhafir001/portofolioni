import {Art,amber,ball,hero,hills,ink,ivory,mint,night,pink,rand,sea,stars,sunset,token,clouds} from './pixel'
import {glove,wrestle} from './fighters'
import {predator} from './coast'
export function plush(p:Art,x:number,y:number,k:number,s=1){
 const [base,hi,shade]=[['#f69140','#ffcf68','#ba4749'],['#fe7faa','#ffb9c9','#b22f69'],['#58c68c','#b1ee70','#278278'],['#a18af7','#e4bcff','#6644a0'],['#5bade2','#93f5ff','#4156ad']][k%5]
 p.at(x,y,s,()=>{
   for(const a of [-1,1]){
     const h=k===1?13:5
     p.oval(6*a,-7-h*.47,4,h*.68+1,ink);p.oval(6*a,-7-h*.47,3,h*.68,base)
     p.oval(6*a,-7-h*.47,1,h*.45,k===2?ivory:shade)
     p.slab(a*6-3,3,7,8,ink);p.slab(a*6-2,4,5,6,base,1)
   }
   p.slab(-7,0,15,14,ink);p.slab(-6,0,13,13,shade);p.slab(-5,3,11,9,base)
   p.oval(0,8,3,3,hi)
   p.slab(-10,-9,21,15,ink,3);p.slab(-9,-8,19,13,shade,3);p.slab(-9,-8,19,11,base,3)
   p.box(-5,-8,10,2,hi);p.oval(0,0,4,3,ivory)
   for(const a of [-1,1]){
     p.box(5*a-1,-4,3,4,ink);p.box(5*a-1,-4,1,1,ivory)
     p.box(6*a-1,0,3,1,'#ff5278')
     p.oval(a*5,11,3,2,ink);p.oval(a*5,11,2,1,hi)
   }
   p.box(-1,-1,3,2,ink);p.box(0,1,1,1,ink)
   p.box(-4,4,9,2,'#c52b53');p.box(-1,4,3,2,amber)
 })
}
export function mole(p:Art,x:number,y:number,s:number,gold=false,bad=false,stun=false){
 p.at(x,y,s,()=>{
   if(bad){
     p.line(0,-23,5,-30,ink,3);p.star(6,-30,5,pink);p.star(6,-30,3,amber)
     p.oval(0,-11,14,14,ink);p.oval(0,-11,12,12,'#44435c')
     p.oval(-3,-14,8,8,'#68678a');p.box(-8,-20,5,2,ivory)
     p.line(-5,-16,4,-7,pink,3);p.line(-5,-7,4,-16,pink,3);return
   }
   p.slab(-13,-24,27,31,ink,5);p.slab(-11,-23,23,29,gold?'#d97927':'#8c4140',4)
   p.slab(-10,-21,21,26,gold?amber:'#c7774f',3)
   p.box(-6,-21,11,2,gold?ivory:'#ee996a')
   p.oval(0,-7,8,7,'#ffd190');p.box(-3,-6,6,4,ivory);p.box(0,-6,1,4,'#bd754c')
   for(const k of [-1,1]){
     p.box(k*6-2,-17,5,6,ivory)
     p.box(k*6-1,-17,3,6,ink)
     p.box(k*6,-16,1,2,ivory)
     if(stun){p.line(k*6-3,-18,k*6+2,-13,pink,2);p.line(k*6+2,-18,k*6-3,-13,pink,2)}
     p.oval(k*10,-1,4,3,ink);p.oval(k*10,-1,3,2,'#fca776')
   }
   p.slab(-5,-12,11,6,ink,1);p.slab(-4,-12,9,5,pink,1);p.box(-2,-11,4,1,ivory)
   if(gold){
     p.slab(-7,-28,15,6,'#ab522e',1);p.box(-6,-28,13,5,amber)
     for(const k of [-5,0,5])p.box(k-1,-31,3,5,amber)
     p.box(-1,-27,3,3,'#ff407e')
   }
 })
}
export function undead(p:Art,x:number,y:number,s:number,d:number,t:number,boss=false,fast=false){
 const skin=boss?'#c182df':fast?'#8bc6a7':'#93dd58',shadow=boss?'#743683':'#318369'
 p.at(x,y,s,()=>{
   for(const k of [-1,1]){
     const dx=k*(3+Math.round(2*Math.sin(t*7)))
     p.box(dx-2,-10,5,10,ink);p.box(dx-1,-8,3,6,'#4b4b73');p.box(dx,-3,5,3,ink)
     p.box(3,-17+k*2,10,4,ink);p.box(9,-16+k*2,7,2,skin)
   }
   p.slab(-6,-19,14,12,ink);p.box(-5,-18,12,9,boss?'#e56332':fast?'#4264da':'#9a3852')
   p.box(-2,-17,5,6,'#343344');p.box(-4,-12,3,4,'#5f2c49')
   p.slab(-9,-32,21,17,ink);p.slab(-8,-31,19,15,shadow);p.slab(-6,-31,17,14,skin)
   p.box(-7,-32,10,3,'#254354');p.box(-8,-29,4,5,'#254354')
   for(const k of [-2,6]){
     p.box(k,-26,4,5,'#391b42');p.box(k+1,-25,3,3,k===6?pink:ivory)
     p.box(k+1,-25,1,1,ivory)
   }
   p.box(0,-20,9,4,ink);p.box(1,-20,2,2,ivory);p.box(6,-18,2,2,ivory)
   p.box(-5,-22,2,2,shadow);p.box(3,-22,2,2,shadow)
   if(boss){p.box(-7,-34,16,6,ink);p.box(-6,-33,14,4,amber);p.box(0,-36,3,6,pink)}
 },d)
}
export function claw(p:Art,x:number,y:number,size:number,gap:number){
 p.at(x,y,size,()=>{
   p.box(-3,-24,7,25,ink);p.box(-1,-24,3,25,'#b4a1fe')
   for(const d of [-1,1]){
     const fx=d*(10+gap*4),tip=d*(4+gap*12)
     for(const [c,k] of [[ink,5],['#9e8aca',3],[ivory,1]] as const){
       p.line(d*4-k/2,-k/2,fx-k/2,10-k/2,c,k)
       p.line(fx-k/2,10-k/2,tip-k/2,18-k/2,c,k)
     }
   }
   p.slab(-9,-7,19,12,ink);p.slab(-8,-6,17,10,pink);p.box(-5,-5,10,2,ivory)
   p.box(-2,-2,5,5,ink);p.box(-1,-1,3,3,amber)
 })
}
export function meadow(p:Art,t:number,y:number){
 p.shade(0,y,'#4080c6','#94e9ff','#fff2c8')
 clouds(p,t,y,'#fff5d7','#dffaff')
 hills(p,y*.88,19,'#3fa393',1); hills(p,y,12,'#267a76',5)
 p.shade(y,p.h-y,'#bade53','#52b955','#288458')
 for(let j=0;j<p.w*.82;j++){
   const x=p.w*rand(100+j),v=y+rand(j)*(p.h-y)
   p.box(x,v,6,2,'#0b754446');p.box(x+3,v-1,1,2,'#dfff7055')
   if(j%16===0){p.star(x,v,2,j%32?ivory:'#ff83aa');p.box(x,v,1,1,amber)}
 }
}
function car(p:Art,x:number,y:number){
 const red='#ff3d56'
 p.at(x,y,1,()=>{
   p.oval(0,0,38,4,'#140f36bb')
   for(const d of [-1,1]){
     p.slab(d*23-7,-23,15,25,ink,3);p.box(d*22-5,-4,10,3,'#443062')
     p.box(d*29-5,-25,10,4,ink);p.box(d*29-4,-25,8,2,red)
   }
   p.slab(-21,-37,43,19,ink,4);p.slab(-19,-36,39,18,red,4)
   p.slab(-17,-33,35,14,ink,2);p.slab(-15,-32,31,13,'#434183')
   p.line(-6,-31,-16,-22,'#70bfe3',3);p.line(1,-31,-9,-22,'#7fb8fa',1)
   p.slab(-32,-22,65,19,ink,3);p.slab(-30,-21,61,16,'#be2354');p.box(-29,-20,58,8,red)
   p.box(-24,-21,49,2,'#ffac8a')
   for(const d of [-1,1]){
     p.slab(d*21-8,-17,16,8,ink,1);p.box(d*21-6,-16,12,4,ivory)
     p.box(d*20-6,-8,13,3,ink);p.halo(d*22,-14,15,'#ffb844b3')
   }
   p.slab(-12,-13,25,9,ink);p.box(-9,-11,19,2,'#65628e')
   p.box(-3,-36,6,3,ivory);p.box(-3,-21,6,7,ivory)
 })
}
export function cover(p:Art,id:number,t:number,narrow=false){
 const mid=p.w/2,dy=Math.round(Math.sin(t*2.8)*2)
 if(id===0){
   sunset(p,t,46,t*6)
   for(let i=0;i<26;i++)p.box(mid-14-i*3,46+i,28+i*6,1,'#302040')
   for(const k of [-1,1])for(let i=0;i<5;i++)
    p.line(mid+k*(32+i*4),47+i*4,mid+k*(55+i*6),47+i*5,k===1?mint:'#ffac54',2)
   car(p,mid,62+(dy>1?1:0))
 }else if(id===1){
   p.shade(0,72,'#28c8d7','#126caa','#1c256c')
   for(let i=0;i<39;i++)p.box(rand(i)*p.w,rand(17+i)*72,rand(i)*22+2,2,'#7affff31')
   p.line(mid+15,0,mid+15,26,ivory)
   p.oval(mid+15,15,4,7,pink);p.box(mid+11,15,9,4,ivory)
   predator(p,mid+4,43+dy,narrow?1.21:1.6,true,t,1)
   for(let i=0;i<8;i++)p.oval(mid+25+rand(i)*17,70-(t*13+i*22)%75,1,1,mint)
 }else if(id===2){
   p.shade(0,72,'#4a3eaf','#fa72aa','#ffcb6b')
   clouds(p,t,54,'#ff96b58f','#ffe1b2')
   hills(p,52,12,'#953e8c',7,t*20)
   p.box(0,61,p.w,12,'#19204d');p.box(0,60,p.w,3,mint)
   for(let j=0;j<3;j++)token(p,mid+22+j*15,34-j*6,6,false,Math.cos(t*2+j*.4))
   hero(p,mid-5,58+dy,1.5,t,1,true)
 }else if(id===3){
   sunset(p,t,59)
   p.box(mid+24,7,6,62,ink);p.box(mid+22,7,4,48,ivory)
   for(let j=0;j<6;j++)p.line(mid-9+6*j,36,mid-3+4*j,55,ivory,2)
   p.box(mid-10,33,35,5,ink);p.box(mid-9,33,33,3,pink)
   ball(p,mid-10,31+dy,20,t*.6)
 }else if(id===4){
   meadow(p,t,22);p.oval(mid,61,39,8,'#874137');p.oval(mid,59,36,6,ink)
   mole(p,mid,56+dy,1.5,true);p.oval(mid+3,63,28,2,'#f59d55')
 }else if(id===5){
   p.shade(0,72,'#311744','#b12e65','#f07a3f');stars(p,t,67)
   hero(p,mid+14,68,1.6,t,-1,false,false,true)
   token(p,mid-18,39+dy,17,true)
 }else if(id===6){
   p.shade(0,72,'#1a1544','#207b6e','#a1cc66');p.oval(mid+23,24,18,18,'#ffe892')
   hills(p,49,16,'#213854',5)
   for(const k of [-1,1])undead(p,mid+k*30,74,1,-k,t)
   undead(p,mid,73+dy,1.8,1,t)
 }else if(id===7){
   p.shade(0,72,'#7431ab','#fa62af','#fca0cc');stars(p,t,68)
   for(let j=-4;j<=4;j++)if(j)plush(p,mid+j*29,65,Math.abs(j)%3+1,1.2)
   plush(p,mid,47+dy,1,1.5);claw(p,mid,12+dy,1.2,.5)
 }else if(id===9){
   p.shade(0,72,'#410f3c','#ff5046','#f6a94c')
   for(let j=0;j<14;j++)p.line(mid,42,mid+120*Math.cos(j*.47),42+85*Math.sin(j*.47),'#ffdf7744',4)
   for(const d of [-1,1])p.at(mid+d*(narrow?16+dy:21+dy),35,narrow?1.26:1.68,()=>{p.c.rotate(.49);glove(p,0,0,d>0?'#3d82ff':'#ff314b')},-d)
   p.star(mid,24,7,ivory)
 }else if(id===10){
   p.shade(0,72,'#1b195a','#5a3edf','#31d6ff');stars(p,t,68)
   p.halo(mid,33,42,'#ffff79b0')
   p.at(mid,34+dy,1,()=>{
     p.slab(-24,-24,48,52,ink,6);p.slab(-22,-22,44,47,'#e97528',5);p.slab(-22,-22,44,42,amber,5)
     p.box(-16,-21,31,3,ivory)
     for(const a of [-1,1])for(const b of [-1,1])p.box(15*a-1,13*b-2,3,3,'#bf6437')
     p.text('?',0,1,49,ivory)
   })
 }else if(id===11){
   p.shade(0,72,'#39175c','#bc3652','#ff923a')
   for(let i=-8;i<=8;i++)p.line(mid,60,mid+i*16,0,'#ffc45631',6)
   p.at(mid,narrow?51:60,narrow?.32:.54,()=>wrestle(p,dy*.1,t,[.3,.6]))
 }else{
   night(p,t)
   token(p,mid+20,45,15,true)
   token(p,mid-5,33+dy,23,false,.92+.08*Math.cos(t*3))
 }
 for(let j=0;j<5;j++)p.star(mid+(j%2?1:-1)*(33+rand(j)*26),10+rand(j+6)*41,Math.round(1+Math.sin(t*3+j))+1,ivory)
}
