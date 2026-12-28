// node build.js [verify] [unit]  -> writes chess-trainer/course.js; verify runs Stockfish over every line and answer
const fs=require('fs'),{spawn}=require('child_process');const {Chess,app}=require('./lib.js');
const all=['tactics','middlegame','endgames'].flatMap(f=>fs.existsSync(__dirname+'/'+f+'.js')?require('./'+f+'.js'):[]);
// spread the right answer over the places in three-option questions, except where the options have a natural order
let turn=0;for(const c of all)for(const q of c.quiz)if(q.type==='choice'&&q.options.length===3&&!/^(\d|One|Two|Yes)/.test(q.options[0])){const a=q.options[q.answer],r=q.options.filter(x=>x!==a),k=[0,2,1][turn++%3];r.splice(k,0,a);q.options=r;q.answer=k}
const err=[],E=(l,m)=>err.push(l+': '+m);
const fenOk=(l,f)=>{const g=new Chess(),v=g.validate_fen(f);if(!v.valid)return E(l,'bad FEN '+f+' '+v.error);g.load(f);
  const b=f.split(' ')[0];if((b.match(/K/g)||[]).length!==1||(b.match(/k/g)||[]).length!==1)E(l,'kings '+f);
  const p=f.split(' ');p[1]=p[1]==='w'?'b':'w';p[3]='-';if(new Chess(p.join(' ')).in_check())E(l,'side not to move is in check '+f);if(/[pP]/.test(b.split('/')[0]+b.split('/')[7]))E(l,'pawn on last row')};
const parse=s=>s.split('\n').map(x=>{const p=x.split('|');return{san:p[0].trim(),note:p[1],ar:(p[2]||'').split(' ').filter(Boolean),n:p.length}});
const arr=(l,a)=>a.filter(x=>!/^[a-h][1-8][a-h][1-8]$/.test(x)).forEach(x=>E(l,'arrow '+x));
const CL=[];const J=[];// engine jobs
const seen=new Set();let steps=0,qs=0;
const walk=(l,fen,s,kind)=>{const g=new Chess(fen);parse(s).forEach((m,i)=>{const f=g.fen(),v=g.move(m.san);if(!v||v.san!==m.san){E(l,`move ${i+1} ${m.san} ${v?'should be '+v.san:'illegal'} in ${f}`);return}
  if(!m.note||m.n>3)E(l,'note '+m.san);arr(l,m.ar);if(/\b(only|forced|one square|one move|has to|have to|must)\b/i.test(m.note)&&i%2)CL.push(`${l} #${i+1} ${m.san} [${new Chess(f).moves().join(' ')}] ${m.note}`);J.push({l,f,san:m.san,kind,i})});return g};
for(const c of all){if(seen.has(c.id))E(c.id,'dup');seen.add(c.id);if(!/^c-[a-z-]+$/.test(c.id))E(c.id,'id');
  c.steps.forEach((s,i)=>{steps++;const l=`${c.id} step${i+1}`;if(!s.title||!s.text)E(l,'text');fenOk(l,s.fen);if(s.arrows)arr(l,s.arrows.split(' '));if(s.line)walk(l,s.fen,s.line,'step');else J.push({l,f:s.fen,kind:'look'})});
  c.quiz.forEach((q,i)=>{qs++;const l=`${c.id} quiz${i+1}`;if(q.fen)fenOk(l,q.fen);if(q.arrows)arr(l,q.arrows.split(' '));
    if(q.type==='move'){const g=walk(l,q.fen,q.sol,'quiz');const n=parse(q.sol).length;if(n%2===0)E(l,'ends on reply');if(!q.hint)E(l,'hint');J[J.length-n].acc=Object.keys(q.accept||{});J[J.length-n].wrong=Object.keys(q.wrong||{});
      for(const k of [...Object.keys(q.accept||{}),...Object.keys(q.wrong||{})]){const v=new Chess(q.fen).move(k);if(!v||v.san!==k)E(l,'alt '+k)}}
    if(q.type==='choice'){if(!(q.answer in q.options)||!q.why)E(l,'answer');if(q.fen)J.push({l,f:q.fen,kind:'choice',opts:q.options,ans:q.answer})}
    if(q.type==='square'){if(!q.why||!q.squares.every(s=>/^[a-h][1-8]$/.test(s)))E(l,'sq');J.push({l,f:q.fen,kind:'square'})}})}
