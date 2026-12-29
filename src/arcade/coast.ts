import {Game,type Action} from './game'
import {Art,amber,choose,clamp,clouds,fish,hero,hills,ink,ivory,mint,pink,sunset,token} from './pixel'
import {play} from '../sound'

// Large fish have separate silhouettes and a longer, stronger pull.
export function predator(p:Art,x:number,y:number,s:number,shark:boolean,t:number,dir:number){
 p.at(x,y,s,()=>{
   const beat=Math.round(Math.sin(t*6)*3)
   const back=shark?'#273a70':'#134581',top=shark?'#5178a0':'#137dba',side=shark?'#9dc3de':'#56d1ed'
   for(let i=0;i<14;i++){
     const b=shark?i*.93:i*.67
     p.box(-19-i,-2-b+beat,2,5+2*b,ink)
     p.box(-19-i,-1-b+beat,1,3+2*b,shark?top:amber)
   }
   for(let j=0;j<13;j++){
     const dx=-10+j*.39
     p.box(dx,-19+j,2+j,1,ink);if(j>1)p.box(dx+1,-19+j,j-1,1,back)
   }
   p.oval(-5,0,20,9,ink);p.oval(3,0,20,10,ink)
   p.oval(-5,0,19,8,back);p.oval(3,0,19,9,top)
   p.oval(4,2,18,7,side);p.oval(5,4,16,5,'#e4f6ff')
   p.oval(1,-5,13,3,top);p.box(-6,-7,13,1,side)
   p.box(12,-4,5,4,ivory);p.box(13,-4,3,4,ink);p.box(14,-4,1,1,shark?pink:ivory)
   for(let i=0;i<3;i++)p.line(6-i*2,-2,5-i*2,2,back)
   for(let i=0;i<9;i++)p.box(-4-i,3+i,10-i,1,back)
   if(shark){
     p.slab(10,2,12,5,ink,1);p.box(12,5,7,1,pink)
     for(let k=0;k<4;k++)p.box(11+k*3,2,1,2,ivory)
   }else{
     p.line(12,4,21,3,back);p.line(-18,0,-3,-1,amber,2)
     for(let i=0;i<3;i++)p.box(-17+i*4,-7,2,2,amber)
   }
 },dir)
}
const species=['Kembung','Kakap','Ikan emas','Kerapu','Tuna raksasa','Hiu']
export class Fishing extends Game {
 deep=false
 private giants=0
 private fightTime=0
 private pool=Array.from({length:11},(_,j)=>this.spawn(j,true))
 private phase:'swing'|'drop'|'reel'|'empty'='swing'
 private angle=0
 private caught=-1
 private len=0
 private stress=0
 private haul=0
 private hookX=0
 private hookY=0
 rescale(sx:number,sy:number){
   for(const f of this.pool){f.x*=sx;f.y*=sy}
   this.len*=sy
 }
 private spawn(j:number,initial=false){
   const dir=Math.random()>.5?1:-1
   if(j>=9){
     const k=j-5,shark=k===5
     return {x:initial?this.w*(shark?.73:.25):dir>0?-48:this.w+48,y:this.h*(shark?.899:.766),k,v:dir*(shark?62:42),s:shark?1.69:1.35}
   }
   const lane=j/8
   const k=j===7?2:(j%4===2?0:j%4)
   return {x:initial?this.w*((.12+.162*j)%1):dir>0?-28:this.w+28,
     y:this.h*(.47+lane*.181),k,v:dir*(19+lane*19+choose(14)),s:1.09+lane*.37}
 }
 input(_i:number,type:Action){
   if(type!=='start')return
   if(this.phase==='swing'){
     if(_i===1){this.deep=!this.deep;play('click',1.28);return}
     this.running=true;this.phase='drop';play('stroke',1.45)
   }
 }
 draw(dt:number){
   const {art:p,w,h,time:t,mid}=this
   const water=Math.round(.32*h),base=water-12,rodY=base-46
   p.shade(0,water,'#3f8de9','#7dedf5','#ffdd91')
   p.oval(w*.79,water*.52,water*.25,water*.25,'#fff6bc')
   clouds(p,t,water,'#fff3ba','#fffce1');hills(p,water-12,16,'#318b9b',3)
   p.shade(water,h-water,'#29c9d3','#1381ad','#17447a','#141f51')
   for(let j=0;j<10;j++){
     const x=(j+.5)*w/9+Math.sin(t+j)*8
     for(let y=0;y<h-water;y+=5)p.box(x-y*.26,water+y,3+(j%3)*9+y*.09,5,'#85faff09')
   }
   for(let i=0;i<22;i++)p.box((i*52+Math.sin(t+i)*9)%w,water+3+i%6*2,6+i%5*4,1,'#ccfff9a8')
   p.box(0,water,w,2,ivory)
   for(let i=0;i<43;i++){
     const x=(i*61)%w,y=h-((t*15+i*59)%(h-water))
     if(i%4)p.box(x+Math.sin(y*.07)*4,y,1,2,'#97ffffa9')
     else p.oval(x,y,2,2,'#b3fff02b')
     const height=6+i%7*4
     for(let j=0;j<height;j+=4)p.box(x+Math.sin(j*.17+t+i)*4,h-j-2,4,5,i%2?'#197684':'#1a5267')
   }
   for(let i=0;i<6;i++){
     const x=Math.round((w-17)*i/5)+6,ht=6+i%3*5
     p.oval(x,h-2,23,ht+4,'#132044')
     p.oval(x,h-4,22,ht,'#2c3462')
     p.oval(x+7,h-ht-3,9,2,'#386490')
     const coral=i%2?'#e2657c':'#9d6cbe'
     p.box(x-1,h-ht-23,3,24,coral)
     for(let k=0;k<4;k++){
       const a=x+(k%2?-1:1)*(5+k*2),y=h-ht-15+k*3
       p.line(x,y,a,y-3,coral,2);p.box(a,y-10,2,9,coral)
       p.box(a,y-11,2,3,ivory)
     }
   }
   for(let i=0;i<4;i++){
     p.box(mid-133+36*i,base,8,29,'#462842')
     p.box(mid-132+36*i,base,3,24,'#975449')
   }
   p.box(mid-143,base,119,9,'#5e2e43')
   for(let i=0;i<12;i++)p.box(mid-142+i*10,base,9,5,i%2?'#b36c4b':'#e18c55')
   p.box(mid-95,base-12,19,12,ink);p.box(mid-94,base-11,17,10,'#e05953');p.box(mid-94,base-9,17,3,ivory)
   hero(p,mid-51,base,1.34,t)
   p.line(mid-46,base-10,mid-10,rodY-7,ink,3);p.line(mid-44,base-10,mid-9,rodY-6,'#fdac50',1)
   p.line(mid-9,rodY-6,mid,rodY,ink,2)
   if(this.phase==='swing'){
     this.angle=.89*Math.sin(t*1.48)
     this.len=water-rodY-10
   }
   const along=this.angle
   if(this.phase!=='reel'){
     p.slab(8,8,109,22,ink)
     p.text(this.deep?'Kail laut dalam':'Kail biasa',62,19,17,this.deep?amber:mint)
   }
   const limit=Math.min((h-12-rodY)/Math.cos(along),(mid-9)/Math.max(.001,Math.abs(Math.sin(along))))
   if(this.phase==='drop')this.len+=dt*h*.84
   if(this.phase==='empty')this.len-=dt*h*1.01
   if(this.phase==='reel'){
     const held=this.held.has(0)||this.held.has(-1)
     this.fightTime+=dt
     const big=this.pool[this.caught].k>=4,shark=this.pool[this.caught].k===5
     const surge=big&&Math.sin(this.fightTime*6)>.35
     this.stress=clamp(this.stress+dt*(held?(big?(surge?2.03:1.09):.99):-1.92))
     this.len+=dt*h*(held?(shark?-.29:big?-.38:-.62):.074)
     if(big)this.len=Math.min(limit,this.len)
     if(this.stress>=1||this.len>limit){
       this.spark(this.hookX,this.hookY,pink,'Lepas!')
       this.caught=-1;this.phase='empty';play('drip',1.62)
     }
   }
   this.hookX=mid+Math.sin(along)*this.len
   this.hookY=rodY+Math.cos(along)*this.len
   const x=this.hookX,y=this.hookY
   if(y>water){
     const fx=mid+Math.tan(along)*(water-rodY)
     p.oval(fx,water,7,2,pink);p.box(fx-2,water-4,5,5,ivory)
     p.box(fx-1,water-8,3,4,pink)
     p.box(fx-10,water+2,20,1,ivory)
   }
   if(this.phase==='swing')for(let i=this.len+6;i<limit;i+=11)p.box(mid+Math.sin(along)*i,rodY+Math.cos(along)*i,2,2,'#f2ffff92')
   p.line(mid,rodY,x,y,this.stress>.73&&this.caught>=0?pink:ivory)
   p.line(x,y,x+3,y+3,amber,2);p.line(x+3,y+3,x+5,y-2,amber,2)
   p.box(x-2,y-4,5,4,pink)
   if(this.len>limit&&this.phase==='drop')this.phase='empty'
   for(let i=0;i<this.pool.length;i++){
     let f=this.pool[i]
     if(this.caught!==i){
       f.x+=f.v*dt
       const margin=f.k>=4?58:34
       if(f.x< -margin||f.x>w+margin)f=this.pool[i]=this.spawn(i)
       if(this.phase==='drop'&&(!this.deep||f.k>=4)&&Math.hypot(x-f.x,(y-f.y)*1.32)<(f.k>=4?23:13)*f.s){
         this.fightTime=0;this.caught=i;this.stress=0;this.phase='reel';this.spark(x,y,mint,'Tahan!');play('paddle',1.34)
       }
     }
     const active=i===this.caught,fx=active?x:f.x,fy=active?y+7:f.y+3*Math.sin(t*2+i)
     if(f.k===2)p.halo(fx,fy,36,'#ffcb5999')
     if(f.k>=4)predator(p,fx,fy,f.s,f.k===5,t*(active?2.4:1),Math.sign(f.v))
     else fish(p,fx,fy,f.s,f.k,t,Math.sign(f.v))
   }
   if(this.phase==='reel'){
     this.bar(mid-51,27,102,this.stress,this.stress>.68?pink:mint)
     p.text(species[this.pool[this.caught].k],mid,13,18,ivory)
     if(y<=water+2){
       const f=this.pool[this.caught],v=[10,20,50,30,120,200][f.k]
       if(f.k>=4)this.giants++
       this.score+=v;this.haul++
       this.pool[this.caught]=this.spawn(this.caught)
       this.caught=-1;this.phase='empty';this.stress=0
       this.spark(x,water,amber,'+'+v,f.k>=4?38:22);play(f.k>=4?'medal':'coins',1.6)
     }
   }
   if(this.phase==='empty'&&this.len<=water-rodY-10)this.phase='swing'
   this.hint=this.phase==='reel'?this.stress>.68?'Lepas sebentar! Tali hampir putus.':'Tahan untuk menarik. Lepas saat merah.':this.phase==='swing'?this.deep?'Bidik hiu (200) atau tuna (120). Ketuk lagi untuk kail biasa.':'Pilih laut dalam untuk berburu hiu.':'Tahan saat ikan tersangkut.'
   this.status=this.haul+' ikan  ·  '+Math.max(0,Math.ceil(60-this.clock))+' dtk'
   if(this.clock>=60)this.end('Tangkapan hari ini',this.haul+' ikan · '+this.giants+' tangkapan besar · '+this.score+' poin')
 }
}
interface Obstacle {x:number;kind:number;y:number;used?:boolean}
export class Runner extends Game {
 private speed=133
 private meters=0
 private jump=0
 private height=0
 private vy=0
 private items:Obstacle[]=[]
 private next=this.w*.82
 private coins=0
 private shield=0
 private coyote=0
 rescale(sx:number){
   const project=(x:number)=>this.w*.22+(x-this.w/sx*.22)
   this.next=project(this.next)
   for(const o of this.items)o.x=project(o.x)
 }
 input(_i:number,type:Action){
   if(type!=='start'||this.jump>=2)return
   this.running=true;this.jump++;this.vy=270
   play('leap',this.jump===2?1.42:1.13)
   this.spark(this.w*.22,this.h*.78-this.height,mint,'',6)
 }
 draw(dt:number){
   const {w,h,art:p,time:t}=this
   const x=w*.22,y=Math.round(h*.78),dx=this.running?this.speed*dt:0
   this.speed=Math.min(267,133+this.clock*2.36)
   this.meters+=dx;this.next-=dx;this.coyote-=dt
   if(this.next<w+32){
     const kind=this.meters<50?0:choose(3)
     this.items.push({x:this.next,kind,y:0})
     for(let j=-2;j<=2;j++)this.items.push({x:this.next+19*j,kind:j===0&&choose(8)===1?4:3,y:82-5*j*j+(kind===2?21:0)})
     this.next+=this.speed*(1.14+Math.random()*.57)+32
   }
   this.height+=this.vy*dt-264*dt*dt;this.vy-=528*dt
   if(this.height<=0){this.jump=0;this.height=0;this.vy=0}
   sunset(p,t,h*.57,this.meters*.28)
   p.halo(w*.68,h*.6,95,'#ff789333')
   for(let j=0;j<w+81;j+=80){
     const b=j-this.meters*.6%80
     p.box(b,y-68,5,69,ink);p.box(b-4,y-68,18,3,ink)
     p.box(b+5,y-65,8,2,ivory);p.halo(b+7,y-64,17,'#ffca6688')
     p.box(b,y-16,81,2,'#272347')
   }
   p.box(0,y,w,h-y,'#19214a')
   for(let j=0;j<w+22;j+=20){
     const b=j-this.meters%20
     p.box(b,y+2,19,9,'#524983');p.box(b,y+14,19,8,'#353163')
     p.box(b+2,y+27,13,2,j%60===0?pink:'#47356d')
     p.box(b+5,y+38,9,h-y,'#11142f')
   }
   p.box(0,y,w,3,mint);p.box(0,y+10,w,2,'#358baf')
   const fy=y-this.height
   if(this.shield)p.halo(x,fy-23,42,'#54ffffb6')
   p.oval(x,y+1,16,2,'#0a104899')
   hero(p,x,fy,1.42,t,1,this.running,this.height>0)
   for(const obj of this.items){
     obj.x-=dx
     const b=obj.x,kind=obj.kind
     if(kind>=3){
       if(obj.used)continue
       if(kind===4){p.halo(b,y-obj.y,17,'#58eaffad');p.star(b,y-obj.y,8,mint);p.star(b,y-obj.y,5,ivory)}
       else token(p,b,y-obj.y,6,false,Math.cos(t*4+b*.01))
       if(Math.abs(b-x)<19&&Math.abs(obj.y-this.height-24)<30){
         obj.used=true
         if(kind===4)this.shield=1
         else this.coins++
         this.spark(b,y-obj.y,kind===4?mint:amber,kind===4?'Perisai':'',6);play('tap',1.55)
       }
       continue
     }
     const sz=[23,31,43][kind]
     if(kind===0)for(const k of [-8,7]){
       for(let j=0;j<sz;j++)p.box(b+k-.39*j,y-sz+j,1+j*.78,1,j<5?ivory:pink)
       p.line(b+k,y-sz,b+k-7,y-1,amber,2)
     }else{
       p.slab(b-16,y-sz,32,sz,ink)
       p.box(b-14,y-sz+2,28,sz-4,'#943855')
       p.box(b-12,y-sz+4,24,sz-9,'#471f42')
       for(let j=0;j<3;j++)p.box(b-10+j*7,y-sz+4,4,sz-9,'#754444')
       p.line(b-11,y-sz+4,b+9,y-7,'#ec774b',3)
       p.line(b+9,y-sz+4,b-11,y-7,'#ec774b',3)
       p.box(b-13,y-sz+1,26,3,amber)
     }
     if(!obj.used&&this.coyote<=0&&this.height<sz-4&&Math.abs(x-b)<22){
       if(this.shield){this.shield=0;obj.used=true;this.coyote=.4;play('parry');this.spark(b,y-28,mint)}
       else this.end('Terhenti!',Math.floor(this.meters/8)+' m · '+this.coins+' koin',false)
     }
   }
   this.items=this.items.filter(f=>f.x>-38&&!f.used)
   this.score=Math.floor(this.meters/8)+this.coins*5
   this.status=Math.floor(this.meters/8)+' m  ·  '+this.coins+' koin'
   this.hint=this.shield?'Perisai aktif untuk satu benturan.':'Ketuk dua kali untuk lompat ganda.'
 }
}
