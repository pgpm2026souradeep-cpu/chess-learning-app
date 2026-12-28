// two devices, one account, against the practice database. args: port of the site built with the practice settings, engine files stay local
const {chromium}=require('/tmp/npm/node_modules/playwright');const U=`http://127.0.0.1:${process.argv[2]}/index.html`;
const fs=require('fs');let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,v?'':x)};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const dev=async(w,who)=>{const c=await b.newContext({viewport:{width:w,height:800},serviceWorkers:'block'});const d={c,log:[],who};
 await c.route(/^https:\/\//,r=>{d.log.push(r.request().url());r.abort()});
 await c.exposeFunction('__who',()=>d.who);
 // the Google window cannot open here, so the two window calls are replaced by the practice sign-in; everything else is the real code
 await c.route('**/cloud-sdk.js*',async r=>{d.sdk=(d.sdk||0)+1;const s=fs.readFileSync('/tmp/w/dev/chess-website/cloud-sdk.js','utf8');r.fulfill({contentType:'text/javascript',body:s+`;(()=>{const S=CloudSDK;const T={...S};T.signInWithPopup=async a=>{const s=await __who();if(!s)throw {code:'auth/popup-closed-by-user'};return S.signInWithCredential(a,S.GoogleAuthProvider.credential(JSON.stringify({sub:s,email:s+'@example.com',email_verified:true})))};T.reauthenticateWithPopup=async()=>{};window.CloudSDK=T})()`})});
 const p=d.p=await c.newPage();p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});p.on('console',m=>{if(/Content Security/.test(m.text())){bad++;console.log('CSP',m.text())}});
 await p.goto(U);await p.waitForTimeout(700);return d};
