import * as T from 'three'
import {Blocks} from './blocks'
import {skills} from './content'
import {labPages,smooth} from './story'

const pixel='"Jersey 10", monospace',mono='"IBM Plex Mono", monospace'
const ink='#101631',cream='#fff1c5',aqua='#70ffdf',gold='#ffcc60',rose='#ff799f'
const tabs=[aqua,gold,rose]
const labels=['Teknik Sipil & K3','Pengembangan Software','AI, Game & Cybersecurity']
const tabTop=.118,tabHeight=.153,tabLeft=.032,tabWidth=(1-2*tabLeft)/3
const z=-10.08,tilt=.414

// Each app has its own pixel illustration on a miniature isometric plinth.
function emblem(g:CanvasRenderingContext2D,page:number,x:number,y:number,size:number){
 const accent=tabs[page]
 g.save();g.translate(x-size/2,y-size/2);g.scale(size/64,size/64)
 function b(x:number,y:number,w:number,h:number,c:string){
   g.fillStyle=c;g.fillRect(x,y,w,h)
 }
 for(let j=0;j<=12;j++){
   const d=2*Math.abs(6-j)
   b(7+d,49+j,50-2*d,3,'#23315a')
   b(7+d,47+j,50-2*d,2,accent)
   b(10+d,47+j,44-2*d,1,'#304374')
 }
 for(const [x,y] of [[7,16],[56,8],[48,22],[12,39],[41,5]]){
   b(x-2,y,5,1,cream);b(x,y-2,1,5,cream)
 }
 if(!page){
   for(const [x,y,w,c] of [[24,9,18,'#278f9a'],[13,23,17,'#557dd5'],[36,31,15,'#4263b2'] ] as const){
     b(x+3,y-3,w-6,4,'#3b508e');b(x,y,w,52-y,c)
     b(x,y,w,3,cream);b(x,y+3,3,49-y,accent)
     b(x+w-4,y+3,4,49-y,'#213664')
     for(let l=y+6;l<49;l+=6)for(let j=4;j<w-4;j+=4)b(x+j,l,2,3,(l+j)%3?gold:ink)
   }
   b(32,0,1,8,cream);b(31,0,3,2,rose)
   b(29,46,8,7,ink);b(31,47,4,6,gold)
 }else if(page===1){
   b(8,13,48,36,ink);b(6,11,48,36,'#6682ba');b(6,11,48,6,cream)
   b(9,17,42,27,ink)
   for(let j=0;j<3;j++)b(9+4*j,13,2,2,[rose,gold,'#1a947a'][j])
   for(let j=-6;j<=6;j++){
     b(13+Math.abs(j),30+j,4,1,aqua);b(43-Math.abs(j),30+j,4,1,aqua)
     b(29-Math.floor(j/2),30+j,3,1,gold)
   }
   b(3,47,54,3,cream);b(6,50,48,2,'#b37973');b(25,47,11,2,'#df9d47')
 }else{
   b(31,7,2,13,gold);b(29,5,6,6,rose);b(30,6,2,2,cream)
   b(26,39,12,12,'#7081af');b(22,43,20,8,cream)
   b(29,45,6,3,rose)
   b(8,23,48,11,gold);b(13,18,38,22,'#be8ab1')
   b(15,16,34,22,cream);b(18,21,28,14,ink)
   for(const x of [24,37])b(x,24,3,8,aqua)
   b(12,42,6,6,cream);b(46,42,6,6,cream)
 }
 g.restore()
}

function paint(canvas:HTMLCanvasElement,page:number,portrait:boolean){
 const g=canvas.getContext('2d')!,W=canvas.width,H=canvas.height
 const fg=tabs[page],app=skills[page]
 const rect=(x:number,y:number,w:number,h:number,c:string)=>{
   g.fillStyle=c;g.fillRect(Math.round(x*W),Math.round(y*H),Math.ceil(w*W),Math.ceil(h*H))
 }
 const text=(s:string,x:number,y:number,size:number,width:number,c:string,font=pixel,centre=false)=>{
   g.font=(font===mono?'500 ':'')+size*W+'px '+font
   g.fillStyle=c;g.textAlign=centre?'center':'left';g.textBaseline='middle'
   g.fillText(s,x*W,y*H,width*W)
 }
 const bg=g.createLinearGradient(0,0,W,H)
 bg.addColorStop(0,'#12365a');bg.addColorStop(.55,'#111b3e');bg.addColorStop(1,'#25193f')
 g.fillStyle=bg;g.fillRect(0,0,W,H)
 for(let j=0;j<44;j++){
   rect(j/36,0,.001,1,'#96dfff0b')
   rect(0,j*W/H/36,1,.001,'#96dfff0b')
 }
 rect(0,0,1,.098,ink)
 for(let j=0;j<3;j++)rect(.034+.018*j,.039,.012,.022,tabs[j])
 text('DHAFIR   /   KEAHLIAN',.111,.054,portrait?.05:.04,.6,'#d3edff')
 text('0'+(page+1)+' / 03',.814,.054,portrait?.045:.037,.152,fg)
 skills.forEach((skill,i)=>{
   const x=tabLeft+i*tabWidth
   rect(x,tabTop,tabWidth-.007,tabHeight,i===page?fg:'#344271')
   rect(x,tabTop,tabWidth-.007,.006,i===page?'#fffbe1':'#536497')
   text(skill[2],x+tabWidth*.49,tabTop+tabHeight*.525,portrait?.067:.049,tabWidth*.87,i===page?ink:'#d7deff',pixel,true)
 })
 const start=portrait?.05:.299
 if(portrait){
   emblem(g,page,W*.144,H*.405,W*.196)
 }else{
   emblem(g,page,W*.148,H*.579,W*.239)
   rect(.27,.338,.002,.492,fg+'42')
 }
 const titleX=portrait?.271:start
 text(labels[page],titleX,.396,portrait?.071:.069,.965-titleX,cream)
 app[3].forEach((line,i)=>{
   const y=(portrait?.55:.52)+i*(portrait?.094:.096)
   rect(start,y-.009,.009,.014,fg)
   text(line,start+(portrait?.036:.024),y,portrait?.042:.031,.944-start,'#f8f7ff',mono)
 })
 rect(.032,.898,.932,.003,fg+'70')
 text('Buka rincian  +',.045,.95,portrait?.055:.042,.48,fg)
 for(let j=0;j<5;j++)rect(.863+.022*j,.957-.01*j,.013,.011+.01*j,j>page+1?'#54628e':fg)
}

