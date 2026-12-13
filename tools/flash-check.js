// Flash safety check: steps a scene on a 60 fps virtual clock with the demo beat and counts big brightness jumps.
// Usage: node tools/flash-check.js index.html <sceneIndex> [frames=600]   Pass: maxPerSec <= 3 (photosensitivity guideline).
const {chromium}=require('playwright');
const [,,file,scene,fr]=process.argv,frames=fr||600;
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const p=await b.newPage({viewport:{width:320,height:180}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.addInitScript(()=>{let T=1000,cb=null;performance.now=()=>T;window.requestAnimationFrame=f=>{cb=f;return 1};
   window.__step=n=>{for(let i=0;i<n;i++){T+=1000/60;const f=cb;cb=null;if(f)f(T)}}});
 await p.goto('file://'+require('path').resolve(file));await p.waitForTimeout(300);
 const clk=(id,i)=>p.evaluate(([id,i])=>document.querySelectorAll('#'+id+' button')[i].click(),[id,i]);
 await p.evaluate(()=>{const au=document.getElementById('auto');if(au.checked)au.click();document.getElementById('demoBtn').click();document.getElementById('hideBtn').click()});
 await clk('outs',0);await clk('scenes',+scene);
 await p.evaluate(()=>__step(120));
 const lum=[];
 for(let i=0;i<+frames;i++){
   const v=await p.evaluate(()=>{__step(1);const c=document.querySelector('canvas'),o=document.createElement('canvas');o.width=32;o.height=18;const x=o.getContext('2d');x.drawImage(c,0,0,32,18);const d=x.getImageData(0,0,32,18).data;let s=0;for(let k=0;k<d.length;k+=4)s+=.2126*d[k]+.7152*d[k+1]+.0722*d[k+2];return s/(d.length/4)/255});
   lum.push(v);
 }
 // a flash (as in the WCAG / Harding definition) = a pair of opposing changes: brightness rises by >= 0.1
 // and then falls back by >= 0.1, with the darker state below 0.8. Each change must happen within 6 frames (100 ms),
 // so slow fades don't count. A flash is counted when its fall completes.
 const flashes=[];let up=false,peak=0;
 for(let i=1;i<lum.length;i++){const w=lum.slice(Math.max(0,i-6),i+1),lo=Math.min(...w),hi=Math.max(...w);
   if(!up&&lum[i]-lo>=.1&&lo<.8){up=true;peak=lum[i]}
   else if(up){peak=Math.max(peak,lum[i]);if(hi-lum[i]>=.1&&peak-lum[i]>=.1){flashes.push(i);up=false}}}
 let maxPerSec=0;for(const f of flashes){maxPerSec=Math.max(maxPerSec,flashes.filter(g=>g>=f&&g<f+60).length)}
 console.log(JSON.stringify({at:flashes.join(","),scene,frames:lum.length,minL:Math.min(...lum).toFixed(3),maxL:Math.max(...lum).toFixed(3),flashes:flashes.length,maxPerSec,errs}));
 await b.close();
})();
