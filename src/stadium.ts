import * as T from 'three'
import {Blocks,glows,random} from './blocks'
import {sign,banner} from './signs'
import {machinery} from './machinery'
import {places} from './locations'
import {people} from './people'
import {smooth,windowAt} from './story'

const ink='#182442',steel='#445270',white='#fff2c8',yellow='#ffb833',orange='#ff632e',teal='#41ecce'
const mix=T.MathUtils.lerp
type Screen=T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>
export type SiteVisit={
 blend:number,gear:number,don:number,check:number,present:number,facing:number,screen?:Screen
}

function report(parent:T.Group,portrait:boolean){
 const w=portrait?4.35:7.84,h=portrait?5.07:3.87,y=2.84+h/2
 const frame=new Blocks()
 const b=frame.box
 for(const s of [-1,1]){
   const x=(w*.5-.25)*s
   b(x,1.51,0,.21,3.02,.26,steel)
   b(x,.174,0,.56,.35,.49,ink)
   for(let i=0;i<7;i++)b(x,.51+i*.167,.14,.22,.167,.022,i%2?ink:yellow)
   for(const j of [-1,1]){
     b(s*w*.5,y+j*h*.5,.09,.302,.31,.187,yellow)
     b(s*w*.5,y+j*h*.5,.19,.112,.115,.042,white)
   }
 }
 b(0,y,0,w+.226,h+.22,.232,ink)
 b(0,y,.084,w+.123,h+.123,.092,yellow)
 const root=frame.finish();parent.add(root)
 const screen=sign(root,0,y,.154,w,h,(g,W,H)=>{
   const unit=portrait?.862:1
   g.scale(unit,unit)
   const width=W/unit,height=H/unit
   const rect=(x:number,y:number,w:number,h:number,c:string)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
   const label=(words:string,x:number,y:number,size:number,fg=white,max=width-2*x)=>{
     g.fillStyle=fg;g.font=size+'px "Jersey 10", monospace';g.textAlign='left'
     g.fillText(words,x,y,max)
   }
   rect(0,0,width,height,'#0c2036')
   for(let i=10;i<width;i+=44)rect(i,0,2,height,'#112b43')
   for(let j=10;j<height;j+=44)rect(0,j,width,2,'#112b43')
   rect(24,23,width-48,105,yellow)
   label('KERJA PRAKTIK',61,104,91,ink)
   g.textAlign='right';g.fillText('3 BULAN',width-61,104)
   label('Stadion Sepak Bola',64,portrait?321:260,portrait?184:146,white)
   const rows=portrait?[
     ['Memantau pekerjaan','di lapangan'],['Mengawasi progres','konstruksi'],['Mendukung penerapan','dasar K3']
   ]:[['Memantau pekerjaan lapangan'],['Mengawasi progres konstruksi'],['Mendukung penerapan dasar K3']]
   rows.forEach((lines,i)=>{
     const top=(portrait?399:305)+i*(portrait?514:108)
     rect(68,top, width-136,4,'#25546b')
     const k=top+(portrait?116:56)
     rect(75,k-35,70,70,'#205260')
     for(let j=0;j<3;j++)rect(87+j*9,k+j*9,13,13,teal)
     for(let j=0;j<5;j++)rect(104+j*8,k+17-j*9,13,13,teal)
     lines.forEach((line,j)=>label(line,185,k+(portrait?56:31)+j*154,portrait?162:91,'#edfff9',width-235))
   })
   rect(67,height-109,width-134,5,teal)
   label('BUKA RINCIAN  +',75,height-32,portrait?81:70,teal)
   for(let i=0;i<8;i++)rect(width-92-i*36,height-78,18,39,i<2?white:yellow)
 })
 return {root,screen}
}

