import {useCallback,useEffect,useRef,useState,type CSSProperties} from 'react'
import {play} from '../sound'
import {Art,clamp,night} from './pixel'
import {cover} from './artwork'
import {accents,descriptions,titles,best,buttonSets,type Game,type Action} from './game'
import {Fishing,Runner} from './coast'
import {Hoops,Whack} from './court'
import {Crane,Flip} from './prizes'
import {Siege} from './siege'
import {Boxing,ArmMatch,type Lineup} from './combat'
import {MatchPicker} from './Picker'
import {Quiz} from './Quiz'
import './arcade.css'
import './cabinet.css'

const palette=(id:number)=>({'--tint':accents[id]} as CSSProperties)
export function Gamepad(){
 return <svg className="gamepad" viewBox="0 0 28 18" fill="currentColor" aria-hidden shapeRendering="crispEdges">
  <path fillRule="evenodd" d="M4 0h6v2h8V0h6v2h2v4h2v10h-2v2h-4v-2h-2v-2H8v2H6v2H2v-2H0V6h2V2h2zM6 5v2H3v3h3v3h3v-3h3V7H9V5zm11 4v3h3V9zm4-4v3h3V5z"/>
 </svg>
}
export function Library({index,choose,leave}:{index:number,choose:(id:number)=>void,leave:()=>void}){
 const wrap=useRef<HTMLDivElement>(null)
 const [selected,select]=useState(index)
 useEffect(()=>{
   const parent=wrap.current!
   const cards=Array.from(parent.querySelectorAll<HTMLButtonElement>('.cartridge'))
   const bg=parent.querySelector('canvas')!
   let backdrop=new Art(bg,576,324)
   function fit(){
     const ratio=innerWidth/innerHeight
     backdrop=new Art(bg,Math.round(clamp(ratio*324,260,920)),Math.round(clamp(260/ratio,324,640)))
   }
   fit()
   const thumbs=cards.map(b=>new Art(b.querySelector('canvas')!,184,72))
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   let timer=0
   const draw=()=>{
     if(document.hidden)return
     const t=performance.now()/1000
     night(backdrop,t)
     thumbs.forEach((p,i)=>cover(p,i,t+i*2,innerWidth<innerHeight))
   }
   draw()
   if(!reduced)timer=window.setInterval(draw,1000/15)
   const viewport=()=>{fit();draw()}
   window.addEventListener('resize',viewport)
   function key(e:KeyboardEvent){
     const cols=getComputedStyle(cards[0].parentElement!).gridTemplateColumns.split(' ').length
     const step:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}
     if(!step[e.code])return
     e.preventDefault()
     const k=cards.indexOf(document.activeElement as HTMLButtonElement)
     cards[k<0?index:(k+step[e.code]+cards.length)%cards.length].focus()
   }
   cards[index].focus({preventScroll:true})
   window.addEventListener('keydown',key)
   return ()=>{clearInterval(timer);window.removeEventListener('resize',viewport);window.removeEventListener('keydown',key)}
 },[index])
 return <div ref={wrap} className="arc-library" data-lenis-prevent role="region" aria-label="Pilih minigame">
  <canvas className="arc-night" aria-hidden/>
  <button className="arc-exit" onClick={leave}>‹ Kapal</button>
  <div className="arc-shelf">
   <div className="arc-banner"><Gamepad/><h2>Pilih <span>Minigame</span></h2><Gamepad/></div>
   <div className="arc-games">
    {titles.map((title,id)=>{
      const top=best(id)
      const mark=()=>{if(id!==selected)play('tap',1.36+id*.05);select(id)}
      return <button key={title} className={'cartridge'+(selected===id?' lit':'')} style={palette(id)}
        onPointerMove={e=>{if(e.pointerType==='mouse'&&id!==selected)e.currentTarget.focus({preventScroll:true})}} onFocus={mark}
        aria-label={title} onClick={()=>choose(id)}>
       <div className="arc-illustration"><canvas aria-hidden/>
         <span className="arc-id">{String(id+1).padStart(2,'0')}</span>
         {top?<span className="arc-best">★ {top}</span>:id>=9&&<span className="arc-best fresh">{id===11?'2P':'BARU'}</span>}
       </div>
       <div className="arc-label"><b>{title}</b><span>{descriptions[id]}</span></div>
      </button>
    })}
   </div>
  </div>
 </div>
}

