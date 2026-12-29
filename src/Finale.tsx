import {useCallback,useEffect,useRef,useState} from 'react'
import {rally,distance,formatTime} from './race'
import {speedway} from './speedway'
import {arcadeMusic,startMusic,raceMusic,motor,play,prepareSound} from './sound'
import {voyage} from './voyage'
import './finale.css'
import {Gamepad,Library,Station} from './arcade/Arcade'

type Props={lock:(v:boolean)=>void,open:()=>void,paused:boolean}
export function Finale({lock,open,paused}:Props){
 const [stage,show]=useState<'ship'|'menu'|'sail'|'race'|'play'>('ship')
 const [run,again]=useState(0)
 const [game,select]=useState(0)
 const busy=stage!=='ship'
 const leave=useCallback(()=>{show('ship')},[])
 const library=useCallback(()=>{show('menu')},[])
 useEffect(()=>{
   if(!busy)return
   lock(true)
   return ()=>{
     voyage.age=0;voyage.racing=false;raceMusic(false);arcadeMusic(-1);lock(false)
   }
 },[busy,lock])
 useEffect(()=>{
   if(!busy)return
   const escape=(e:KeyboardEvent)=>{
     if(e.key==='Escape'&&!e.repeat){
       e.preventDefault()
       if(stage==='menu')leave()
       else library()
     }
   }
   if(stage!=='sail'&&stage!=='race'){
     voyage.age=0
     voyage.racing=true
     arcadeMusic(stage==='menu'?0:game)
   }else if(stage==='sail'){
     voyage.racing=false;arcadeMusic(-1)
   }
   window.addEventListener('keydown',escape)
   return ()=>window.removeEventListener('keydown',escape)
 },[busy,game,stage,leave,library])
 useEffect(()=>{
   if(stage!=='sail')return
   play('horn',1.107)
   let frame=0,last=performance.now()
   const travel=(now:number)=>{
     if(!document.hidden)voyage.age+=Math.min(.084,(now-last)/1000)
     last=now
     if(voyage.age>4.86){voyage.racing=true;show('race');return}
     frame=requestAnimationFrame(travel)
   }
   frame=requestAnimationFrame(travel)
   return ()=>cancelAnimationFrame(frame)
 },[stage])
 if(paused)return null
 const replay=()=>again(n=>n+1)
 if(stage==='menu')return <Library index={game} leave={leave} choose={id=>{
   play('tap',1.23);select(id);show(id===0?'sail':'play')
 }}/>
 if(stage==='play')return <Station key={run} id={game} back={library} retry={replay}/>
 if(stage==='race')return <Race key={run} replay={replay} exit={leave} menu={library}/>
 if(stage==='sail')return <div className="departure"><button onClick={library}>Batal</button></div>
 return <div className="invitation">
  <button onClick={()=>{prepareSound();startMusic();play('leap',1.12);library()}}><Gamepad/> Cobain Minigame</button>
  <button onClick={open}>Kontak</button>
 </div>
}