function entrance(site:T.Group){
 const wall=new Blocks(),b=wall.box,n=wall.neon
 const front=wall.group;site.add(front)
 const gates:T.Group[]=[]
 for(const s of [-1,1]){
   const x=s*2.561
   // Ribbed hoarding and the two sliding leaves, behind the gateposts.
   b(7.12*s,1.75,-.44,9.19,3.59,.335,ink)
   for(let j=0;j<35;j++)b(s*(2.83+j*.259),1.756,-.23,.218,3.47,.155,j%4===1?'#456483':'#365476')
   b(7.15*s,.55,-.117,9.17,.095,.161,yellow)
   b(7.15*s,3.55,-.215,9.17,.192,.68,steel)
   b(x,2.32,.06,.55,4.68,.78,steel)
   b(x,1.15,.268,.622,2.33,.61,ink)
   for(let j=0;j<6;j++)b(x,.26+j*.36,.59,.634,.167,.044,yellow,0,-s*.26)
   n(x,3.07,.482,.157,1.08,.04,teal)
   b(x,4.747,0,.55,.26,.44,ink)
   n(x,4.99,0,.321,.255,.323,'#ff5a23')
   const leaf=new Blocks()
   leaf.box(0,1.912,.064,2.31,3.79,.185,'#273955')
   for(let j=-5;j<=5;j++)leaf.box(j*.205,1.84,.165,.184,3.478,.084,'#416077')
   for(const h of [.16,1.42,2.79,3.648])leaf.box(0,h,.225,2.33,.13,.115,ink)
   for(let i=0;i<4;i++)for(const j of [-1,1])leaf.neon(s*(.736-i*.136),2.12+j*i*.152,.289,.168,.178,.04,yellow)
   leaf.box(-s*1.084,1.88,.237,.12,3.76,.146,ink)
   leaf.neon(-s*1.008,1.877,.312,.06,3.53,.05,'#ffac3a')
   const sliding=leaf.finish();front.add(sliding);gates.push(sliding)
   b(s*4.47,2.15,.017,2.75,1.83,.214,ink)
   b(s*4.47,2.15,.136,2.61,1.71,.067,s===1?'#137a72':yellow)
   if(s===1){
      n(4.47,2.48,.19,.226,.795,.051,white);n(4.47,2.48,.19,.795,.238,.051,white)
   }else{
      b(-4.47,2.46,.193,1.05,.53,.041,ink);b(-4.47,2.764,.193,.689,.122,.043,ink)
      b(-4.47,2.241,.193,1.45,.126,.043,ink);b(-4.47,2.692,.22,.112,.35,.036,yellow)
   }
 }
 b(0,4.194,.065,5.88,1.02,1.15,ink)
 b(0,4.732,.102,5.98,.156,1.31,yellow)
 n(0,3.697,.583,4.66,.083,.159,white)
 banner(front,0,4.211,.651,5.53,.826,'PROYEK STADION',white,ink)
 banner(front,-4.47,1.738,.218,2.41,.594,'WAJIB APD',ink,yellow)
 banner(front,4.47,1.738,.219,2.41,.594,'UTAMAKAN K3',white,'#137a72')
 wall.finish()
 return {front,gates}
}

