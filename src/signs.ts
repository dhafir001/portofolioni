import * as T from 'three'

// Signs are painted once at print resolution and mounted on the structure.
export function sign(parent:T.Group,x:number,y:number,z:number,w:number,h:number,draw:(g:CanvasRenderingContext2D,W:number,H:number)=>void){
 const canvas=document.createElement('canvas')
 const W=canvas.width=w>4?1536:768,H=canvas.height=Math.round(W*h/w)
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}))
 const repaint=()=>{
   const g=canvas.getContext('2d')!
   g.save();draw(g,W,H);g.restore()
   texture.needsUpdate=true
 }
 repaint();void document.fonts.ready.then(repaint)
 mesh.position.set(x,y,z);parent.add(mesh)
 return mesh
}
export function banner(parent:T.Group,x:number,y:number,z:number,w:number,h:number,text:string,fg:string,bg:string){
 sign(parent,x,y,z,w,h,(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H)
   g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
   g.font=H*1.02+'px "Jersey 10", monospace'
   g.fillText(text,W/2,H*.54,W*.935)
 })
}

