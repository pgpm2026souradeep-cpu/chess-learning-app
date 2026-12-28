/* Chess learning app: board, lessons, puzzles, calculation teacher, openings library, engine and play. */
{
let told=0;const oops=()=>{if(told++)return;const d=document.createElement('div');d.id='oops';d.setAttribute('role','alert');d.innerHTML='<p>Something went wrong on this page. Your progress is saved.</p><button class="btn">Reload</button>';d.querySelector('button').onclick=()=>location.reload();document.body.append(d)};
addEventListener('error',e=>{if(e.message&&!/ResizeObserver/.test(e.message))oops()});addEventListener('unhandledrejection',oops);
const $=i=>document.getElementById(i), F='abcdefgh', esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const parse=t=>t.trim().split('\n').map(l=>{const [san,note,ar]=l.split('|');return{san:san.trim(),note,ar:ar?ar.trim().split(' ').filter(Boolean):[]}});
const NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
let done={};try{done=JSON.parse(localStorage.getItem('chess-done'))||{}}catch{}if(typeof done!=='object'||Array.isArray(done))done={};
const tick=k=>{done[k]=1;try{localStorage.setItem('chess-done',JSON.stringify(done))}catch{}menu()};
let view='',cur=null,flip=false,timer=0,S={},tok=0;
const later=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)};

/* board */
let game=new Chess(),picked=null,shown={},kb='e2';
const pieceSvg=p=>`<svg viewBox="0 0 45 45">${PIECES[p.color==='w'?p.type.toUpperCase():p.type]}</svg>`;
let was={},noSlide=false;
function draw(o=shown){
  shown=o;const to=picked?game.moves({square:picked,verbose:true}).map(m=>m.to):[];
  let h='';
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const f=flip?7-c:c,k=flip?r+1:8-r,q=F[f]+k,p=game.get(q);
    const cl=[(f+k)%2?'d':'l'];
    if(o.last&&o.last.includes(q))cl.push('last');if(q===picked)cl.push('sel');if(to.includes(q))cl.push('to');if(p)cl.push('has');if(o.marks&&o.marks[q])cl.push('m-'+o.marks[q]);
    if(p&&p.type==='k'&&p.color===game.turn()&&game.in_check())cl.push('chk');
    h+=`<button data-q="${q}" tabindex="${q===kb?0:-1}" class="${cl.join(' ')}" aria-label="${q}${p?', '+(p.color==='w'?'white ':'black ')+NAME[p.type]:''}${q===picked?', selected':to.includes(q)?', can move here':''}">${p?pieceSvg(p):''}</button>`}
  const had=document.activeElement?.dataset?.q;$('board').innerHTML=h;if(had)$('board').querySelector(`[data-q=${had}]`).focus({preventScroll:true});slide(o);
  {const by={w:[],b:[]};for(const t of 'kqrbnp')for(const c of 'wb')for(const f of F)for(let k=1;k<9;k++){const p=game.get(f+k);if(p&&p.type===t&&p.color===c)by[c].push(NAME[t]+' '+f+k)}$('desc').textContent=`Position. White: ${by.w.join(', ')||'none'}. Black: ${by.b.join(', ')||'none'}.`}
  const xy=q=>{const f=F.indexOf(q[0]),k=+q[1];return flip?[7.5-f,k-.5]:[f+.5,8.5-k]};
  const xs=[...Array(8).keys()].map(i=>{const f=flip?7-i:i,k=flip?i+1:8-i,c1=i%2,t=(x,y,v,l)=>`<text x="${x}" y="${y}" class="${l?'cl':'cd'}">${v}</text>`;return t(.05,i+.2,k,!c1)+t(i+.84,7.94,F[f],c1)}).join('');
  $('arr').innerHTML=xs+(o.arrows||[]).map(a=>{const [x1,y1]=xy(a.slice(0,2)),[x2,y2]=xy(a.slice(2)),d=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/d,v=(y2-y1)/d,s=.32,e=d-.12,n=d-.46,w=.085,g=.23,P=(t,k)=>(x1+u*t-v*k).toFixed(3)+','+(y1+v*t+u*k).toFixed(3);
    return `<polygon points="${P(s,w)} ${P(n,w)} ${P(n,g)} ${P(e,0)} ${P(n,-g)} ${P(n,-w)} ${P(s,-w)}" class="ar" opacity=".9"/>`}).join('')}
