import {lazy,Suspense,useState, useEffect, useRef, useCallback, type MouseEvent} from 'react'
import {createRoot} from 'react-dom/client'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource/jersey-10/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import 'lenis/dist/lenis.css'
import './style.css'
import {bindScore,setSound,startMusic,stopMusic} from './sound'
import {projects, sections, skills, certs} from './content'
import {CVQuest,CVReader} from './CVQuest'
import {choosing,cvStop} from './encounter'
import {startWorld} from './world'
import {beats,chapters,labPages,length,seekPoints,smooth,pace,remap,beatAt,swimRanges} from './story'

const Finale=lazy(()=>import('./Finale').then(module=>({default:module.Finale})))
gsap.registerPlugin(ScrollTrigger)
// Both tour playback and hand scrolling advance in seconds of the same scene.
function walkFor(cursor:number,seconds:number){
 return Math.max(0,Math.min(length,cursor+seconds*pace(cursor)))
}
const email = 'mdhafirhawari@gmail.com'
const github = 'github.com/x90d-dev'
const locationName = 'Peureulak, Aceh Timur, Indonesia'
const icons = {
 note:['000011111','000011111','000010001','000010001','000010001','000010111','001110111','011110000','011100000'],
 letter:['000000000000','111111111111','110000000011','101000000101','100100001001','100011110001','100000000001','100000000001','111111111111'],
 phone:['011100000','111100000','111000000','011000000','011100000','001110000','000111011','000011111','000001111'],
 code:['000010000','001010100','010010010','100010001','010100010','001100100','000100000'],
 play:['11000000','11110000','11111100','11111111','11111111','11111100','11110000','11000000'],
 pause:['11100111','11100111','11100111','11100111','11100111','11100111','11100111','11100111'],
 pin:['00111100','01111110','11100111','11000011','11100111','01111110','00111100','00011000','00011000'],
 mute:['00001000000','00011000000','00111010001','11111001010','11111000100','11111001010','00111010001','00011000000','00001000000'],
 sound:['00001000100','00011000010','00111010001','11111001001','11111001001','11111001001','00111010001','00011000010','00001000100'],
 arrow:['1100000011','0011001100','0000110000','0000000000','1100000011','0011001100','0000110000'],
 menu:['1111111111','0000000000','0000000000','1111111111','0000000000','0000000000','1111111111'],
 close:['1000001','0100010','0010100','0001000','0010100','0100010','1000001'],
 star:['0001000','0001000','0011100','1111111','0011100','0001000','0001000'],
}
function Icon({name}:{name:keyof typeof icons}){
 const rows=icons[name]
 return <span aria-hidden className={'icon '+name} style={{gridTemplateColumns:'repeat('+rows[0].length+',1fr)'}}>{rows.join('').split('').map((p,i)=><i key={i} style={{opacity:+p}}/>)}</span>
}

function SoundEffects(){
 const [on,toggle]=useState(true)
 const title=on?'Matikan efek suara':'Aktifkan efek suara'
 return <button className="control" title={title} aria-label={title} aria-pressed={on} onClick={()=>{setSound(!on);toggle(!on)}}><Icon name={on?'sound':'mute'}/></button>
}
function Music(){
 const [on,toggle]=useState(false)
 const audio=useRef<HTMLAudioElement>(null)
 const theme=useRef<HTMLAudioElement>(null)
 const drive=useRef<HTMLAudioElement>(null)
 useEffect(()=>{
  bindScore([audio.current!,theme.current!,drive.current!])
  return ()=>bindScore([])
 },[])
 return <><audio loop preload="none" ref={audio} src="./senja.mp3" onPlay={()=>toggle(true)} onPause={()=>toggle(false)}/>
 <audio loop preload="none" ref={theme} src="./premiere.mp3"/>
 <audio loop preload="none" ref={drive} src="./senja-rush.mp3"/>
 <button className="control" aria-label={on?'Matikan musik':'Putar musik'} aria-pressed={on} title={on?'Matikan musik':'Putar musik'} onClick={()=>{
   if(audio.current!.paused)startMusic(true)
   else stopMusic()
 }}><Icon name="note"/></button></>
}

