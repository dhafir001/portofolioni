import {Art,amber,ivory,choose,ink} from './pixel'
import {play} from '../sound'

export const titles=['Sirkuit Senja','Mancing Mania','Endless Runner','Slingshot Basketball','Pukul Tikus Tanah','Coin Flip Duel','Perang Zombie','Capit Boneka','Coin Flip','Tinju Senja','Cerdas Cermat','Panco']
export const accents=['#ff7755','#43edff','#cd90ff','#ffae44','#a4f57b','#ff80b5','#66e5b7','#ff94ea','#ffdb64','#ff795e','#89e4ff','#ffbd59']
export const descriptions=[
 'Balap mobil','Berburu hiu & tuna','Lompat rintangan','Tarik dan lepaskan','Jangan pukul bom','Lawan Kapten Bayu','Bergerak dan bertahan','Kumpulkan hadiah','Lempar koin solo','12 petinju · 3 ronde','20 level kuis acak','2 pemain atau NPC'
]
export const buttonSets=[[],['Kail','Laut dalam'],['Lompat'],['◀','Tembak','▶'],[],['Bintang','Bulan'],['Tembak','Bom','◀','▶','▲','▼'],['◀','Capit','▶'],['Lempar koin'],['◀','▶','Jab','Hook','Badan','Blok','Elak'],[],['P1 · Spasi','P2 · Enter']]
export type Feedback={x:number,y:number,vx:number,vy:number,t:number,c:string,text:string}
export type Point={x:number,y:number}
export type Action='start'|'move'|'end'|'cancel'
export abstract class Game {
 get w(){return this.art.w}
 get h(){return this.art.h}
 get mid(){return this.w*.5}
 time=0
 clock=0
 score=0
 running=false
 result=''
 summary=''
 hint=''
 status=''
 badge='Poin'
 pop:Feedback[]=[]
 held=new Set<number>()
 constructor(public art:Art){}
 get record(){return this.score}
 rescale(_x:number,_y:number){}
 abstract input(i:number,type:Action,x:number,y:number):void
 abstract draw(dt:number):void
 press(i:number,type:Action,x=0,y=0){
   if(this.result)return
   if(type==='start')this.held.add(i)
   else if(type!=='move')this.held.delete(i)
   this.input(i,type,x,y)
 }
 release(){
   for(const i of this.held)this.press(i,'cancel')
 }
 end(title:string,summary:string,won=true){
   if(this.result)return
   this.result=title;this.summary=summary
   play(won?'medal':'shut',won?1.17:.87)
 }
 spark(x:number,y:number,c=amber,label='',n=13){
   for(let k=0;k<n;k++){
     this.pop.push({x,y,c:k%3?c:ivory,vx:choose(172)-86,vy:-choose(140)-13,t:.3+Math.random()*.32,text:''})
   }
   if(label)this.pop.push({x,y:y-10,c,vx:0,vy:-28,t:.82,text:label})
 }
 bar(x:number,y:number,w:number,k:number,col:string){
   this.art.slab(x-2,y-2,w+4,10,ink)
   this.art.box(x,y,w,6,'#664679')
   this.art.box(x,y,w*Math.max(0,Math.min(1,k)),6,col)
   this.art.box(x,y,w*Math.max(0,Math.min(1,k)),1,ivory)
 }
 frame(dt:number){
   this.time+=dt
   if(this.running)this.clock+=dt
   this.draw(dt)
   for(const s of this.pop){
     s.t-=dt;s.y+=dt*s.vy;s.x+=dt*s.vx
     if(s.text)this.art.text(s.text,Math.min(this.w-34,Math.max(34,s.x)),Math.max(14,s.y),21,s.c)
     else{s.vy+=310*dt;this.art.box(s.x,s.y,Math.ceil(s.t*6),Math.ceil(s.t*6),s.c)}
   }
   if(this.pop.length)this.pop=this.pop.filter(s=>s.t>0)
 }
}
export function best(id:number,value=0){
 if(id===0){
   try{
     const time=Number(localStorage.getItem('senja-gp-v1'))
     return time>0?time.toFixed(2)+' dtk':''
   }catch{return ''}
 }
 const key='senja-score-'+id
 try{
   const top=Number(localStorage.getItem(key))||0
   if(value>top)localStorage.setItem(key,String(value))
   return String(Math.max(top,value)||'')
 }catch{return String(value||'')}
}
