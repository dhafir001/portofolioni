import * as T from 'three'
import {Blocks,random,glows,palette} from './blocks'
import {route,smooth} from './story'
import {harbourLife} from './harbour'
import {cityLife} from './city'
import {places} from './locations'

const tau=Math.PI*2
export const path=new T.CatmullRomCurve3(route.map(([x,y,z])=>new T.Vector3(x,y,z)))
export const point=(index:number)=>path.getPoint(Math.max(0,Math.min(1,index/(route.length-1))))
export function buildMap(scene:T.Group,world:T.Scene){
 const lights=glows(scene), glow=lights.add
 const rng=random(),pick=(a:string[])=>a[Math.floor(rng()*a.length)]
 const fixed=new Blocks(),{box:b,neon:n}=fixed
 scene.add(fixed.group)
 const warm=['#ffb15c','#ff864e','#fff5a0','#ffe093','#f78066']
 const neon=['#70faff','#00d8fe','#ff58ad','#af8bff']
 const animated:((t:number,time:number)=>void)[]=[]
 animated.push(harbourLife(scene))
 animated.push(cityLife(scene,point))
 const timber=['#93554f','#9c544f','#87464a','#9b594d','#955952']
 function beam(x:number,y:number,z:number,X:number,Y:number,Z:number,w:number,c:string){
   const yaw=Math.atan2(X-x,Z-z),run=Math.hypot(X-x,Z-z)
   b((x+X)/2,(y+Y)/2,(z+Z)/2,w,w,Math.hypot(run,Y-y)+.03,c,yaw,0,-Math.atan2(Y-y,run))
 }
 function wire(x:number,y:number,z:number,X:number,Y:number,Z:number,sag:number){
   const count=Math.ceil(Math.hypot(X-x,Y-y,Z-z)/.72)
   let prev=new T.Vector3(x,y,z)
   for(let j=1;j<=count;j++){
     const k=j/count
     const p=new T.Vector3(x+(X-x)*k,y+(Y-y)*k-sag*4*k*(1-k),z+(Z-z)*k)
     beam(prev.x,prev.y,prev.z,p.x,p.y,p.z,.035,'#161731')
     if(j<count){
      b(p.x,p.y-.08,p.z,.09,.16,.09,'#221632')
      n(p.x,p.y-.19,p.z,.115,.16,.115,pick(warm))
      glow(p.x,p.y-.2,p.z,1.25)
     }
     prev=p
   }
 }
 function lamp(x:number,y:number,z:number,tall=2.45){
   const top=y+tall
   b(x,(top-1)/2,z,.18,top+1,.18,'#352539')
   b(x,y+.21,z,.32,.44,.32,'#573041')
   b(x,y+.4,z,.36,.095,.36,'#cb8052')
   b(x,top-.29,z,.44,.12,.44,'#311d39')
   b(x,top+.32,z,.57,.105,.57,'#302344')
   b(x,top+.41,z,.4,.1,.4,'#57324b')
   b(x,top+.52,z,.15,.13,.15,'#f4b057')
   n(x,top,z,.31,.51,.31,'#ffdc6f')
   n(x,top,z,.24,.38,.33,'#fff8c4')
   for(const k of [-1,1])for(const j of [-1,1])b(x+k*.17,top,z+j*.17,.045,.54,.045,'#5e302e')
   glow(x,top,z,3.3)
 }
 function tree(x:number,y:number,z:number,s:number,flower=false){
   const leaves=flower?['#ff977e','#fc6c8a','#d34578','#a54c82']:['#63bc84','#299379','#257582','#1b536a']
   b(x,y+1.12*s,z,.45*s,2.3*s,.4*s,'#44283c')
   for(let i=-1;i<2;i++){
     b(x+i*.39*s,y+1.84*s,z,.23*s,1.45*s,.22*s,'#553046',0,-i*.72)
   }
   for(let i=0;i<56;i++){
    const a=rng()*tau,r=Math.sqrt(rng()),d=(.33+rng()*.51)*s
    const h=Math.round((3.56-r*1.16+rng()*.76)*5)/5
    b(x+Math.round(Math.sin(a)*r*7)*s/4,y+h*s,z+Math.round(Math.cos(a)*r*6)*s/4,d*1.38,d,d*1.24,leaves[Math.min(3,Math.max(0,Math.floor(3.9-(h-2.4)*2.5)))])
   }
 }
 function house(x:number,y:number,z:number,w:number,floors:number,roof:string){
   const h=floors*2.6
   b(x,y+h*.5,z,w,h,3.8,'#653346')
   b(x,y-.63,z,w+.75,1.34,4.44,'#28203b')
   for(let i=0;i<floors;i++){
     const start=y+i*2.6
     b(x,start,z,w+.45,.29,4.34,'#3a2640')
     b(x,start+1.33,z+1.92,w-.5,1.77,.1,'#241c37')
     for(let j=0;j<Math.floor(w);j++){
       const xx=x-w*.5+.65+j
       n(xx,start+1.38,z+2,.7,1.26,.06,pick(warm))
       b(xx,start+1.38,z+2.06,.066,1.31,.06,'#733047')
       b(xx,start+1.5,z+2.06,.71,.074,.06,'#733047')
       glow(xx,start+1.38,z+2.1,2.25)
     }
     for(const side of [-1,1]){
       b(x+side*(w/2-.17),start+1.32,z+2.1,.24,2.64,.28,'#a55342')
       for(let j=0;j<3;j++)n(x+side*w/2,start+1.31,z+j-1,.04,1,.66,pick(warm))
     }
     if(i===0){
       for(let j=0;j<12;j++)b(x-w/2+w/12*(j+.5),start+2.22,z+2.39,w/12,.2,1,j%2?'#e75854':'#ffcd91',0,0,.19)
     }
   }
   for(let j=0;j<9;j++){
     b(x,y+h+j*.18,z,w+1.15-j*.19,.24,5.45-j*.59,roof)
     b(x,y+h+j*.18,z+2.73-j*.295,w+1.21-j*.19,.082,.088,'#a16e79')
   }
   for(const side of [-1,1])b(x+side*(w/2-.2),y+h+1.4,z,.48,1.29,.54,'#522d44')
 }
 // Distant ridgelines and a layered skyline. Lit windows are instanced with the buildings.
 for(let i=-45;i<145;i++){
   const x=i*2.25,z=-105+rng()*11
   const h=10+Math.sin(i*.34)*5+Math.cos(i*.68)*3+rng()*2
   b(x,h/2-1,z,5,h,6,'#494487')
 }
 for(let i=0;i<3;i++){
   for(let j=-26;j<96;j++){
     const x=j*3.2+rng()*1.6,z=-84+i*10+rng()*3
     const h=2.2+rng()**2*(i===0?15:9)+(Math.sin(j*.38)**4)*4
     const w=1.75+rng()*2.65
     b(x,h*.5-1,z,w,h,3,pick(palette))
     b(x,h-.76,z,w*.68,.71,2,pick(palette))
     if(h>10){
       b(x,h+.65,z,.14,3,.14,'#313054')
       n(x,h+2.16,z,.18,.27,.18,'#ff4b73')
       glow(x,h+2,z,2,'#ff2244')
     }
     for(let u=1;u<h-.9;u+=1.08)
       for(let v=-w*.4;v<w*.43;v+=.95)if(rng()<.6)n(x+v,u-.55,z+1.53,.39,.41,.09,pick(j>7?neon:warm))
     if(j>6&&rng()<.67)n(x+w*.5,h*.48-1,z+1.5,.105,h,.1,pick(neon))
   }
   fixed.finish()
 }
 // Golden cable bridge spanning the bay.
 for(let i=-2;i<=10;i++){
   const x=i*28-11,z=-53
   b(x,1.9,z,28.1,.65,2.35,'#373058')
   b(x,1.75,z+1.22,28,.14,.11,'#ffad4c')
   for(let j=-14;j<14;j++){
    n(x+j,2.38,z+1.2,.23,.129,.12,'#ffd577')
    if(j%3===0)glow(x+j,2.38,z+1.3,2)
   }
   for(const side of [-1,1]){
    b(x+side*.72,4.65,z,.54,12.6,.85,'#cb8081',0,side*.095)
    n(x+side*.72,4.65,z+.46,.11,12.6,.06,'#ffdc97',0,side*.095)
    for(let k=1;k<=9;k++){
     const d=k*1.44,y=11.2-k*.36
     beam(x,y,z,x+side*d,2.24,z,.079,'#ffb677')
    }
   }
   b(x,11,z,.39,1.13,.54,'#683958');n(x,11.69,z,.21,.24,.21,'#ff5662');glow(x,11.69,z,5)
 }
 // Rippling harbour. Every vessel has an individual bob and heading.
 for(let i=0;i<21;i++){
   const boat=new Blocks(),u=boat.box
   const x=i<3?[-4.6,3.8,-8][i]:rng()*230-17,z=i<3?[-7,-10,-15][i]:-31-rng()*6
   u(0,0,0,2.28,.28,.85,'#572249')
   u(0,.21,0,2.6,.2,1,'#e05652')
   u(0,.33,0,2.7,.09,1,'#ffdf93')
   u(.34,.68,0,1.03,.8,.87,'#f7ac75')
   u(.34,1.08,0,1.35,.16,1.05,'#24618a')
   boat.neon(.33,.81,.45,.7,.31,.08,'#fff8a5')
   u(-.36,1,0,.045,1.74,.05,'#603048')
   u(-.12,1.76,0,.51,.23,.045,'#ff6654')
   const group=boat.finish()
   group.rotation.y=-.58+rng()*1.1
   group.position.set(x,-.54,z< -30?z-13:z);scene.add(group)
   animated.push(t=>{
    group.position.y=-.58+.071*Math.sin(1.67*t+i)
    group.position.x=x+(i<3?.32:3.5)*Math.sin(t*.24+i)
    group.rotation.z=.039*Math.sin(1.94*t+i*2)
   })
 }
 // Quays replace the pier at each destination. Stone extends below the
 // waterline even at the highest stops. The front edges have a contrasting cap.
 const quays=[
   [26.77,.6,-21.617,6.74,4.61],
   [19.74,.6,-17.32,14.88,9.11],
   [places.school,0,-9.45,39.9,3.917],
   [places.stadium,0,-11.265,13.74,6.988],
   [places.cinema,.4,-6.981,15.63,8.37],
   [places.observatory,2.6,-25.564,9.242,8.406],
   [places.lodge,2.6,-29.041,13.598,6.813],
   [places.bedroom,.8,-21.116,13.48,7.981]
 ]
 for(const [x,y,z,w,d] of quays){
   b(x,(y-1.84)/2,z,w,y+1.794,d,'#393755')
   b(x,y-.16,z,w+.034,.252,d+.016,'#6f5163')
   for(let i=0;i<Math.ceil(w);i++){
     const width=w/Math.ceil(w),u=x-w*.5+(i+.5)*width
     for(let j=0;j<Math.ceil(d);j++){
       const depth=d/Math.ceil(d)
       b(u,y-.038,z-d/2+(j+.5)*depth,width-.011,.081,depth-.011,(i+j)%2?'#aa7768':'#b8816e')
     }
     if(i%3===1){
       b(u,(y-1.55)*.5,z+d/2,.391,y+1.542,.258,'#4d4058')
       n(u,y-.207,z+d/2+.135,.238,.061,.028,'#ffcb78')
     }
   }
   b(x,y-.048,z+d/2,w+.076,.147,.211,'#f2af76')
 }
 // Planks follow the same spline as the traveller, including slopes.
 const count=Math.floor(path.getLength()/.36)
 for(let i=0;i<=count;i++){
   const p=path.getPointAt(i/count),dir=path.getTangentAt(i/count)
   const angle=-Math.atan2(dir.z,dir.x)
   const width=3.45+2.55*(1-smooth(2,6,Math.abs(p.x)))
   const along=(offset:number,dy:number,w:number,h:number,d:number,tint:string)=>{
     b(p.x-dir.z*offset,p.y+dy,p.z+dir.x*offset,w,h,d,tint,angle)
   }
   const deck=quays.some(([x,,z,w,d])=>Math.abs(x-p.x)<w/2+.18&&Math.abs(z-p.z)<d/2+.19)
   if(deck){
     // Short side wings hide the cut ends at angled approaches.
     if(!quays.some(([x,,z,w,d])=>Math.abs(x-p.x)<w/2-1.93&&Math.abs(z-p.z)<d/2-1.93)){
       along(0,-.39,.489,.476,width-.09,'#58364a')
       along(0,-.152,.403,.221,width-.06,'#975954')
     }
     continue
   }
   along(0,-.33,.46,.38,width-.08,'#47253c')
   const top=pick(timber)
   along(0,-.094,.354,.18,width,top)
   for(const s of [-1,1]){
     along(s*(width/2-.21),.002,.057,.012,.068,'#542938')
     along(s*rng()*width*.31,.002,.023,.009,.28+rng()*.52,'#cf7859')
     const onApron=Math.abs(p.x-places.port)<8.56||(Math.abs(p.x-places.campus)<4.44&&p.z< -12.8)||s<0&&(
       Math.abs(p.x-places.school)<14.4||Math.abs(p.x-places.stadium)<2.95||
       Math.abs(p.x-places.cinema)<7.35||Math.abs(p.x-places.observatory)<3.21||Math.abs(p.x-places.lodge)<2.32)
     if(i%7===0&&!onApron){
       along(s*(width/2-.12),-(p.y+1.42)/2,.25,p.y+2.12,.25,'#522c42')
       along(s*(width/2-.12),.32,.28,.113,.28,'#db8a53')
     }
   }
   if(i%21===0&&[[84.7,90],[106,120],[139,151],[167,172],[190,199]].some(([a,b])=>p.x>a&&p.x<b)&&dir.x>.48)
     lamp(p.x+dir.z*1.38,p.y,p.z-dir.x*1.38,2)
   if(i%95===0)fixed.finish()
 }
 // Foreground pier with paper lanterns, flowering trees and mooring lines.
 for(const side of [-1,1]){
   const edge=side>0?8.2:-4.7
   lamp(edge,0,-1.84,2.56)
   if(side<0)lamp(edge*1.03,0,1.75,2.8)
   wire(edge,2.96,-1.84,edge+3*side,5.34,-1,.83)
   // The entry arch frames the first view. The camera passes underneath it.
   wire(side*6.5,6.11,1.25,side*3.06,5.44,1.25,.43)
   b(side*6.5,2.58,1.25,.19,6.68,.19,'#59293d')
   b(side*6.5,6.04,1.25,.316,.234,.33,'#e88b4c')
   beam(side*3.06,5.44,1.25,side*.1,5.47,1.25,.034,'#251335')
   const hanging=new Blocks()
   hanging.box(0,0,0,.53,.12,.59,'#632346')
   hanging.neon(0,-.29,0,.38,.49,.4,'#ff794b')
   hanging.neon(0,-.29,0,.412,.35,.424,'#fff3a0')
   hanging.box(0,-.56,0,.44,.081,.48,'#70263a')
   hanging.box(0,-.7,0,.057,.21,.06,'#ff9746')
   const lantern=hanging.finish(),cord=new Blocks()
   cord.box(0,.5,0,.033,1,.033,'#582239')
   const line=cord.finish()
   lantern.add(line);scene.add(lantern)
   animated.push((t,time)=>{
     const slide=.939*smooth(.055,.467,time)
     const length=1.47-1.368*slide
     const mount=5.44+.67*slide-1.72*slide*(1-slide)
     const angle=side*.071*Math.sin(t*1.7+side)
     lantern.position.set(side*(3.06+3.44*slide)+length*Math.sin(angle),mount-length*Math.cos(angle),1.25)
     lantern.rotation.z=angle;line.scale.y=length
   })
   // The camera travels diagonally over this inlet on the way to campus.
   // Keep the flowering crowns clear of the lens, including in portrait.
   const islandZ=side<0?-1:8.9
   const islandX=side<0?-9.4:19.25
   b(islandX,-.41,islandZ,5.2,.91,4.3,'#44324c')
   b(islandX,.08,islandZ,5.35,.21,4.38,'#40826e')
   tree(islandX+.6,.12,islandZ+.2,1.26,side===-1)
   tree(islandX,.12,islandZ-.85,1.57,side===1)
   b(5.12*side,-.49,1.7,3.32,1.02,2.24,'#362743')
   for(let j=0;j<50;j++){
    const x=side*(3.84+rng()*2.5),z=.71+rng()*1.56
    b(x,.13,z,.37,.37+rng()*.46,.4,pick(['#226e65','#1f575a','#51a472']))
    if(j%2)n(x,.49,z,.14,.13,.14,pick(warm))
   }
 }
 beam(-.102,5.47,1.25,.102,5.47,1.25,.04,'#251335')
 // Lighthouse on a basalt reef.
 function lighthouse(x:number,z:number){
  for(let i=0;i<30;i++)b(x+rng()*4.5-2,.12,z+rng()*4-2,1.45,1.76+rng(),1.34,pick(palette))
  for(let i=0;i<8;i++)b(x,1.62+i*.86,z,2.34-i*.134,.88,2.34-i*.134,i%3===1?'#e84546':'#fff2c0')
  b(x,8.1,z,2.28,.25,2.28,'#392644')
  n(x,8.81,z,1.14,1.26,1.14,'#ffef89')
  for(let i=0;i<5;i++)b(x,9.51+i*.19,z,2.33-i*.41,.2,2.33-i*.41,'#fa5343')
  glow(x,8.8,z,8)
  const light=new Blocks()
  light.neon(0,0,.75,.46,.8,.24,'#fffce0')
  const beam=light.finish();beam.position.set(x,8.9,z);scene.add(beam)
  const volume=new T.ConeGeometry(2.42,20,16,1,true)
  volume.rotateX(-Math.PI/2);volume.translate(0,0,10)
  const ray=new T.Mesh(volume,new T.ShaderMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying float strength;
    void main(){
      strength=uv.y*uv.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying float strength;
    void main(){gl_FragColor=vec4(1.,.73,.41,.138*strength);}`
  }))
  beam.add(ray)
  animated.push(t=>beam.rotation.y=t*1.2)
 }
 lighthouse(-13.45,-19.8)
 house(3.146,-.18,-17.4,5,1,'#238996')
 b(5.65,-.57,-9.5,3.1,1.25,2.9,'#244464')
 tree(6.75,.04,-9.5,1.23,true)
 house(-14,0,-9,6,2,'#35537e')
 house(-6,-.14,-23,5,1,'#bb4e5b')
 for(let i=0;i<3;i++)tree(-7.6-i*2,.06,-20,1.6)
 // Campus courtyard and gate
 // The auditorium opens directly onto the campus walk in campus.ts.
 for(const x of [places.campus-8.49,places.campus+10.71]){
   b(x,-.68,-23,4.91,2.44,5.5,'#2e315a')
   tree(x,.49,-24.45,1.03,true);tree(x+.43,.47,-23.78,.916)
 }
 // The low quay opens onto a stretch of water before the school island.
 // Keep the seaward side free for the dive and light the landward railing.
 const walk=[6.3,6.55,6.8,7.04,7.27,7.48].map(u=>{
   const a=point(u),tangent=point(u+.01).sub(point(u-.01)).normalize()
   return a.add(new T.Vector3(tangent.z,0,-tangent.x).multiplyScalar(1.53))
 })
 walk.forEach((p,i)=>{
   if(i%2===0)lamp(p.x,p.y,p.z,1.99)
   else b(p.x,(p.y-.46)/2,p.z,.183,p.y+1.94,.183,'#71394a')
   if(!i)return
   const q=walk[i-1]
   for(const h of [.34,.79]){
     beam(q.x,q.y+h,q.z,p.x,p.y+h,p.z,.12,'#89414a')
     if(h>.5)beam(q.x,q.y+h+.066,q.z,p.x,p.y+h+.066,p.z,.04,'#ffb45a')
   }
 })

 // The construction grounds and entrance are built together in stadium.ts.
 // Neon waterfront cinema. Textures come directly from the portfolio assets.
 for(let i=0;i<14;i++){
   const x=places.cinema-7+i*1.44,z=-32-rng()*5,h=9+rng()*9
  b(x,h/2-1,z,2.86,h,3.4,pick(palette))
  n(x,h*.5-1,z+1.73,.13,h,.15,pick(neon))
  for(let u=1;u<h-1;u++)n(x+.74,u,z+1.72,.92,.18,.06,pick(neon))
 }

 // Floating observatory rings suspended over the next island.
 const dome=places.observatory-9.47
 for(let i=0;i<18;i++){
   const a=i*tau/18
   b(dome+Math.sin(a)*3.88,.89,-45+Math.cos(a)*3,2,3.5,2,'#314073')
   n(dome+Math.sin(a)*3.88,2.42,-45+Math.cos(a)*3,2.03,.22,2.03,'#57fff7')
 }
 const core=new Blocks()
 for(let i=-6;i<=6;i++){
   const size=2.7-Math.abs(i)*.392
   core.neon(0,i*.38,0,size,.4,size,i%2?'#94fffc':'#37dcec')
 }
 const gem=core.finish();scene.add(gem)
 animated.push(t=>{gem.position.set(dome,7.2+.38*Math.sin(t),-45);gem.rotation.y=t*.66})
 for(let i=0;i<3;i++){
   const orbit=new Blocks()
   for(let j=0;j<60;j++){
    const a=j*tau/60,r=3.86+i*.64
    orbit.neon(Math.sin(a)*r,0,Math.cos(a)*r,.39,.105,.12,['#ff699e','#ffc364','#67ecff'][i],a)
   }
   const ring=orbit.finish();ring.position.set(dome,7,-45);scene.add(ring)
   animated.push(t=>ring.rotation.set(.69+i*.33,t*.4+i*1.83,i*.72))
 }
 lighthouse(places.port-15,-34)
 fixed.finish()
 const fx=lights.finish()
 return (time:number,t:number,height:number)=>{
   fx.height.value=height;fx.time.value=t
   for(const fn of animated)fn(t,time)
   const weather=smooth(10,29,time)
   ;(world.fog as T.Fog).color.set('#b270a5').lerp(new T.Color('#312976'),weather)
 }
}





