import {distance,paint,strips,turn,type Run} from './race'

const ivory='#fff0c0',cyan='#57fff0',pink='#ff407b',ink='#100e2b',sun='#ffca51'
type Ctx=CanvasRenderingContext2D
function car(id:number){
 const cv=document.createElement('canvas')
 cv.width=78;cv.height=45
 const c=cv.getContext('2d')!,red=paint[id]
 const block=(x:number,y:number,w:number,h:number,color:string)=>{
   c.fillStyle=color;c.fillRect(x,y,w,h)
 }
 block(5,39,68,5,'#09051d98')
 for(const x of [6,61]){
   block(x,24,11,19,'#0a071b')
   block(x+2,26,2,15,'#25192e')
   block(x+7,29,2,13,'#261f3c')
 }
 block(19,7,40,17,red)
 block(23,5,32,2,red);block(26,5,25,1,ivory)
 for(let j=0;j<7;j++){
   block(19-j,8+j*2,40+j*2,3,red)
   block(22-j,8+j*2,34+j*2,3,j<2?'#3695b2':j<3?'#2e547f':'#171838')
   block(27-j,8+j*2,3,3,'#6ddae4')
 }
 block(31,12,16,2,'#262657');block(27,16,24,2,'#4c4372')
 for(let k of [0,1]){
   block(k?66:3,13,9,4,red);block(k?62:8,16,8,3,ink)
   block(k?63:2,23,13,12,red);block(k?59:7,19,12,5,red)
 }
 block(5,20,68,14,red);block(6,33,66,4,red)
 block(5,29,68,4,'#1d112b67')
 block(8,34,62,5,ink);block(14,37,50,4,'#24203c')
 block(24,36,30,3,'#09071a');block(34,33,10,3,'#23213d')
 for(let i=0;i<6;i++)block(25+i*5,37,2,4,'#0a0819')
 block(5,22,68,2,'#fff3aa85');block(8,25,62,5,'#25122a')
 for(let k of [0,1]){
   const x=k?48:9
   block(x,25,21,5,'#710c32')
   for(let i=0;i<3;i++){
     block(x+1+i*7,25,5,4,'#ff1d40');block(x+1+i*7,26,5,2,'#ffe3a2')
   }
   const pipe=k?56:14
   block(pipe,35,8,5,'#8a829b');block(pipe+1,36,6,3,'#0a0b1e')
   block(k?54:19,15,5,7,ink)
 }
 block(31,30,16,5,ivory)
 c.fillStyle=ink;c.font='bold 5px monospace';c.fillText(id===4?'MDH':'0'+(id+1),35,34)
 block(35,26,8,1,ivory)
 if(id!==1){
  block(7,12,64,4,ink);block(6,11,66,2,red)
  block(9,11,60,1,'#fff2c5a6')
  for(const x of [5,69])block(x,10,4,7,ink)
 }
 if(id===4||id===0)for(let i=0;i<2;i++){
   const x=34+i*6
   for(const y of [5,11,20])block(x,y,4,y===20?5:2,ivory)
 }
 return cv
}

