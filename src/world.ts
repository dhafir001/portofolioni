import {encounter} from './encounter'
import {drawActor, drawDrone} from './actor'
import {play,prepareSound,soundtrack,startMusic} from './sound'
import {shot,smooth,windowAt,inWater} from './story'
import {voyage} from './voyage'
import type {createScene} from './scene'

async function effects(host:HTMLElement){
 const {Application,Graphics}=await import('./stage')
 const app=new Application()
 await app.init({preference:'webgl',backgroundAlpha:0,autoStart:false,antialias:false,width:innerWidth,height:innerHeight,resolution:1})
 const g=new Graphics()
 app.stage.addChild(g);host.appendChild(app.canvas)
 const bursts:{x:number,y:number,birth:number}[]=[]
 const tap=(e:PointerEvent)=>{
  if(!(e.target as Element).closest('button,a,input,form,dialog,.fallback-copy'))bursts.push({x:e.clientX,y:e.clientY,birth:performance.now()/1000})
 }
 window.addEventListener('pointerdown',tap)
 return {
   draw(t:number,time:number,w:number,h:number){
     if(app.screen.width!==w||app.screen.height!==h)app.renderer.resize(w,h)
     g.clear()
     const colors=[0xffd356,0xff96bf,0x8fffe9,0xffefe1]
     for(let i=0;i<38;i++){
      const x=((i*.618+t*.015*Math.sin(i)+time*.063)%1+1)%1*w
      const y=((i*.734-t*.045)%1+1)%1*h
      const a=(.45+.45*Math.sin(i+t*2))*(1-windowAt(time,3,3.5,5.6,6))*(1-windowAt(time,24.69,24.84,27.077,27.143))
      g.rect(Math.floor(x),Math.floor(y),3,i%2?3:5).fill({color:colors[i%4],alpha:a})
     }
     function burst(x:number,y:number,p:number,r:number,seed:number){
      if(p>=1||p<0)return
      for(let i=0;i<38;i++){
       const a=i*2.401,radius=r*(1-(1-p)**3)*(.44+.56*(i%4)/3)
       const xx=x+radius*Math.cos(a),yy=y+radius*Math.sin(a)+r*p*p*.79
       g.rect(Math.round(xx),Math.round(yy),4,4).fill({color:colors[(i+seed)%4],alpha:1-p*p})
      }
     }
     while(bursts[0]&&t-bursts[0].birth>1)bursts.shift()
     bursts.forEach(({x,y,birth})=>burst(x,y,(t-birth)*1.5,60,0))
     if(time>30.85&&time<32||time>34.91)for(let i=0;i<4;i++)burst((.14+i*.237)*w,(.15+(i%2)*.13)*h,(t*.55+i*.61)%1.85,h*.125,i)
     app.render()
   },
   dispose(){window.removeEventListener('pointerdown',tap);app.destroy(true,{children:true})}
 }
}
function fallback(host:HTMLElement){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')!
 host.append(canvas)
 const image=new Image();image.src='./portrait.png'
 let prev=''
 return {
  draw(time:number,t:number,dt:number,w:number,h:number,_mx:number,_my:number,_reduced:boolean,jump:number){
   const [,index,angle]=shot(time)
   const img=time<10?'aceh':time<15?'site':time<24?'city':time<31?'space':'orbit'
   const bg='url(./'+img+'.png)'
   if(prev!==img){host.style.backgroundImage=bg;prev=img}
   host.style.backgroundPosition=(50+angle*30)+'% bottom'
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   ctx.clearRect(0,0,w,h);ctx.imageSmoothingEnabled=false
   const zoom=windowAt(time,3,3.6,5.49,6.05)
   const u=Math.min(h*(.3+.73*zoom),w*(.46+1.05*zoom))/74
   const lift=windowAt(time,4.4,5,5.42,5.86),reach=windowAt(time,3.4,3.92,5.42,5.95)
   const pose={time:t,walk:(1-zoom)*.72,phase:index*14,turn:0,reach,spread:9+lift*9-5*windowAt(time,3.93,4.3,4.4,5),raise:lift*8}
   ctx.save()
   ctx.translate(w*(.5+Math.sin(index*2)*.21*(1-zoom)),(h*.79-74*u)*(1-zoom)+h*.09*zoom-jump*25*u)
   ctx.scale(u,u)
   drawActor(ctx,pose)
   if(reach>.4){
    const r=pose.spread
    ctx.fillStyle='#fff5dd';ctx.fillRect(-r,45-pose.raise-r,r*2,r*2)
    if(lift>.2&&image.naturalWidth)ctx.drawImage(image,-r+1,46-pose.raise-r,r*2-2,r*2-2)
    drawActor(ctx,pose,true)
   }else{ctx.translate(21,Math.sin(t*2)*2);drawDrone(ctx,t)}
   ctx.restore()
  },
  dispose(){canvas.remove()}
 }
}

