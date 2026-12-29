import * as T from 'three'
import {Blocks} from './blocks'
import {projects} from './content'
import {places} from './locations'
import {projection} from './cinema'
import {poster} from './posters'
import {beats,clamp,smooth,windowAt,type Beat} from './story'

type Venue={first:number,last:number,x:number,y:number,z:number,yaw:number,side:number,accent:string,label:string}
const venues:Venue[]=[
 {first:0,last:0,x:4.16,y:3.62,z:-3.48,yaw:-.13,side:-1,accent:'#ffb855',label:'Peureulak • Aceh Timur'},
 {first:1,last:3,x:places.campus+7.887,y:3.397,z:-20.81,yaw:-.09,side:-1,accent:'#76f2d4',label:'Profil & Pendidikan'},
 {first:4,last:4,x:places.school+9.32,y:4.452,z:-12.918,yaw:-.084,side:-1,accent:'#ffb539',label:'Survei • Peureulak'},
 {first:6,last:15,x:places.cinema,y:4.36,z:-8.74,yaw:.014,side:0,accent:'#ff75bc',label:'Proyek Digital'},
]
const ink=['#182440','#10303c','#142641','#1c123b','#26204b']
const canvasFont='"Jersey 10", monospace'
const mono='"IBM Plex Mono", monospace'
const cache=new Map<string,HTMLImageElement>()
function image(src:string){
 if(!cache.has(src)){
  const el=new Image()
  el.src=src;cache.set(src,el)
 }
 return cache.get(src)!
}
function lettering(ctx:CanvasRenderingContext2D,text:string,width:number){
 const lines:string[]=[]
 for(const word of text.split(' ')){
  const old=lines[lines.length-1]
  if(old&&ctx.measureText(old+' '+word).width<=width)lines[lines.length-1]+=' '+word
  else lines.push(word)
 }
 return lines
}
// Cut each skyline from the same small pixel grid as the lights in the town.
function engraving(g:CanvasRenderingContext2D,venue:number,accent:string,empty:number){
 const {width:W,height:H}=g.canvas
 const scale=W/240
 const room=Math.floor(Math.min(58,empty/scale))
 if(room<9||venue===3)return
 g.save()
 g.translate(0,H)
 g.scale(scale,scale)
 g.beginPath();g.rect(0,-room,240,room);g.clip()
 g.fillStyle=accent
 const box=(x:number,y:number,w:number,h:number,a=.12)=>{
  g.globalAlpha=a
  g.fillRect(Math.round(x),-Math.round(y+h),Math.round(w),Math.round(h))
 }
 const star=(x:number,y:number,r:number)=>{
   box(x-r,y,2*r+1,1,.7);box(x,y-r,1,2*r+1,.7)
 }
 for(let x=0;x<240;x+=3){
   const d=1+Math.sin(x*.046)*.6+Math.cos(x*.147)*.32
   box(x,0,3,4+d*.14*room,.066)
 }
 if(venue===1){
   // Campus portico.
   const top=Math.min(room-3,47)
   for(let j=0;j<8;j++)box(144+j*5,top-10+j,84-j*10,1,.34)
   for(let i=0;i<6;i++){
     const x=155+i*12
     box(x,5,3,top-16,.19);box(x-1,top-13,5,2,.42);box(x-1,5,5,1,.48)
   }
   for(let i=0;i<3;i++)box(142+i*3,i*2,91-i*6,1,.44)
   for(let x=6;x<140;x+=9){
    const h=4+Math.floor(6*Math.sin(x*.37)+8)
    box(x,0,8,h,.09)
    for(let k=0;k<3;k++)box(x+1+k*2,h-3,1,2,.32)
   }
 }else if(venue===2){
   const y=Math.min(28,room-4)
   for(let i=0;i<2;i++){
     box(0,4+(y-4)*i,240,1,.33)
     box(18+i*199,6,2,y-8,.56)
   }
   for(let j=0;j<9;j++)box(70+j*12,7,7,y-10,.54)
   for(let j=0;j<4;j++){
     box(7+j*16,y*.5,9,1,.46);box(178+j*16,y*.5,9,1,.46)
   }
 }else{
   const top=Math.min(41,room-4)
   // Cable bridge and stepped reflections in the harbour.
   for(let i=0;i<240;i++){
    const gap=Math.abs((i%100)-50)
    const y=6+(top-6)*(1-gap/50)**2
    box(i,y,1,1,.39)
    if(i%5===0)box(i,5,1,y-5,.18)
    if(gap===0){box(i-1,2,3,top,.23);star(i,top+1,1)}
   }
   box(0,5,240,1,.32)
   for(let j=0;j<53;j++)box((j*23)%240,j%4,2+j%7,1,.15)
 }
 g.restore()
}
// Draw lettering into the actual wall material. The panels remain in world space
// when approached from either end of the route.
function paint(canvas:HTMLCanvasElement,entry:Beat,id:number,portrait:boolean,venue:number){
 const place=venues[venue],g=canvas.getContext('2d')!,W=canvas.width,H=canvas.height
 const item=entry.project===undefined?null:projects[entry.project],cinema=!!item
 const accent=place.accent
 const src=item?.images?.[entry.slide??0]
 const logo=entry.logo&&image(entry.logo)
 const art=src&&image(src)
 const bg=g.createLinearGradient(0,0,W*.75,H)
 bg.addColorStop(0,ink[venue]);bg.addColorStop(1,'#10112a')
 g.fillStyle=bg;g.fillRect(0,0,W,H)
 const label=item?item.category:place.label
 let x=.06*W,y=.085*H,w=.88*W,h=.83*H
 if(venue===2){
   g.fillStyle='#94ecff0b'
   for(let i=0;i<W+H;i+=48){g.fillRect(i,0,2,H);g.fillRect(0,i,W,2)}
 }
 if(venue===1||venue===0||venue===4){
  g.fillStyle='#00000013'
  for(let i=0;i<H;i+=H/12)g.fillRect(0,i,W,3)
 }
 if(cinema&&src){
   const tall=entry.project!==3
   const sw=portrait?W:W*(tall?.35:.607),sh=portrait?H*.455:H
   const rx=0,ry=0
   g.fillStyle='#07091e';g.fillRect(rx,ry,sw,sh)
   if(art&&art.naturalWidth){
    const scale=Math.min(sw/art.naturalWidth,sh/art.naturalHeight)
    const wi=art.naturalWidth*scale,hi=art.naturalHeight*scale
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
    g.drawImage(art,(sw-wi)/2,(sh-hi)/2,wi,hi)
   }
   g.fillStyle=accent
   if(portrait){
    g.fillRect(0,sh,W,5);y=sh+H*.036;h=H*.472
   }else{
    g.fillRect(sw,0,5,H);x=sw+.031*W;w=W-x-.029*W
   }
 }else if(cinema){
   const sw=portrait?W:W*.37,sh=portrait?H*.391:H
   poster(g,entry.project!,sw,sh)
   g.fillStyle=accent
   if(portrait){
     g.fillRect(0,sh,W,5);y=sh+.044*H;h=H*.499
   }else{
     g.fillRect(sw,0,5,H);x=sw+.044*W;w=W-x-.04*W
   }
 }
 const sz=w/100
 const size=cinema&&!portrait?sz*(src?5.65:4.56):sz*(portrait?5.64:3.92)
 const cap=Math.min(h*.1,size*1.52)
 const top=entry.project===3?label+'    /    0'+(1+(entry.slide||0))+' — 04':label
 g.textBaseline='top'
 // Folded enamel ribbon, cut from the location's own colour.
 g.font=cap+'px '+canvasFont
 const width=Math.min(w*.98,g.measureText(top.toUpperCase()).width+1.62*cap)
 g.fillStyle='#090921';g.fillRect(x,y+.16*cap,width,.98*cap)
 g.fillStyle=accent;g.fillRect(x,y,width,.99*cap)
 for(let j=0;j<5;j++)g.fillRect(x+width-1,y+j*cap*.194,(Math.abs(j-2)+1)*cap*.079,.21*cap)
 g.fillStyle='#ffffff80';g.fillRect(x,y,width,cap*.058)
 g.fillStyle='#141431'
 for(let j=-2;j<=2;j++){
  const d=2-Math.abs(j)
  g.fillRect(x+(.47-.087*d)*cap,y+(.39+j*.092)*cap,(2*d+1)*cap*.087,.095*cap)
 }
 g.fillText(top.toUpperCase(),x+.98*cap,y+cap*.013,width-cap*1.15)
 let head=Math.min(w*(portrait?.134:.115),h*.292)
 const title=entry.title
 const link=item?.href?item.href+'  ↗':src?'Perbesar gambar  ↗':item?'Rincian proyek  ↗':venue===4?'Email  •  WhatsApp  •  GitHub   ↗':''
 let textSize=size
 let titles:string[]=[],lines:string[]=[],startY=0,textY=0
 const logoSize=logo?w*.175:0
 for(let i=0;i<45;i++){
   g.font=head+'px '+canvasFont
   titles=lettering(g,title,w-logoSize)
   startY=y+cap*1.33
   textY=startY+head*(titles.length*.78+.19)
   g.font='500 '+textSize+'px '+mono
   lines=lettering(g,entry.body,w)
   if(textY+lines.length*textSize*1.36+(link?cap*1.34:0)<y+h&&titles.length<=3)break
   if(titles.length>2||i%3!==1)head*=.956
   else textSize*=.931
 }
 if(logo&&logo.naturalWidth){
   const width=Math.min(logoSize*.85,head*1.12)
   g.drawImage(logo,x+w-width,startY,width,width)
 }
 g.font=head+'px '+canvasFont
 titles.forEach((line,i)=>{
   const y=startY+i*head*.78
   g.fillStyle='#070a23';g.fillText(line,x+head*.029,y+head*.062,w-logoSize)
   g.fillStyle='#aa614b';g.fillText(line,x,y+head*.032,w-logoSize)
   g.fillStyle='#fff1bf';g.fillText(line,x,y,w-logoSize)
 })
 g.fillStyle='#fff8ea';g.font='500 '+textSize+'px '+mono
 lines.forEach((line,i)=>g.fillText(line,x,textY+i*textSize*1.36,w))
 if(link){
    g.font=cap+'px '+canvasFont;g.fillStyle=accent
    const lineY=y+h-cap
    g.fillText(link,x,lineY,w)
    g.fillRect(x,lineY+cap*.924,Math.min(w,g.measureText(link).width),cap*.048)
 }
 engraving(g,venue,accent,H-textY-lines.length*textSize*1.36-(link?cap*1.6:0))
 // The lit segments are physical wayfinding marks on the building.
 const count=place.last-place.first+1
 if(count>1){
   const unit=Math.min(w*.049,w*.48/count)
   for(let j=0;j<count;j++){
    g.fillStyle=j===id-place.first?accent:'#ffffff37'
    g.fillRect(x+w-(count-j)*unit,H*.951,unit*.72,Math.max(5,H*.008))
   }
 }
 // Inlaid double line, with stepped corners inset from the 3D moulding.
 const u=Math.min(W,H)/172
 g.save();g.scale(u,u)
 for(const sx of [-1,1])for(const sy of [-1,1]){
  g.save()
  g.translate(sx<0?W/u:0,sy<0?H/u:0);g.scale(sx,sy)
  g.fillStyle='#08091fc2'
  g.fillRect(0,0,W/(2*u)+1,3);g.fillRect(0,0,3,H/(2*u)+1)
  g.fillStyle=accent
  g.fillRect(4,2,29,1.08);g.fillRect(2,4,1.08,19)
  g.fillRect(5,5,9,.92);g.fillRect(5,5,.92,9)
  g.fillStyle='#ffdf94';g.fillRect(2,2,3,3);g.fillRect(8,8,1.7,1.7)
  g.fillRect(35,2,3,1.1);g.fillRect(40,2,1.2,1.1)
  g.restore()
 }
 g.restore()
}
function architecture(group:T.Group,venue:number,w:number,h:number){
 const s=new Blocks(group),b=s.box,n=s.neon
 const {accent}=venues[venue]
 const wood=venue<2||venue===4,neon=venue===3
 const frame=wood?'#813e42':neon?'#49306c':'#47567e'
 const W=w/2,H=h/2
 b(0,0,-.4,w+.43,h+.46,.76,'#181c38')
 b(0,0,-1.33,w+.2,h+.24,1.21,frame)
 for(const sign of [-1,1]){
   b(0,H*sign,-.11,w+.68,.31,.32,frame)
   b(W*sign,0,-.11,.31,h+.32,.32,frame)
   n(0,(H+.032)*sign,.064,w+.11,.042,.043,accent)
   n((W+.032)*sign,0,.064,.041,h+.068,.041,accent)
   if(neon){
    n((W+.185)*sign,0,-.16,.053,h+.36,.09,venue===3?'#60f8ff':'#ff71cf')
    n(0,(H+.19)*sign,-.16,w+.36,.054,.09,venue===3?'#60f8ff':'#ff71cf')
   }
   for(const sy of [-1,1]){
    const x=sign*(W+.076),y=sy*(H+.073)
    b(x,y,.071,.39,.39,.166,'#20233a',0,.785)
    b(x,y,.142,.306,.306,.105,'#ba7949',0,.785)
    n(x,y,.216,.215,.215,.06,accent,0,.785)
    n(x-.039,y+.033,.268,.067,.067,.054,'#fff6c2')
    for(let k=0;k<3;k++){
      const d=.24+.13*k
      n(x-sign*d,y,.13,.089,.154-k*.038,.073,accent)
      n(x,y-sy*d,.13,.154-k*.038,.089,.073,accent)
    }
   }
   b(sign*(W-.26),-H-4.411,-.84,.42,8.822,.58,frame)
   b(sign*(W-.26),-H-.16,-.87,.73,.43,.76,'#151d3a')
   n(sign*(W-.26),-H-.44,-.75,.48,.064,.58,accent)
   if(wood){
    const px=sign*(W+.49)
    b(px,H-.35,-.34,.046,.69,.045,'#39223a')
    n(px,H-.89,-.33,.295,.47,.34,'#ff9149')
    for(const side of [-1,1])b(px,H-.89+side*.26,-.33,.33,.086,.36,'#512736')
    n(px,H-.875,-.14,.069,.43,.049,'#ffe699')
   }
 }
 if(wood&&venue!==1){
   for(let j=0;j<4;j++)b(0,H+.27+j*.12,-.51,w+1.84-j*.42,.17,1.72-j*.28,venue===1?'#147777':'#954145')
   for(let i=-W-.85;i<W+.84;i+=.22)b(i,H+.292,.321,.062,.19,.174,'#fc9058')
   for(const side of [-1,1]){
    b(side*(W+.86),H+.462,-.47,.2,.36,1.69,frame)
    n(side*(W+.86),H+.63,.24,.212,.089,.22,'#ffd274')
   }
   // Carved sill, glowing transom and timber supports under the lettering.
   b(0,-H-.57,-.72,w-.58,.87,.52,'#482138')
   for(let u=-W+.66;u<W-.62;u+=.44){
    n(u,-H-.56,-.44,.29,.44,.051,venue===1?'#73dcb9':'#ffc86d')
    b(u,-H-.49,-.394,.33,.051,.051,'#602c36')
   }
   b(0,-H-.93,-.65,w+.16,.16,.78,frame)
 }else if(venue===2){
  for(let i=-W+.26;i<W;i+=.46)b(i,-H-.175,.03,.23,.21,.096,'#f7a84a',0,-.43)
 }
 for(let i=-1;i<=1;i++){
  b(i*W*.73,H+.198,.153,.12,.09,.44,'#181938')
  n(i*W*.73,H+.165,.394,.5,.069,.13,'#ffdd95')
 }
 s.finish()
}
export function murals(scene:T.Scene){
 // One high-resolution atlas surface is reused across stops.
 const wall=document.createElement('canvas')
 const texture=new T.CanvasTexture(wall)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 texture.minFilter=T.LinearMipmapLinearFilter
 const screen=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:texture,fog:false}))
 screen.position.z=.064
 const structures=venues.map((v,i)=>{
  const root=new T.Group();scene.add(root);root.rotation.y=v.yaw
  return [false,true].map(narrow=>{
   const w=i===3?(narrow?5.3:13.85):narrow?4.24:7.78
   const h=i===3?(narrow?7.87:5.04):narrow?4.97:4.19
   const shell=new T.Group()
   if(i!==3)architecture(shell,i,w,h)
   // From the harbour both displays can be in shot. Keep the campus
   // lettering on the building while the main canvas is being used nearby.
   if(i===1){
     const board=document.createElement('canvas')
     board.width=narrow?490:800;board.height=Math.round(board.width*h/w)
     const map=new T.CanvasTexture(board);map.colorSpace=T.SRGBColorSpace
     const print=()=>{paint(board,beats[1],1,narrow,1);map.needsUpdate=true}
     print();void document.fonts.ready.then(print)
     const face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
     face.position.z=.022;shell.add(face)
   }
   root.add(shell)
   return {root,shell,w,h}
  })
 })
 const corners=[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]].map(([x,y])=>new T.Vector3(x,y,0))
 let previous='',ready=false
 void Promise.all([document.fonts.load('500 28px '+mono),document.fonts.load('44px '+canvasFont)]).then(()=>{ready=true;previous=''})
 let lastImg:HTMLImageElement|undefined
 const origin=new T.Vector3(),end=new T.Vector3(),local=new T.Vector3()
 return {
  update(time:number,t:number,ratio:number,cam:T.Vector3,aim:T.Vector3,hero:T.Vector3){
   const narrow=ratio<1.15
   let look=0
   screen.visible=false
   venues.forEach((v,i)=>{
     const start=beats[v.first].at,stop=beats[v.last].end
     const lead=i===0?.42:i===1?.43:i===2?.073:i===3?.75:.24
     const exit=i===0?.51:i===1?.32:i===2?.056:i===3?.44:.26
     const away=i===1?windowAt(time,6.914,7.079,8.496,8.612):0
     const k=i===1?windowAt(time,5.66,5.977,9.101,9.411)*(1-away):windowAt(time,start-lead,start+(i===2?.007:.1),stop-(i===2?.007:.08),stop+exit)*(1-away)
     const {root,shell}=structures[i][+narrow]
     const {w,h}=i===3?projection(ratio):structures[i][+narrow]
     root.visible=i===1?time<10.992&&!(time>=7.406&&time<=8.25+(7.959-7.406)/2.904):time>start-lead-.23&&time<stop+exit+.21
     if(!root.visible)return
     const effect=i===1||i===3?1:windowAt(time,start-lead-.23,start-.04,stop+.01,stop+exit+(i===2?.018:.21))
     const slide=clamp((time-start)/(stop-start))
     const extra=narrow?Math.max(0,w/ratio*1.17-10.6):0
     root.position.set(v.x+(narrow?[-1.36,-2.306,-.36,0,0][i]:0),
       v.y+(narrow?(i===3?2.31:1.18)+extra*.53:i===0||i===1||i===4?.89:0),v.z)
     root.scale.y=Math.max(.0001,effect)
     if(i===0){
       // Raise the whole sign from behind the quay, never a flattened
       // edge through the harbour title.
       root.scale.y=1
       const raised=windowAt(time,.065,.518,1.806,2.263)
       root.position.y-=14*(1-raised)
       if(!raised){root.visible=false;return}
     }
     if(i===1)root.position.y=narrow?5.593:5.112
     if(i===3){
       root.rotation.y=0
       root.position.set(places.cinema,.405+projection(ratio).y,-25.954)
     }
     structures[i][+!narrow].shell.visible=false;shell.visible=true
     // Keep the campus sign in the distance without taking the shared
     // lettering surface away from the harbour introduction.
     if(i===1&&time<2.54)return
     const id=beats.findIndex((entry,j)=>j>=v.first&&j<=v.last&&entry.end>time)
     const current=i===1?(time<7.5?1:3):id<0?v.last:id
     if(k>0&&i!==3){
      // View eases from the follow camera to a shallow dolly parallel to the façade.
      local.copy(hero).sub(root.position).applyAxisAngle(new T.Vector3(0,1,0),-v.yaw)
      // Match the deck to 93% of the frame and keep lettering above head height.
      const depth=Math.max(.5,local.z)
      const span=Math.max(h*(i===3?1.88:1.93),w/ratio*(narrow?1.26:i===3?1.1:1.39),
        (-local.y+depth*.356)/.555,depth*.829+5.67)
      const distance=span/(2*Math.tan(Math.PI/8))
      const margin=Math.max(0,(span*ratio-w)*.43)
      const off=T.MathUtils.clamp(local.x*(narrow?.414:.55)+v.side*.22,-margin,margin)
      const dx=T.MathUtils.clamp(local.x-off,-1.52,1.52)*(narrow?.66:1)
      const height=Math.min(-span*.108,local.y+.431*(span-depth*.828))
      const dolly=(slide-.5)*(narrow?.225:.88)+.065*Math.sin(t*.65)
      origin.set(off,height,0).applyQuaternion(root.quaternion).add(root.position)
      end.set(off+dx+dolly,height+.08,distance).applyQuaternion(root.quaternion).add(root.position)
      cam.lerp(end,k);aim.lerp(origin,k)
      look=k
     }

     root.add(screen);screen.visible=true;screen.scale.set(w,h,1)
     const entry=beats[current],item=entry.project===undefined?null:projects[entry.project]
     const file=item?.images?.[entry.slide??0]||entry.logo
     const img=file?image(file):undefined
     const key=[current,narrow,ready,img?.naturalWidth,w.toFixed(3),h.toFixed(3)].join('/')
     if(key!==previous||lastImg!==img){
       previous=key;lastImg=img
       const width=narrow?980:i===3?2048:1600
       if(wall.width!==width||wall.height!==Math.round(width*h/w)){
         texture.dispose()
         wall.width=width;wall.height=Math.round(width*h/w)
       }
       paint(wall,entry,current,narrow,i)
       texture.needsUpdate=true
     }
   })
   return look
  },
  project(camera:T.Camera,award?:T.Mesh<T.PlaneGeometry>){
   const handle=document.getElementById('wall-hit')
   if(!handle)return
   handle.hidden=!screen.visible&&!award
   if(handle.hidden)return
   const points=corners.map(p=>{
     const pos=p.clone()
     if(award){pos.x*=award.geometry.parameters.width;pos.y*=award.geometry.parameters.height}
     return pos.applyMatrix4((award??screen).matrixWorld).project(camera)
   })
   const xs=points.map(v=>(v.x+1)*50),ys=points.map(v=>(1-v.y)*50)
   handle.style.cssText='left:'+Math.min(...xs)+'%;top:'+Math.min(...ys)+'%;width:'+(Math.max(...xs)-Math.min(...xs))+'%;height:'+(Math.max(...ys)-Math.min(...ys))+'%'
  },
  dispose(){texture.dispose()}
 }
}




