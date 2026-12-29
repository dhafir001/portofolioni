import {Game,type Action} from './game'
import {Art,amber,choose,clamp,hero,ink,ivory,mint,night,pink,stars,token} from './pixel'
import {plush,claw} from './artwork'
import {play} from '../sound'

const sides=['Bintang','Bulan']
export class Flip extends Game {
 private choice=0
 private landed=0
 private opponent=0
 private history:number[]=[]
 private air=0
 private streak=0
 private max=0
 private power=0
 private charging=false
 private delay=0
 constructor(p:Art,public duel:boolean){
   super(p);this.badge=duel?'Kamu':'Rentetan'
 }
 get record(){return this.duel?this.score:this.max}
 private toss(){
   this.running=true;this.charging=false
   this.landed=choose(2)
   this.air=1
   play('coins',this.duel?1.35:1.14+this.power*.5)
 }
 input(i:number,type:Action,x:number){
   if(this.air>0||this.delay>0)return
   if(this.duel){
     if(type!=='start')return
     this.choice=i<0?Number(x>=this.mid):i
     this.toss()
   }else{
     if(type==='start'){this.charging=true;this.power=.28}
     if(type==='end'&&this.charging)this.toss()
     if(type==='cancel')this.charging=false
   }
 }
 draw(dt:number){
   const {art:p,time:t,mid,w,h,duel}=this
   night(p,t)
   const table=h*.74
   p.box(0,table-19,w,25,'#250f37')
   for(let i=0;i<11;i++)p.box(i*w/10-4,table-49,7,42,'#371938')
   p.box(0,table-50,w,5,'#743450');p.box(0,table-50,w,1,'#ed9352')
   p.shade(table,h-table,'#874136','#341c39')
   for(let k=0;k<12;k++){
     const z=k/11
     p.line(z*w,table,mid+(z-.5)*w*1.63,h,'#461c37',2)
   }
   p.oval(mid,table+21,w*.38,29,ink);p.oval(mid,table+20,w*.38-3,28,'#e8a34c');p.oval(mid,table+20,w*.38-6,25,'#125063')
   p.oval(mid,table+18,w*.31,18,'#1b6e70')
   const s=clamp(w/110,2,3.63)
   if(duel)for(const d of [-1,1]){
     const x=mid+d*w*.329
     const won=(this.choice===this.landed)===(d<0)&&this.history.length&&this.delay>0
     const y=table-(won?Math.abs(Math.sin(this.delay*8))*12:0)
     hero(p,x,y,s,t,-d,false,!!won,d===1)
     p.text(d===-1?'Kamu':'Kapten Bayu',x,y-s*36-9,19,d===1?mint:ivory,w*.3)
     if(this.air||this.history.length){
       token(p,x,table+12,12,d===-1?!!this.choice:!this.choice)
     }
   }else for(let k=0;k<4;k++){
     const x=mid+(k%2?1:-1)*w*(k>1?.38:.286)
     for(let j=0;j<5+k*2;j++)p.at(x,table+25-j*4,1,()=>{
       p.oval(0,0,18,6,ink);p.oval(0,0,16,5,k%2?amber:'#7be6f8')
       p.oval(0,-1,13,3,k%2?'#da7a41':'#8a60c2')
     })
   }
   if(this.charging)this.power=clamp(this.power+dt*1.06)
   if(this.air>0){
     this.air=Math.max(0,this.air-dt/(duel?1.13:.91+this.power*.55))
     if(this.air===0){
       if(duel){
         const good=this.landed===this.choice
         if(good)this.score++;else this.opponent++
         this.spark(mid,table-40,good?mint:pink,good?'Kamu +1':'Kapten +1')
       }else{
         this.streak=this.landed===this.history.at(-1)?this.streak+1:1
         this.max=Math.max(this.max,this.streak);this.score=this.streak
         this.spark(mid,table-25,amber,'',19)
       }
       this.history.push(this.landed);this.delay=duel?.79:.31
       play('parry',1.16)
     }
   }
   this.delay=Math.max(0,this.delay-dt)
   const lift=4*this.air*(1-this.air),r=Math.min(duel?w*.113:56,50)
   const y=table-r-11-lift*h*(duel?.365:.27+this.power*.13)-Math.abs(Math.sin(this.delay*12))*6
   p.oval(mid,table+8,r*(1-.7*lift),5,'#05253f')
   p.halo(mid,y,r*2.24,this.landed?'#799cff90':'#ffbe4683')
   const rotation=Math.cos(this.air*6*Math.PI)
   token(p,mid,y,Math.round(r),rotation<0?!this.landed:!!this.landed,rotation)
   if(this.air===0){
     const label=this.charging?'Tahan...':!this.history.length?duel?'Pilih sisimu':'Siap lempar?':sides[this.landed]
     p.text(label,mid,y-r-25,25,this.landed?mint:amber)
   }
   if(this.charging)this.bar(mid-52,table+22,104,this.power,amber)
   const last=this.history.slice(-9)
   last.forEach((a,j)=>token(p,mid+(j-(last.length-1)/2)*24,22,8,!!a))
   this.status=duel?'Kapten '+this.opponent+'  ·  Target 3':this.history.length+' lemparan  ·  Terbaik '+this.max
   this.hint=duel?'Pilih bintang atau bulan. Yang pertama dapat 3 menang.':'Tahan lalu lepas. Berapa kali sisi yang sama muncul?'
   if((this.score>=3||this.opponent>=3)&&duel&&this.delay<=0&&this.air===0)
     this.end(this.score>=3?'Kamu menang!':'Kapten menang','Kamu '+this.score+'  –  '+this.opponent+' Kapten Bayu',this.score>=3)
 }
}

