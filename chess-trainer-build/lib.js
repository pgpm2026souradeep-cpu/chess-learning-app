const fs=require('fs'),{spawn}=require('child_process'),vm=require('vm');const D='/mnt/project-files/chess-trainer/';
const c=vm.createContext({console,localStorage:{getItem(){return null},setItem(){}}});
vm.runInContext(['chess.js','facts.js','coach.js','teach.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+';this.X={Chess,Facts,Coach,Teach}',c);
const s=spawn('node',['/tmp/npm/node_modules/stockfish/bin/stockfish-19-lite-single.js']);let b='',cb=null,out=[],sign=1;
s.stdout.on('data',x=>{b+=x;let q;while((q=b.indexOf('\n'))>=0){const l=b.slice(0,q);b=b.slice(q+1);const m=l.match(/^info depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+) (?!\w*bound).*?pv (.+)/);if(m)out[m[2]-1]={depth:+m[1],cp:m[3]==='cp'?sign*m[4]:null,mate:m[3]==='mate'?sign*m[4]:null,pv:m[5].trim().split(' ')};if(l.startsWith('bestmove')&&cb){const f=cb;cb=null;f(out.filter(Boolean))}}});
const ev=(fen,go,pv=1)=>new Promise(r=>{out=[];sign=fen.split(' ')[1]==='w'?1:-1;cb=r;s.stdin.write(`setoption name MultiPV value ${pv}\nposition fen ${fen}\ngo ${go}\n`)});
module.exports={...c.X,ev,fs,D,puz:JSON.parse(fs.readFileSync(D+'puzzles.json')),kill:()=>s.kill()};
