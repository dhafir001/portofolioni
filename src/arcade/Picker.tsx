import {useEffect,useRef,useState,type CSSProperties} from 'react'
import {npcIds,type Lineup} from './combat'
import {play} from '../sound'
import {accents,titles} from './game'
import {roster,portrait,boxer,arena,wrestle} from './fighters'
import {Art} from './pixel'

const modes=['2 Pemain','NPC Santai','NPC Tangguh','NPC Juara']
export function MatchPicker({id,back,start}:{id:number,back:()=>void,start:(n:number,duo?:Lineup)=>void}){
 const [sel,set]=useState(0),ring=useRef<HTMLCanvasElement>(null),group=useRef<HTMLDivElement>(null)
 const boxing=id===9,f=roster[sel]
 const [players,selectPlayers]=useState<Lineup>([0,1])
 const first=sel?0:players[0],second=sel?npcIds[sel]:players[1]
 function cycle(side:number){
   const next:Lineup=[...players]
   do{next[side]=(next[side]+1)%roster.length}while(next[side]===next[1-side])
   play('tap',side?1.35:1.16);selectPlayers(next)
 }
 useEffect(()=>{
   let art:Art,thumbs:Art[]
   const fit=()=>{
     const cv=ring.current!
     art=new Art(cv,Math.max(300,Math.round(cv.clientWidth*161/(cv.clientHeight||161))),161)
     thumbs=Array.from(group.current!.querySelectorAll('canvas')).map(c=>
       new Art(c,Math.max(72,Math.round(c.clientWidth*50/(c.clientHeight||50))),50))
     thumbs.forEach((p,i)=>portrait(p,i,0))
   }
   const observer=new ResizeObserver(fit)
   observer.observe(ring.current!)
   fit()
   const draw=()=>{
     if(document.hidden)return
     const t=performance.now()/1000
     arena(art,t)
     if(boxing){
       portrait(thumbs[sel],sel,t)
       art.oval(art.w/2,145,49,8,'#221331ac')
       art.at(art.w/2-6,145,1.15,()=>boxer(art,sel,t,0,false,0,0,0,Math.max(0,Math.sin(t*3.6))**12,0,84))
     }else art.at(art.w/2,125,1,()=>wrestle(art,Math.sin(t*2)*.55,t,[.5,.7],second,first))
   }
   draw();const timer=setInterval(draw,1000/22)
   return ()=>{observer.disconnect();clearInterval(timer)}
 },[sel,boxing,first,second])
 return <section className="arc-station picker" data-lenis-prevent style={{'--tint':accents[id]} as CSSProperties}>
   <div className="arc-head"><button onClick={back}>‹ Menu</button><b>{titles[id]}</b><span>{boxing?'1P vs NPC':'Lokal'}</span></div>
   <div className="arena-scroll">
    <div className={'pick-wrap '+(boxing?'':'arm-mode')}>
     <div className="pick-banner">{boxing?'Pilih petinju':'Pilih lawan'}</div>
     <div className="preview-ring" style={{'--accent':boxing?f.color:accents[id]} as CSSProperties}>
      <canvas ref={ring} aria-hidden/>
      {boxing?<div><h3>{f.name} <small>“{f.alias}”</small></h3>
       {[f.power,f.speed,f.tank,f.reach].map((v,i)=><div className="stat" key={i}>
        {['Pukulan','Kecepatan','Stamina','Jangkauan'][i]}<i><u style={{width:(i===3?(v-75)/19:v/10)*100+'%'}}/></i>
       </div>)}
      </div>:<div><h3>{modes[sel]}</h3><p>{sel?'P1 memakai Spasi atau tombol kiri. NPC mengetuk dengan ritme yang berubah.':'P1 pakai Spasi, P2 pakai Enter. Di HP, ketuk sisi masing-masing secara bersamaan.'}</p>
       {!sel&&<div className="duo-switch">{players.map((i,j)=><button key={j} onClick={()=>cycle(j)} title={'Ganti karakter P'+(j+1)}>P{j+1} · {roster[i].name} ›</button>)}</div>}
      </div>}
     </div>
     <div className="pick-grid" ref={group}>
      {(boxing?roster.map(v=>v.name):modes).map((name,i)=><button key={name} aria-pressed={i===sel}
       style={{'--accent':boxing?roster[i].color:accents[id]} as CSSProperties} onClick={()=>{play('tap',1.15+i*.03);set(i)}}>
        {boxing&&<canvas aria-hidden/>}{name}
      </button>)}
     </div>
     <div className="pre-fight">
      <p>{boxing?'3 ronde · Jab cepat, hook kuat. Serang badan untuk menguras stamina. Menang lewat KO atau poin.':'Ketuk secepatnya setelah aba-aba. Pemenang dua ronde jadi juara.'}</p>
      <button className="play-now" onClick={()=>{play('leap');start(sel,boxing?undefined:[first,second])}}>{boxing?'Naik ring':'Mulai panco'}  ▶</button>
     </div>
    </div>
   </div>
 </section>
}
