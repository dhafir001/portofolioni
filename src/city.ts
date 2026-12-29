import * as T from 'three'
import {people} from './people'
import {Blocks} from './blocks'

// Tram, road traffic, the harbour wheel and pedestrians all share one draw call.
export function cityLife(scene:T.Group,point:(i:number)=>T.Vector3){
 const wheel=new Blocks(),iron='#452849',lamp='#ffce65'
 const center=new T.Vector3(-9.5,5.94,-29.2),r=5.23
 const TAU=Math.PI*2
 for(const s of [-1,1]){
  wheel.box(center.x+s*1.48,2.65,center.z,.36,7.48,.45,iron,0,s*.41)
  wheel.neon(center.x+s*1.48,2.65,center.z+.244,.084,7.44,.058,lamp,0,s*.41)
 }
 wheel.box(center.x,.16,center.z,7.5,1.34,2.42,iron)
 wheel.neon(center.x,.8,center.z+1.26,7.6,.12,.11,lamp)
 scene.add(wheel.finish())
 const geo=new T.BoxGeometry()
 geo.setAttribute('color',new T.Float32BufferAttribute([.78,.56,1,.34,.98,.78].flatMap(v=>Array(12).fill(v)),3))
 const items=new T.InstancedMesh(geo,new T.MeshBasicMaterial({vertexColors:true}),1010)
 items.frustumCulled=false
 scene.add(items)
 const transform=new T.Object3D(),tone=new T.Color()
 let count=0,setup=true
 function box(x:number,y:number,z:number,w:number,h:number,d:number,color:string,roll=0,yaw=0){
   transform.position.set(x,y,z);transform.rotation.set(0,yaw,roll,'YXZ')
   transform.scale.set(w,h,d);transform.updateMatrix()
   if(setup)items.setColorAt(count,tone.set(color))
   items.setMatrixAt(count++,transform.matrix)
 }
 const stops=[2.65,3.59,6.445,7.88,9.601,10.609,15.161,16.203,18.559,20.77,23.173]
 const citizens=people(scene,stops.length)
 const shirts=['#63bba5','#e77465','#ad8efa','#f7c355','#68c5d5']
 const rim=['#ff629e','#ffc460','#ffefa7','#65efff']
 return (t:number)=>{
   count=0
   // Cabins are suspended, so they remain level as the wheel turns.
   for(let j=0;j<84;j++){
     const angle=t*.115+TAU*j/84
     const x=center.x+r*Math.cos(angle),y=center.y+r*Math.sin(angle)
     box(x,y,center.z,.14,.413,.15,rim[Math.floor(j/7)%4],angle)
     box(center.x+.792*r*Math.cos(angle),center.y+.792*r*Math.sin(angle),center.z,.084,.34,.11,'#d46a83',angle)
     if(j%7===0){
       box((x+center.x)*.5,(y+center.y)*.5,center.z,r,.054,.096,'#fc976f',angle)
       box(x,y-.22,center.z+.26,.79,.66,.65,iron)
       box(x,y-.11,center.z+.61,.54,.313,.06,'#ffeea6')
       box(x,y-.447,center.z+.41,.827,.29,.599,rim[j/7%4])
       box(x,y+.131,center.z+.44,.95,.11,.65,iron)
     }
   }
   box(center.x,center.y,center.z+.13,.94,.94,.48,'#ff7598',t*.115)
   box(center.x,center.y,center.z+.46,.66,.66,.28,'#fff09a',-t*.115)
   // Electric train and smaller vehicles cross in opposite directions.
   for(let j=0;j<4;j++){
     const x=(t*5.52+38)%325-43-j*5.3,z=-52.06
    box(x,2.87,z,5.17,1.24,.94,'#0c5978')
    box(x,3.51,z,5.04,.12,.97,'#fff5cf')
    box(x,2.55,z,5.16,.104,1.02,'#fa614a')
    for(let i=0;i<7;i++)box(x-2.1+i*.696,3.056,z+.48,.536,.476,.074,i===3?'#ffb955':'#ffea9b')
    for(const s of [-1,1])box(x+s*1.77,2.29,z,.69,.276,.84,iron)
    box(x+2.55,2.67,z+.42,.168,.22,.22,'#fff6ba')
   }
   for(let j=0;j<10;j++){
     const x=262-((t*(6.38+(j%3)) +j*19.72)%325)
    box(x,2.51,-53.42,1.9,.41,.77,shirts[j%5])
    box(x,2.84,-53.42,1.15,.38,.73,iron)
    box(x-.96,2.53,-52.97,.137,.144,.109,'#fffdb1')
    box(x+.96,2.53,-52.97,.119,.146,.11,'#ff5251')
   }
   stops.forEach((u,j)=>{
     const moving=j%3!==1&&j!==2&&j!==4&&j!==8
     const wave=t*.78+j*2.22
     const progress=u+(moving?.32:.015)*Math.sin(wave)
     const p=point(progress),tangent=point(progress+.02).sub(point(progress-.02)).normalize()
     const cross=j===4||j===7?1.12:-1.14
     const x=p.x-cross*tangent.z,z=p.z+cross*tangent.x
     const yaw=moving?Math.atan2(tangent.x,tangent.z)+(Math.PI/2)*(1-Math.tanh(Math.cos(wave)*8)):.3*Math.sin(t+j)
     const stride=moving?Math.sin(t*6.2+j)*Math.abs(Math.cos(wave)):0
     const hello=moving?0:Math.max(0,Math.sin(t*1.1+j))**2
     citizens.actor(j,t,x,p.y,z,yaw,stride,'guest',hello,.91+.045*(j%4))
   })
   citizens.finish()
   // The little harbour cats keep watch by the mooring posts.
   for(let j=0;j<3;j++){
     const p=point([.37,10.64,21.22][j])
     const x=p.x,y=p.y,z=p.z+.98,c=j===1?'#db8759':'#ffb753'
     box(x,y+.229,z,.46,.39,.61,c)
     box(x,y+.494,z+.19,.575,.427,.397,c)
     box(x,y+.405,z+.393,.294,.163,.069,'#fff2c8')
     box(x,y+.457,z+.443,.08,.044,.055,'#69223d')
     for(const side of [-1,1]){
       box(x+.197*side,y+.721,z+.159,.142,.164,.15,c)
       box(x+.146*side,y+.54,z+.395,.06,.096,.051,iron)
     }
     for(let k=0;k<6;k++)box(x+.174+.085*k,y+.206+.036*k+.076*Math.sin(t*2-.52*k),z-.26,.11,.123,.12,k===5?'#ffefcf':c)
   }
   if(setup)items.instanceColor!.needsUpdate=true
   setup=false;items.count=count;items.instanceMatrix.needsUpdate=true
 }
}



