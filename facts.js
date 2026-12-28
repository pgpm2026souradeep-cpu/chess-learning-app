/* Plain-language facts about a position. Everything here is worked out from the rules, by trying legal captures. */
const Facts = (() => {
  const V = {p: 1, n: 3, b: 3, r: 5, q: 9, k: 100}, N = {p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king'};
  const side = c => c === 'w' ? 'White' : 'Black', other = c => c === 'w' ? 'b' : 'w';
  const uci = u => ({from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4]});
  const caps = (g, sq) => g.moves({verbose: true}).filter(m => m.captured && m.captured !== 'k' && (!sq || m.to === sq)).sort((a, b) => V[a.piece] - V[b.piece]);
  // the capture sequence on one square, cheapest piece first; each side stops when taking no longer pays
  const best = (g, sq) => {
    const m = caps(g, sq)[0]; if (!m) return {net: 0, seq: []};
    g.move(m); const r = best(g, sq); g.undo();
    const net = V[m.captured] + (m.promotion ? V[m.promotion] - 1 : 0) - r.net;
    return net > 0 ? {net, seq: [m, ...r.seq]} : {net: 0, seq: []};
  };
  const take = (g, m) => { g.move(m); const r = best(g, m.to); g.undo(); return {net: V[m.captured] + (m.promotion ? V[m.promotion] - 1 : 0) - r.net, seq: [m, ...r.seq]}; };
  const flip = fen => { const p = fen.split(' '); p[1] = other(p[1]); p[3] = '-'; return p.join(' '); };
  // pieces the side to move could win right now, best result first
  const winnable = g => { const o = {}; for (const m of caps(g)) { const t = take(g, m); if (t.net > 0 && (!o[m.to] || o[m.to].net < t.net)) o[m.to] = {sq: m.to, piece: m.captured, net: t.net, by: m}; } return Object.values(o).sort((a, b) => b.net - a.net); };
  const loose = g => g.in_check() ? null : winnable(new Chess(flip(g.fen())));   // my pieces the opponent could win
  const material = g => g.fen().split(' ')[0].split('').reduce((s, c) => V[c.toLowerCase()] && c.toLowerCase() !== 'k' ? s + (c < 'a' ? 1 : -1) * V[c.toLowerCase()] : s, 0);
  const points = n => n + (n === 1 ? ' point' : ' points');
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  function explain(fen, u) {
    const g = new Chess(fen), me = g.turn(), op = side(other(me)), before = winnable(g).map(x => x.sq), hung = loose(g) || [];
    const m = g.move(typeof u === 'string' ? uci(u) : u); if (!m) return [];
    const out = [];
    if (g.in_checkmate()) return ['It is checkmate.'];
    if (g.in_stalemate()) return ['It leaves ' + op + ' with no legal move, which is a draw by stalemate.'];
    const a = fen.split(' '), early = +a[5] <= 12;
    if (m.flags.includes('k') || m.flags.includes('q')) out.push('It moves the king to safety and brings the rook into play.');
    if (m.promotion) out.push(`The pawn becomes a ${N[m.promotion]}.`);
    if (m.captured) {
      const back = best(g, m.to).net, net = V[m.captured] - back;
      if (!back) out.push(`It takes the ${N[m.captured]} on ${m.to}, and ${op} can't profitably take back there.`);
      else if (net > 0) out.push(`It takes the ${N[m.captured]} on ${m.to}. Even after ${op} takes back, it comes out ${points(net)} ahead.`);
      else if (net === 0) out.push(`It trades on ${m.to} for equal value.`);
      else out.push(`It gives up ${points(-net)} on ${m.to} for something bigger, so follow the line to see why.`);
    } else if (!m.promotion) { const back = best(g, m.to).net; if (back > 0) out.push(`It leaves the ${N[m.piece]} where it can be taken, so follow the line to see the point.`); }
    const chk = g.in_check(); if (chk) out.push(`It gives check, so ${op} has to answer that first.`);
    const th = winnable(new Chess(flip(g.fen()))).filter(x => !before.includes(x.sq) || x.by.from === m.to && V[x.piece] > 1).filter(x => x.net > 1 || !early);
    if (th.length > 1 && th[0].by.from === m.to && th[1].by.from === m.to) out.push(`It is a fork: the ${N[m.piece]} attacks the ${list(th.slice(0, 3).map(x => `${N[x.piece]} on ${x.sq}`))}.`);
    else if (chk && th.length && th[0].by.from === m.to) out.push(`It is a fork: the ${N[m.piece]} also attacks the ${N[th[0].piece]} on ${th[0].sq}.`);
    else if (th.length) out.push(`It threatens to win the ${N[th[0].piece]} on ${th[0].sq}.`);
    const still = best(g, m.to).net, was = hung.find(x => x.sq === m.from);
    if (was && !still) out.push(`It saves the ${N[m.piece]}, which was under attack.`);
    else { const now = winnable(g).map(x => x.sq), s = hung.filter(x => x.sq !== m.from && !now.includes(x.sq))[0]; if (s && !chk) out.push(`It deals with the threat to the ${N[s.piece]} on ${s.sq}.`); }
    if (!m.captured && early && 'nb'.includes(m.piece) && m.from[1] === (me === 'w' ? '1' : '8')) out.push(`It develops a new piece.`);
    if (m.piece === 'p' && early && ['d4', 'e4', 'd5', 'e5', 'c4', 'c5'].includes(m.to) && !m.captured) out.push('It fights for the centre with a pawn.');
    if (m.piece === 'p' && !m.promotion && (me === 'w' ? +m.to[1] >= 6 : +m.to[1] <= 3) && !m.captured) out.push('It pushes a pawn closer to becoming a queen.');
    return out.length ? out.slice(0, 4) : ['It improves the position without a direct threat. Step through the line to see where the pieces go.'];
  }
  // score in words, from White's side
  const win = l => l.mate !== null ? (l.mate > 0 || Object.is(l.mate, 0) ? 100 : 0) : 100 / (1 + Math.exp(-0.00368208 * l.cp));
  const words = l => { if (l.mate !== null) return `${side(l.mate > 0 ? 'w' : 'b')} can force checkmate in ${Math.abs(l.mate)}`; const c = Math.abs(l.cp), s = side(l.cp > 0 ? 'w' : 'b'); return c < 40 ? 'The position is about equal' : `${s} is ${c < 120 ? 'slightly better' : c < 280 ? 'clearly better' : 'winning'}`; };
  const num = l => l.mate !== null ? (l.mate < 0 ? '-' : '') + 'M' + Math.abs(l.mate) : (l.cp > 0 ? '+' : '') + (l.cp / 100).toFixed(1);
  return {V, N, side, other, uci, caps, best, take, flip, winnable, loose, material, points, list, explain, win, words, num};
})();
