import * as T from 'three'
import {Blocks,glows} from './blocks'

const midnight='#191d3a',walnut='#51243a',brass='#d88b47',gold='#ffd46d',pearl='#fff2bf',jade='#105259'

// The wall and its lights stay still. A recessed track behind the two
// trophy cases has enough clearance for both sizes of certificate frame.
export function gallery(room:T.Group){
 const hall=new Blocks(room),b=hall.box,n=hall.neon
 const glow=glows(room)
 const cups:T.Group[]=[]
 const lamps:T.Group[]=[]
 const timbers=['#874449','#9d5345','#994842','#ac614e']
 b(0,-.32,-8,25,.58,16.21,midnight)
 for(let row=0;row<42;row++){
   const z=-.19-row*.38
   for(let j=-4;j<=4;j++){
     const x=j*3.04+((row%3)-1)*1.01
     b(x,-.043,z,3.028,.087,.373,timbers[(row*7+j+4)%4])
   }
 }
 // Inlaid runner from the threshold to the display.
 b(0,.019,-6.8,4.38,.031,13.67,'#521b3c')
 b(0,.033,-6.81,3.73,.022,13.663,'#a62142')
 for(const s of [-1,1]){
   for(const w of [1.76,2.082])b(w*s,.048,-6.814,.054,.015,13.63,gold)
   for(let j=0;j<26;j++){
     b(s*1.93,.053,-.32-j*.515,.145,.015,.145,j%2?gold:brass,.7854)
     if(j%2)b(s*1.528,.053,-.32-j*.515,.081,.019,.081,brass,.7854)
   }
 }
 for(let j=0;j<7;j++)for(let k=0;k<3;k++){
   const d=[.423,.319,.124][k]
   b(0,.051+k*.004,-1.057-1.833*j,d,.007,d,[brass,'#a62142',gold][k],.7854)
 }
 b(0,4.52,-16.02,24,9.27,.44,midnight)
 b(0,8.911,-7.76,24,.32,16.12,midnight)
 for(let j=-37;j<=37;j++){
   const x=j*.319
   b(x,4.312,-15.718,.314,8.66,.149,j%2?jade:'#154953')
   if(j%3===0)n(x,4.31,-15.631,.018,8.64,.038,'#519482')
 }
 // A low plinth with three enamel indicators doubles as the lower track cover.
 b(0,.594,-14.57,8.83,1.185,.81,walnut)
 b(0,.669,-14.118,8.61,.79,.121,midnight)
 for(const y of [.161,1.153]){
   b(0,y,-14.452,9.048,.184,.973,brass)
   n(0,y+.036,-13.956,9.054,.056,.034,gold)
 }
 for(let i=0;i<3;i++){
   const x=(i-1)*.865
   b(x,.649,-14.002,.381,.381,.13,brass,0,.785)
   const mark=new Blocks()
   mark.neon(0,0,0,.262,.262,.09,pearl,0,.785)
   mark.group.position.set(x,.649,-13.899)
   room.add(mark.finish());lamps.push(mark.group)
 }
 // A recessed arch, two levels of brass moulding and velvet swags.
 for(const s of [-1,1]){
   b(s*7.93,4.414,-14.33,8.31,8.888,.48,midnight)
   for(const x of [3.982,7.858,10.928]){
     b(s*x,4.395,-13.944,.529,8.79,.537,walnut)
     b(s*x,4.262,-13.648,.342,7.92,.136,'#9e4f3e')
     for(const dx of [-.1,.1])n(s*x+dx,4.24,-13.565,.037,7.812,.04,brass)
     for(const y of [.38,1.066,6.869,7.146,8.39]){
       b(s*x,y,-13.924,.786,.186,.821,brass)
       n(s*x,y+.079,-13.914,.796,.06,.857,gold)
     }
   }
   for(let j=0;j<12;j++){
     const x=s*(4.396+.279*j)
     b(x,4.457,-13.964,.304,6.474,.185,j%2?'#144654':'#14606a')
     if(j%2)n(x,4.049,-13.861,.026,4.46,.032,'#5aab94')
   }
   // Painted light behind the trophy, concentric star and laurel branches.
   const x=s*5.934
   for(let j=0;j<3;j++){
     const d=[2.194,2.048,1.823][j]
     b(x,4.601,-13.798+j*.078,d,d,.08,[brass,jade,midnight][j],0,.785)
   }
   for(let j=0;j<16;j++){
     const a=Math.PI*j/8
     const l=j%2?.188:.406
     n(x+.761*Math.sin(a),4.604+.761*Math.cos(a),-13.537,.069,l,.066,gold,0,-a)
   }
   const star=['000010000','000111000','000111000','111111111','011111110','001111100','001111100','011000110']
   star.forEach((row,j)=>[...row].forEach((p,i)=>{
     if(p==='1')n(x+(i-4)*.103,4.635+(3.5-j)*.111,-13.466,.105,.114,.082,j<5?gold:brass)
   }))
   for(const k of [-1,1])for(let j=0;j<7;j++){
     const a=j*.264-.57
     b(x+k*(.482+.738*Math.cos(a)),2.459+.968*j/4,-13.565,.151,.348,.126,j%2?gold:brass,0,k*(.969-a*.47))
   }
   for(let j=0;j<21;j++){
     const x=s*(.12+j*.248),y=8.172-.556*Math.sin(j*Math.PI/19)
     b(x,(9+y)/2,-13.751,.257,9-y,.333+(j%2)*.115,j%2?'#761537':'#b72347')
     n(x,y,-13.516,.26,.067,.146,gold)
   }
   for(let j=0;j<7;j++){
     const x=s*(3.69+.194*j)
     const start=6.376-.114*j
     b(x,(8.638+start)/2,-13.374,.219,8.638-start,.328+j%2*.082,j%2?'#821230':'#bd2443')
     b(x,start,-13.142,.227,.102,.147,gold)
   }
   for(const u of [5.94,9.39]){
     const x=s*u
     b(x,.983,-12.942,1.52,1.946,1.38,midnight)
     b(x,.992,-12.242,1.243,1.223,.048,jade)
     b(x,1.041,-12.192,.371,.371,.08,brass,0,.785)
     for(const y of [.21,1.746,1.926]){
       b(x,y,-12.9,1.741,.158,1.604,walnut)
       n(x,y+.088,-12.9,1.78,.043,1.619,gold)
     }
     const cup=new Blocks()
     const tone=u>6?'#b2edf0':gold,shade=u>6?'#729eb5':'#ec9430'
     cup.box(0,.102,0,1.004,.201,.816,walnut)
     cup.neon(0,.222,0,.73,.102,.649,tone)
     cup.box(0,.392,0,.267,.371,.244,shade)
     for(let i=0;i<7;i++){
       const d=[.486,.716,.928,1.035,1.067,1.071,1.17][i]
       cup.neon(0,.61+.147*i,0,d,.167,d*.74,i%3===0?shade:tone)
       cup.neon(-d*.234,.613+.147*i,d*.385,.091,.137,.047,pearl)
     }
     for(const k of [-1,1]){
       cup.neon(.671*k,1.327,0,.439,.126,.124,tone)
       cup.neon(.877*k,1.08,0,.126,.564,.124,tone)
       cup.neon(.737*k,.769,0,.411,.129,.133,shade,0,k*.43)
     }
     const trophy=cup.finish()
     trophy.position.set(x,2.057,-12.934);room.add(trophy);cups.push(trophy)
     glow.add(x,3.316,-12.26,2.362,'#ffb53c')
   }
   b(s*11.839,4.379,-8,.491,8.98,16.29,'#152943')
   for(let j=0;j<4;j++){
     const z=-1.62-3.166*j
     b(s*11.26,4.25,z,.638,8.701,.649,walnut)
     for(const h of [.293,1.491,6.961])b(s*11.26,h,z,.916,.131,.863,brass)
     // Lanterns are behind the walking line, clear of the camera.
     const x=s*(j<2?3.885:8.427)
     b(x,7.28,z,.058,3.416,.058,midnight)
     for(const h of [4.643,5.629]){
       b(x,h,z,.727,.165,.72,walnut)
       n(x,h+.076,z,.751,.043,.736,gold)
     }
     n(x,5.142,z,.56,.854,.526,'#ff9838')
     n(x,5.142,z,.437,.757,.548,pearl)
     for(const k of [-1,1])b(x+k*.242,5.142,z+.26,.051,.884,.051,walnut)
     n(x,4.407,z,.188,.19,.198,gold,0,.785)
     glow.add(x,5.118,z+.363,2.506,'#ffac47')
     if(s===1){
       b(0,8.49,z,23.5,.54,.498,walnut)
       n(0,8.203,z,22.75,.057,.176,brass)
     }
   }
 }
 hall.finish()
 const lights=glow.finish()
 return (t:number,portrait:boolean,track:number)=>{
   lights.time.value=t
   lights.height.value=portrait?760:564
   lamps.forEach((lamp,i)=>lamp.scale.setScalar(1-.62*Math.min(1,Math.abs(track-i))))
   cups.forEach((cup,i)=>cup.rotation.y=.246*Math.sin(t*1.144+i))
 }
}
