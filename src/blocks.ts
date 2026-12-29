import * as T from 'three'
import {places} from './locations'

export const palette=['#222443','#2c305b','#34366b','#4c4276','#594475']
export function random(seed=240){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const cube=new T.BoxGeometry()
const sides=[.66,.43,1,.23,.82,.46]
const colors:number[]=[]
for(const side of sides)for(let i=0;i<4;i++)colors.push(side,side,side)
cube.setAttribute('color',new T.Float32BufferAttribute(colors,3))
const matte=new T.MeshBasicMaterial({vertexColors:true})
const bulb=new T.MeshBasicMaterial()
export const lightClock={value:0}
export const projectorLight={value:new T.Vector3()}
// A second room can be wider than its street facade. Only the pixels in
// the doorway may show it until the lens has passed through the threshold.
export function doorway(parent:T.Group,room:T.Group,width:number,height:number){
 const mask=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({
   colorWrite:false,depthTest:false,depthWrite:false,stencilWrite:true,stencilRef:1,
   stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp
 }))
 mask.position.set(0,height/2,.005)
 mask.renderOrder=-1000
 mask.visible=false;parent.add(mask)
 // Box batches share two global materials with the street. Isolate those
 // two only, keeping live uniforms and the artwork on the original plaques.
 const privateMaterials=new Map<T.Material,T.Material>()
 const materials=new Set<T.Material>()
 room.traverse(node=>{
   if(!(node instanceof T.Mesh||node instanceof T.Points))return
   const source:T.Material=node.material
   if(source===matte||source===bulb){
     if(!privateMaterials.has(source)){
       const copy=source.clone()
       copy.onBeforeCompile=source.onBeforeCompile
       copy.customProgramCacheKey=source.customProgramCacheKey
       privateMaterials.set(source,copy)
     }
     node.material=privateMaterials.get(source)!
   }
   materials.add(node.material)
 })
 for(const m of materials){m.stencilRef=1;m.stencilFunc=T.EqualStencilFunc}
 return (outside:boolean)=>{
   const clip=outside&&room.visible
   if(clip===mask.visible)return
   mask.visible=clip
   for(const m of materials)m.stencilWrite=clip
 }
}
// Run the lamp falloff per vertex so the pier and traveller pick up the same warm light.
for(const material of [matte,bulb]){
 material.onBeforeCompile=shader=>{
  shader.uniforms.clock=lightClock
  shader.uniforms.projectionTint=projectorLight
  shader.vertexShader='uniform float clock;uniform vec3 projectionTint;\n'+shader.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   vec3 wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
   vec3 anchor=(modelMatrix*instanceMatrix[3]).xyz;
   ${material===bulb?`
   if(anchor.z < -23.){
     float seed=fract(sin(dot(anchor.xy,vec2(17.11,71.7)))*156.61);
     float brightness=.5+.5*sin(seed*71.+clock*(.48+seed));
     vColor.rgb*=.43+.64*smoothstep(.02,.34,brightness);
   }`:`
   float front=1.-smoothstep(3.,9.,abs(wp.x));
   float lamp=exp(-.57*dot(abs(wp.xz)-vec2(3.67,1.68),abs(wp.xz)-vec2(3.67,1.68)));
   float sun=exp(-.17*dot(wp.xz,wp.xz));
   float wobble=.96+.04*sin(5.*clock+wp.x);
   vec3 pool=vec3(1.4,.54,.13)*lamp*wobble+vec3(.49,.3,.17)*sun;
   vColor.rgb*=mix(vec3(.58,.61,.91)+pool,vec3(1.),1.-front);
   float cinema=wp.x-${places.cinema.toFixed(1)};
   float city=smoothstep(-13.,-3.,cinema)*(1.-smoothstep(5.,14.,cinema));
   vColor.rgb*=mix(vec3(1.),vec3(.76,.71,1.34),city);
   if(abs(cinema)<11.&&wp.z< -12.&&wp.z> -24.){
     float scatter=.11+.89*max(0.,normal.y*.9-normal.z*.66);
     vColor.rgb+=projectionTint*scatter*(.91+.06*sin(clock*2.3)+.03*sin(clock*8.2));
   }
   `}
  `)
 }
 material.customProgramCacheKey=()=>material===bulb?'window':'surface'
}
const dummy=new T.Object3D(),color=new T.Color()
export class Blocks{
 private data:[number,number,number,number,number,number,string,number,number,number,boolean][]=[]
 constructor(public group=new T.Group()){}
 box=(x:number,y:number,z:number,w:number,h:number,d:number,tint:string,ry=0,rz=0,rx=0,lit=false)=>{
   this.data.push([x,y,z,w,h,d,tint,ry,rz,rx,lit])
 }
 neon=(x:number,y:number,z:number,w:number,h:number,d:number,tint:string,ry=0,rz=0)=>{
   this.box(x,y,z,w,h,d,tint,ry,rz,0,true)
 }
 finish(){
   for(const light of [false,true]){
    const items=this.data.filter(a=>a[10]===light)
    if(!items.length)continue
    const mesh=new T.InstancedMesh(cube,light?bulb:matte,items.length)
    items.forEach(([x,y,z,w,h,d,tint,ry,rz,rx],i)=>{
      dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz,'YXZ')
      dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,color.set(tint))
    })
    mesh.computeBoundingSphere();this.group.add(mesh)
   }
   this.data=[]
   return this.group
 }
}
export function glows(scene:T.Object3D){
 const data:number[]=[],colors:number[]=[],radii:number[]=[]
 return {
  add(x:number,y:number,z:number,r=1,tint='#ff8b2b'){
    data.push(x,y,z);radii.push(r);const c=new T.Color(tint);colors.push(c.r,c.g,c.b)
  },
  finish(){
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(data,3))
    geometry.setAttribute('glow',new T.Float32BufferAttribute(colors,3))
    geometry.setAttribute('radius',new T.Float32BufferAttribute(radii,1))
    const mat=new T.ShaderMaterial({
      transparent:true,blending:T.AdditiveBlending,depthWrite:false,
      uniforms:{height:{value:360},time:{value:0}},
      vertexShader:`attribute float radius;attribute vec3 glow;varying vec3 tint;uniform float height,time;
       void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        tint=glow*(.89+.11*sin(time*3.+position.x*4.));
        gl_PointSize=clamp(radius*height/max(.1,-p.z),1.,150.);
        gl_Position=projectionMatrix*p;
        gl_Position.z-=.0014;
       }`,
      fragmentShader:`varying vec3 tint;
       void main(){float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(tint,pow(max(0.,1.-2.*d),3.)*.76);
       }`
    })
    scene.add(new T.Points(geometry,mat))
    return mat.uniforms
  }
 }
}

