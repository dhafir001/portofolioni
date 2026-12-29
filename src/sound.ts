import {displays,swimRanges,beats,smooth,windowAt,streetTiming} from './story'

// Every offset is relative to one of the local recordings.
const clips={
  horn:['horn',.027,3.84,.63],rev:['engine',.023,2.7,.61],drift:['engine',3.15,1.43,.4],
  pass:['engine',8.149,2.287,.471],
  latch:['door',.076,1.36,.74],shut:['door',5.75,.96,.55],
  left:['door',2.56,.47,.30],right:['door',3.56,.48,.28],
  splash:['water',.064,2.14,.65],stroke:['water',3.03,.87,.32],
  paddle:['water',4.13,.91,.32],drip:['water',5.31,1.8,.44],
  leap:['reward',0,.78,.26],tap:['reward',1.015,.58,.22],
  medal:['reward',2.05,3.32,.33],
  coins:['boxoffice',.11,1.486,.48],print:['boxoffice',1.82,1.078,.53],
  slide:['boxoffice',3.698,1.236,.53],seat:['boxoffice',5.45,1.3,.49],
  projector:['boxoffice',6.99,2.61,.48],reel:['boxoffice',7.413,.341,.216],
  helmet:['stadion',.15,1.24,.68],gate:['stadion',1.752,.97,.65],
  hammer:['stadion',9.523,1.68,.48],backup:['stadion',11.838,1.25,.386],
  applause:['wisuda',.167,5.44,1.5],
  hatchback:['survei',.17,3.936,1.176],scooter:['survei',4.623,4.077,1.02],
  crossing:['survei',9.163,2.357,.637],pencil:['survei',12.176,2.349,.593],
  punch:['stadion',9.53,.214,.63],parry:['boxoffice',.11,.292,.41],
  keys:['lab',.036,2.144,.782],click:['lab',2.467,.19,.77],
  doubleClick:['lab',3.293,.389,.725],shortKeys:['lab',.042,1.095,.697],
} as const
type Cue=keyof typeof clips
let context:AudioContext|undefined,master:GainNode|undefined
const buffers=new Map<string,AudioBuffer>()
let enabled=true,previous=-1,foot=0,lastStep=-1,stroke=-1,lastJump=0
let queued:Cue|undefined
const streetClips=new Set<GainNode>()
const deskClips=new Set<GainNode>()
let ovation:GainNode|undefined,clapped=false
let engine:{source:AudioBufferSourceNode,gain:GainNode}|undefined
let lastHammer=-10,lastBackup=-10
function mixSite(time:number){
 const track=buffers.get('stadion')
 if(!context||!master||!track)return
 const now=context.currentTime
 const level=!enabled||document.hidden?0:smooth(12.504,12.841,time)*(1-smooth(13.78,13.925,time))*(.42-.2*smooth(13.121,13.261,time))
 if(!level){
   if(engine){
     engine.gain.gain.setTargetAtTime(0,now,.025)
     engine.source.stop(now+.15)
     engine=undefined
   }
   return
 }
 if(!engine){
   const source=context.createBufferSource(),gain=context.createGain()
   source.buffer=track
   source.loop=true;source.loopStart=3.68;source.loopEnd=9.32
   gain.gain.value=0
   source.connect(gain).connect(master)
   source.start(now,source.loopStart)
   engine={source,gain}
 }
 engine.gain.gain.setTargetAtTime(level,now,.089)
}