function Contact(){
 return <div className="address">
   <p>Terbuka untuk peluang karier di bidang Teknik Sipil, K3, Teknologi Digital, maupun kolaborasi proyek.</p>
   <div className="contacts">
     <a href={'mailto:'+email}><Icon name="letter"/><span><strong>Email</strong>{email}</span><b>↗</b></a>
     <a href="https://wa.me/6285371706933" target="_blank" rel="noreferrer"><Icon name="phone"/><span><strong>WhatsApp</strong>+62 853-7170-6933</span><b>↗</b></a>
     <a href={'https://'+github} target="_blank" rel="noreferrer"><Icon name="code"/><span><strong>GitHub</strong>{github}</span><b>↗</b></a>
   </div>
   <footer><span><Icon name="pin"/>{locationName}</span><span>© 2026 M. Dhafir Hawari</span></footer>
 </div>
}
function App(){
 const world=useRef<HTMLDivElement>(null)
 const smoothScroll=useRef<Lenis|null>(null)
 const position=useRef(0)
 const pendingWalk=useRef(0)
 const [index,changeIndex]=useState(-1)
 const [active,choose]=useState(0)
 const [inHouse,enterHouse]=useState(false)
 const [graduating,setGraduating]=useState(false)
 const [surveying,setSurveying]=useState(false)
 const [quest,setQuest]=useState(false)
 const [aboard,setAboard]=useState(false)
 const [busy,setBusy]=useState(false)
 const locked=useRef(false)
 const lock=useCallback((v:boolean)=>{
   locked.current=v;setBusy(v)
   if(v){setTour(false);smoothScroll.current?.stop()}
   else smoothScroll.current?.start()
 },[])
 const [started,setStarted]=useState(false)
 const [menu,setMenu]=useState(false)
 const [tour,setTour]=useState(false)
 const tourEnd=useRef<number|null>(null)
 const [modal,setModal]=useState<'contact'|'gallery'|'photo'|'detail'|'cv'|null>(null)
 const [slide,setSlide]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const [portrait,setPortrait]=useState(false)
 const entry=beats[index]
 const project=entry?.project===undefined?null:projects[entry.project]
 const images=project?.images
 function seek(destination:number,duration?:number){
   pendingWalk.current=0
   setTour(false)
   setMenu(false)
   const limit=document.documentElement.scrollHeight-innerHeight
   const delta=Math.abs(destination-position.current)
   smoothScroll.current?.scrollTo(limit*remap(destination,true),{
     duration:duration??Math.min(3,.78+delta*.68),
     immediate:matchMedia('(prefers-reduced-motion: reduce)').matches,
     easing:p=>p*p*(3-2*p)
   })
 }
 function navigate(e:MouseEvent<HTMLAnchorElement>,id:string,t:number){
   if(e.metaKey||e.ctrlKey||e.shiftKey)return
   e.preventDefault()
   if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
   if(id==='cv'){beginVisit('cv',chapters[5]);return}
   if(id==='skills'){beginVisit('skills',chapters[4]);return}
   if(id==='projects'){beginScreening(false);return}
   if(id==='experience'){beginVisit('experience',11.014);return}
   if(id==='contact'){beginVisit('contact',34.49);return}
   seek(t,id==='about'&&position.current<2?8:undefined)
 }
 function beginVisit(destination:'wisuda'|'survei'|'stadion'|'skills'|'experience'|'cv'|'contact',from?:number){
   const lenis=smoothScroll.current!
   const end=destination==='contact'?length:destination==='cv'?cvStop:destination==='skills'?26.873:destination==='wisuda'?8.104:destination==='survei'?11.819:13.45
   if(from!==undefined&&location.hash!=='#'+destination)history.pushState(null,'','#'+destination)
   setMenu(false)
   startMusic()
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){seek(destination==='skills'?25.45:destination==='experience'?11.819:end);return}
   if(from!==undefined){
     lenis.scrollTo(lenis.limit*remap(from,true),{immediate:true})
     position.current=from
   }
   if(!tour){
     tourEnd.current=end
     setTour(true)
   }
 }
 function beginScreening(fromCounter:boolean){
   const lenis=smoothScroll.current!
   startMusic()
   setMenu(false)
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){seek(16.22);return}
   if(!fromCounter){
     lenis.scrollTo(lenis.limit*remap(14.34,true),{immediate:true})
     position.current=14.34
   }
   if(!tour){
     tourEnd.current=23.31
     setTour(true)
   }
 }
 function step(dir:number){
   const t=position.current
   const list=[...seekPoints,3.89,4.31,5.22,7.114,7.438,7.595,7.773,7.902,11.051,11.167,11.33,11.505,12.26,12.469,12.958,13.112,14.427,chapters[4],24.908,25.071,27.181,32.16,cvStop].sort((a,b)=>a-b)
   const current=beats.find(b=>b.at<=t&&t<b.end)
   const target=dir>0?list.find(p=>p>(current?.end??t+.08)):list.reverse().find(p=>p<(current?.at??t-.08))
   const throughWater=target!==undefined&&swimRanges.some(([a,b])=>Math.min(t,target)<b&&Math.max(t,target)>a)
   const entrance=target!==undefined&&Math.min(t,target)<27.37&&Math.max(t,target)>28
   const across=target!==undefined&&Math.min(t,target)<30.1&&Math.max(t,target)>30.6
   const movie=target!==undefined&&Math.min(t,target)<15.89&&Math.max(t,target)>=16
   const leaveMovie=target!==undefined&&Math.min(t,target)<23.62&&Math.max(t,target)>24.4
   if(target!==undefined&&!throughWater&&Math.min(t,target)<11.907&&Math.max(t,target)>11.01){
     seek(target,Math.min(9,Math.max(3,Math.abs(t-target)*26)));return
   }
   if(target!==undefined&&Math.min(t,target)<8.6&&Math.max(t,target)>6.94){
     seek(target,Math.min(7,Math.max(2.65,Math.abs(t-target)*16)));return
   }
   if(target!==undefined&&Math.min(t,target)<14&&Math.max(t,target)>12.08){
     seek(target,Math.min(7,Math.max(2.4,Math.abs(t-target)*13)));return
   }
   if(target!==undefined&&Math.min(t,target)>=24.5&&Math.max(t,target)<=27.42){
     const leaving=Math.min(t,target)<27.17&&Math.max(t,target)>=27.17
     const approach=Math.min(t,target)<25.19
     seek(target,leaving?7.2:approach?Math.min(6.2,Math.max(2.4,Math.abs(t-target)*16)):Math.max(t,target)>27.19?5.6:.88)
     return
   }
   if(target!==undefined&&Math.min(t,target)>=32&&Math.max(t,target)>32.4){seek(target,Math.max(t,target)>34?8.7:7.24);return}
   if(movie&&dir===1&&!tour){seek(16.22,9.6);return}
   seek(target??(dir>0?length:0),across?13:throughWater?8.2:entrance||movie||leaveMovie?7:undefined)
 }
 function enlarge(){
   if(!images)return
   setTour(false)
   setSlide(entry.slide??0);setModal('gallery')
 }
 function openWall(){
   if(images){enlarge();return}
   setTour(false)
   if(project?.href){window.open('https://'+project.href,'_blank','noopener,noreferrer');return}
   setModal(portrait?'photo':index===beats.length-1?'contact':'detail')
 }
 function changeSlide(d:number){
   if(images)setSlide(i=>(i+images.length+d)%images.length)
 }
 useEffect(()=>{
   if(tour||menu||modal||matchMedia('(prefers-reduced-motion: reduce)').matches)return
   let timer=0,touchStart=0
   // Let go while moving forward to finish a dive. Reversing the wheel keeps manual control.
   function schedule(forward:boolean){
     clearTimeout(timer)
     if(forward)timer=window.setTimeout(()=>{
       const at=position.current
       const crossing=swimRanges.find(([a,b])=>at>a+.04&&at<b-.012)
       if(crossing){
        tourEnd.current=crossing[1]+.025
        setTour(true)
       }
     },450)
   }
   const wheel=(e:WheelEvent)=>schedule(e.deltaY>0)
   const touch=()=>{clearTimeout(timer);touchStart=position.current}
   const release=()=>schedule(position.current>touchStart)
   const cancel=()=>clearTimeout(timer)
   window.addEventListener('wheel',wheel,{passive:true})
   window.addEventListener('touchstart',touch,{passive:true})
   window.addEventListener('touchend',release)
   window.addEventListener('keydown',cancel)
   window.addEventListener('pointerdown',cancel)
   return ()=>{
    cancel()
    window.removeEventListener('wheel',wheel)
    window.removeEventListener('touchstart',touch)
    window.removeEventListener('touchend',release)
    window.removeEventListener('keydown',cancel)
    window.removeEventListener('pointerdown',cancel)
   }
 },[tour,menu,modal])
 useEffect(()=>{
   if(!tour)return
   pendingWalk.current=0
   const lenis=smoothScroll.current!
   let cursor=position.current>length-.04?0:position.current
   const destination=tourEnd.current??(cursor<cvStop-.01?cvStop:length)
   tourEnd.current=null
   const stop=()=>setTour(false)
   let last=performance.now()
   function advance(){
     if(pendingWalk.current){stop();return}
     const now=performance.now(),dt=Math.min(100,now-last)/1000
     last=now
     cursor=Math.min(destination,walkFor(cursor,dt))
     lenis.scrollTo(lenis.limit*remap(cursor,true),{immediate:true})
     if(cursor>=destination)stop()
   }
   gsap.ticker.add(advance)
   window.addEventListener('wheel',stop,{passive:true})
   window.addEventListener('touchmove',stop,{passive:true})
   window.addEventListener('keydown',stop)
   return ()=>{
     gsap.ticker.remove(advance)
     window.removeEventListener('wheel',stop)
     window.removeEventListener('touchmove',stop)
     window.removeEventListener('keydown',stop)
   }
 },[tour])
 useEffect(()=>{
   if(!modal)return
   dialog.current?.showModal()
   smoothScroll.current?.stop()
   return ()=>{dialog.current?.close();smoothScroll.current?.start()}
 },[modal])
 useEffect(()=>{
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   let cursor=0,last=0
   const cancelWalk=()=>{pendingWalk.current=0}
   function walk(delta:number){
     // Keep fractional progress between frames even if scrollY rounds to a pixel.
     if(!pendingWalk.current){cursor=position.current;last=performance.now()}
     const dir=Math.sign(delta)
     // Don't make the player wait for a long scroll or flick to unwind.
     const remaining=Math.max(0,dir*pendingWalk.current)
     pendingWalk.current=dir*Math.min(.32,remaining+Math.abs(delta)/300)
   }
   const nested=(e:Event)=>e.target instanceof Element&&!!e.target.closest('dialog,nav,[data-lenis-prevent]')
   const lenis:Lenis=new Lenis({
     smoothWheel:!reduced,anchors:false,prevent:n=>n.matches('dialog,nav'),
     virtualScroll:({deltaY,event})=>{
       if(reduced||lenis.isStopped||nested(event)||event.ctrlKey||event.defaultPrevented)return true
       if(event.type!=='wheel'&&event.type!=='touchmove')return false
       if('touches' in event&&event.touches.length!==1)return false
       if(!deltaY||!event.cancelable)return false
       event.preventDefault()
       walk(deltaY)
       return false
     }
   })
   smoothScroll.current=lenis
   const tick=(time:number)=>{
     if(lenis.isStopped||document.hidden)cancelWalk()
     if(pendingWalk.current){
       const now=performance.now()
       const seconds=Math.sign(pendingWalk.current)*Math.min(Math.abs(pendingWalk.current),.1,(now-last)/1000)
       last=now
       pendingWalk.current-=seconds
       cursor=walkFor(cursor,seconds)
       lenis.scrollTo(lenis.limit*remap(cursor,true),{immediate:true})
       if(cursor===0||cursor===length)cancelWalk()
     }
     lenis.raf(time*1000)
   }
   window.addEventListener('pointerdown',cancelWalk)
   document.addEventListener('visibilitychange',cancelWalk)
   gsap.ticker.add(tick);lenis.on('scroll',ScrollTrigger.update)
   const intro=document.getElementById('intro')!,cue=document.getElementById('cue')!
   let onDeck=false,inRoom=false,old=-1,section=0,playing=false,photo=false,indoors=false,ceremony=false,school=false
   function sync(){
    const t=position.current=remap(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
    const current=beatAt(t)
    if(photo!==(t>4.94&&t<5.48)){photo=t>4.94&&t<5.48;setPortrait(photo)}
    if(indoors!==(t>=27.4&&t<30.8)){indoors=t>=27.4&&t<30.8;enterHouse(indoors)}
    if(ceremony!==(t>=7.26&&t<8.5)){ceremony=t>=7.26&&t<8.5;setGraduating(ceremony)}
    if(school!==(t>=9.9&&t<12.008)){school=t>=9.9&&t<12.008;setSurveying(school)}
    if(inRoom!==choosing(t)){inRoom=choosing(t);setQuest(inRoom)}
    if(onDeck!==(t>=35.266)){onDeck=t>=35.266;setAboard(onDeck)}
    const area=[0,1.95,9.9,14.18,24.4,31.94,34.47].filter(f=>t>=f).length-1
    if(old!==current){changeIndex(current);old=current}
    if(section!==area){choose(area);section=area}
    if(playing!==(t>.36)){playing=t>.36;setStarted(playing)}
    intro.style.opacity=String(1-smooth(.06,.49,t))
    intro.style.transform='translateY('+(-smooth(0,.49,t)*38)+'px)'
    cue.style.opacity=String(1-smooth(0,.35,t))
    cue.style.visibility=t>.35?'hidden':'visible'
    document.documentElement.style.setProperty('--journey',String(t/length))
   }
   // SVH changes on rotation. Preserve the world position instead of keeping
   // the old pixel scroll offset, including when the minigame locks scrolling.
   let limit=document.documentElement.scrollHeight-innerHeight
   function preservePosition(){
     const height=document.documentElement.scrollHeight-innerHeight
     if(height===limit)return
     const progress=remap(position.current,true)
     limit=height
     lenis.resize()
     lenis.scrollTo(progress*height,{immediate:true,force:true})
     sync()
   }
   window.addEventListener('resize',preservePosition)
   const trigger=ScrollTrigger.create({start:0,end:'max',onUpdate:sync,onRefresh:sync})
   sync()
   const dispose=startWorld(world.current!,reduced,()=>position.current)
   const jump=()=>{
     cancelWalk()
     if(locked.current){lock(false);setQuest(false);setAboard(false);onDeck=false}
     setTour(false)
     setMenu(false)
     if(location.hash==='#kapal'){
       lenis.scrollTo(remap(reduced?length:34.502,true)*lenis.limit,{immediate:true})
       return
     }
     if(location.hash==='#penghargaan'||location.hash==='#teluk'){
       const dest=location.hash==='#teluk'?9.295:reduced||world.current?.classList.contains('simple')?28.35:27.47
       lenis.scrollTo(remap(dest,true)*lenis.limit,{immediate:true})
       return
     }
     if(location.hash==='#cv'){
       lenis.scrollTo(remap(reduced||world.current?.classList.contains('simple')?cvStop:chapters[5],true)*lenis.limit,{immediate:true})
       return
     }
     if(location.hash==='#lab'||location.hash==='#skills'){
       const dest=reduced||world.current?.classList.contains('simple')?25.45:chapters[4]
       lenis.scrollTo(remap(dest,true)*(document.documentElement.scrollHeight-innerHeight),{immediate:true})
       return
     }
     if(location.hash==='#stadion'||location.hash==='#wisuda'||location.hash==='#survei'){
       const dest=location.hash==='#survei'?(reduced?11.819:11.05):location.hash==='#wisuda'?(reduced?8.104:7.114):(reduced?13.45:12.251)
       lenis.scrollTo(remap(dest,true)*(document.documentElement.scrollHeight-innerHeight),{immediate:true})
       return
     }
     const i=sections.findIndex(([id])=>id===(location.hash.slice(1)||'home'))
     if(i>=0)lenis.scrollTo(remap(chapters[i],true)*(document.documentElement.scrollHeight-innerHeight),{immediate:true})
   }
   if(location.hash)requestAnimationFrame(jump)
   function key(e:KeyboardEvent){
    if(dialog.current?.open||locked.current)return
    if(!reduced&&!nested(e)&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.defaultPrevented){
     if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key)){
       e.preventDefault()
       walk(e.key.endsWith('Down')?96:-96)
       return
     }
     if(e.key==='Home'||e.key==='End')cancelWalk()
    }
    if(e.key==='Escape')setMenu(false)
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();step(e.key==='ArrowRight'?1:-1)
    }
   }
   window.addEventListener('keydown',key);window.addEventListener('popstate',jump)
   return ()=>{
     window.removeEventListener('pointerdown',cancelWalk)
     document.removeEventListener('visibilitychange',cancelWalk)
     window.removeEventListener('resize',preservePosition);dispose();trigger.kill();gsap.ticker.remove(tick);lenis.destroy();window.removeEventListener('keydown',key);window.removeEventListener('popstate',jump)
   }
 },[])
 return <>
  <div ref={world} className="world" aria-hidden/>
  <main aria-label="Perjalanan portofolio">
    <header>
      <a inert={busy} className="place" href="#home" onClick={e=>navigate(e,'home',0)} aria-label="Kembali ke dermaga">
       <Icon name="pin"/><span>{started?surveying?'Survei SD':graduating?'Wisuda Unsam':active===4&&inHouse?'Rumah Penghargaan':['Dermaga','Kampus','Stadion','Bioskop','Lab Komputer','Kamar Dhafir','Pelabuhan'][active]:locationName}</span>
      </a>
      <div className="controls flex gap-3">
       <button className="control" disabled={busy} aria-pressed={tour} aria-label={tour?'Jeda tur':'Putar tur'} title={tour?'Jeda tur':'Putar tur otomatis dengan musik'} onClick={()=>{if(!tour)startMusic();setTour(!tour);setMenu(false)}}><Icon name={tour?'pause':'play'}/></button>
       <Music/><SoundEffects/><button className="control" disabled={busy} aria-label="Menu" aria-expanded={menu} onClick={()=>{setTour(false);setMenu(!menu)}}><Icon name={menu?'close':'menu'}/></button>
      </div>
    </header>
    {menu&&<>
     <button className="dismiss" aria-label="Tutup menu" onClick={()=>setMenu(false)}/>
     <nav className="panel" data-lenis-prevent>{sections.map(([id,label],i)=>
       <a href={'#'+id} key={id} onClick={e=>navigate(e,id,chapters[i])} aria-current={active===i?'location':undefined}><Icon name="star"/>{label}</a>
     )}
      <button className="swim-link awards-link" onClick={()=>beginVisit('wisuda',7.036)}>Wisuda Unsam</button>
      <button className="swim-link" onClick={()=>beginVisit('survei',11.014)}>Survei Tugas Akhir</button>
      <button className="swim-link awards-link" onClick={()=>beginVisit('stadion',12.125)}>Kerja Praktik Stadion</button>
      <button className="swim-link" onClick={()=>beginVisit('skills',chapters[4])}>Lab Komputer</button>
      <button className="swim-link awards-link" onClick={()=>{
       setMenu(false)
       const lenis=smoothScroll.current!
       lenis.scrollTo(lenis.limit*remap(27.34,true),{immediate:true})
       position.current=27.34
       setTour(true)
      }}>Rumah Penghargaan</button>
      <button className="swim-link" onClick={()=>{
       setMenu(false)
       const lenis=smoothScroll.current!
       lenis.scrollTo(lenis.limit*remap(9.05,true),{immediate:true})
       position.current=9.05
       setTour(true)
      }}>Berenang di teluk</button>
     </nav>
    </>}
    <div id="intro">
     <h1>M. Dhafir <span>Hawari</span></h1>
     <p className="headline">Civil Engineering Graduate <b>|</b> Digital Technology</p>
    </div>
    <button id="cue" onClick={()=>step(1)}>Gulir ke bawah<Icon name="arrow"/></button>
    <button hidden id="campus-hit" aria-label="Masuk aula wisuda" title="Masuk aula wisuda" onClick={()=>beginVisit('wisuda')}/>
    <button hidden id="survey-hit" aria-label="Mulai survei penyeberangan" title="Mulai survei penyeberangan" onClick={()=>beginVisit('survei')}/>
    <button hidden id="stadium-hit" aria-label="Masuk stadion" title="Masuk stadion" onClick={()=>beginVisit('stadion')}/>
    <button hidden id="ticket-hit" aria-label="Beli tiket bioskop" title="Beli tiket bioskop" onClick={()=>beginScreening(true)}/>
    <button hidden id="lab-hit" aria-label="Masuk lab komputer" title="Masuk lab komputer" onClick={()=>beginVisit('skills')}/>
    <button hidden id="cv-hit" aria-label="Masuk kamar Dhafir" title="Masuk kamar Dhafir" onClick={()=>beginVisit('cv')}/>
    <button hidden id="door-hit" aria-label="Buka pintu" title="Buka pintu" onClick={()=>seek(28.35,Math.max(4,(28.35-position.current)*7.2))}/>
    {started&&<div className="track" aria-hidden><i/></div>}
    {started&&!busy&&<>
      <button className="edge previous" aria-label="Sebelumnya" onClick={()=>step(-1)}>‹</button>
      {index!==beats.length-1?<button className="edge onward" aria-label="Berikutnya" onClick={()=>step(1)}>›</button>:
        <button className="edge onward" aria-label="Ke awal" onClick={()=>seek(0)}>↺</button>}
    </>}
    <section className="reader" aria-live="polite">
     {entry&&<><h2>{entry.title}</h2><p>{entry.body}</p></>}
    </section>
    {(entry||portrait)&&<button key={portrait?'portrait':'wall'} className={portrait?'photo-hit':'sign-hit'} id={portrait?'portrait-hit':'wall-hit'} onClick={openWall}
     aria-label={portrait?'Perbesar foto':images?'Perbesar gambar':project?.href?'Buka '+project.name:index===beats.length-1?'Buka kontak':'Baca '+entry?.title}>
     {entry&&<span className="fallback-copy">
       {images&&<img src={images[entry.slide??0]} alt={entry.title}/>}
       <strong>{entry.title}</strong>{entry.body}
       <em>{index===beats.length-1?'Buka kontak':images?'Perbesar gambar':project?.href}</em>
     </span>}
    </button>}
    {index>=16&&index<=18&&skills.map(([title],i)=>
     <button key={title} id={'lab-tab-'+i} className="lab-tab" aria-label={'Tampilkan '+title} aria-pressed={index===16+i}
       onClick={()=>seek(labPages[i]+.27,.36)}/>
    )}
    {quest&&<CVQuest lock={lock} paused={!!modal||menu} open={()=>{setTour(false);setModal('cv')}} leave={()=>seek(length,8)}/>}
    {aboard&&<Suspense fallback={null}><Finale lock={lock} paused={!!modal||menu} open={()=>{setTour(false);setModal('contact')}}/></Suspense>}
    <dialog className={'panel '+(modal==='cv'?'cv-window':modal==='contact'?'harbour-contact':modal==='detail'?'info-window':'art-window')} aria-labelledby="window-name" data-lenis-prevent ref={dialog} onCancel={()=>setModal(null)} onClick={e=>{if(e.target===dialog.current)setModal(null)}} onKeyDown={e=>{if(e.key==='ArrowLeft')changeSlide(-1);if(e.key==='ArrowRight')changeSlide(1)}}>
      <div className="window-top"><Icon name="star"/><h2 id="window-name">{modal==='cv'?'Curriculum Vitae':modal==='contact'?'Hubungi Saya':modal==='photo'?'M. Dhafir Hawari':entry?.title}</h2><button aria-label="Tutup" className="control" onClick={()=>setModal(null)}><Icon name="close"/></button></div>
      {modal==='cv'?<CVReader/>:modal==='contact'?<Contact/>:modal==='photo'?<img src="./portrait.png" alt="Potret pixel art M. Dhafir Hawari" className="gallery"/>:
        modal==='detail'?<div className="detail">
         {entry?.logo&&<img src={entry.logo} alt="Universitas Samudra"/>}
         {index>=19&&index<=21?<><p className="cert-caption">Sertifikat · 2026</p><ul className="honours">{certs[index-19].slice(1).map(course=><li key={course}><Icon name="star"/>{course}</li>)}</ul></>:<p>{entry?.body}</p>}
         {project&&<a href={'https://'+github} target="_blank" rel="noreferrer">{github} ↗</a>}
        </div>:images&&<>
        <img className="gallery" src={images[slide]} alt={project!.name+' — gambar '+(slide+1)}/>
        {images.length>1&&<div className="flex justify-center items-center gap-5"><button className="control" aria-label="Gambar sebelumnya" onClick={()=>changeSlide(-1)}>◀</button>{slide+1} / {images.length}<button className="control" aria-label="Gambar berikutnya" onClick={()=>changeSlide(1)}>▶</button></div>}
      </>}
    </dialog>
  </main>
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)




