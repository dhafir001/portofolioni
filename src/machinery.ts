import * as T from 'three'
import {Blocks,random} from './blocks'
import {smooth,windowAt} from './story'

const iron='#292534',steel='#57576a',rubber='#191929',ochre='#dc6720',yellow='#ffae1d'
const glass='#346286',sky='#85daeb',cream='#fff4b7',metal='#c3cadd'
const V=T.Vector3

// Machine coordinates are local to the arena floor. The cylinder ends are
// recomputed from the joint anchors each frame so the rods stay connected.
export function machinery(site:T.Group){
 const deck=new Blocks(site)
 const b=deck.box,n=deck.neon
 const shadow=(x:number,z:number,w:number,d:number)=>b(x,.042,z,w,.028,d,'#70433e')
 shadow(-1.59,-9.56,3.86,2.09)
 for(const s of [-1,1]){
   const z=-9.56+s*.72
   b(-1.59,.417,z,3.36,.63,.573,rubber)
   for(let i=0;i<17;i++){
     const x=-3.138+i*.193
     b(x,.732,z,.159,.083,.623,steel)
     b(x,.113,z,.131,.097,.645,iron)
     if(i%4===0){
       b(x+.063,.404,z,.437,.396,.632,steel)
       b(x+.063,.404,z,.226,.219,.667,iron,0,.785)
     }
   }
 }
 b(-1.59,.877,-9.56,1.89,.27,1.51,iron)
 const turn=new Blocks()
 turn.box(0,.192,0,2.82,.422,1.852,yellow)
 turn.box(.849,.635,0,1.25,.62,1.74,ochre)
 turn.box(.852,.984,0,1.361,.144,1.818,yellow)
 turn.box(-.312,1.044,.48,1.28,1.512,.908,iron)
 turn.box(-.327,1.181,.933,1.04,.92,.064,glass)
 turn.box(-.904,1.201,.47,.115,.937,.773,glass)
 turn.box(-.37,1.491,.984,.98,.09,.063,sky)
 // Operator behind the cab's safety glass.
 turn.box(-.237,1.117,.982,.364,.317,.035,'#bd815d')
 turn.box(-.262,1.31,.989,.473,.129,.056,cream)
 turn.box(-.242,1.405,.991,.346,.09,.052,yellow)
 turn.box(-.329,1.17,1.008,.043,.073,.029,iron)
 turn.box(-.23,.873,.99,.494,.166,.042,ochre)
 turn.box(-.58,1.233,.988,.065,.836,.066,yellow)
 turn.box(-.309,1.84,.46,1.499,.172,1.117,yellow)
 turn.box(-.413,1.956,.46,.852,.096,.966,ochre)
 turn.neon(-1.028,1.799,.567,.125,.123,.56,cream)
 for(let j=0;j<6;j++)turn.box(.548+j*.146,.704,.898,.078,.302,.06,iron)
 turn.box(.899,1.28,-.413,.14,.62,.15,iron)
 const cab=turn.finish();site.add(cab);cab.position.set(-1.59,.96,-9.56)
 const boom=new Blocks()
 boom.box(-1.163,0,0,2.526,.401,.419,yellow)
 boom.box(-1.158,-.192,0,2.343,.082,.429,ochre)
 boom.box(-.53,.209,0,.93,.117,.365,yellow)
 for(const x of [0,-2.324]){
   boom.box(x,0,0,.368,.352,.495,ochre,0,.785)
   boom.box(x,0,0,.199,.19,.567,metal)
 }
 const arm=boom.finish();cab.add(arm);arm.position.set(-.899,.654,-.423)
 const link=new Blocks()
 link.box(-.93,0,0,2.487,.311,.35,yellow)
 link.box(-1.92,-.107,0,.51,.221,.415,ochre)
 link.box(-2.074,.003,0,.189,.214,.472,metal)
 const stick=link.finish();arm.add(stick);stick.position.x=-2.324
 const scoop=new Blocks()
 scoop.box(-.056,-.282,0,.224,.671,.885,iron,0,.17)
 scoop.box(.341,-.616,0,1.026,.219,.955,steel,0,.12)
 for(let j=0;j<5;j++)scoop.box(.861,-.533,-.366+j*.183,.284,.116,.104,metal,0,.152)
 for(const side of [-1,1])scoop.box(.302,-.312,side*.445,.688,.492,.098,iron,0,-.238)
 scoop.box(0,0,0,.29,.28,.953,steel)
 const bucket=scoop.finish();stick.add(bucket);bucket.position.x=-2.074
 const earth=new Blocks()
 for(let i=0;i<8;i++)earth.box(.16+.161*(i%4),-.182+(i%3)*.032,Math.floor(i/4)*.32-.158,.238,.241,.35,i%2?'#aa623d':'#814131')
 const payload=earth.finish();bucket.add(payload)
 const pins:[T.Group,T.Vector3,T.Group,T.Vector3,T.Group][]=[]
 function cylinder(pa:T.Group,start:T.Vector3,pb:T.Group,end:T.Vector3){
  const rod=new Blocks()
  rod.box(-.5,0,0,1,.077,.076,metal)
  rod.box(-.266,0,0,.532,.149,.145,iron)
  rod.box(-.537,0,0,.066,.168,.168,ochre)
  const obj=rod.finish();cab.add(obj);pins.push([pa,start,pb,end,obj])
 }
 cylinder(cab,new V(-1.283,.323,-.1),arm,new V(-1.55,-.208,.29))
 cylinder(arm,new V(-.51,.15,.31),stick,new V(.261,.145,.31))
 cylinder(stick,new V(-.47,.249,.29),bucket,new V(.216,-.317,.31))
 const axis=new V(-1,0,0),start=new V(),end=new V()
 const rng=random(319)
 for(let i=0;i<83;i++){
   const a=rng()*6.283,r=rng()*1.39
   b(-5.62+Math.cos(a)*r,.159,-9.384+Math.sin(a)*r*.82,.28+rng()*.489,.228+(1-r*.68)*rng(),.352+rng()*.27,
    ['#b16539','#8f4a35','#df8847','#9c5035'][i%4],a)
 }
 const drops=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:'#ca7c46'}),34)
 drops.frustumCulled=false;site.add(drops)
 const grain=new T.Object3D(),impact=new V()
 // Tipper truck on a separate haul road.
 const vehicle=new Blocks()
 vehicle.box(0,.74,0,4.445,.385,1.642,iron)
 vehicle.box(1.598,1.61,0,1.473,1.692,1.67,'#ed6426')
 vehicle.box(1.688,1.956,0,1.334,.701,1.756,glass)
 vehicle.box(1.827,2.19,0,1.073,.106,1.819,sky)
 vehicle.box(1.603,2.412,0,1.616,.193,1.814,'#ffe4ae')
 vehicle.box(1.544,2.577,0,.678,.127,.927,steel)
 vehicle.box(2.359,1.303,0,.066,.45,.957,iron)
 for(const k of [-1,1]){
   vehicle.neon(2.383,1.216,k*.651,.09,.188,.305,cream)
   vehicle.neon(-2.267,.887,k*.574,.118,.164,.264,'#ff492f')
   vehicle.box(1.454,1.373,k*.855,.24,.067,.075,metal)
   vehicle.box(1.902,1.96,k*.879,.086,.854,.05,iron)
   vehicle.box(2.115,1.827,k*.973,.147,.29,.24,iron)
 }
 const truck=vehicle.finish();site.add(truck)
 const plume=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({
   transparent:true,opacity:.36,color:'#f6bb85',depthWrite:false
 }),26)
 plume.frustumCulled=false;site.add(plume)
 const beacon=new Blocks()
 beacon.neon(0,0,0,.319,.211,.31,'#fff277')
 const flash=beacon.finish();truck.add(flash);flash.position.set(1.564,2.724,0)
 const tray=new Blocks()
 tray.box(1.47,.49,0,3.02,.938,1.705,ochre)
 tray.box(1.49,1.013,0,3.13,.165,1.876,yellow)
 tray.box(2.988,.776,0,.122,1.434,1.729,yellow)
 for(let j=0;j<8;j++){
   tray.box(.105+j*.381,.482,0,.108,.906,1.811,yellow,0,-.116)
   tray.box(.165+j*.353,1.08,0,.42,.29+rng()*.455,1.385,'#9e5641')
 }
 const bed=tray.finish();truck.add(bed);bed.position.set(-2.222,.959,0)
 const wheels:T.Group[]=[]
 for(const x of [-1.654,-.684,1.53]){
   const wheel=new Blocks()
   for(let j=0;j<4;j++)wheel.box(0,0,0,.906,.408,1.851,rubber,0,.785*j)
   for(const s of [-1,1]){
    wheel.box(0,0,s*.945,.478,.477,.057,steel)
    wheel.box(0,0,s*.982,.218,.22,.048,metal,0,.785)
   }
   const axle=wheel.finish();truck.add(axle);axle.position.set(x,.498,0);wheels.push(axle)
 }
 // A lattice tower crane hoists steel over the unfinished section of the stands.
 const tower=new Blocks()
 for(let j=0;j<13;j++){
  for(const s of [-1,1])tower.box(s*.426,j+.5,0,.133,1.018,.772,yellow)
  tower.box(0,j+.47,0,.113,1.33,.487,ochre,0,j%2?.69:-.69)
  tower.box(0,j,0,.98,.072,.758,yellow)
 }
 const base=tower.finish();site.add(base);base.position.set(8.75,0,-15.34)
 const crane=new Blocks()
 crane.box(-4.18,.014,0,15.14,.335,.677,ochre)
 crane.box(-4.18,.95,0,15.14,.119,.48,yellow)
 crane.box(2,-.438,0,2.266,.682,1.163,steel)
 crane.box(-.584,-.57,.25,1.114,1.243,1.168,yellow)
 crane.box(-.651,-.498,.381,1.17,.705,1.026,glass)
 for(let j=0;j<23;j++)crane.box(-11.3+j*.651,.557,0,.128,1.065,.391,yellow,0,j%2?.69:-.69)
 crane.neon(-11.757,1,0,.22,.22,.22,'#ff5242')
 const jib=crane.finish();base.add(jib);jib.position.y=12.65
 const wires=new Blocks()
 for(const s of [-1,1])wires.box(s*.107,-.5,0,.039,1,.043,iron)
 const wire=wires.finish();jib.add(wire)
 const hook=new Blocks()
 hook.box(0,0,0,.43,.36,.34,yellow)
 for(const s of [-1,1])hook.box(s*.56,-.564,0,.047,1.68,.047,iron,0,s*.744)
 hook.box(0,-1.125,0,3.04,.341,.569,metal)
 hook.box(0,-1.124,0,3.18,.177,.621,steel)
 const load=hook.finish();jib.add(load)
 deck.finish()
 return (t:number)=>{
   const cycle=t%7.6/7.6
   const lower=windowAt(cycle,.025,.215,.287,.553)
   const lift=windowAt(cycle,.339,.568,.757,.972)
   const empty=windowAt(cycle,.58,.69,.764,.838)
   cab.rotation.y=.27*lift-.095
   arm.rotation.z=-.92+.547*lower-.18*lift
   stick.rotation.z=2.17-.64*lower+.193*lift
   bucket.rotation.z=-1.09+.4*lower-1.31*empty
   payload.visible=cycle>.206&&cycle<.694
   cab.updateWorldMatrix(true,true)
   for(const [p,a,q,b,rod] of pins){
     cab.worldToLocal(start.copy(a).applyMatrix4(p.matrixWorld))
     cab.worldToLocal(end.copy(b).applyMatrix4(q.matrixWorld))
     rod.position.copy(start)
     rod.scale.x=end.distanceTo(start)
     rod.quaternion.setFromUnitVectors(axis,end.sub(start).normalize())
   }
   const fall=smooth(.65,.818,cycle)
   drops.visible=fall>0&&fall<1
   if(drops.visible){
    site.worldToLocal(impact.set(.76,-.36,0).applyMatrix4(bucket.matrixWorld))
    for(let j=0;j<drops.count;j++){
      const k=smooth(j%7*.044,.698+j%7*.044,fall)
      grain.position.set(impact.x+.41*k*Math.cos(j),mixHeight(impact.y,k),impact.z+.466*k*Math.sin(j))
      grain.scale.setScalar((.067+j%5*.023)*Math.sin(k*Math.PI))
      grain.rotation.set(j,4*k,j+k);grain.updateMatrix();drops.setMatrixAt(j,grain.matrix)
    }
    drops.instanceMatrix.needsUpdate=true
   }
   const x=4.82*Math.cos(t*.419)
   truck.position.set(x,.025,-13.063)
   // Leave dust behind the tyres, in world space, as the truck rolls past.
   for(let j=0;j<plume.count;j++){
     const age=(t*1.14+.618*j)%1,at=(t-age*.877)*.419
     const radius=(.091+j%4*.029)*Math.abs(Math.sin(at))*Math.sin(Math.PI*age)
     grain.position.set(4.82*Math.cos(at)+(j%2?1.576:-1.73),.144+age*.594,-12.078+.202*Math.sin(j*3.3))
     grain.rotation.set(age*2,j+age,j)
     grain.scale.setScalar(radius);grain.updateMatrix()
     plume.setMatrixAt(j,grain.matrix)
   }
   plume.instanceMatrix.needsUpdate=true
   flash.visible=Math.sin(t*8.4)>.036
   wheels.forEach(w=>w.rotation.z=-x/.5)
   bed.rotation.z=.52*smooth(.72,.995,Math.cos(t*.419))
   jib.rotation.y=.346*Math.sin(t*.352)
   const hoist=5.2+1.986*Math.cos(t*.743)
   load.position.set(-6.683-2.982*Math.sin(t*.49),-hoist,0)
   load.rotation.z=.049*Math.sin(t)
   wire.scale.y=hoist;wire.position.x=load.position.x
 }
}
function mixHeight(y:number,k:number){return y+(.129-y)*k*k}

