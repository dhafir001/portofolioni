import {Game,type Action} from './game'
import {Art,amber,mint,pink,ink,ivory,choose,clamp} from './pixel'
import {roster,arena,boxer,wrestle} from './fighters'
import {play} from '../sound'

const blows=[
 {name:'JAB',cost:10,wind:.13,recover:.23,power:6,short:0},
 {name:'HOOK',cost:22,wind:.32,recover:.38,power:15,short:14},
 {name:'BADAN',cost:16,wind:.22,recover:.3,power:9,short:9}
]
function corner(id:number,x:number){
 return {id,f:roster[id],x,hp:100,gas:100,block:false,slip:0,hurt:0,cool:0,walk:0,step:0,hit:0,points:0,
  attack:null as {kind:number,age:number,start:number,end:number}|null}
}
type Corner=ReturnType<typeof corner>
export class Boxing extends Game{
 private red:Corner
 private blue:Corner
 private round=1
 private ready=2.4
 private left=35
 private verdict=''
 private wait=0
 private think=.24
 private order=0
 private cover=0
 private last=-1
 private repeated=0
 private signal=''
 private show=.01
 private chain=0
 private until=0
 constructor(p:Art,id:number){
   super(p)
   this.red=corner(id,97);this.blue=corner((id+1+choose(11))%12,203)
   this.badge='Poin';this.running=true
 }
 private get scale(){return Math.min(this.w/300,this.h/197)}
 private get floor(){return this.h*.83}
 private get gap(){return this.blue.x-this.red.x}
 private pos(f:Corner){return this.mid+(f.x-150)*this.scale}
 private begin(f:Corner,i:number){
   if(f.attack||f.cool>0||f.hurt>0||f.slip>0||this.ready>0||this.verdict)return
   if(i===6){
     if(f.gas>=14){f.slip=.35;f.cool=.48;f.gas-=14;f.block=false;play('click',.86)}
     return
   }
   const kind=i-2,b=blows[kind]
   if(!b||f.gas<b.cost||f.block)return
   const mult=1.38-f.f.speed*.047
   const start=b.wind*mult+(f===this.blue?.16:0)
   f.attack={age:0,kind,start,end:start+b.recover*mult}
   f.gas-=b.cost
   if(f===this.red){
     this.repeated=this.last===kind?this.repeated+1:0;this.last=kind
   }
 }
 input(i:number,k:Action,x:number,y:number){
   if(i===5&&k!=='start')this.red.block=false
   if(k!=='start')return
   if(i===-1)i=y>this.h*.7?4:x>this.mid?3:2
   this.begin(this.red,i)
 }
 private cpu(dt:number){
   const a=this.red,b=this.blue
   this.think-=dt;this.cover-=dt
   if(this.think<=0&&!b.attack&&b.hurt<=0){
     this.think=.12+Math.random()*.16
     const tired=b.gas<20,threat=a.attack&&a.attack.age<a.attack.start
     const dist=this.gap
     this.order=tired?1:dist>b.f.reach-8?-1:dist<62&&Math.random()<.28?1:0
     if(dist<96&&threat&&Math.random()<.35+.17*this.repeated){
       if(a.attack?.kind!==2&&Math.random()<.39)this.begin(b,6)
       else this.cover=.35
     }else if(!tired&&dist<=b.f.reach+2&&Math.random()<.57+.07*this.round){
       const kind=a.block&&Math.random()<.75?2:dist>b.f.reach-12?0:choose(3)
       this.begin(b,kind+2)
       this.think=.11+Math.random()*.28
     }else if(!tired&&Math.random()<.27)this.cover=.31
   }
 }
 private connect(f:Corner,v:Corner,k:number){
   if(this.verdict)return
   const b=blows[k],x=this.pos(v),y=this.floor-(k===2?50:80)*this.scale
   if(this.gap>f.f.reach-b.short||v.slip>0&&k!==2){
     this.signal=v.slip>0?'ELAK!':'LUPUT';this.show=.31;play('click',.7);return
   }
   const guarded=v.block&&v.gas>3,counter=v.attack&&v.attack.age>v.attack.start
   const hurt=Math.round(b.power*(.58+.055*f.f.power)*(counter?1.36:1)*(guarded?k===2?.72:.14:1))
   v.hp=Math.max(0,v.hp-hurt)
   v.gas=Math.max(0,v.gas-(k===2?19:guarded?9:2))
   if(!guarded||v.gas<3){
     v.hurt=v.gas<3?.46:k===1?.19:.09
     if(v.attack&&v.attack.age<v.attack.start&&k!==0)v.attack=null
     v.hit=.21
     v.x=clamp(v.x+(v===this.red?-1:1)*(k===1?9:4),40,260)
   }
   f.points+=hurt
   this.score=this.red.points
   this.signal=guarded&&k!==2?'BLOK':counter?'BALASAN!':b.name
   if(f===this.red&&!guarded){
     this.chain=this.time<this.until?this.chain+1:1
     this.until=this.time+.94
     if(this.chain>1)this.signal=this.chain+'× KOMBO'
   }else this.chain=0
   this.show=.33
   this.spark(x,y,guarded?mint:amber,'−'+hurt,guarded?6:18)
   play(guarded?'parry':'punch',k===1?.78:k===2?.95:1.21)
   if(!v.hp)this.decide(v===this.blue?'Menang KO!':'Kalah KO')
 }
 private decide(msg:string){this.verdict=msg;this.wait=1.65;play('applause',1.36)}
 private update(f:Corner,v:Corner,direction:number,block:boolean,dt:number){
   f.cool-=dt;f.hit-=dt;f.hurt-=dt;f.slip-=dt
   f.block=block&&!f.attack&&f.slip<=0&&f.hurt<=0&&f.gas>1
   const d=direction*(f.hurt>0?0:f.attack?.2:f.block?.48:1)
   const dx=dt*d*(34+f.f.speed*4)
   f.x=f===this.red?clamp(f.x+dx,40,v.x-51):clamp(f.x+dx,v.x+51,260)
   f.walk+=dt*Math.abs(d)*13;f.step=Math.abs(d)*Math.sin(f.walk)
   if(!f.attack&&f.slip<=0&&f.hurt<=0)f.gas=Math.min(100,f.gas+dt*(10+1.55*f.f.tank)*(f.block?.38:1))
   const a=f.attack
   if(a){
     const before=a.age
     a.age+=dt
     if(before<a.start&&a.age>=a.start)this.connect(f,v,a.kind)
     if(a.age>a.end)f.attack=null
   }
 }
 draw(dt:number){
   const {red:r,blue:b,art:p,mid,w,h,scale:u}=this
   this.show-=dt
   if(this.verdict){
     this.wait-=dt
     if(this.wait<=0)this.end(this.verdict,r.f.name+' '+r.points+'  •  '+b.points+' '+b.f.name,r.points>b.points||!b.hp)
   }else if(this.ready>0){
     this.ready-=dt
     if(this.ready<=0)play('parry',1.65)
   }else{
     this.left-=dt;this.cpu(dt)
     this.update(r,b,+this.held.has(1)-+this.held.has(0),this.held.has(5),dt)
     if(!this.verdict)this.update(b,r,this.order,this.cover>0,dt)
     if(this.left<=0&&!this.verdict){
       if(this.round===3)this.decide(r.points===b.points?'Seri':r.points>b.points?'Menang angka!':'Kalah angka')
       else{
         this.round++;this.ready=2.3;this.left=35;play('parry',.92)
         for(const f of [r,b]){
           f.gas=100;f.x=f===r?97:203;f.hp=Math.min(100,f.hp+17);f.attack=null;f.block=false;f.step=f.hurt=f.hit=f.slip=f.cool=0
         }
       }
     }
   }
   this.status='Ronde '+this.round+'/3  ·  '+Math.max(0,Math.ceil(this.left))+' dtk'
   this.hint=r.gas<16?'Mundur untuk pulihkan stamina':this.gap>r.f.reach?'Maju mendekati lawan':b.block?'Bidik badan saat lawan blok':'Elak lalu balas saat lawan lengah'
   arena(p,this.time,'R'+this.round+'  0:'+String(Math.max(0,Math.ceil(this.left))).padStart(2,'0'))
   const wid=Math.min(mid-38,224)
   for(const f of [r,b]){
     const me=f===r,x=me?12:w-wid-12,col=me?pink:mint,pos=this.pos(f)
     p.slab(x-6,6,wid+12,47,'#100d29dc',3)
     p.text(f.f.name.toUpperCase()+'  '+f.hp,x+4,17,19,col,wid-6,'left')
     this.bar(x,28,wid,f.hp/100,col);this.bar(x,40,wid,f.gas/100,amber)
     const a=f.attack
     const extend=a?clamp(a.age<a.start?1-(a.start-a.age)/.14:1-(a.age-a.start)/.19):0
     const fall=f.hp===0?clamp((1.65-this.wait)*2):0
     p.oval(pos,this.floor,u*34,u*5,'#16153c9e')
     p.at(pos,this.floor,u,()=>boxer(p,f.id,this.time,f.step,f.block,Math.sin(Math.PI*clamp(f.slip/.35)),clamp(f.hit/.21),a?.kind??0,extend,fall,f.f.reach-(a?blows[a.kind].short:0)),me?1:-1)
     if(!me&&a&&a.age<a.start&&!this.verdict)p.text('! '+blows[a.kind].name,pos,this.floor-122*u,20,amber,78)
   }
   p.text('VS',mid,27,25,amber)
   if(this.ready>0||this.verdict)p.text(this.verdict||(this.ready<.65?'TINJU!':'RONDE '+this.round),mid,h>355?h*.53:h*.33,40,amber)
   else if(this.show>0)p.text(this.signal,mid,h*.92,24,amber)
 }
}