export function startWorld(host:HTMLElement,reduced:boolean,getTime:()=>number){
 const canvas=document.createElement('canvas')
 host.appendChild(canvas)
 let scene:ReturnType<typeof createScene>|ReturnType<typeof fallback>|undefined
 let fx:Awaited<ReturnType<typeof effects>>|undefined
 let frame=0,last=0,lastTime=-1,disposed=false,dirty=true,mx=0,my=0,ax=0,ay=0
 let launch=-1000,visualTime=-1
 const unlock=(e:Event)=>{
   prepareSound()
   if(!(e.target as Element)?.closest?.('[aria-label="Putar musik"],[aria-label="Matikan musik"]'))startMusic()
 }
 startMusic()
 prepareSound()
 const tap=(e:MouseEvent)=>{
  if((e.target as Element)?.closest('.fight-pad,.arc-actions,.cartridge'))return
  if((e.target as Element)?.closest('.lab-tab')||getTime()>25.18&&getTime()<26.96&&(e.target as Element)?.closest('#wall-hit'))play('click')
  else if((e.target as Element)?.closest('button,a'))play('tap')
 }
 window.addEventListener('wheel',unlock,{passive:true})
 window.addEventListener('pointerdown',unlock)
 window.addEventListener('keydown',unlock)
 window.addEventListener('click',tap)
 function jump(e:MouseEvent|KeyboardEvent){
  if(voyage.racing||reduced||performance.now()-launch<960||inWater(getTime())||getTime()>2.9&&getTime()<6)return
  if((e.target as Element)?.closest('button,a,input,textarea,form,dialog,.fallback-copy'))return
  if(e instanceof KeyboardEvent){
    if(e.key!==' '||e.repeat)return
    e.preventDefault()
  }
  launch=performance.now()
  dirty=true
 }
 window.addEventListener('click',jump)
 window.addEventListener('keydown',jump)
 const resize=()=>{dirty=true}
 const pointer=(e:PointerEvent)=>{
   if(!reduced&&e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 }
 window.addEventListener('resize',resize);window.addEventListener('pointermove',pointer)
 function draw(now:number){
   if(disposed||!scene)return
   frame=requestAnimationFrame(draw)
   if(voyage.racing)return
   const desired=getTime()
   const stable=desired===lastTime&&desired===visualTime
   if(!dirty&&stable&&!voyage.age&&encounter.mode==='secret'&&(reduced?now-last<410:now-last<15))return
   const dt=Math.max(.001,Math.min(.1,(now-last)/1000));last=now
   const diff=desired-visualTime
   if(reduced||Math.abs(diff)>.47||Math.abs(diff)<.00022)visualTime=desired
   else visualTime+=diff*(1-Math.exp(-dt*19))
   const time=visualTime
   soundtrack(time,now/1000)
   ax+=(mx-ax)*(1-Math.exp(-dt*6));ay+=(my-ay)*(1-Math.exp(-dt*6))
   const age=(now-launch)/1000
   const jumpTime=Math.min(1,Math.max(0,(age-.134)/.624))
   const bend=windowAt(age,0,.099,.136,.216)+windowAt(age,.696,.786,.809,1)*.8
   scene.draw(time,reduced?0:now/1000,dt,innerWidth,innerHeight,ax,ay,reduced,4*jumpTime*(1-jumpTime),bend)
   fx?.draw(now/1000,time,innerWidth,innerHeight)
   lastTime=desired;dirty=false
   host.classList.add('ready')
 }
 function simple(){
  if(disposed)return
  canvas.remove();host.classList.add('simple');scene=fallback(host);frame=requestAnimationFrame(draw)
 }
 if(canvas.getContext('webgl2',{antialias:false,alpha:false,stencil:true})){
  import('./scene').then(({createScene})=>{
    if(disposed)return
    scene=createScene(canvas)
    frame=requestAnimationFrame(draw)
    if(!reduced)effects(host).then(f=>{if(disposed)f.dispose();else fx=f}).catch(()=>{})
  }).catch(e=>{console.warn('3D unavailable',e);simple()})
 }else simple()
 return ()=>{
   disposed=true;cancelAnimationFrame(frame);fx?.dispose();scene?.dispose();canvas.remove()
   window.removeEventListener('resize',resize);window.removeEventListener('pointermove',pointer)
   window.removeEventListener('click',jump);window.removeEventListener('keydown',jump)
   window.removeEventListener('wheel',unlock)
   window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock);window.removeEventListener('click',tap)
 }
}


