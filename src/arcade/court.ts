import {Game,type Action,type Point} from './game'
import {amber,ball,choose,clamp,ink,ivory,mint,pink,sunset} from './pixel'
import {meadow,mole} from './artwork'
import {play} from '../sound'

export class Hoops extends Game {
 private base={x:this.w*.23,y:this.h*.72}
 private rim={x:this.w*.74,y:this.h*.45}
 private pos={...this.base}
 private gravity=this.h*1.48
 private speed={x:(this.rim.x-this.base.x)/1.19,y:(this.rim.y-this.base.y)/1.19-this.gravity*1.19/2}
 private aim={...this.speed}
 private anchor?:Point
 private shot=false
 private made=false
 private fired=0
 private count=0
 private net=0
 private trail:Point[]=[]
 private streak=0
 rescale(sx:number,sy:number){
   this.anchor=undefined
   this.gravity=this.h*1.48
   for(const v of [this.pos,this.rim,this.base,this.speed,this.aim,...this.trail]){v.x*=sx;v.y*=sy}
 }
 private launch(){
   this.anchor=undefined;this.shot=true;this.running=true;this.made=false
   this.pos={...this.base};this.speed={...this.aim};this.fired++;play('leap',1.36)
 }
 input(i:number,kind:Action,x:number,y:number){
   if(this.shot)return
   if(i===1&&kind==='start'){this.launch();return}
   if(i!==-1)return
   if(kind==='cancel'){this.anchor=undefined;return}
   if(kind==='start'){this.anchor={x,y};return}
   if(!this.anchor)return
   const dx=this.anchor.x-x,dy=this.anchor.y-y
   if(Math.hypot(dx,dy)>6){
     const d=dx>=0?1:-1
     this.aim.x=this.w*clamp(dx*d/144,.12,.87)
     this.aim.y=-this.h*clamp(-dy*d/87,.42,1.47)
   }
   if(kind==='end')this.launch()
 }
 private step(dt:number){
   const a=this.pos,v=this.speed,r=this.rim,y=a.y
   a.x+=v.x*dt;a.y+=v.y*dt+this.gravity*dt*dt*.5;v.y+=this.gravity*dt
   if(this.made)return
   if(a.x>r.x+14&&a.x<r.x+25&&a.y<r.y+6&&a.y>r.y-66&&v.x>0){
     v.x*=-.51;a.x=r.x+14;play('punch',1.23)
   }
   if(v.y>0&&y<r.y&&a.y>=r.y&&Math.abs(a.x-r.x)<12.6){
     this.made=true;this.streak++;this.count++;this.net=.36;v.x*=.13
     const gain=this.streak>=3?3:2;this.score+=gain
     play('coins',1.72);this.spark(r.x,r.y-7,amber,'+'+gain)
   }else for(const k of [-1,1]){
     const dx=a.x-r.x-k*20,dy=a.y-r.y,d=Math.hypot(dx,dy)
     if(d<10&&d>.01){
       const dot=(dx*v.x+dy*v.y)/d
       if(dot<0){
         v.x-=1.54*dot*dx/d;v.y-=1.54*dot*dy/d
         a.x+=dx/d*(10-d);a.y+=dy/d*(10-d);play('punch',1.48)
       }
     }
   }
 }
 draw(dt:number){
   const {art:p,time:t,w,h,base:b,rim:r,pos:a}=this
   const f=h*.83
   sunset(p,t,.55*h)
   p.box(0,f-44,w,43,'#18163761')
   for(let x=0;x<w+44;x+=13){
     p.line(x,f-44,x-44,f,'#383152');p.line(x-44,f-44,x,f,'#383152')
     if(x%65===0)p.box(x,f-46,3,48,ink)
   }
   p.box(0,f-46,w,3,ink);p.box(0,f-46,w,1,pink)
   p.shade(f,h-f,'#b24c68','#512454')
   for(let j=0;j<6;j++)p.box(0,f+5+j*j*1.9,w,1,'#f18c8566')
   p.box(0,f+6,w,2,ivory);p.box(w*.5,f+6,2,h-f,ivory)
   p.oval(w*.5,f+26,39,11,ivory);p.oval(w*.5,f+26,35,9,'#8b395e')
   p.oval(r.x+14,f,37,5,'#2712378c')
   p.box(r.x+31,r.y-18,7,f-r.y+18,ink);p.box(r.x+33,r.y-13,2,f-r.y+13,'#634667')
   p.slab(r.x+22,r.y-63,19,70,ink)
   p.box(r.x+24,r.y-61,15,65,'#ff6d58');p.box(r.x+25,r.y-60,10,63,'#ffdaac')
   p.box(r.x+25,r.y-26,10,3,pink);p.box(r.x+25,r.y-59,3,59,ivory)
   p.halo(r.x,r.y,45,'#ffbf532d')
   this.net=Math.max(0,this.net-dt)
   const flex=Math.sin(this.net/.36*Math.PI)*7
   for(let j=0;j<7;j++){
     p.line(r.x-18+j*6,r.y,r.x-12+j*4+flex,r.y+24+flex,ivory)
     if(j<5)p.line(r.x-18+j*6,r.y,r.x-4+j*4+flex,r.y+24+flex,ivory)
   }
   p.box(r.x-12+flex,r.y+24+flex,25,1,ivory)
   p.box(b.x-5,b.y,9,f-b.y,ink);p.box(b.x-2,b.y,4,f-b.y,'#c36a41')
   for(const k of [-1,1]){
     p.line(b.x-2,b.y+16,b.x+k*16-2,b.y-11,ink,5)
     p.line(b.x-1,b.y+16,b.x+k*16-1,b.y-11,'#e79a58',2)
   }
   if(!this.shot){
     const angle=Number(this.held.has(2))-Number(this.held.has(0))
     this.aim.x=w*clamp(this.aim.x/w+angle*dt*.26,.12,.87)
     if(this.held.has(3)||this.held.has(4))this.aim.y=-h*clamp(-this.aim.y/h+(this.held.has(3)?1:-1)*dt*.43,.42,1.47)
     a.x=b.x-this.aim.x/w*25;a.y=b.y-this.aim.y/h*14
     for(const k of [-1,1])p.line(b.x+k*16,b.y-11,a.x,a.y,pink,3)
     p.line(a.x,a.y,b.x,b.y,mint,1)
     for(let j=0;j<26;j++){
       const u=.055*(j+(t*3)%1)
       const x=b.x+this.aim.x*u,y=b.y+this.aim.y*u+this.gravity*u*u*.5
       p.box(x-1,y-1,3,3,j<18?ivory:mint)
     }
   }else{
     this.trail.push({...a});if(this.trail.length>9)this.trail.shift()
     this.trail.forEach((b,k)=>p.oval(b.x,b.y,2+k*.7,2+k*.7,'#ffd3704b'))
     const n=Math.ceil(dt*180)
     for(let i=0;i<n;i++)this.step(dt/n)
     if(a.y>f-5||a.x>w+16||a.x< -16){
       if(!this.made){this.streak=0;play('punch',.8)}
       if(this.fired>=10)this.end('Sepuluh tembakan',this.count+' dari 10 masuk · '+this.score+' poin')
       this.shot=false;this.trail=[]
       r.x=w*(.54+Math.random()*.26);r.y=h*(.36+Math.random()*.19)
     }
   }
   ball(p,a.x,a.y,9,this.shot?t*7:-.44)
   p.box(r.x-22,r.y-2,48,6,ink);p.box(r.x-21,r.y-2,46,3,pink);p.box(r.x-20,r.y-2,43,1,amber)
   this.status=this.fired+'/10 bola  ·  '+this.count+' masuk'
   this.hint='Tarik ke kiri bawah, lalu lepas. Ikuti titik lintasan.'
 }
}
export class Whack extends Game{
 private holes=Array.from({length:9},(_,i)=>({
   x:this.w*(.195+(i%3)*.305),y:this.h*(.32+.286*Math.floor(i/3)),born:i===4?-.31:-9,kind:0,hit:false,duration:1.34
 }))
 private next=.22
 private hits=0
 private combo=0
 private mallet={x:this.w*.81,y:this.h*.22,age:2}
 rescale(sx:number,sy:number){
   for(const obj of [...this.holes,this.mallet]){obj.x*=sx;obj.y*=sy}
 }
 private lift(h:typeof this.holes[number]){
   const u=(this.clock-h.born)/h.duration
   return clamp(Math.min(u*5,(1-u)*5))
 }
 input(i:number,k:Action,x:number,y:number){
   if(i>=0&&this.holes[i]){x=this.holes[i].x;y=this.holes[i].y-23}
   if(k==='move'&&this.mallet.age>.22){this.mallet.x=x;this.mallet.y=y;return}
   if(k!=='start')return
   this.running=true
   this.mallet={x,y,age:0}
   const hit=this.holes.find(h=>!h.hit&&this.lift(h)>.12&&Math.abs(h.x-x)<Math.min(48,this.w*.146)&&y>=h.y-76&&y<h.y+16)
   if(!hit){play('tap',.7);this.combo=0;return}
   hit.hit=true;hit.born=this.clock-hit.duration*.75
   if(hit.kind===2){
     this.combo=0;this.score=Math.max(0,this.score-5);play('shut',1.73)
     this.spark(hit.x,hit.y-31,pink,'-5',27)
   }else{
     this.hits++;this.combo++
     const pts=(hit.kind===1?5:1)*(this.combo>=5?2:1)
     this.score+=pts;play('punch',hit.kind===1?1.43:1.06)
     this.spark(hit.x,hit.y-42,amber,'+'+pts)
   }
 }
 draw(dt:number){
   const {w,h,art:p,time:t,clock}=this
   meadow(p,t,h*.21)
   const chance=clamp(clock/30),s=Math.min(w/205,1.84)
   if(this.running&&clock>this.next){
     const free=this.holes.filter(f=>clock-f.born>f.duration+.13)
     if(free.length){
       const f=free[choose(free.length)]
       f.born=clock;f.duration=1.32-chance*.54;f.kind=Math.random()<.18?2:Math.random()<.18?1:0;f.hit=false
     }
     this.next=clock+.56-chance*.3
   }
   for(const [j,o] of this.holes.entries()){
     const {x,y}=o
     p.oval(x,y+4,26*s,8*s,'#478446');p.oval(x,y,27*s,8*s,'#e6964c')
     p.oval(x,y-1,23*s,6*s,'#89443d');p.oval(x,y,21*s,5*s,'#361f37')
     const lift=this.lift(o)
     if(lift){
       p.c.save();p.c.beginPath();p.c.rect(x-28*s,y-39*s,56*s,41*s);p.c.clip()
       mole(p,x,y+(1-lift)*s*35+Math.sin(t*7)*2,s,o.kind===1,o.kind===2,o.hit);p.c.restore()
     }
     if(w>=380)p.text(String(j+1),x,y+11*s,14,ivory)
   }
   const m=this.mallet;m.age+=dt
   p.at(m.x+(m.age<.22?26:15),m.y+10,1.22,()=>{
     p.c.rotate(m.age<.21?-.13-1.07*Math.sin(Math.PI*m.age/.21):-.33)
     p.slab(-3,-24,7,32,ink);p.box(-1,-20,3,25,'#ffb55a')
     p.slab(-15,-33,31,18,ink);p.slab(-13,-31,27,14,'#ce274c');p.box(-10,-30,21,4,'#ff7976')
     p.box(-9,-31,3,14,amber);p.box(6,-31,3,14,amber)
   })
   this.status=Math.max(0,Math.ceil(30-clock))+' dtk  ·  '+this.combo+' kombo'
   this.hint='Ketuk tikus atau tekan 1–9. Hindari bom!'
   if(clock>=30)this.end('Palu berhenti',this.hits+' pukulan tepat · '+this.score+' poin')
 }
}
