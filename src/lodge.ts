import * as T from 'three'
import {Blocks,doorway} from './blocks'
import {gallery} from './gallery'
import {certs} from './content'
import {places} from './locations'
import {smooth,windowAt,clamp} from './story'

const gold='#ffbc48',warm='#ffed9f',ink='#291634',wood='#7c3738',teal='#196164'
const V=T.Vector3
const mix=T.MathUtils.lerp
const offset=new V(places.lodge,2.6,-32.22)
const pitch=7.82
const mono='"IBM Plex Mono",monospace'
const title='"Jersey 10",monospace'

function plaque(w:number,h:number,index:number,narrow:boolean){
 const canvas=document.createElement('canvas')
 const W=canvas.width=narrow?992:1536,H=canvas.height=Math.round(W*h/w)
 const g=canvas.getContext('2d')!
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 texture.anisotropy=4
 function paint(){
   const paper=g.createLinearGradient(0,0,W*.3,H)
   paper.addColorStop(0,'#fff3c6');paper.addColorStop(.65,'#ffeabe');paper.addColorStop(1,'#f0ba79')
   g.fillStyle=paper;g.fillRect(0,0,W,H)
   const ribbon=['#be402e','#126378','#6c356e'][index]
   const line=(x:number,y:number,w:number,h:number,c:string)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
   const unit=W/192
   for(const d of [2,3.35]){
     g.lineWidth=unit*(d===2?.85:.29);g.strokeStyle='#aa6333'
     g.strokeRect(d*unit,d*unit,W-d*unit*2,H-d*unit*2)
   }
   for(const x of [1,-1])for(const y of [1,-1]){
     g.save();g.translate(x===1?0:W,y===1?0:H);g.scale(x,y)
     for(let i=0;i<4;i++){
       line((2+i)*unit,(2+i)*unit,(13-i*3)*unit,unit,'#a9652c')
       line((2+i)*unit,(2+i)*unit,unit,(13-i*3)*unit,'#a9652c')
     }
     line(7*unit,7*unit,2*unit,2*unit,ribbon)
     g.restore()
   }
   const [school,...courses]=certs[index]
   g.textBaseline='middle';g.textAlign='center'
   g.fillStyle=ribbon;g.font=(narrow?W*.074:W*.041)+'px '+title
   g.fillText('SERTIFIKAT   •   2026',W*.5,H*.133)
   g.fillStyle=ink;g.font=(narrow?W*.103:W*.081)+'px '+title
   g.fillText(school,W*.5,H*.244,W*.86)
   line(.127*W,H*.329,.746*W,unit*.59,'#c78043')
   line(.495*W,H*.329-unit*.7,unit*2,unit*2,ribbon)
   let size=W*(narrow?.049:courses.length===1?.039:.034)
   let rows:string[][]=[]
   let total=0
   do{
     g.font='500 '+size+'px '+mono
     rows=courses.map(course=>{
       const lines:string[]=[]
       for(const word of course.replace('Profesi K3','Profesi\u00a0K3').split(' ')){
         const i=lines.length-1
         if(i>=0&&g.measureText(lines[i]+' '+word).width<W*.78)lines[i]+=' '+word
         else lines.push(word)
       }
       return lines
     })
     total=rows.reduce((n,r)=>n+(r.length*1.21+.29)*size,0)
     if(total<H*.44)break
     size*=.965
   }while(size>W*.019)
   let y=H*.565-total/2
   for(const lines of rows){
     g.fillStyle='#392339'
     lines.forEach(line=>{g.fillText(line,W*.5,y+size*.66,W*.82);y+=1.21*size})
     y+=.29*size
   }
   g.font=W*(narrow?.062:.042)+'px '+title;g.fillStyle=ribbon
   g.fillText('M. Dhafir Hawari',W*.5,H*.89)
   texture.needsUpdate=true
 }
 paint()
 void document.fonts.ready.then(paint)
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,fog:false}))
}

