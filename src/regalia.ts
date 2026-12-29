import * as T from 'three'
import {Blocks} from './blocks'
import {smooth} from './story'
import type {Ceremony} from './campus'

const black='#161529',cloth='#24203c',silk='#3b3658',teal='#079596',gold='#ffbb35',cream='#ffecab'

export function regalia(scene:T.Scene,torso:T.Group,face:T.Group){
 const clothing=new Blocks(),cap=new Blocks(),fringe=new Blocks()
 const b=clothing.box
 b(0,.758,0,.61,.674,.546,black)
 b(0,.431,0,.666,.285,.562,cloth)
 b(0,.291,0,.683,.051,.58,black)
 b(0,1.124,0,.596,.143,.443,cream)
 b(0,1.079,0,.755,.103,.628,teal)
 for(const s of [-1,1]){
   b(s*.279,.65,.282,.078,.659,.065,cloth,0,s*.055)
   b(s*.182,.737,.304,.127,.732,.065,teal,0,-s*.105)
   b(s*.242,.738,.323,.033,.733,.062,gold,0,-s*.105)
   b(s*.176,.426,.352,.124,.053,.023,cream)
   b(s*.092,.993,.349,.029,.326,.031,gold,0,-s*.571)
   b(s*.133,.942,-.298,.127,.374,.051,teal,0,-s*.792)
   b(s*.159,.91,-.329,.028,.429,.018,gold,0,-s*.792)
 }
 b(0,.837,.374,.136,.136,.051,gold,0,Math.PI*.25)
 clothing.neon(0,.837,.405,.072,.073,.018,cream,0,Math.PI*.25)
 cap.box(0,.425,0,.982,.229,.846,black)
 cap.box(0,.347,.012,.993,.046,.864,silk)
 cap.box(0,.563,0,1.17,.095,1.137,black,.08)
 cap.box(0,.616,0,1.191,.046,1.152,silk,.08)
 cap.box(0,.661,0,.108,.052,.105,gold)
 cap.box(.26,.65,.242,.68,.023,.024,gold,-.748)
 fringe.box(0,-.222,0,.026,.483,.031,gold)
 fringe.box(0,-.451,0,.069,.063,.072,cream)
 fringe.box(0,-.546,0,.09,.137,.084,gold)
 for(let j=-1;j<=1;j++)fringe.box(j*.034,-.624,0,.026,.083,.053,j?gold:cream)
 const gown=clothing.finish(),hat=cap.finish(),tassel=fringe.finish()
 hat.add(tassel);tassel.position.set(.515,.634,.484)
 torso.add(gown);face.add(hat)

 // One rolled diploma, shared by the lecturer's presentation and the student's hand.
 const scroll=new Blocks()
 for(let j=0;j<3;j++){
   scroll.box(0,0,0,.839,.157,.139,'#fff1d2',0,0,j*Math.PI/3)
   scroll.box(0,0,0,.116,.187,.177,'#d62746',0,0,j*Math.PI/3)
 }
 for(const s of [-1,1]){
   scroll.box(s*.382,0,0,.032,.18,.169,gold)
   scroll.box(s*.423,0,0,.014,.109,.113,'#ad6754')
   scroll.box(s*.431,0,0,.014,.064,.069,cream)
   scroll.box(s*.06,-.13,.074,.065,.23,.032,'#ea3455',0,s*.307)
 }
 scroll.box(0,0,.106,.143,.141,.043,gold,0,.785)
 scroll.neon(0,0,.137,.071,.071,.028,cream,0,.785)
 const diploma=scroll.finish();scene.add(diploma)
 const v=new T.Vector3(),to=new T.Quaternion(),tilt=new T.Quaternion(),angles=new T.Euler()
 return (ceremony:Ceremony|undefined,t:number,hand:T.Group,walk:number)=>{
   const dress=ceremony?.dress??0
   gown.visible=dress>.01
   const progress=smooth(.27,.918,dress)
   hat.visible=progress>0
   diploma.visible=!!ceremony&&ceremony.diploma>.001
   if(!ceremony)return
   gown.scale.y=smooth(0,.432,dress)
   gown.position.y=1.048*(1-gown.scale.y)
   const appear=Math.min(1,progress*2.34)
   hat.scale.setScalar(appear)
   hat.position.y=.312*(1-progress)
   hat.rotation.z=-.123*(1-progress)
   tassel.rotation.z=.107*Math.sin(4*t)+walk*.26*Math.sin(t*8)+.35*(1-progress)
   tassel.rotation.x=Math.min(0,-.166+.162*Math.sin(3*t))
   if(!diploma.visible)return
   const {transfer,raise,carried,source}=ceremony
   hand.updateWorldMatrix(true,false)
   hand.getWorldPosition(v)
   hand.getWorldQuaternion(to)
   tilt.setFromEuler(angles.set(0,-.12,.216+.733*raise-.61*carried))
   to.multiply(tilt)
   v.add(new T.Vector3(.133,.021,.065).applyQuaternion(to))
   diploma.position.copy(source).lerp(v,transfer)
   diploma.quaternion.identity().slerp(to,transfer)
   diploma.scale.setScalar(ceremony.diploma)
 }
}