export function speedway(canvas:HTMLCanvasElement){
 const c=canvas.getContext('2d',{alpha:false})!
 const cars=paint.map((_,i)=>car(i))
 let w=0,h=0
 function rect(x:number,y:number,width:number,height:number,col:string){
   c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(width),Math.ceil(height))
 }
 function strip(x:number,y:number,r:number,X:number,Y:number,R:number,color:string){
   c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.lineTo(X+R,Y);c.lineTo(X-R,Y);c.closePath()
   c.fillStyle=color;c.fill()
 }
 function glow(x:number,y:number,r:number,color:string){
   if(r<1)return
   const gradient=c.createRadialGradient(x,y,0,x,y,r)
   gradient.addColorStop(0,color);gradient.addColorStop(1,color.slice(0,7)+'00')
   c.fillStyle=gradient;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function lettering(text:string,x:number,y:number,size:number,col=ivory){
   c.font=Math.round(size)+'px "Jersey 10",monospace';c.textAlign='center';c.textBaseline='middle'
   c.fillStyle=ink;c.fillText(text,x+1,y+2);c.fillStyle=col;c.fillText(text,x,y)
 }
 function sky(t:number,cy:number,pan:number){
   const bg=c.createLinearGradient(0,0,0,h)
   for(const [offset,col] of [[0,'#0b113b'],[.142,'#351865'],[.24,'#9f347e'],[.35,'#ff845d'],[.42,'#321951'],[1,'#0c122d']] as const)bg.addColorStop(offset,col)
   c.fillStyle=bg;c.fillRect(0,0,w,h)
   for(let i=0;i<104;i++){
     const x=(i*143.417+pan*.15+3000)%w,y=(i*i*2.077)%(.254*h)
     rect(x,y,i%9?1:2,1,i%3?'#aa95cb':ivory)
   }
   const x=w*.68+pan*.25,y=cy-h*.139,r=h*.083
   glow(x,y,2.87*r,'#ff643eaa')
   for(let j=-Math.floor(r);j<r;j++){
     const length=Math.sqrt(r*r-j*j)
     if(j>0&&j%5<=j/r*2)continue
     rect(x-length,y+j,length*2,1,j<0?'#fff2a8':'#ffb57e')
   }
   for(let k=0;k<2;k++){
     const span=k?16:8
     for(let j=-10;j<w/span+13;j++){
       const n=j+144
       const x=Math.round(j*span+pan*(k?.69:.31))
       const z=(n*n*7.023%13)/13
       const ht=Math.floor((k?.025:.064)*h+h*(k?.091:.094)*z*z)
       const hue=k?'#171638':'#522867'
       rect(x,cy-ht,span-1,ht+2,hue)
       rect(x+2,cy-ht-3,span-6,3,hue)
       if(z>.72){
         rect(x+span/2,cy-ht-12,1,11,hue);rect(x+span/2,cy-ht-13,2,2,pink)
         rect(x+1,cy-ht,1,ht,n%2?pink:cyan)
       }
       if(k)for(let col=0;col<3;col++)for(let row=1;row*5<ht;row++){
         if((row*n+col*2)%7>3)rect(x+3+4*col,cy-row*5,2,2,[pink,'#5f82bd','#ffc389','#18aec6'][n%4])
       }
     }
   }
   rect(0,cy,w,h-cy,'#122757')
   for(let i=0;i<430;i++){
     const dy=(i*13.381+t*7)%(h*.648)
     rect((i*77.419)%w,cy+dy,3+dy*.16,Math.max(1,dy*.009),['#2477a6','#2c346b','#252661','#4d3374','#3889ac','#bb518b'][i%6])
   }
 }
 function drawCar(id:number,x:number,y:number,size:number,dir:number,nitro:boolean,t:number){
   const width=Math.max(3,size),height=width*45/78
   if(x+width<0||x-width>w||y>h+height||y<0)return
   c.save()
   c.translate(Math.round(x),Math.round(y))
   c.scale(width/78,width/78)
   c.transform(1,0,-dir*.066,1,0,0)
   glow(0,-3,50,nitro?'#31f9ff9f':paint[id]+'63')
   c.drawImage(cars[id],-39,-45)
   for(const s of [-1,1]){
     glow(s*21,-18,13,'#ff163eab')
     if(nitro){
       const len=14+8*Math.sin(t*51+s*3)
       strip(s*21,-9,4,s*21,3+len,0,'#09abff')
       strip(s*21,-9,3,s*21,len*.65,0,'#c1ffff')
       glow(s*21,-3,17,'#56eeffcb')
     }
   }
   c.restore()
 }
 return (g:Run,width:number,height:number)=>{
   const ratio=width/height
   const H=ratio<1?582:432,W=Math.round(ratio*H)
   if(W!==w||H!==h){canvas.width=w=W;canvas.height=h=H;c.imageSmoothingEnabled=false}
   const t=g.clock,curve=turn(g.s)
   const boost=g.boost>0,shake=g.flash>0
   const horizon=(ratio<1?.347:.355)*h+Math.cos(g.s*.022)*5
   const pan=-curve*Math.min(w*.196,107)
   sky(t,horizon,pan)
   const horizonX=w*.5+pan*.27
   const focal=h*(ratio<1?.712:.916)*(boost?.915:1)
   const depth=ratio<1?11.7:10.4
   const lift=ratio<1?6.303:5.112
   const parallax=ratio<1?.869:.47
   const dx=g.dx*g.speed*.000649
   function project(d:number){
     const k=focal/Math.max(1,d+depth)
     const bend=turn(g.s+d*.34)*d*d*.00251
     const crest=d*d*.000244*Math.sin((g.s+d*.43)*.024)
     return {x:w/2+(bend-g.x*parallax)*k+dx*k*d*.076+(horizonX-w*.5)*d/(d+137),y:horizon+(lift+crest)*k,k}
   }
   const first=Math.ceil(g.s/3)
   const far=project(240)
   strip(horizonX,horizon,8,far.x,far.y,far.k*7.5,ink)
   for(let i=79;i>=-3;i--){
     const index=i+first,d=index*3-g.s
     if(d<=-depth+.3)continue
     const a=project(d),b=project(d+3)
     const lane=(p:number,r:number,col:string)=>strip(a.x+p*a.k,a.y+1,a.k*r,b.x+p*b.k,b.y-.52,b.k*r,col)
     lane(0,8.85,index%2?'#372054':'#33214e')
     lane(0,7.62,index%2?'#262440':'#292643')
     for(const s of [-1,1]){
       lane(7.23*s,.34,index%2?pink:ivory)
       lane(6.78*s,.054,'#ffba81')
       if(index%3===0)lane(2.276*s,.06,'#b7aed7')
       lane(8.442*s,.104,index%2?cyan:'#3da7bb')
       const x=a.x+s*8.347*a.k,X=b.x+s*8.347*b.k
       const post=1.074
       strip(x,a.y,.189*a.k,X,b.y,.189*b.k,ink)
       strip(x,a.y-post*a.k,.167*a.k,X,b.y-post*b.k,.167*b.k,index%4<2?pink:cyan)
       rect(x-.096*a.k,a.y-post*a.k,.191*a.k,post*a.k,ink)
       if(index%7===0){
         const sign=turn(g.s+d)
         rect(x-.079*a.k,a.y-6.468*a.k,.178*a.k,6.442*a.k,ink)
         rect(x-(s>0?1.304:0)*a.k,a.y-6.52*a.k,1.367*a.k,.162*a.k,ivory)
         glow(x-s*.526*a.k,a.y-6.466*a.k,1.59*a.k,'#ffad57a8')
         if(Math.abs(sign)>.28){
           rect(x-.81*a.k,a.y-3.592*a.k,1.607*a.k,1.721*a.k,ink)
           for(let j=-3;j<=3;j++)rect(x+(1.34-Math.abs(j))*.213*Math.sign(sign)*a.k-.187*a.k,a.y+(-2.838+j*.186)*a.k,a.k*.461,a.k*.201,goldColor(index))
         }
       }
     }
     if(index%11===0&&d>0&&index%44===0){
       for(const k of [-1,1]){
         const x=a.x+9.489*k*a.k
         rect(x-2*a.k,a.y-7.7*a.k,4.23*a.k,6.693*a.k,ink)
         rect(x-2*a.k,a.y-7.7*a.k,4.23*a.k,.18*a.k,pink)
         for(let m=0;m<7;m++)for(let j=0;j<8;j++)rect(x+(-1.68+j*.471)*a.k,a.y+(-6.889+m*.74)*a.k,.344*a.k,.47*a.k,[cyan,pink,ivory,'#483372'][(j*11+m*m+index)%4])
       }
     }
     if((index%85===0||index===720)&&d>-4){
       const end=index===720
       const x=a.x,y=a.y-a.k*6.032
       for(const s of [-1,1])rect(x+(7.84*s-.198)*a.k,y,.423*a.k,a.k*6.071,ink)
       rect(x-a.k*8.343,y-a.k*1.828,a.k*16.687,a.k*2.014,ink)
       for(const j of [-1.81,.096])rect(x-a.k*8.344,y+j*a.k,a.k*16.684,a.k*.101,end?ivory:cyan)
       for(let j=0;j<6;j++)for(let k=0;k<3;k++)for(const s of [-1,1])if((j+k)%2===0)rect(x+((5.4+j*.422)*s-.21)*a.k,y-(1.566-k*.463)*a.k,.445*a.k,.472*a.k,ivory)
       lettering(end?'FINISH':index?'SENJA  //  GP':'START',x,y-.716*a.k,a.k*1.6,end?sun:ivory)
     }
     for(const strip of strips)if(strip.at>index*3&&strip.at<=index*3+3){
       lane(strip.x,1.299,'#087587')
       for(let j=0;j<3;j++){
         const p=project(d+.484+j*.86)
         rect(p.x+(strip.x-1)*p.k,p.y,2*p.k,.1*p.k,cyan)
       }
     }
   }
   const order=[...g.rivals,{x:g.x,s:g.s,id:4}].sort((a,b)=>b.s-a.s)
   for(const r of order){
     const delta=r.s-g.s
     if(delta< -4.5||delta>230)continue
     const p=project(delta),x=p.x+r.x*p.k
     if(r.id===4){
       if(g.drift||g.off||g.impact>0){
         for(let j=0;j<22;j++){
           const u=(j*.15+Math.max(t,0)*3)%1
           rect(x+(j%2?-1:1)*p.k*(1+u*.88)-u*g.dx,p.y+u*27,.09*p.k,.083*p.k,j%3?'#b3b4cf9a':sun)
         }
       }
       drawCar(4,x+(shake?Math.sin(t*112)*4:0),p.y+Math.cos(t*39)*.57,p.k*2.87,g.steer,boost,t)
     }else{
       drawCar(r.id,x,p.y,p.k*2.81,0,false,t)
       if(delta>0&&delta<76)lettering(g.rivals[r.id].name,x,p.y-1.917*p.k-5,Math.min(15,7+.375*p.k),paint[r.id])
     }
   }
   if(boost)for(let i=0;i<55;i++){
     const q=(i*.177+t*1.292)%1
     const a=i*2.268,x=Math.cos(a)*w*.71,y=Math.sin(a)*h*.61
     c.beginPath();c.moveTo(w/2+x*(.67+q*.34),h/2+y*(.67+q*.34));c.lineTo(w/2+x*(.75+q*.36),h/2+y*(.75+q*.36));c.strokeStyle='#7bfff867';c.stroke()
   }
   if(g.flash>.08)rect(0,0,w,h,'#ff22401f')
   const message=t<0?String(Math.ceil(-t)):t<.84?'GAS!':g.impact>.16?'BENTURAN':g.pad>.1?'NITRO +24':g.overtake>.08?'SALIP!':g.draft?'SLIPSTREAM':boost?'NITRO!':''
   if(message&&!g.finish)lettering(message,w*.5,h*.256,t<.84?78:29,boost?cyan:sun)
 }
}
function goldColor(i:number){return i%2?sun:cyan}
