import {Game,type Action,type Point} from './game'
import {amber,choose,clamp,hero,hills,ink,ivory,mint,pink,rand,skyline,stars} from './pixel'
import {undead} from './artwork'
import {play,arcadeBlast} from '../sound'

type Enemy=Point&{hp:number,max:number,dir:number,fast:boolean,boss:boolean,stun:number,speed:number}
export class Siege extends Game{
 private invaders:Enemy[]=[]
 private wave=1
 private remaining=8
 private cooldown=.18
 private flash=0
 private struck=0
 private bomb=0
 private hp=6
 private target?:Point
 private ray?:Point
 private facing=1
 private next=0
 private timeout=0
 private line=this.h*.69
 private player={x:this.mid,y:this.line}
 private moving=false
 private travel=0
 private drop?:Point
 private flashTimer=0
 rescale(sx:number,sy:number){
   for(const pt of [this.player,this.drop,this.ray])if(pt){pt.x*=sx;pt.y*=sy}
   for(const f of this.invaders){
     f.x*=sx;f.speed*=sx;f.y*=sy
   }
   this.line=this.h*.69;this.target=undefined
 }
 private ground(y:number){return this.line+y}
 private move(dt:number){
   const a=this.player
   const dx=+this.held.has(3)-+this.held.has(2),dy=+this.held.has(5)-+this.held.has(4)
   const pace=dt*clamp(this.w*.42,149,238)/Math.max(1,Math.hypot(dx,dy))
   a.x=clamp(a.x+dx*pace,22,this.w-22)
   a.y=clamp(a.y+dy*pace*.72,this.h*.56,this.h*.935)
   this.moving=!!(dx||dy)
   if(this.moving){
     this.travel+=dt
     if(dx&&this.timeout<=0)this.facing=dx
     if(this.travel>.13){this.travel=0;this.spark(a.x,a.y,'#bad8de','',2)}
   }
   if(this.drop&&Math.hypot(this.drop.x-a.x,this.drop.y-a.y)<29){
     this.drop=undefined
     this.hp=Math.min(this.hp+1,6);this.bomb=0;this.spark(a.x,a.y-31,mint,'Suplai!');play('coins',1.47)
   }
 }
 private spawn(initial=false){
   const d=this.remaining%2?1:-1,boss=this.wave===5&&this.remaining===1
   const fast= !initial&&!boss&&choose(4)===0
   const hp=boss?22:fast?1:this.wave>2?3:2
   const x=this.mid-d*(initial?this.w*.32:this.w*.5+19)
   this.invaders.push({x,y:this.ground(choose(3)*28-24),hp,max:hp,dir:d,fast,boss,stun:0,
     speed:(.068+this.wave*.009)*this.w*(fast?1.75:boss?.55:1)})
   this.remaining--
 }
 private shot(f:Enemy,amount:number){
   f.hp-=amount;f.stun=.085
   if(f.hp<=0){
     const pts=f.boss?100:f.fast?15:10
     if(!this.drop&&this.score>0&&this.score%60<15)this.drop={x:clamp(f.x,28,this.w-28),y:clamp(f.y,this.h*.57,this.h*.9)}
     this.score+=pts;this.spark(f.x,f.y-24,mint,f.boss?'+100':'',f.boss?50:11)
   }else this.spark(f.x,f.y-27,amber,'',4)
 }
 input(i:number,k:Action,x:number,y:number){
   if(k==='end'||k==='cancel'){if(i===-1)this.target=undefined;return}
   if(k==='start')this.running=true
   if(i===-1)this.target={x,y}
   if(i===1&&k==='start'&&this.bomb<=0){
     for(const f of this.invaders)if(f.hp>0)this.shot(f,5)
     this.bomb=6;this.flash=.38;play('shut',.77)
     this.spark(this.mid,this.line-20,amber,'',48)
   }
   if(k==='start'&&(i===0||i===-1)&&this.cooldown<=0)this.fire()
 }
 private fire(){
   const priority=(f:Enemy)=>{
     if(this.target&&this.held.has(-1))return Math.hypot(f.x-this.target.x,(f.y-25-this.target.y)*.74)
     return Math.hypot(f.x-this.player.x,f.y-this.player.y)
   }
   const z=this.invaders.filter(f=>f.hp>0).sort((a,b)=>priority(a)-priority(b))[0]
   if(!z)return
   this.facing=z.x<this.player.x?-1:1
   this.ray={x:z.x,y:z.y-(z.boss?40:26)}
   this.shot(z,1)
   this.cooldown=.208;this.timeout=.079
   arcadeBlast()
 }
 draw(dt:number){
   const {art:p,time:t,w,h,mid}=this
   const a=this.player
   if(!this.invaders.length&&!this.running){this.spawn(true);this.spawn(true)}
   this.bomb=Math.max(0,this.bomb-dt);this.flash-=dt;this.struck-=dt
   this.cooldown-=dt;this.timeout-=dt
   if(this.running){
     this.move(dt);this.flashTimer-=dt
     if(this.cooldown<=0&&(this.held.has(-1)||this.held.has(0)))this.fire()
     this.next-=dt
     if(this.remaining&&this.next<=0){
       this.spawn();this.next=.96-.123*this.wave+Math.random()*.31
     }
     for(const f of this.invaders){
       if(f.hp<=0)continue
       f.stun=Math.max(0,f.stun-dt)
       const dx=a.x-f.x,dy=a.y-f.y,dist=Math.hypot(dx,dy)||1
       if(Math.abs(dx)>2)f.dir=Math.sign(dx)
       if(f.stun<=0){
         const step=Math.min(dist,dt*clamp(f.speed,22,129))
         f.x+=dx/dist*step;f.y+=dy/dist*step
       }
       if(dist<(f.boss?36:24)&&this.flashTimer<=0){
         this.flashTimer=.46
         f.hp=0;this.hp=Math.max(0,this.hp-(f.boss?6:1));this.struck=.35
         this.spark(f.x,f.y-25,pink,f.boss?'-6':'-1');play('shut',1.38)
       }
     }
     this.invaders=this.invaders.filter(f=>f.hp>0)
     if(!this.hp)this.end('Dermaga direbut','Gelombang '+this.wave+' · '+this.score+' poin',false)
     else if(!this.remaining&&!this.invaders.length){
       if(this.wave===5)this.end('Dermaga selamat!',this.score+' poin · 5 gelombang')
       else{
         this.wave++;this.remaining=5+this.wave*3;this.next=1.31;this.hp=Math.min(6,this.hp+1)
         this.spark(mid,this.line-103,mint,'Gelombang '+this.wave);play('leap',.96)
       }
     }
   }
   p.shade(0,h,'#0b1028','#243359','#57aa91','#0a2b35')
   stars(p,t,h*.29)
   p.halo(w*.71,h*.21,86,'#ddff998a');p.oval(w*.71,h*.21,32,32,'#fff9bd')
   hills(p,h*.43,23,'#215463',8)
   skyline(p,h*.48,h*.23,'#1c3047',t,0,false)
   for(let j=0;j<4;j++){
     const x=w*(.055+j*.31),y=h*.22+(j%2)*28
     p.box(x,y,6,h*.57-y,ink);p.box(x-12,y+5,30,3,ink)
     for(let k=0;k<16;k++){
       const yAt=(u:number)=>y+6+26*Math.sin(u*Math.PI)+(j%2?-28:28)*u
       p.line(x+w*.31*k/16,yAt(k/16),x+w*.31*(k+1)/16,yAt((k+1)/16),ink,2)
     }
     p.box(x-6,y+8,12,3,'#763257');p.box(x-4,y+10,8,2,pink)
     p.halo(x,y+12,22,'#ff736067')
   }
   p.shade(h*.51,h*.51,'#324b52','#1d1b39','#0f132d')
   for(let j=0;j<75;j++){
     const x=rand(j)*w,y=rand(21+j)*h*.47+h*.53
     p.box(x,y,4+rand(j-3)*17,2,'#61707550')
   }
   for(let k=0;k<2;k++){
     const x=w*(.23+.54*k)
     p.slab(x-26,h*.48,53,18,ink)
     for(let j=-2;j<=2;j++)p.line(x+j*9-3,h*.48+3,x+j*9+2,h*.48+12,'#d37844',4)
     for(const j of [-1,1])p.box(x+j*19,h*.48+17,3,9,ink)
     p.halo(x,h*.48,42,'#d73b3b63')
     p.box(x-3,h*.48-5,6,6,Math.sin(t*6)>0?pink:amber)
   }
   for(let j=0;j<w;j+=38)p.box(j,h*.89,23,2,'#daa65d')
   for(let j=0;j<16;j++)p.box((t*11+rand(j)*(w+100))%(w+100)-79,h*(.425+.12*rand(j+23)),88,4,'#76fbdc24')
   for(let j=0;j<6;j++){
     p.slab(mid-61+j*21,14,17,10,ink)
     if(j<this.hp)p.slab(mid-59+j*21,16,13,6,pink,1)
   }
   if(this.drop){
     const {x,y}=this.drop
     const z=y+Math.sin(t*6)*3
     p.halo(x,z,28,'#55f3d881');p.slab(x-11,z-10,22,18,ink);p.slab(x-9,z-9,18,14,'#168f70')
     p.box(x-5,z-3,10,3,ivory);p.box(x-2,z-7,4,11,ivory)
   }
   p.halo(a.x,a.y-20,63,'#ffc95c50')
   p.oval(a.x,a.y,22,5,'#130e2888')
   p.oval(a.x,a.y,20,3,'#4d9ba9');p.oval(a.x,a.y,18,2,'#20384a')
   const bob=this.moving?Math.abs(Math.sin(t*10))*4:Math.sin(t*3)
   hero(p,a.x,a.y-bob,1.72,t,this.facing,this.moving)
   const gunX=a.x+this.facing*27,gunY=a.y-21-bob
   p.box(a.x-2+(this.facing<0?-24:0),gunY-5,28,9,ink)
   p.box(a.x-2+(this.facing<0?-22:0),gunY-4,24,3,'#567184');p.box(gunX-3,gunY-3,6,4,mint)
   for(const f of this.invaders){
     if(f.hp<=0)continue
     p.oval(f.x,f.y,18,3,'#100c26a3')
     undead(p,f.x,f.y+Math.sin(t*9+f.x*.05)*2,f.boss?2.55:f.fast?1.31:1.58,f.dir,t+(f.fast?t:.2),f.boss,f.fast)
     if(f.boss||f.stun>0)this.bar(f.x-15,f.y-(f.boss?103:63),30,f.hp/f.max,f.boss?pink:mint)
   }
   if(this.timeout>0&&this.ray){
     p.line(gunX,gunY,this.ray.x,this.ray.y,'#ffbf649e',3)
     p.line(gunX,gunY+1,this.ray.x,this.ray.y,ivory)
     p.star(gunX,gunY,9,amber);p.halo(gunX,gunY,24,'#ffae41e5')
   }
   if(this.target) {
     const {x,y}=this.target
     p.star(x,y,9,mint);p.box(x-1,y-1,3,3,ivory)
   }
   if(this.flash>0){
     const u=1-this.flash/.38
     p.halo(a.x,a.y,w*.93,'#ffb7596e')
     for(let j=0;j<72;j++){
       const a=j*Math.PI/36
       p.box(this.player.x+w*u*Math.cos(a)*.59,this.player.y+h*u*Math.sin(a)*.45,5,3,j%2===0?amber:ivory)
     }
   }
   if(this.struck>0)p.box(0,0,w,h,'#ff253221')
   this.status='Gelombang '+this.wave+'/5'
   this.hint=this.bomb>0?'Bom siap dalam '+Math.ceil(this.bomb)+' dtk · Tahan untuk menembak.':'Bergerak, tembak, dan ambil kotak suplai.'
 }
}
