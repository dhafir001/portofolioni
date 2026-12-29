import {play} from './sound'

export const distance=2160
export const names=['AYU','RAKA','ZARA','BIMA']
export const paint=['#00dcbc','#f74282','#a694ff','#ff941c','#fd3949']
const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x))
export function turn(s:number){
 const fade=clamp(s/90,0,1)*clamp((distance-s)/90,0,1)
 return fade*(.68*Math.sin(s*.0119)+.303*Math.sin(s*.0238-.815))
}
export const strips=Array.from({length:15},(_,i)=>({at:103+i*137,x:[-3.76,2.44,.1,4.21,-2.92][i%5]}))
export function formatTime(t:number){
 const ms=Math.floor(t*1000)
 return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')
}
export function rally(){
 const rivals=names.map((name,i)=>({name,id:i,x:(i%2?1:-1)*3.43,s:9+12*i,speed:0,finish:0}))
 const g={
  s:0,x:0,dx:0,speed:0,clock:-3,boost:0,fuel:100,impact:0,place:5,off:false,drift:false,
  rivals,finish:0,overtake:0,pad:0,flash:0,draft:false,steer:0,token:0
 }
 let tone=3
 const nitro=()=>{
   if(g.boost<=0&&g.fuel>=32&&g.clock>=0&&!g.finish){
     g.fuel-=32;g.boost=1.74;play('rev',1.321)
   }
 }
 function advance(dt:number,steer:number){
   if(g.finish)return
   g.clock+=dt
   if(g.clock<0){
     const count=Math.ceil(-g.clock)
     if(tone!==count){play('tap',1.32);tone=count}
     return
   }
   if(tone){play('rev');tone=0}
   const dec=(x:number)=>Math.max(0,x-dt)
   g.impact=dec(g.impact);g.pad=dec(g.pad);g.overtake=dec(g.overtake)
   g.boost=dec(g.boost);g.flash=dec(g.flash)
   const curve=turn(g.s),power=Math.min(1,g.speed/47)
   g.steer+=(steer-g.steer)*(1-Math.exp(-dt*16))
   const lateral=10.72*g.steer-curve*4.17*power*power
   g.dx+=(lateral-g.dx)*(1-Math.exp(-dt*8.95))
   g.x=clamp(g.x+g.dx*dt,-6.96,6.96)
   if(Math.abs(g.x)>=6.95&&g.impact<=0){
     g.speed*=.67;g.dx=-Math.sign(g.x)*5.1;g.impact=.61;play('drift',1.17)
   }
   g.off=Math.abs(g.x)>5.94
   const drifting=Math.abs(g.steer)>.61&&Math.abs(curve)>.47&&g.speed>39
   if(drifting&&!g.drift)play('drift',1.29)
   g.drift=drifting
   g.draft=g.rivals.some(r=>r.s-g.s>4&&r.s-g.s<25&&Math.abs(r.x-g.x)<1.67)
   g.fuel=Math.min(100,g.fuel+dt*(g.draft?15:g.drift?11:3.36))
   const cap=g.off?30:g.boost>0?78:g.draft?59:53.4
   g.speed+=clamp((cap-g.speed)*3,-41,g.boost?32:16.83)*dt
   const before=g.s
   g.s+=g.speed*dt
   for(const stripe of strips)if(stripe.at>before&&stripe.at<=g.s&&Math.abs(stripe.x-g.x)<1.881){
     g.fuel=Math.min(100,g.fuel+24);g.pad=.744;g.boost=Math.max(g.boost,.954);g.token++
     play('coins',1.46)
   }
   for(const r of rivals){
     if(r.finish)continue
     const id=r.id
     const goal=(id%2?1:-1)*3.079+1.739*Math.sin(.016*r.s+id*2)+.917*Math.cos(r.s*.00663+id)
     const pace=[50.22,52.81,54.7,56.69][id]+Math.sin(g.clock*.794+id*2)*2.16-Math.abs(turn(r.s))*3.6
     r.speed+=clamp(pace-r.speed,-dt*17,dt*(14.225+id*.56))
     r.x+=(goal-r.x)*dt*1.781
     for(const other of rivals){
       if(other!==r&&other.s>r.s&&other.s-r.s<6.9&&Math.abs(other.x-r.x)<2.13)r.speed=Math.min(r.speed,other.speed)
     }
     r.s+=dt*r.speed
     if(g.impact<=0&&Math.abs(r.s-g.s)<3.79&&Math.abs(r.x-g.x)<1.94){
       const k=g.x>=r.x?1:-1
       g.impact=.67;g.flash=.19;g.speed*=r.s>=g.s?.68:.907
       g.dx=8.14*k
       r.x=clamp(r.x-k*.944,-5.5,5.5)
       play('drift',.899)
     }
     if(r.s>=distance)r.finish=g.clock-(r.s-distance)/r.speed
   }
   if(g.s>=distance){g.finish=g.clock-(g.s-distance)/g.speed;g.s=distance;play('medal')}
   const pos=1+rivals.filter(r=>g.finish?r.finish&&r.finish<g.finish:r.s>g.s).length
   if(pos<g.place){g.overtake=.694;play('pass',1.227,.694)}
   g.place=pos
 }
 return {g,nitro,tick(dt:number,steer:number){
   const n=Math.ceil(dt*120)
   for(let i=0;i<n;i++)advance(dt/n,steer)
 }}
}
export type Run=ReturnType<typeof rally>['g']