const txt=JSON.stringify(all);if(/[—–]/.test(txt))E('text','dash');
console.log(all.length,'lessons',steps,'steps',qs,'questions',J.length,'engine jobs;',err.length,'errors');err.forEach(e=>console.log('ERR',e));
const src='/* Chess course from 600 up. Written for this app; quiz positions marked by no source are composed for the lesson, the others come from the Lichess puzzle database (CC0). Built from chess-trainer-build/course-src. */\nconst COURSE = '+JSON.stringify(all,null,1)+';\n';
if(!err.length)fs.writeFileSync(process.env.OUT||app+'course.js',src);
if(process.argv[2]==='claims')CL.forEach(x=>console.log(x));
if(process.argv[2]!=='verify')process.exit(err.length?1:0);
const only=process.argv[3],D=+process.env.D||14,jobs=J.filter(j=>!process.env.FIRST||j.kind==='quiz'&&j.i%2===0).filter(j=>!only||j.l.startsWith(only)||all.find(c=>j.l.startsWith(c.id+' '))?.unit===only);
const SF=process.env.SF||'/tmp/npm/node_modules/stockfish/bin/stockfish-19-lite-single.js';
let nx=0;const val=x=>x.t==='mate'?(x.s>0?100000-x.s:-100000-x.s):x.s,show=v=>Math.abs(v)>90000?(v<0?'-':'')+'M'+(100000-Math.abs(v)):(v/100).toFixed(1);
// results are cached per position so a re-run only checks what changed; a second pass scores named moves outside the top lines
const CF=process.env.CACHE||'/tmp/sfcache.json',cache=fs.existsSync(CF)?JSON.parse(fs.readFileSync(CF)):{};
const need=j=>{const n=[];if(j.san)n.push(j.san);n.push(...(j.acc||[]),...(j.wrong||[]));if(j.opts)n.push(...j.opts);const g=new Chess(j.f);return n.map(x=>{const v=g.move(x);if(v)g.undo();return v&&v.san===x?v.from+v.to+(v.promotion||''):null}).filter(Boolean)};
const worker=()=>new Promise(R=>{const s=spawn('node',[SF]);let b='',o=[],cur,key,extra;
  const send=(f,mv)=>{o=[];s.stdin.write(`setoption name MultiPV value ${mv?mv.length:5}\nposition fen ${f}\ngo depth ${D}${mv?' searchmoves '+mv.join(' '):''}\n`)};
  const second=()=>{const have=cache[key].map(x=>x.pv[0]);extra=[...new Set(need(cur))].filter(u=>!have.includes(u));if(extra.length)send(cur.f,extra);else{cur.r=cache[key];go()}};
  const go=()=>{if(nx>=jobs.length){s.kill();return R()}cur=jobs[nx++];extra=null;if(new Chess(cur.f).game_over())return go();key=D+' '+cur.f;cache[key]?second():send(cur.f)};
  s.stdout.on('data',x=>{b+=x;let k;while((k=b.indexOf('\n'))>=0){const l=b.slice(0,k);b=b.slice(k+1);const m=l.match(/multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)/);if(m)o[m[1]-1]={t:m[2],s:+m[3],pv:m[4].trim().split(' ')};
    if(l.startsWith('bestmove')){cache[key]=(extra?cache[key]:[]).concat(o.filter(Boolean)).sort((p,q)=>val(q)-val(p));if(extra){cur.r=cache[key];go()}else second()}}});go()});
Promise.all([1,2,3,4].map(worker)).then(()=>{fs.writeFileSync(CF,JSON.stringify(cache));
  for(const j of jobs){const g=new Chess(j.f);if(!j.r)continue;const L=j.r.map(x=>{const u=x.pv[0],v=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});g.undo();const h=new Chess(j.f);const pv=x.pv.slice(0,5).map(u=>{const q=h.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});return q?q.san:'?'}).join(' ');return{san:v.san,v:val(x),pv}});
    const top=L[0],w=v=>100/(1+Math.exp(-0.00368*Math.max(-2000,Math.min(2000,v))));
    if(j.san){const me=L.find(x=>x.san===j.san),loss=me?top.v-me.v:null;const mine=j.kind==='quiz'&&j.i%2===0;
      const near=L.filter(x=>x.san!==j.san&&(top.v>90000?x.v>90000&&x.v>=me.v-0:w(x.v)>w(me.v)-7));
      let f=[];if(loss>60&&w(top.v)-w(me.v)>5||top.v>90000&&me.v<top.v-(j.kind==='quiz'?0:3))f.push('LOSS '+show(top.v)+' vs '+show(me.v)+' best '+top.pv);
      if(mine&&j.i===0){const un=near.filter(x=>!(j.acc||[]).includes(x.san));if(un.length)f.push('ALT '+un.map(x=>x.san+' '+show(x.v)).slice(0,8).join(', ')+' (mine '+show(me.v)+')')}
      for(const k of j.acc||[]){const x=L.find(x=>x.san===k);if(w(x.v)<w(top.v)-8)f.push('ACCEPT weak '+k+' '+show(x.v))}
      for(const k of j.wrong||[]){const x=L.find(x=>x.san===k);f.push('wrong '+k+' '+show(x.v)+' '+x.pv+' (best '+show(top.v)+')')}
      if(j.kind==='quiz'&&j.i===0)f.push('eval '+show(me.v));
      if(f.length)console.log(j.l,'#'+(j.i+1),j.san,'|',f.join(' | '))}
    else console.log(j.l,j.kind,g.turn(),'|',L.slice(0,3).map(x=>show(x.v)+' '+x.pv).join(' / '),j.opts?' || '+j.opts.map((o,i)=>{const x=L.find(x=>x.san===o);return(i===j.ans?'*':'')+o+(x?' '+show(x.v):'')}).join('; '):'')}
  process.exit()});
