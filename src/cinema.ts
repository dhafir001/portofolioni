import * as T from 'three'
import {Blocks,random,projectorLight} from './blocks'
import {people} from './people'
import {places} from './locations'
import {smooth,windowAt,beats} from './story'

const red='#be224c',rose='#ff4879',wine='#551333',black='#160f2d',gold='#ffb347',cream='#fff1b4',blue='#67fbff'
const mix=T.MathUtils.lerp
const origin=new T.Vector3(places.cinema,.405,-8.89)
const V=T.Vector3
const star=['0001000','0011100','1111111','0111110','0011100','0110110']
function sign(parent:T.Group,words:string,x:number,y:number,z:number,w:number,h:number,color:string,bg:string){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=Math.round(1024*h/w)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const draw=()=>{
  const g=canvas.getContext('2d')!,H=canvas.height
  g.fillStyle=bg;g.fillRect(0,0,1024,H)
  g.fillStyle=color;g.strokeStyle=color;g.lineWidth=H*.035;g.strokeRect(H*.06,H*.06,1024-H*.12,H*.88)
  g.textAlign='center';g.textBaseline='middle';g.font=H*.96+'px "Jersey 10",monospace'
  g.shadowBlur=H*.031;g.shadowColor=color;g.fillText(words,512,H*.49,949)
  tex.needsUpdate=true
 }
 draw();void document.fonts.load('50px "Jersey 10"').then(draw)
 const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
 label.position.set(x,y,z);parent.add(label);return label
}
export function projection(ratio:number){
 const portrait=ratio<1.15
 const span=portrait?12.12:Math.max(9.61,15.2/ratio)
 return {w:portrait?Math.min(7,ratio*span*.875):Math.min(16.38,ratio*span*.832),
   h:portrait?7.54:Math.min(6,span*.565),y:portrait?5.64:4.91,span,portrait}
}
export type Screening={pay:number,take:number,sit:number,watch:number,pass:number,inside:boolean,blend:number}

