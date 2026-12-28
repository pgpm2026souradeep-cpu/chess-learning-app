import fs from 'fs';import vm from 'vm';
const src=fs.readFileSync('/tmp/w/dev/chess-website-build/assets/cloud.js','utf8').split('const Cloud = ')[0];
const M=vm.runInNewContext(src+';CloudMerge');const J=x=>{const f=v=>Array.isArray(v)?v.map(f):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,f(v[k])])):v;return JSON.stringify(f(x))};
let bad=0,n=0;const ok=(t,v,x='')=>{n++;if(!v){bad++;console.log('FAIL',t,x)}};const R=a=>a[Math.random()*a.length|0],I=k=>Math.random()*k|0;
const D=()=>`2026-${1+I(2)}-${1+I(9)}`;
const mk=()=>M.clean({done:Object.fromEntries(Array.from({length:I(5)},()=>['l'+I(9),1])),U:{r:400+I(900),n:I(50),see:2+I(4),streak:1+I(5),at:I(99),ra:I(99),seen:Object.fromEntries(Array.from({length:I(6)},()=>['p'+I(9),1+I(2)])),t:{p:I(6),c:I(3)},day:D(),lastDay:D()},coach:{g:Array.from({length:I(4)},()=>({id:'g'+I(6),n:'x',d:'y'})),m:Array.from({length:I(4)},()=>({g:'g'+I(6),f:'f'+I(3),s:'m',due:I(9),x:I(3),b:1,w:1}))},acc:Math.random()<.5?{lichess:'ab'+I(3)}:{},accAt:I(99),era:{all:0,coach:0}});
const uniq=(l,k)=>[...new Map(l.map(x=>[k(x),x])).values()];const mk0=mk;const set=x=>J({...x,coach:{g:x.coach.g.map(y=>y.id).sort(),m:x.coach.m.map(y=>y.g+y.f+y.s+y.due+'/'+y.x).sort()}});
for(let i=0;i<20000;i++){const fix=x=>(x.coach.g=uniq(x.coach.g,y=>y.id),x.coach.m=uniq(x.coach.m,y=>y.g+y.f),x),a=fix(mk()),b=fix(mk()),f=Math.random()<.3,m=M.merge(a,b,f);
 for(const s of [a,b]){for(const k in s.done)ok('done kept',m.done[k]);for(const k in s.U.seen)ok('seen kept',m.U.seen[k]>=s.U.seen[k]);for(const g of s.coach.g)ok('g kept',m.coach.g.some(y=>y.id===g.id));for(const g of s.coach.m)ok('m kept',m.coach.m.some(y=>y.g===g.g&&y.f===g.f&&y.due>=g.due))}
 const again=M.merge(m,m,false);ok('same again',set(again)===set(m));
 const s1=set(M.merge(a,m,false)),s2=set(m);if(!f)ok('second device repeat',s1===s2,s1+'\n'+s2);
 ok('streak not longer than sum',m.U.streak<=a.U.streak+b.U.streak&&m.U.streak>=1,JSON.stringify([a.U,b.U,m.U]))}
const e=mk(),h=mk();e.era={all:1,coach:0};ok('erase wins',M.merge(e,h,false)===e&&M.merge(h,e,false)===e);ok('first join adds despite erase',Object.keys(h.done).every(k=>M.merge(e,h,true).done[k]));
for(const x of [null,1,'x',[],{U:[],coach:5,acc:{lichess:'<b>'},era:'x'}]){const c=M.clean(x);ok('clean',c.U.r===600&&!Object.keys(c.acc).length)}
console.log(n,'checks, problems',bad)
