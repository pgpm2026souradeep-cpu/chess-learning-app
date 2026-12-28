const {chromium}=require('/tmp/npm/node_modules/playwright');(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const errs=[];
const mk=async(w,h,dark)=>{const p=await b.newPage({viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});p.on('pageerror',e=>errs.push(e.message));return p};
const U='http://127.0.0.1:8123/index.html';const W=async p=>{for(const h of ['italian','pos-legal','play','basics']){await p.goto(U+'#'+h);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('overflow',h,o)}};
const p=await mk(1280,860);await p.goto(U);await p.screenshot({path:'/tmp/chk/a.png'});
const ids=await p.evaluate(()=>[OPENINGS.map(o=>[o.id,o.side,o.branches.map(b=>b.demo||0)]),POSITIONS.map(x=>x.id)]);
await p.clock.install();
const mv=async s=>p.evaluate(s=>{},s);
// practise every line by clicking the board
let n=0;for(const [id,side,br] of ids[0])for(let l=0;l<=br.length;l++){if(l&&br[l-1])continue;await p.goto(U+'#'+id);await p.selectOption('#line',''+l);await p.click('#mP');
 for(let k=0;k<40;k++){if((await p.innerText('#say')).includes('Line complete'))break;if(!(await p.innerText('#say')).includes('Your move')){await p.clock.runFor(800);continue}
  await p.click('#hint');await p.click('#hint');const a=await p.evaluate(()=>{const s=document.querySelector('#say b').textContent.replace(/^\d+\.+ /,'');return s});
  const ft=await p.evaluate(([id,l,san])=>{const o=OPENINGS.find(x=>x.id==id);const P=t=>t.trim().split('\n').map(x=>x.split('|')[0]);let m=P(o.main);if(l)m=[...m.slice(0,o.branches[l-1].from),...P(o.branches[l-1].moves)];const g=new Chess();const cnt=document.querySelectorAll('#moves button').length;for(let i=0;i<cnt;i++)g.move(m[i]);const v=g.move(m[cnt]);return [v.from,v.to]},[id,l,a]);
  await p.click(`[data-q=${ft[0]}]`);await p.click(`[data-q=${ft[1]}]`)}
 const ok=(await p.innerText('#say')).includes('Line complete');if(!ok)console.log('FAIL',id,l,await p.innerText('#say'));else n++}
console.log('lines ok',n);n=0;
for(const id of ids[1]){await p.goto(U+'#pos-'+id);for(let k=0;k<12&&!(await p.innerText('#more')).includes('Remember');k++){await p.click('#show',{timeout:900}).catch(()=>{});await p.clock.runFor(1000)}(await p.innerText('#more')).includes('Remember')?n++:console.log('FAIL',id)}
console.log('positions ok',n);
console.log('errors',errs);await b.close()})().catch(e=>{console.log(e);process.exit(1)});
