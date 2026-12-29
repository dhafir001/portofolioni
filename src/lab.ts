import * as T from 'three'
import {places} from './locations'
import {entrance,roomSet} from './labRoom'
import {terminal,projectTabs} from './terminal'
import {labPages,smooth,windowAt} from './story'
import {computerSound} from './sound'

const origin=new T.Vector3(places.observatory,2.631,-28.46)
const mix=T.MathUtils.lerp
export type Computing={blend:number,sit:number,facing:number,inside:boolean,focus:number,typing:number,mouse:number,screen?:T.Mesh<T.PlaneGeometry>}

export function lab(scene:T.Scene){
 const root=new T.Group(),room=new T.Group()
 root.position.copy(origin);scene.add(root);root.add(room)
 const outside=entrance(root),inside=roomSet(room),display=terminal(room)
 const p=new T.Vector3(),cam=new T.Vector3(),look=new T.Vector3()
 const displayCam=new T.Vector3(),displayAim=new T.Vector3()
 const door=document.getElementById('lab-hit')
 let lastPage=-1,since=0,typingEnd=0

 return {
   update(time:number,t:number,ratio:number,hero:T.Vector3,eye:T.Vector3,aim:T.Vector3):Computing|undefined{
     root.visible=time>23.86&&time<29.42
     const blend=windowAt(time,24.49,24.553,27.181,27.223)
     const leaving=time>=labPages[3]
     // Reuse the aisle and camera track in reverse to get back to the same pier.
     const u=Math.min(1,Math.max(0,leaving?(27.18-time)/.22:(time-24.55)/.64))
     const doorOpen=smooth(.067,.224,u)
     const sit=smooth(.701,.805,u),focus=smooth(.863,1,u)
     const page=sit<.8?-1:time<labPages[1]?0:time<labPages[2]?1:2
     if(page!==lastPage){
       if(page>=0){
         since=t
         typingEnd=lastPage<0?1.914:.98
         if(t>0)computerSound(lastPage<0?'start':'switch')
       }
       lastPage=page
     }
     if(!root.visible)return
     outside(t,doorOpen)
     room.visible=doorOpen>0
     if(!blend)return
     const elapsed=t-since
     const typing=t>0&&page>=0?windowAt(elapsed,0,.057,typingEnd,typingEnd+.19):0
     const mouse=sit*(1-typing)
     let screen
     if(room.visible){
       inside(t,sit,mouse)
       screen=display(time,t,ratio,smooth(.695,.827,u),displayCam,displayAim)
     }
     const portrait=ratio<1.12
     const doorWalk=smooth(0,.175,u),aisle=smooth(.171,.633,u)
     const turn=smooth(.587,.725,u)
     const x=.573*smooth(.35,.538,u)-1.09*turn
     const z=4.33-2.338*doorWalk-10.441*aisle
     hero.lerp(p.set(x,.019,z).add(origin),blend)
     // Pass through the open doors at their centre, then arc around the right
     // shoulder as the chair rolls in. The last shot is normal to the tilted CRT.
     const approach=smooth(.04,.291,u)
     const travel=smooth(.268,.516,u)
     const arc=smooth(.553,.789,u)
     const hall=windowAt(u,.365,.504,.559,.728)
     const view=portrait?Math.max(13.09,9.42/ratio):11.904
     cam.set(-.493*(1-approach)+arc*(portrait?1.848:2.163)-hall*(portrait?1.271:.365),
       mix(2.955,1.932,approach)+.297*arc+1.2*hall,
       mix(view,4.969,approach)-5.461*travel-(portrait?5.71:6.679)*arc)
     look.set(x*(1-arc)-.271*arc-hall*(portrait?.94:.347),
       mix(2.317,1.256,approach)-.03*arc+.176*hall,
       mix(.58,z-.583,approach)+.163*arc)
     if(room.visible){
       cam.lerp(displayCam,focus);look.lerp(displayAim,focus)
     }
     eye.lerp(cam.add(origin),blend);aim.lerp(look.add(origin),blend)
     const facing=Math.PI-.21*windowAt(u,.35,.412,.52,.584)+.932*windowAt(u,.56,.605,.664,.726)
       -.094*sit-(leaving?Math.PI*(1-smooth(.482,.705,u)):0)
     return {blend,sit,focus,inside:u>.51,facing,typing,mouse,
       screen:focus>.81?screen:undefined}
   },
   project(camera:T.Camera,time:number,visit?:Computing){
     projectTabs(visit?.screen,camera)
     if(!door)return
     door.hidden=time<24.518||time>24.666
     if(door.hidden)return
     const a=p.set(-1.46,3.276,.2).add(origin).project(camera)
     const b=cam.set(1.46,0,.2).add(origin).project(camera)
     door.style.cssText='left:'+50*(1+a.x)+'%;top:'+50*(1-a.y)+'%;width:'+50*(b.x-a.x)+'%;height:'+50*(a.y-b.y)+'%'
   }
 }
}
