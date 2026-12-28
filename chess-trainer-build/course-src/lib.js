// Helpers for writing the course. Z() takes a real-game puzzle from puzzles.json; pre() turns opening moves into a FEN.
const fs=require('fs'),path=require('path'),app=path.join(__dirname,'../../chess-trainer/');
const {Chess}=require(app+'chess.js');
const PZ=Object.fromEntries(JSON.parse(fs.readFileSync(app+'puzzles.json')).map(p=>[p[0],p]));
const uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const pre=s=>{const g=new Chess();for(const m of s.split(' '))if(!g.move(m))throw Error('illegal '+m+' in '+s);return g.fen()};
const load=(id,notes)=>{const p=PZ[id];if(!p)throw Error('no puzzle '+id);const g=new Chess(p[1]),m=p[2].split(' ');g.move(uci(m[0]));const fen=g.fen();
  if(notes.length>m.length-1)throw Error('too many notes '+id);return{fen,line:notes.map((n,i)=>g.move(uci(m[i+1])).san+'|'+n).join('\n')}};
const Z=(id,ask,hint,notes,x={})=>{const l=load(id,notes);return{type:'move',fen:l.fen,ask,hint,sol:l.line,...x}};
const ZS=(id,title,text,notes,x={})=>{const l=load(id,notes);const s={title,text,fen:l.fen,line:l.line,...x};if(!s.line)delete s.line;return s};
const M=(fen,ask,hint,sol,x={})=>({type:'move',fen,ask,hint,sol,...x});
const C=(ask,options,answer,why,x={})=>({type:'choice',ask,...x,options,answer,why});
const Q=(fen,ask,squares,why)=>({type:'square',fen,ask,squares:squares.split(' '),why});
const S=(title,text,fen,x={})=>({title,text,fen,...x});
module.exports={Chess,pre,Z,ZS,M,C,Q,S,app};