type Plush={x:number,kind:number}
export class Crane extends Game {
 private toys:Plush[]=[]
 private garage=Math.max(43,this.w*.11)
 private x=this.mid
 private y=58
 private auto=true
 private carried?:Plush
 private stage:'ready'|'down'|'grab'|'up'|'home'|'drop'|'return'='ready'
 private wait=0
 private moves=6
 private target=this.mid
 private delivered:number[]=[]
 constructor(p:Art){
   super(p)
   const n=6
   for(let j=0;j<n;j++)this.toys.push({x:this.garage+35+j*(this.w-this.garage-62)/(n-1),kind:(j*3+1)%5})
 }
 rescale(sx:number,sy:number){
   this.x*=sx;this.y=Math.max(58,this.y*sy)
   this.garage=Math.max(43,this.w*.11);this.target=(this.garage+8)*.5
   for(const toy of this.toys)toy.x=clamp(toy.x*sx,this.garage+23,this.w-19)
 }
 private go(){
   this.auto=false;this.running=true;this.stage='down';this.moves--;play('slide',1.84)
 }
 input(i:number,k:Action,x:number){
   if(this.stage!=='ready'||k==='cancel')return
   if(i===-1){
     if(k==='start'||k==='move'&&this.held.has(-1)){
       this.auto=false;this.x=clamp(x,this.garage+20,this.w-22)
     }
     if(k==='end')this.go()
   }else if(k==='start'){
     if(i===1)this.go()
     else this.auto=false
   }
 }
 draw(dt:number){
   const {art:p,w,h,time:t}=this
   const floor=h-61,rack=h-94
   p.shade(0,h,'#321867','#993d92','#f16b96')
   stars(p,t,h)
   for(let i=0;i<10;i++)p.line(i*w/5-h*.56,h,i*w/5,0,'#ffc7f40b',12)
   for(let i=0;i<2;i++)p.oval(w*(.27+.45*i),h*.37,37,37,'#ffbef213')
   for(let j=0;j<4;j++){
     const x=w*(.17+.21*j)
     p.halo(x,h*.36,39,'#ffdbad6b')
     plush(p,x,h*.38,3+j%2,.95)
     p.star(x+17,h*.38-10,Math.round(2+Math.sin(t*4+j)*1.6),ivory)
   }
   for(let j=0;j<8;j++){
     const x=(w-30)/8*(.5+j)+15
     p.oval(x,35+13*Math.sin(j*.455),6,6,j%2?'#ffa0a9':'#9cdeff')
     p.oval(x-2,33+13*Math.sin(j*.455),2,2,ivory)
   }
   p.box(0,h*.38+13,w,4,'#672a69')
   p.box(0,h*.38+13,w,1,pink)
   for(let j=0;j<w/31;j++)plush(p,j*31+9,rack+14,j%5,1.26)
   p.box(0,floor-25,w,33,'#913767')
   for(const item of this.toys)if(item!==this.carried){
     p.oval(item.x,floor,21,4,'#4c2b6e');plush(p,item.x,floor-22,item.kind,1.69)
   }
   p.box(0,floor,w,61,'#451448');p.box(0,floor,w,5,'#fb7baf')
   p.box(10,floor+10,w-20,40,'#24173d')
   for(let j=0;j<2;j++){
     const x=j?w-9:0
     p.box(x,0,9,h,'#562475');p.box(x+2,0,5,h,pink)
   }
   p.box(0,0,w,15,'#391759');p.box(0,1,w,2,'#f594ff')
   for(let i=0;i<w/16;i++){
     const x=i*16+5,col=(i+Math.floor(t*6))%3===0?mint:amber
     p.box(x,6,6,5,col);p.halo(x,8,11,col+'6f')
   }
   p.box(8,21,w-16,9,ink);p.box(8,22,w-16,4,'#cc9cfd')
   p.box(this.garage,floor-48,8,96,ink);p.box(this.garage+1,floor-47,5,96,mint)
   p.box(8,floor,this.garage-8,16,'#24173d')
   for(let j=0;j<3;j++){
     const y=floor-18-j*11
     const c=Math.floor(t*6)%3===2-j?ivory:amber
     p.line((this.garage+8)/2-7,y,(this.garage+8)/2,y+5,c,2)
     p.line((this.garage+8)/2,y+5,(this.garage+8)/2+7,y,c,2)
   }
   if(!this.delivered.length){
     for(let j=0;j<6;j++){
       const x=this.garage+28+j*34
       p.oval(x,floor+30,12,12,'#714a88');p.oval(x,floor+30,10,10,ink);p.star(x,floor+30,5,'#79579c')
     }
   }
   this.delivered.forEach((v,i)=>plush(p,this.garage+28+i*34,floor+30,v,1.05))
   let gap=1
   if(this.stage==='ready'){
     if(this.auto)this.x=this.mid+this.garage/2+(w-this.garage-48)*.5*Math.sin(t*1.44)
     const step=Number(this.held.has(2))-Number(this.held.has(0))
     this.x=clamp(this.x+dt*step*146,this.garage+20,w-22)
     for(let j=91;j<floor-19;j+=8)p.box(this.x,j,1,4,'#fffdd993')
   }else if(this.stage==='down'){
     this.y=Math.min(floor-53,this.y+dt*h*1.4)
     if(this.y>=floor-53){this.stage='grab';this.wait=.24;play('click',.7)}
   }else if(this.stage==='grab'){
     this.wait-=dt;gap=clamp(this.wait/.24)
     if(this.wait<=0){
       this.carried=this.toys.find(q=>Math.abs(q.x-this.x)<17)
       this.stage='up'
       play(this.carried?'tap':'latch',1.45)
     }
   }else if(this.stage==='up'){
     gap=.07;this.y=Math.max(58,this.y-dt*h*1.2)
     if(this.y<=58){
       if(this.carried){this.stage='home';this.target=(this.garage+8)*.5}
       else this.reset()
     }
   }else if(this.stage==='home'){
     gap=.07;this.x=Math.max(this.target,this.x-dt*w*.91)
     if(this.x===this.target){this.stage='drop';this.wait=0}
   }else if(this.stage==='drop'){
     this.wait+=dt
     if(this.wait>.58&&this.carried){
       const item=this.carried
       this.delivered.push(item.kind);this.toys=this.toys.filter(q=>q!==item)
       this.carried=undefined;this.score++;play('coins',1.3)
       this.spark(this.garage+16,floor,amber,'+1')
       this.stage='return'
     }
   }else{
     this.x=Math.min(this.mid,this.x+dt*w*.72)
     if(this.x>=this.mid)this.reset()
   }
   if(this.carried){
     const extra=this.stage==='drop'?(this.wait/.58)**2*(floor-64):0
     plush(p,this.x,this.y+31+extra,this.carried.kind,1.53)
   }
   p.box(this.x-3,21,6,this.y-19,ink);p.box(this.x-1,21,2,this.y-19,ivory)
   p.slab(this.x-20,17,40,20,ink);p.slab(this.x-18,18,36,16,'#ff579a')
   p.box(this.x-12,20,24,3,ivory)
   claw(p,this.x,this.y,1.3,gap)
   this.status=this.moves+' kesempatan'
   this.badge='Boneka'
   this.hint=this.auto?'Ketuk Capit saat pas, atau geser di layar.':'Geser lalu lepas, atau atur posisi dan tekan Capit.'
 }
 private reset(){
   this.stage='ready';this.auto=true
   if(!this.moves||!this.toys.length)this.end('Koleksi boneka',this.score+' boneka dari '+(6-this.moves)+' kesempatan',!!this.score)
 }
}
