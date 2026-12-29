import * as T from 'three'
import {places} from './locations'
import {ocean} from './ocean'
import {lightClock} from './blocks'
import {buildMap,point} from './map'
import {traveller} from './traveller'
import {clamp,shot,smooth,windowAt} from './story'
import {murals} from './murals'
import {crossings} from './swim'
import {lodge} from './lodge'
import {cinema} from './cinema'
import {stadium} from './stadium'
import {campus} from './campus'
import {bedroom} from './bedroom'
import {lab} from './lab'
import {school} from './school'
import {footfall} from './sound'
import {ferry,voyage} from './voyage'

export function createScene(canvas:HTMLCanvasElement){
 const renderer=new T.WebGLRenderer({canvas,antialias:false,stencil:true,powerPreference:'high-performance',alpha:false})
 const scene=new T.Scene()
 scene.fog=new T.Fog('#af73a8',24,148)
 const camera=new T.PerspectiveCamera(45,1,.045,470)
 const town=new T.Group();scene.add(town)
 const coast=ocean(scene),updateMap=buildMap(town,scene),animate=traveller(scene)
 const home=lodge(scene)
 const movies=cinema(scene)
 const arena=stadium(scene)
 const university=campus(scene)
 const fieldStudy=school(scene)
 const labVisit=lab(scene),cabin=bedroom(scene)
 const sailing=ferry(scene)
 const signs=murals(scene),swimming=crossings(scene)
 const target=new T.Vector3(),eye=new T.Vector3(),previous=new T.Vector3(),motion=new T.Vector3(),follow=new T.Vector3()
 let hop=-10,lastHop=0,speed=0,lensShift=0,sailingOut=false
 let w=0,h=0,old=-1,walk=0,steps=0,lastHeading=0,lastMotion=0,resolution=0
 const mix=T.MathUtils.lerp
 return {
  draw(time:number,t:number,dt:number,width:number,height:number,mx:number,my:number,reduced:boolean,jump:number,bend:number){
   const close=windowAt(time,2.94,3.6,5.49,6.13)
   const detail=close>.52||(time>7.81&&time<8.32)||(time>11.698&&time<11.96)||(time>13.17&&time<13.68)||(time>=15.82&&time<=23.7)||(time>24.91&&time<27.064)||(time>27.94&&time<30.24)
   const quality=Math.min(devicePixelRatio||1,(detail?2140:1600)/width,(detail?1500:1000)/height)
   if(w!==width||h!==height||resolution!==quality){
    w=width;h=height;resolution=quality
    renderer.setSize(Math.round(w*quality),Math.round(h*quality),false)
    camera.aspect=w/h;camera.updateProjectionMatrix()
   }
   const narrow=w/h<1.15
   const [,index,angle,dist,high,aim,side]=shot(time)
   let place=index
   // A shorter beat on the same jetty keeps the traveller beside portrait-format walls.
   if(narrow){
     const stops=[
       [1.51,.06,.51,1.78,2.35],[4.99,5.51,6,9.13,9.53],[9.272,11.66,11.72,11.906,11.96],
       [24,34.68,34.978,35.3,35.4],
     ]
     for(const [centre,a,b,c,d] of stops)place+=(centre-index)*.85*windowAt(time,a,b,c,d)
   }
   // Leave the cinema apron at board 14. Interpolate the path parameter,
   // never the chord between the cinema and the observatory across the bay.
   if(time>=23.61&&time<24.55){
     const start=place
     const end=18
     const r=smooth(24.28,24.55,time)
     place=mix(start,14,smooth(23.61,24.134,time))+(end-14)*r
   }
   const pos=point(place)
   const reading=windowAt(time,5.571,5.969,6.911,7.081)+windowAt(time,8.495,8.628,9.137,9.494)
   const offsetX=narrow?5.581:6.384
   pos.lerp(new T.Vector3(places.campus+offsetX,.609,-16.125),reading)
   const swim=swimming(time,t,pos)
   const reset=old<0||Math.abs(time-old)>.72||reduced||(sailingOut&&voyage.age===0)
   sailingOut=voyage.age>0
   const yaw=angle+mx*.092*(1-close)
   const offset=side*(narrow?.32:1)
   const distance=dist*(narrow?1.13+(.57+Math.max(0,.46-w/h)*3)*close:1)
   target.copy(pos);target.y+=aim+(narrow?.12-.12*close:0)
   target.x+=Math.cos(yaw)*offset;target.z-=Math.sin(yaw)*offset
   eye.set(target.x+Math.sin(yaw)*distance,pos.y+high+my*.45*(1-close),target.z+Math.cos(yaw)*distance)
   if(swim){
     const {u,focus,paddle,wet,second}=swim
     const angle=(second?.36:-.24)*(1-smooth(.55,.95,u))+
       windowAt(u,.21,.41,.61,.85)*(.93+.26*Math.sin(u*9))-.17*Math.sin(2*Math.PI*u)
     const d=(7.1-2.09*paddle)*(narrow?1.22:1)
     const look=new T.Vector3(focus.x+Math.sin(angle)*d,Math.max(.29,focus.y+1.42+1.21*Math.sin(Math.PI*u*2.14)**2-.62*wet),focus.z+Math.cos(angle)*d)
     eye.lerp(look,swim.lens);target.lerp(focus,swim.lens)
   }
   const mural=signs.update(time,t,w/h,eye,target,pos)
   const visit=home.update(time,t,w/h,pos,eye,target)
   const work=arena.update(time,t,w/h,pos,eye,target)
   const degree=university.update(time,t,w/h,pos,eye,target)
   const study=fieldStudy.update(time,t,w/h,pos,eye,target,reduced)
   const film=movies.update(time,t,w/h,pos,eye,target)
   const pc=labVisit.update(time,t,w/h,pos,eye,target)
   const cv=cabin.update(time,t,w/h,pos,eye,target)
   const boat=sailing(time,t,w/h,pos,eye,target)
   const seated=cv?.seat??pc?.sit??film?.sit??0
   const wall=Math.max(mural,visit?.present??0,boat?.face??0)
   town.visible=!visit?.inside&&!film?.inside&&!degree?.inside&&!pc?.inside&&!cv?.inside
   const alive=1-close
   const freeLook=alive*(1-(visit?.blend??0))
   const steer=mx*freeLook*wall*(narrow?.23:1)
   eye.x+=steer*.61
   eye.y+=my*freeLook*wall*.21
   eye.y+=.049*Math.sin(t*.62)*freeLook*(1-(pc?.focus??0))
   const cycle=t%17.8
   const stroll=windowAt(cycle,2.3,3.31,5.31,6.57)-windowAt(cycle,10,11.35,12.35,14.06)
   if(!swim&&!study&&!boat){
     // A little lateral freedom and occasional independent steps while the camera rests.
     const tangent=point(place+.02).sub(point(place-.02)).normalize()
     const wander=alive*(.27*Math.sin(place*3.04)+.054*Math.sin(t*1.16))
     const roam=alive*stroll*(time<.35?.96:.53)*(narrow?.68:1)
     const lock=Math.max(reading,cv?.blend??0,pc?.blend??0,degree?.blend??0,visit?.blend??0,work?.blend??0,film?.blend??0,windowAt(time,24.01,24.18,24.52,24.68),windowAt(time,9.3,9.52,10.99,11.19)+windowAt(time,30.75,30.9,31.94,32.06))
     pos.x+=(-tangent.z*wander+tangent.x*roam)*(1-lock)
     pos.z+=(tangent.x*wander+tangent.z*roam)*(1-lock)
   }
   motion.subVectors(pos,previous);motion.y=0
   const moved=reset?0:motion.length(),velocity=moved/dt
   const land=swim?1-windowAt(swim.u,.06,.128,.91,.964):1
   // Limit the phase speed on rapid wheel scrubs and retain the heading between wheel ticks.
   speed=reset?0:mix(speed,Math.min(velocity,7),1-Math.exp(-dt*13))
   const running=land*(1-close)*(1-seated)*(1-(boat?.face??0))*smooth(.052,1.18,speed)**.55
   walk+=((reduced||reset?0:running)-walk)*(1-Math.exp(-dt*(running>walk?13:6)))
   if(reset){walk=0;lastMotion=-1}
   if(speed>.135&&velocity>.09&&moved>.0001){
     lastMotion=t
     lastHeading=Math.atan2(motion.x,motion.z)
   }
   steps+=Math.min(moved/Math.max(.34,walk),dt*3.68)*Math.PI/.514*land
   const toward=Math.atan2(eye.x-pos.x,eye.z-pos.z)
   const delta=Math.atan2(Math.sin(lastHeading-toward),Math.cos(lastHeading-toward))
   // Small steps across a façade are sidesteps. Keep the gaze on the viewer.
   const strolling=(1-smooth(1,2.1,speed))*Math.max(wall,1-smooth(.22,.65,time))
   const turn=mix(delta,Math.sin(delta)*.74,strolling)
   const face=toward+turn*Math.max(smooth(.08,.5,walk),1-smooth(.14,.5,t-lastMotion))*alive
   let heading=face
   if(boat)heading+=Math.atan2(Math.sin(Math.PI*(1-boat.face)-face),Math.cos(Math.PI*(1-boat.face)-face))*boat.blend
   if(cv)heading+=Math.atan2(Math.sin(cv.facing-face),Math.cos(cv.facing-face))*cv.blend
   if(pc)heading+=Math.atan2(Math.sin(pc.facing-face),Math.cos(pc.facing-face))*pc.blend
   if(study)heading+=Math.atan2(Math.sin(study.facing-face),Math.cos(study.facing-face))*study.turn
   if(degree)heading+=Math.atan2(Math.sin(degree.facing-face),Math.cos(degree.facing-face))*degree.blend
   if(work)heading+=Math.atan2(Math.sin(work.facing-face),Math.cos(work.facing-face))*work.blend
   if(visit)heading+=Math.atan2(Math.sin(visit.facing-face),Math.cos(visit.facing-face))*visit.turn
   if(film){
     const sideways=windowAt(time,14.86,14.972,15.051,15.152)
     const towardSeat=windowAt(time,15.442,15.524,15.549,15.622)
     const leaving=smooth(23.702,23.862,time)
     const direction=Math.PI-sideways*1.15+towardSeat*.91-leaving*Math.PI
     const weight=windowAt(time,14.326,14.466,24.084,24.22)
     heading+=Math.atan2(Math.sin(direction-face),Math.cos(direction-face))*weight
   }
   if(swim){
    const turn=windowAt(swim.u,0,.087,.937,1)
    heading+=Math.atan2(Math.sin(swim.heading-face),Math.cos(swim.heading-face))*turn
   }
   // Trigger at a spot on the path, then finish the motion on a real-time clock.
   if(!reset&&!reduced&&!swim&&t-hop>1.1){
    for(const at of [2.09,14.036]){
      if((time-at)*(old-at)<=0&&time!==old){hop=t;lastHop=.8}
    }
    if(cycle>=13.13&&cycle-dt<13.13&&speed<1.55&&time<.35){hop=t;lastHop=.46}
   }
   if(reset||swim)hop=-10
   const age=t-hop,air=clamp((age-.116)/.58)
   jump=Math.max(jump,lastHop*4*air*(1-air))
   bend+=windowAt(age,0,.095,.119,.193)*.72+windowAt(age,.64,.74,.762,.971)*.7
   if(swim||cv||pc||study||work||degree||visit||boat||film&&time>14.39&&time<24.074){jump=0;bend=0}
   if(!swim&&!reset)footfall(steps,walk,t,jump)
   animate(pos,heading,walk,steps,t,time,dt,narrow,jump*(1-close),bend,swim,wall,mx,reset,visit?.reach??0,visit?.blend??0,film,work,degree,study,pc,cv)
   // Damp camera acceleration separately from the character.
   const fastExit=windowAt(time,8.255,8.32,8.461,8.55)+windowAt(time,24.018,24.098,24.289,24.4)
   // At a real doorway the camera must cross on the same frame as its
   // aperture. The scroll clock is already eased before sampling this shot.
   const threshold=Math.max(degree?.blend??0,visit?.blend??0)
   const damping=reset||reduced?1:1-(1-threshold)*Math.exp(-dt*(10.8+fastExit*8.2+18*reading+14*windowAt(time,34.83,34.94,35.19,35.3)))
   follow.lerp(target,damping)
   camera.position.lerp(eye,damping)
   if(narrow&&!close&&!visit?.blend&&!film?.blend&&!pc&&!cv&&!work&&!boat&&(!degree||degree.blend<.99)){
     // Keep a shoulder-width margin as the camera turns off the narrow piers.
     const across=new T.Vector3(camera.position.z-follow.z,0,follow.x-camera.position.x).normalize()
     const gap=across.dot(pos)-across.dot(camera.position)
     const safe=(time>34.75?.285:.225)*camera.position.distanceTo(pos)*w/h
     const shift=gap-T.MathUtils.clamp(gap,-safe,safe)
     camera.position.addScaledVector(across,shift);follow.addScaledVector(across,shift)
   }
   camera.lookAt(follow)
   lensShift=mix(lensShift,film?.shift??0,damping)
   if(lensShift>.0001)camera.setViewOffset(w,h,0,-lensShift*h,w,h)
   else if(camera.view?.enabled)camera.clearViewOffset()
   if(town.visible)updateMap(time,t,canvas.height)
   lightClock.value=t
   if(visit?.inside||film?.inside||degree?.inside||pc?.inside||cv?.inside)renderer.render(scene,camera)
   else coast.render(renderer,camera,t,smooth(7,25,time),swim?pos:null)
   signs.project(camera,visit?.screen??work?.screen??degree?.screen??pc?.screen??(voyage.age?undefined:boat?.screen))
   cabin.project(camera,time)
   labVisit.project(camera,time,pc)
   university.projectDoor(camera,time)
   fieldStudy.project(camera,time)
   arena.projectGate(camera,time)
   home.projectDoor(time,camera)
   movies.screenHit(camera,time)
   old=time;previous.copy(pos)
  },
  dispose(){
   scene.traverse(obj=>{
    if(obj instanceof T.Mesh||obj instanceof T.Points){
     obj.geometry.dispose()
     if(obj instanceof T.InstancedMesh)obj.dispose()
     obj.material.map?.dispose()
     obj.material.uniforms?.portrait?.value?.dispose()
     obj.material.dispose()
    }
   })
   signs.dispose();coast.dispose();renderer.dispose()
  }
 }
}