// The lane, hoarding and stadium occupy one continuous island, including the
// access ramp where the visitor leaves the public boardwalk.
function grounds(site:T.Group){
 const field=new Blocks(site),b=field.box,n=field.neon
 const rng=random(312),light=glows(site)
 b(0,-.525,-14,23.45,1.07,28.52,'#ac7558')
 b(0,-.432,2.365,4.46,.884,4.735,'#586078')
 for(let j=0;j<16;j++)b(0,.024,4.44-j*.635,4.28,.032,.619,j%2?'#7c7683':'#837e89')
 b(0,.028,-4.54,22.83,.036,3.37,'#777580')
 for(let i=0;i<265;i++){
   const x=rng()*22-11,z=-rng()*14.9
   if(Math.abs(x)<2.28||Math.abs(z+4.54)<1.78)continue
   b(x,.019,z,.073+rng()*.54,.027,.059+rng()*.102,i%2?'#c18a5c':'#85504a')
 }
 function cone(x:number,z:number){
  b(x,.084,z,.506,.108,.497,ink)
  for(let j=0;j<5;j++){
    const w=.367-.057*j
    b(x,.196+.115*j,z,w,.118,w,j===2||j===4?white:orange)
  }
 }
 for(const s of [-1,1]){
   b(1.974*s,.054,.75,.124,.035,7.3,yellow)
   b(2.176*s,.194,2.226,.16,.32,4.406,ink)
   for(let j=0;j<8;j++)b(2.176*s,.213,.344+j*.529,.175,.253,.266,yellow)
   for(let j=0;j<4;j++)b(2.16*s,.55,.316+1.32*j,.112,1.1,.125,steel)
   for(const h of [.61,1.118])b(2.16*s,h,2.226,.097,.097,4.266,h===.61?steel:yellow)
   cone(s*1.725,4.126);cone(s*2.1,-2.583)
   for(let j=0;j<6;j++)b(.34*s+j*.056*s,.058,3.04-j*1.037,.57,.027,.137,white,-s*.734)
   // Steel scaffold with X-bracing down the sides.
   for(let i=0;i<7;i++){
    const z=-4-3*i
    b(10.568*s,3.52,z,.145,7.04,.144,'#a3aed2')
    for(let j=0;j<3;j++){
      const y=.71+j*2.17
      b(10.627*s,y,z,.135,.128,3.12,yellow)
      b(10.863*s,y+1.33,z,1.6,.185,3.12,steel)
      if(i<6)for(const k of [-1,1])b(10.57*s,y+.417,z-1.5,.072,.071,3.616,'#91a6c2',0,0,k*.57)
    }
   }
   for(let j=0;j<9;j++){
     const z=-15.56-j*.945
     b(s*9.68,.04,z,1.632,.048,.87,j%2?steel:ink)
   }
 }
 for(let i=-9;i<=9;i++){
   b(i*1.13,.089,-6.112,.924,.06,.118,yellow)
   if(i%3===0){
     b(i*1.13,.447,-6.453,.103,.875,.109,ink)
     b(i*1.13,.147,-6.453,.412,.313,.428,orange)
     n(i*1.13,.892,-6.453,.134,.104,.133,white)
   }
 }
 for(let i=0;i<72;i++)b(-10.168+i*.287,.726,-6.453,.3,.151,.064,i%2?ink:yellow)
 for(const i of [-8.29,-3.78,1.68,6.38,9.41])cone(i,-5.819)
 // Alternating turf, pitch lines and netting just beyond the truck lane.
 for(let j=0;j<16;j++)b(-8.434+j*1.125,.072,-19,1.129,.105,8.23,j%2?'#369775':'#2a8866')
 for(const z of [-15.11,-20.49,-22.86])b(0,.14,z,z===-20.49?9.63:17.25,.026,.092,white)
 for(const s of [-1,1]){
   b(s*8.58,.14,-19,.093,.033,7.802,white)
   b(s*4.8,.14,-21.686,.086,.032,2.42,white)
   b(s*2.53,1.25,-22.48,.147,2.27,.155,white)
   b(s*2.53,1.252,-22.936,.092,2.402,.073,white,0,0,-.39)
 }
 b(0,2.355,-22.48,5.217,.147,.152,white)
 for(let j=-10;j<=10;j++)b(j*.239,1.24,-23,.027,2.28,.025,'#b2cebf')
 for(let j=0;j<9;j++)b(0,.334+j*.226,-23,5.015,.025,.027,'#b2cebf')
 for(let j=0;j<=14;j++){
   const a=Math.PI*j/14
   b(2.04*Math.cos(a),.147,-15.11-2.04*Math.sin(a),.105,.035,.48,white,-a)
 }
 // The stands rise behind the pitch. A luminous trim edges the cantilever roof.
 for(let row=0;row<9;row++){
   const y=.87+row*.554,z=-23.75-row*.53
   b(0,y*.5,z,23.3,y,.548,steel)
   for(let k=-19;k<=19;k++){
     if(Math.abs(k)%10===5)continue
     const x=k*.588,color=row===3||row===4?'#f9ad39':(k+row)%3?'#399fce':'#4869b5'
     b(x,y+.175,z,.522,.33,.387,color);b(x,y+.416,z-.156,.495,.38,.109,color)
   }
 }
 for(let i=-3;i<=3;i++){
   b(i*3.77,3.83,-28.38,.213,7.66,.308,ink)
   b(i*3.77,6.995,-26.091,.173,.169,5.29,steel,0,0,-.269)
   b(i*3.77,7.597,-26.182,.18,.18,5.257,ink)
 }
 b(0,7.796,-26.205,23.818,.236,5.52,steel)
 n(0,7.714,-23.416,23.896,.116,.172,teal)
 banner(site,0,6.827,-24.57,7.44,1.15,'STADION  •  SEPAK BOLA',white,'#156b75')
 for(const s of [-1,1]){
   for(const z of [-21.89,-10.38]){
    const x=s*(z<-15?7.24:9.52),y=z<-15?9.54:8.08
    b(x,y*.5,z,.295,y,.292,steel)
    b(x,y,z,3.56,1.697,.218,ink)
    for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)n(x+i*.465,y+j*.495,z+.151,.387,.404,.177,j===1?white:'#ccf6ff')
    light.add(x,y,z+.43,14,'#80ecff')
   }
 }
 // Survey instrument facing the pitch.
 const sx=-4.811,sz=-5.48
 for(let k=0;k<3;k++){
   const angle=k*2.094
   b(sx+.24*Math.sin(angle),.607,sz+.24*Math.cos(angle),.073,1.219,.071,yellow,angle,0,-.399)
 }
 b(sx,1.231,sz,.396,.17,.41,ink)
 b(sx,1.42,sz,.298,.272,.378,yellow)
 b(sx,1.468,sz,.462,.159,.192,steel)
 n(sx+.236,1.47,sz,.039,.12,.126,teal)
 // Timber workbench and steel stock by the fabrication team.
 b(-1.13,.33,-5.62,1.042,.566,.548,'#844530')
 b(-1.13,.649,-5.62,1.136,.107,.613,steel)
 for(let j=0;j<6;j++)b(6.86,.21+j*.326,-8.32,3.69,.31,.989,j%2?'#af6843':'#ca7648')
 field.finish()
 return light.finish()
}