const get=(d,k)=>d.p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),k),app=(d,f,a)=>d.p.evaluate(f,a),acct=d=>d.p.innerText('#login');
const seed=(d,done,u)=>d.p.evaluate(([done,u])=>{const s=ChessApp.read();ChessApp.write({...s,done:Object.fromEntries(done.map(k=>[k,1])),U:{...s.U,...u}})},[done,u]);
const has=(d,re,t=15000)=>d.p.waitForFunction(r=>new RegExp(r).test(document.getElementById('login').innerText),re.source,{timeout:t});
const saved=d=>has(d,/Saved/);const C=(d,c)=>d.p.click(`#login [data-c=${c}]:not([disabled])`);
const show=async d=>{if(!await d.p.locator('#login[open]').count())await d.p.click('#acctBar button')};
const gg=async d=>{await show(d);await C(d,'google')};
const sync=async d=>{await show(d);await C(d,'now');await d.p.waitForTimeout(250);await saved(d);await d.p.waitForTimeout(150)};
const close=async d=>{if(await d.p.locator('#login[open]').count())await d.p.click('#login [data-c=close]')};
const shot=(d,n)=>d.p.screenshot({path:`/tmp/w/fb/n_${n}.png`});const fill=(d,e,p)=>Promise.resolve().then(async()=>{await d.p.fill('#lgE',e);if(p!=null)await d.p.fill('#lgP',p);await d.p.click('#lgF .btn.go')});
const oob=async()=>(await(await fetch('http://127.0.0.1:9199/emulator/v1/projects/demo-chess/oobCodes')).json()).oobCodes||[];
const A=await dev(1200,'anna'),B=await dev(390,'anna');
ok('nothing loaded from Google and no login code before asking',!A.sdk&&!A.log.length,A.log);
await shot(A,'top');await shot(B,'topm');ok('phone header not wide',!await B.p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await seed(A,['italian/0','slav/0'],{r:900,n:20,w:1,seen:{aa:1,bb:2},ra:1,at:1});await seed(B,['caro-kann/0'],{r:700,n:3,w:1,seen:{bb:1,cc:1},ra:9,at:9});
// the window opens from any page
await A.p.goto(U+'#puzzles');await A.p.click('#acctBar button');await A.p.waitForSelector('#login [data-c=google]:not([disabled])');await shot(A,'in');ok('opens on another page',await A.p.evaluate(()=>location.hash)==='#puzzles');
await A.p.keyboard.press('Escape');ok('Escape closes',!await A.p.locator('#login[open]').count());
A.who='';await gg(A);await has(A,/closed before/);ok('closed window explained',true);A.who='anna';await gg(A);await saved(A);ok('A logged in',/anna@example.com/.test(await acct(A)));await shot(A,'acc');ok('A kept its progress',Object.keys(await get(A,'chess-done')).length===2);await close(A);ok('top shows Account',/Account/.test(await A.p.innerText('#acctBar')));
await gg(B);await saved(B);let d=await get(B,'chess-done'),u=await get(B,'chess-user');ok('B has all three lessons',Object.keys(d).length===3,JSON.stringify(d));ok('first join keeps the rating with more puzzles',u.r===900&&u.n===20,u.r);ok('seen joined',u.seen.aa===1&&u.seen.bb===2&&u.seen.cc===1);
await sync(A);ok('A gets the lesson from B',!!(await get(A,'chess-done'))['caro-kann/0']);
await app(B,()=>{const s=ChessApp.read();s.done['french/0']=1;ChessApp.write(s)});await B.p.waitForTimeout(12500);await A.p.goto('about:blank');await A.p.goto(U);await show(A);await saved(A);await A.p.waitForTimeout(300);ok('saved by itself, and there after reopening A',!!(await get(A,'chess-done'))['french/0']);
await app(A,()=>{const s=ChessApp.read();s.done['a/1']=1;ChessApp.write(s)});await app(B,()=>{const s=ChessApp.read();s.done['b/1']=1;ChessApp.write(s)});await Promise.all([sync(A),sync(B)]);await sync(A);await sync(B);for(const x of [A,B]){const q=await get(x,'chess-done');ok('both changes kept',q['a/1']&&q['b/1'])}
await B.c.setOffline(true);await app(B,()=>{const s=ChessApp.read();s.done['off/1']=1;ChessApp.write(s)});await C(B,'now');await has(B,/safe in this browser|no connection|try again/,40000).then(()=>ok('offline explained',true),()=>ok('offline explained',false));await B.c.setOffline(false);await B.p.waitForTimeout(1500);await sync(B);await sync(A);ok('offline work arrives',!!(await get(A,'chess-done'))['off/1']);
await close(A);await A.p.click('text=Move or erase my progress');await A.p.click('#bx');await A.p.waitForTimeout(200);const again=await A.p.locator('#bx').innerText().catch(()=>'');if(/sure|again|really|yes/i.test(again))await A.p.click('#bx');await A.p.waitForTimeout(500);await sync(A);await sync(B);ok('erased on both',!Object.keys(await get(B,'chess-done')||{}).length&&!Object.keys(await get(A,'chess-done')||{}).length);
await seed(A,['italian/0'],{n:5});await sync(A);await sync(B);
await C(B,'out');await shot(B,'out');await C(B,'outkeep');await has(B,/logged out/);ok('kept after log out',!!(await get(B,'chess-done'))['italian/0']);
B.who='ben';await C(B,'google');await has(B,/another person/);await shot(B,'other');ok('asks before mixing two people',true);await B.p.reload();await B.p.waitForSelector('#login [data-c=theirs]',{timeout:15000});ok('still asks after reload',true);await close(B);await B.p.click('#acct [data-c=other]');await C(B,'theirs');await saved(B);ok('ben starts empty',!Object.keys(await get(B,'chess-done')).length);await sync(A);ok('anna untouched',!!(await get(A,'chess-done'))['italian/0']);
await seed(B,['ben/1'],{});await C(B,'out');await C(B,'outwipe');await has(B,/removed from this browser/);ok('wiped',!Object.keys(await get(B,'chess-done')).length);await C(B,'google');await saved(B);ok('ben back with his lesson',!!(await get(B,'chess-done'))['ben/1']);await C(B,'out');await C(B,'outwipe');await has(B,/removed from this browser/);
// email and password
await seed(B,['mail/1'],{});await C(B,'up');await shot(B,'up');await fill(B,'cara@example.com','short');ok('short password stopped by the form',await B.p.evaluate(()=>!document.getElementById('lgP').validity.valid));await C(B,'eye');ok('show password',await B.p.getAttribute('#lgP','type')==='text');
await fill(B,'cara@example.com','horse staple 9');await saved(B);await has(B,/We sent an email/);await shot(B,'new');ok('account made, progress kept',!!(await get(B,'chess-done'))['mail/1']);
let o=await oob();ok('confirmation email sent',o.some(x=>x.requestType==='VERIFY_EMAIL'&&x.email==='cara@example.com'));await C(B,'seen');await has(B,/not confirmed yet/);await fetch(o.find(x=>x.requestType==='VERIFY_EMAIL').oobLink);await C(B,'seen');await has(B,/is confirmed/);ok('confirmed',!/Please confirm/.test(await acct(B)));
await C(B,'out');await C(B,'outkeep');await has(B,/logged out/);await C(B,'up');await fill(B,'cara@example.com','another long one');await has(B,/already an account/);ok('second account with the same email stopped',true);await C(B,'in');ok('email remembered between forms',await B.p.inputValue('#lgE')==='cara@example.com');
await fill(B,'cara@example.com','wrong password');await has(B,/do not match/);await shot(B,'wrong');ok('wrong password explained',await B.p.inputValue('#lgE')==='cara@example.com');
await C(B,'forgot');await shot(B,'forgot');await fill(B,'cara@example.com');await has(B,/is on its way/);o=await oob();const re=o.find(x=>x.requestType==='PASSWORD_RESET');ok('reset email sent',!!re);await fetch(re.oobLink+'&newPassword=brandnew99');await fill(B,'nobody@example.com');await has(B,/nobody@example.com/);ok('does not tell who has an account',/If there is an account/.test(await acct(B)));
await C(B,'in');await fill(B,'cara@example.com','brandnew99');await saved(B);ok('in with the new password',!!(await get(B,'chess-done'))['mail/1']);
await C(B,'del');await B.p.fill('#lgP','nope');await C(B,'delyes');await has(B,/not the password/);ok('delete needs the password',true);await B.p.fill('#lgP','brandnew99');await C(B,'delyes');await has(B,/are deleted/);ok('deleted, progress stays here',!!(await get(B,'chess-done'))['mail/1']);
// deletion with a second device still logged in
B.who='anna';await C(B,'google');await saved(B);ok('anna on B',!!(await get(B,'chess-done'))['italian/0']);
await C(A,'del');await C(A,'delyes');await has(A,/are deleted/);ok('A keeps local progress',!!(await get(A,'chess-done'))['italian/0']);
await C(B,'now');await has(B,/no longer exists/).then(()=>ok('B told the account is gone',true),async()=>ok('B told the account is gone',false,await acct(B)));ok('B keeps local progress',!!(await get(B,'chess-done'))['italian/0']);
const docs=await (await fetch('http://127.0.0.1:8180/v1/projects/demo-chess/databases/(default)/documents/progress',{headers:{Authorization:'Bearer owner'}})).json();ok('only ben is left online',docs.documents?.length===1,JSON.stringify(docs).slice(0,300));
ok('only listed addresses',[...A.log,...B.log].every(u=>/lichess|chess\.com|apis\.google\.com/.test(u)),[...new Set([...A.log,...B.log])]);
console.log('problems',bad);await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('STOP',e.message.slice(0,600));process.exit(1)})
