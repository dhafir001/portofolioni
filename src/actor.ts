// Coordinates are in sprite pixels, with the crown at (0,0) and the soles at y=74.
export type Pose={time:number,walk:number,phase:number,reach:number,spread:number,raise:number,turn:number}
export function drawActor(c:CanvasRenderingContext2D,pose:Pose,front=false){
 const {time:t,walk,phase,reach,spread,raise,turn}=pose
 const ink='#100f25',hair='#20192e',shine='#40304a',gold='#ffb459',light='#ffe4a6',red='#f43839',darkRed='#8f1636',skin='#ffb373',tan='#cd604c',jaw='#843844',navy='#1d2242',blue='#363d67',edge='#7e78a2',white='#fff5d3'
 const R=(x:number,y:number,w:number,h:number,color:string)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 const block=(x:number,y:number,w:number,h:number,color:string,cut=1)=>{
  R(x+cut,y,w-2*cut,h,color);R(x,y+cut,w,h-2*cut,color)
 }
 const segment=(x:number,y:number,u:number,v:number,r:number,color:string)=>{
   const d=Math.ceil(Math.hypot(u-x,v-y))||1
   for(let i=0;i<=d;i++) block(x+(u-x)*i/d-r,y+(v-y)*i/d-r,r*2,r*2,color)
 }
 const bob=Math.round(Math.sin(t*2.6)*.7-walk*Math.abs(Math.cos(phase))*2)*(1-reach)
 const stride=Math.sin(phase)*walk
 const palm=(s:number,x:number,y:number)=>{
   block(x-3,y-4,7,9,ink,2);block(x-2,y-3,5,7,tan)
   R(x-2,y-3,5,4,skin);R(x-1,y-3,3,1,light)
   R(x-2,y+2,4,1,jaw);R(x-s*3,y-1,2,3,skin)
 }
 if(!front){
  // Wind moves the two tails independently.
  for(const k of [1,0]){
    for(let i=0;i<39-k*9;i++){
      const wave=Math.sin(i*.21-t*4+k*.9)*i*.105
      const y=32+k*2+wave-i*(.17-k*.23)
      const h=7-Math.floor(i/11)-Math.max(0,i-34+k*9)*.65
      R(i+7,y-1,1,h+2,ink);R(i+7,y,1,h,k?darkRed:red)
      R(i+7,y,1,1,k?red:'#ff8143');R(i+7,y+h-2,1,2,k?'#5f1836':darkRed)
    }
  }
  for(const s of [1,-1]){
    const x=s*(6+stride*7)
    const y=69-Math.max(0,s*Math.cos(phase))*walk*6
    segment(s*5,51,x,y,5,ink);segment(s*5,51,x,y,4,navy)
    segment(s*5+3,54,x+3,y-3,1,blue)
    R(x-4,y-5,6,2,blue);R(x-3,y-4,4,1,edge)
    block(x-6,y-1,11,6,ink);R(x-4,y-1,8,4,hair);R(x-4,y,4,1,'#ba6d4d')
    R(x-5,y+3,9,1,white);R(x+3,y,1,3,gold)
  }
  c.save();c.translate(0,Math.round(bob))
  // Leather backpack
  block(4,32,14,22,ink,3);block(6,34,11,18,'#80394a',2)
  R(14,35,2,15,'#ca6740');R(16,37,1,11,gold);R(15,41,2,2,ink)
  block(-11,31,23,25,ink,3);block(-9,33,19,20,navy,2)
  R(-5,36,7,14,'#c49e99');R(-4,37,5,12,white);R(-6,50,10,2,ink)
  R(-6,38,2,12,blue);R(1,37,2,16,blue);R(1,40,1,12,edge)
  R(3,37,3,13,'#9e5044');R(4,38,1,11,gold);R(3,44,3,2,white)
  R(3,52,7,1,blue);R(-9,52,5,1,blue)
  // Face, ears and hair
  c.save();c.translate(Math.round(-turn*1.5),0)
  block(-14,7,28,22,ink,4);R(-10,27,19,5,ink);R(-7,30,12,3,ink)
  block(-13,9,26,19,tan,4);R(-10,18,19,12,tan);R(-7,28,13,3,jaw)
  block(-12,13,21,15,skin,3);R(-9,23,17,6,skin);R(-7,28,12,2,skin)
  R(-12,19,2,7,'#ffcf88');R(-8,28,8,1,'#ffce88')
  block(9,19,7,8,ink,2);block(10,20,5,6,skin);R(11,22,3,2,tan);R(14,21,1,3,light)
  const blink=t%4.15>4 || (reach>.8&&spread<4)
  for(const s of [-1,1]){
   const x=s*6-2-Math.round(turn*2)
   R(x-1,18,5,1,hair);R(x+(s===1?2:0),17,2,1,hair)
   R(x-1,24,5,1,'#f08160')
   if(blink)R(x-1,22,4,1,ink)
   else{
    R(x-1,20,5,3,white);R(x,19,3,5,ink);R(x-1,19,5,1,ink)
    R(x+1,22,2,1,'#663143');R(x,20,1,1,'#ffffff')
   }
  }
  R(-2-turn*2,24,2,1,tan);R(-3-turn,27,4,1,jaw);R(1-turn,26,1,1,jaw)
  const rows=[
   [-3,4],[-10,9],[-9,13],[-12,13],[-15,15],[-13,16],[-15,16],[-16,18],[-16,16],[-17,17],[-15,17],[-15,16],[-15,16],[-16,16],[-15,16],[-15,15],[-15,15],[-14,14],[-14,14],[-14,12],[-14,12],[-13,12]
  ]
  rows.forEach(([a,b],y)=>{
   const gap=y<11?0:Math.min(12,y-10+Math.round((y-10)*.45))
   R(a,y,-gap+1-a,1,ink);R(gap-1,y,b-gap+1,1,ink)
   if(y>1&&y<12)R(a+2,y,b-a-4,1,hair)
   if(y>2&&y<19)R(b-2,y,1,1,y<9?gold:'#a3534a')
  })
  for(const [x,y,w,h] of [[-12,10,6,4],[-9,12,3,5],[-6,9,5,6],[-4,14,2,2],[1,11,4,3],[4,12,5,4],[7,15,3,4],[9,17,2,5]])R(x,y,w,h,ink)
  for(const [x,y,w] of [[-11,7,4],[-8,5,7],[-5,4,4],[-13,9,3],[2,4,6],[6,5,4],[9,6,3],[10,8,3],[-6,8,3],[1,7,3]])R(x,y,w,1,shine)
  R(5,2,4,1,'#a3534a');R(9,3,3,1,'#ec8454');R(12,5,2,1,light)
  c.restore()
  block(-12,30,25,9,ink,2);block(-11,31,23,7,darkRed,2)
  R(-9,31,19,3,red);R(-7,33,12,2,'#ff5941');R(7,32,5,3,red)
  R(6,31,4,1,'#ffac50');R(-5,35,9,1,red);R(-7,37,9,2,darkRed)
  c.restore()
 }
 for(const s of [-1,1]){
   const x=s*((12-3*stride)*(1-reach)+reach*spread)
   const y=(51+bob-s*stride*3)*(1-reach)+reach*(45-raise)
   if(!front){
    const ex=s*(12+reach*3),ey=44+bob
    for(const [r,color] of [[5,ink],[4,navy],[2,blue]] as const){
     segment(s*9,37+bob,ex,ey,r,color)
     segment(ex,ey,x,y-2*(1-reach),r,color)
    }
    R(s*12+2,37+bob,1,6,s===1?gold:edge)
    if(s===1){R(10,39+bob,5,2,red);R(10,41+bob,5,2,white)}
    if(reach<.4)palm(s,x,y)
   }else if(reach>=.4)palm(s,x,y)
 }
}

export function drawDrone(c:CanvasRenderingContext2D,t:number){
 const rows=[
 '       aa       ',
 '       aa       ',
 '       kk       ',
 '    kkkkkkkk    ',
 '   kwwwwwwwwk   ',
 '  kwggggggggwk  ',
 'kkwkkkkkkkkkkwkk',
 'awkkkcckkcckkkwa',
 'agkkkcckkcckkkga',
 'kgkkkcckkcckkkgk',
 ' kkwkkkkkkkkwkk ',
 '   kggwwwwggk   ',
 '    kkkkkkkk    ',
 '      bccb      ',
 '       bb       ']
 const palette:Record<string,string>={a:'#ffb12f',k:'#111532',w:'#fff8dc',g:'#aab6da',b:'#2997e4',c:'#63fff8'}
 rows.forEach((row,y)=>[...row].forEach((px,x)=>{
  if(px===' '||y===14&&Math.sin(t*12)>0)return
  c.fillStyle=palette[px];c.fillRect(x-8,y-7,1,1)
 }))
}