function frame(parent:T.Group,i:number,narrow:boolean){
 const w=narrow?4.02:6.55,h=narrow?5.26:3.77
 const ornament=new Blocks(),b=ornament.box,n=ornament.neon
 const root=ornament.group
 root.position.set(i*pitch,narrow?4.39:3.6,-15.18)
 const screen=plaque(w,h,i,narrow)
 screen.position.z=.22;root.add(screen)
 b(0,0,0,w+.62,h+.6,.31,ink)
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   const a=.045+j*.089,z=.23-j*.021
   const c=['#ffdf84','#8f4322','#e29946'][j]
   b(0,(h*.5+a)*side,z,w+2*a+.1,.095,.175,c)
   b((w*.5+a)*side,0,z,.095,h+2*a+.1,.175,c)
  }
  for(const k of [-1,1]){
    const x=(w/2+.15)*side,y=(h/2+.14)*k
    b(x,y,.28,.38,.38,.2,wood,0,.785)
    n(x,y,.395,.23,.23,.035,gold,0,.785)
    n(x,y,.42,.09,.09,.035,warm)
  }
 }
 // Hand-built medal with two ribbon tails and a raised five-point star.
 const medal=new Blocks()
 for(const k of [-1,1]){
  medal.box(k*.15,-.23,.04,.24,.53,.086,'#ad2233',0,k*.24)
  medal.neon(k*.15,-.23,.091,.054,.53,.023,gold,0,k*.24)
 }
 for(let i=0;i<5;i++){
   const extent=[.34,.54,.67,.54,.34][i]
   medal.neon(0,(i-2)*.127,.129,extent,.135,.098,i<2?'#f09727':'#ffcf52')
 }
 const star=['00100','01110','11111','01110','01010']
 star.forEach((r,y)=>[...r].forEach((p,x)=>{if(p==='1')medal.neon((x-2)*.077,(2-y)*.076,.192,.08,.08,.055,'#fff9c4')}))
 const crest=medal.finish();crest.position.set(0,h/2+.13,.45);root.add(crest)
 parent.add(ornament.finish())
 return {screen,root,crest,w,h}
}

