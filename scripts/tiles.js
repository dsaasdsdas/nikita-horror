// Evaluate in a browser. The generated WebP files are included in public.
(kind => {
 let seed=88931
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const c=document.createElement('canvas'), sky=kind==='sky'
 const w=c.width=sky?1536:512,h=c.height=sky?512:512
 const ctx=c.getContext('2d'), pixels=ctx.createImageData(w,h)
 const field=Float32Array.from({length:65536},rnd)
 const n=(x,y)=>field[(x&255)+256*(y&255)]
 function noise(x,y,a,b){
   x*=a;y*=b
   const i=Math.floor(x),j=Math.floor(y),p=x-i,q=y-j
   const x0=i%a,y0=j%b,x1=(i+1)%a,y1=(j+1)%b
   return ((1-p)*n(x0,y0)+p*n(x1,y0))*(1-q)+((1-p)*n(x0,y1)+p*n(x1,y1))*q-.5
 }
 const base={wood:[127,89,61],steel:[112,104,97],dirt:[105,91,69],sand:[133,115,91],sea:[35,74,95],coat:[202,196,185],sky:[0,0,0]}[kind]
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=4*(w*j+i),x=i/w,y=j/h
   const a=noise(x,y,5,5),b=noise(x,y,12,16),d=noise(x,y,63,54),e=noise(x,y,165,164),g=rnd()-.5
   let f=18*a+14*b+15*d+15*e+16*g,r=0,B=0
   if(kind==='wood'){
     const v=x+.001*Math.sin(y*12.566)+.002*noise(x,y,21,5)
     const grain=noise(v+1,y,196,7)
     f+=grain*47+noise(v+1,y,56,4)*38+noise(x,y,8,1)*18
     const edge=i%64
     f+=(edge<3?-62:edge<5?33:edge>58?-3*(edge-58):0)+32*(field[i>>6]-.5)
   }else if(kind==='steel'||kind==='coat'){
     f+=noise(x,y,84,5)*16
     if(kind==='steel') f+= i%32<3?-40:i%32<6?28:0
     if(a+b+.35*d+.6*g>.77){r=9;B=-26;f-=42}
   }else if(kind==='sea'){
     f=9*b+19*noise(x+1,y+1+.017*d,20,104)+36*noise(x+1,y+1+.02*b,8,48)+9*g
     if(f>14)f+=15
   }else if(sky){
     const t=Math.max(0,Math.min(1,(y-.14)*2.95)),cloud=noise(x,y,11,8)+noise(x,y,33,24)*.56+d*.36+e*.19
     f=7+32*t+Math.min(1,Math.max(0,1-Math.abs(y-.39)*9))*(19+cloud*35)+2*g
     r=-6;B=13*t+6
     if(y<.405&&rnd()<.0014) f+=90*rnd()
   }else{
     f+=a*21+b*18+e*27+g*35
     if(kind==='sand') f+=noise(x+1,y+1+.025*a,7,40)*16
     if(a+b>.28){r=-9;B=-7}
   }
   pixels.data.set([base[0]+f+r,base[1]+f,base[2]+f+B,255].map(t=>Math.max(0,t)),k)
 }
 ctx.putImageData(pixels,0,0)
 if(kind==='wood'||kind==='steel'){
   const step=kind==='wood'?64:128
   for(let i=0;i<512;i+=step)for(const y of [21,490]){
     const x=i+14
     ctx.fillStyle='#ffddb576';ctx.fillRect(x-2,y-1,5,6)
     ctx.fillStyle='#2e2925';ctx.fillRect(x-2,y-2,5,5)
     ctx.fillStyle='#dcc2a98c';ctx.fillRect(x-1,y-2,3,2)
   }
 }
 if(kind==='sand'||kind==='dirt'){
   for(let i=0;i<1650;i++){
     const x=rnd()*512,y=rnd()*512,s=1+Math.pow(rnd(),6)*6
     ctx.fillStyle='#1f1b1b8c';ctx.fillRect(x,y,s,s*.62)
     ctx.fillStyle=i%3?'#d8c6a579':'#76493499';ctx.fillRect(x,y-1,s*.87,s*.46)
     if(i%13===0){ctx.strokeStyle='#e3bd7e63';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+2+rnd()*14,y+20*rnd()-10);ctx.stroke()}
   }
 }
 return c.toDataURL('image/webp',.9).split(',')[1]
})
