/* A small practice opponent. Finds a move by looking a few half-moves ahead and counting material and piece placement.
   Root moves come from chess.js, so every move it plays is legal. Inside the search, castling and en passant are ignored. */
const Bot = (() => {
  const V = {p:100, n:320, b:330, r:500, q:900, k:20000};
  const D = {n:[-33,-31,-18,-14,14,18,31,33], b:[-17,-15,15,17], r:[-16,-1,1,16]};
  D.q = D.k = [...D.b, ...D.r];
  let B;
  const load = fen => {
    B = Array(128).fill('');
    fen.split(' ')[0].split('/').forEach((row, r) => { let f = 0; for (const c of row) if (+c) f += +c; else B[r * 16 + f++] = c; });
  };
  const white = c => c < 'a';
  const place = (c, i) => {                       // bonus for a sensible square, from that side's view
    const w = white(c), t = c.toLowerCase(), r = w ? 7 - (i >> 4) : i >> 4, f = i & 7;
    const mid = 6 - Math.abs(f - 3.5) - Math.abs(r - 3.5);
    if (t === 'p') return r * 4 + (f > 2 && f < 5 && r > 2 ? 18 : 0) + (r === 6 ? 60 : 0);
    if (t === 'n') return mid * 9;
    if (t === 'b') return mid * 5 - (r === 0 ? 8 : 0);
    if (t === 'q') return mid;
    if (t === 'k') return heavy ? (r === 0 ? (f > 5 || f < 3 ? 28 : 0) : -30 * r) : mid * 8;
    return r === 6 ? 15 : 0;
  };
  let heavy = true, nodes = 0;
  const score = w => { let s = 0; for (let i = 0; i < 120; i++) { if (i & 8) { i += 7; continue; } const c = B[i]; if (c) { const v = V[c.toLowerCase()] + place(c, i); s += white(c) ? v : -v; } } return w ? s : -s; };
  const gen = (w, capsOnly) => {
    const out = [];
    const add = (a, b) => { const x = B[b]; out.push([a, b, x ? V[x.toLowerCase()] * 10 - V[B[a].toLowerCase()] : -1e6]); };
    for (let i = 0; i < 120; i++) {
      if (i & 8) { i += 7; continue; }
      const c = B[i]; if (!c || white(c) !== w) continue;
      const t = c.toLowerCase();
      if (t === 'p') {
        const d = w ? -16 : 16, r = i >> 4, one = i + d;
        if (!(one & 136) && !B[one] && (!capsOnly || r === (w ? 1 : 6))) { add(i, one); if (r === (w ? 6 : 1) && !B[one + d]) add(i, one + d); }
        for (const x of [d - 1, d + 1]) { const b = i + x; if (!(b & 136) && B[b] && white(B[b]) !== w) add(i, b); }
      } else for (const d of D[t]) for (let b = i + d; !(b & 136); b += d) {
        if (B[b]) { if (white(B[b]) !== w) add(i, b); break; }
        if (!capsOnly) add(i, b);
        if (t === 'n' || t === 'k') break;
      }
    }
    return out.sort((a, b) => b[2] - a[2]);
  };
  const search = (w, depth, al, be, ply) => {
    nodes++;
    if (depth <= 0) { const s = score(w); if (s >= be || depth < -6) return s; if (s > al) al = s; }
    let any = false;
    for (const [a, b] of gen(w, depth <= 0)) {
      const x = B[b], p = B[a];
      if (x === 'k' || x === 'K') return 20000 - ply;
      B[b] = p.toLowerCase() === 'p' && (b >> 4 === 0 || b >> 4 === 7) ? (w ? 'Q' : 'q') : p; B[a] = '';
      const s = -search(!w, depth - 1, -be, -al, ply + 1);
      B[a] = p; B[b] = x; any = true;
      if (s > al) { al = s; if (al >= be) return al; }
    }
    return al;
  };
  // every legal move with its score for the side to move, best first
  const rank = (game, depth) => {
    heavy = /q/i.test(game.fen().split(' ')[0]); nodes = 0;
    const w = game.turn() === 'w', res = [];
    for (const m of game.moves({verbose: true})) {
      game.move(m);
      let s;
      if (game.in_checkmate()) s = 30000;
      else if (game.in_draw()) s = 0;
      else { load(game.fen()); s = -search(!w, depth - 1, -1e5, 1e5, 1); if (m.flags.includes('k') || m.flags.includes('q')) s += 25; }
      game.undo(); res.push({m, s});
    }
    return res.sort((a, b) => b.s - a.s);
  };
  const pick = (game, level) => {
    const r = rank(game, level === 'easy' ? 1 : level === 'hard' ? 3 : 2);
    const slack = level === 'easy' ? 130 : level === 'hard' ? 8 : 35;
    const ok = r.filter(x => x.s >= r[0].s - slack);
    return ok[Math.floor(Math.random() * ok.length)].m;
  };
  return {rank, pick};
})();