export function createGame(id:number,art:Art,config=0,players?:Lineup):Game{
 switch(id){
   case 1:return new Fishing(art)
   case 2:return new Runner(art)
   case 3:return new Hoops(art)
   case 4:return new Whack(art)
   case 5:return new Flip(art,true)
   case 6:return new Siege(art)
   case 7:return new Crane(art)
   case 8:return new Flip(art,false)
   case 9:return new Boxing(art,config)
   case 11:return new ArmMatch(art,config,players)
   default:throw Error('Unknown cartridge')
 }
}
const keys:Record<string,number>={KeyA:0,ArrowLeft:0,ArrowRight:2,KeyD:2,ArrowUp:3,ArrowDown:4}
function mapKey(id:number,code:string){
 if(id===1&&code==='KeyE')return 1
 if(id===6){
   const dirs:Record<string,number>={KeyA:2,ArrowLeft:2,KeyD:3,ArrowRight:3,KeyW:4,ArrowUp:4,KeyS:5,ArrowDown:5}
   if(code in dirs)return dirs[code]
 }
 if(id===9)return ({KeyA:0,ArrowLeft:0,KeyD:1,ArrowRight:1,KeyJ:2,Space:2,KeyK:3,KeyL:4,KeyS:5,ArrowDown:5,KeyW:6,ArrowUp:6} as Record<string,number>)[code]
 if(id===11&&(code==='Enter'||code==='NumpadEnter'))return 1
 if(code==='Space'||code==='Enter')return id===3||id===7?1:id===4?4:0
 if(id===4&&/^(Digit|Numpad)[1-9]$/.test(code))return +code.slice(-1)-1
 if(id===6&&code==='KeyB')return 1
 if(id===2&&code==='ArrowUp')return 0
 if(id===5){
   if(['KeyA','ArrowLeft','Digit1'].includes(code))return 0
   if(['KeyD','ArrowRight','Digit2'].includes(code))return 1
 }
 if(id===3||id===7)return keys[code]
}
const shortcuts=['','Spasi kail · E ganti kail','Spasi untuk lompat','← → arah · ↑ ↓ tenaga · Spasi tembak','Tombol 1–9','← Bintang · → Bulan','WASD / panah · Spasi tembak · B bom','← → geser · Spasi capit','Tahan Spasi dan lepas','A D langkah · J jab · K hook · L badan · S blok · W elak','','P1 Spasi · P2 Enter']
type Outcome={title:string,summary:string,record:string}
type PlayProps={id:number,back:()=>void,retry:()=>void}
export function Station(props:PlayProps){
 const [config,set]=useState<number|null>(null)
 const [players,selectPlayers]=useState<Lineup>()
 const {id,back}=props
 if(id===10)return <Quiz back={back}/>
 if((id===9||id===11)&&config===null)return <MatchPicker id={id} back={back} start={(n,duo)=>{set(n);selectPlayers(duo)}}/>
 return <Cabinet {...props} players={players} config={config??0} reset={()=>set(null)}/>
}
function Cabinet({id,back,retry,config,reset,players}:PlayProps & {config:number,players?:Lineup,reset:()=>void}){
 const solo=id===11&&config>0
 const touchDuel=id===11&&matchMedia('(pointer:coarse)').matches
 const labels=touchDuel?(solo?['Ketuk P1']:['Ketuk P1','Ketuk P2']):solo?['P1 · Spasi']:buttonSets[id]
 const help=solo?'Spasi atau ketuk P1 · Lawan NPC':shortcuts[id]
 const canvas=useRef<HTMLCanvasElement>(null)
 const game=useRef<Game|null>(null)
 const score=useRef<HTMLSpanElement>(null),status=useRef<HTMLSpanElement>(null),hint=useRef<HTMLDivElement>(null)
 const [result,finish]=useState<Outcome|null>(null),[paused,pause]=useState(false)
 const suspended=useRef(false),actions=useRef<HTMLDivElement>(null)
 const toggle=useCallback((v:boolean)=>{
   game.current?.release()
   actions.current?.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))
   suspended.current=v;pause(v)
 },[])
 useEffect(()=>{
   const cv=canvas.current!
   function size(){
     const ratio=cv.clientWidth/Math.max(cv.clientHeight,1)
     return [Math.round(clamp(320*ratio,300,976)),Math.round(clamp(300/ratio,320,660))] as const
   }
   const p=new Art(cv,...size())
   const g=game.current=createGame(id,p,config,players)
   const observer=new ResizeObserver(()=>{
     const [w,h]=size()
     if(w===g.w&&h===g.h||g.result)return
     const old=g.art
     g.art=new Art(cv,w,h)
     g.rescale(w/old.w,h/old.h)
     if(suspended.current)g.draw(0)
   })
   observer.observe(cv)
   cv.focus({preventScroll:true})
   let frame=0,last=performance.now()
   function update(t:number){
     const dt=Math.min(.05,(t-last)/1000)
     last=t
     if(!suspended.current){
       g.frame(Math.max(dt,.00001))
       if(g instanceof Fishing){
         const button=actions.current?.children[1]
         if(button?.getAttribute('aria-pressed')!==String(g.deep))button?.setAttribute('aria-pressed',String(g.deep))
       }
       const value=g.badge+'  '+g.score
       if(score.current!.textContent!==value)score.current!.textContent=value
       if(status.current!.textContent!==g.status)status.current!.textContent=g.status
       if(hint.current!.textContent!==g.hint)hint.current!.textContent=g.hint
       if(g.result){
         finish({title:g.result,summary:g.summary,record:best(id,g.record)})
         return
       }
     }
     frame=requestAnimationFrame(update)
   }
   frame=requestAnimationFrame(update)
   function keyboard(e:KeyboardEvent){
     if(g.result)return
     const down=e.type==='keydown'
     if(e.code==='KeyP'&&down&&!e.repeat){toggle(!suspended.current);return}
     if(suspended.current)return
     if((e.code==='Enter'||e.code==='Space')&&e.target instanceof HTMLButtonElement)return
     const k=mapKey(id,e.code)
     if(k===undefined)return
     e.preventDefault()
     if(!e.repeat){
       actions.current?.children[k]?.classList.toggle('pressed',down)
       g.press(k,down?'start':'end')
     }
   }
   const blur=()=>{if(!g.result)toggle(true)}
   const visibility=()=>{if(document.hidden)blur()}
   document.addEventListener('visibilitychange',visibility)
   window.addEventListener('blur',blur);window.addEventListener('keydown',keyboard);window.addEventListener('keyup',keyboard)
   return ()=>{
     cancelAnimationFrame(frame)
     observer.disconnect()
     document.removeEventListener('visibilitychange',visibility)
     if(id===8)best(id,g.record)
     game.current=null
     window.removeEventListener('blur',blur);window.removeEventListener('keydown',keyboard);window.removeEventListener('keyup',keyboard)
   }
 },[id,toggle,config,players])
 function pad(i:number){
   const fire=(e:React.PointerEvent<HTMLElement>,a:Action)=>{
     const g=game.current
     if(!g||suspended.current||g.result)return
     if(a==='start'){
       e.preventDefault()
       e.currentTarget.setPointerCapture(e.pointerId)
       canvas.current?.focus({preventScroll:true})
     }
     const b=canvas.current!.getBoundingClientRect()
     g.press(i,a,(e.clientX-b.left)*g.w/b.width,(e.clientY-b.top)*g.h/b.height)
   }
   return {
     onPointerDown:(e:React.PointerEvent<HTMLElement>)=>fire(e,'start'),
     onPointerUp:(e:React.PointerEvent<HTMLElement>)=>fire(e,'end'),
     onPointerCancel:(e:React.PointerEvent<HTMLElement>)=>fire(e,'cancel'),
     onPointerMove:(e:React.PointerEvent<HTMLElement>)=>{if(i===-1)fire(e,'move')},
     onContextMenu:(e:React.MouseEvent)=>e.preventDefault(),
   }
 }
 return <section className="arc-station" data-game={id} style={palette(id)} data-lenis-prevent aria-label={titles[id]}>
   <div className="arc-head" inert={!!result||paused}>
     <button className="arc-exit" onClick={back}>‹ Menu</button>
     <b>{titles[id]}</b>
     <span ref={score}/><span ref={status}/>
     <button onClick={()=>toggle(true)} disabled={!!result||paused}>Jeda</button>
   </div>
   <div className="arc-surface" inert={!!result||paused}>
     <canvas tabIndex={-1} aria-label={titles[id]+' · '+help} ref={canvas} {...pad(-1)}/>
   </div>
   <div className="arc-foot" inert={!!result||paused}>
     <div><div ref={hint} className="arc-hint"/><small>{help}</small></div>
     {buttonSets[id].length>0&&<div className="arc-actions" ref={actions}>{labels.map((label,i)=>
       <button key={label} {...pad(i)} aria-label={label==='◀'?'Kiri':label==='▶'?'Kanan':label==='▲'?'Atas':label==='▼'?'Bawah':label}
        onClick={e=>{if(e.detail===0){game.current?.press(i,'start');game.current?.press(i,'end')}}}>{label}</button>
     )}</div>}
   </div>
   {(result||paused)&&<div className="arc-overlay" role="dialog" aria-label={result?.title??'Jeda'}>
     <div>
       <h2>{result?.title??'Jeda'}</h2>
       <p>{result?.summary??help}</p>
       {result?.record&&<p>★ Rekor {result.record}</p>}
       <button autoFocus onClick={()=>{if(result)retry();else{toggle(false);canvas.current?.focus()}}}>{result?'Main lagi':'Lanjut'}</button>
       {(id===9||id===11)&&<button onClick={reset}>{id===9?'Ganti petinju':'Ganti mode'}</button>}
       <button onClick={back}>Pilih minigame</button>
     </div>
   </div>}
 </section>
}