// Short bursts of voxel highlights punctuate the equipment change and
// the two impacts on the steel workbench. They use the same clock as the poses.
function accents(site:T.Group){
 const glints=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),42)
 glints.frustumCulled=false
 const part=new T.Object3D(),color=new T.Color()
 for(let i=0;i<42;i++)glints.setColorAt(i,color.set(i%3===1?white:i%3===2?yellow:'#ff9741'))
 site.add(glints)
 return (time:number,beat:number)=>{
   let count=0
   function fleck(x:number,y:number,z:number,w:number,h:number,angle:number){
     part.position.set(x,y,z);part.scale.set(w,h,w);part.rotation.z=angle
     part.updateMatrix()
     glints.setMatrixAt(count++,part.matrix)
   }
   for(let j=0;j<7;j++){
     const k=(time-12.413-j*.0064)/.082
     if(k<=0||k>=1)continue
     const a=j*.966,s=.056*Math.sin(k*Math.PI)
     const x=Math.cos(a)*(.691+k*.466),y=1.611+.762*Math.sin(a)+k*.497
     fleck(x,y,3.597,s,4.72*s,0)
     fleck(x,y,3.597,s,3.36*s,Math.PI*.5)
   }
   const age=(beat-(beat>1.065?1.065:.382))/.411
   if(age>0&&age<1){
     for(let j=0;j<16;j++){
       const a=j*2.4,reach=(.55+.26*Math.sin(j))*age
       fleck(-1.136+reach*Math.sin(a),.75+age*(1.59+.336*Math.cos(a)-1.654*age),-5.621+reach*Math.cos(a),.028*(1-age),.112*(1-age),-.813*Math.sin(a))
     }
   }
   glints.count=count;glints.visible=count>0
   if(count)glints.instanceMatrix.needsUpdate=true
 }
}

