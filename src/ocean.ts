import * as T from 'three'

const noise=`
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`
export function ocean(scene:T.Scene){
 const mirror=new T.PerspectiveCamera()
 const target=new T.WebGLRenderTarget(448,256,{stencilBuffer:true,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
 const uniforms={time:{value:0},night:{value:0},reflection:{value:target.texture},size:{value:new T.Vector2()},wake:{value:new T.Vector2()}}
 const sky=new T.Mesh(new T.SphereGeometry(350,24,14),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms,
  vertexShader:`varying vec3 direction;
  void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 direction;
  uniform float time,night;
  ${noise}
  float clouds(vec2 uv){
   return noise(uv)*.6+.27*noise(uv*2.3)+.1*noise(uv*5.4)+.035*noise(uv*12.);
  }
  void main(){
   vec3 d=normalize(direction);
   float h=max(0.,d.y);
   vec2 p=vec2(atan(d.x,-d.z),d.y);
   vec2 px=floor(p*430.)/430.;
   float k=floor(clamp(h*2.45,0.,1.)*48.)/48.;
   vec3 horizon=mix(vec3(1.,.74,.32),vec3(.56,.19,.62),night);
   vec3 mid=mix(vec3(.91,.29,.54),vec3(.13,.1,.4),night);
   vec3 col=mix(horizon,mid,smoothstep(0.,.39,k));
   col=mix(col,mix(vec3(.09,.105,.375),vec3(.018,.03,.17),night),smoothstep(.23,.94,k));
   float sun=length(px-vec2(-.238,.129));
   col+=vec3(1.,.53,.2)*exp(-sun*6.)*(1.-night)*.74;
   if(sun<.065) col=mix(vec3(1.,.97,.69),col,night);
   vec2 star=floor(p*380.);
   float dots=hash(star);
   col+=step(.9983,dots)*(.66+.33*sin(5.*time+star.x))*smoothstep(.12,.26,h);
   float moon=length(px-vec2(.342,.3));
   col+=vec3(.56,.37,.19)*exp(-moon*22.);
   if(moon<.044&&length(px-vec2(.324,.316))>.041)col=vec3(1.,.95,.69);
   // Two independently drifting, quantized strata.
   for(int i=0;i<2;i++){
     float layer=float(i);
     vec2 uv=px*vec2(6.+3.*layer,16.+10.*layer)+vec2(-time*(.033+.033*layer),layer*51.7);
     float cut=.52+smoothstep(.09,.34,h)*.215+layer*.02;
     float billow=clouds(uv)-cut;
     if(billow>0.){
       float band=floor(min(1.,billow*6.)*4.)*.25;
       vec3 edge=mix(vec3(1.,.72,.46),vec3(.73,.37,.85),night);
       vec3 shade=mix(vec3(.61,.225,.58),vec3(.21,.13,.49),night);
       vec3 cloud=mix(edge,shade,clamp(band+smoothstep(.05,.27,h)*.68,0.,1.));
       col=mix(col,cloud,.88-layer*.22);
     }
   }
   float aurora=noise(px*vec2(4.,1.)+.03*time);
   col+=night*vec3(.04,.53,.5)*exp(-abs(h-.21-aurora*.185)*37.)*(.52+.38*noise(vec2(px.x*145.,time*.18)));
   gl_FragColor=vec4(col,1.);
  }`
 }))
 // Shade the clouds only where the foreground has left sky pixels visible.
 sky.renderOrder=990
 const water=new T.Mesh(new T.PlaneGeometry(450,320,128,112),new T.ShaderMaterial({
  uniforms,vertexShader:`varying vec3 world;uniform float time;
  void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   world.y+=sin(world.x*.95+time)*.033+cos(world.z*1.7+time*1.55)*.029;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,
  fragmentShader:`
  varying vec3 world;uniform sampler2D reflection;
  uniform vec2 size,wake;uniform float time,night;
  ${noise}
  void main(){
   vec2 uv=gl_FragCoord.xy/size;
   vec2 p=floor(world.xz*45.)/45.;
   float a=length(p-wake);
   float ripple=sin(18.*a-time*7.4)*(1.-smoothstep(.18,2.4,a));
   float r=noise(vec2(p.x*.97+time*.62,p.y*7.+time*.92));
   float swell=noise(p*vec2(.4,2.8)-time*.43);
   float wave=r*.53+swell*.47+ripple*.175;
   vec2 offset=vec2((r-.5)*.033,(wave-.51)*.125);
   vec3 ref=texture2D(reflection,clamp(vec2(1.-uv.x,uv.y)+offset,0.,1.)).rgb;
   float distanceFromEye=length(world-cameraPosition);
   vec3 tint=mix(vec3(.015,.63,.72),vec3(.101,.21,.55),smoothstep(3.,24.,distanceFromEye));
   tint*=1.-night*.34;
   vec3 col=mix(tint,ref,.43+wave*.23)+tint*(floor(wave*6.)/6.-.27);
   col+=max(ref-.51,0.)*.77;
   float glint=abs(normalize(world-cameraPosition).x+.235+.15*(wave-.5));
   col+=vec3(1.,.54,.19)*exp(-glint*15.)*(1.-night)*smoothstep(.45,.66,wave);
   col+=vec3(.22,.53,.44)*max(0.,ripple)*.65;
   if(wave>.755||r>.908)col+=vec3(.24,.54,.49);
   if(wave>.848)col+=vec3(.83,.72,.39);
   gl_FragColor=vec4(col,1.);
  }`
 }))
 water.rotation.x=-Math.PI/2;water.position.set(45,-.73,-26)
 scene.add(sky,water)
 const dir=new T.Vector3()
 return {
  render(renderer:T.WebGLRenderer,camera:T.PerspectiveCamera,time:number,night:number,swimmer:T.Vector3|null){
   uniforms.wake.value.set(swimmer?.x??-100,swimmer?.z??-100)
   uniforms.time.value=time;uniforms.night.value=night
   renderer.getDrawingBufferSize(uniforms.size.value)
   const {x,y}=uniforms.size.value
   const scale=Math.min(.62,544/Math.max(x,y))
   if(target.width!==Math.floor(x*scale)||target.height!==Math.floor(y*scale))target.setSize(Math.floor(x*scale),Math.floor(y*scale))
   mirror.projectionMatrix.copy(camera.projectionMatrix)
   mirror.position.copy(camera.position);mirror.position.y=2*water.position.y-camera.position.y
   camera.getWorldDirection(dir);dir.y*=-1;mirror.up.set(0,-1,0)
   mirror.lookAt(dir.add(mirror.position))
   water.visible=false;sky.position.copy(mirror.position)
   renderer.setRenderTarget(target);renderer.render(scene,mirror)
   water.visible=true;sky.position.copy(camera.position)
   renderer.setRenderTarget(null);renderer.render(scene,camera)
  },
  dispose(){target.dispose()}
 }
}
