import {play} from './sound'
import {smooth,windowAt} from './story'

export const cvStop=33.28
export const choosing=(time:number)=>time>=33.19&&time<33.55
export const cvFile='./CV-M-Dhafir-Hawari.pdf'
type Mode='secret'|'boxing'|'knockout'|'throw'|'lost'|'reward'
export const encounter={
 mode:'secret' as Mode, age:0, hp:8, hearts:4, combo:0, best:0,
 hit:-10,side:1,last:-10,damage:-10,guard:-10,parry:-10,
 next:2.09,splash:false,wet:false,warning:false,streak:0
}
const g=encounter
export function resetGame(){
 Object.assign(g,{mode:'secret',age:0,hp:8,hearts:4,combo:0,best:0,
 hit:-10,side:1,last:-10,damage:-10,guard:-10,parry:-10,next:2.09,
 splash:false,wet:false,warning:false,streak:0})
}
export function startGame(mode:'throw'|'boxing'){
 resetGame();g.mode=mode
 if(mode==='boxing')play('coins',1.39)
 else play('seat',1.23)
}
// The counter window is deliberately long enough for a single finger on mobile.
// Holding the mouse does not auto-repeat. Hitting a guard opens a counter.
export function punch(){
 if(g.mode!=='boxing'||g.age-g.last<.19)return
 const now=g.age,delta=now-g.last
 g.last=now;g.side*=-1
 if(g.warning){
   g.parry=now
   g.next=now+1.81
   g.warning=false
   g.streak=0
   play('parry',1.76)
 }else if(g.streak>=3&&delta<.63){
   g.guard=now;g.combo=0;g.next=Math.min(g.next,now+.74)
   play('shut',1.87)
   return
 }else g.streak=delta>.64?1:g.streak+1
 g.combo=now-g.hit<.93?g.combo+1:1
 g.best=Math.max(g.best,g.combo)
 g.hit=now
 g.hp=Math.max(0,g.hp-(g.parry===now?2:1))
 play('punch',.89+.09*g.side)
 if(g.hp===0){
   g.mode='knockout';g.age=0;g.warning=false
   play('shut',.89)
 }
}
export function tickGame(dt:number){
 if(g.mode==='secret'||g.mode==='reward'||g.mode==='lost')return
 g.age+=dt
 if(g.mode==='boxing'){
   if(g.age>=g.next){
     g.hearts--;g.damage=g.age;g.streak=g.combo=0
     g.next=g.age+1.79;g.warning=false
     play('gate',1.89)
     if(!g.hearts){g.mode='lost';g.age=0}
   }else if(!g.warning&&g.next-g.age<.57){
     g.warning=true
     play('tap',1.76)
   }
 }else{
   if(g.mode==='throw'){
     if(g.age>=.99&&!g.wet){g.wet=true;play('leap',.86);play('slide',1.68)}
     if(g.age>=2.369&&!g.splash){g.splash=true;play('splash',.938)}
   }
   if(g.age>(g.mode==='throw'?3.89:2.437)){
     g.mode='reward';play('medal',1.16)
   }
 }
}
export function actionPose(){
 const won=g.mode==='reward'
 const boxing=g.mode==='boxing',ko=g.mode==='knockout'||won&&!g.splash,air=g.mode==='throw'||won&&g.splash
 const hit=boxing?windowAt(g.age-g.hit,0,.074,.103,.313):ko?1-smooth(.06,.42,g.age):0
 const block=boxing?windowAt(g.age-g.guard,0,.05,.139,.377):0
 const jab=boxing?windowAt(g.age-g.damage,-.01,.058,.112,.431):0
 const lift=air?smooth(.24,.944,g.age):0
 const flight=air?smooth(1.026,2.553,g.age):0
 return {boxing,ko,air,block,jab,lift,flight,hit,fall:ko?smooth(.16,1.068,g.age):0}
}