export function cinema(scene:T.Scene){
 const facade=new T.Group(),theatre=new T.Group()
 facade.position.copy(origin);theatre.position.copy(origin)
 scene.add(facade,theatre)
 const front=new Blocks(facade),b=front.box,n=front.neon
 const shutters:T.Group[]=[]
 const rng=random(1156)
 const trim=(x:number,y:number,z:number,size:number,c:string)=>{
    star.forEach((line,j)=>[...line].forEach((p,i)=>{if(+p)n(x+(i-3)*size,y+(2.5-j)*size,z,size*1.02,size*1.02,size,c)}))
 }
 // A stepped art deco canopy, two bays and a real passage down the central aisle.
 b(0,-1.07,-2.688,15.024,2.117,13.526,black)
 for(const side of [-1,1])b(side*7.244,2.44,-4.647,.315,4.981,9.521,black)
 b(0,5.011,-4.64,14.89,.16,9.394,black)
 for(let j=0;j<14;j++)for(let k=0;k<4;k++){
   b(j-6.5,.015,k+.45,.991,.036,.991,(j+k)%2?'#5b304b':'#472845')
 }
 b(0,.04,1.84,2.86,.031,3.8,'#a52244')
 for(const side of [-1,1]){
  b(side*4.52,2.49,-.54,5.83,5.1,.9,black)
  for(let j=0;j<8;j++)b(side*(1.71+.748*j),2.38,-.07,.669,4.89,.19,j%2?'#552046':'#3f2044')
  for(const j of [1.57,5.28,6.85]){
   b(side*j,2.27,.16,.386,4.5,.54,wine)
   n(side*j,2.3,.47,.102,4.12,.106,j>6?blue:gold)
   for(const k of [.17,3.42])b(side*j,k,.16,.556,.28,.71,'#965245')
  }
  n(side*1.376,.063,1.85,.053,.02,3.67,gold)
  const door=new Blocks()
  door.box(0,1.742,0,1.494,3.493,.13,'#39193e')
  for(let k=-2;k<=2;k++)door.box(k*.29,1.74,.091,.27,3.3,.081,k%2?wine:'#8a2443')
  door.neon(0,2.388,.161,.748,.748,.053,blue,0,.785)
  door.box(0,2.388,.199,.575,.575,.043,'#15183c',0,.785)
  for(const k of [-1,1])door.neon(k*.671,1.74,.15,.052,3.32,.059,gold)
  door.neon(-side*.532,1.18,.199,.082,.59,.069,cream)
  const leaf=door.finish();facade.add(leaf);shutters.push(leaf)
 }
 b(0,4.98,-.48,14.88,3.1,1.024,black)
 b(0,3.68,.68,15.13,.318,2.52,wine)
 for(const [i,c] of [gold,rose,cream].entries())n(0,3.56+i*.118,1.966,15.1,.049,.065,c)
 for(let i=0;i<30;i++)n(-7.22+i*.498,3.483,1.26,.19,.079,.198,cream)
 for(let j=0;j<5;j++){
   const w=14.6-1.04*j
   b(0,5.64+j*.241,-.34,w,.31,1.07,j%2?'#6d2542':'#3b173b')
   n(0,5.741+j*.241,.22,w,.078,.07,j%2?rose:gold)
 }
 b(0,4.792,1.363,11.75,1.99,.84,'#471439')
 sign(facade,'BIOSKOP  SENJA',0,4.798,1.794,9.59,1.62,cream,'#9a193e')
 for(const s of [-1,1]){
   trim(5.39*s,4.79,1.82,.122,gold)
   for(let j=0;j<3;j++)n(6.6*s,4.21+j*.42,.32,1.39,.139,.054,j===1?blue:rose)
 }
 const chase=new Blocks()
 for(let j=0;j<2;j++)for(let k=0;k<45;k++){
  const x=k*.264-5.81,y=3.89+j*1.85
  n(x,y,1.815,.13,.13,.059,'#d78944')
  if(k%3===0)chase.neon(x,y,1.864,.146,.146,.057,'#ffffd6')
 }
 const bulbs=chase.finish();facade.add(bulbs)
 sign(facade,'STUDIO   01',0,3.123,.493,2.75,.55,blue,'#181330')
 // Box office and ticket slot.
 b(-3.42,1.514,.156,3.22,2.95,.315,'#231529')
 b(-3.42,.522,.774,3.06,1.024,1.26,'#be2b4a')
 for(let j=0;j<13;j++)b(-4.82+j*.235,.525,1.434,.116,.826,.082,'#7f1c3a')
 b(-3.42,1.044,.939,3.25,.119,1.46,'#f1b260')
 n(-3.42,1.007,1.678,3.25,.045,.056,cream)
 sign(facade,'T I K E T',-3.42,2.837,1.42,3.08,.689,gold,'#391637')
 sign(facade,'BELI TIKET',-3.42,.589,1.508,1.917,.463,cream,'#8c2238')
 for(const side of [-1,1]){
  b(-3.42+side*1.464,1.64,.701,.144,3.23,.38,red)
  n(-3.42+side*1.464,2.078,.926,.079,1.934,.081,gold)
 }
 b(-4.39,1.322,1.164,.638,.437,.548,'#362044')
 n(-4.39,1.385,1.454,.47,.159,.045,blue)
 for(let j=0;j<4;j++)b(-4.55+.107*j,1.372,1.49,.06,.099,.042,black)
 // Striped popcorn kiosk with a backlit glass display.
 b(3.567,.516,1,3.02,.987,1.062,red)
 for(let j=0;j<8;j++)b(2.2+j*.389,.533,1.568,.166,.969,.067,cream)
 b(3.567,1.04,1,3.26,.157,1.317,wine)
 sign(facade,'POPCORN',3.56,2.82,1.267,2.97,.648,cream,'#912244')
 b(4.48,1.747,.56,1.04,1.33,.28,'#fb9e4f')
 for(let j=0;j<73;j++)b(4.08+rng()*.82,1.14+rng()*.55,.83+rng()*.52,.14,.116,.151,j%3?cream:gold)
 for(const side of [-1,1])b(4.484+side*.52,1.767,1.28,.069,1.298,.074,red)
 n(4.48,2.39,1.052,1.18,.112,.81,gold)
 front.finish()
 const cashiers=people(facade,4)
 const coinMesh=new Blocks()
 coinMesh.neon(0,0,0,.183,.247,.047,gold)
 coinMesh.neon(0,0,0,.242,.18,.047,gold)
 coinMesh.neon(0,0,.029,.082,.14,.033,cream)
 const coin=coinMesh.finish();facade.add(coin)
 const stub=new Blocks()
 stub.neon(0,0,0,.694,.324,.043,'#ffde88')
 stub.box(-.255,0,.028,.146,.323,.029,red)
 for(let i=0;i<6;i++)stub.box(.194+i*.024,0,.032,.009,.232,.014,black)
 for(let i=0;i<3;i++)stub.box(-.022,.085-i*.072,.031,i?.188:.26,.029,.016,wine)
 const ticket=stub.finish();facade.add(ticket)
 const ticketMark=sign(ticket,'A1',-.034,.027,.052,.272,.21,wine,'#ffde88')
 ticketMark.renderOrder=1
 // Auditorium with a marked aisle, folded velvet curtains and lit step edges.
 const auditorium=new Blocks(theatre),a=auditorium.box,l=auditorium.neon
 a(0,-.21,-9.54,23.8,.4,19.42,'#30102e')
 a(0,.01,-7.66,2.074,.044,15.48,'#80163a')
 a(0,5.61,-18.45,23.82,11.84,1,black)
 a(0,11.27,-9.27,23.7,.31,19.04,'#0c0c24')
 a(0,.38,-16.38,22,.74,2.79,'#4c1932')
 for(const side of [-1,1]){
   a(side*11.61,5.45,-9,.39,11.7,18.55,'#221538')
   for(let i=0;i<12;i++){
     const z=-.96-i*1.39
     a(side*11.15,5.21,z,.572,10.54,.47,i%2?wine:'#391344')
     l(side*10.82,4.445,z,.102,4.61,.067,i%2?'#cd653b':'#bd315b')
     l(side*1.016,.045,z,.063,.031,.728,gold)
     if(i%2===0)l(side*10.81,2.04,z,.116,.148,.26,cream)
   }
   for(let i=0;i<6;i++)a(side*(9.34+i*.309),5.62,-16.37,.442,10.85,.493,i%2?wine:'#791633')
 }
 // The aisle beside seat A1 stays clear for the character.
 const guests=people(theatre,20)
 const tints=['#886341','#7282aa','#734967','#916440','#4677a1','#44816e','#942341','#6c4c9f','#437694','#337f9b'].map(c=>new T.Color(c))
 const tint=new T.Color()
 const occupied:number[][]=[]
 const seat=(x:number,z:number,hero:boolean)=>{
  a(x,.24,z,.977,.405,.823,'#541634')
  a(x,.419,z-.094,.883,.177,.82,'#c52d46')
  a(x,.71,z+.315,.963,1.182,.246,'#6e1330',0,0,.078)
  a(x,1.302,z+.364,.838,.123,.243,'#aa2849')
  a(x,1.382,z+.396,.637,.056,.191,'#df4856')
  a(x,.88,z+.462,.733,.51,.051,'#951638')
  for(const side of [-1,1]){
   a(x+side*.513,.467,z,.115,.62,.8,'#24102a')
   a(x+side*.513,.753,z-.048,.147,.108,.812,'#7d2344')
   l(x+side*.498,.72,z-.46,.066,.063,.058,hero?blue:gold)
  }
  if(hero)sign(theatre,'A1',x,1.085,z+.525,.317,.194,cream,'#741931')
 }
 for(const side of [-1,1])for(let row=0;row<3;row++)for(let j=0;j<7;j++){
    const x=side*(1.57+j*1.236),z=-5.37-row*2.427
    const hero=row===2&&side<0&&j===0
    if(row===0&&j<3)continue
    if(row===1&&j<1)continue
    seat(x,z,hero)
    if(!hero&&((j+row+(side>0?1:0))%3===1||row===2&&(j===0||j===1||j===3)))occupied.push([x,z])
 }
 for(let j=0;j<49;j++){
   const x=-9.62+.4*j
   a(x,10.12,-16.25,.428,1.02+.312*Math.sin(j*.764),.34,j%2?red:wine)
   l(x,.866,-15.214,.229,.045,.102,gold)
 }
 auditorium.finish()
 const curtains=[-1,1].map(side=>{
  const fabric=new Blocks()
  for(let j=0;j<31;j++){
    const x=side*(j+.5)*.311
    fabric.box(x,5.366,0,.339,9.624,.38+(j%2)*.26,['#6d1033','#b21a3b','#881532','#d52a47'][j%4])
    fabric.neon(x,1.107,.36,.325,.066,.036,'#db7541')
  }
  fabric.box(side*.067,5.26,.36,.116,9.5,.107,'#e7a346')
  const cloth=fabric.finish();theatre.add(cloth);cloth.position.z=-16.22
  return cloth
 })
 const border=new Blocks()
 for(const s of [-1,1]){
   border.neon(0,s*.506,0,1.02,.012,.043,cream)
   border.neon(.505*s,0,0,.008,1.021,.043,cream)
   border.box(0,s*.529,-.054,1.06,.048,.112,black)
   border.box(.52*s,0,-.062,.027,1.086,.124,black)
 }
 const surround=border.finish();theatre.add(surround)
 const shutter=new T.Mesh(new T.PlaneGeometry(),new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   uniforms:{phase:{value:1},colour:{value:tint}},
   vertexShader:`varying vec2 v; void main(){
    v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
   fragmentShader:`varying vec2 v;
    uniform float phase;uniform vec3 colour;
    void main(){
     float flare=exp(-abs(v.x+.17*v.y-1.75*phase+.3)*10.);
     float border=1.-smoothstep(.0,.15,min(v.y,1.-v.y));
     gl_FragColor=vec4(colour+vec3(.68,.49,.32),(.17+.22*border)*flare);
   }`
 }))
 theatre.add(shutter)
 const dust=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:'#ffda8a'}),92)
 dust.frustumCulled=false;theatre.add(dust)
 const spark=new T.Object3D()
 // Restrict the light cones to the side drapes, leaving the screen sharp.
 const streams=[-1,1].map(side=>{
    const geometry=new T.ConeGeometry(1.248,11,16,1,true)
    geometry.rotateX(Math.PI/2);geometry.translate(0,0,-5.5)
    const shaft=new T.Mesh(geometry,new T.ShaderMaterial({
     transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
     vertexShader:`varying float f; void main(){ f=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
     fragmentShader:`varying float f;void main(){gl_FragColor=vec4(1.,.69,.54,.067*(.25+f));}`
    }))
    shaft.position.set(side*3.24,8.74,-6.2);theatre.add(shaft)
    return shaft
 })
 const eye=new V(),target=new V(),p=new V(),paid=new V()
 let change=-10,filmIndex=-1
 const local=(v:T.Vector3,x:number,y:number,z:number)=>v.set(x,y,z).add(origin)
 function screenHit(camera:T.Camera,time:number){
  const handle=document.getElementById('ticket-hit')
  if(!handle)return
  handle.hidden=time<14.29||time>14.93
  if(handle.hidden)return
  const left=local(p,-4.92,3.168,1.37).project(camera)
  const right=local(paid,-1.95,.137,1.57).project(camera)
  handle.style.cssText='left:'+50*(1+left.x)+'%;top:'+50*(1-left.y)+'%;width:'+50*(right.x-left.x)+'%;height:'+50*(left.y-right.y)+'%'
 }
 return {
  screenHit,
  update(time:number,t:number,ratio:number,hero:T.Vector3,cam:T.Vector3,aim:T.Vector3){
   facade.visible=time>12.17&&time<24.61
   // The auditorium is wider than its street frontage. Its only exterior sightline
   // is through the open doors, never through the public pier on the east side.
   theatre.visible=time>14.91&&time<24.211
   // From the pier, even an open door must keep all backstage geometry within
   // the shopfront. Expand uniformly down the empty aisle, before reaching A1.
   theatre.scale.setScalar(mix(.575,1,windowAt(time,15.071,15.294,23.972,24.09)))
   projectorLight.value.set(0,0,0)
   if(!facade.visible)return
   const {w,h,y,span,portrait}=projection(ratio)
   const pay=windowAt(time,14.43,14.543,14.575,14.68)
   const take=windowAt(time,14.661,14.76,14.788,14.895)
   const give=windowAt(time,14.523,14.645,14.745,14.836)
   const pass=windowAt(time,14.758,14.818,14.906,15.049)
   const doors=windowAt(time,14.91,15.103,24.042,24.212)
   const watch=windowAt(time,15.728,15.91,23.612,23.744)
   const sit=windowAt(time,15.597,15.741,23.67,23.79)
   const blend=windowAt(time,14.281,14.394,24.22,24.316)
   const inside=time>15.401&&time<23.935
   bulbs.position.x=Math.floor((t*7)%3)*.264
   shutters.forEach((door,i)=>door.position.set((i?1:-1)*(.75+doors*1.61),0,0))
   cashiers.actor(1,t,-3.19,.462,.886,0,0,'cashier',give,1.167)
   cashiers.actor(2,t,3.019,.39,.718,0,0,'usher',.24+.19*Math.sin(t),1.17)
   cashiers.actor(5,t,2.344,.048,1.958,-.497,0,'usher',.72*windowAt(time,14.41,14.86,15.04,15.26),1.06)
   cashiers.actor(4,t,5.39,.067,2.619,-2.26,0,'guest',0,.96)
   cashiers.finish()
   const transaction=windowAt(time,14.41,14.475,14.625,14.663)
   coin.visible=transaction>0
   const toss=smooth(14.47,14.59,time)
   coin.position.set(-3.65+.164*toss,1.29+.461*Math.sin(toss*Math.PI),2.141-.741*toss)
   coin.rotation.y=-.99+toss*6.28;coin.scale.setScalar(transaction*1.12)
   const transfer=smooth(14.65,14.797,time)
   const raised=smooth(14.752,14.835,time)
   const stubSize=windowAt(time,14.616,14.676,14.94,15.048)
   ticket.visible=stubSize>0;ticket.scale.setScalar(stubSize)
   ticket.position.set(-3.49-.238*transfer-.191*raised,1.789-.319*transfer+.201*raised,1.36+.481*transfer+.302*raised)
   ticket.rotation.set(-.19,-1.035+.317*raised,.19-.33*transfer)
   if(theatre.visible){
     surround.position.set(0,y,-16.975);surround.scale.set(w,h,1)
     curtains.forEach((cloth,i)=>{
       const opening=watch*(w*.5+.38)
       cloth.position.x=(i?1:-1)*opening;cloth.scale.x=Math.max(.071,1-opening/10.1)
     })
     streams.forEach((beam,i)=>{
       beam.visible=watch>.02
       beam.lookAt(local(p,(i?1:-1)*(w*.5+.66+Math.sin(t*.61)*.52),y, -16.9))
       beam.rotateY(Math.PI)
     })
     const id=beats.findIndex(b=>b.end>time&&b.at<=time)
     if(id!==filmIndex){
       change=t
       filmIndex=id
     }
     const phase=id>=6&&id<=15&&t>0?smooth(0,.39,t-change):1
     const reel=Math.max(0,Math.min(9,id-6))
     tint.copy(tints[reel]).lerp(tints[Math.max(0,reel-1)],1-phase)
     projectorLight.value.set(tint.r,tint.g,tint.b).multiplyScalar(watch*.54)
     shutter.visible=phase<1
     shutter.material.uniforms.phase.value=phase
     shutter.position.set(0,y,-16.939)
     shutter.scale.set(w,h,1)
     occupied.forEach(([x,z],i)=>guests.actor(4+i,t,x,0,z,Math.PI+.07*Math.sin(t+i),0,'audience',.15*Math.sin(i+t*.42),1.12))
     guests.finish()
     for(let i=0;i<dust.count;i++){
       const u=(t*.117+i*.674)%1
       spark.position.set((i%2?1:-1)*(w/2+.19+Math.sin(t+i)*1.133),.54+u*8.26,-13.5+2.69*Math.sin(i))
       spark.scale.setScalar(.033*(.6+.4*Math.sin(i+t*2))*watch)
       spark.updateMatrix();dust.setMatrixAt(i,spark.matrix)
     }
     dust.instanceMatrix.needsUpdate=true
   }
   if(!blend)return
   // The camera follows the journey through the doors in either scroll direction.
   const leaving=time>23.61
   const u=leaving?15.9-(time-23.61)*1.68:time
   const approach=smooth(14.24,14.465,time)
   const toDoor=smooth(14.87,15.107,u)
   const aisle=smooth(15.061,15.579,u)
   const select=smooth(15.475,15.638,u)
   const away=smooth(24.106,24.278,time)
   const X=leaving?away*4:mix(-3.54,-3.195,approach)*(1-toDoor)
   const Z=leaving?mix(2.142,3.89,smooth(24.079,24.189,time)):mix(3.484,2.456,approach)
   local(p,X-1.57*select,.052,mix(Z,-10.952,aisle)+.617*sit)
   hero.lerp(p,blend)
   if(time>=14.788&&time<15.12){
     ticket.position.x+=p.x-origin.x+3.195
     ticket.position.z+=p.z-origin.z-2.456
   }
   const close=windowAt(u,14.359,14.481,14.842,15.059)*(leaving?0:1)
   const follow=smooth(14.88,15.143,u)
   const dolly=smooth(15.122,15.558,u)
   const settled=smooth(15.585,15.878,u)
   const seatView=windowAt(u,15.345,15.56,15.677,15.884)
   const frontX=leaving?X*.84:mix(portrait?-1.577:-.896,portrait?-8.136:-6.1,close)
   const z=leaving?10.2:mix(portrait?Math.max(17.46,11.1/ratio):14.61,portrait?4.096:3.292,close)
   local(eye,mix(frontX,0,follow),mix(mix(3.055,2.128,close),1.884,follow),mix(z,6.367,follow))
   local(target,mix(leaving?X:-1.1,0,follow),mix(mix(leaving?1.916:2.771,1.48,close),1.652,follow),mix(.236,-.941,follow))
   if(!leaving)target.x+=mix(portrait?-.37:0,-2.27,close)*(1-follow)
   target.z+=close*1.505
   eye.x+=seatView*(portrait?.38:1.564)
   eye.y+=dolly*.49
   eye.z-=dolly*(portrait?11.318:12.905)
   target.x-=select*1.51
   target.y-=seatView*.478
   target.z-=dolly*9.46
   eye.lerp(local(p,portrait?-.99:0,2.112,-17+span*1.2071),settled)
   target.lerp(local(p,0,2.112,-17),settled)
   cam.lerp(eye,blend);aim.lerp(target,blend)
   const shift=settled*((y-2.112)/span-(portrait?.074:.092))
   return {pay,take,sit,pass,watch,inside,blend,shift}
  }
 }
}

