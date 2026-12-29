import * as T from 'three'
import {random} from './blocks'

// Birds and drifting lanterns share a single instanced draw call in both cameras.
export function harbourLife(scene:T.Object3D){
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),560)
 mesh.frustumCulled=false
 scene.add(mesh)
 const rng=random(68),part=new T.Object3D(),color=new T.Color()
 const lights=Array.from({length:49},()=>({
  x:rng()*244-20,y:rng()*22,z:-17-rng()*20,size:.58+rng()*.93,
  speed:rng()*.52+.27,seed:rng()*15
 }))
 let i=0,init=true
 function pixel(x:number,y:number,z:number,w:number,h:number,d:number,ink:string,roll=0,yaw=0){
   part.position.set(x,y,z)
   part.rotation.set(0,yaw,roll,'YXZ')
   part.scale.set(w,h,d)
   part.updateMatrix()
   if(init)mesh.setColorAt(i,color.set(ink))
   mesh.setMatrixAt(i++,part.matrix)
 }
 return (t:number)=>{
   i=0
   for(const {x,y,z,size:s,speed,seed} of lights){
    const f=(y+t*speed)%22
    const a=t*.52+seed
    const Y=2.7+f,X=x+Math.sin(a*.54)*2.02+f*.16,Z=z+.82*Math.cos(a*.69)-(x>149&&x<198?33:x>10?17:4)
    const tint=seed<8?'#ff6c57':'#ffa747'
    const r=s*Math.min(1,f,22-f),roll=Math.sin(a)*.14
    pixel(X,Y,Z,.29*r,.4*r,.29*r,tint,roll,a)
    pixel(X,Y-.11*r,Z,.312*r,.13*r,.313*r,'#ffdb75',roll,a)
    pixel(X,Y-.24*r,Z,.17*r,r*(.1+.031*Math.sin(t*12+seed)),.17*r,'#fff8b7')
    pixel(X,Y+.21*r,Z,.23*r,.054*r,.23*r,'#ffcca1',roll,a)
   }
   for(let flock=0;flock<3;flock++)for(let j=0;j<6;j++){
    const phase=t*(.173+flock*.027)-j*.072+flock
    const x=flock*84+Math.sin(phase)*18
    const z=-28-flock*7-4*Math.cos(phase)+Math.cos(j*2.7)*2.9
    const y=7.36+Math.sin(phase*2.3)*1.98+Math.sin(j*4)*.58
    const flap=.39+.53*Math.cos(t*7+j*2.4)*(.56+.44*Math.cos(t*1.8+j))
    const yaw=Math.atan2(Math.cos(phase)*18,Math.sin(phase)*4)
    const dx=Math.sin(yaw),dz=Math.cos(yaw)
    pixel(x,y,z,.118,.099,.41,'#ffedcf',0,yaw)
    pixel(x+.227*dx,y+.027,z+.227*dz,.095,.065,.125,'#ffc056',0,yaw)
    for(const sign of [-1,1]){
     const k=sign*Math.cos(flap)
     pixel(x+dz*k*.17,y+.169*Math.sin(flap),z-dx*k*.17,.38,.06,.184,'#fff2d8',sign*flap,yaw)
     pixel(x+dz*k*.418,y+.32*Math.sin(flap)-.016,z-dx*k*.418,.25,.055,.13,'#52334a',sign*(flap-.48),yaw)
    }
   }
   if(init)mesh.instanceColor!.needsUpdate=true
   init=false;mesh.count=i;mesh.instanceMatrix.needsUpdate=true
 }
}