export function prepareSound(){
 if(!enabled||!window.AudioContext)return
 if(!context){
  const ctx=context=new AudioContext()
  master=ctx.createGain()
  master.gain.value=.84
  master.connect(ctx.destination)
  document.addEventListener('visibilitychange',()=>{mixSite(previous);mixJourney(previous)})
  for(const track of ['door','water','reward','boxoffice','stadion','wisuda','survei','lab','waves','horn','engine']){
    void fetch('./'+track+'.mp3').then(res=>res.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>{
      buffers.set(track,b)
      if(queued&&clips[queued][0]===track){
        const start=queued;queued=undefined;play(start)
      }
    }).catch(()=>{})
  }
 }
 if(context.state==='suspended')void context.resume().catch(()=>{})
}
export function setSound(value:boolean){
 enabled=value
 if(value)prepareSound()
 else {queued=undefined;stopComputer()}
 if(context&&master)master.gain.setTargetAtTime(enabled?.84:0,context.currentTime,.014)
 mixSite(previous)
 mixJourney(previous)
}
// A short falling laser pulse for the arcade blaster, through the SFX switch.
export function arcadeBlast(){
 if(!context||!enabled||!master||document.hidden)return
 const time=context.currentTime
 const zap=context.createOscillator(),gain=context.createGain()
 zap.type='triangle'
 zap.frequency.setValueAtTime(830+Math.random()*140,time)
 zap.frequency.exponentialRampToValueAtTime(62,time+.093)
 gain.gain.setValueAtTime(0,time)
 gain.gain.linearRampToValueAtTime(.175,time+.004)
 gain.gain.exponentialRampToValueAtTime(.0001,time+.116)
 zap.connect(gain).connect(master)
 zap.start(time);zap.stop(time+.12)
}
export function play(cue:Cue,rate=1,pan=0){
 if(!enabled||!context||!master||document.hidden)return
 const [name,offset,length,volume]=clips[cue]
 const buf=buffers.get(name)
 if(!buf){
   if(cue!=='left'&&cue!=='right')queued=cue
   return
 }
 const s=context.createBufferSource(),level=context.createGain()
 const now=context.currentTime,duration=length/rate
 if(cue==='applause'){
   ovation=level
   s.onended=()=>{if(ovation===level)ovation=undefined}
 }
 if(name==='survei'||name==='lab'){
   const active=name==='lab'?deskClips:streetClips
   active.add(level)
   s.onended=()=>active.delete(level)
 }
 s.buffer=buf;s.playbackRate.value=rate
 level.gain.setValueAtTime(0,now)
 level.gain.linearRampToValueAtTime(volume,now+.006)
 level.gain.setValueAtTime(volume,now+duration*.73)
 level.gain.linearRampToValueAtTime(0,now+duration)
 if(pan&&context.createStereoPanner){
   const stereo=context.createStereoPanner()
   stereo.pan.setValueAtTime(-pan,now)
   stereo.pan.linearRampToValueAtTime(pan,now+duration)
   s.connect(level).connect(stereo).connect(master)
 }else s.connect(level).connect(master)
 s.start(now,offset,length)
}
function stopComputer(){
 if(queued&&clips[queued][0]==='lab')queued=undefined
 if(!context)return
 for(const gain of deskClips){
   gain.gain.cancelScheduledValues(context.currentTime)
   gain.gain.setTargetAtTime(0,context.currentTime,.015)
 }
 deskClips.clear()
}
export function computerSound(action:'start'|'switch'){
 stopComputer()
 if(action==='start')play('keys')
 else{
   play('doubleClick')
   play('shortKeys',.947)
 }
}
export function streetSound(old:number,now:number){
 const {cycleLength,walkStart}=streetTiming
 if(now<=old||now-old>1.39)return
 const passed=(at:number)=>Math.floor((old-at)/cycleLength)<Math.floor((now-at)/cycleLength)
 if(passed(.091))play('hatchback',1.06,-.69)
 if(passed(.981))play('scooter',1.024,.73)
 if(passed(walkStart))play('crossing')
 if(passed(11.986))play('scooter',1.116,-.62)
 if(passed(12.45))play('hatchback',1.179,.49)
}
export function footfall(phase:number,walking:number,t:number,air:number){
 const strike=Math.floor(phase/Math.PI)
 if(air>.045&&lastJump<=.045)play('leap')
 lastJump=air
 if(strike!==foot&&air<.02&&walking>.28&&t-lastStep>.224){
   play(strike%2?'left':'right',.96+.14*walking)
   lastStep=t
 }
 foot=strike
}
export function soundtrack(time:number,clock:number){
 mixScore(time)
 mixSite(time)
 mixJourney(time)
 const old=previous;previous=time
 if(time<25.004||time>27.023)stopComputer()
 if(time<10.968||time>11.729){
   if(queued&&clips[queued][0]==='survei')queued=undefined
   if(context&&streetClips.size){
     for(const gain of streetClips){
       gain.gain.cancelScheduledValues(context.currentTime)
       gain.gain.setTargetAtTime(0,context.currentTime,.037)
     }
     streetClips.clear()
   }
 }
 if(time<7.724||time>8.331){
   clapped=false
   if(queued==='applause')queued=undefined
   if(ovation&&context){
     const now=context.currentTime
     ovation.gain.cancelScheduledValues(now)
     ovation.gain.setTargetAtTime(0,now,.068)
     ovation=undefined
   }
 }
 if(old<0||Math.abs(old-time)>.23)return
 const passes=(at:number)=>old<at&&time>=at
 const backs=(at:number)=>old>at&&time<=at
 if(passes(35.049))play('horn')
 if(passes(7.171)||backs(7.281)||passes(8.484)||backs(8.521))play('slide',.886)
 if(passes(7.382))play('leap',1.27)
 if(passes(7.793)&&!clapped){
   clapped=true
   play('applause')
 }
 if(passes(11.439)||backs(11.526))play('pencil')
 if(passes(12.334)||backs(13.847))play('helmet')
 if(passes(12.547)||backs(12.705)||passes(13.79)||backs(13.84))play('gate')
 // The fitter's double strike and the truck's reverse travel share the
 // animation clock, so pausing the scroll doesn't desynchronise the foley.
 if(time>12.777&&time<13.794){
   if(clock-lastHammer>4.12&&clock%4.8<.235){play('hammer');lastHammer=clock}
   if(clock-lastBackup>5.55&&Math.sin(.419*clock)>.255){play('backup');lastBackup=clock}
 }
 if(passes(14.47))play('coins')
 if(passes(14.643))play('print')
 if(passes(14.917)||passes(24.043)||backs(15.104)||backs(24.215))play('slide')
 if(passes(15.598)||backs(23.767))play('seat')
 if(passes(15.744)||backs(23.68))play('projector')
 if(beats.slice(7,16).some(b=>passes(b.at)||backs(b.at)))play('reel')
 if(passes(24.597)||backs(24.691)||passes(27.132)||backs(27.167))play('slide',1.096)
 if(passes(25.012)||backs(27.025))play('seat',1.13)
 if(passes(25.184)||backs(26.972))play('click')
 if(passes(32.236)||backs(32.359)||passes(33.985))play('slide',1.082)
 if(passes(32.708))play('seat',1.11)
 if(passes(32.789))play('pencil',1.34)
 if(passes(32.973))play('print',1.72)
 if(passes(27.55)||backs(30.61))play('latch')
 if(passes(28.02)||backs(30.14))play('shut')
 if(passes(30.68)||backs(27.49))play('shut',1.055)
 displays.forEach((at,i)=>{if(passes(at)||backs(at+.44))play('medal',1+i*.069)})
 for(const [a,b] of swimRanges){
   const at=(p:number)=>a+(b-a)*p
   if(passes(at(.105)))play('leap',.92)
   if(passes(at(.225))||backs(at(.8)))play('splash')
   if(time>at(.35)&&time<at(.76)&&clock-stroke>.77){
    play(Math.floor(clock*1.25)%2?'stroke':'paddle',.95+.1*Math.sin(clock))
    stroke=clock
   }
   if(passes(at(.806)))play('drip')
 }
}

