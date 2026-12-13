// Usage: node tools/sim-shots.js <file> <prefix> <w> <h> <aspectIdx> <scene> <warmFrames> <shots> <gap> [mirrorIdx]
// Screenshots a scene on a fixed 60 fps virtual clock, so simulation scenes (Warp, Alive, Oil, Fire) look the same as on a real machine even in a slow headless browser.
// Example: node tools/sim-shots.js index.html out/oil_ 960 540 0 16 900 4 300 1   (aspect 0 Fill, scene 16 Oil, 900 warm-up frames, 4 shots 300 frames apart, Mirror)
const {chromium}=require('playwright');
const [,,file,pre,W,H,asp,sc,warm,shots,gap,mi]=process.argv;
(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const p=await b.newPage({viewport:{width:+W,height:+H}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.addInitScript(()=>{let T=1000,cb=null;performance.now=()=>T;window.requestAnimationFrame=f=>{cb=f;return 1};
   window.__step=n=>{for(let i=0;i<n;i++){T+=1000/60;const f=cb;cb=null;if(f)f(T)}}});
 await p.goto('file://'+require('path').resolve(file));await p.waitForTimeout(300);
 const clk=(id,i)=>p.evaluate(([id,i])=>document.querySelectorAll('#'+id+' button')[i].click(),[id,i]);
 await p.evaluate(()=>{const au=document.getElementById('auto');if(au.checked)au.click();const ar=document.getElementById('autoRes');if(ar.checked)ar.click();document.getElementById('demoBtn').click();document.getElementById('hideBtn').click()});
 await clk('outs',0);await clk('aspects',+asp);await clk('scenes',+sc);if(mi!==undefined)await clk('mirrors',+mi);
 for(let k=0;k<+warm;k+=30)await p.evaluate(()=>__step(30));
 for(let i=0;i<+shots;i++){await p.screenshot({path:pre+i+'.png'});for(let k=0;k<+gap;k+=30)await p.evaluate(()=>__step(30));}
 console.log('errors:',JSON.stringify(errs));await b.close();
})();