export function lodge(scene:T.Scene){
 const root=new T.Group()
 root.position.copy(offset);scene.add(root)
 const building=new Blocks(root),b=building.box,n=building.neon
 const doors:T.Group[]=[]
 const floor=['#884238','#a55941','#ba6946','#995348']
 // Front elevation, with an actual opening and hinged double doors.
 b(0,-2.24,-2.093,13.226,4.467,5.104,ink)
 b(0,-.265,.483,13.343,.532,.172,wood)
 for(const k of [-1,1]){
   b(k*6.278,2.266,-2.038,.322,4.571,4.025,wood)
   b(k*4.184,-.877,.458,.516,1.746,.354,wood)
 }
 b(0,-.22,1.7,4.06,.44,4.48,wood)
 for(let j=0;j<12;j++)b(0,.018,j*.32,3.91,.045,.308,floor[j%4])
 for(let side of [-1,1]){
   const x=side*3.92
   b(x,2.35,-.31,5.05,4.7,.49,wood)
   for(let j=0;j<13;j++)b(x,.2+j*.35,-.024,4.94,.338,.109,j%2?'#b75a41':'#a64c40')
   b(x,2.16,.078,2.56,2.58,.25,ink)
   for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)
     n(x+.72*j,2.17+.717*k,.216,.635,.643,.095,k>0?'#ffe295':'#ff9952')
   b(x,.89,.27,2.95,.19,.53,wood)
   for(let j=0;j<14;j++){
     const pos=x-1.25+.19*j
     b(pos,1.06,.4,.24,.25+Math.sin(j)*.12,.28,j%2?'#3a9473':'#21645d')
     if(j%3===0)n(pos,1.23,.47,.121,.121,.14,j%2?'#ff6493':warm)
   }
   for(const post of [1.48,6.36]){
     b(side*post,2.32,0,.25,4.64,.48,'#4c2234')
     b(side*post,.37,.15,.42,.73,.59,wood)
     n(side*post,.73,.15,.42,.066,.63,gold)
   }
   b(side*2.02,3.58,.3,.08,.88,.076,ink)
   n(side*2.02,3,.33,.37,.61,.41,'#ffae56')
   n(side*2.02,3,.36,.29,.41,.46,warm)
   for(const s of [-1,1])b(side*2.02,3+s*.35,.31,.49,.09,.49,ink)
   const leaf=new Blocks()
   leaf.box(-side*.685,1.7,0,1.37,3.4,.14,'#492031')
   for(let j=0;j<5;j++)leaf.box(-side*(.158+j*.26),1.72,.09,.239,3.29,.102,j%2?'#994538':'#b75c38')
   for(const h of [.37,1.93,3.07]){
     leaf.box(-side*.69,h,.176,1.32,.128,.074,'#4b283c')
     for(const k of [.16,.63,1.23])leaf.neon(-side*k,h,.222,.061,.064,.035,gold)
   }
   leaf.box(-side*1.19,1.06,.16,.21,.39,.128,ink)
   leaf.neon(-side*1.19,1.06,.264,.144,.144,.146,gold)
   leaf.box(-side*.708,2.51,.16,.71,.71,.12,ink,0,.785)
   leaf.neon(-side*.708,2.51,.238,.5,.5,.088,warm,0,.785)
   leaf.box(-side*.708,2.51,.287,.058,.71,.066,wood)
   const door=leaf.finish()
   door.position.set(side*1.39,0,.04);root.add(door);doors.push(door)
 }
 b(0,4.07,-.18,3.1,1.32,.46,wood)
 b(0,3.5,.158,3.23,.19,.39,ink)
 for(let j=0;j<12;j++){
   b(0,4.69+j*.16,-1.4,14.52-j*.58,.215,4.85-j*.35,j%2?'#144454':teal)
   b(0,4.69+j*.16,1.048-j*.175,14.52-j*.58,.054,.089,j%4===0?'#ffbd68':'#338788')
 }
 const board=document.createElement('canvas');board.width=976;board.height=196
 const label=new T.CanvasTexture(board);label.colorSpace=T.SRGBColorSpace
 const paint=()=>{
  const ctx=board.getContext('2d')!
  ctx.fillStyle='#251730';ctx.fillRect(0,0,976,196)
  ctx.strokeStyle='#ffc55a';ctx.lineWidth=9;ctx.strokeRect(9,9,958,178)
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='113px '+title;ctx.fillStyle='#ffeb99'
  ctx.fillText('Rumah Penghargaan',488,93,899)
  label.needsUpdate=true
 }
 paint();void document.fonts.ready.then(paint)
 const name=new T.Mesh(new T.PlaneGeometry(4.56,.916),new T.MeshBasicMaterial({map:label}))
 name.position.set(0,4.073,.49);root.add(name)
 building.finish()
 const interior=new T.Group()
 root.add(interior)
 const animateGallery=gallery(interior)
 const frames=certs.map((_,i)=>[frame(interior,i,false),frame(interior,i,true)])
 const glints=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xfff7bb}),36)
 glints.frustumCulled=false;interior.add(glints)
 const aperture=doorway(root,interior,2.85,3.45)
 const m=new T.Object3D()
 const origin=new V(),look=new V(),step=new V()
 let current:ReturnType<typeof frame>|undefined
 return {
  projectDoor(time:number,camera:T.Camera){
   const handle=document.getElementById('door-hit')
   if(!handle)return
   handle.hidden=time<27.43||time>27.68
   if(handle.hidden)return
   const a=new V(-1.39,3.4,.24).add(offset).project(camera)
   const b=new V(1.39,0,.24).add(offset).project(camera)
   handle.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
  },
  update(time:number,t:number,ratio:number,hero:T.Vector3,eye:T.Vector3,target:T.Vector3){
   root.visible=time>26.94&&time<32.03
   current=undefined
   if(!root.visible)return
   const narrow=ratio<1.15
   const entry=clamp((time-27.34)/.84),retreat=clamp((30.82-time)/.8)
   const u=Math.min(entry,retreat)
   const departing=retreat<1
   const open=smooth(.19,.379,u)
   const inside=u>=.709
   interior.visible=open>0
   aperture(!inside)
   doors.forEach((door,i)=>door.rotation.y=(i===0?1:-1)*open*1.61)
   const present=windowAt(time,28.02,28.2,30,30.19)
   const track=smooth(28.62,28.88,time)+smooth(29.32,29.58,time)
   const settled=1-smooth(.04,.4,Math.abs(track-Math.round(track)))
   animateGallery(t,narrow,track)
   for(let i=0;i<18;i++){
    const k=(i*.382+t*.43)%1
    const x=(i%2?1:-1)*((narrow?2:3.25)+.29*Math.cos(t+i*4))
    const y=1.77+k*(narrow?5.12:3.68)
    const size=present*settled*Math.sin(k*Math.PI)**3*(.038+.105*Math.sin(t*2.56+i)**4)
    for(let j=0;j<2;j++){
      m.position.set(x,y,-14.59);m.scale.set(j?size:.029,j?.029:size,.037)
      m.updateMatrix();glints.setMatrixAt(i*2+j,m.matrix)
    }
   }
   glints.visible=present>.1;glints.instanceMatrix.needsUpdate=true
   current=present>.45&&settled>.58?frames[Math.round(track)][+narrow]:undefined
   frames.forEach((versions,i)=>{
     versions[+!narrow].root.visible=false
     const exhibit=versions[+narrow];exhibit.root.visible=true
     // A brass rail moves the framed certificates behind the fixed proscenium.
     const distance=i-track
     exhibit.root.position.x=T.MathUtils.clamp(distance,-1,1)*pitch
     exhibit.root.visible=Math.abs(distance)<1
     const strength=1-smooth(.08,.61,Math.abs(distance))
     exhibit.crest.scale.setScalar(1+strength*(.09+.064*Math.sin(t*3)))
     exhibit.screen.material.color.setScalar(.83+.17*strength)
   })
   if(u===0)return
   const blend=smooth(0,.16,u)
   // Both directions use the same level dolly. Reach the threshold while
   // centred, then walk aside only after clearing the jambs.
   const approach=smooth(0,.257,u)
   const enter=smooth(.263,.938,u)
   const settle=smooth(.667,1,u)
   const walkIn=4.02-2.93*approach-12.63*enter
   const sidestep=(narrow?-.71:-1.83)*smooth(.696,.98,u)
   step.set(sidestep,.046,walkIn).add(offset)
   hero.lerp(step,blend)
   const stopZ=Math.min(-.94,-14.96+Math.max(narrow?10.32:8.59,(narrow?4.02:6.55)*1.218/ratio)*1.207107)
   const startZ=narrow?Math.max(13.31,7.38/ratio):12.21
   // Zero lateral travel or roll, including while changing certificates.
   const threshold=.709
   const before=u/threshold,after=(u-threshold)/(1-threshold)
   const velocity=Math.min(15,Math.abs(stopZ)*6)
   const cameraZ=u<threshold
    ?mix(startZ,-.08,smooth(0,1,before))+velocity*threshold*before*before*(1-before)
    :mix(-.08,stopZ,smooth(0,1,after))-velocity*(1-threshold)*after*(1-after)**2
   const cameraY=mix(3.19,1.992,smooth(.04,.57,u))+settle*(narrow?2.081:1.214)
   const gazeY=mix(2.25,1.496,smooth(.045,.56,u))+settle*(narrow?1.944:1.004)
   origin.set(0,cameraY,cameraZ).add(offset)
   look.set(0,gazeY,mix(0,-14.96,smooth(.23,.927,u))).add(offset)
   eye.lerp(origin,blend);target.lerp(look,blend)
   return {blend,present,reach:departing?0:windowAt(u,.14,.24,.29,.362),inside,
     facing:departing?0:Math.PI,turn:blend*(1-smooth(.817,.981,u)),screen:current?.screen}
  }
 }
}