// the piece that just moved glides to its new square
function slide(o){const now=game.fen().split(' ')[0],a=o.last&&o.last[0],b=o.last&&o.last[1],go=a&&was.fen&&was.fen!==now&&was.at[a]&&!game.get(a)&&game.get(b)&&was.flip===flip&&!noSlide&&Look.moving();
  if(go){const e=$('board').querySelector(`[data-q=${b}]`),v=e.querySelector('svg'),z=flip?-1:1,dx=(F.indexOf(a[0])-F.indexOf(b[0]))*100*z,dy=(b[1]-a[1])*100*z;e.style.zIndex=4;v.animate([{transform:`translate(${dx}%,${dy}%)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.3,.1,.2,1)'})}
  if(was.fen!==now){const at={};for(const f of F)for(let k=1;k<9;k++)if(game.get(f+k))at[f+k]=1;was={fen:now,at}}was.flip=flip}
function tap(q){
  if(S.raw)return S.raw(q);
  if(!S.canMove||!S.canMove())return;
  const p=game.get(q);
  if(picked&&picked!==q&&game.moves({square:picked,verbose:true}).some(m=>m.to===q)){const a=picked;picked=null;const pr=game.moves({square:a,verbose:true}).some(m=>m.to===q&&m.promotion);if(pr)promote(a,q);else S.onMove(a,q);return}
  picked=p&&p.color===game.turn()&&picked!==q?q:null;draw()}
function promote(a,t){const c=game.turn(),fn=S.onMove,d=$('promo');draw();d.innerHTML='<p>Choose the new piece</p><div>'+['q','r','b','n'].map(x=>`<button data-p="${x}" aria-label="${NAME[x]}">${pieceSvg({type:x,color:c})}</button>`).join('')+'</div>';d.hidden=false;d.querySelector('button').focus({preventScroll:true});
  const end=p=>{d.hidden=true;d.onclick=d.onkeydown=null;if(p&&S.onMove===fn)fn(a,t,p);else draw()};d.onclick=e=>{const b=e.target.closest('button');end(b&&b.dataset.p)};d.onkeydown=e=>{if(e.key==='Escape')end()}}
$('board').addEventListener('keydown',e=>{const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(e.key==='Escape'&&picked){picked=null;draw();return}if(!D)return;e.preventDefault();const q=e.target.dataset.q||kb,z=flip?-1:1,f=F.indexOf(q[0])+D[0]*z,k=+q[1]+D[1]*z;if(f<0||f>7||k<1||k>8)return;const o=$('board').querySelector(`[data-q=${kb}]`);kb=F[f]+k;if(o)o.tabIndex=-1;const n=$('board').querySelector(`[data-q=${kb}]`);n.tabIndex=0;n.focus({preventScroll:true})});
$('board').addEventListener('focusin',e=>{const q=e.target.dataset.q;if(q&&q!==kb){const o=$('board').querySelector(`[data-q=${kb}]`);if(o)o.tabIndex=-1;kb=q;e.target.tabIndex=0}});
let drag=null;
$('board').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!drag?.moved)tap(b.dataset.q);drag=null});
$('board').addEventListener('pointerdown',e=>{drag=null;if(e.pointerType!=='mouse'||e.button)return;const b=e.target.closest('button');if(!b||!S.canMove?.())return;const p=game.get(b.dataset.q);if(p&&p.color===game.turn())drag={q:b.dataset.q,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  if(!drag.moved){drag.moved=1;picked=drag.q;draw()}
  const b=$('board').querySelector(`[data-q=${drag.q}]`),s=b&&b.querySelector('svg');if(s){b.style.zIndex=5;s.style.transform=`translate(${dx}px,${dy}px)`}});
addEventListener('pointerup',e=>{if(!drag?.moved)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#board button');const t=b&&b.dataset.q;if(t&&t!==drag.q){noSlide=true;tap(t);noSlide=false}picked=null;draw();setTimeout(()=>drag=null)});

/* shared pieces of the page */
const btn=(id,t,c='',x='')=>`<button class="btn ${c}" id="${id}" ${x}>${t}</button>`;
const on=(id,f)=>{const e=$(id);if(e)e.addEventListener('click',f)};
const num=i=>Math.floor(i/2)+1+(i%2?'...':'.');
const say=h=>$('say').innerHTML=h;
const LEVELS=['Start here','Next step','Know it'],GROUPS=['White: 1.e4','White: 1.d4 and others','Black against 1.e4','Black against 1.d4 and others'],ORDER=[...OPENINGS].sort((a,b)=>GROUPS.indexOf(a.group)-GROUPS.indexOf(b.group)||LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level));
function menu(){
  const items=view==='course'?CS.map(o=>({o,k:o.id,g:o.unit,d:done[o.id]})):[...ORDER.map(o=>({o,k:o.id,g:o.group,d:done[o.id+'/0']})),...POSITIONS.map(o=>({o,k:'pos-'+o.id,g:o.group,d:done['pos-'+o.id]}))],groups=[...new Set(items.map(x=>x.g))];
  $('sel').innerHTML=groups.map(g=>`<optgroup label="${g}">${items.filter(x=>x.g===g).map(x=>`<option value="${x.k}" ${cur===x.o?'selected':''}>${esc(x.o.name)}${x.d?' ✓':''}</option>`).join('')}</optgroup>`).join('');
  $('list').innerHTML=groups.map(g=>`<details ${items.some(x=>x.g===g&&x.o===cur)?'open':''}><summary>${g} (${items.filter(x=>x.g===g).length})</summary>`+items.filter(x=>x.g===g).map(x=>`<a href="#${x.k}" ${cur===x.o?'aria-current="page"':''}>${esc(x.o.name)}${x.d?'<span aria-label="done">✓</span>':''}</a>`).join('')+'</details>').join('')}
$('sel').addEventListener('change',e=>location.hash=e.target.value);
const flipBtn=()=>on('flip',()=>{flip=!flip;draw()});
function movesHtml(ms,upto,at,click,fen){
  const p=fen?fen.split(' '):[0,'w'],off=p[1]==='b'?1:0,n0=+(p[5]||1);
  $('moves').innerHTML=ms.slice(0,upto).map((m,i)=>{const j=i+off;return(j%2?(i?'':`<span>${n0}...</span>`):`<span>${n0+j/2}.</span>`)+`<button data-i="${i+1}" class="${/\?\?$/.test(m)?'q2':/[^!]\?$/.test(m)?'q1':''}" ${i+1===at?'aria-current="true"':''}>${esc(m)}</button>`}).join('');
  $('moves').onclick=e=>{const b=e.target.closest('button');if(b&&click)click(+b.dataset.i)}}

/* openings */
function lineOf(o,n){const m=parse(o.main);if(!n)return m;const b=o.branches[n-1];return[...m.slice(0,b.from),...parse(b.moves)]}
function opening(o,line=0,mode='learn',ply){
  clearTimeout(timer);const fresh=cur!==o;cur=o;if(fresh)flip=o.side==='b';
  const ms=lineOf(o,line),from=line?o.branches[line-1].from:0,b=line&&o.branches[line-1];
  if(b&&b.demo)mode='learn';
  const L={ply:ply??(mode==='learn'?(line?from+1:0):from),miss:0,log:[]};
  const my=i=>(i%2===0)===(o.side==='w');
  $('title').textContent=o.name;$('meta').textContent=(o.side==='w'?'You play White':'You play Black')+' · '+o.level;$('idea').textContent=o.idea;
  $('opts').innerHTML=`<label for="line">Line</label><select id="line">${['Main line',...o.branches.map(b=>b.name)].map((n,i)=>`<option value="${i}" ${i===line?'selected':''}>${esc(n)}${done[o.id+'/'+i]?' ✓':''}</option>`).join('')}</select><div class="row">${btn('mL','Learn','',`aria-pressed="${mode==='learn'}"`)}${b&&b.demo?'':btn('mP','Practise from memory','',`aria-pressed="${mode==='practise'}"`)}</div>`;
  $('line').addEventListener('change',e=>opening(o,+e.target.value,mode));on('mL',()=>opening(o,line,'learn'));on('mP',()=>opening(o,line,'practise'));
  $('more').innerHTML=`<section><h2>Your plan after the opening</h2><ul>${o.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section><section><h2>Mistake to avoid</h2><p>${esc(o.avoid)}</p></section>`;
  $('ctl').innerHTML=mode==='learn'?btn('first','Start')+btn('prev','Back')+btn('next','Next','go')+btn('flip','Flip'):btn('hint','Hint')+btn('again','Start again')+btn('flip','Flip');
  flipBtn();on('first',()=>go(0));on('prev',()=>go(L.ply-1));on('next',()=>go(L.ply+1));on('again',()=>opening(o,line,mode));
  on('hint',()=>{const m=ms[L.ply];if(!m||!my(L.ply))return;L.hints=(L.hints||0)+1;const v=new Chess(game.fen()).move(m.san);L.used=1;
    if(L.hints===1){say(`<p><b>Hint</b></p><p>Look at your ${NAME[v.piece]} on ${v.from}.</p>`)}else{draw({...shown,arrows:[v.from+v.to]});say(`<p><b>${num(L.ply)} ${esc(m.san)}</b></p><p>Play this move on the board.</p>`)}});
  function set(p){L.ply=Math.max(0,Math.min(ms.length,p));game=new Chess();let v;for(let i=0;i<L.ply;i++)v=game.move(ms[i].san);picked=null;return v}
  const entry=i=>`<p><b>${num(i)} ${esc(ms[i].san)}</b></p><p>${esc(ms[i].note)}</p>`;
  const acts=()=>{const end=L.ply===ms.length;$('acts').innerHTML=(end&&mode==='learn'&&!(b&&b.demo)?btn('try','Practise this line','go'):'')+(end||mode==='learn'&&L.ply>6?btn('on','Play on from here',end&&mode!=='learn'?'go':''):'')+(end&&line<o.branches.length?btn('nl','Next line'):'');
    on('try',()=>opening(o,line,'practise'));on('nl',()=>opening(o,line+1,'learn'));on('on',()=>{S.start={seq:ms.slice(0,L.ply).map(m=>m.san),side:o.side,name:o.name};pending=S.start;location.hash='play'})};
  function go(p){const v=set(p);const m=ms[L.ply-1];draw({last:v&&[v.from,v.to],arrows:m?m.ar:[]});
    say(m?entry(L.ply-1)+(L.ply===ms.length?'<p>That is the end of this line.</p>':''):'<p><b>Ready</b></p><p>Press Next, or play the first move yourself on the board.</p>');
    $('prev').disabled=$('first').disabled=!L.ply;$('next').disabled=L.ply===ms.length;movesHtml(ms.map(m=>m.san),ms.length,L.ply,go);acts();save()}
  function quiz(first){const v=game.history({verbose:true}).pop();draw({last:v&&[v.from,v.to],arrows:[]});movesHtml(ms.map(m=>m.san),L.ply,L.ply);acts();
    if(L.ply===ms.length){tick(o.id+'/'+line);did('l');Look.party();say(L.log.map(entry).join('')+`<p><b>Line complete.</b> ${L.used||L.miss?'Try once more without hints or mistakes.':'You played every move from memory.'}</p>`);return}
    if(my(L.ply)){L.hints=0;say(L.log.map(entry).join('')+`<p><b>Your move.</b>${first?' Play the line from memory. The other side answers for you.':''}</p>`)}
    else{say(L.log.map(entry).join(''));later(()=>{game.move(ms[L.ply].san);L.log.push(L.ply);L.ply++;quiz()},700)}save()}
  S={canMove:()=>L.ply<ms.length&&(mode==='learn'||my(L.ply)),onMove(a,t,pr='q'){
    const want=ms[L.ply],g=new Chess(game.fen()),v=g.move({from:a,to:t,promotion:pr});if(!v)return draw();
    if(v.san===want.san){if(mode==='learn')return go(L.ply+1);game.move(v.san);L.log=[L.ply];L.ply++;quiz();return}
    L.miss++;draw();say(`<p class="bad">${esc(v.san)} is legal, but it is not the move in this line.</p><p>${mode==='learn'?'Press Next to see the move.':'Try again, or press Hint.'}</p>`)},
    keep:()=>({line,mode,ply:mode==='learn'?L.ply:undefined}),key:d=>{if(mode==='learn')go(L.ply+d)}};
  menu();if(mode==='learn')go(L.ply);else{set(from);quiz(1)}}

/* positions */
function position(p){
  clearTimeout(timer);cur=p;flip=p.side==='b';const sol=parse(p.sol);let i,tries;
  $('title').textContent=p.name;$('meta').textContent=(p.side==='w'?'White':'Black')+' to move · '+p.group;$('idea').textContent=p.ask;$('opts').innerHTML='';$('more').innerHTML='';
  $('ctl').innerHTML=btn('hint','Hint')+btn('show','Show the move')+btn('again','Start again')+btn('flip','Flip');flipBtn();
  const idx=POSITIONS.indexOf(p),sans=[];
  const start=()=>{clearTimeout(timer);i=0;tries=0;sans.length=0;game=p.fen?new Chess(p.fen):new Chess();if(p.pre)p.pre.split(' ').forEach(m=>game.move(m));const v=game.history({verbose:true}).pop();picked=null;draw({last:v&&[v.from,v.to]});say('<p><b>Your move.</b></p><p>Tap a piece, then the square it should go to. You can also drag with a mouse.</p>');$('acts').innerHTML='';$('moves').innerHTML='';$('more').innerHTML='';$('hint').disabled=$('show').disabled=false};
  const list=()=>{$('moves').innerHTML=sans.map(s=>`<button tabindex="-1">${esc(s)}</button>`).join('')};
  function play(){const m=sol[i],v=game.move(m.san);sans.push(m.san);i++;let t=`<p><b>${esc(m.san)}</b></p><p>${esc(m.note)}</p>`;
    const end=i===sol.length;draw({last:[v.from,v.to],arrows:end&&p.arrows?p.arrows.split(' '):[]});list();
    if(end){tick('pos-'+p.id);did('l');Look.party();say(t);$('more').innerHTML=`<section><h2>Remember</h2><p>${esc(p.learn)}</p></section>`;$('hint').disabled=$('show').disabled=true;const n=POSITIONS[idx+1];$('acts').innerHTML=n?btn('np','Next position','go'):'<p>That was the last position.</p>';on('np',()=>location.hash='pos-'+n.id);return}
    say(t);later(()=>{const r=sol[i],w=game.move(r.san);sans.push(r.san);i++;draw({last:[w.from,w.to]});list();say(t+`<p><b>${esc(r.san)}</b></p><p>${esc(r.note)}</p><p><b>Your move.</b></p>`)},900)}
  on('hint',()=>{if(game.turn()!==p.side)return;if(i===0&&!tries++)return say(`<p><b>Hint</b></p><p>${esc(p.hint)}</p>`);const v=new Chess(game.fen()).move(sol[i].san);say(`<p><b>Hint</b></p><p>Move your ${NAME[v.piece]} on ${v.from}.</p>`)});
  on('show',()=>{if(game.turn()===p.side&&i<sol.length)play()});on('again',start);
  S={canMove:()=>i<sol.length&&game.turn()===p.side,onMove(a,t,pr='q'){const v=new Chess(game.fen()).move({from:a,to:t,promotion:pr});if(!v)return draw();if(v.san===sol[i].san)return play();draw();
    say(`<p class="bad">${esc(v.san)} is not the move we want.</p><p>${p.plan?'It may still be playable. This position teaches one particular idea, so try again or press Hint.':'Try again, or press Hint.'}</p>`)}};
  menu();start();save()}

/* play */
let pending=null,G={seq:[],fen:null,side:'w',name:'',level:'medium',moves:[]};
function playView(){
  clearTimeout(timer);cur=null;if(pending){G={...G,fen:null,...pending,moves:[...pending.seq]};pending=null}const k=tok;
  flip=G.side==='b';$('title').textContent=G.name?'Play on: '+G.name:'Play a game';$('meta').textContent=G.side==='w'?'You play White':'You play Black';
  $('idea').textContent='Pick an opponent and play. The app warns you when a move seems to lose material, and can review the game when you finish.';
  $('opts').innerHTML=`<label for="lv">Opponent</label><select id="lv"><option value="easy">Easy: makes mistakes often</option><option value="medium">Medium: sees simple captures</option><option value="hard">Hard: looks a little further</option><option value="1400">Stockfish, set to about 1400</option><option value="1700">Stockfish, set to about 1700</option><option value="2000">Stockfish, set to about 2000</option><option value="2400">Stockfish, set to about 2400</option><option value="max">Stockfish, full strength in this app</option></select><div class="row">${btn('nw','New game as White')}${btn('nb','New game as Black')}${G.seq.length||G.fen?btn('rs','Restart from the same position'):''}</div>`;
  $('lv').value=G.level;$('lv').addEventListener('change',e=>{G.level=e.target.value;save()});
  const fresh=s=>{G={...G,seq:[],fen:null,side:s,name:'',moves:[]};playView()};on('nw',()=>fresh('w'));on('nb',()=>fresh('b'));on('rs',()=>{G.moves=[...G.seq];playView()});
  $('ctl').innerHTML=btn('undo','Take back')+btn('idea2','Suggest a move')+btn('flip','Flip');flipBtn();$('acts').innerHTML='';$('more').innerHTML='<section><h2>About the opponents</h2><p>Easy, Medium and Hard are a small program made for this app, and suit players who are still learning. The Stockfish levels use its own setting for limiting strength. The numbers are that setting, not Chess.com or Lichess ratings.</p></section>';
  game=G.fen?new Chess(G.fen):new Chess();G.moves.forEach(m=>game.move(m));picked=null;
  const show=()=>{const v=game.history({verbose:true}).pop();draw({last:v&&[v.from,v.to]});G.moves=game.history();movesHtml(G.moves,G.moves.length,G.moves.length,null,G.fen);if(!S.wait)$('acts').innerHTML=G.moves.length>5?btn('rg','Review this game',game.game_over()?'go':''):'';on('rg',()=>openEngine({fen:G.fen,sans:G.moves,review:true,side:G.side}));save()};
  const over=()=>{if(!game.game_over())return false;if(game.in_checkmate()&&game.turn()!==G.side)Look.party();say(`<p><b>${game.in_checkmate()?(game.turn()===G.side?'Checkmate. The computer wins this one.':'Checkmate. You win!'):game.in_stalemate()?'Stalemate. The game is a draw.':'The game is a draw.'}</b></p><p>Take a move back to try another way, or start a new game.</p>`);return true};
  const reply=()=>{if(over())return;say('<p><b>The computer is thinking.</b></p>');later(async()=>{const fen=game.fen();let mv=null;
      if(!['easy','medium','hard'].includes(G.level)){const r=await Engine.run(fen,G.level==='max'?{ms:900}:{ms:500,elo:+G.level});if(k!==tok||game.fen()!==fen)return;if(r&&r.best)mv=Facts.uci(r.best)}
      if(k!==tok||game.fen()!==fen)return;const m=game.move(mv||Bot.pick(game,mv?'hard':['easy','medium'].includes(G.level)?G.level:'hard'));show();if(!over())say(`<p><b>${esc(m.san)}</b></p><p>The computer moved its ${NAME[m.piece]} to ${m.to}.${m.captured?' It took your '+NAME[m.captured]+'.':''}${game.in_check()?' You are in check.':''} Your move.</p>`)},350)};
  on('undo',()=>{clearTimeout(timer);Engine.stop();S.wait=0;$('acts').innerHTML='';if(game.history().length<=(game.turn()===G.side?1:0))return;if(game.turn()===G.side){game.undo();game.undo()}else game.undo();show();if(game.turn()!==G.side)reply();else say('<p><b>Taken back.</b> Your move.</p>')});
  on('idea2',async()=>{if(game.turn()!==G.side||game.game_over()||S.wait)return;const fen=game.fen();say('<p>Looking for a good move.</p>');const r=await Engine.run(fen,{ms:700});if(k!==tok||game.fen()!==fen)return;const u=r&&r.best||(m=>m.from+m.to+(m.promotion||''))(Bot.rank(game,3)[0].m),m=new Chess(fen).move(Facts.uci(u));draw({...shown,arrows:[m.from+m.to]});say(`<p><b>${esc(m.san)}</b></p><p>${Facts.explain(fen,u).map(esc).join(' ')}</p>`)});
  S={canMove:()=>game.turn()===G.side&&!game.game_over()&&!S.wait,onMove(a,t,pr='q'){
    const r=Bot.rank(game,3),best=r[0].s,mine=r.find(x=>x.m.from===a&&x.m.to===t&&(!x.m.promotion||x.m.promotion===pr));
    const v=game.move({from:a,to:t,promotion:pr});if(!v)return draw();show();
    if(mine&&best-mine.s>=180&&!game.game_over()){const bad=Bot.rank(game,2)[0].m;S.wait=1;draw({...shown,arrows:[bad.from+bad.to]});
      say(`<p class="bad">Careful with ${esc(v.san)}.</p><p>The computer could answer ${esc(bad.san)}, and you may lose material or miss a better chance. Do you want to change your move?</p>`);
      $('acts').innerHTML=btn('chg','Change my move','go')+btn('kp','Keep it');on('chg',()=>{S.wait=0;game.undo();show();say('<p><b>Your move.</b></p>')});on('kp',()=>{S.wait=0;$('acts').innerHTML='';show();reply()});return}
    reply()}};
  show();if(!over()){if(game.turn()!==G.side)reply();else say('<p><b>Your move.</b></p><p>Tap a piece, then the square it should go to.</p>')}}

/* ---------- progress, kept in this browser ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let U={r:600,n:0,seen:{},see:2,day:'',t:{},streak:0,lastDay:''};
const saveU=()=>{U.at=Date.now();try{localStorage.setItem('chess-user',JSON.stringify(U))}catch{}};
function newDay(){if(U.day!==today()){U.day=today();U.t={}}}
function did(k){newDay();U.t[k]=(U.t[k]||0)+1;if(U.lastDay!==today()){const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();U.streak=U.lastDay===ys?U.streak+1:1;U.lastDay=today()}saveU()}
const data={};
const load=n=>data[n]||=(async()=>{for(let i=0;i<3;i++){try{const r=await fetch(n+'.json');if(r.ok)return await r.json()}catch{}await wait(700*(i+1))}data[n]=null;return null})();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const failed=()=>{say('<p class="bad">This part could not load.</p><p>Check your internet connection, then try again. Your progress is safe.</p>');$('acts').innerHTML=btn('rt','Try again','go');on('rt',route)};
const LV={match:'Match my score',easy:'Beginner (up to 700)',mid:'Improver (700 to 1300)',hard:'Club (1300 to 1700)',top:'Advanced (1700 and up)'};
const inLv=(r,l)=>l==='easy'?r<=700:l==='mid'?r>700&&r<=1300:l==='hard'?r>1300&&r<=1700:l==='top'?r>1700:Math.abs(r-Math.max(450,Math.min(1900,U.r)))<=(U.r<1000?320:180);
const lastOf=()=>{const v=game.history({verbose:true}).pop();return v&&[v.from,v.to]};

/* ---------- puzzles ---------- */
const TH={hangingPiece:['Free piece','A piece had no protection, or not enough. Before every move, look for enemy pieces that nobody guards.'],mateIn1:['Checkmate in 1','Look at every check. One of them leaves the king no way out.'],mateIn2:['Checkmate in 2','The first move is usually a check or takes away the last escape square. Work out each reply.'],mateIn3:['Checkmate in 3','Forcing moves keep the number of replies small, so you can see further ahead.'],fork:['Fork','One piece attacks two things at once, and only one of them can be saved.'],pin:['Pin','A piece can\'t move safely because something more valuable stands behind it.'],skewer:['Skewer','The valuable piece in front has to move, and the one behind it falls.'],discoveredAttack:['Discovered attack','One piece moves away and uncovers an attack from the piece behind it.'],doubleCheck:['Double check','Two pieces give check together, so the king has to move.'],backRankMate:['Back-rank mate','The king is stuck behind its own pawns on the last row.'],deflection:['Deflection','You pull a defender away from the job it was doing.'],attraction:['Attraction','You force a piece, often the king, onto a bad square.'],capturingDefender:['Remove the defender','You take the piece that was holding the position together.'],trappedPiece:['Trapped piece','A piece has no safe square left.'],sacrifice:['Sacrifice','You give up material now because the moves that follow win more.'],promotion:['Promotion','A pawn reaches the last row and becomes a queen.'],kingsideAttack:['Attack on the king','Several pieces work together against the castled king.'],defensiveMove:['Defence','The best move stops the threat first.'],endgame:['Endgames','Few pieces are left, so king activity and pawns decide the game.']};
const tagOf=t=>t.split(' ').filter(x=>TH[x]);
let PZ={theme:'',lv:'match',q:null};
async function puzzles(fixed){
  const k=tok;cur=null;$('title').textContent=fixed?'Puzzle of the day':'Puzzles';$('meta').textContent='';$('idea').textContent='';$('opts').innerHTML='';$('acts').innerHTML='';$('more').innerHTML='';$('moves').innerHTML='';$('ctl').innerHTML='';
  if(!data.puzzles)say('<p>Loading puzzles.</p>');
  const all=await load('puzzles');if(k!==tok)return;if(!all)return failed();
  if(!fixed){
    $('opts').innerHTML=`<div class="two"><div><label for="th">Theme</label><select id="th"><option value="">All themes</option>${Object.entries(TH).filter(([t])=>all.some(p=>p[4].split(' ').includes(t))).map(([t,v])=>`<option value="${t}">${v[0]}</option>`).join('')}</select></div><div><label for="pl">Difficulty</label><select id="pl">${Object.entries(LV).map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select></div></div>`;
    $('th').value=PZ.theme;$('pl').value=PZ.lv;$('th').onchange=e=>{PZ.theme=e.target.value;PZ.q=null;next()};$('pl').onchange=e=>{PZ.lv=e.target.value;PZ.q=null;next()}}
  let P,mv,i,clean,busy;
  const pick=()=>{let c=all.filter(p=>(!PZ.theme||p[4].split(' ').includes(PZ.theme))&&inLv(p[3],PZ.lv)),near='';
    if(!c.length){const t=all.filter(p=>!PZ.theme||p[4].split(' ').includes(PZ.theme)),g={easy:600,mid:1000,hard:1500,top:1900}[PZ.lv]||U.r;c=t.sort((a,b)=>Math.abs(a[3]-g)-Math.abs(b[3]-g)).slice(0,20);near='No puzzle has this theme at that difficulty, so these are the closest ones.'}
    const u=c.filter(p=>!U.seen[p[0]]);P=rnd(u.length?u:c);PZ.note=near};
  function next(){if(fixed){const e=all.filter(p=>Math.abs(p[3]-U.r)<250),h=[...today()].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7);P=e.length?e[h%e.length]:all[h%all.length]}
    else if(PZ.q){P=all.find(p=>p[0]===PZ.q)||P;if(!P)pick()}else pick();PZ.q=P[0];begin()}
  function begin(){clearTimeout(timer);mv=P[2].split(' ');i=1;clean=true;busy=false;game=new Chess(P[1]);game.move(Facts.uci(mv[0]));flip=game.turn()==='b';picked=null;draw({last:lastOf()});
    const own=P[0].startsWith('app');$('meta').textContent=`${Facts.side(game.turn())} to move · ${own?'difficulty estimated at '+P[3]:'puzzle rating '+P[3]} · your score ${Math.round(U.r)}`;
    $('idea').textContent=PZ.note&&!fixed?PZ.note:'Find the best move. Look at checks first, then captures, then threats.';
    $('ctl').innerHTML=btn('hint','Hint')+btn('show','Show the move')+btn('again','Start again')+btn('flip','Flip');flipBtn();on('hint',hint);on('show',()=>{if(busy||i>=mv.length)return;clean=false;step(true)});on('again',()=>{const c=clean;begin();clean=c&&i===1&&!U.seen[P[0]]});
    $('acts').innerHTML='';$('more').innerHTML='';$('moves').innerHTML='';say('<p><b>Your move.</b></p><p>Tap a piece, then its new square.</p>')}
  let hints=0;
  function hint(){if(busy||i>=mv.length)return;clean=false;const f=mv[i].slice(0,2);if(!hints++){const t=tagOf(P[4])[0];return say(`<p><b>Hint</b></p><p>${t?TH[t][1]:'Look at every check and capture.'}</p>`)}hints=0;draw({...shown,marks:{[f]:'pick'}});say(`<p><b>Hint</b></p><p>Move the ${NAME[game.get(f).type]} on ${f}.</p>`)}
  function rate(ok){if(U.seen[P[0]])return;U.seen[P[0]]=ok?1:2;U.n++;U.ra=Date.now();const e=1/(1+10**((P[3]-U.r)/400));U.r=Math.max(300,Math.min(2600,U.r+(U.n<20?40:20)*((ok?1:0)-e)));saveU()}
  function step(shownIt){const fen=game.fen(),v=game.move(Facts.uci(mv[i]));i++;hints=0;draw({last:[v.from,v.to]});const why=`<p><b>${esc(v.san)}</b></p><p>${Facts.explain(fen,mv[i-1]).map(esc).join(' ')}</p>`;
    if(i>=mv.length)return finish(why);busy=true;say(why);later(()=>{const r=game.move(Facts.uci(mv[i]));i++;busy=false;draw({last:[r.from,r.to]});say(why+`<p><b>${esc(r.san)}</b></p><p>${Facts.side(r.color)} replies. Find the next move.</p>`)},900)}
  function finish(why){if(clean)Look.party();const first=!U.seen[P[0]],old=U.r;rate(clean);if(first)did('p');const t=tagOf(P[4]);
    say(why+`<p><b>${clean?'Solved.':'Finished.'}</b> ${first?`Your score went from ${Math.round(old)} to ${Math.round(U.r)}.`:'You have done this one before, so your score stays the same.'}</p>`);
    $('more').innerHTML=t.length?`<section><h2>The idea</h2><dl>${t.map(x=>`<dt>${TH[x][0]}</dt><dd>${TH[x][1]}</dd>`).join('')}</dl></section>`:'';
    $('acts').innerHTML=(fixed?`<a class="btn go" href="#puzzles">More puzzles</a>`:btn('np','Next puzzle','go'))+btn('an','Open in engine');on('np',()=>{PZ.q=null;next()});on('an',()=>openEngine({fen:P[1],sans:[],uci:mv}));if(fixed)plan()}
  S={canMove:()=>!busy&&i<mv.length,async onMove(a,t,pr='q'){const g=new Chess(game.fen()),v=g.move({from:a,to:t,promotion:pr});if(!v)return draw();
    const u=v.from+v.to+(v.promotion||'');if(u===mv[i]||g.in_checkmate()){if(u!==mv[i]){mv=[...mv.slice(0,i),v.from+v.to+(v.promotion||'')]}return step()}
    clean=false;const at=game.fen(),me=P[0];draw({last:[a,t]});say(`<p class="bad">${esc(v.san)} is not the best move here.</p><p>Checking what goes wrong.</p>`);
    const r=await Engine.run(g.fen(),{ms:400});if(k!==tok||P[0]!==me||game.fen()!==at)return;
    const l=r&&r.lines[0],b=l&&new Chess(g.fen()).move(Facts.uci(l.pv[0]));
    if(b){draw({arrows:[b.from+b.to]});say(`<p class="bad">${esc(v.san)} is not the best move here.</p><p>${Facts.side(g.turn())} could answer <b class="in">${esc(b.san)}</b>. ${esc(Facts.explain(g.fen(),l.pv[0])[0])} After that, ${lower(Facts.words(l))}. Try again.</p>`)}
    else say(`<p class="bad">${esc(v.san)} is not the best move here.</p><p>Try again, or press Hint.</p>`)}};
  next();if(fixed)plan()}
const lower=s=>s.replace(/^The /,'the ');

/* ---------- home ---------- */
const PATH=['italian','fork','back-rank','early-queen','mate-f7','pin','two-knights','qgd','skewer','ladder','queen-mate','discovery','fried-liver','london','caro-kann','square-rule','opposition','legal','scotch','smothered','plan-french','queens-gambit','french','plan-london','philidor','plan-carlsbad','ruy-lopez','plan-caro','lucena','sicilian','kings-indian','plan-kid'];
function nextLesson(){const c=CS.find(x=>!done[x.id]),had=CS.filter(x=>done[x.id]).length,old=PATH.filter(id=>done['pos-'+id]||done[id+'/0']).length;if(c&&had<=old)return{h:'#'+c.id,n:c.name};for(const id of PATH){const p=POSITIONS.find(x=>x.id===id),o=OPENINGS.find(x=>x.id===id);if(p&&!done['pos-'+id])return{h:'#pos-'+id,n:p.name};if(o&&!done[id+'/0'])return{h:'#'+id,n:o.name}}return c?{h:'#'+c.id,n:c.name}:null}
function welcome(){if(U.w||U.n)return;$('opts').innerHTML=`<div class="hello"><h2>Welcome. How well do you play?</h2><p>This sets how hard your puzzles are. It adjusts as you go, and you can change it any time.</p><div class="row">${[['Just started',400],['Know the rules (about 600)',600],['Play often (about 1000)',1000],['Club player (1500 or more)',1500]].map(([t,v])=>`<button class="btn" data-l="${v}">${t}</button>`).join('')}</div><p>Can't read moves like Nf3 yet? Read <a href="#basics">Basics</a> first. It takes a few minutes.</p></div>`;
  $('opts').onclick=e=>{const b=e.target.closest('[data-l]');if(b){U.r=+b.dataset.l;U.w=1;U.ra=Date.now();saveU();route()}}}
const code=()=>btoa(unescape(encodeURIComponent(JSON.stringify({v:1,done,U:{...U,seen:Object.entries(U.seen).map(([k,v])=>k+(v===1?'':'-')).join(' ')}}))));
function restore(t){let d;try{d=JSON.parse(decodeURIComponent(escape(atob(t.replace(/\s+/g,'')))))}catch{return false}if(!d||d.v!==1||!d.U||typeof d.done!=='object')return false;
  const o=cleanU({...d.U,seen:Object.fromEntries(String(d.U.seen||'').split(' ').filter(x=>/^\w+-?$/.test(x)).map(x=>[x.replace('-',''),x.endsWith('-')?2:1]))});
  for(const k of Object.keys(d.done))if(/^[\w\/-]{1,40}$/.test(k))done[k]=1;const seen={...o.seen,...U.seen};U={...(o.n>=U.n?o:U),seen,w:1};try{localStorage.setItem('chess-done',JSON.stringify(done))}catch{}saveU();return true}
function cleanU(x){const d={r:600,n:0,seen:{},see:2,day:'',t:{},streak:0,lastDay:''},o={...d};if(!x||typeof x!=='object')return o;const num=(k,a,b)=>{if(Number.isFinite(x[k]))o[k]=Math.max(a,Math.min(b,x[k]))};num('r',300,2600);num('n',0,1e6);num('see',2,7);num('streak',0,1e5);num('at',0,9e15);num('ra',0,9e15);for(const k of ['seen','t'])if(x[k]&&typeof x[k]==='object'&&!Array.isArray(x[k]))o[k]=x[k];for(const k of ['day','lastDay'])if(typeof x[k]==='string')o[k]=x[k];if(x.w)o.w=1;return o}
const replay=(fen,ms)=>{try{const g=fen?new Chess(fen):new Chess();return Array.isArray(ms)&&ms.length<1200&&ms.every(m=>g.move(m))}catch{return false}};
// how often progress or the coach's notes were erased on purpose, so that an online copy does not bring them back
let era={all:0,coach:0};try{const x=JSON.parse(localStorage.getItem('chess-era'));for(const k in era)if(Number.isInteger(x?.[k]))era[k]=x[k]}catch{}
const bump=k=>{era[k]++;try{localStorage.setItem('chess-era',JSON.stringify(era))}catch{}};
// for the optional account on the website version (cloud.js): everything worth keeping, and a way to put a merged copy back
window.ChessApp={
  read:()=>({done:{...done},U:{...U},coach:{g:Coach.data.g,m:Coach.data.m},acc:{...MG.acc},accAt:MG.accAt||0,era:{...era}}),
  write(x){done={};for(const k in x.done)if(/^[\w\/-]{1,40}$/.test(k))done[k]=1;U=cleanU(x.U);newDay();era={...x.era};Coach.put(x.coach);const old=MG.acc||{};for(const s in SITE)if(old[s]&&old[s].toLowerCase()!==(x.acc[s]||'').toLowerCase()){if(x.acc[s])MG.games=MG.games.filter(g=>g.s!==s);delete (MG.last||{})[s]}MG.acc={...x.acc};MG.accAt=x.accAt;
    try{localStorage.setItem('chess-done',JSON.stringify(done));localStorage.setItem('chess-user',JSON.stringify(U));localStorage.setItem('chess-era',JSON.stringify(era))}catch{}saveMG();
    menu();if(view==='home'){if((U.w||U.n)&&document.querySelector('.hello'))$('opts').innerHTML='';plan()}Sync.check()}};
let keeps=true;try{localStorage.setItem('chess-test','1');localStorage.removeItem('chess-test')}catch{keeps=false}
function backup(){$('bk').innerHTML=`<p>${document.documentElement.dataset.cloud?'Without an account, progress stays in this browser.':'Progress stays in this browser.'} To move it to your phone or another computer, copy this code there and press Restore.</p><div class="row">${btn('bc','Copy my progress code')}</div><p id="bm" class="meta" role="status"></p><label for="bt">Progress code</label><textarea id="bt" rows="2" spellcheck="false"></textarea><div class="row">${btn('br','Restore from code')}${btn('bx','Erase my progress')}</div>${window.Cloud?.on?'<p class="meta">Erasing also clears the online copy, and your other devices when they next connect.</p>':''}`;
  on('bc',async()=>{const c=code();$('bt').value=c;$('bt').select();try{await navigator.clipboard.writeText(c);$('bm').textContent='Copied.'}catch{$('bm').textContent='Select the code below and copy it.'}});
  on('br',()=>{$('bm').textContent='';if(restore($('bt').value.trim())){route()}else $('bm').textContent='That code is not complete. Copy the whole code and try again.'});
  let sure=0;on('bx',()=>{if(!sure++){$('bx').textContent='Press again to erase everything';return}done={};U=cleanU(null);MG={site:'lichess',user:'',games:[]};G={seq:[],fen:null,side:'w',name:'',level:'medium',moves:[]};Coach.clear();bump('all');try{for(const k of ['chess-done','chess-user','chess-mine','chess-game'])localStorage.removeItem(k)}catch{}route()})}
function plan(){newDay();welcome();const nl=nextLesson();const T=U.t,row=(k,n,t,h)=>{const c=Math.min(n,T[k]||0);return `<li class="${c>=n?'ok':''}"><a href="${h}">${t}</a><span class="pips" role="img" aria-label="${c>=n?'Done':c+' of '+n}">${Array.from({length:n},(_,i)=>`<svg class="${i<c?'on':''}" viewBox="8 6 29 35">${PIECES.P}</svg>`).join('')}</span></li>`};
  setTimeout(Sync.paint);Look.hero(Math.min(5,T.p||0)+Math.min(3,T.c||0)+Math.min(1,T.l||0)+Math.min(1,T.g||0),view==='home');
  $('more').innerHTML=`${keeps?'':'<p class="bad">This browser is not saving data, so your progress will be lost when you close the page. Private browsing often causes this.</p>'}<div id="news"></div><section><h2>Today's training</h2><ul class="plan">${row('p',5,'Solve 5 puzzles','#puzzles')+row('c',3,'Do 3 calculation drills','#calculate')+row('l',1,'Finish 1 lesson'+(nl?': '+esc(nl.n):''),nl?nl.h:'#lessons')+row('g',1,'Review 1 of your games','#games')}</ul>${(n=>n?`<p><a class="btn" href="#coach">Practise ${n} ${n===1?'mistake':'mistakes'} from your own games</a></p>`:'')(Coach.due().length)}<p class="meta">${U.streak>1?`You have trained ${U.streak} days in a row. `:''}Your puzzle score is ${Math.round(U.r)}. It is only for this app and is not an official rating.</p></section><div id="acct"></div>
  <section><label for="me">My level right now</label><select id="me"><option value="">Keep my current score</option><option value="400">New to chess</option><option value="600">Around 600</option><option value="900">Around 900</option><option value="1200">Around 1200</option><option value="1600">1600 or higher</option></select></section>
  <section><details><summary>Move or erase my progress</summary><div id="bk"></div></details></section>`;backup();window.Cloud?.paint();
  $('me').onchange=e=>{if(e.target.value){U.r=+e.target.value;U.n=0;U.ra=Date.now();saveU();route()}}}

/* ---------- calculate: the teacher ---------- */
let CK='think';
const same=(m,x)=>m.from===x.from&&m.to===x.to&&(m.promotion||'')===(x.promotion||'');
const legal=g=>g.moves({verbose:true}).filter(m=>!m.promotion||m.promotion==='q');
async function calculate(){
  const k=tok;cur=null;$('title').textContent='Calculate';$('acts').innerHTML='';$('moves').innerHTML='';$('ctl').innerHTML='';$('more').innerHTML='';
  $('meta').textContent='A teacher for thinking ahead';
  $('opts').innerHTML=`<div class="row">${[['think','Think it through'],['count','Count the captures'],['see','See ahead']].map(([a,b])=>btn('k-'+a,b,'',`aria-pressed="${CK===a}"`)).join('')}</div>`;
  for(const a of ['think','count','see'])on('k-'+a,()=>{CK=a;route()});
  if(!data.puzzles)say('<p>Loading positions.</p>');const all=await load('puzzles');if(k!==tok)return;if(!all)return failed();
  const pool=all.filter(p=>Math.abs(p[3]-Math.max(650,Math.min(1600,U.r)))<=400);
  ({think,count,see})[CK](pool,all,k)}
const setPos=p=>{clearTimeout(timer);game=new Chess(p[1]);game.move(Facts.uci(p[2].split(' ')[0]));flip=game.turn()==='b';picked=null;draw({last:lastOf()})};

/* Think it through: danger, checks, captures, then decide */
function think(pool,all,k){
  $('idea').textContent='Strong players follow a routine before they move. You do it here one step at a time, and the teacher checks each step.';
  const P=rnd(pool.filter(p=>!p[4].includes('mateIn1'))),mv=P[2].split(' ');setPos(P);const me=Facts.side(game.turn()),op=Facts.side(Facts.other(game.turn())),fen=game.fen(),last=lastOf();
  const L=game.moves({verbose:true}).length&&legal(game),chk=L.filter(m=>/[+#]/.test(m.san)),cap=L.filter(m=>m.captured),net=new Map(cap.map(m=>[m.san,Facts.take(new Chess(fen),m)])),loose=Facts.loose(game);
  let step=loose?0:1,found=[],i=1,wrong=0;
  const steps=['Danger','Checks','Captures','Decide'];
  const bar=()=>$('moves').innerHTML=`<ol class="steps">${steps.map((s,n)=>`<li class="${n<step?'ok':n===step?'now':''}">${s}</li>`).join('')}</ol>`;
  $('ctl').innerHTML=btn('flip','Flip')+btn('skip','New position');flipBtn();on('skip',()=>calculate());
  const cont=(t,f)=>{$('acts').innerHTML=btn('go',t,'go');on('go',f)};
  const res=m=>{const n=net.get(m.san).net,t=net.get(m.san);return n>0?`wins ${Facts.points(n)}`:n===0?'is an even trade':`loses ${Facts.points(-n)}${t.seq[1]?', because '+t.seq[1].san+' takes back':''}`};
  function ask(){bar();found=[];picked=null;draw({last});
    if(step===0){say(`<p><b>Step 1: what is in danger?</b></p><p>You are ${me}. Tap each of your pieces that ${op} could win by taking it now. Pawns count too. If everything is safe, press Done.</p>`);
      S={raw(q){const p=game.get(q);if(!p||p.color!==game.turn()||p.type==='k')return;found=found.includes(q)?found.filter(x=>x!==q):[...found,q];draw({last,marks:Object.fromEntries(found.map(x=>[x,'pick']))})}};cont('Done',()=>{
        const want=loose.map(x=>x.sq),marks={};want.forEach(q=>marks[q]=found.includes(q)?'good':'miss');found.filter(q=>!want.includes(q)).forEach(q=>marks[q]='wrong');S={};draw({last,marks,arrows:loose.slice(0,4).map(x=>x.by.from+x.by.to)});
        const okay=want.length===found.length&&found.every(q=>want.includes(q));say(`<p><b>${okay?'Correct.':'Not quite.'}</b></p><p>${want.length?`In danger: ${loose.map(x=>`your ${NAME[x.piece]} on ${x.sq} (${op} wins ${Facts.points(x.net)} with ${esc(x.by.san)})`).join('; ')}.`:'Nothing of yours can be won by a simple capture.'} ${found.some(q=>!want.includes(q))?'A piece marked in red is safe, because taking it would not gain anything.':''}</p>`);cont('Next step: checks',()=>{step=1;ask()})});return}
    if(step===3)return decide();
    const set=step===1?chk:cap,what=step===1?'check':'capture';
    say(`<p><b>Step ${step+1}: find every ${what}</b></p><p>${step===1?(loose?'':'Your king is in check, so you start here. ')+'A check forces an answer, so look at these moves first. Play each one on the board. It goes back after you find it.':'Now play each capture you can make, even the bad ones. The teacher counts who comes out ahead.'}</p><p>${step===1?'When you think there are no more, press Done.':'Press Done when you have them all.'}</p>`);
    S={canMove:()=>true,onMove(a,t,pr='q'){const m=L.find(x=>x.from===a&&x.to===t);picked=null;draw({last});if(!m)return;if(!set.includes(m))return say(`<p class="bad">${esc(m.san)} is not a ${what}.</p><p>${found.length} found so far.</p>`);if(!found.includes(m))found.push(m);
      say(`<p><b>${esc(m.san)}</b> ${step===2?res(m)+'.':/#/.test(m.san)?'is checkmate!':'is a check.'}</p><p>Found so far: ${found.map(x=>esc(x.san)).join(', ')}.</p>`)}};
    cont('Done',()=>{const miss=set.filter(m=>!found.includes(m));S={};draw({last,arrows:miss.slice(0,6).map(m=>m.from+m.to)});
      say(`<p><b>${miss.length?`You found ${found.length} of ${set.length}.`:set.length?`You found all ${set.length}.`:`Correct, there is no ${what}.`}</b></p>`+(miss.length?`<p>Missed: ${miss.map(m=>esc(m.san)).join(', ')}.</p>`:'')+(step===2&&set.length?`<ul>${set.map(m=>`<li>${esc(m.san)} ${res(m)}</li>`).join('')}</ul><p>This count looks at one square only. A capture that seems to lose can still be right if something bigger follows.</p>`:''));
      cont(step===1?'Next step: captures':'Last step: decide',()=>{step++;ask()})})}
  function decide(){bar();$('acts').innerHTML='';say(`<p><b>Step 4: decide</b></p><p>For each good candidate, ask: what is ${op}'s best answer? Then what can I do? Play your choice.</p>`);
    S={canMove:()=>i<mv.length&&game.turn()===new Chess(fen).turn(),async onMove(a,t,pr='q'){const g=new Chess(game.fen()),v=g.move({from:a,to:t,promotion:pr});if(!v)return draw();
      if(v.from+v.to+(v.promotion||'')===mv[i]||g.in_checkmate()){const f=game.fen();game.move(v.san);i=g.in_checkmate()?mv.length:i+1;draw({last:[a,t]});const why=`<p><b>${esc(v.san)}</b></p><p>${Facts.explain(f,v.from+v.to+(v.promotion||'')).map(esc).join(' ')}</p>`;
        if(i>=mv.length)return end(why);say(why);later(()=>{const r=game.move(Facts.uci(mv[i]));i++;draw({last:[r.from,r.to]});say(why+`<p>${op} answers <b class="in">${esc(r.san)}</b>. What next?</p>`)},900);return}
      wrong++;const at=game.fen();draw();say(`<p class="bad">${esc(v.san)} has a problem.</p><p>Looking for ${op}'s best answer.</p>`);const r=await Engine.run(g.fen(),{ms:500});if(k!==tok||game.fen()!==at)return;const l=r&&r.lines[0];if(!l)return say('<p class="bad">That is not the best move. Try again.</p>');
      const seq=[],h=new Chess(g.fen());for(const u of l.pv.slice(0,3)){const x=h.move(Facts.uci(u));if(!x)break;seq.push(x.san)}
      draw({arrows:[l.pv[0].slice(0,4)]});say(`<p class="bad">${esc(v.san)} has a problem.</p><p>${op}'s best answer is <b class="in">${esc(seq[0])}</b>. ${esc(Facts.explain(g.fen(),l.pv[0])[0])}</p>${seq.length>1?`<p>The line could go ${seq.map(esc).join(', ')}. After that, ${lower(Facts.words(l))}.</p>`:''}<p>Try another candidate.</p>`);
      if(wrong>1){$('acts').innerHTML=btn('tell','Show the move');on('tell',()=>{draw({arrows:[mv[i].slice(0,4)]});say('<p>The arrow shows the best move. Play it, and see what each reply leads to.</p>')})}}}}
  function end(why){S={};step=4;bar();did('c');Look.party();const f=new Chess(fen).move(Facts.uci(mv[1])),kind=/[+#]/.test(f.san)?'a check, so it was in your list from step 2':f.captured?'a capture, so it was in your list from step 3':'a quiet move. It was not a check or a capture, so you find it by asking which move makes the biggest threat';
    say(why+`<p><b>Well worked out.</b> The key move was ${kind}.</p>`);cont('Next position',()=>calculate());const t=tagOf(P[4]);$('more').innerHTML=t.length?`<section><h2>The idea</h2><dl>${t.map(x=>`<dt>${TH[x][0]}</dt><dd>${TH[x][1]}</dd>`).join('')}</dl></section>`:''}
  ask()}

/* Count the captures: does taking on this square pay? */
function count(pool,all,k){
  $('idea').textContent='Many games are lost by miscounting trades. Pawn 1, knight 3, bishop 3, rook 5, queen 9. The side with the cheaper attackers usually wins the count.';
  let P,m,t;for(let n=0;n<400;n++){P=rnd(all);setPos(P);const c=game.moves({verbose:true}).filter(x=>x.captured&&!x.promotion&&!/[+#]/.test(x.san));if(!c.length)continue;const sq=rnd(c).to,opt=c.filter(x=>x.to===sq).sort((a,b)=>Facts.V[a.piece]-Facts.V[b.piece]);m=opt[0];t=Facts.take(new Chess(game.fen()),m);const g=new Chess(game.fen());g.move(m);const back=Facts.caps(g,sq).length;if(back&&(n>250||opt.length>1||t.net<0))break;m=null}
  if(!m)return;const me=Facts.side(m.color),fen=game.fen();draw({arrows:[m.from+m.to]});
  $('ctl').innerHTML=btn('flip','Flip')+btn('skip','New position');flipBtn();on('skip',()=>calculate());S={};
  say(`<p><b>${me} plays ${esc(m.san)}. Who gains?</b></p><p>Suppose both sides keep taking on ${m.to} only while it pays for them. Count the points without moving the pieces.</p>`);
  $('acts').innerHTML=btn('a1',me+' gains')+btn('a0','It is even')+btn('a-1',me+' loses points');
  for(const a of [1,0,-1])on('a'+a,()=>{const right=Math.sign(t.net)===a;did('c');let run=0,g=new Chess(fen);const rows=t.seq.map(x=>{run+=(x.color===m.color?1:-1)*Facts.V[x.captured];return `<li>${esc(x.san)}: ${Facts.side(x.color)} takes a ${NAME[x.captured]}, worth ${Facts.V[x.captured]}. ${me} is now ${run===0?'level':run>0?run+' ahead':-run+' behind'}.</li>`});
    const h=new Chess(fen);t.seq.forEach(x=>h.move(x));const stop=Facts.caps(h,m.to)[0];
    say(`<p><b>${right?'Correct.':'Not this time.'}</b> ${t.net>0?`${me} gains ${Facts.points(t.net)}.`:t.net?`${me} loses ${Facts.points(-t.net)}.`:'The trade is even.'}</p><ol>${rows.join('')}</ol>${stop?`<p>${Facts.side(h.turn())} could still take with the ${NAME[stop.piece]}, but that would cost more than it gains, so the captures stop.</p>`:''}<p>This counts one square only. In a real game, also check what else each move attacks.</p>`);
    $('acts').innerHTML=btn('pl','Play the captures')+btn('nx','Next position','go');on('nx',()=>calculate());on('pl',()=>run2(fen,t.seq.map(x=>x.san)))})}
function run2(fen,sans){clearTimeout(timer);game=new Chess(fen);draw({last:null});let i=0;const f=()=>{if(i>=sans.length)return;const v=game.move(sans[i++]);draw({last:[v.from,v.to]});later(f,1000)};later(f,600)}

/* See ahead: follow a line in your head */
function see(pool,all,k){
  $('idea').textContent='Seeing the board after a few moves is the core of calculation. Follow the line in your head. The pieces stay where they are until you answer.';
  const n=Math.max(2,Math.min(7,U.see)),P=rnd(all.filter(p=>p[2].split(' ').length>=Math.min(n,6)));clearTimeout(timer);
  game=new Chess(P[1]);flip=game.turn()==='b';picked=null;draw({last:null});const fen=game.fen(),us=P[2].split(' ').slice(0,n),g=new Chess(fen),vs=us.map(u=>g.move(Facts.uci(u))),label=p=>p?`a ${p.color==='w'?'white':'black'} ${NAME[p.type]}`:'nothing';
  const first=game.turn()==='w'?1:0;let no=+fen.split(' ')[5];const text=vs.map((v,i)=>{const w=v.color==='w',s=(w?no+'. ':i===0?no+'... ':'')+v.san.replace(/[+#]/g,'');if(!w)no++;return s}).join(' ');
  let q,opts,ans;const mat=Facts.material(g)-Facts.material(new Chess(fen)),kind=Math.random();
  if(kind<.65||(kind>=.85&&!vs.some(v=>v.captured))){const sqs=[...new Set(vs.flatMap(v=>[v.from,v.to]))],sq=rnd(sqs);ans=label(g.get(sq));q=`What stands on ${sq} at the end?`;const pool2=new Set([ans,'nothing',label(new Chess(fen).get(sq)),...vs.map(v=>label({color:v.color,type:v.piece})),'a white pawn','a black pawn','a white rook','a black knight']);opts=[ans,...[...pool2].filter(x=>x!==ans).slice(0,3)].sort()}
  else if(kind<.85){q=`Is the ${Facts.side(g.turn()).toLowerCase()} king in check at the end?`;ans=g.in_check()?'Yes':'No';opts=['Yes','No']}
  else{q='Who gained material during these moves?';ans=mat>0?'White':mat<0?'Black':'Nobody';opts=['White','Black','Nobody']}
  $('ctl').innerHTML=btn('flip','Flip')+btn('skip','New position');flipBtn();on('skip',()=>calculate());S={};
  say(`<p>Follow ${us.length} moves in your head:</p><p><b class="line">${esc(text)}</b></p><p><b class="in">${q}</b></p>`);
  $('acts').innerHTML=opts.map((o,i)=>btn('o'+i,o)).join('');
  opts.forEach((o,i)=>on('o'+i,()=>{const ok=o===ans;did('c');U.see=Math.max(2,Math.min(7,U.see+(ok?.34:-.5)));saveU();
    say(`<p><b>${ok?'Correct.':'Not quite.'}</b> The answer is ${ans.toLowerCase()==='nobody'||ans.length<4?ans.toLowerCase():ans}.</p><p>${ok?'Lines get longer as you improve.':'Watch the line, then try saying each new square out loud before you picture the next move.'}</p>`);
    run2(fen,vs.map(v=>v.san));$('acts').innerHTML=btn('pl','Watch it again')+btn('nx','Next line','go');on('pl',()=>run2(fen,vs.map(v=>v.san)));on('nx',()=>calculate())}))}

/* ---------- openings library ---------- */
let LB={h:['e4'],q:'',f:''};
const FM=[['','All first moves'],['e4 e5','1.e4 e5'],['e4 c5','1.e4 c5 Sicilian'],['e4 e6','1.e4 e6 French'],['e4 c6','1.e4 c6 Caro-Kann'],['e4 *','1.e4, other replies'],['d4 d5','1.d4 d5'],['d4 Nf6','1.d4 Nf6'],['d4 *','1.d4, other replies'],['*','Other first moves']];
const pre=(a,b)=>a===b||a.startsWith(b+' ');
const fm=(s,f)=>!f||(f==='*'?!/^(e4|d4)( |$)/.test(s):f==='e4 *'?/^e4/.test(s)&&!/^e4 (e5|c5|e6|c6)( |$)/.test(s):f==='d4 *'?/^d4/.test(s)&&!/^d4 (d5|Nf6)( |$)/.test(s):pre(s,f));
const pgn=a=>a.map((s,i)=>(i%2?'':i/2+1+'.')+s).join(' ');
const keyOf=g=>g.fen().split(' ').slice(0,2).join(' ');
function bookName(sans,fen0){if(!data.book)return null;const g=fen0?new Chess(fen0):new Chess();let n=null;for(const s of sans){g.move(s);const b=data.book.get(keyOf(g));if(b)n=b}return n}
async function book(){const a=await load('openings');if(a&&!data.book){data.book=new Map();for(const x of a)if(!data.book.has(x[3]))data.book.set(x[3],x)}return a}
const evWord=e=>{const l=typeof e==='string'?{mate:+e.slice(1),cp:null}:{mate:null,cp:e};return typeof e==='string'?(l.mate===0?'This line ends in checkmate':Facts.words(l)):`${Facts.words(l)} (${Facts.num(l)})`};
async function library(){
  const k=tok;cur=null;flip=false;$('title').textContent='Openings library';$('meta').textContent='';$('idea').textContent='';$('acts').innerHTML='';$('moves').innerHTML='';$('more').innerHTML='';$('opts').innerHTML='';$('ctl').innerHTML='';
  if(!data.book)say('<p>Loading 3,865 opening lines.</p>');const all=await book();if(k!==tok)return;if(!all)return failed();
  $('ctl').innerHTML=btn('first','Start')+btn('prev','Back')+btn('en','Ask the engine')+btn('flip','Flip');flipBtn();
  const go=h=>{LB.h=h;show()};on('first',()=>go([]));on('prev',()=>go(LB.h.slice(0,-1)));on('en',()=>openEngine({sans:LB.h}));
  $('more').innerHTML=`<section><h2>Find an opening</h2><div class="two"><div><label for="lq">Name, code or moves</label><input id="lq" type="search" placeholder="Najdorf, C50 or 1.e4 c5" autocomplete="off"></div><div><label for="lf">First moves</label><select id="lf">${FM.map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select></div></div><p class="meta" id="lc"></p><div id="lr"></div></section>`;
  $('lq').value=LB.q;$('lf').value=LB.f;$('lq').oninput=e=>{LB.q=e.target.value;results()};$('lf').onchange=e=>{LB.f=e.target.value;results()};
  let lim=40;const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g,'');
  function results(more){lim=more?lim+80:40;const raw=LB.q.trim(),q=norm(raw).split(/\s+/).filter(Boolean),mvs=raw.replace(/\d+\.+/g,' ').trim().replace(/\s+/g,' ');const isM=/^([a-h][1-8]|[NBRQK][a-h1-8x]*|O-O|[a-h]x)/.test(mvs)&&mvs&&!/^[A-E]\d\d$/i.test(mvs);
    const r=all.filter(x=>fm(x[2],LB.f)&&(!raw||(isM&&pre(x[2],mvs))||q.every(w=>norm(x[1]).includes(w)||x[0].toLowerCase()===w)));
    $('lc').textContent=r.length+(r.length===1?' line':' lines');$('lr').innerHTML=r.slice(0,lim).map(x=>`<button class="hit" data-m="${esc(x[2])}"><b>${esc(x[1])}</b><span>${x[0]} · ${esc(pgn(x[2].split(' ')))}</span></button>`).join('')+(r.length>lim?btn('lm','Show more'):'')||'<p>No opening matches. Try part of the name, such as Sicilian.</p>';on('lm',()=>results(1))}
  $('lr').onclick=e=>{const b=e.target.closest('.hit');if(b){go(b.dataset.m.split(' '));$('board').scrollIntoView({block:'nearest'})}};
  function show(){picked=null;game=new Chess();LB.h.forEach(s=>game.move(s));draw({last:lastOf()});const h=LB.h.join(' '),x=bookName(LB.h),here=data.book.get(keyOf(game));
    $('meta').textContent=x?x[0]:'';$('title').textContent=x?x[1]:LB.h.length?'Unnamed position':'Openings library';
    const n=new Map();for(const y of all)if(!h||y[2].startsWith(h+' ')){const r=y[2].slice(h?h.length+1:0).split(' ')[0];n.set(r,(n.get(r)||0)+1)}
    const c=[...n].sort((a,b)=>b[1]-a[1]);
    say(LB.h.length?`<p>${here?evWord(here[4])+', according to a quick engine check.':x?'You have moved past the last named position. The name above is the last one that fits.':'This position has no name in the library.'}</p>`:'<p>Play a move on the board, pick one below, or search by name.</p>');
    $('acts').innerHTML=(c.length?`<p class="meta full">Named moves from here, with the number of lines behind each</p>`+c.slice(0,14).map(([m,z])=>`<button class="btn" data-n="${esc(m)}">${esc(m)} <small>${z}</small></button>`).join(''):'')+(LB.h.length>1?btn('pw','Play on as White')+btn('pb','Play on as Black'):'');
    $('acts').onclick=e=>{const b=e.target.closest('[data-n]');if(b)go([...LB.h,b.dataset.n])};
    for(const [i,s] of [['pw','w'],['pb','b']])on(i,()=>{pending={seq:[...LB.h],side:s,name:x?x[1]:'your line'};location.hash='play'});
    $('idea').textContent='';movesHtml(LB.h,LB.h.length,LB.h.length,i=>go(LB.h.slice(0,i)));$('prev').disabled=$('first').disabled=!LB.h.length}
  S={canMove:()=>true,onMove(a,t,pr='q'){const v=game.move({from:a,to:t,promotion:pr});if(v)go([...LB.h,v.san]);else draw()},key:d=>{if(d<0&&LB.h.length)go(LB.h.slice(0,-1))}};
  results();show()}

/* ---------- engine: best moves for any position, and game review ---------- */
let A={fen:null,sans:[],at:0,hide:false,rev:null,side:''};
function openEngine({fen=null,sans=[],uci=null,review=false,side=''}){const g=fen?new Chess(fen):new Chess();if(uci)uci.forEach(u=>g.move(Facts.uci(u)));else sans.forEach(s=>g.move(s));const h=g.history();A={...A,fen,sans:h,at:uci?Math.min(1,h.length):h.length,rev:null,go:review,side};location.hash==='#engine'?route():location.hash='engine'}
const evs=l=>{const w=Facts.win(l);$('ebar').firstElementChild.style.height=w+'%';$('ebar').classList.toggle('flip',flip);$('ebar').setAttribute('aria-label',Facts.words(l));$('ebar').lastElementChild.textContent=Facts.num(l)};
function lineSan(fen,pv,n){const g=new Chess(fen),o=[];let no=+fen.split(' ')[5]||1;for(const u of pv.slice(0,n)){const w=g.turn()==='w',v=g.move(Facts.uci(u));if(!v)break;o.push((w?no+'.':o.length?'':no+'...')+v.san);if(!w)no++}return o}
function engine(){
  const k=tok;cur=null;$('title').textContent='Engine';$('meta').textContent='';$('idea').textContent='';$('acts').innerHTML='';$('more').innerHTML='';
  $('opts').innerHTML=`<div class="row"><a class="btn" href="#games">My games</a>${btn('ld','Paste a game')}${btn('su','Set up a position')}${btn('hd',A.hide?'Show answers':'Let me think first','',`aria-pressed="${A.hide}"`)}</div><div id="box"></div>`;
  $('ctl').innerHTML=btn('first','Start')+btn('prev','Back')+btn('next','Next','go')+btn('flip','Flip');flipBtn();
  $('ebar').hidden=false;if(!A.fen&&!A.sans.length)flip=false;if(A.side){flip=A.side==='b';A.side=''}
  const go=i=>{A.at=Math.max(0,Math.min(A.sans.length,i));show()};on('first',()=>go(0));on('prev',()=>go(A.at-1));on('next',()=>go(A.at+1));
  on('hd',()=>{A.hide=!A.hide;engine()});
  on('ld',()=>{const b=$('box');if(b.dataset.o==='l'){b.innerHTML='';b.dataset.o='';return}b.dataset.o='l';b.innerHTML=`<label for="pg">Paste a game (PGN) or one position (FEN)</label><textarea id="pg" rows="5" placeholder="1. e4 e5 2. Nf3 Nc6"></textarea><p class="meta">On Chess.com and Lichess, open a finished game and use Share or Export to copy its PGN.</p><div class="row">${btn('lg','Load','go')}</div><p id="le" class="bad"></p>`;
    on('lg',()=>{const t=$('pg').value.trim(),f=t.replace(/\s+/g,' ');if(/^([rnbqkpRNBQKP1-8]+\/){7}/.test(f)){const F=fixFen(f);if(!F)return $('le').textContent='That position is not valid. Check that you copied the whole FEN.';return openEngine({fen:F})}
      const r=readPgn(t);if(r.err)return $('le').textContent=r.err;openEngine({fen:r.fen,sans:r.sans,review:true})})});
  on('su',setup);
  async function show(){
    picked=null;game=A.fen?new Chess(A.fen):new Chess();A.sans.slice(0,A.at).forEach(s=>game.move(s));const fen=game.fen(),v=lastOf(),bn=bookName(A.sans.slice(0,A.at),A.fen);$('meta').textContent=[bn&&bn[1],Facts.side(game.turn())+' to move'].filter(Boolean).join(' · ');
    const R=A.rev;movesHtml(A.sans.map((s,i)=>s+(R&&R.tag[i]||'')),A.sans.length,A.at,go,A.fen);$('prev').disabled=$('first').disabled=!A.at;$('next').disabled=A.at===A.sans.length;
    const mine=()=>k===tok&&game.fen()===fen;
    draw({last:v});
    $('acts').innerHTML=(A.sans.length>3&&!R&&!A.busy?btn('rv','Review this game','go'):'')+(game.game_over()?'':btn('tt','Try moves here')+btn('py','Play from here'));on('tt',()=>openTeach(fen,v?game.history({verbose:true}).pop():null));on('rv',review);on('py',()=>{pending={seq:A.sans.slice(0,A.at),fen:A.fen,side:game.turn(),name:'your position'};location.hash='play'});
    if(game.game_over()){Engine.stop();const w=game.in_checkmate()?`Checkmate. ${Facts.side(Facts.other(game.turn()))} wins.`:game.in_stalemate()?'Stalemate. The game is a draw.':'The game is a draw.';evs(game.in_checkmate()?{mate:game.turn()==='w'?-1:1,cp:null}:{mate:null,cp:0});return say(`<p><b>${w}</b></p>`)}
    if(A.busy)return;
    const note=R&&A.at&&R.note[A.at-1]?R.note[A.at-1]:'';
    let last=0;const paint=(ls,done)=>{if(!mine())return;const now=performance.now();if(!done&&now-last<250)return;last=now;evs(ls[0]);
      if(A.hide){say(note+`<p><b>${Facts.words(ls[0])}.</b></p><p>Find your own move first. Write down two candidates, then press Show answers.</p>`);return}
      const u=ls[0].pv[0];if(!picked)draw({last:v,arrows:[u.slice(0,4)]});
      say(note+`<p><b>${esc(lineSan(fen,[u],1)[0]||'')}</b> looks best. ${Facts.words(ls[0])}.</p><p>${Facts.explain(fen,u).map(esc).join(' ')}</p><div class="lines">${ls.slice(0,3).map(l=>`<button data-u="${l.pv[0]}"><b>${Facts.num(l)}</b><span>${lineSan(fen,l.pv,7).map(esc).join(' ')}</span></button>`).join('')}</div><p class="meta">Plus means White is ahead, minus means Black. 1.0 is about one pawn. Looked ${ls[0].depth} half-moves ahead${done?'':', still thinking'}.</p>`)};
    say(note+'<p>The engine is thinking.</p>');
    const r=await Engine.run(fen,{ms:2500,pv:3,info:l=>paint(l)});if(!mine())return;if(r&&r.lines.length)paint(r.lines,true);else if(!await Engine.start()&&mine())say('<p class="bad">The engine could not start in this browser.</p><p>The rest of the app still works.</p>')}
  $('say').onclick=e=>{const b=e.target.closest('[data-u]');if(b&&view==='engine')play(Facts.uci(b.dataset.u))};
  function play(m){const v=game.move(m);if(!v)return draw();if(A.sans[A.at]!==v.san){A.sans=[...A.sans.slice(0,A.at),v.san];A.rev=null;$('more').innerHTML=''}A.at++;show()}
  async function review(){
    A.busy=true;A.go=false;const g=A.fen?new Chess(A.fen):new Chess(),F=[g.fen()];A.sans.forEach(s=>{g.move(s);F.push(g.fen())});$('acts').innerHTML='';
    const E=[];for(let i=0;i<F.length;i++){if(k!==tok){A.busy=false;return}say(`<p><b>Reviewing your game</b></p><p>Position ${i+1} of ${F.length}</p><progress max="${F.length}" value="${i}"></progress><p class="meta">You can leave this page to stop the review.</p>`);const h=new Chess(F[i]);
      if(h.game_over()){E.push({cp:h.in_checkmate()?null:0,mate:h.in_checkmate()?(h.turn()==='w'?-1:1):null,pv:[]});continue}
      const r=await Engine.run(F[i],{ms:220});if(!r||!r.lines[0]){A.busy=false;if(k===tok)say('<p class="bad">The review stopped because the engine did not answer.</p>');return}E.push(r.lines[0])}
    A.busy=false;if(k!==tok)return;
    const tag=[],note=[],key=[],N={w:{b:0,m:0,i:0},b:{b:0,m:0,i:0}};
    A.sans.forEach((s,i)=>{const c=F[i].split(' ')[1],a=Facts.win(E[i]),b=Facts.win(E[i+1]),d=c==='w'?a-b:b-a,u=E[i].pv[0],h=new Chess(F[i]),pl=h.move(s),same=u&&pl.from+pl.to===u.slice(0,4);let t='';if(!same&&d>=20){t='??';N[c].b++}else if(!same&&d>=11){t='?';N[c].m++}else if(!same&&d>=6){t='?!';N[c].i++}tag[i]=t;
      if(t){const bs=lineSan(F[i],[u],1)[0],rep=E[i+1].pv[0];const w={'??':'a blunder','?':'a mistake','?!':'an inaccuracy'}[t];
        note[i]=`<p class="bad">${esc(s)} was ${w}.</p><p>Before: ${lower(Facts.words(E[i]))}. After: ${lower(Facts.words(E[i+1]))}.${rep?` The problem is ${esc(lineSan(F[i+1],[rep],1)[0])}. ${esc(Facts.explain(F[i+1],rep)[0])}`:''}</p><p>Better was <b class="in">${esc(bs)}</b>. ${Facts.explain(F[i],u).slice(0,2).map(esc).join(' ')}</p>`;if(t!=='?!')key.push({i,d,s,t,c,bs})}});
    A.rev={tag,note,E,key,N};did('g');A.at=key[0]?key[0].i+1:A.sans.length;report();show()}
  function report(){const R=A.rev;if(!R)return;const W=100/Math.max(1,R.E.length-1),pt=R.E.map((l,i)=>(i*W).toFixed(2)+','+(100-Facts.win(l)).toFixed(1)).join(' ');
    const row=c=>`<tr><th scope="row">${Facts.side(c)}</th><td>${R.N[c].b}</td><td>${R.N[c].m}</td><td>${R.N[c].i}</td></tr>`;
    $('more').innerHTML=`<section><h2>Who was winning</h2><svg class="graph" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Chance of winning over the game. The light area is White."><polygon points="0,100 ${pt} 100,100"/><line x1="0" y1="50" x2="100" y2="50"/></svg><p class="meta">The light area is White's chance of winning, from the first move on the left to the last on the right.</p></section>
    <section><h2>Moves that cost the most</h2><table><thead><tr><th></th><th>Blunders</th><th>Mistakes</th><th>Inaccuracies</th></tr></thead><tbody>${row('w')+row('b')}</tbody></table>${R.key.length?`<div class="lines">${[...R.key].sort((a,b)=>b.d-a.d).slice(0,8).sort((a,b)=>a.i-b.i).map(x=>`<button data-j="${x.i}"><b>${Math.floor(x.i/2)+1}${x.c==='w'?'.':'...'}${esc(x.s)}${x.t}</b><span>Better was ${esc(x.bs)}</span></button>`).join('')}</div>`:'<p>No big mistakes on either side.</p>'}<p class="meta">The review looks at each move for a moment, so treat small differences as a guide. Pick a move above, then press Back to find the better one yourself.</p></section>`;
    $('more').onclick=e=>{const b=e.target.closest('[data-j]');if(b)go(+b.dataset.j+1)}}
  function setup(){const forT=A.setup;A.setup=false;Engine.stop();$('ebar').hidden=true;$('ctl').innerHTML='';$('meta').textContent='';$('box').innerHTML='';let pc='P',turn=game.turn();const g=new Chess(game.fen()),SP=['K','Q','R','B','N','P'];game=g;const cells=[...SP,...SP.map(x=>x.toLowerCase()),'x'];
    const pal=()=>{$('acts').innerHTML=`<div class="pal">${cells.map(c=>`<button data-c="${c}" aria-pressed="${pc===c}" aria-label="${c==='x'?'Remove a piece':(c<'a'?'White ':'Black ')+NAME[c.toLowerCase()]}">${c==='x'?'Clear':`<svg viewBox="0 0 45 45">${PIECES[c]}</svg>`}</button>`).join('')}</div><div class="row">${btn('wt','White to move','',`aria-pressed="${turn==='w'}"`)}${btn('bt','Black to move','',`aria-pressed="${turn==='b'}"`)}${btn('em','Empty board')}${btn('st','Starting position')}${btn('ok',forT?'Use this position':'Analyse','go')}</div><p class="bad" id="se"></p>`;
      $('acts').onclick=e=>{const b=e.target.closest('[data-c]');if(b){pc=b.dataset.c;pal()}};on('wt',()=>{turn='w';pal()});on('bt',()=>{turn='b';pal()});on('em',()=>{g.clear();draw({})});on('st',()=>{g.reset();turn='w';pal();draw({})});
      on('ok',()=>{const f=fixFen(g.fen().split(' ')[0]+' '+turn);if(!f)return $('se').textContent='This position is not possible. Each side needs one king, no pawns on the first or last row, and the side that just moved can\'t be in check.';S={};if(forT){openTeach(f);return}openEngine({fen:f})})};
    picked=null;draw({});$('moves').innerHTML='';$('more').innerHTML='';say('<p><b>Set up a position</b></p><p>Choose a piece below, then tap the squares where it belongs. Tap a piece on the board again to remove it.</p>');pal();
    S={raw(q){const p=g.get(q);if(pc==='x'||p&&p.type===pc.toLowerCase()&&p.color===(pc<'a'?'w':'b'))g.remove(q);else{g.remove(q);if(!g.put({type:pc.toLowerCase(),color:pc<'a'?'w':'b'},q))$('se').textContent='Each side has only one king. Remove the other one first.'}draw({})}}}
  S={canMove:()=>!A.busy,onMove(a,t,pr='q'){play({from:a,to:t,promotion:pr})},key:d=>{if(!A.busy)go(A.at+d)}};
  if(A.rev)report();book().then(()=>{if(k===tok&&!A.busy&&view==='engine'){const bn=bookName(A.sans.slice(0,A.at),A.fen);if(bn)$('meta').textContent=bn[1]+' · '+Facts.side(game.turn())+' to move'}});
  if(A.setup)setup();else if(A.go&&A.sans.length)review();else show()}
function fixFen(f){const p=f.split(' '),b=p[0],r=b.split('/');if(r.length!==8)return null;if((b.match(/K/g)||[]).length!==1||(b.match(/k/g)||[]).length!==1||/p/i.test(r[0]+r[7]))return null;const at=(q)=>{const row=r[8-q[1]];let i=0;for(const c of row){if(+c)i+=+c;else{if(i===F.indexOf(q[0]))return c;i++}}return ''};
  let c=p[2]&&/^[KQkq]+$/.test(p[2])?p[2]:p.length<3?'KQkq':'';c=[...'KQkq'].filter(x=>c.includes(x)&&(x<'a'?at('e1')==='K'&&at(x==='K'?'h1':'a1')==='R':at('e8')==='k'&&at(x==='k'?'h8':'a8')==='r')).join('')||'-';
  const o=[b,p[1]==='b'?'b':'w',c,/^[a-h][36]$/.test(p[3])?p[3]:'-',/^\d+$/.test(p[4])?p[4]:0,/^[1-9]\d*$/.test(p[5])?p[5]:1].join(' ');if(!new Chess().validate_fen(o).valid)return null;const g=new Chess(o);if(new Chess(Facts.flip(o)).in_check())return null;return g.moves().length||g.in_check()||g.in_stalemate()?o:null}
function readPgn(t,max=999){if(!t)return{err:'Paste a game first.'};const fm=t.match(/\[FEN\s+"([^"]+)"\]/),fen=fm?fixFen(fm[1]):null;if(fm&&!fen)return{err:'The starting position in this game is not valid.'};
  let b=t.replace(/^\s*\[[^\]]*\]\s*$/gm,' ').replace(/\{[^}]*\}/g,' ').replace(/;[^\n]*/g,' ');while(/\([^()]*\)/.test(b))b=b.replace(/\([^()]*\)/g,' ');
  const g=fen?new Chess(fen):new Chess();for(const w of b.replace(/\$\d+/g,' ').replace(/\d+\.+/g,' ').split(/\s+/)){if(g.history().length>=max)break;if(!w||/^(1-0|0-1|1\/2-1\/2|\*|½-½)$/.test(w)||/^[!?]+$/.test(w))continue;const s=w.replace(/0/g,'O').replace(/[!?]+$/,'').replace(/e\.p\.$/,'');if(!g.move(/^O/.test(s)?s:w.replace(/[!?]+$/,''),{sloppy:true}))return{err:`Could not read "${w.slice(0,12)}" after ${g.history().length} half-moves. Check the game text.`}}
  return g.history().length?{fen,sans:g.history()}:{err:'No moves were found in that text.'}}
/* ---------- my games: import from Lichess and Chess.com ---------- */
let MG={site:'lichess',user:'',games:[]};
try{MG={...MG,...JSON.parse(localStorage.getItem('chess-mine')||'{}')}}catch{}
if(!Array.isArray(MG.games)||typeof MG.user!=='string'||!['lichess','chesscom'].includes(MG.site))MG={site:'lichess',user:'',games:[]};MG.games=MG.games.filter(g=>g&&typeof g.p==='string'&&typeof g.w==='string'&&typeof g.b==='string'&&typeof g.o==='string');
const saveMG=()=>{try{localStorage.setItem('chess-mine',JSON.stringify(MG))}catch{}};
const SITE={lichess:'Lichess',chesscom:'Chess.com'};
Sync.use({get MG(){return MG},saveMG:()=>saveMG(),SITE,splitGames:t=>splitGames(t),tagIn:(t,n)=>tagIn(t,n),readPgn:(t,m)=>readPgn(t,m),bookName:x=>bookName(x),wait:n=>wait(n),esc:x=>esc(x),book:()=>book(),synced:()=>S.synced?.()});
const tagIn=(t,n)=>(t.match(new RegExp('\\['+n+'\\s+"([^"]*)"'))||[])[1]||'';
function splitGames(t){return t.replace(/\r/g,'').split(/\n\s*(?=\[Event\s)/).map(x=>x.trim()).filter(x=>/\d\.|\[Event/.test(x))}
function games(){
  const k=tok;cur=null;Engine.stop();flip=false;game=new Chess();picked=null;draw({});
  $('title').textContent='My games';$('meta').textContent='';$('idea').textContent='Bring in games you played on Lichess or Chess.com, then let the engine show you the moves that mattered.';
  $('acts').innerHTML='';$('moves').innerHTML='';$('ctl').innerHTML='';$('more').innerHTML='';
  const d=new Date(),ms=[0,1,2,3,4,5].map(i=>{const x=new Date(d.getFullYear(),d.getMonth()-i,1);return[x.getFullYear()+'/'+String(x.getMonth()+1).padStart(2,'0'),x.toLocaleDateString('en',{month:'long',year:'numeric'})]});
  $('opts').innerHTML=`<div class="two"><div><label for="gs">Site</label><select id="gs"><option value="lichess">Lichess</option><option value="chesscom">Chess.com</option></select></div><div><label for="gu">Your username there</label><input id="gu" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40"></div><div id="gmw"><label for="gm">Month</label><select id="gm">${ms.map(m=>`<option value="${m[0]}">${m[1]}</option>`).join('')}</select></div></div><div class="row">${btn('gg','Get my games','go')}</div>`;
  $('gs').value=MG.site;$('gu').value=MG.user;const sync=()=>$('gmw').hidden=$('gs').value!=='chesscom';sync();$('gs').onchange=sync;$('gu').onkeydown=e=>{if(e.key==='Enter')$('gg').click()};
  say('<p>No password is needed. Finished games are public on both sites, so your username is enough. It is sent only to the site you pick.</p>');
  on('gg',async()=>{const site=$('gs').value,user=$('gu').value.trim();if(!/^[\w-]{2,40}$/.test(user))return say('<p class="bad">Enter your username first.</p><p>Use letters, numbers, - and _ only.</p>');
    MG.site=site;MG.user=user;saveMG();const url=Sync.url(site,user,site==='lichess'?0:$('gm').value),own=Sync.OWN;
    say(`<p>Asking ${SITE[site]} for your games.</p>`);const {t,st}=await Sync.get(url,()=>k===tok);
    if(k!==tok)return;if(t.trim())return add(t,site,own);if(st===404)return say(`<p class="bad">${SITE[site]} has no games for that name${site==='chesscom'?' in that month':''}.</p><p>Check the spelling.</p>`);if(st===429)return say(`<p class="bad">${SITE[site]} asks us to wait.</p><p>Try again in a minute.</p>`);if(st===200)return say('<p>No finished games were found.</p>');
    say(`<p><b>${own?SITE[site]+' did not answer':'Two quick steps'}</b></p><p>${own?'Try again in a minute, or fetch the file yourself and hand it over.':`This page is not allowed to contact ${SITE[site]} by itself, so you fetch the file and hand it over.`}</p><ol><li><a href="${esc(url)}" target="_blank" rel="noopener">Get my games from ${SITE[site]}</a>. Your browser saves a file, or shows the games as text.</li><li>Choose that file below, or copy the text and paste it.</li></ol>`);$('gf')?.scrollIntoView({block:'nearest'})});
  function add(t,site='',link){const r=Sync.add(t,site,MG.user);
    if(!r.read)return say('<p class="bad">No games could be read from that.</p><p>Use a PGN file or PGN text. Chess960 and other variants are not supported.</p>');
    if(link)Sync.link(site,MG.user);say(`<p><b>${r.fresh?`${r.fresh} ${r.fresh===1?'game':'games'} added.`:'You already have these games.'}</b>${r.fresh&&r.same?` ${r.same} ${r.same===1?'was':'were'} already here.`:''}${r.odd?` ${r.odd} skipped because they are variants or could not be read.`:''}</p>${link?`<p>Your ${SITE[site]} account is linked. From now on, new games come in when you open the app.</p>`:''}<p>Pick one below to review it, or let <a href="#coach">your coach</a> look for mistakes you repeat.</p>`);list()}
  const res=g=>g.r==='1/2-1/2'?'Draw':!g.me?g.r:(g.r==='1-0')===(g.me==='w')&&g.r!=='*'?'Won':g.r==='*'?'Unfinished':'Lost';
  let all=false;
  function list(){const G2=MG.games,mine=G2.filter(g=>g.me&&g.r!=='*'),by={};for(const g of mine){const n=(g.me==='w'?'White: ':'Black: ')+(g.o.split(':')[0]||'Other'),x=by[n]||={n,t:0,s:0,w:0,l:0};x.t++;const r=res(g);if(r==='Won'){x.w++;x.s++}else if(r==='Draw')x.s+=.5;else x.l++}
    const top=Object.values(by).filter(x=>x.t>1).sort((a,b)=>b.t-a.t).slice(0,8);
    $('more').innerHTML=`<div id="accs"></div><section><h2>Add games from a file or text</h2><div class="two"><div><label for="gf">PGN file</label><input type="file" id="gf" accept=".pgn,.txt,text/plain,application/x-chess-pgn"></div><div><label for="gt">Or paste PGN text</label><textarea id="gt" rows="2"></textarea></div></div><div class="row">${btn('ga','Add pasted games')}</div></section>`+(top.length?`<section><h2>Your results by opening</h2><table><thead><tr><th>Opening</th><th>Games</th><th>Won</th><th>Lost</th></tr></thead><tbody>${top.map(x=>`<tr><td>${esc(x.n)}</td><td>${x.t}</td><td>${x.w}</td><td>${x.l}</td></tr>`).join('')}</tbody></table><p class="meta">With only a few games per opening, these numbers can change a lot.</p></section>`:'')+(G2.length?`<section><h2>Games</h2>${G2.slice(0,all?999:30).map((g,i)=>`<button class="hit" data-g="${i}"><b>${esc(g.w)} – ${esc(g.b)}</b><span>${[res(g),g.d,g.o].filter(Boolean).map(esc).join(' · ')}</span></button>`).join('')}${!all&&G2.length>30?btn('gA',`Show all ${G2.length} games`):''}${btn('gc','Remove these games, my username and the coach\'s notes')}</section>`:'');
    Sync.paint();on('gA',()=>{all=true;list()});$('gf').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>15e6)return say('<p class="bad">That file is very large.</p><p>Choose a shorter period.</p>');add(await f.text())};on('ga',()=>{const t=$('gt').value.trim();if(t)add(t)});on('gc',()=>{Coach.clear();bump('coach');Sync.forget();MG.games=[];MG.user='';$('gu').value='';saveMG();list();say('<p>Removed from this browser.</p>')})}
  $('more').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=MG.games[+b.dataset.g],r=readPgn((g.f?`[FEN "${g.f}"]\n`:'')+g.p.replace(/\[FEN[^\]]*\]/,''));if(r.err)return say(`<p class="bad">${esc(r.err)}</p>`);openEngine({fen:r.fen,sans:r.sans,review:true,side:g.me||'w'})};
  S={synced(){if(!$('gt')?.value)list()}};Sync.seen();book().then(()=>{if(k===tok)S.synced?.()});list()}

/* ---------- try a move: play any move and learn why it is good or bad ---------- */
let J={src:'game',fen:null,last:null};
const SRC={game:'Normal game positions',tactic:'Positions with one strong move',opening:'Opening positions',mine:'My own mistakes',own:'A position I choose'};
const openTeach=(fen,last=null)=>{J={src:'own',fen,last};location.hash==='#teach'?route():location.hash='teach'};
function teach(){
  const k=tok;cur=null;Engine.stop();for(const i of ['acts','moves','ctl','more','say'])$(i).innerHTML='';
  $('title').textContent='Try a move';$('meta').textContent='';$('idea').textContent='Play any move you like. The teacher tells you how good it is, and why.';
  if(J.src==='mine'&&!Coach.data.m.length)J={src:'game',fen:null,last:null};
  $('opts').innerHTML=`<label for="ts">Kind of position</label><select id="ts">${Object.entries(SRC).filter(([a])=>a!=='mine'||Coach.data.m.length).map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select><div id="box"></div>`;
  $('ts').value=J.src;$('ts').onchange=e=>{J={src:e.target.value,fen:null,last:null};route()};
  let fen,me,op,L,root,tried=[],busy=false,hints=0,counted=false,R=null;
  const ok=()=>k===tok,here=f=>ok()&&fen===f,lineText=(f,us)=>lineSan(f,us,us.length).map(esc).join(' '),sans=us=>{const g=new Chess(fen);return us.map(u=>g.move(Facts.uci(u)).san)};
  const ps=a=>a.map(t=>`<p>${esc(t)}</p>`).join('');
  async function pick(){
    if(J.src==='mine'){const m=rnd(Coach.data.m);return{fen:m.f,last:null}}
    if(J.src==='opening'){const a=await book();if(!a)return null;const c=a.filter(x=>typeof x[4]==='number'&&Math.abs(x[4])<90&&(n=>n>5&&n<16)(x[2].split(' ').length)),x=rnd(c),g=new Chess();let v;for(const s of x[2].split(' '))v=g.move(s);return{fen:g.fen(),last:v,name:x[1]}}
    const all=await load('puzzles');if(!all)return null;const t=Math.max(500,Math.min(1900,U.r)),near=a=>{const c=a.filter(p=>Math.abs(p[3]-t)<350);return rnd(c.length>20?c:a)};
    if(J.src==='tactic'){const p=near(all.filter(p=>!p[4].includes('mateIn1'))),g=new Chess(p[1]),v=g.move(Facts.uci(p[2].split(' ')[0]));return{fen:g.fen(),last:v}}
    const D=new Set(Teach.DAILY);return{fen:near(all.filter(p=>D.has(p[0])))[1],last:null}}
  async function fresh(){J.fen=null;await begin()}
  async function begin(){
    clearTimeout(timer);Engine.stop();S={};fen=null;$('ebar').hidden=true;
    if(!J.fen){if(J.src==='own')return own();say('<p>Looking for a position.</p>');const p=await pick();if(!ok())return;if(!p)return failed();J={...J,...p,name:p.name||''}}
    if(J.src==='own')$('box').innerHTML=`<div class="row">${btn('tc','Choose another position')}</div>`,on('tc',()=>{J.fen=null;begin()});
    fen=J.fen;const g=new Chess(fen);me=g.turn();op=Facts.side(Facts.other(me));flip=me==='b';tried=[];hints=0;counted=false;R=null;
    if(g.game_over()){game=g;picked=null;draw({last:null});$('ctl').innerHTML='';return say('<p><b>The game is already over in this position.</b></p><p>Choose another one.</p>')}
    // one search for the whole position; every move is compared with it
    root=Engine.run(fen,{ms:1500,pv:4,keep:true});ask()}
  function own(){game=new Chess();picked=null;flip=false;draw({last:null});$('ctl').innerHTML=$('acts').innerHTML=$('moves').innerHTML=$('more').innerHTML='';
    say('<p><b>Which position do you want to learn from?</b></p><p>Set one up on the board, or paste one below. You can also open a game in Engine, go to any move and press Try moves here.</p>');
    $('box').innerHTML=`<div class="row">${btn('ob','Set it up on the board','go')}${btn('os','Use the starting position')}</div><label for="of">Or paste a position (FEN)</label><input id="of" autocomplete="off" spellcheck="false"><div class="row">${btn('ol','Use this position')}</div><p id="oe" class="bad" role="alert"></p>`;
    on('ob',()=>{A={...A,fen:null,sans:[],at:0,rev:null,go:false,setup:true};location.hash='engine'});on('os',()=>{J={src:'own',fen:new Chess().fen(),last:null};$('box').innerHTML='';begin()});
    on('ol',()=>{const t=$('of').value.trim().replace(/\s+/g,' '),f=/^([rnbqkpRNBQKP1-8]+\/){7}/.test(t)&&fixFen(t);if(!f)return $('oe').textContent='That position is not valid. Check that you copied the whole FEN.';J={src:'own',fen:f,last:null};$('box').innerHTML='';begin()})}
  const setup=()=>{clearTimeout(timer);game=new Chess(fen);picked=null;$('ebar').hidden=true;draw({last:J.last&&[J.last.from,J.last.to]})};
  function ctl(){$('ctl').innerHTML=btn('th','Hint')+btn('flip','Flip')+(J.src==='own'?'':btn('tn','New position'));flipBtn();on('th',hint);on('tn',fresh)}
  const listed=()=>{$('moves').innerHTML=tried.length?`<p class="meta full">Moves you tried here</p>`+tried.map((x,i)=>`<button data-i="${i}" ${R===x?'aria-current="true"':''}>${esc(x.m.san)}<small class="v v-${x.lv}">${x.name.replace(/ move$/,'')}</small></button>`).join(''):'';$('moves').onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!busy)show(tried[+b.dataset.i])}};
  function ask(){busy=false;R=null;setup();ctl();listed();$('acts').innerHTML='';$('more').innerHTML='';$('meta').textContent=[J.name,Facts.side(me)+' to move'].filter(Boolean).join(' · ');
    say(`<p><b>You are ${Facts.side(me)}. What would you play?</b></p><p>${game.in_check()?'You are in check, so you have to deal with that. ':''}${tried.length?'Try a different move.':'Look at checks, captures and threats first. Then play your move on the board.'}</p>`);
    S={canMove:()=>!busy&&!R,onMove(a,t,pr='q'){const v=new Chess(fen).move({from:a,to:t,promotion:pr});if(v)check(v);else draw()}}}
  async function hint(){if(busy||R)return;const f=fen,r=await root;if(!here(f)||busy||R)return;if(!r||!r.lines[0])return;const u=r.lines[0].pv[0],v=new Chess(fen).move(Facts.uci(u)),h=Facts.loose(new Chess(fen))||[];
    if(!hints++)return say(`<p><b>Hint</b></p><p>${h.length&&h[0].net>1?`${op} threatens your ${NAME[h[0].piece]} on ${h[0].sq}. Keep that in mind.`:/[+#]/.test(v.san)?'Look at every check you can give.':v.captured?'Look at every capture you can make.':'The best move is quiet: it is not a check and not a capture. Which of your pieces could do more?'}</p>`);
    draw({...shown,marks:{[v.from]:'pick'}});say(`<p><b>Hint</b></p><p>The best move is with the ${NAME[v.piece]} on ${v.from}.</p>`)}
  async function check(v){
    const u=v.from+v.to+(v.promotion||''),old=tried.find(x=>x.u===u);if(old)return show(old);
    busy=true;const f=fen,g=new Chess(fen);g.move(v);game=new Chess(fen);game.move(v);picked=null;draw({last:[v.from,v.to]});say(`<p><b>${esc(v.san)}</b></p><p>The teacher is checking your move.</p>`);
    const dead=()=>{if(!here(f))return;busy=false;S={};say('<p class="bad">The engine did not answer, so the teacher can\'t judge this move.</p><p>Try again in a moment.</p>');$('acts').innerHTML=btn('rt','Try again','go');on('rt',begin)};
    let r=await root;if(!here(f))return;if(!r||!r.lines[0])return dead();
    // the first search may have been cut short when another page was opened
    if(r.lines[0].depth<8&&r.lines[0].mate===null){root=Engine.run(fen,{ms:1500,pv:4,keep:true});r=await root;if(!here(f))return;if(!r||!r.lines[0])return dead()}
    L=r.lines;let a=null;if(!g.game_over()){const x=await Engine.run(g.fen(),{ms:900,keep:true});if(!here(f))return;if(!x||!x.lines[0])return dead();a=x.lines[0]}
    const j=Teach.judge(fen,u,L,a,J.last);if(!j)return dead();
    // look one step further where a beginner would ask "but what if"
    for(const [q,fn] of [[j.scare,'calm'],[j.ask,'retort']])if(q){const h=new Chess(q.fen);h.move(Facts.uci(q.u));if(h.game_over())continue;const x=await Engine.run(h.fen(),{ms:500,keep:true});if(!here(f))return;const t=Teach[fn](q,x&&x.lines[0],j.base,me);if(t)j.why.push(t)}
    j.u=u;tried.push(j);if(!counted){counted=true;did('c')}if(j.lv==='best')Look.party();busy=false;show(j)}
  function show(j){
    clearTimeout(timer);R=j;game=new Chess(fen);game.move(Facts.uci(j.u));picked=null;const rep=j.M.pv[1],good=['best','top','good'].includes(j.lv);
    draw({last:[j.m.from,j.m.to],arrows:rep&&!good?[rep.slice(0,4)]:[]});$('ebar').hidden=false;evs(j.M);listed();ctl();$('th').disabled=true;
    const cut=j.M.pv.slice(0,j.cut);
    say(`<p><span class="v big v-${j.lv}">${j.name}</span> <b>${esc(j.m.san)}</b></p>${ps(j.why)}${j.idea?`<p>What your move does do: ${esc(j.idea.replace(/^It /,'it '))}</p>`:''}${j.note?`<p>${esc(j.note)}</p>`:''}${/#/.test(j.m.san)?'':`<p class="meta">${j.B?`Before your move: ${lower(Facts.words(j.B))}. `:''}After it: ${lower(Facts.words(j.M))}.</p>`}`);
    $('acts').innerHTML=(good?(J.src==='own'?'':btn('tn2','Next position','go')):btn('ta','Try another move','go'))+(cut.length>1?btn('tl',good?'Play the line':'Show me what happens'):'')+(j.lv==='best'?'':btn('tb','Show the best move'))+(good?btn('ta','Try another move'):'')+btn('te','Open in engine');
    $('more').innerHTML=(cut.length>1?`<section><h2>${good?'How it could go on':'What happens next'}</h2><p class="mv">${lineText(fen,cut)}</p></section>`:'')+(j.habit&&!good?`<section><h2>A habit that helps</h2><p>${esc(j.habit)}</p></section>`:'')+`<section><p class="meta">The engine looks for only a second or two, so small differences are a guide. The reasons are checked against the rules and the engine's line.</p></section>`;
    on('ta',ask);on('tn2',fresh);on('tl',()=>{$('ebar').hidden=true;run2(fen,sans(cut))});on('tb',best);on('te',()=>openEngine({fen,side:me}))}
  function best(){
    clearTimeout(timer);const B=L[0],p=Teach.praise(fen,B,J.last,true),cut=B.pv.slice(0,p.cut),v=p.m,mine=R;game=new Chess(fen);picked=null;draw({last:null,arrows:[v.from+v.to]});$('ebar').hidden=false;evs(B);
    say(`<p><span class="v big v-best">Best move</span> <b>${esc(v.san)}</b></p>${ps(p.why)}<p class="meta">After ${esc(v.san)}: ${lower(Facts.words(B))}. After your ${esc(mine.m.san)}: ${lower(Facts.words(mine.M))}.</p>`);
    $('acts').innerHTML=(J.src==='own'?'':btn('tn2','Next position','go'))+(cut.length>1?btn('tl','Play the line'):'')+btn('tm','Back to my move')+btn('ta','Try another move');
    $('more').innerHTML=cut.length>1?`<section><h2>How it could go on</h2><p class="mv">${lineText(fen,cut)}</p></section>`:'';
    on('tl',()=>{$('ebar').hidden=true;run2(fen,sans(cut))});on('tm',()=>show(mine));on('ta',ask);on('tn2',fresh)}
  begin()}

/* ---------- coach: repeated mistakes, and practice made from them ---------- */
const playedAs=g=>g.me==='w'?g.b:g.w;
const goTo=t=>{const [h,x]=t.split('/');if(h==='calculate')CK=x;if(h==='puzzles'){PZ.theme=x;PZ.lv='match';PZ.q=null}location.hash=h};
let CO={run:false,kind:''};
// what goes wrong after a move that is not the answer: draws the reply and returns text, or null when the position moved on
async function refute(g,v,mine,me){
  const r=await Engine.run(g.fen(),{ms:450});if(!mine())return null;const l=r&&r.lines[0];if(!l)return{w:null,t:''};
  const u=l.pv[0],b=u&&new Chess(g.fen()).move(Facts.uci(u));
  return{w:Coach.winFor(l,me),arrow:b&&b.from+b.to,t:b?`<p>${Facts.side(g.turn())} could answer <b class="in">${esc(b.san)}</b>. ${esc(Facts.explain(g.fen(),u)[0])} After that, ${lower(Facts.words(l))}.</p>`:''}}
function coach(){
  Sync.seen();const k=tok;cur=null;Engine.stop();flip=false;game=new Chess();picked=null;draw({});CO.run=false;$('work').dataset.view='coach';
  for(const i of ['acts','moves','ctl','more','opts'])$(i).innerHTML='';
  $('title').textContent='Your coach';$('meta').textContent='';$('idea').textContent='The coach looks through your own games, finds the mistakes you make again and again, and turns them into practice.';
  if(!MG.games.length){say('<p><b>The coach needs some of your games first.</b></p><p>Add them on the My games page. Ten or more give a clearer picture.</p>');$('acts').innerHTML='<a class="btn go" href="#games">Add my games</a>';S={};return}
  if(!MG.games.some(g=>g.me)){const c={};for(const g of MG.games)for(const n of [g.w,g.b])c[n]=(c[n]||0)+1;const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6);
    say('<p><b>Which player are you?</b></p><p>The coach needs to know whose moves to look at.</p>');$('acts').innerHTML=top.map(([n],i)=>`<button class="btn" data-n="${i}">${esc(n)}</button>`).join('');
    $('acts').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=top[+b.dataset.n][0];for(const g of MG.games)g.me=g.w===n?'w':g.b===n?'b':'';MG.user=/^[\w-]{2,40}$/.test(n)?n:MG.user;saveMG();$('acts').onclick=null;route()};S={};return}
  const seen=()=>new Set(Coach.data.g.map(g=>g.id)),left=()=>{const s=seen();return MG.games.filter(g=>g.me&&!s.has(Coach.id(g)))};
  let pick=5;
  function controls(){const n=left().length;$('opts').innerHTML=CO.run?'':n?`<label for="cn">New games to look at</label><select id="cn">${[...new Set([5,10,20,n].map(x=>Math.min(x,n)))].map(x=>`<option value="${x}">${x===n?(n===1?'The 1 new game':'All '+n+' new games'):'The newest '+x}</option>`).join('')}</select>`:'';
    if($('cn')){pick=Math.min(pick,n);$('cn').value=pick;if(!$('cn').value)$('cn').selectedIndex=0;$('cn').onchange=e=>pick=+e.target.value}
    const d=Coach.due().length;$('acts').innerHTML=CO.run?btn('cs','Stop here'):(d?btn('cp',`Practise your own mistakes (${Math.min(10,d)}${d>10?' of '+d:''})`,'go'):'')+(n?btn('cg','Look through my games',d?'':'go'):'');
    on('cg',scan);on('cs',()=>{CO.run=false;Engine.stop()});on('cp',()=>practise(''))}
  function intro(){const D=Coach.data,n=left().length;say(!D.g.length?`<p><b>${n} ${n===1?'game is':'games are'} ready.</b></p><p>The engine checks each of your moves. This takes roughly 10 to 20 seconds a game. Keep this page open while it works.</p>`:`<p><b>${D.g.length} ${D.g.length===1?'game':'games'} looked at.</b></p><p>${Coach.due().length?'Practice from your own games is ready below.':D.m.length?'Nothing is due for practice today. Positions come back after a few days, so that the lesson sticks.':'No clear mistakes were found.'}${n?` ${n} more ${n===1?'game':'games'} can be checked.`:''}</p>`)}
  function report(){const D=Coach.data;if(!D.g.length){$('more').innerHTML='';return}const H=Coach.habits(),rep=H.filter(h=>h.g.size>1),top=rep.slice(0,3),rest=H.filter(h=>!top.includes(h)),N=D.g.length;
    const card=h=>{const [t,what,fix,go]=Coach.KINDS[h.k],d=Coach.due(h.k).length;return `<article class="habit"><h3>${t}</h3><p class="meta">${h.n} ${h.n===1?'time':'times'}, in ${h.g.size} of ${N} games</p><p>${what}</p><p><b>Try this:</b> ${fix}</p><div class="row">${d?`<button class="btn" data-k="${h.k}">Practise yours (${d})</button>`:''}<button class="btn" data-go="${go[1]}">${go[0]}</button></div></article>`};
    let trend='';if(N>=10){const s=[...D.g].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),q=Math.floor(N/2),av=a=>(a.reduce((x,g)=>x+g.n,0)/a.length).toFixed(1);trend=`<section><h2>Are you improving?</h2><p>Mistakes per game: <b>${av(s.slice(0,q))}</b> in your older games, <b>${av(s.slice(-q))}</b> in your newer ones.</p><p class="meta">Stronger opponents and longer games also change this number, so look at the direction and not at small differences.</p></section>`}
    $('more').innerHTML=(top.length?`<section><h2>What keeps costing you</h2>${top.map(card).join('')}</section>`:`<section><h2>No repeated mistake yet</h2><p>${H.length?'Each kind of mistake showed up in only one game so far. Add more games for a clearer picture.':'The coach found no clear mistakes in these games.'}</p></section>`)
      +(rest.length?`<section><h2>Also seen</h2><table><thead><tr><th>Mistake</th><th>Times</th><th>Games</th></tr></thead><tbody>${rest.map(h=>`<tr><td>${Coach.KINDS[h.k][0]}</td><td>${h.n}</td><td>${h.g.size}</td></tr>`).join('')}</tbody></table></section>`:'')+trend
      +`<section><p class="meta">The engine finds the mistakes. Simple rules then sort them into kinds, so a few may be in the wrong group. ${N<10?`With only ${N} ${N===1?'game':'games'}, treat this as a first impression.`:''}</p>${btn('cx','Clear what the coach saved')}</section>`;
    let sure=0;on('cx',()=>{if(!sure++){$('cx').textContent='Press again to clear it';return}Coach.clear();coach()})}
  $('more').onclick=e=>{const a=e.target.closest('[data-k]'),b=e.target.closest('[data-go]');if(a){CO.run=false;practise(a.dataset.k)}else if(b)goTo(b.dataset.go)};
  async function scan(){
    const list=left().slice(0,pick);CO.run=true;controls();let done=0,found=0,bad=0;const live=()=>k===tok&&CO.run;
    for(const g of list){
      const r=readPgn((g.f?`[FEN "${g.f}"]\n`:'')+g.p.replace(/\[FEN[^\]]*\]/,'')),id=Coach.id(g);if(r.err){bad++;Coach.add({id,n:0,d:g.d},[]);continue}
      const h=r.fen?new Chess(r.fen):new Chess(),F=[h.fen()],V=[];for(const s of r.sans){V.push(h.move(s));F.push(h.fen())}
      const E=[];let dead=false;
      for(let i=0;i<F.length;i++){if(!live())break;if(i%4===0)say(`<p><b>Game ${done+1} of ${list.length}, against ${esc(playedAs(g))}</b></p><progress max="${list.length*100}" value="${Math.round((done+i/F.length)*100)}" aria-label="Progress"></progress><p>${found} ${found===1?'mistake':'mistakes'} found so far.</p><p class="meta">Finished games are saved, so you can stop at any time.</p>`);
        const p=new Chess(F[i]);if(p.game_over()){E.push({cp:p.in_checkmate()?null:0,mate:p.in_checkmate()?(p.turn()==='w'?-1:1):null,pv:[]});continue}
        const x=await Engine.run(F[i],{ms:130});if(!live())break;if(!x||!x.lines[0]){dead=true;break}E.push(x.lines[0])}
      if(dead){CO.run=false;controls();say('<p class="bad">The coach stopped because the engine did not answer.</p><p>Games that were finished are saved. Try again in a moment.</p>');return}
      if(!live())break;
      let c=[];V.forEach((v,i)=>{if(v.color!==g.me)return;const d=Coach.winFor(E[i],g.me)-Coach.winFor(E[i+1],g.me);if(d>=9&&E[i].pv[0]!==v.from+v.to+(v.promotion||''))c.push({i,d})});
      c=c.sort((a,b)=>b.d-a.d).slice(0,8);const out=[];
      for(const {i} of c){const x=await Engine.run(F[i],{ms:500,pv:3});if(!live())break;const p=new Chess(F[i+1]),y=p.game_over()?{lines:[E[i+1]]}:await Engine.run(F[i+1],{ms:400});if(!live())break;if(!x||!x.lines[0]||!y||!y.lines[0])continue;
        const v=V[i],u=v.from+v.to+(v.promotion||''),b=x.lines[0],w0=Coach.winFor(b,g.me),d=w0-Coach.winFor(y.lines[0],g.me);if(d<11||b.pv[0]===u)continue;
        const L=i?V[i-1]:null;out.push({g:id,f:F[i],s:v.san,b:b.pv[0],o:x.lines.filter(l=>w0-Coach.winFor(l,g.me)<5&&l.pv[0]!==u).map(l=>l.pv[0]),e:Math.round(w0),d:Math.round(d),k:Coach.classify(F[i],v.san,b,y.lines[0]),w:'against '+playedAs(g)+(g.d?', '+g.d:''),l:L?L.from+L.to:'',x:0,due:Coach.day()})}
      if(!live())break;
      Coach.add({id,n:out.length,d:g.d},out);found+=out.length;done++;report()}
    if(k!==tok)return;CO.run=false;if(done)did('g');controls();report();const top=Coach.habits().filter(h=>h.g.size>1)[0];
    say(done?`<p><b>${done} ${done===1?'game':'games'} checked, ${found} ${found===1?'mistake':'mistakes'} found.</b></p><p>${top?`The one that comes back most: ${lower(Coach.KINDS[top.k][0].replace(/^./,c=>c.toLowerCase()))}.`:'No mistake came back in more than one game.'}${Coach.due().length?' Your practice is ready.':''}</p>`:'<p><b>Stopped.</b></p><p>No game was finished, so nothing was saved.</p>'+(bad?`<p>${bad} could not be read.</p>`:''))}
  /* practice: the position before the mistake, find something better */
  function practise(kind){
    CO.run=false;$('work').dataset.view='practice';const q=Coach.due(kind).slice(0,10),total=q.length;let n=0,right=0;$('opts').innerHTML='';$('more').innerHTML='';$('more').onclick=null;
    const quit=()=>{clearTimeout(timer);S={};coach()};
    function next(){const m=q[n];clearTimeout(timer);S={};$('more').innerHTML='';$('moves').innerHTML='';
      if(!m){const more=Coach.due().length;game=new Chess();draw({});$('ctl').innerHTML='';$('meta').textContent='';$('idea').textContent='';say(`<p><b>Practice finished.</b> You found ${right} of ${total} at the first try.</p><p>Positions you missed come back tomorrow. The others come back after a longer break.</p>`);$('acts').innerHTML=(more?btn('cm',`Practise the rest (${more})`,'go'):'')+btn('cb','Back to the coach',more?'':'go');on('cm',()=>practise(''));on('cb',quit);if(right===total&&total)Look.party();return}
      let clean=true,over=false,hints=0,wait=false;const me=new Chess(m.f).turn(),no=m.f.split(' ')[5],last=m.l?[m.l.slice(0,2),m.l.slice(2)]:null;
      const begin=()=>{game=new Chess(m.f);flip=me==='b';picked=null;draw({last})};begin();
      $('title').textContent='From your own games';$('meta').textContent=`Position ${n+1} of ${total} · ${m.w}, move ${no}`;$('idea').textContent=Coach.KINDS[m.k][0]+'.';
      say(`<p><b>${Facts.side(me)} to move. Find something better.</b></p><p>In the game you played ${esc(m.s)}, which was a mistake.</p>`);
      $('ctl').innerHTML=btn('hint','Hint')+btn('show','Show the move')+btn('flip','Flip');flipBtn();$('acts').innerHTML=btn('cb','Back to the coach');on('cb',quit);
      const mv=(f,u)=>new Chess(f).move(Facts.uci(u));
      const end=(u,ok,extra)=>{over=true;Coach.mark(m,ok);did('p');if(ok)right++;const v=game.move(Facts.uci(u)),b=mv(m.f,m.b);draw({last:[v.from,v.to]});$('hint').disabled=$('show').disabled=true;
        say(`<p><b>${esc(v.san)}</b> ${extra}</p><p>${Facts.explain(m.f,u).map(esc).join(' ')}</p>${u!==m.b?`<p>The engine's own first choice was <b class="in">${esc(b.san)}</b>.</p>`:''}`);
        $('more').innerHTML=`<section><h2>Remember</h2><p>${Coach.KINDS[m.k][2]}</p></section>`;$('acts').innerHTML=btn('cn2',n+1<total?'Next position':'Finish','go')+btn('ce','Open in engine')+btn('cb','Back to the coach');on('cn2',()=>{n++;next()});on('ce',()=>openEngine({fen:m.f,side:me}));on('cb',quit)};
      on('hint',()=>{if(over||wait)return;clean=false;if(!hints++)return say(`<p><b>Hint</b></p><p>${Coach.KINDS[m.k][2]}</p>`);const v=mv(m.f,m.b);draw({last,marks:{[v.from]:'pick'}});say(`<p><b>Hint</b></p><p>Move the ${NAME[v.piece]} on ${v.from}.</p>`)});
      on('show',()=>{if(!over&&!wait)end(m.b,false,'was the move to find.')});
      S={canMove:()=>!over&&!wait,async onMove(a,t,pr='q'){const g=new Chess(m.f),v=g.move({from:a,to:t,promotion:pr});if(!v)return draw();const u=v.from+v.to+(v.promotion||'');
        if(u===m.b||m.o.includes(u)||g.in_checkmate())return end(u,clean,clean?'is right.':'is right. It will come back soon, so you can find it without help.');
        const same=v.san===m.s;wait=true;draw({last:[a,t]});say(`<p class="bad">${esc(v.san)} ${same?'is what you played in the game.':'is being checked.'}</p>`);
        const r=await refute(g,v,()=>k===tok&&q[n]===m&&!over,me);wait=false;if(!r)return;if(r.w===null){clean=false;draw({last});return say(`<p class="bad">${esc(v.san)} is not the move we want.</p><p>Try again, or press Hint.</p>`)}
        if(!same&&m.e-r.w<6)return end(u,clean,'is a good answer too.');clean=false;draw({last,arrows:r.arrow?[r.arrow]:[]});say(`<p class="bad">${esc(v.san)} ${same?'is what you played in the game.':'is not good enough here.'}</p>${r.t}<p>Try another move.</p>`)}}}
    next()}
  S={};controls();intro();report()}

/* ---------- course: short lessons with a quiz ---------- */
const CS=typeof COURSE==='undefined'?[]:COURSE;
function course(L){
  const k=tok;cur=L;clearTimeout(timer);const idx=CS.indexOf(L),unit=CS.filter(x=>x.unit===L.unit);$('opts').innerHTML='';
  // every step, and every move inside a step, is one frame
  const FR=[];L.steps.forEach((s,i)=>{FR.push({s,i,fen:s.fen});if(s.line){const g=new Chess(s.fen);parse(s.line).forEach(m=>{const v=g.move(m.san);FR.push({s,i,m,v,fen:g.fen()})})}});
  $('title').textContent=L.name;$('meta').textContent=`${L.unit} · lesson ${unit.indexOf(L)+1} of ${unit.length}`;
  const total=L.steps.length+1+L.quiz.length,bar=n=>$('moves').innerHTML=`<div class="track" role="img" aria-label="Part ${n+1} of ${total}">${Array.from({length:total},(_,i)=>`<i class="${i<n?'ok':i===n?'now':''}"></i>`).join('')}</div>`;
  const nav=(p,n,label)=>{$('ctl').innerHTML=btn('prev','Back')+btn('next',label||'Next','go')+btn('flip','Flip');flipBtn();on('prev',p);on('next',n);$('prev').disabled=!p};
  let at=0;
  function step(i){at=i=Math.max(0,i);if(i>=FR.length)return recap();const f=FR[i],nx=FR[i+1];clearTimeout(timer);$('idea').textContent=i?'':L.goal;$('acts').innerHTML='';$('more').innerHTML='';
    game=new Chess(f.fen);picked=null;flip=f.s.flip!==undefined?!!f.s.flip:false;draw({last:f.v&&[f.v.from,f.v.to],arrows:f.m?f.m.ar:(f.s.arrows||'').split(' ').filter(Boolean)});bar(f.i);
    const no=f.m&&(()=>{const p=f.s.fen.split(' ');return f.v.color==='w'?game.fen().split(' ')[5]+'.':(+game.fen().split(' ')[5]-1)+'...'})();
    say(f.m?`<p><b>${no} ${esc(f.m.san)}</b></p><p>${esc(f.m.note)}</p>`:`<p><b>${esc(f.s.title||'')}</b></p><p>${esc(f.s.text)}</p>${f.s.line?'<p class="meta">Press Next to play through the moves.</p>':''}`);
    nav(i?()=>step(i-1):null,()=>step(i+1));
    S={canMove:()=>!!(nx&&nx.m),onMove(a,t,pr='q'){const v=new Chess(f.fen).move({from:a,to:t,promotion:pr});if(!v)return draw();if(v.san===nx.m.san)return step(i+1);draw();say(`<p class="bad">${esc(v.san)} is legal, but the lesson looks at another move.</p><p>Press Next to see it.</p>`)},key:d=>{if(d>0||at)step(at+d)}}}
  function recap(){at=FR.length;$('idea').textContent='';$('more').innerHTML='';bar(L.steps.length);say(`<p><b>Remember</b></p><ul>${L.remember.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`);$('acts').innerHTML='';nav(()=>step(FR.length-1),()=>quiz(0),L.quiz.length?'Start the quiz':'Finish');S={key:d=>{if(d<0)step(FR.length-1)}}}
  let right=0;
  function quiz(n){clearTimeout(timer);S={};$('more').innerHTML='';$('acts').innerHTML='';if(!n)right=0;const q=L.quiz[n];if(!q)return finish();bar(L.steps.length+1+n);$('idea').textContent='';
    let clean=true,over=false;const mine=()=>k===tok&&cur===L&&L.quiz[n]===q&&!over;
    const nextQ=()=>{over=true;if(clean)right++;$('acts').innerHTML=btn('nq',n+1<L.quiz.length?'Next question':'See the result','go');on('nq',()=>quiz(n+1))};
    const head=`<p class="meta">Question ${n+1} of ${L.quiz.length}</p>`;const show=o=>{if(q.fen){game=new Chess(q.fen);picked=null;draw(o||{arrows:(q.arrows||'').split(' ').filter(Boolean)})}else{game=new Chess();picked=null;draw({})}};
    if(q.fen)flip=q.type==='move'?q.fen.split(' ')[1]==='b':!!q.flip;show();
    if(q.type==='choice'){$('ctl').innerHTML=btn('flip','Flip');flipBtn();say(head+`<p><b>${esc(q.ask)}</b></p>`);const order=q.options.map((_,i)=>i).sort(()=>Math.random()-.5);
      $('acts').innerHTML=`<div class="opts">${order.map(i=>`<button class="btn" data-o="${i}">${esc(q.options[i])}</button>`).join('')}</div>`;
      $('acts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||over)return;const i=+b.dataset.o;$('acts').onclick=null;clean=i===q.answer;say(head+`<p><b>${clean?'Correct.':'Not this one.'}</b> ${clean?'':'The answer is: '}${esc(q.options[q.answer])}</p><p>${esc(q.why)}</p>`);nextQ()};return}
    if(q.type==='square'){let miss=0;$('ctl').innerHTML=btn('show','Show the answer')+btn('flip','Flip');flipBtn();say(head+`<p><b>${esc(q.ask)}</b></p><p>Tap the square on the board.</p>`);
      const ok=s=>{S={};show({marks:Object.fromEntries((s?[s]:q.squares).map(x=>[x,'good']))});$('show').disabled=true;say(head+`<p><b>${s?'Correct.':'The answer: '+q.squares.join(' or ')+'.'}</b></p><p>${esc(q.why)}</p>`);nextQ()};
      on('show',()=>{if(!over){clean=false;ok()}});S={raw(s){if(over)return;if(q.squares.includes(s))return ok(s);clean=false;show({marks:{[s]:'wrong'}});say(head+`<p><b>${esc(q.ask)}</b></p><p class="bad">Not ${s}.</p><p>${miss++?'Press Show the answer if you are stuck.':'Look again.'}</p>`)}};return}
    const sol=parse(q.sol),me=q.fen.split(' ')[1];let i=0,hints=0,busy=false;
    const ask=()=>say(head+`<p><b>${esc(q.ask)}</b></p><p>${Facts.side(me)} to move. Play it on the board.</p>`);ask();
    $('ctl').innerHTML=btn('hint','Hint')+btn('show','Show the move')+btn('again','Start again')+btn('flip','Flip');flipBtn();
    const lock=()=>{$('hint').disabled=$('show').disabled=true;$('again').disabled=true};
    const good=(v,note)=>{draw({last:[v.from,v.to]});say(head+`<p><b>${esc(v.san)}</b></p><p>${esc(note)}</p>`)};
    const go=()=>{const m=sol[i],v=game.move(m.san);i++;hints=0;good(v,m.note);if(i>=sol.length){lock();return nextQ()}busy=true;later(()=>{const r=sol[i],w=game.move(r.san);i++;busy=false;draw({last:[w.from,w.to]});const t=`<p><b>${esc(m.san)}</b></p><p>${esc(m.note)}</p><p><b>${esc(r.san)}</b></p><p>${esc(r.note)}</p>`;if(i>=sol.length){say(head+t);lock();nextQ()}else say(head+t+'<p><b>Your move.</b></p>')},900)};
    on('hint',()=>{if(over||busy)return;clean=false;if(!hints++&&!i&&q.hint)return say(head+`<p><b>Hint</b></p><p>${esc(q.hint)}</p>`);const v=new Chess(game.fen()).move(sol[i].san);draw({...shown,marks:{[v.from]:'pick'}});say(head+`<p><b>Hint</b></p><p>Move the ${NAME[v.piece]} on ${v.from}.</p>`)});
    on('show',()=>{if(!over&&!busy){clean=false;go()}});on('again',()=>{if(over)return;clearTimeout(timer);busy=false;i=0;hints=0;clean=false;show();ask()});
    S={canMove:()=>!over&&!busy&&game.turn()===me,async onMove(a,t,pr='q'){const fen=game.fen(),g=new Chess(fen),v=g.move({from:a,to:t,promotion:pr});if(!v)return draw();
      if(v.san===sol[i].san)return go();if(!i&&q.accept&&q.accept[v.san]){game.move(v.san);good(v,q.accept[v.san]);lock();return nextQ()}
      if(g.in_checkmate()){game.move(v.san);good(v,'That is checkmate too.');lock();return nextQ()}
      clean=false;const w=!i&&q.wrong&&q.wrong[v.san];draw({...shown});if(w)return say(head+`<p class="bad">${esc(v.san)} does not work.</p><p>${esc(w)}</p><p>Try again, or press Hint.</p>`);
      if(q.plan)return say(head+`<p class="bad">${esc(v.san)} is not the move we want.</p><p>It may still be playable. This question teaches one particular idea, so try again or press Hint.</p>`);
      busy=true;say(head+`<p class="bad">${esc(v.san)} is not the move we want.</p><p>Checking what happens next.</p>`);const r=await refute(g,v,()=>mine()&&game.fen()===fen,me);busy=false;if(!r)return;
      const fine=r.w!==null&&r.w>70;if(!fine&&r.arrow)draw({arrows:[r.arrow]});say(head+`<p class="bad">${esc(v.san)} is not the move we want.</p>${fine?'<p>You would still be doing well, but there is something better.</p>':r.t}<p>Try again, or press Hint.</p>`)}}}
  function finish(){tick(L.id);did('l');Look.party();$('moves').innerHTML='';$('ctl').innerHTML=btn('again','Do the quiz again')+btn('lr','Read it again');on('again',()=>quiz(0));on('lr',()=>step(0));const n=CS[idx+1];
    say(`<p><b>Lesson finished.</b></p><p>You got ${right} of ${L.quiz.length} right at the first try.${right<L.quiz.length*.6?' Going through the steps once more would help.':''}</p>`);$('acts').innerHTML=n?btn('nl','Next: '+esc(n.name),'go'):'<p>That was the last lesson of the course.</p>';on('nl',()=>location.hash=n.id);S={}}
  menu();step(0)}

/* routing and saved state */
let boot={};
function save(){try{localStorage.setItem('chess-game',JSON.stringify(G))}catch{}}
const VIEWS={home:()=>puzzles(1),puzzles:()=>puzzles(),teach,calculate,library,engine,games,coach,play:playView};
function route(){
  clearTimeout(timer);tok++;Engine.stop();A.busy=false;document.querySelector('.party')?.remove();const h=location.hash.slice(1)||'home',p=POSITIONS.find(x=>'pos-'+x.id===h),o=OPENINGS.find(x=>x.id===h)||(h==='lessons'?OPENINGS[0]:null),c=CS.length&&(CS.find(x=>x.id===h)||(h==='course'?CS.find(x=>!done[x.id])||CS[0]:null));
  view=p||o?'lessons':c?'course':h==='basics'||h==='about'||Object.hasOwn(VIEWS,h)?h:'home';
  document.querySelectorAll('nav a').forEach(a=>a.dataset.v===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const page=view==='basics'||view==='about';$('basics').hidden=view!=='basics';$('about').hidden=view!=='about';$('work').hidden=page;$('promo').hidden=true;$('tiles').hidden=view!=='home';if(view!=='home')Look.hero(0,false);{const c=document.querySelector('nav [aria-current]'),n=document.querySelector('nav');if(c&&n.scrollWidth>n.clientWidth)n.scrollLeft=c.offsetLeft-n.offsetLeft-40}$('work').classList.toggle('listed',view==='lessons'||view==='course');$('pick').hidden=view!=='lessons'&&view!=='course';$('list').setAttribute('aria-label',view==='course'?'Course lessons':'Lessons');$('work').dataset.view=p?'positions':view==='lessons'?'openings':view;$('ebar').hidden=true;
  S={};picked=null;for(const i of ['say','more','acts','moves','opts'])$(i).onclick=null;
  if(p)position(p);else if(c)course(c);else if(o){const s=boot.s;cur=null;s?opening(o,s.line,s.mode,s.ply):opening(o,0,'learn',h==='lessons'?5:0)}else if(!page)VIEWS[view]();
  boot={};scrollTo(0,0)}
addEventListener('hashchange',route);
Look.menu();$('brandP').innerHTML=PIECES.N;
if(!CS.length)document.querySelector('nav [data-v=course]').remove();
$('tiles').innerHTML='<h2>Where to next?</h2><div>'+[...(CS.length?[['course','R','Course',CS.length+' short lessons with quizzes, from the basics up']]:[]),['coach','k','Coach','Finds the mistakes you repeat, and trains you on them'],['lessons','N','Lessons',OPENINGS.length+' openings and '+POSITIONS.length+' key positions, explained move by move'],['teach','n','Try a move','Play any move and learn why it is good or bad'],['calculate','q','Calculate','A teacher that trains you to look ahead, step by step'],['library','B','Openings','3,865 named lines, and where each move leads'],['puzzles','p','Puzzles','1,802 positions to solve, matched to your score'],['engine','K','Engine','The best move in any position, with a reason'],['games','r','My games','Review what you played on Lichess and Chess.com'],['play','Q','Play','Opponents from gentle to very strong'],['basics','P','Basics','How to read moves, and good habits for every game']].map(([h,p,t,d])=>`<a href="#${h}"><svg viewBox="0 0 45 45" aria-hidden="true">${PIECES[p]}</svg><b>${t}</b><span>${d}</span></a>`).join('')+'</div>';
on('lic',async()=>{const p=$('lict');if(!p.hidden){p.hidden=true;return}p.hidden=false;p.textContent='Loading.';try{const r=await fetch('stockfish-license.txt');if(!r.ok)throw 0;p.textContent=await r.text()}catch{p.textContent='The text could not load. You can read it at gnu.org/licenses/gpl-3.0.html'}});
addEventListener('keydown',e=>{if(/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)||e.target.closest('#board,#promo')||!S.key)return;if(e.key==='ArrowRight')S.key(1);if(e.key==='ArrowLeft')S.key(-1)});
const start=d=>{try{G={...G,...JSON.parse(localStorage.getItem('chess-game')||'{}')}}catch{}try{U=cleanU(JSON.parse(localStorage.getItem('chess-user')||'null'))}catch{U=cleanU(null)}newDay();Coach.load();Sync.start();if(d&&d.G)G=d.G;if(d&&d.A)A={...A,...d.A};if(d&&d.L)LB=d.L;if(d&&d.P)PZ=d.P;if(d&&d.J&&SRC[d.J.src])J=d.J;if(!Array.isArray(G.seq)||!['w','b'].includes(G.side)||!replay(G.fen,G.moves))G={seq:[],fen:null,side:'w',name:'',level:'medium',moves:[]};if(!replay(A.fen,A.sans))A={...A,fen:null,sans:[],at:0};if(!replay(null,LB.h))LB={h:['e4'],q:'',f:''};boot={s:d&&d.s};route()};
window.claude?.hot?.snapshot(()=>({G,L:LB,P:PZ,J,A:{fen:A.fen,sans:A.sans,at:A.at,hide:A.hide},s:view==='lessons'&&S.keep?S.keep():null}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
window.appReady=1;