// Unlock the three soundtrack players with the same gesture.
let score:HTMLAudioElement[]=[]
let mutedByVisitor=false,attempt=0
let screenMix=0,ceremonyMix=0,racing=false,arcade=-1
export function arcadeMusic(id:number){
 arcade=id
 mixScore(previous,true)
 mixJourney(previous)
}
let loop:{source:AudioBufferSourceNode,gain:GainNode,track:string}|undefined
function mixJourney(time:number,speed=0,boost=false){
 if(!context||!master)return
 const now=context.currentTime
 const track=racing?'engine':'waves'
 const volume=!enabled||document.hidden||arcade>=0&&arcade!==1?0:racing?.196+speed*.102:smooth(34.339,34.878,time)*.41
 if(loop&&(!volume||loop.track!==track)){
   loop.gain.gain.setTargetAtTime(0,now,.047)
   loop.source.stop(now+.227);loop=undefined
 }
 const buf=buffers.get(track)
 if(!volume||!buf)return
 if(!loop){
   const source=context.createBufferSource(),gain=context.createGain()
   source.buffer=buf;source.loop=true;source.loopStart=racing?.717:.066
   source.loopEnd=racing?1.495:12.738
   gain.gain.value=0;source.connect(gain).connect(master)
   source.start(now,source.loopStart)
   loop={source,gain,track}
 }
 loop.gain.gain.setTargetAtTime(volume,now,.115)
 if(racing)loop.source.playbackRate.setTargetAtTime(.514+speed*.66+(speed*4%1)*.138+(boost?.229:0),now,.085)
}
export function motor(speed:number,boost:boolean){
 if(racing)mixJourney(previous,speed,boost)
}
export function raceMusic(active:boolean){
 racing=active
 if(active&&score[2])score[2].currentTime=0
 mixScore(previous,true)
 mixJourney(previous)
}
export function bindScore(tracks:HTMLAudioElement[]){
 score=tracks
 mixScore(previous,true)
}
export function startMusic(explicit=false){
 if(explicit)mutedByVisitor=false
 if(mutedByVisitor||score.length<2||!score[0].paused)return
 const players=score
 const request=++attempt
 void Promise.all(players.map(track=>track.play())).catch(()=>{
   if(request===attempt)players.forEach(track=>track.pause())
 })
}
export function stopMusic(){
 ++attempt
 mutedByVisitor=true
 score.forEach(track=>track.pause())
}
function mixScore(time:number,force=false){
 const level=smooth(13.9,14.65,time)*(1-smooth(23.79,24.5,time))
 const graduation=windowAt(time,7.748,7.803,8.068,8.268)
 if(!force&&Math.abs(level-screenMix)<.001&&Math.abs(graduation-ceremonyMix)<.001)return
 screenMix=level
 ceremonyMix=graduation
 if(score.length<2)return
 if(arcade>=0){
   const song=[2,0,2,2,1,1,2,1,0,2,1,2][arcade]
   score.forEach((s,i)=>s.volume=i===song?.365:0)
   return
 }
 score[0].volume=racing?0:(.44-.251*graduation)*Math.cos(level*Math.PI*.5)
 score[1].volume=racing?0:.43*Math.sin(level*Math.PI*.5)
 if(score[2])score[2].volume=racing?.49:0
}

