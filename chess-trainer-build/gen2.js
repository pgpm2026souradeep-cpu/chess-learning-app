// self-play by a careless bot; keep positions where one move wins material and nothing else does
const fs=require('fs'),{spawn}=require('child_process');const {Chess}=require('/mnt/project-files/chess-trainer/chess.js');
const Bot=new Function(fs.readFileSync('/mnt/project-files/chess-trainer/bot.js','utf8')+';return Bot')();
const s=spawn('node',['/tmp/npm/node_modules/stockfish/bin/stockfish-19-lite-single.js']);let b='',cb;s.stdout.on('data',x=>{b+=x;let k;while((k=b.indexOf('\n'))>=0){cb&&cb(b.slice(0,k));b=b.slice(k+1)}});
const ev=(f,d)=>new Promise(r=>{const o=[];cb=l=>{const m=l.match(/multipv (\d+) score (cp|mate) (-?\d+).* pv (.*)/);if(m)o[m[1]-1]={s:m[2]=='cp'?+m[3]:(m[3]>0?9000:-9000),pv:m[4].trim().split(' ')};if(l.startsWith('bestmove'))r(o)};s.stdin.write(`setoption name MultiPV value 2\nposition fen ${f}\ngo depth ${d}\n`)});

const F=JSON.parse(fs.readFileSync('F.json')),E=JSON.parse(fs.readFileSync('E.json'));
const mv=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}),V={p:1,n:3,b:3,r:5,q:9};
(async()=>{const T=Date.now(),out=[],P=process.argv[2];
while(Date.now()-T<52000){const k=Math.floor(Math.random()*F.length);if(typeof E[k]!=='number'||Math.abs(E[k])>90)continue;const g=new Chess(F[k]);
 for(let n=Math.floor(Math.random()*36);n>0&&!g.game_over();n--){const e=await ev(g.fen(),5);const c=e[1]&&e[0].s-e[1].s<25&&Math.random()<.5?e[1]:e[0];if(!g.move(mv(c.pv[0])))break}
 if(g.game_over())continue;const base=await ev(g.fen(),8);if(!base[0]||Math.abs(base[0].s)>130)continue;
 const before=g.fen();const cand=g.moves({verbose:true}).sort(()=>Math.random()-.5).slice(0,7);
 for(const m of cand){g.move(m);const bk=g.fen();const e=await ev(bk,8);
  if(e.length>1&&e[0].s>=230&&e[0].s<2000&&e[1].s<=e[0].s-200&&e[1].s<130){const c=await ev(bk,13);
   if(c[1]&&c[0].s>=220&&c[1].s<=c[0].s-200&&c[0].s<2000&&c[1].s<140){const pv=c[0].pv,h=new Chess(bk);const x=h.move(mv(pv[0]));let line=[pv[0]],gain=x.captured?V[x.captured]:0,ok=false;const lost=m.captured?V[m.captured]:0;
    if(x.captured&&!h.moves({verbose:true}).some(z=>z.to===x.to)&&gain-lost>=2)ok=true;
    else if(pv.length>=3){const y=h.move(mv(pv[1]));if(y.captured)gain-=V[y.captured];const f=await ev(h.fen(),12);if(f[0]&&f[1]&&f[1].s<=f[0].s-180&&f[0].s>=200&&f[0].s<9000){const z=h.move(mv(f[0].pv[0]));if(z.captured)gain+=V[z.captured];if(gain-lost>=1){ok=true;line=[pv[0],pv[1],f[0].pv[0]]}}}
    if(ok){out.push([before,m.from+m.to+(m.promotion||''),...line]);g.undo();break}}}
  g.undo()}}
fs.writeFileSync(`/tmp/w/h${P}.json`,JSON.stringify(out));console.log(out.length,out.filter(x=>x.length>3).length);process.exit()})();
