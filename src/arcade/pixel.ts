// Low-resolution drawing tools shared by the live stages and the cartridge art.
export const ink='#121129',ivory='#fff7d7',amber='#ffd35c',mint='#63ffea',pink='#ff5278'
export const clamp=(x:number,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const mix=(a:number,b:number,k:number)=>a+(b-a)*k
export const choose=(n:number)=>Math.floor(Math.random()*n)
export const rand=(n:number)=>((Math.sin(n*43.321+12)*4967)%1+1)%1
export class Art {
 c:CanvasRenderingContext2D
 constructor(public canvas:HTMLCanvasElement,public w=canvas.width,public h=canvas.height){
   canvas.width=w;canvas.height=h
   this.c=canvas.getContext('2d')!
   this.c.imageSmoothingEnabled=false
 }
 box(x:number,y:number,w:number,h:number,color:string|CanvasGradient){
   this.c.fillStyle=color;this.c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
 }
 slab(x:number,y:number,w:number,h:number,col:string,d=2){
   this.box(x+d,y,w-2*d,h,col);this.box(x,y+d,w,h-2*d,col)
 }
 oval(x:number,y:number,w:number,h:number,col:string){
   const radius=Math.max(1,Math.round(h))
   for(let j=-radius;j<=radius;j++){
     const d=Math.round(w*Math.sqrt(1-(j/(radius+.19))**2))
     this.box(x-d,y+j,2*d+1,1,col)
   }
 }
 line(x:number,y:number,x2:number,y2:number,col:string,size=1){
   const count=Math.ceil(Math.max(1,Math.abs(x2-x),Math.abs(y2-y)))
   for(let i=0;i<=count;i++)this.box(mix(x,x2,i/count),mix(y,y2,i/count),size,size,col)
 }
 star(x:number,y:number,d:number,col:string){
   this.box(x-d,y,2*d+1,1,col);this.box(x,y-d,1,2*d+1,col)
   if(d>2)this.box(x-1,y-1,3,3,col)
 }
 shade(y:number,h:number,...colors:string[]){
   const g=this.c.createLinearGradient(0,y,0,y+h)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   this.box(0,y,this.w,h,g)
 }
 halo(x:number,y:number,d:number,c:string){
   const g=this.c.createRadialGradient(x,y,0,x,y,d)
   g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00')
   this.box(x-d,y-d,d*2,d*2,g)
 }
 at(x:number,y:number,scale:number,draw:()=>void,dir=1){
   this.c.save();this.c.translate(Math.round(x),Math.round(y));this.c.scale(dir*scale,scale)
   draw();this.c.restore()
 }
 text(s:string,x:number,y:number,px=19,color=ivory,max=this.w-10,align:CanvasTextAlign='center'){
   const c=this.c
   c.font=px+'px "Jersey 10",monospace';c.textAlign=align;c.textBaseline='middle'
   c.lineWidth=3;c.strokeStyle=ink;c.lineJoin='round'
   c.strokeText(s,Math.round(x),Math.round(y+1),max)
   c.fillStyle=color;c.fillText(s,Math.round(x),Math.round(y),max)
 }
}
export function stars(p:Art,t:number,h:number){
 for(let i=0;i<p.w*.32;i++){
   const x=rand(i)*p.w,y=rand(660+i)*h
   const k=Math.sin(t*2.53+i)
   if(i%12===2&&k>.12)p.star(x,y,k>.87?3:1,ivory)
   else p.box(x,y,1,1,k<-.61?'#abbfff63':'#f4e7ff')
 }
}
export function clouds(p:Art,t:number,base:number,c:string,light:string){
 for(let j=0;j<8;j++){
   const x=(rand(4+j)*(p.w+112)+t*(2+j%3))%(p.w+112)-66
   const y=base*(.24+.73*rand(55+j))
   for(let k=0;k<7;k++){
     const dy=2+rand(j*13+k)*12*Math.sin(k*.52)
     p.slab(x+k*7,y-dy,15,dy+2,c,2)
   }
   p.box(x-6,y+1,60,2,light);p.box(x+36,y+6,27,1,light)
 }
}
export function hills(p:Art,base:number,depth:number,color:string,seed:number,scroll=0){
 for(let x=0;x<p.w;x+=2){
   const u=x+scroll
   const y=Math.floor(base+depth*(Math.sin(u*.017+seed)*.51+Math.sin(u*.043+seed)*.24+Math.cos(u*.077+seed)*.25))
   p.box(x,y,2,p.h-y,color)
 }
}
export function skyline(p:Art,base:number,depth:number,color:string,t:number,scroll=0,windows=true){
 const shift=scroll%16
 for(let i=-1;i<=Math.ceil((p.w+shift)/16);i++){
   const j=i+Math.floor(scroll/16),x=i*16-shift,y=base-depth*(.12+.88*rand(j+14))
   const w=10+rand(j)*10
   p.box(x,y,w,base-y+1,color)
   p.box(x+4,y-3,w-8,4,color)
   if(j%4===0){
     p.box(x+6,y-13,1,12,color)
     p.box(x+6,y-14,1,2,Math.sin(t*3)>0?pink:amber)
   }
   if(!windows)continue
   for(let b=3;b<base-y-2;b+=5)for(let a=2;a<w-2;a+=4){
     const f=rand(j*13+b+a)
     if(f>.53)p.box(x+a,y+b,2,2,f>.93?mint:f>.83?'#ffb660':f>.7?'#fe5c96':'#7d72cc')
   }
 }
}
export function sea(p:Art,t:number,y:number,color:string,shade:string,shine:string){
 p.shade(y,p.h-y,color,shade)
 for(let j=0;j<p.w;j++){
   const dy=rand(j+963)
   const len=2+rand(j*8)*dy*24
   const x=(rand(130+j)*(p.w+40)+Math.sin(t*1.2+j)*8)
   const flash=Math.sin(t*3+j)>.84
   p.box(x-16,y+dy*(p.h-y),len,j%7===0?2:1,flash?shine:'#8ad3ff2b')
 }
}
export function sunset(p:Art,t:number,y:number,scroll=0){
 const x=p.w*.72
 p.shade(0,y,'#17123b','#653998','#ec5e87','#ffb763')
 stars(p,t,y*.5);clouds(p,t,y,'#933c8a88','#fb87a26b')
 p.halo(x,y*.61,y*.67,'#ffae5688')
 p.oval(x,y*.61,y*.23,y*.23,'#ffdf88')
 for(let j=1;j<6;j++)p.box(x-y*.25,y*(.58+j*.048),y*.5,j<3?1:2,'#ff956d')
 hills(p,y*.86,y*.19,'#8e487c',3,scroll*.42)
 skyline(p,y,y*.48,'#472959',t,scroll,false)
 skyline(p,y,y*.31,'#211d49',t,scroll*1.6)
 sea(p,t,y,'#853776','#171736','#ff8d89')
}
export function night(p:Art,t:number){
 const y=p.h*.74
 p.shade(0,p.h,'#100e2f','#34276e','#b94f9d','#ffc375')
 stars(p,t,y*.84)
 const x=p.w*.84,m=p.h*.167,s=Math.min(p.w,p.h)*.082
 p.halo(x,m,s*2.7,'#ffcb7c92');p.oval(x,m,s,s,'#fff6ae')
 p.oval(x+s*.41,m-s*.36,s*.88,s*.88,'#302268')
 clouds(p,t,y,'#67398e77','#cc80c94a')
 hills(p,y*.9,38,'#653276',8)
 skyline(p,y,y*.38,'#352650',t,40)
 skyline(p,y,y*.22,'#181739',t,0)
 sea(p,t,y,'#363680','#100f2c','#d3a5fa99')
 for(let i=0;i<10;i++){
   const x=p.w*rand(i+42),col=[mint,amber,pink][i%3]
   p.halo(x,y-5,22,col+'57')
   for(let j=0;j<14;j++)p.box(x-6+Math.sin(t*2+i+j)*6,y+j*j*.39,4+rand(i+j)*9,1,col+'86')
 }
 for(let j=0;j<13;j++){
   const u=(t*.027+rand(23+j))%1,x=rand(j*3)*p.w+Math.cos(j+t)*4,y=p.h*.82*(1-u)
   p.halo(x,y,12,'#ff855c66');p.slab(x-2,y,5,6,'#ff985b',1);p.box(x-1,y+2,3,2,ivory)
 }
}
export function token(p:Art,x:number,y:number,r:number,moon=false,spin=1){
 const w=Math.max(1,Math.abs(spin)*r)
 const c=moon?['#482f83','#8050a9','#93bfff','#ecfeff']:['#743045','#d9732d','#ffcd42','#fffc9f']
 p.oval(x,y+1,w+2,r+2,ink)
 p.oval(x,y+1,w,r+1,c[0]);p.oval(x,y,w,r,c[2])
 if(w<3)return
 p.oval(x,y-1,w-1,r-2,c[3]);p.oval(x,y,w*.76,r*.76,c[1]);p.oval(x,y+1,w*.65,r*.62,c[2])
 if(r<8){p.box(x-1,y-r*.47,2,r*.94,c[3]);return}
 if(moon){
   p.oval(x,y,w*.44,r*.46,c[0]);p.oval(x+w*.16,y-r*.11,w*.39,r*.395,c[2])
   p.star(x+w*.25,y-r*.24,Math.max(1,Math.round(w*.092)),c[3])
 }else{
   for(let j=-r*.47;j<r*.48;j++){
     const a=Math.round(w*Math.max(.085,.44-Math.abs(j)*.84/r))
     p.box(x-a,y+j,2*a+1,1,c[0]);p.box(x-a+1,y+j-1,Math.max(1,2*a-1),1,c[3])
   }
 }
 p.star(x-w*.52,y-r*.76,Math.floor(r*.11),ivory)
}
export function hero(p:Art,x:number,y:number,size:number,t:number,dir=1,run=false,jump=false,captain=false){
 p.at(x,y,size,()=>{
   const swing=jump?3:run?Math.round(Math.sin(t*18)*4):0
   for(const k of [-1,1]){
     const dx=k*3+k*swing
     p.slab(dx-2,-9,5,8,ink,1);p.box(dx-1,-7,3,5,'#34335c')
     p.box(dx-2,-3,6,3,ink);p.box(dx-1,-2,5,1,ivory)
   }
   p.slab(-7,-17,14,11,ink);p.box(-5,-15,10,8,'#465694');p.box(0,-14,3,7,ivory)
   const col=captain?'#1ecfbe':'#f54351'
   for(let i=0;i<11;i++)p.box(-6-i,-16+Math.round(Math.sin(i*.42+t*5)*1.7),1,3,col)
   p.box(-6,-16,13,3,col);p.box(-5,-13,10,1,'#9b293e')
   for(const k of [-1,1]){
     const f=jump?5:k*swing
     p.box(k*6-1,-14-f,4,6,'#293b77');p.box(k*6,-10-f,3,3,'#e99264')
   }
   p.slab(-9,-31,19,16,ink);p.slab(-8,-28,17,13,'#cc6b4e')
   p.box(-6,-26,15,10,'#ffae73');p.box(-8,-22,2,4,'#f59a5f')
   for(const a of [-3,4]){
     p.box(a,-22,3,4,ivory);p.box(a+1,-22,2,4,ink)
     p.box(a-1,-18,3,1,'#f58463')
   }
   p.box(0,-18,3,1,'#8f4547')
   p.slab(-8,-30,18,7,'#251d37',1);p.box(-8,-25,3,6,ink)
   p.box(-3,-24,4,2,ink);p.box(4,-25,2,2,ink)
   p.box(-5,-29,5,2,'#513352');p.box(2,-29,3,1,'#68435a')
   if(captain){
     p.slab(-10,-34,21,9,ink);p.slab(-9,-33,19,6,ivory,1)
     p.box(-7,-27,19,2,ink);p.box(-1,-32,5,5,'#257297');p.box(0,-31,3,3,amber)
     p.box(-2,-18,7,1,'#59283b')
   }
 },dir)
}
export function fish(p:Art,x:number,y:number,s:number,k:number,t:number,dir=1){
 const [dark,body,light]=[['#1b53ad','#36cce4','#a9fff8'],['#b93468','#ff6580','#ffcf93'],['#d6661e','#ffc840','#fff6af'],['#7223a3','#c479ff','#ffdbff']][k]
 p.at(x,y,s,()=>{
   const flap=Math.round(2*Math.sin(t*9))
   p.slab(-5,-10,8,5,ink,1);p.box(-4,-9,6,3,dark)
   p.slab(-14+flap,-6,6,13,ink);p.slab(-13+flap,-5,5,11,body)
   p.box(-11+flap,-3,6,7,dark)
   p.oval(0,0,11,7,ink);p.oval(0,0,10,6,dark);p.oval(0,-1,10,5,body)
   p.box(-5,-5,9,2,light);p.box(-2,3,9,2,light);p.box(-6,-3,2,6,dark)
   p.box(-3,0,5,3,dark);p.box(-2,0,4,1,light)
   p.box(3,-4,5,5,ivory);p.box(5,-3,3,4,ink);p.box(6,-3,1,1,ivory)
   p.box(7,2,3,1,dark)
 },dir)
}
export function ball(p:Art,x:number,y:number,r:number,a=0){
 p.oval(x,y,r+1,r+1,ink);p.oval(x,y,r,r,'#a03236')
 p.oval(x,y-r*.14,r*.94,r*.84,'#fb712a')
 p.oval(x-r*.25,y-r*.37,r*.52,r*.4,'#ffaa37')
 p.c.save();p.c.translate(Math.round(x),Math.round(y));p.c.rotate(a)
 for(let i=-r;i<=r;i++) {
   const arc=Math.abs(i)/r
   p.box(i,-1,1,2,ink);p.box(-1,i,2,1,ink)
   if(arc<.74)for(const k of [-1,1])p.box(k*(.49+arc*arc*.52)*r,i,1.6,1,ink)
 }
 p.c.restore()
 p.box(x-r*.54,y-r*.64,r*.27,2,ivory)
}
