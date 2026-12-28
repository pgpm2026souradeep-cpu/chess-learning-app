const {chromium}=require('/tmp/npm/node_modules/playwright');const part=process.argv[2];const U='http://127.0.0.1:8123/index.html';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const errs=[];const mk=async(w,h,d)=>{const p=await b.newPage({viewport:{width:w,height:h},colorScheme:d?'dark':'light'});p.on('pageerror',e=>errs.push(e.stack.slice(0,400)));return p};
const T=(p,s)=>p.innerText(s);const tap=async(p,u)=>{await p.click(`[data-q=${u.slice(0,2)}]`);await p.click(`[data-q=${u.slice(2,4)}]`)};
if(part==='A'){ // puzzles + engine + review
 const p=await mk(1280,900);await p.goto(U);await p.waitForSelector('#hint');await p.waitForTimeout(300);await p.screenshot({path:'n_home.png'});
 await p.goto(U+'#puzzles');await p.waitForSelector('#hint');
 for(let r=0;r<6;r++){for(let i=0;i<8;i++){if(await p.locator('#np').count())break;await p.click('#show').catch(()=>{});await p.waitForTimeout(1000)}console.log('puzzle',(await T(p,'#say')).replace(/\n+/g,' | ').slice(0,300));await p.click('#np')}
 for(const t of await p.$$eval('#th option',o=>o.map(x=>x.value)))for(const l of ['match','easy','top']){await p.selectOption('#th',t);await p.selectOption('#pl',l);if(!(await T(p,'#say')).includes('Your move'))console.log('theme fail',t,l)}
 // wrong move feedback
 const q=await p.evaluate(()=>{const g=[...document.querySelectorAll('#board .has')].length;return g});console.log('pieces',q);
 await p.goto(U+'#engine');await p.click('#ld');await p.fill('#pg','[Event "x"]\n[Site "y"]\n\n1. e4 {[%clk 0:10:00]} 1... e5 {[%clk 0:10:00]} 2. Nf3 Nc6 3. Bc4 Nd4 (3... Nf6 4. d3) 4. Nxe5 Qg5 5. Nxf7 $6 Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# 0-1');await p.click('#lg');
 await p.waitForSelector('.graph',{timeout:30000});await p.waitForTimeout(3000);console.log('review',(await T(p,'#panel')).replace(/\n+/g,' | ').slice(0,1500));await p.screenshot({path:'n_review.png'});
 await p.click('#su');await p.click('#em');for(const [c,q] of [['K','g1'],['k','g8'],['R','d1'],['p','f7'],['p','g7'],['p','h7']]){await p.click(`[data-c=${c}]`);await p.click(`[data-q=${q}]`)}await p.screenshot({path:'n_setup.png'});await p.click('#ok');await p.waitForTimeout(3200);console.log('setup',(await T(p,'#say')).replace(/\n+/g,' | '));
 for(const f of ['8/8/8/8/8/8/8/8 w - - 0 1','garbage','rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1']){await p.click('#ld');if(!await p.locator('#pg').count())await p.click('#ld');await p.fill('#pg',f);await p.click('#lg');await p.waitForTimeout(300);console.log('load',f.slice(0,12),await p.locator('#le').count()?await T(p,'#le'):await T(p,'#meta'))}
}
if(part==='B'){ // calculate + library + play
 const p=await mk(1280,900);await p.goto(U+'#calculate');await p.waitForSelector('#go');
 for(let r=0;r<4;r++){for(let i=0;i<8;i++){const s=await T(p,'#say');if(s.includes('Step 4'))break;if(i<7)await p.click('#go');if(r==0)console.log('  T',(await T(p,'#say')).replace(/\n+/g,' | ').slice(0,420))}
  if(r==1)await p.screenshot({path:'n_think.png'});
  // wrong move: use the first legal move found on the board
  const u=await p.evaluate(()=>0);
  if(r<3){await p.click('#skip');await p.waitForTimeout(150)}}
 // solve one: click every piece/target until something happens
 const sq=await p.$$eval('#board .has',b=>b.map(x=>[x.dataset.q,x.getAttribute('aria-label')]));const turn=(await T(p,'#say')).match(/what is (White|Black)/)[1]==='White'?'black':'white';
 outer:for(const [q,l] of sq){if(!l.includes(turn))continue;await p.click(`[data-q=${q}]`);const to=await p.$$eval('#board .to',b=>b.map(x=>x.dataset.q));if(to.length){await p.click(`[data-q=${to[0]}]`);break}}
 await p.waitForTimeout(1200);console.log('wrong:',(await T(p,'#say')).replace(/\n+/g,' | '));
 await p.click('#k-count');for(let r=0;r<5;r++){await p.waitForSelector('#a1');const q=(await T(p,'#say')).split('\n')[0];await p.click('#a1');console.log('count',q,(await T(p,'#say')).replace(/\n+/g,' | ').slice(0,500));if(r==1)await p.screenshot({path:'n_count.png'});await p.click('#nx')}
 await p.click('#k-see');for(let r=0;r<4;r++){await p.waitForSelector('#o0');console.log('see',(await T(p,'#say')).replace(/\n+/g,' | '),await T(p,'#acts'));await p.click('#o0');console.log('   ',(await T(p,'#say')).slice(0,80));if(r==1)await p.screenshot({path:'n_see.png'});await p.click('#nx')}
 await p.goto(U+'#library');await p.waitForSelector('.hit');for(const q of ['najdorf','C50','1.e4 c5','grunfeld','kings gambit','zzz','Nf3 d5']){await p.fill('#lq',q);console.log('lib',q,await T(p,'#lc'))}
 await p.fill('#lq','najdorf');await p.click('.hit >> nth=0');console.log(await T(p,'#title'),'|',await T(p,'#say'));await p.screenshot({path:'n_lib.png'});await p.click('#pb');await p.waitForTimeout(1200);console.log(await T(p,'#title'),'|',await T(p,'#say'));
 await p.selectOption('#lv','1400');await p.click('#nb');await p.waitForTimeout(2500);console.log('sf reply',await T(p,'#moves'));await tap(p,'e7e5');await p.waitForTimeout(1500);await p.click('#idea2');await p.waitForTimeout(1200);console.log('idea',(await T(p,'#say')).replace(/\n+/g,' | '));
}
if(part==='C'){for(const [w,h,d] of [[390,844,0],[720,860,1],[360,740,0]]){const p=await mk(w,h,d);for(const v of ['home','lessons','library','puzzles','calculate','engine','play','basics','pos-pin']){await p.goto(U+'#'+v);await p.waitForTimeout(700);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('overflow',w,v,o);if(w!==360)await p.screenshot({path:`c_${w}_${v}.png`})}}}
if(part==='D'){const p=await mk(1000,800);await p.goto(U);const r=await p.evaluate(async()=>{const P=await (await fetch('puzzles.json')).json(),out={n:0,bad:[],ex:[],forkNo:0,free:0,t:0};const t=performance.now();for(const x of P){const g=new Chess(x[1]),m=x[2].split(' ');if(!g.move(Facts.uci(m[0]))){out.bad.push(x[0]);continue}for(let i=1;i<m.length;i+=2){const f=g.fen();const e=Facts.explain(f,m[i]);out.n++;if(!e.length)out.bad.push(x[0]);if(i===1&&Math.random()<.012)out.ex.push(f+' '+m[i]+' => '+e.join(' '));if(i===1&&/^\S*fork/.test(x[4])&&m.length>3){if(!/fork|also attacks/.test(e.join()))out.forkNo++;else out.free++}g.move(Facts.uci(m[i]));if(m[i+1])g.move(Facts.uci(m[i+1]))}}out.t=Math.round(performance.now()-t);return out});console.log(JSON.stringify(r,null,1))}
console.log(part,'errors',errs);await b.close()})().catch(e=>{console.log(part,e.message.slice(0,600));process.exit(1)});
