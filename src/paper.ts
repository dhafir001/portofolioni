import {PlaneGeometry, ShaderMaterial, Mesh, NearestFilter, LinearMipmapLinearFilter, TextureLoader, DoubleSide} from 'three'

export function createPaper(){
 const photo=new TextureLoader().load('./portrait.png')
 photo.magFilter=NearestFilter
 photo.minFilter=LinearMipmapLinearFilter
 photo.anisotropy=4
 const geo=new PlaneGeometry(1,1,96,96)
 const material=new ShaderMaterial({
  side:DoubleSide,uniforms:{portrait:{value:photo},crush:{value:0},lift:{value:0},clock:{value:0}},
  vertexShader:`
   varying vec2 v;
   varying vec3 p;
   uniform float crush,lift,clock;
   float ridge(float x){return abs(fract(x)-.5);}
   void main(){
    v=uv;
    vec2 q=position.xy;
    float folds=ridge(v.x*3.+.02)*.7+ridge(v.y*2.)*.56+
      ridge(2.3*v.x+v.y*3.9)*.32+ridge(5.4*v.x-v.y*3.1)*.24;
    float crinkles=sin(q.x*31.+q.y*15.)*sin(27.*q.y-q.x*8.);
    float z=(folds-.4)*(.085+crush*.52)+crinkles*(.003+.055*crush);
    q*=1.+(.009+crush*.31)*sin(q.yx*26.+q.xy*7.)*(.25+abs(q.xy));
    q+=crush*.066*vec2(sin(v.y*14.),sin(v.x*17.));
    q*=1.+z*.28;
    p=vec3(q,z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform sampler2D portrait;
   uniform float crush,lift,clock;
   varying vec2 v;
   varying vec3 p;
   void main(){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec3 l=normalize(vec3(.48+.22*sin(clock),.55-lift,.94));
    float lighting=.6+.52*max(dot(n,l),0.);
    vec2 uv=(v-vec2(.052,.104))/vec2(.896,.85);
    vec3 paper=vec3(1.,.951,.817);
    if(min(uv.x,uv.y)>0. && max(uv.x,uv.y)<1.){
      vec3 ink=texture2D(portrait,uv).rgb;
      paper=mix(paper,ink,smoothstep(.03,.51,lift));
    }
    vec2 crease=abs(fract(v*vec2(3.,2.))-.5);
    float scars=1.-smoothstep(.0,.012,min(crease.x,crease.y));
    float grain=fract(sin(dot(floor(v*155.),vec2(44.3,79.4)))*1734.8);
    gl_FragColor=vec4(paper*mix(lighting,1.,.21*lift)+scars*.061+grain*.013,1.);
   }`
 })
 const paper=new Mesh(geo,material)

 return {paper,fold(crush:number,lift:number,t:number){
   material.uniforms.crush.value=crush
   material.uniforms.lift.value=lift
   material.uniforms.clock.value=t
 }}
}
