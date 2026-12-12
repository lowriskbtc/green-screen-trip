// Renders scenes with each mirror mode (Off, Mirror, Quad) in 16:9 and 9:16,
// then lays them out on one contact sheet to pick BEST_MIR.
// Usage: node tools/mirror-sheet.js <path/to/index.html> <outDir> <sceneIndex> [sceneIndex...]
// Needs Playwright with Chromium. Uses the demo beat so the audio reaction shows.
const {chromium}=require('playwright');
const path=require('path'),fs=require('fs');
const [,,file,out,...scenes]=process.argv;
if(!file||!out||!scenes.length){console.error('usage: node tools/mirror-sheet.js index.html outDir 9 10 11');process.exit(1)}
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const p=await b.newPage({viewport:{width:960,height:540}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+path.resolve(file));await p.waitForTimeout(600);
  const clk=(id,i)=>p.evaluate(([id,i])=>document.querySelectorAll('#'+id+' button')[i].click(),[id,i]);
  await p.evaluate(()=>{const x=document.getElementById('xdur');x.value=0;x.dispatchEvent(new Event('input'));
    const t=document.getElementById('trails');t.value=0;t.dispatchEvent(new Event('input'));
    const au=document.getElementById('auto');if(au.checked)au.click();
    document.getElementById('demoBtn').click();document.getElementById('hideBtn').click()});
  await clk('outs',0);
  const names=await p.evaluate(()=>[...document.querySelectorAll('#scenes button')].map(b=>b.textContent));
  const rows=[];
  for(const s of scenes.map(Number)){
    const shots=[];
    for(const [asp,an] of [[1,'16x9'],[2,'9x16']]){
      await clk('aspects',asp);await clk('scenes',s);
      for(const [m,mn] of [[0,'Off'],[1,'Mirror'],[2,'Quad']]){
        await clk('mirrors',m);await p.waitForTimeout(1800);
        const box=await p.evaluate(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}});
        const f=`s${s}_${an}_${mn}.png`;await p.screenshot({path:path.join(out,f),clip:box});shots.push([f,an+' '+mn]);
      }
    }
    rows.push([names[s]||('Scene '+s),shots]);
  }
  await p.evaluate(()=>document.getElementById('mirAuto').click());
  const html='<body style="background:#111;color:#eee;font:14px sans-serif;margin:8px">'+rows.map(([n,sh])=>
    `<h3 style="margin:10px 0 4px">${n}</h3><div style="display:flex;gap:6px;align-items:flex-start">`+
    sh.map(([f,l])=>`<figure style="margin:0"><img src="${f}" style="height:${l.startsWith('16')?150:200}px"><figcaption>${l}</figcaption></figure>`).join('')+'</div>').join('')+'</body>';
  fs.writeFileSync(path.join(out,'sheet.html'),html);
  const q=await b.newPage({viewport:{width:1500,height:300}});
  await q.goto('file://'+path.resolve(out,'sheet.html'));await q.screenshot({path:path.join(out,'sheet.png'),fullPage:true});
  console.log('sheet:',path.join(out,'sheet.png'),'errors:',errs);await b.close();
})();