export function stadium(scene:T.Scene){
 const site=new T.Group()
 site.position.set(places.stadium,0,-16);scene.add(site)
 const origin=site.position
 const lights=grounds(site),{front,gates}=entrance(site)
 const operate=machinery(site),crew=people(site,7),spark=accents(site)
 const signs=[report(site,false),report(site,true)]
 const from=new T.Vector3(),to=new T.Vector3(),tmp=new T.Vector3()
 function local(v:T.Vector3,x:number,y:number,z:number){return v.set(x,y,z).add(origin)}
 function projectGate(camera:T.Camera,time:number){
   const hit=document.getElementById('stadium-hit')
   if(!hit)return
   hit.hidden=time<12.184||time>12.638
   if(hit.hidden)return
   const a=local(from,-2.29,3.79,.292).project(camera)
   const b=local(to,2.29,.07,.292).project(camera)
   hit.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
 }
 function update(time:number,t:number,ratio:number,hero:T.Vector3,eye:T.Vector3,aim:T.Vector3):SiteVisit|undefined{
   site.visible=time>11.48&&time<14.72
   if(!site.visible)return
   const leaving=time>13.608
   const u=leaving?13.27-(time-13.608)*3.1:time
   const blend=windowAt(time,12.08,12.216,13.93,14)
   const narrow=ratio<1.08
   const gate=smooth(12.547,12.705,u)
   // The gate surrounds the frustum at the threshold. Remove it here so
   // the following wide shot can pull back past the entrance.
   front.visible=u<12.852
   gates.forEach((leaf,i)=>leaf.position.x=(i?1:-1)*(1.155+gate*2.37))
   lights.time.value=t
   const reveal=windowAt(time,13.113,13.233,13.628,13.714)
   const board=signs[+narrow]
   signs[+!narrow].root.visible=false
   board.root.visible=reveal>0
   board.root.position.set(4.374,-(1-reveal)*8.1,-6.87)
   operate(t)
   const beat=t%4.8
   spark(time,beat)
   const hammer=1-windowAt(beat,.138,.382,.458,.747)-windowAt(beat,.823,1.065,1.14,1.46)
   crew.actor(3,t,-1.468,.039,1.164,.773,0,'worker',.98*windowAt(u,12.227,12.353,12.56,12.705),1.084)
   crew.actor(2,t,-5.403,.045,-5.414,1.67,0,'surveyor',0,1.099)
   crew.actor(5,t,-.803,.045,-4.806,Math.PI,0,'fitter',hammer,1.008)
   crew.actor(7,t,1.336,.031,-7.81,-.406,0,'worker',.47+.436*Math.sin(t*2),1.13)
   crew.actor(4,t,7.56+1.921*Math.sin(t*.743),.05,-4.11,Math.PI/2+.5*Math.PI*(1-Math.tanh(6*Math.cos(t*.743))),.81*Math.sin(t*7),'worker',0,1.08)
   crew.actor(6,t,-8.365,.028,-9.759,1.264,0,'worker',.64+.285*Math.sin(t*3.18),1.19)
   crew.actor(8,t,10.74,2.132,-7.188,-1.54,0,'worker',.6+.39*Math.sin(t*2.496),.94)
   crew.finish()
   if(!blend)return
   // All movements are functions of the same scroll position, including exit.
   const stepIn=smooth(12.128,12.292,u),enter=smooth(12.624,12.882,u)
   const left=smooth(12.816,12.947,u),right=smooth(13.003,13.218,u)
   const gear=smooth(12.314,12.444,u),don=windowAt(u,12.289,12.366,12.432,12.516)
   const pose=windowAt(time,13.181,13.261,13.608,13.688)
   const stop=narrow?4.03:2.708
   const x=leaving?stop*smooth(12.862,13.198,u):mix(-2.726*left,stop,right)
   const z=6-stepIn*2.756-enter*7.142
   hero.lerp(local(tmp,x,.04*stepIn,z),blend)
   let facing=leaving?-.651*windowAt(u,12.852,12.967,13.123,13.236):
     Math.PI*(1-windowAt(u,12.221,12.302,12.493,12.64))+
     1.522*windowAt(u,12.824,12.908,12.934,13.025)-1.629*smooth(12.978,13.069,u)
     -1.742*smooth(13.155,13.233,u)
   facing+=.21*pose
   const gearView=windowAt(u,12.213,12.328,12.463,12.576)*(leaving?0:1)
   const tracking=smooth(12.542,12.746,u)
   const pan=smooth(12.824,12.934,u)
   const arrive=windowAt(u,12.84,12.918,13.038,13.17)
   const cameraX=x*(.9+.08*pan)+.623*gearView-1.275*arrive*(narrow?.226:1)
   const gateZ=narrow?Math.max(17.7,8.32/ratio):12.806
   const camZ=mix(mix(gateZ,narrow?8.847:7.866,gearView),z+(narrow?5.36:5.246),tracking)
   const viewZ=camZ+pan*(narrow?2.87:2.592)
   const viewY=mix(3.385-1.57*gearView,1.91,tracking)+pan*(narrow?1.17:1.791)
   local(from,cameraX,viewY,viewZ)
   local(to,x-.372*pan*(1-right),mix(2.228-1.073*gearView,1.203,tracking)+pan*(narrow?.95:1.36),mix(.729+gearView*2.68,z,tracking)-pan*3.23)
   // Move in for the inspection, then lift above the access lane so that
   // the suspended load, pitch and truck route are all visible together.
   const inspect=windowAt(time,12.902,12.953,12.986,13.045)
   from.lerp(local(tmp,x-(narrow?1.91:3.46),2.453,narrow?1.647:.415),inspect)
   to.lerp(local(tmp,x-(narrow?.387:.125),1.49,-4.386),inspect)
   const overview=windowAt(time,13.002,13.085,13.113,13.207)
   from.lerp(local(tmp,narrow?x:-4.18+right*4.07,9.291,11.47),overview)
   to.lerp(local(tmp,narrow?x:1.039,5.263,-10.416),overview)
   // Keep the subject below the board and away from the navigation controls.
   const span=narrow?Math.max(11.3,5.64/ratio):Math.max(9.76,10.15/ratio)
   const focusX=narrow?4.374:3.956
   const focusY=narrow?3.152:2.973
   const distance=span*1.207107
   from.lerp(local(tmp,focusX+.158*Math.sin(t*.427),focusY+.169,-6.717+distance),pose)
   to.lerp(local(tmp,focusX,focusY,-6.717),pose)
   eye.lerp(from,blend);aim.lerp(to,blend)
   return {blend,gear,don,check:windowAt(time,12.911,12.952,13.003,13.044),present:pose*(.92+.076*Math.sin(t*2)),facing,
     screen:reveal>.96?board.screen:undefined}
 }
 return {update,projectGate}
}


