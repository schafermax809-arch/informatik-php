'use strict';
// Original 3D type sculpture: extruded text projected into an ASCII character grid.
let activeSculpture=null;
let sculpturePauseChoice=null;
function mountSculpture(){
 activeSculpture?.destroy();activeSculpture=null;
 const canvas=document.querySelector('#ascii-sculpture');if(!canvas||document.documentElement.dataset.theme!=='blue')return;
 const hero=canvas.closest('.code-hero,[data-sculpture-root]'),button=document.querySelector('#ascii-motion');
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let points=[],raf=0,last=0,visible=true,paused=sculpturePauseChoice??reduced.matches,disposed=false,w=0,h=0,cols=0,rows=0,pointerX=0,pointerY=0,tiltX=0,tiltY=0,clock=0;
 const ramp=' .,:;+=*#%@';
 function makePoints(){
  const raster=document.createElement('canvas');raster.width=640;raster.height=240;const r=raster.getContext('2d',{willReadFrequently:true});
  r.clearRect(0,0,640,240);r.font='800 174px Syne, Arial Black, Arial';r.textAlign='center';r.textBaseline='middle';r.fillStyle='#fff';if(canvas.id==='ascii-sculpture')r.fillText('PHP',320,126);else r.fillText(canvas.dataset.word||'PHP',320,126,560);
  const image=r.getImageData(0,0,640,240).data,p=[];
  const alpha=(x,y)=>x>=0&&y>=0&&x<640&&y<240?image[(y*640+x)*4+3]:0;
  for(let y=6;y<234;y+=3)for(let x=6;x<634;x+=3){if(alpha(x,y)<150)continue;const px=(x-320)/155,py=(y-126)/155;
   p.push([px,py,-.21,0,0,-1],[px,py,.21,0,0,1]);
   const nx=alpha(x-4,y)-alpha(x+4,y),ny=alpha(x,y-4)-alpha(x,y+4),norm=Math.hypot(nx,ny);
   if(norm>90)for(let z=-.14;z<.21;z+=.07)p.push([px,py,z,nx/norm,ny/norm,0]);
  }points=p;draw(performance.now(),true);
 }
 function resize(){const box=canvas.getBoundingClientRect();w=box.width;h=box.height;if(w<1||h<1)return;const dpr=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);cols=Math.min(108,Math.max(40,Math.floor(w/6.4)));rows=Math.min(78,Math.max(28,Math.floor(h/8)));draw(performance.now(),true);}
 function rotate(x,y,z,cx,sx,cy,sy){const yy=y*cx-z*sx,zz=y*sx+z*cx;return [x*cy+zz*sy,yy,-x*sy+zz*cy];}
 function draw(now,force=false){
  if(disposed||!w||!h)return;if(!force&&now-last<48)return;last=now;if(!paused)clock=now;
  tiltX+=(pointerX-tiltX)*.06;tiltY+=(pointerY-tiltY)*.06;
  const t=(clock||now)*.00028,ay=-.32+Math.sin(t)*.48+tiltX*.35,ax=.1+Math.sin(t*.67)*.12+tiltY*.18,cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);
  const depth=new Float32Array(cols*rows);depth.fill(Infinity);const chars=new Uint8Array(cols*rows);
  const plot=(x,y,z,light,ring=false)=>{const camera=5.8+z;const gx=Math.round(cols*.5+x/camera*cols*(canvas.id==='ascii-sculpture'?1.42:1.1)),gy=Math.round(rows*.49+y/camera*rows*1.7);if(gx<0||gx>=cols||gy<0||gy>=rows)return;const i=gy*cols+gx;if(z>=depth[i])return;depth[i]=z;chars[i]=ring?Math.max(1,Math.min(4,light)):Math.max(2,Math.min(ramp.length-1,Math.round(light*(ramp.length-1))));};
  for(let k=0;k<points.length;k++){const p=points[k],[x,y,z]=rotate(p[0],p[1],p[2],cx,sx,cy,sy),[nx,ny,nz]=rotate(p[3],p[4],p[5],cx,sx,cy,sy);const light=.27+Math.max(0,-nz*.82-nx*.38-ny*.25)*.68;plot(x,y,z,light);}
  for(let j=0;j<2;j++)for(let a=0;a<Math.PI*2;a+=.028){const v=a+t*(j?-.15:.2),x=2.25*Math.cos(v),y=.86*Math.sin(v),z=1.05*Math.sin(v+j*1.2)+.18;const rot=rotate(x,y,z,cx,sx,cy,sy);plot(rot[0],rot[1],rot[2],j?2:3,true);}
  ctx.clearRect(0,0,w,h);const cellW=w/cols,cellH=h/rows;ctx.font=`${Math.max(7,cellW*1.6)}px Consolas, monospace`;ctx.textBaseline='middle';ctx.textAlign='center';
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const n=chars[y*cols+x];if(!n)continue;ctx.fillStyle=n>5?'#fbfcff':n>3?'#c5ceff':'#8497ff';ctx.globalAlpha=n>5?.96:n>3?.79:.5;ctx.fillText(ramp[n],(x+.5)*cellW,(y+.5)*cellH);}
  ctx.globalAlpha=1;
 }
 function tick(now){raf=0;if(disposed||paused||!visible||document.hidden)return;draw(now);raf=requestAnimationFrame(tick);}
 function resume(){if(!raf&&!paused&&visible&&!document.hidden&&!disposed)raf=requestAnimationFrame(tick);}
 function syncButton(){button.textContent=paused?'Bewegung an':'Pause';button.setAttribute('aria-label',paused?'ASCII-Animation starten':'ASCII-Animation pausieren');button.setAttribute('aria-pressed',String(paused));}
 function toggle(){paused=!paused;sculpturePauseChoice=paused;syncButton();if(paused){cancelAnimationFrame(raf);raf=0;}else resume();}
 function pointer(e){const b=hero.getBoundingClientRect();pointerX=(e.clientX-b.left)/b.width*2-1;pointerY=(e.clientY-b.top)/b.height*2-1;}
 function leave(){pointerX=0;pointerY=0;}
 function visibility(){if(document.hidden){cancelAnimationFrame(raf);raf=0;}else resume();}
 const resizeObserver=new ResizeObserver(resize),intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible)resume();else{cancelAnimationFrame(raf);raf=0;}},{threshold:.02});
 function reduceChange(){paused=reduced.matches;syncButton();if(paused){cancelAnimationFrame(raf);raf=0;draw(performance.now(),true);}else resume();}
 button.addEventListener('click',toggle);hero.addEventListener('pointermove',pointer,{passive:true});hero.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',reduceChange);resizeObserver.observe(canvas);intersection.observe(hero);syncButton();makePoints();resize();resume();
 document.fonts.load('800 174px Syne').then(()=>{if(!disposed)makePoints();});
 activeSculpture={destroy(){disposed=true;cancelAnimationFrame(raf);resizeObserver.disconnect();intersection.disconnect();button.removeEventListener('click',toggle);hero.removeEventListener('pointermove',pointer);hero.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',reduceChange);}};
}
window.addEventListener('designchange',mountSculpture);
mountSculpture();