function Race({replay,exit,menu}:{replay:()=>void,exit:()=>void,menu:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),dash=useRef<HTMLDivElement>(null)
 const controls=useRef({left:false,right:false,pause:false,boost:()=>{}})
 const [result,finish]=useState<{place:number,time:number,best:number}|null>(null)
 const [paused,pause]=useState(false),[start,grid]=useState(true)
 const toggle=useCallback((next:boolean)=>{
   controls.current.pause=next;pause(next)
   raceMusic(!next)
 },[])
 useEffect(()=>{
   const race=rally(),g=race.g,draw=speedway(canvas.current!)
   const keys=controls.current
   keys.boost=race.nitro
   const hud=dash.current!.parentElement!
   const value=(s:string)=>hud.querySelector<HTMLElement>(s)!
   const rank=value('.rank'),speed=value('.speed'),clock=value('.clock'),bar=value('.fuel>i'),progress=value('.lap>i')
   let frame=0,last=performance.now()
   raceMusic(true)
   function loop(now:number){
     const dt=Math.min(.089,Math.max(0,(now-last)/1000));last=now
     if(!keys.pause){
       race.tick(dt,+keys.right-+keys.left)
       draw(g,innerWidth,innerHeight)
       if(g.clock>=0)grid(false)
       rank.textContent=String(g.place);speed.textContent=String(Math.round(g.speed*3.6))
       clock.textContent=formatTime(Math.max(g.clock,0))
       bar.style.width=g.fuel+'%';bar.style.backgroundColor=g.fuel>=32?'#6cfff1':'#ee5d6e'
       progress.style.width=g.s/distance*100+'%'
       motor(g.speed/78,g.boost>0)
       if(g.finish){
         let best=g.finish
         try{
           const prev=Number(localStorage.getItem('senja-gp-v1'))
           if(prev>0)best=Math.min(prev,best)
           localStorage.setItem('senja-gp-v1',String(best))
         }catch{/* private browsing */}
         raceMusic(false);finish({place:g.place,time:g.finish,best});return
       }
     }
     frame=requestAnimationFrame(loop)
   }
   const key=(e:KeyboardEvent)=>{
     const down=e.type==='keydown'
     if(g.finish)return
     if(['ArrowLeft','KeyA'].includes(e.code))keys.left=down
     else if(['ArrowRight','KeyD'].includes(e.code))keys.right=down
     else if(e.code==='Space'){if(down&&!e.repeat&&!keys.pause)race.nitro()}
     else if(e.code==='KeyP'){if(down&&!e.repeat)toggle(!keys.pause)}
     else return
     e.preventDefault()
   }
   const blur=()=>{keys.left=keys.right=false;if(!g.finish)toggle(true)}
   window.addEventListener('keydown',key);window.addEventListener('keyup',key)
   window.addEventListener('blur',blur)
   frame=requestAnimationFrame(loop)
   return ()=>{
     window.removeEventListener('keydown',key);window.removeEventListener('keyup',key)
     window.removeEventListener('blur',blur)
     cancelAnimationFrame(frame);raceMusic(false)
   }
 },[toggle])
 const steer=(key:'left'|'right')=>({
   onPointerDown:(e:React.PointerEvent<HTMLButtonElement>)=>{e.currentTarget.setPointerCapture(e.pointerId);controls.current[key]=true},
   onLostPointerCapture:()=>{controls.current[key]=false},
   onPointerCancel:()=>{controls.current[key]=false},
   onPointerUp:()=>{controls.current[key]=false}
 })
 return <section className="race" role="region" aria-label="Balap mobil Sirkuit Senja" data-lenis-prevent>
   <canvas ref={canvas}/>
   <div ref={dash} className="dash">
     <div><span>POSISI</span><b className="rank">5</b>/5</div>
     <div><span>SIRKUIT SENJA</span><b className="clock">0:00.000</b></div>
     <div><b className="speed">0</b> KM/J</div>
     <div className="lap"><i/></div>
   </div>
   {!result&&!paused&&<>
    <button className="pit" onClick={()=>toggle(true)}>Jeda</button>
    {start&&<div className="grid-tip">Gas otomatis · Tahan ◀ ▶ untuk setir<br/>Spasi atau ketuk NITRO untuk melesat</div>}
    <div className="pedals">
     <button aria-label="Belok kiri" {...steer('left')}>◀</button>
     <button aria-label="Belok kanan" {...steer('right')}>▶</button>
     <button className="nitro" onPointerDown={()=>controls.current.boost()} onClick={e=>{if(e.detail===0)controls.current.boost()}}>NITRO</button>
    </div>
   </>}
   <div className="fuel"><i/></div>
   {(result||paused)&&<div className="podium">
     <div>
       <span>SIRKUIT SENJA · 2,16 KM</span>
       <strong>{result?result.place===1?'Juara pertama!':'Finis #'+result.place:'Jeda'}</strong>
       {result?<p>Waktu {formatTime(result.time)}<br/>Rekor {formatTime(result.best)}</p>:<p>Tahan ← → atau A D untuk setir.<br/>Lewati jalur biru untuk mengisi nitro.</p>}
       <button onClick={result?replay:()=>toggle(false)}>{result?'Balap lagi':'Lanjut'}</button>
       <button onClick={menu}>Pilih minigame</button>
       <button onClick={exit}>Kembali ke kapal</button>
     </div>
   </div>}
 </section>
}
