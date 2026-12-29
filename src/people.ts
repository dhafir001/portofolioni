import * as T from 'three'
import {windowAt} from './story'

type Role='guest'|'cashier'|'usher'|'audience'|'worker'|'fitter'|'surveyor'|'graduate'|'student'|'faculty'|'lecturer'|'pupil'|'coder'
const skins=['#f3ad73','#d58c62','#ffd095','#bd765a','#ffb881']
const coats=['#40b8a5','#f6794b','#8867d6','#ffc546','#42bde0','#ec6689','#389683']
const hairColors=['#251933','#532b34','#382538','#161630','#692f32']
const ivory='#ffefcd',ruby='#c83955',gold='#ffc652',navy='#242039'

// One batch for a crowd, with independent poses and accessories for each person.
export function people(parent:T.Object3D,capacity:number){
 const geometry=new T.BoxGeometry()
 geometry.setAttribute('color',new T.Float32BufferAttribute([.77,.56,1,.33,.95,.61].flatMap(v=>Array(12).fill(v)),3))
 const mesh=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({vertexColors:true}),capacity*86)
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 parent.add(mesh)
 const part=new T.Object3D(),colour=new T.Color()
 let count=0,first=true
 function actor(id:number,t:number,x:number,y:number,z:number,angle:number,stride:number,role:Role='guest',action=0,scale=1,give=0){
  const coder=role==='coder'
  const uniform=role==='cashier'||role==='usher',seated=coder||role==='audience'||role==='graduate'
  const faculty=role==='faculty'||role==='lecturer'
  const academic=faculty||role==='graduate'||role==='student'
  const child=role==='pupil',bag=coats[id%7]
  const work=role==='worker'||role==='fitter'||role==='surveyor'
  const skin=skins[id%5],coat=child?'#fff8ea':academic?'#242038':work?'#384470':uniform?ruby:coats[id%7]
  const hair=faculty?(id%2?'#ac9da2':'#615265'):hairColors[(id*3)%5]
  const style=child?(id%2?0:1):academic?(faculty||id%6===1?1:8):work?7:uniform?6:id%6,blink=windowAt((t+id*.54)%3.73,3.43,3.49,3.54,3.62)
  const phase=t*1.82+id*2.57,breath=Math.sin(phase)
  const nod=.028*breath+action*.047
  const turn=seated?.09*Math.sin(phase*.6):uniform||faculty?.1*Math.sin(phase*.47):.25*Math.cos(phase*.53)
  const base=seated?-.045:Math.abs(stride)*.038
  const c=Math.cos(angle),s=Math.sin(angle),hc=Math.cos(turn),hs=Math.sin(turn)
  function b(a:number,h:number,d:number,w:number,l:number,depth:number,tint:string,rz=0,rx=0,face=false){
    const X=face?a*hc+d*hs:a,Z=face?d*hc-a*hs:d
    part.position.set(x+scale*(c*X+s*Z),y+scale*(h+base+(face?nod:0)),z+scale*(c*Z-s*X))
    part.rotation.set(rx,angle+(face?turn:0),rz,'YXZ')
    part.scale.set(w*scale,l*scale,depth*scale);part.updateMatrix()
    if(first)mesh.setColorAt(count,colour.set(tint))
    mesh.setMatrixAt(count++,part.matrix)
  }
  const head=(a:number,h:number,d:number,w:number,l:number,depth:number,tint:string,rz=0)=>b(a,h,d,w,l,depth,tint,rz,0,true)
  b(0,.729,0,.488,.548,.323,coat)
  b(0,.493,0,.498,.106,.341,navy)
  b(0,.898,.17,.122,.206,.026,ivory)
  b(-.136,.79,.166,.081,.047,.043,gold)
  if(child){
    b(0,.474,0,.502,.087,.355,'#482444')
    b(0,.414,0,.505,.085,.35,ruby)
    if(id%2)b(0,.354,0,.535,.102,.361,ruby)
    b(0,.782,.196,.066,.278,.022,'#d52b47')
    b(0,.938,.196,.089,.084,.024,ruby,.785)
    b(.111,.774,.179,.074,.074,.03,'#fbcc4d')
    for(const s of [-1,1])b(s*.184,.786,.179,.045,.407,.047,bag,0,-s*.089)
    b(0,.733,-.236,.383,.413,.209,bag)
    b(0,.658,-.352,.311,.201,.058,navy)
    b(0,.821,-.361,.243,.068,.041,ivory)
    if(id%2===0){
      head(0,1.562,0,.723,.193,.603,ruby)
      head(0,1.663,0,.541,.05,.514,'#fd4944')
      head(0,1.506,.218,.725,.064,.412,ruby)
      head(0,1.602,.312,.119,.087,.039,ivory)
      head(0,1.623,.332,.119,.042,.039,'#fa3f40')
    }else for(const s of [-1,1]){
      head(s*.35,1.228,-.229,.171,.393,.203,hair,s*.14)
      head(s*.353,1.383,-.144,.173,.079,.113,ruby)
    }
  }else if(academic){
    const trim=faculty?(role==='lecturer'?'#b02d46':'#823964'):['#138c94','#12839f','#347d68'][id%3]
    b(0,seated?.654:.533,.001,.538,seated?.301:.59,.38,coat)
    b(0,.924,0,.598,.153,.391,trim)
    if(!seated)b(0,.252,0,.548,.048,.392,trim)
    for(const s of [-1,1]){
      b(s*.122,.713,.203,.109,.55,.048,trim,0,-s*.091)
      b(s*.18,.713,.222,.029,.551,.042,gold,0,-s*.091)
      b(s*.091,.865,-.204,.101,.282,.049,trim,0,-s*.678)
      b(s*.067,.893,.232,.034,.231,.028,gold,0,-s*.554)
    }
    b(0,.78,.25,.103,.109,.043,gold,0,.785)
    head(0,1.56,-.017,.7,.159,.597,coat)
    head(0,1.672,0,.733,.069,.736,'#16152c',.04)
    head(0,1.709,0,.759,.033,.758,faculty?gold:'#373555')
    head(0,1.747,0,.081,.044,.083,gold)
    head(.36,1.55,.31,.026,.323,.03,gold)
    head(.36,1.372,.31,.058,.104,.056,'#ffab29')
    if(faculty){
      head(0,1.553,.3,.684,.06,.041,gold)
      head(0,1.57,.327,.082,.096,.041,ivory,.785)
    }else if(id%3===0){
      for(const s of [-1,1])head(s*.297,1.189,-.091,.106,.472,.339,hair)
    }
  }else if(work){
    const vest=id%2?'#ff641e':'#c4ec39',cap=role==='surveyor'?ivory:'#ffb91b'
    for(const side of [-1,1]){
      b(0,.749,side*.182,.498,.475,.056,vest)
      b(0,.617,side*.22,.509,.065,.029,ivory)
      for(const k of [-1,1])b(k*.147,.821,side*.221,.062,.34,.033,ivory)
    }
    b(0,.75,.219,.03,.474,.033,navy)
    head(0,1.527,-.01,.708,.204,.603,cap)
    head(0,1.438,.026,.77,.065,.742,cap)
    head(0,1.648,0,.59,.081,.521,cap)
    head(0,1.663,0,.081,.117,.578,cap)
    head(0,1.544,.302,.14,.13,.024,'#178572')
    for(const h of [true,false])head(0,1.544,.322,h?.036:.105,h?.102:.036,.024,ivory)
  }else if(uniform){
    b(0,.73,.18,.063,.277,.044,'#ffdd91')
    b(0,.952,.201,.21,.09,.076,navy)
    b(0,.955,.248,.057,.066,.027,gold)
  }else{
    b(0,.986,.005,.49,.11,.366,id%3===2?'#8fefff':ivory)
    if(!seated){
      b(0,.73,-.21,.384,.384,.22,'#663045')
      b(0,.76,-.341,.32,.139,.07,'#975141')
      b(0,.72,-.385,.067,.066,.026,gold)
    }
  }
  head(0,1.225,.001,.57,.486,.497,skin)
  head(0,1.466,-.018,.657,.214,.573,hair)
  head(0,1.247,-.18,.625,.359,.257,hair)
  head(0,1.098,.256,.086,.019,.019,'#812d43')
  head(.057,1.111,.257,.037,.027,.018,'#812d43')
  for(const side of [-1,1]){
    head(side*.29,1.16,.019,.081,.115,.128,skin)
    head(side*.275,1.321,.121,.078,.193,.235,hair)
    head(side*.145,1.227,.258,.091,.119*(1-.93*blink),.022,'#31203b')
    head(side*.128,1.26,.273,.031,.036*(1-blink)+.001,.018,ivory)
    head(side*.182,1.144,.263,.09,.025,.015,'#df715d')
    head(side*.148,1.329,.258,.111,.024,.027,hair,side*.108)
    if(style===0||style===2){
      head(side*.297,1.178,-.109,.107,.48,.32,hair)
      head(side*.332,1.333,-.238,.142,.23,.246,coat)
    }
    if((style===1&&!child)||role==='cashier'){
      for(const k of [-1,1]){
       head(side*.148+k*.104,1.227,.284,.021,.168,.034,navy)
       head(side*.148,1.227+k*.08,.284,.22,.024,.035,navy)
      }
      head(0,1.244,.28,.084,.024,.04,navy)
    }
    if(style===4||coder){
      if(coder)head(side*.186,1.591,-.031,.38,.063,.116,navy)
      head(side*.324,1.245,0,.108,.25,.251,navy)
      head(side*.378,1.253,0,.051,.155,.169,'#74edff')
    }
    if(seated){
      b(.117*side,.411,.183,.169,.181,.437,navy)
      b(.117*side,.271,.36,.166,.305,.153,navy)
      b(.117*side,.113,.406,.177,.139,.25,ivory)
    }else{
      const bend=side*stride
      b(.122*side,.309,.092*bend,.176,.428,.192,child?ivory:navy,0,-bend*.45)
      if(child)b(.122*side,.39,.036*bend,.191,.175,.216,ruby,0,-bend*.45)
      b(.122*side,.093+.1*Math.max(0,bend),.04+.184*bend,.186,.153,.268,'#663549')
      b(.122*side,.038+.1*Math.max(0,bend),.054+.184*bend,.197,.048,.301,ivory)
    }
    const greet=side===1&&!seated&&!academic&&role!=='cashier'&&role!=='fitter'?action:0
    const offer=side===-1&&role==='cashier'?action:0
    const nibble=role==='audience'&&side===1?windowAt((t+id)%7,2,2.53,2.93,3.48):0
    let hx=side*(.331+greet*(.171+.134*Math.sin(t*8))-nibble*.19-offer*.12)
    let hy=.566+.02*breath+.766*greet+.518*offer+(seated?.12:0)+nibble*.432
    let hz=.061-.156*side*stride+.511*offer+(seated?.262:0)
    if(academic){
      const open=.5+.5*Math.sin(t*(15.8+id%4)+id*4.26)
      const clap=action*(1-give)
      hx+=clap*(side*(.071+.203*open)-hx)
      hy+=clap*(1.014+.063*breath-hy)
      hz+=clap*(.434+.033*open-hz)
      if(role==='lecturer'){
        hx+=give*(side*.176-hx)
        hy+=give*(.898-hy)
        hz+=give*(.566-hz)
      }
    }
    if(coder){
      const key=t*(12+id%4)+id*3+side
      hx=side*(.172+.047*Math.sin(key*.41))
      hy=.784+action*.047*Math.sin(key)
      hz=.468+.055*Math.cos(key*.35)
    }
    if(role==='surveyor'){
      hx=side*.172;hy=1.087+.038*breath;hz=.432
    }
    if(role==='fitter'&&side===1){
      hy=.744+.42*action;hz=.49-.215*action
      const arc=1.55-1.37*action
      b(hx,hy+.162*Math.cos(arc),hz+.162*Math.sin(arc),.061,.415,.071,'#bc7440',0,arc)
      b(hx,hy+.34*Math.cos(arc),hz+.34*Math.sin(arc),.156,.13,.257,'#b5c1ce',0,arc)
    }
    const dx=hx-side*.267,dy=hy-.932,dz=hz
    const len=Math.hypot(dx,dy,dz)
    if(academic){
      const rz=Math.atan2(dx,Math.hypot(dy,dz)),rx=Math.atan2(-dz,-dy)
      b(side*.267+dx*.416,.932+dy*.416,dz*.416,.213,len*.857,.213,coat,rz,rx)
      b(side*.267+dx*.803,.932+dy*.803,dz*.803,.226,.061,.226,faculty?gold:'#15a8ac',rz,rx)
    }else b(side*.267+dx*.46,.932+dy*.46,dz*.46,.146,len*.98,.16,coat,Math.atan2(dx,-dy),-Math.asin(dz/len))
    b(hx,hy,hz,.147,.156,.169,skin)
  }
  for(let j=-2;j<=2;j++)head(j*.112,1.419,.216,.124,.088+.087*(.5+.5*Math.sin(id+j*1.7)),.142,hair)
  if(style===6||style===3){
    head(0,1.581,-.014,.688,.192,.567,coat)
    head(0,1.518,.14,.725,.059,.462,uniform?navy:coat)
    head(0,1.605,.289,.109,.109,.043,gold,.785)
    head(0,1.677,0,.575,.048,.452,coat)
  }else if(style===0&&!child){
    head(0,1.604,-.19,.294,.239,.22,hair)
    head(0,1.59,-.192,.313,.076,.238,gold)
  }else if(!work&&!academic&&!child)head(-.132,1.576,.062,.287,.107,.313,hair,-.111)
  if(role==='audience'||role==='usher'){
    for(let j=0;j<6;j++)b(-.403+j*.052,.763,.332,.054,.292,.238,j%2?ivory:ruby)
    for(let j=0;j<7;j++)b(-.393+(j%3)*.102,.927+(j%2)*.037,.256+Math.floor(j/3)*.066,.104,.103,.107,j%2?gold:ivory)
  }
 }
 return {actor,finish(){
  if(first)mesh.instanceColor!.needsUpdate=true
  first=false;mesh.count=count;mesh.instanceMatrix.needsUpdate=true;count=0
 }}
}

