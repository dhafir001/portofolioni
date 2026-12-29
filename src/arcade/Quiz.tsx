import {useState,useEffect,useRef,type CSSProperties} from 'react'
import {drawSet,type Question} from './questions'
import {best} from './game'
import {Art,night,hero} from './pixel'
import {play} from '../sound'

const saved='senja-trivia-level-v1'
const required=(level:number)=>level>10?4:3
const length=(level:number)=>level>13?45:35
function read(){
 try{return Math.max(1,Math.min(21,Number(localStorage.getItem(saved))||1))}catch{return 1}
}
function Sky(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
   const art=new Art(canvas.current!,576,324)
   const frame=()=>{
     if(document.hidden)return
     const t=performance.now()/1000
     night(art,t)
     for(const s of [-1,1]){
       const x=288+224*s
       for(let y=0;y<304;y+=3)art.box(x+(304-y)*(.2*Math.sin(t+s)-.18*s-.18),y,.36*(304-y),3,'#9cceff12')
       hero(art,x,283,2.4,t,-s,false,false,s>0)
     }
   }
   frame();const loop=setInterval(frame,100)
   return ()=>clearInterval(loop)
 },[])
 return <canvas aria-hidden className="arc-night" ref={canvas}/>
}
export function Quiz({back}:{back:()=>void}){
 const [max,setMax]=useState(read),[level,setLevel]=useState(0)
 const [pack,setPack]=useState<Question[]>([]),[idx,index]=useState(0)
 const [answer,setAnswer]=useState(''),[correct,count]=useState(0),[points,score]=useState(0)
 const [remaining,setRemaining]=useState(0),[pause,stop]=useState(false)
 const q=pack[idx],active=level!==0&&!!q,pass=correct>=required(level)
 const lock=useRef(false),tick=useRef(0)
 function begin(n:number){
   setPack(drawSet(n));index(0);setLevel(n);count(0);score(0)
   reset(n);play('leap',1.18)
 }
 function reset(n:number){
   lock.current=false;tick.current=length(n);setRemaining(tick.current);setAnswer('');stop(false)
 }
 function check(value:string){
   if(!active||pause||lock.current)return
   lock.current=true;setAnswer(value)
   if(value===q.answer){
     count(v=>v+1);score(v=>v+100+level*10+Math.ceil(tick.current))
     play('coins',1.7)
   }else play('shut',1.22)
 }
 function next(){
   if(idx===pack.length-1){
     if(pass){
       const n=Math.max(max,level+1)
       setMax(n)
       try{localStorage.setItem(saved,String(n))}catch{}
     }
     best(10,points);play(pass?'medal':'shut')
   }
   index(idx+1);reset(level)
 }
 useEffect(()=>{
   if(!active||answer||pause)return
   let then=performance.now()
   const timer=setInterval(()=>{
     const now=performance.now()
     tick.current=Math.max(0,tick.current-(now-then)/1000);then=now
     setRemaining(tick.current)
     if(!tick.current)check('timeout')
   },92)
   const blur=()=>stop(true)
   function key(e:KeyboardEvent){
     if(e.repeat)return
     if(e.code==='KeyP')blur()
     const i=['KeyA','KeyB','KeyC','KeyD','Digit1','Digit2','Digit3','Digit4'].indexOf(e.code)
     if(i>=0){e.preventDefault();check(q.choices[i%4])}
   }
   window.addEventListener('blur',blur);window.addEventListener('keydown',key)
   return ()=>{clearInterval(timer);window.removeEventListener('blur',blur);window.removeEventListener('keydown',key)}
 },[active,q,pause,answer])
 return <section className="arc-station quiz" data-lenis-prevent style={{'--tint':'#8af9ff'} as CSSProperties}>
  <Sky/>
  <div className="arc-head">
   <button onClick={back}>‹ Menu</button><b>Cerdas Cermat</b>
   {level>0?<button onClick={()=>setLevel(0)}>Level</button>:<span>★ {best(10)||0}</span>}
  </div>
  <div className="arena-scroll">
   {!level?<div className="quiz-box level-map">
    <div className="pick-banner">Pilih level</div>
    <p>5 soal acak tiap level · Lolos dengan 3 jawaban benar, mulai level 11 perlu 4.</p>
    <div className="levels">{Array.from({length:20},(_,i)=><button key={i} disabled={i>=max} className={i+1===max?'current':i+1<max?'done':''} onClick={()=>begin(i+1)}>
     {i+1<max?'★ ':''}{i+1}
    </button>)}</div>
    <button className="play-now" onClick={()=>begin(Math.min(max,20))}>{max===21?'Ulangi final':'Mulai level '+max} ▶</button>
   </div>:q?<div className="quiz-box" key={idx}>
    <div className="quiz-info"><span>Level {level}/20</span><span>Soal {idx+1}/5</span><span>★ {points}</span><button onClick={()=>stop(true)} disabled={!!answer}>Jeda</button></div>
    <div className="clock-rail"><i style={{width:100*remaining/length(level)+'%',background:remaining<7?'#ff6072':'#46e2dd'}}/></div>
    <div className="quiz-info"><span>{q.topic}</span><span>{Math.ceil(remaining)} dtk</span></div>
    <h3>{q.prompt}</h3>
    <div className="answers">{q.choices.map((s,i)=><button key={s} onClick={()=>check(s)} disabled={!!answer||pause}
     className={answer?s===q.answer?'right':s===answer?'wrong':'dim':''}><b>{'ABCD'[i]}</b>{s}</button>)}</div>
    {answer?<div className="feedback" role="status">
      <p><b>{answer===q.answer?'Tepat!':answer==='timeout'?'Waktu habis.':'Belum tepat.'} </b>{q.why}</p>
      <button className="play-now" autoFocus onClick={next}>{idx===4?'Hasil':'Lanjut'} ▶</button>
    </div>:<p className="quiz-tip">Benar {correct} / {required(level)} · Pilih A–D atau ketuk jawaban</p>}
   </div>:<div className="quiz-box">
    <div className="pick-banner">{pass?level===20?'Juara cerdas cermat!':'Level '+level+' tuntas!':'Coba lagi!'}</div>
    <p>{correct} benar dari 5 soal · {points} poin</p>
    {pass&&level<20&&<button className="play-now" onClick={()=>begin(level+1)}>Level {level+1} ▶</button>}
    <button onClick={()=>begin(level)}>Soal baru</button>
    <button onClick={()=>setLevel(0)}>Peta level</button>
   </div>}
  </div>
  {pause&&active&&<div className="arc-overlay" role="dialog"><div><h2>Jeda</h2><button autoFocus onClick={()=>stop(false)}>Lanjut</button></div></div>}
 </section>
}
