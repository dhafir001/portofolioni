import {useEffect,useRef,useState} from 'react'
import {encounter as g, startGame,resetGame,tickGame,punch,cvFile} from './encounter'
import {play} from './sound'
import './quest.css'

export function CVQuest({lock,open,leave,paused}:{lock:(v:boolean)=>void,open:()=>void,leave:()=>void,paused:boolean}){
 const [,redraw]=useState(0)
 const [mode,change]=useState(g.mode)
 const [asked,ask]=useState(false)
 const reload=()=>{change(g.mode);redraw(k=>k+1)}
 const choose=(option:'boxing'|'throw')=>{startGame(option);reload()}
 const again=()=>{resetGame();ask(false);reload()}
 const action=useRef<HTMLButtonElement>(null)
 const running=['boxing','throw','knockout'].includes(mode)
 useEffect(()=>()=>{resetGame()},[])
 useEffect(()=>{
   if(!running)return
   lock(true)
   const esc=(e:KeyboardEvent)=>{
     if(e.key==='Escape'){e.preventDefault();again()}
   }
   window.addEventListener('keydown',esc)
   return ()=>{lock(false);window.removeEventListener('keydown',esc)}
 },[running,lock])
 useEffect(()=>{
   if(!running||paused)return
   if(mode==='boxing')action.current?.focus({preventScroll:true})
   let frame=0,last=performance.now(),old=''
   function loop(now:number){
     const dt=Math.max(0,Math.min(.094,(now-last)/1000))
     last=now
     if(!document.hidden)tickGame(dt)
     const key=[g.mode,g.hp,g.hearts,g.warning,g.combo,g.last,g.age-g.hit<.35,g.age-g.damage<.34,g.age-g.guard<.297,g.age-g.parry<.43,g.splash].join('/')
     if(key!==old){old=key;reload()}
     frame=requestAnimationFrame(loop)
   }
   frame=requestAnimationFrame(loop)
   return ()=>cancelAnimationFrame(frame)
 },[running,paused,mode])
 if(paused)return null
 const hit=g.age-g.hit<.35
 const damaged=g.age-g.damage<.34
 const signal=g.warning?'BALAS SEKARANG!':g.age-g.parry<.43?'KONTER +2':g.age-g.guard<.297?'DITANGKIS!':damaged?'ADUH!':hit?g.combo+'× KOMBO':'Ketuk untuk memukul'
 return <div className={'quest '+mode} data-lenis-prevent={running||undefined}>
   {mode==='secret'&&<>
     <div className="speech">{asked?'Baiklah… jangan disebar, ya!':'Eh, jangan intip CV-ku!'}</div>
     <div className="choices">
       <button onClick={()=>choose('boxing')}>Ajak tinju</button>
       <button onClick={()=>choose('throw')}>Angkat &amp; lempar</button>
       <button className="plain" onClick={()=>{ask(true);play('tap');open()}}>Baca CV langsung</button>
     </div>
   </>}
   {mode==='boxing'&&<>
     <button className="fight-pad" ref={action} aria-label="Pukul atau balas serangan" onClick={punch}/>
     <div className="hp">
       <div>Kamu <b>{'♥'.repeat(g.hearts)}<i>{'♥'.repeat(4-g.hearts)}</i></b></div>
       <div>Dhafir <span><i style={{width:g.hp*12.5+'%'}}/></span></div>
     </div>
     <div key={g.last} className={'signal '+(g.warning?'counter':'')}>{signal}</div>
     <div className="fight-tip">Ketuk saat tanda kuning muncul untuk membalas.</div>
   </>}
   {running&&<button className="quit" onClick={again}>Batal</button>}
   {mode==='knockout'&&<div className="signal counter">K.O.!</div>}
   {mode==='throw'&&g.splash&&<div className="signal counter">BYUR!</div>}
   {mode==='lost'&&<div className="choices">
     <strong>Dhafir menang!</strong>
     <button onClick={()=>choose('boxing')}>Tanding lagi</button>
     <button onClick={again}>Ganti cara</button>
   </div>}
   {mode==='reward'&&<div className="choices">
     <strong>{g.splash?'Byur! Amplopnya jatuh!':'K.O.! '+g.best+'× kombo terbaik'}</strong>
     <button onClick={open}>Buka CV</button>
     <a href={cvFile} download>Unduh PDF</a>
     <button className="plain" onClick={again}>Main lagi</button>
     <button className="plain" onClick={leave}>Ke pelabuhan ›</button>
   </div>}
 </div>
}

export function CVReader(){
 const [zoom,setZoom]=useState(false)
 return <div className="cv-reader">
   <div className="cv-actions">
     <button onClick={()=>setZoom(!zoom)}>{zoom?'Pas di layar':'Perbesar'}</button>
     <a href={cvFile} target="_blank" rel="noreferrer">Buka PDF ↗</a>
     <a href={cvFile} download>Unduh PDF</a>
   </div>
   <div className={'cv-page'+(zoom?' enlarged':'')} tabIndex={0}>
    <img alt="CV M. Dhafir Hawari. Gunakan Buka PDF untuk versi teks dengan tautan kontak." src="./cv-preview.png"/>
   </div>
 </div>
}
