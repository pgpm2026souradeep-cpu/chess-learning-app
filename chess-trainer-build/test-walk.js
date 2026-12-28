// plays every course lesson through the real page, with right answers; args: port, part, parts
const {chromium}=require('/tmp/npm/node_modules/playwright');const [,,port,part=0,parts=1]=process.argv;const U=`http://127.0.0.1:${port}/index.html`;(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:390,height:844}});let bad=0,n=0;p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});await p.goto(U);
const C=await p.evaluate(()=>COURSE);const click=u=>p.evaluate(u=>{for(const q of [u.slice(0,2),u.slice(2,4)])document.querySelector(`[data-q=${q}]`).click();if(u[4])document.querySelector(`#promo [data-p=${u[4]}]`).click()},u);const say=()=>p.innerText('#say');
for(const [i,l] of C.entries()){if(i%parts!=part)continue;n++;await p.goto(U+'#'+l.id);await p.waitForFunction(t=>document.getElementById('title').innerText===t,l.name);const fr=l.steps.reduce((a,s)=>a+1+(s.line?s.line.trim().split('\n').length:0),0);
 for(let k=0;k<fr;k++){const o=await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,document.getElementById('say').innerText.trim().length]);if(o[0]||!o[1]){bad++;console.log('LAYOUT',l.id,k,o)}await p.evaluate(()=>document.getElementById('next').click())}
 if(!(await say()).startsWith('Remember')){bad++;console.log('NO RECAP',l.id)}await p.evaluate(()=>document.getElementById('next').click());
 for(const [j,q] of l.quiz.entries()){if(!(await say()).includes(`Question ${j+1} of`)){bad++;console.log('LOST',l.id,j+1,await say());break}
  if(q.type==='choice')await p.click(`[data-o="${q.answer}"]`);else if(q.type==='square')await p.evaluate(s=>document.querySelector(`[data-q=${s}]`).click(),q.squares[0]);
  else{const ms=await p.evaluate(q=>{const g=new Chess(q.fen);return q.sol.trim().split('\n').map(x=>{const v=g.move(x.split('|')[0].trim());return v.from+v.to+(v.promotion||'')})},q);for(let m=0;m<ms.length;m+=2){await click(ms[m]);if(m+1<ms.length)await p.waitForTimeout(1000)}}
  await p.click('#nq',{timeout:3000}).catch(()=>{bad++;console.log('STUCK',l.id,j+1)})}
 const t=await say();if(!t.includes(`${l.quiz.length} of ${l.quiz.length}`)){bad++;console.log('RESULT',l.id,t)}}
console.log('walked',n,'problems',bad);await b.close()})().catch(e=>{console.log('STOP',e.message.slice(0,300));process.exit(1)})