// The virtual display and the three hit regions share the very same UV bounds.
export function terminal(room:T.Group){
 const canvas=document.createElement('canvas'),map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const material=new T.MeshBasicMaterial({map,fog:false})
 const versions=[false,true].map(portrait=>{
   const w=portrait?1.61:2.54,h=portrait?1.97:1.42,y=portrait?2.36:2.075
   const shell=new Blocks(),b=shell.box,n=shell.neon
   const group=shell.group
   room.add(group);group.position.set(0,y,z);group.rotation.x=-tilt
   b(0,0,-.29,w+.16,h+.17,.39,'#876580')
   b(0,-.036,-.133,w+.302,h+.402,.199,'#f2b58a')
   b(0,-.026,-.102,w+.275,h+.36,.177,'#ffdfb5')
   b(0,0,-.049,w+.093,h+.096,.092,'#583758')
   b(0,0,-.023,w+.046,h+.046,.042,'#140f29')
   for(let j=0;j<11;j++)b(-w*.5+.038*j,-h*.5-.13,0,.018,.076,.026,'#583a55')
   for(let j=0;j<3;j++)b(w*.5-.211-.091*j,-h*.5-.13,0,.068,.049,.043,'#684465')
   n(w*.5-.033,-h*.5-.13,.012,.083,.044,.038,aqua)
   b(0,-h*.5-.137,.003,.084,.084,.037,'#cb714d',0,Math.PI/4)
   n(0,-h*.5-.137,.027,.044,.044,.025,gold,0,Math.PI/4)
   shell.finish()
   const surface=new T.Mesh(new T.PlaneGeometry(w,h),material)
   group.add(surface)
   const pointer=new Blocks()
   const shape=['##.......','#w#......','#ww#.....','#www#....','#wwww#...','#wwwww#..','#wwwwww#.','#www####.','#w#w#....','##.#w#...','...#w#...','....#....']
   shape.forEach((r,i)=>[...r].forEach((q,j)=>{if(q!=='.')pointer.neon(j*.009,-i*.009,0,.0094,.0094,.008,q==='#'?ink:'#fffad1')}))
   group.add(pointer.finish())
   return {group,w,h,y,surface,cursor:pointer.group}
 })
 let page=-1,vertical=false,lastChange=0,from=0,dirty=true
 void Promise.all([document.fonts.load('500 30px '+mono),document.fonts.load('54px '+pixel)]).then(()=>dirty=true)
 return (time:number,t:number,ratio:number,boot:number,eye:T.Vector3,aim:T.Vector3)=>{
   const portrait=ratio<1.12
   const {w,h,y,surface,cursor}=versions[+portrait]
   versions[+!portrait].group.visible=false;versions[+portrait].group.visible=true
   const index=+(time>=labPages[1]) + +(time>=labPages[2])
   if(dirty||page!==index||portrait!==vertical){
     if(canvas.width!==(portrait?1080:1620)){
       map.dispose()
       canvas.width=portrait?1080:1620;canvas.height=Math.round(canvas.width*h/w)
     }
     from=page<0?index:page;page=index;vertical=portrait;lastChange=t
     paint(canvas,page,portrait);map.needsUpdate=true;dirty=false
   }
   const press=t>0?smooth(0,.27,t-lastChange):1
   cursor.visible=boot>.89
   cursor.position.set(w*(tabLeft+tabWidth*(from+(page-from)*press+.84)-.5),h*(.51-tabTop-tabHeight*.83)+Math.sin(t*2.01)*.008,.012)
   cursor.scale.setScalar((.83+.17*press)*(portrait?1.09:1))
   material.color.setScalar(.015+.985*boot)
   const distance=Math.max(h/.636,w/(ratio*(portrait?.88:.791)))*1.20711
   aim.set(0,y-.035,z)
   eye.set(.012*Math.sin(t*.59),aim.y+Math.sin(tilt)*distance,z+Math.cos(tilt)*distance)
   return surface
 }
}
export function projectTabs(screen:T.Mesh<T.PlaneGeometry>|undefined,camera:T.Camera){
 const handle=document.getElementById('wall-hit')
 if(!handle||!screen)return
 const {width,height}=screen.geometry.parameters
 const project=(u:number,v:number)=>new T.Vector3((u-.5)*width,(.5-v)*height,0).applyMatrix4(screen.matrixWorld).project(camera)
 for(let i=0;i<3;i++){
   const el=document.getElementById('lab-tab-'+i)
   if(!el)continue
   const x=tabLeft+tabWidth*i,a=project(x,tabTop),b=project(x+tabWidth-.007,tabTop+tabHeight)
   el.style.cssText='display:block;left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
 }
}
