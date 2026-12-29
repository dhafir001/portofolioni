import * as T from 'three'
import {point} from './map'
import {Blocks,random} from './blocks'
import {smooth,clamp,windowAt,swimRanges} from './story'
const sea=-.73
export const swims=swimRanges.map(([from,to],i)=>{
 const start=i?19.64:6.91, end=i?21.72:8.4
 const departure=point(start),dock=point(end)
 const outward=new T.Vector3(0,0,1)
 const edge=departure.clone().addScaledVector(outward,1.46)
 const hit=edge.clone().add(new T.Vector3(1.14,0,3.18))
 const rim=dock.clone().addScaledVector(outward,1.72)
 const ladder=rim.clone().addScaledVector(outward,.58)
 hit.y=ladder.y=sea
 const bend=new T.Vector3((hit.x+ladder.x)*.5,sea,ladder.z+(i?4.8:3.2))
 const course=new T.CatmullRomCurve3([hit,bend,ladder.clone().add(new T.Vector3(-1,0,2.42)),ladder])
 return {from,to,departure,dock,edge,hit,ladder,rim,course,second:Boolean(i)}
})

export function crossings(scene:T.Scene){
 const rail=new Blocks()
 for(const {rim,dock} of swims){
   for(const s of [-1,1]){
     rail.box(rim.x+s*.51,(dock.y-.93)/2,rim.z+.16,.094,dock.y+2.07,.09,'#ff993c')
     rail.neon(rim.x+s*.51,dock.y+.47,rim.z+.13,.12,.12,.16,'#fff4ab')
     rail.box(rim.x+s*.51,dock.y+.52,rim.z-.12,.09,.09,.61,'#ffd879')
     rail.box(rim.x+s*.51,dock.y+.27,rim.z-.41,.08,.52,.08,'#d58c57')
   }
   for(let y=dock.y-.18;y>sea-.4;y-=.32)rail.box(rim.x,y,rim.z+.23,1,.074,.123,'#ffe18a')
 }
 scene.add(rail.finish())
 const foam=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),232)
 foam.frustumCulled=false
 const mat=new T.Object3D(),rng=random(456)
 const drops=Array.from({length:foam.count},(_,i)=>{
  foam.setColorAt(i,new T.Color(['#fff6cd','#98fff5','#68cfff','#cffbff'][i%4]))
  return {angle:rng()*Math.PI*2,power:.32+.67*rng(),offset:rng()}
 })
 scene.add(foam)
 const v=new T.Vector3(),focus=new T.Vector3()
 return (time:number,t:number,position:T.Vector3)=>{
   const swim=swims.find(s=>time>=s.from&&time<=s.to)
   foam.visible=!!swim
   if(!swim)return
   const {from,to,departure,edge,hit,ladder,dock,course,second}=swim
   const u=clamp((time-from)/(to-from)), flight=clamp((u-.106)/.158)
   const dive=smooth(.12,.241,u),paddle=windowAt(u,.25,.354,.708,.816)
   const climb=smooth(.771,.91,u)
   const climbPose=windowAt(u,.718,.79,.906,.958)
   const compress=windowAt(u,.025,.094,.096,.136)+windowAt(u,.866,.908,.91,.958)
   const sit=windowAt(u,.155,.215,.224,.303)
   const stroke=t*4.6+u*19
   const swimProgress=clamp((u-.264)/.517)
   const curveT=swimProgress*(1.16-.16*swimProgress)
   let heading=.28
   if(u<.106){
     position.lerpVectors(departure,edge,smooth(.0,.106,u))
   }else if(u<.264){
     // The arc is evaluated in world metres, independent of camera motion.
     position.lerpVectors(edge,hit,flight)
     position.y+=(second?2.15:1.68)*4*flight*(1-flight)-flight*.71
   }else{
     course.getPointAt(curveT,position)
     course.getTangentAt(curveT,v)
     heading=Math.atan2(v.x,v.z)
     const surface=sea-.736+.05*Math.cos(stroke*2)+.039*Math.sin(t*2.9)
     position.y=surface-.53*windowAt(u,.263,.29,.294,.342)+.026*(1-smooth(.264,.295,u))
     if(u>.713){
       heading+=Math.atan2(Math.sin(Math.PI-heading),Math.cos(Math.PI-heading))*smooth(.713,.78,u)
       position.y=T.MathUtils.lerp(position.y,dock.y,climb)+.076*Math.sin(climb*4*Math.PI)
       position.z=T.MathUtils.lerp(position.z,dock.z+1.2,smooth(.836,.923,u))
       position.z=T.MathUtils.lerp(position.z,dock.z,smooth(.923,1,u))
     }
   }
   const pitch=(second?.42:1.86)*sit+windowAt(u,.224,.308,.698,.781)*1.24
   const wet=windowAt(u,.232,.283,.765,.883)
   const splash=windowAt(u,.215,.258,.285,.37)
   const lens=windowAt(time,from,from+.167,to-.164,to)
   // Aim for the water surface during impact, not the submerged feet.
   focus.copy(position)
   focus.y=Math.max(sea+.29,position.y+1.05)-.62*Math.sin(flight*Math.PI)
   focus.x+=paddle*.32
   focus.z+=wet*.44
   let count=0
   function particle(x:number,y:number,z:number,w:number,h:number,d:number,turn:number){
    mat.position.set(x,y,z);mat.scale.set(w,h,d);mat.rotation.set(0,turn,0)
    mat.updateMatrix();foam.setMatrixAt(count++,mat.matrix)
   }
   const impact=clamp((u-.238)/.134)
   if(impact>0&&impact<1)for(const {angle:a,power:k,offset:o} of drops.slice(0,96)){
    const age=clamp((impact-o*.16)*1.22)
    const r=.21+age*(.6+1.78*k),s=(.055+o*.075)*(1-age)
    particle(hit.x+r*Math.cos(a),sea+4*age*(1-age)*k*1.84,hit.z+r*Math.sin(a),s,s*1.44,s,a)
   }
   if(wet>0)for(let j=0;j<3;j++){
    const phase=(t*.87+j/3)%1,r=.33+phase*1.42
    course.getPointAt(Math.max(0,curveT-phase*.094),v)
    for(let i=0;i<25;i++){
     const a=i*.2513+phase*.3,scale=(1-phase)*wet
     particle(v.x+Math.cos(a)*r,sea+.048+Math.sin(i+t*4)*.023,v.z+Math.sin(a)*r,.055*scale,.04*scale,r*.199*scale,-a)
    }
   }
   if(paddle>0)for(const {angle,power,offset} of drops.slice(0,46)){
     const a=(t*1.83+offset)%1
     const x=(Math.cos(angle)>0?1:-1)*(.38+a*.66)
     const z=.54-a*1.58
     const size=.065*(1-a)*paddle
     particle(position.x+Math.cos(heading)*x+Math.sin(heading)*z,sea+4*a*(1-a)*power*.31,position.z-Math.sin(heading)*x+Math.cos(heading)*z,size,size,size,angle)
   }
   foam.count=count;foam.instanceMatrix.needsUpdate=true
   return {heading,u,pitch,paddle,climbPose,climb,wet,splash,focus,stroke,compress,dive,flight,second,sit,lens,ladder}
 }
}
export type Swimming=ReturnType<ReturnType<typeof crossings>>