export type Lineup=[number,number]
export const npcIds=[1,1,2,9]
export class ArmMatch extends Game{
 private lead=0
 private momentum=0
 private tally=[0,0]
 private last=[-2,-2]
 private taps=[0,0]
 private ready=2.5
 private elapsed=0
 private cpuAt=.15
 private winner=-1
 private wait=0
 private opponent:string
 constructor(p:Art,private mode:number,private players:Lineup=[0,npcIds[mode]]){
   super(p);this.opponent=mode?roster[players[1]].name:'P2'
   this.running=true;this.badge='P1 ·'
 }
 private push(i:number){
   if(this.ready>0||this.wait>0||this.elapsed-this.last[i]<.073)return
   this.last[i]=this.elapsed;this.taps[i]++
   this.momentum+=i===0?1:-1
   if((this.taps[i]%3===1)&&(!this.mode||i===0))play('click',i===0?1.32:.9)
 }
 input(i:number,k:Action,x:number){
   if(k!=='start')return
   const side=i===-1?+(x>=this.mid):i
   if(!this.mode||side===0)this.push(side)
 }
 draw(dt:number){
   const {w,h,mid,art:p}=this
   if(this.ready>0){
     const old=Math.ceil(this.ready);this.ready-=dt
     if(old!==Math.ceil(this.ready))play('tap',this.ready<=0?1.78:1)
   }else if(this.wait>0){
     this.wait-=dt
     if(this.wait<=0){
       if(this.tally[this.winner]===2)this.end((this.winner?this.opponent:'P1')+' menang!',this.tally.join('  –  ')+'   •   '+this.taps[0]+' vs '+this.taps[1]+' ketukan',!this.mode||!this.winner)
       else{this.lead=this.momentum=this.elapsed=0;this.winner=-1;this.ready=2.35;this.last=[-2,-2];this.cpuAt=.14}
     }
   }else{
     this.elapsed+=dt
     if(this.mode&&this.elapsed>=this.cpuAt){
       this.push(1)
       this.cpuAt+=([0,.3,.195,.136][this.mode])*(.88+Math.random()*.24+.17*Math.sin(this.time*3))
     }
     const drag=Math.exp(-8*dt)
     this.lead=clamp(this.lead+this.momentum*(1-drag)*(.075+.002*this.elapsed),-1,1)
     this.momentum*=drag
     if(Math.abs(this.lead)>=1||this.elapsed>18&&Math.abs(this.lead)>.04){
       this.winner=+(this.lead<0);this.tally[this.winner]++;this.score=this.tally[0]
       this.lead=this.winner?-1:1;this.wait=1.45
       play('punch',.78);this.spark(mid+this.lead*63,h*.63,amber,'',38)
     }
   }
   this.hint='Ketuk berulang kali · Menangkan 2 ronde'
   this.status=this.opponent+' · '+this.tally[1]+'  •  '+this.taps[0]+' vs '+this.taps[1]+' ketukan'
   arena(p,this.time,this.elapsed>=18?'PENENTU':this.taps[0]+'  VS  '+this.taps[1])
   const u=Math.min(w/290,h/200),bar=Math.min(w*.82,480)
   p.at(mid,h*.72,u,()=>wrestle(p,this.lead,this.time,this.last.map(v=>clamp(1-(this.elapsed-v)*5)),this.players[1],this.players[0]))
   p.slab(mid-bar/2-9,8,bar+18,50,ink);p.text(roster[this.players[0]].name+'  '+this.tally[0],mid-bar/2,22,20,pink,bar*.34,'left')
   p.text(roster[this.players[1]].name+'  '+this.tally[1],mid+bar/2,22,20,mint,bar*.34,'right')
   p.text('Ronde '+(this.tally[0]+this.tally[1]+(this.winner<0?1:0)),mid,22,17,amber)
   p.box(mid-bar/2,37,bar,11,mint);p.box(mid-bar/2,37,bar*(.5+this.lead*.5),11,pink)
   p.box(mid-1,36,2,13,ink);p.slab(mid+bar*this.lead/2-4,32,9,21,ivory)
   const msg=this.ready>0?'SIAP  '+Math.ceil(this.ready):this.winner!==-1?(this.winner?this.opponent:'P1')+' MENANG!':this.elapsed<.65?'MULAI!':this.elapsed>18?'PENENTU!':''
   if(msg)p.text(msg,mid,h>355?h*.48:h*.52,37,amber)
 }
}
