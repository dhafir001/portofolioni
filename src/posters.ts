// Custom pixel illustrations for projects without a supplied screenshot.
const sprites: Record<number,string[]> = {
  0:[
    '       yy       ',
    '      ywwy      ',
    '     ywwwwy     ',
    '    yww  wwy    ',
    '   yy      yy   ',
    '  cc        cc  ',
    ' cww    p   wwc ',
    'cww    pp    wwc',
    'cww   pp     wwc',
    ' cww  p     wwc ',
    '  cc        cc  ',
    '   yy      yy   ',
    '    yww  wwy    ',
    '     ywwwwy     ',
    '      ywwy      ',
    '       yy       '],
  2:[
    '       yy       ',
    '       yy       ',
    '    pppppppp    ',
    '  ppwwwwwwwwpp  ',
    ' pwwwwwwwwwwwwp ',
    ' pwwkkkkkkkkwwp ',
    'cpwkcccccccckwpc',
    'cpwkcwcccdcckwpc',
    'cpwkcccccccckwpc',
    ' pwwkkkkkkkkwwp ',
    ' pwwwwwwwwwwwwp ',
    '  pppppppppppp  ',
    '     ccccc      ',
    '      ccc       '],
  4:[
    '      pppp      ',
    '    pp    pp    ',
    '  pp   yy   pp  ',
    ' p   pppppp   p ',
    'p  ppkkkkkkpp  p',
    '  pkkppppppkkp  ',
    ' pkkpwwpppppkkp ',
    'pkkpwwwkkppppkkp',
    ' pkkpppkkpppkkp ',
    '  pkkppppppkkp  ',
    '   ppkkkkkkpp   ',
    '  p  pppppp  p  ',
    '      p  p      ',
    '      p         '],
  5:[
    '  yyyyyy        ',
    ' ywwwwwyy       ',
    ' yyyyyyyyyyyyyy ',
    ' yyyyyyyyyyyyyy ',
    ' ycccccccccccccy',
    ' ycccccccccccccy',
    ' yccccccwwcccccy',
    ' ycccccwwwwccccy',
    ' yccccwwwwwwcccy',
    ' ycccccwwwwccccy',
    ' yccccccwwcccccy',
    ' yccccccwwcccccy',
    ' ycccccccccccccy',
    '  ddddddddddddd ']
}
export function poster(g:CanvasRenderingContext2D,id:number,w:number,h:number){
 const art=sprites[id]
 if(!art)return
 const shade=id===4?'#791133':id===2?'#41349d':id===5?'#146683':'#293b8f'
 const colors:Record<string,string>={y:'#ffc25e',w:'#ffefd4',c:'#41c8f5',d:'#29789c',p:'#ff477d',k:'#191936'}
 g.save()
 g.beginPath();g.rect(0,0,w,h);g.clip()
 const size=Math.min(w,h)/25
 const centerX=w*.5,centerY=h*.5
 const light=g.createRadialGradient(centerX,centerY,0,centerX,centerY,w*.62)
 light.addColorStop(0,shade);light.addColorStop(1,'#090e28')
 g.fillStyle=light;g.fillRect(0,0,w,h)
 for(let j=0;j<116;j++){
   g.fillStyle=j%3?'#ffecb989':'#88faff97'
   const s=(j%4+1)*.044*size
   const x=w*((j*.863)%1),y=h*((j*.447)%1)
   g.fillRect(x,y,s,s)
   if(j%4===0){g.fillRect(x-s,y,s*3,s);g.fillRect(x,y-s,s,s*3)}
 }
 for(let r=0;r<3;r++){
   g.fillStyle='#e0eeff43'
   for(let k=0;k<84+r*16;k++){
     const a=2*Math.PI*k/(84+r*16)
     g.fillRect(centerX+Math.cos(a)*size*(9+r*1.766),centerY+Math.sin(a)*size*(9+r*1.766),size*.115,size*.115)
   }
 }
 g.translate(centerX-8*size,centerY-art.length*size/2)
 for(const shadow of [true,false])art.forEach((line,i)=>[...line].forEach((p,j)=>{
  if(!colors[p])return
  g.fillStyle=shadow?'#060b2d':colors[p]
  g.fillRect(j*size,(i+(shadow?.52:0))*size,size+1,size+1)
 }))
 g.restore()
}

