/* The move teacher: says how good a move is and why.
   The engine supplies scores and lines. Every sentence here is checked against the rules or against the engine's own line.
   When no checked reason is found, the text says so. */
const Teach = (() => {
  const {V, N, side, other, uci, caps, best: see, take, flip, winnable, points} = Facts;
  const LV = {best: 'Best move', top: 'Excellent move', good: 'Good move', weak: 'Slightly weak move', bad: 'Bad move', awful: 'Very bad move'};
  const RANK = ['best', 'top', 'good', 'weak', 'bad', 'awful'];
  const winFor = (l, c) => c === 'w' ? Facts.win(l) : 100 - Facts.win(l);
  const mateFor = (l, c) => l.mate === null ? 0 : (l.mate > 0) === (c === 'w') ? Math.abs(l.mate) : -Math.abs(l.mate);
  const cpFor = (l, c) => l.mate !== null ? Math.sign(mateFor(l, c)) * 3000 : Math.max(-3000, Math.min(3000, c === 'w' ? l.cp : -l.cp));
  const ucis = m => m.from + m.to + (m.promotion || '');
  const and = a => Facts.list(a);
  // "a knight and two pawns"
  const things = a => { const c = {}; for (const t of a) c[t] = (c[t] || 0) + 1; return and('qrbnp'.split('').filter(t => c[t]).map(t => c[t] === 1 ? 'a ' + N[t] : ['', '', 'two', 'three', 'four'][c[t]] + ' ' + N[t] + 's')); };
  const mateIn1 = g => g.moves({verbose: true}).find(m => /#/.test(m.san));
  // follow an engine line and see what material it really wins or loses for the side that starts it
  function walk(fen, us) {
    const g = new Chess(fen), me = g.turn(), rows = [];
    let bal = 0;
    for (const u of us.slice(0, 12)) {
      const v = g.move(uci(u)); if (!v) break;
      const n = (v.captured ? V[v.captured] : 0) + (v.promotion ? V[v.promotion] - 1 : 0);
      bal += v.color === me ? n : -n;
      rows.push({v, bal, still: !g.in_check() && !winnable(g).length, over: g.game_over()});
    }
    const calm = i => { const a = rows[i + 1], b = rows[i + 2]; return rows[i].over || (a && b && !us[i + 3] ? !a.v.captured && !b.v.captured && rows[i + 2].still : a && b ? !a.v.captured && !b.v.captured && !a.v.promotion && !b.v.promotion : rows[i].still && !(a && (a.v.captured || a.v.promotion))); };
    const all = rows.map((r, i) => i).filter(calm), near = all.filter(i => i < 8), end = near[near.length - 1];
    // captures that start before move 8 are followed to their end, so that a loss just past the last quiet moment is not missed
    const cont = near.length && rows.slice(end + 1, 8).some(r => r.v.captured || r.v.promotion), ok = cont ? all.filter(i => i <= Math.max(8, all.find(j => j > end) ?? 0)) : near.length ? near : all.slice(0, 1);
    if (cont && ok[ok.length - 1] === end && Math.abs(rows[rows.length - 1].bal - rows[end].bal) > 0) ok.length = 0;
    if (!ok.length) return {rows, net: null, cut: rows.length, got: [], lost: [], pro: false};
    const net = rows[ok[ok.length - 1]].bal; let at = ok[ok.length - 1];
    for (let i = ok.length - 1; i >= 0 && rows[ok[i]].bal === net; i--) at = ok[i];
    return {rows, net, cut: at + 1, ...tally(rows.slice(0, at + 1).map(r => r.v), me)};
  }
  function tally(vs, me) {
    const got = [], lost = []; let pro = false;
    for (const v of vs) { if (v.promotion) pro = true; if (v.captured) (v.color === me ? got : lost).push(v.captured); }
    for (const same of [(a, b) => a === b, (a, b) => 'nb'.includes(a) && 'nb'.includes(b)]) for (let i = got.length - 1; i >= 0; i--) { const j = lost.findIndex(x => same(x, got[i])); if (j >= 0) { got.splice(i, 1); lost.splice(j, 1); } }
    return {got, lost, pro};
  }
  const swap = w => w.pro ? `come out ${points(Math.abs(w.net))} ${w.net > 0 ? 'ahead, with a pawn becoming a new piece on the way' : 'behind, with a pawn becoming a new piece on the way'}`
    : w.net > 0 ? `win ${things(w.got)}${w.lost.length ? ' for ' + things(w.lost) : ''}` : `lose ${things(w.lost)}${w.got.length ? ' and get only ' + things(w.got) : ''}`;
  // does a piece on a attack b on this board (ignoring whose turn it is and pins)?
  const attacks = (g, a, b) => {
    const p = g.get(a); if (!p || a === b) return false;
    const dx = b.charCodeAt(0) - a.charCodeAt(0), dy = b[1] - a[1], x = Math.abs(dx), y = Math.abs(dy);
    if (p.type === 'n') return x * y === 2;
    if (p.type === 'k') return Math.max(x, y) === 1;
    if (p.type === 'p') return x === 1 && dy === (p.color === 'w' ? 1 : -1);
    if (!((x === y && 'bq'.includes(p.type)) || (!(dx && dy) && 'rq'.includes(p.type)))) return false;
    for (let i = 1; i < Math.max(x, y); i++) if (g.get(String.fromCharCode(a.charCodeAt(0) + Math.sign(dx) * i) + (+a[1] + Math.sign(dy) * i))) return false;
    return true;
  };
  const between = (a, m, b) => { const X = s => s.charCodeAt(0), dx = X(b) - X(a), dy = b[1] - a[1], ex = X(m) - X(a), ey = m[1] - a[1]; return dx * ey === dy * ex && ex * dx + ey * dy > 0 && Math.max(Math.abs(ex), Math.abs(ey)) < Math.max(Math.abs(dx), Math.abs(dy)); };
  const DIR = {b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]]}; DIR.q = [...DIR.b, ...DIR.r];
  const step = (a, d, i) => { const f = String.fromCharCode(a.charCodeAt(0) + d[0] * i), r = +a[1] + d[1] * i; return f < 'a' || f > 'h' || r < 1 || r > 8 ? null : f + r; };
  // squares a knight, bishop, rook or queen can go to, ignoring pins
  const reach = (g, a) => { const p = g.get(a); let n = 0; if (!p) return 0;
    if (p.type === 'n') { for (const d of [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]) { const q = step(a, d, 1), x = q && g.get(q); if (q && (!x || x.color !== p.color)) n++; } return n; }
    for (const d of DIR[p.type] || []) for (let i = 1; ; i++) { const q = step(a, d, i), x = q && g.get(q); if (!q || (x && x.color === p.color)) break; n++; if (x) break; } return n; };
  // the enemy piece that a line piece on a holds in front of its king
  const pinned = (g, a) => { const p = g.get(a); for (const d of (p && DIR[p.type]) || []) { let hit = null; for (let i = 1; ; i++) { const q = step(a, d, i); if (!q) break; const x = g.get(q); if (!x) continue; if (x.color === p.color) break; if (hit) { if (x.type === 'k') return {sq: hit, type: g.get(hit).type}; break; } if (x.type === 'k') break; hit = q; } } return null; };
  const pawns = (g, c, f) => { const o = []; for (let r = 2; r < 8; r++) { const p = g.get(f + r); if (p && p.type === 'p' && p.color === c) o.push(r); } return o; };
  const passed = (g, sq, c) => [-1, 0, 1].every(d => { const f = String.fromCharCode(sq.charCodeAt(0) + d); return f < 'a' || f > 'h' || pawns(g, other(c), f).every(r => c === 'w' ? r <= +sq[1] : r >= +sq[1]); });
  const few = fen => (fen.split(' ')[0].match(/[nbrq]/gi) || []).length <= 5;
  const HOME = {n: 'bg', b: 'cf', r: 'ah', q: 'd', k: 'e'};

  // what a move does on the board, all worked out from the rules. big: a concrete reason; small: a general principle
  function does(fen, u, last) {
    const g = new Chess(fen), me = g.turn(), op = side(other(me)), wasCheck = g.in_check(), hung = Facts.loose(g) || [], early = +fen.split(' ')[5] <= 12;
    const bf = new Chess(flip(fen)), mate0 = wasCheck ? null : mateIn1(bf), old = winnable(g).map(x => x.sq), myMate = !!mateIn1(g);
    const m = g.move(uci(u)), big = [], small = []; if (!m) return {big, small};
    if (g.in_checkmate()) return {m, big: ['It is checkmate.'], small, mate: true};
    const chk = g.in_check(), back = see(g, m.to).net, now = winnable(g), pc = N[m.piece], safe = !back, hit = caps(g, m.to), firm = safe && hit.every(x => V[x.piece] > V[m.piece]), eq = safe && !m.captured && hit.find(x => x.piece === m.piece || ('nb'.includes(x.piece) && 'nb'.includes(m.piece)));
    if (m.captured) {
      const net = V[m.captured] - back, re = caps(g, m.to).length;
      if (last && last.captured && last.to === m.to) big.push(`It takes back on ${m.to}, where ${op} had just taken a ${N[last.captured]}.`);
      else if (!re) big.push(`It takes the ${N[m.captured]} on ${m.to}, and nothing can take back.`);
      else if (!back) big.push(`It takes the ${N[m.captured]} on ${m.to}. ${op} could take back, but would lose more than it gains there.`);
      else if (net > 0) big.push(`It takes the ${N[m.captured]} on ${m.to}. Even if ${op} takes back, you come out ${points(net)} ahead on that square.`);
      else if (net === 0) big.push(`It starts an even trade on ${m.to}.`);
      else big.push(`It takes the ${N[m.captured]} on ${m.to} with a more valuable piece that can be taken back.`);
    }
    if (m.promotion) big.push(`The pawn becomes a ${N[m.promotion]}.`);
    if (wasCheck) big.push(m.piece === 'k' ? 'It moves the king out of check.' : m.captured ? 'It ends the check by taking.' : 'It blocks the check.');
    const h = new Chess(flip(g.fen())), th = winnable(h).filter(x => !old.includes(x.sq) || (x.by.from === m.to && V[x.piece] > 1)), mine = th.filter(x => x.by.from === m.to && (x.net > 1 || !early));
    const kf = firm && chk && mine.length === 1 && attacks(g, m.to, kingOf(g, other(me))), pin = !chk && safe && pinned(g, m.to), was = pin && pinned(new Chess(fen), m.from);
    if (chk && !kf) big.push(`It gives check, so ${op} has to answer that first.`);
    if (firm && mine.length > 1) big.push(`It is a fork: the ${pc} on ${m.to} attacks the ${and(mine.slice(0, 3).map(x => `${N[x.piece]} on ${x.sq}`))} at the same time.`);
    else if (kf) big.push(`It is a fork: it gives check, and the ${pc} attacks the ${N[mine[0].piece]} on ${mine[0].sq} at the same time.`);
    else if (!chk) {
      const mt = !myMate && mateIn1(h), t = th.filter(x => x.net > 1 || !early).filter(x => x.by.from !== m.to || firm)[0];
      if (mt) big.push(`It threatens checkmate with ${mt.san}.`);
      if (t) big.push(`It threatens to win the ${N[t.piece]} on ${t.sq} with ${t.by.san}.`);
    }
    if (pin && pin.type !== 'p' && !(was && was.sq === pin.sq)) big.push(`It pins the ${N[pin.type]} on ${pin.sq}: if that piece steps out of the line, the king is attacked.`);
    if (eq && !chk) big.push(eq.piece === m.piece ? `It offers to trade ${N[m.piece]}s.` : `It offers to trade your ${pc} for the ${N[eq.piece]}.`);
    if (mate0 && !chk && !mateIn1(g)) big.push(`It stops a checkmate. ${op} was threatening ${mate0.san}.`);
    if (!chk) {
      const own = hung.find(x => x.sq === m.from), left = now.map(x => x.sq);
      if (own && !left.includes(m.to) && !m.captured) big.push(`It moves the ${pc} out of danger. ${op} was threatening to win it.`);
      const s = hung.filter(x => x.sq !== m.from && !left.includes(x.sq) && g.get(x.sq)).sort((a, b) => b.net - a.net)[0];
      if (s) big.push(`It deals with the threat to your ${N[s.piece]} on ${s.sq}.`);
    }
    const r1 = me === 'w' ? '1' : '8';
    if (/[kq]/.test(m.flags)) small.push('It castles. The king leaves the centre, and the rook comes closer to the middle.');
    if (early && !m.captured && 'nb'.includes(m.piece) && m.from[1] === r1 && HOME[m.piece].includes(m.from[0])) small.push(`It develops: the ${pc} leaves its starting square, where it was doing little.`);
    if (early && m.piece === 'p' && !m.captured && /^[de][45]$/.test(m.to)) small.push('It puts a pawn in the centre, which gives your pieces more room.');
    if (m.piece === 'r' && safe) { const f = m.to[0], a = pawns(g, me, f).length, b = pawns(g, other(me), f).length; if (m.from[0] !== f && !a) small.push(b ? `The rook now stands on the ${f}-file, where you have no pawn in its way.` : `The rook takes the open ${f}-file, a column with no pawns.`); }
    if (m.piece === 'p' && !m.captured) { const b0 = new Chess(fen); for (const f of 'cf') { const q = f + r1, x = g.get(q); if (x && x.type === 'b' && x.color === me && !reach(b0, q) && reach(g, q)) small.push(`It opens a path for the bishop on ${q}.`); } }
    if (safe && 'nbrq'.includes(m.piece)) { const a = reach(new Chess(fen), m.from), b = reach(g, m.to); if (b >= a + 3) small.push(`The ${pc} becomes more active: it reaches ${b} squares from ${m.to}, and had ${a} before.`); }
    if (m.piece === 'p' && !m.promotion && passed(g, m.to, me)) small.push(`The pawn on ${m.to} is a passed pawn: no enemy pawn can block it or take it on the way to the last row.`);
    if (m.piece === 'k' && few(fen) && !/q/i.test(fen.split(' ')[0]) && !wasCheck && !/[kq]/.test(m.flags)) { const mid = s => Math.max(Math.abs(s.charCodeAt(0) - 100.5), Math.abs(s[1] - 4.5)); if (mid(m.to) < mid(m.from)) small.push('It brings the king closer to the centre. With few pieces left, the king is a strong piece.'); }
    return {m, big, small, safe, chk, now};
  }
  const kingOf = (g, c) => { for (const f of 'abcdefgh') for (let r = 1; r < 9; r++) { const p = g.get(f + r); if (p && p.type === 'k' && p.color === c) return f + r; } };
  const HABIT = k => Coach.KINDS[k][2];
  const NOWORDS = 'The rest of the reason comes from the engine looking many moves ahead. I can\'t put it into simple words reliably, so I won\'t guess.';

  // why a good move is good. Returns sentences, the part of the line worth showing, and a capture that looks scary
  function praise(fen, L, last, top) {
    const d = does(fen, L.pv[0], last), me = fen.split(' ')[1], op = side(other(me)), w = walk(fen, L.pv), out = [], mt = mateFor(L, me);
    if (mt < 0) return {why: [`${op} can force checkmate whatever you play. This move holds out about as long as possible.`], cut: Math.min(L.pv.length, -2 * mt + 1), m: d.m};
    if (d.mate) return {why: d.big, cut: 1, m: d.m};
    const forced = mt > 0;
    if (forced) out.push(`It forces checkmate, whatever ${op} plays.`);
    const re = last && last.captured && last.to === d.m.to && d.m.captured, first = d.m.captured && !re ? V[d.m.captured] - see(after(fen, L.pv[0]), d.m.to).net : 0;
    const big = [...d.big]; let next = '';
    if (!forced && w.net > 0) for (const i of [2, 4]) if (!next && i < w.cut) { const f = new Chess(fen); let p; for (const x of L.pv.slice(0, i)) p = f.move(uci(x)); const e = does(f.fen(), L.pv[i], p), t = e.big.find(x => /^It (is a fork|is checkmate|takes the)/.test(x)); if (t) next = `The point comes with ${e.m.san}. ${t}`; }
    if (!forced && w.net > 0 && !re && w.net > Math.max(first, 0)) big.push(`In the engine's line you ${swap(w)}.`);
    if (!forced && w.net !== null && w.net < 0) big.push(top ? `In the engine's line you still ${swap(w)}. The other moves the engine looked at are no better.` : `In the engine's line you ${swap(w)}, and the engine still rates the position almost as highly as after its first choice.`);
    if (next && !re && w.net > Math.max(first, 0)) big.splice(big.length - 1, 0, next);
    if (big.length > 4) big.splice(3, big.length - 4);
    out.push(...big, ...d.small.slice(0, Math.max(0, 3 - big.length)));
    const plain = !forced && !big.length;
    if (plain) out.push(out.length ? NOWORDS : (w.net === null || w.net < 0 ? 'It makes no direct threat. ' : 'It makes no direct threat, and it does not lose anything. ') + NOWORDS);
    // a capture the learner might worry about, that the engine's line does not play
    const sc = d.now && d.now.filter(x => x.net > 1 && !(x.sq === d.m.to && d.m.captured && V[d.m.captured] - x.net >= 0))[0];
    const scare = sc && !forced && ucis(sc.by) !== L.pv[1] ? {fen: after(fen, L.pv[0]).fen(), u: ucis(sc.by), san: sc.by.san, piece: N[sc.piece], sq: sc.sq} : null;
    if (sc && !forced && ucis(sc.by) === L.pv[1]) out.push(`${op} can take your ${N[sc.piece]} on ${sc.sq}. The engine has counted that in, so follow the line to see what you get for it.`);
    return {why: out, cut: forced ? Math.min(L.pv.length, 2 * mt - 1) : plain ? Math.min(5, L.pv.length) : Math.min(L.pv.length, Math.max(w.cut, 3)), m: d.m, scare, plain};
  }
  const after = (fen, u) => { const g = new Chess(fen); g.move(uci(u)); return g; };
  // the answer to a scary capture: l is the engine's line after it, base the score of the move itself
  function calm(sc, l, base, me) {
    if (!l || !l.pv[0] || winFor(l, me) < base - 4) return '';
    const v = new Chess(after(sc.fen, sc.u).fen()).move(uci(l.pv[0])), mt = mateFor(l, me);
    const head = `Your ${sc.piece} on ${sc.sq} looks loose, but it is not a problem. If ${sc.san}, you answer ${v.san}`;
    if (mt > 0) return head + (mt === 1 ? ', which is checkmate.' : ` and force checkmate in ${mt}.`);
    const c = new Chess(sc.fen).move(uci(sc.u)), d = does(after(sc.fen, sc.u).fen(), l.pv[0], c);
    return head + '. ' + (d.big.find(x => /^It (is a fork|takes the|threatens checkmate)/.test(x)) || d.big[0] || 'The engine says your position is still just as good, though I can\'t give a simple reason.');
  }

  // why the learner can't simply take back: l is the engine's line after the recapture
  function retort(q, l, base, me) {
    const f = after(q.fen, q.u); if (f.in_checkmate() || !l || !l.pv[0] || winFor(l, me) > base + 3) return '';
    const v = new Chess(f.fen()).move(uci(l.pv[0])), op = side(other(me)), mt = -mateFor(l, me);
    if (mt > 0) return `If you take back with ${q.san}, ${op} plays ${v.san}${mt === 1 ? ', which is checkmate' : ` and forces checkmate in ${mt}`}.`;
    const t = does(f.fen(), l.pv[0], new Chess(q.fen).move(uci(q.u))).big.find(x => !/\byou/i.test(x) && !/^It takes back/.test(x));
    return `If you take back with ${q.san}, ${op} plays ${v.san}.` + (t ? ' ' + t : ' The engine says that is no better for you.');
  }
  // what goes wrong after a weaker move
  function blame(fen, M, B, last) {
    const me = fen.split(' ')[1], op = side(other(me)), u = M.pv[0], g = after(fen, u), v = new Chess(fen).move(uci(u)), at = g.fen(), rep = M.pv[1], out = [];
    const ma = -mateFor(M, me), mb = mateFor(B, me), w = walk(fen, M.pv), b = walk(fen, B.pv), g0 = new Chess(fen), hung = Facts.loose(g0) || [];
    const r = rep && new Chess(at).move(uci(rep)), base = {cut: Math.min(M.pv.length, Math.max(2, w.cut)), m: v};
    if (g.in_stalemate()) return {...base, cut: 1, why: [`${op} has no legal move and is not in check. That is stalemate, so the game is a draw.`], kind: 'endgame'};
    if (g.game_over()) return {...base, cut: 1, why: ['The game is a draw after this move.'], kind: 'endgame'};
    if (ma > 0 && r) {
      const old = !g0.in_check() && mateIn1(new Chess(flip(fen)));
      out.push(ma === 1 ? `${op} can play ${r.san}, which is checkmate.` : `${op} can force checkmate in ${ma}, starting with ${r.san}.`);
      if (ma === 1 && old && old.to === r.to && old.from === r.from) out.push('That threat was already on the board, and this move does not stop it.');
      if (mateFor(B, me) < 0) out.push('Checkmate was coming anyway, but this lets it come sooner.');
      return {...base, cut: Math.min(M.pv.length, 2 * ma), why: out, kind: 'mateAllow'};
    }
    const bn = b.net === null ? 0 : b.net, mn = w.net;
    if (mn !== null && mn < 0 && mn < bn && r && !(mb > 0 && mb < 4 && mn > -3)) {
      let kind = 'quiet';
      const tk = r.captured ? take(new Chess(at), r) : null, t = tk ? tk.net : 0, onSq = tk && r.to === v.to ? (v.captured ? V[v.captured] : 0) - t : 0;
      const ra = new Chess(at); ra.move(r.san); const can = r.captured ? caps(ra, r.to) : [];
      const lose = onSq < 0 ? swap({net: onSq, ...tally([v, ...tk.seq], me)}) + (mn < onSq ? `. Later in the engine's line you lose even more` : '') : swap(w);
      if (r.captured && t > 0 && r.to === v.to) {
        const guard = guards(g, r.to, me);
        if (v.captured) { out.push(`You take the ${N[v.captured]} on ${v.to}, but ${op} takes back with ${r.san}. ${onSq < 0 ? 'Counting the captures there' : 'In the engine\'s line'}, you ${lose}.`); kind = 'trade'; }
        else { out.push(`${op} can simply take the ${N[v.piece]} with ${r.san}. ${can.length ? 'You can take back, but you still' : guard ? 'You can\'t take back, so you' : 'Nothing of yours guards that square, so you'} ${lose}.`); kind = 'hung'; }
      } else if (r.captured && t > 0) {
        const pre = hung.find(x => x.sq === r.to), what = `your ${N[r.captured]} on ${r.to}`;
        out.push(`${op} answers ${r.san} and takes ${what}. You ${swap(w)}.`);
        if (pre) { out.push('It was already in danger before your move, and this move does not deal with that.'); kind = 'threat'; }
        else if (attacks(g0, v.from, r.to)) { out.push(`Before your move, the ${N[v.piece]} on ${v.from} was guarding it.`); kind = 'loose'; }
        else if (between(r.from, v.from, r.to)) { out.push(`Your ${N[v.piece]} on ${v.from} was standing in the way. Once it moved, the line was open.`); kind = 'loose'; }
        else kind = 'loose';
      } else {
        const a = new Chess(at); a.move(r.san); const f = winnable(new Chess(flip(a.fen()))).filter(x => x.by.from === r.to), nx = w.rows.slice(2, w.cut).find(x => x.v.color === r.color && x.v.captured && (!r.captured || x.v.to !== r.to));
        const chk = a.in_check(), direct = chk && attacks(a, r.to, kingOf(a, me)), safe = !see(a, r.to).net && caps(a, r.to).every(x => V[x.piece] > V[r.piece]);
        if (safe && nx && nx.v.from === r.to && (f.length > 1 || (direct && f.length)) && f.some(x => x.sq === nx.v.to)) { out.push(`${op} answers ${r.san}, which is a fork. It attacks your ${and([...(direct ? ['king'] : []), ...f.slice(0, 3).map(x => `${N[x.piece]} on ${x.sq}`)])} at the same time, and you can't save everything.`); kind = 'fork'; }
        else { out.push(`${op} answers ${r.san}${chk ? ' with check' : ''}.`); kind = 'tactic'; }
        if (kind !== 'fork' && nx) out.push(`${chk && !r.captured && nx === w.rows[3] ? 'You have to deal with the check first, and then' : 'Later in the line,'} ${nx.v.san} takes your ${N[nx.v.captured]} on ${nx.v.to}.`);
        out.push(`${w.cut > 2 ? 'In the engine\'s line you' : 'You'} ${swap(w)}.`);
        if (r.captured && can[0] && M.pv[2] !== ucis(can[0])) base.ask = {fen: ra.fen(), u: ucis(can[0]), san: can[0].san};
      }
      if (mb > 0) out.push(`You also had a forced checkmate${mb < 6 ? ' in ' + mb : ''}.`);
      else if (bn >= 3) out.push('You also missed a move that wins material.');
      if (bn < 0) out.push(`You were going to lose something anyway, but this loses more.`);
      return {...base, why: out, kind};
    }
    if (mb > 0) return {...base, why: [`The problem is what you missed. You had a forced checkmate${mb < 6 ? ' in ' + mb : ''} here.`], kind: 'mateMiss', missed: true};
    if (b.net !== null && mn !== null && bn > 0 && bn > mn) {
      const c = new Chess(fen).move(uci(B.pv[0])), free = c.captured && take(new Chess(fen), c).net > 1;
      if (last && last.captured && c.to === last.to) return {...base, why: [`${op} had just taken your ${N[last.captured]} on ${last.to}, and you could take back. After your move, that chance may be gone.`], kind: 'freebie', missed: true};
      return {...base, why: [mn > 0 && winFor(M, me) >= 50 ? `This wins something, but there was a move that wins more.` : `The problem is what you missed. There was a move that lets you ${swap(b)}.`], kind: free ? 'freebie' : 'tactic', missed: true};
    }
    if (mn === null) return {...base, cut: Math.min(M.pv.length, 8), why: [...(r ? [`${op} answers ${r.san}.`] : []), 'Pieces are still being taken at the end of the engine\'s line, so I can\'t give you a clean count. Step through the line and compare it with the best move.'], kind: '', plain: true};
    // nothing is lost by force: only say what can be checked
    const cr = f => [...f.split(' ')[2]].filter(x => (x < 'a') === (me === 'w')).length;
    if (r) { const a = new Chess(at); a.move(r.san); const hit = !a.in_check() && winnable(new Chess(flip(a.fen()))).find(x => x.sq === v.to && x.by.from === r.to), n = w.rows[2]; if (hit && n && n.v.from === v.to) out.push(`${op} answers ${r.san}, which attacks the ${N[v.piece]} you just moved. You have to spend another move on it.`); }
    if (cr(fen) > cr(at) && !/[kq]/.test(v.flags) && +fen.split(' ')[5] < 20) out.push(cr(at) ? 'You can now castle on one side only.' : 'You can no longer castle.');
    if (r && !out.length) { const e = does(at, rep, v).big.find(x => !/\byou/i.test(x) && !/^It (takes back|starts|blocks|moves the king out|ends the check)/.test(x)); if (e) out.push(`${op} answers ${r.san}. ${e}`); }
    out.push(out.length ? NOWORDS : (mn < 0 ? '' : 'The engine\'s line does not lose any material for you. ') + 'The engine simply finds your position worse after this move. I can\'t put its full reason into simple words reliably, so I won\'t guess.');
    return {...base, cut: Math.min(M.pv.length, 5), why: out, kind: '', plain: true};
  }
  const guards = (g, sq, c) => { for (const f of 'abcdefgh') for (let r = 1; r < 9; r++) { const p = g.get(f + r); if (p && p.color === c && attacks(g, f + r, sq)) return true; } return false; };

  /* fen: position; u: the move played; lines: the engine's best lines there; aft: the engine's line after u, if u is not in lines;
     last: the move before, if known */
  function judge(fen, u, lines, aft, last) {
    const g = new Chess(fen), me = g.turn(), B = lines[0], v = g.move(uci(u)); let M = lines.find(l => l.pv[0] === u);
    if (g.in_checkmate()) return {lv: 'best', name: LV.best, m: v, M: {cp: null, mate: me === 'w' ? 1 : -1, pv: [u]}, why: ['It is checkmate. The game is over.'], cut: 1, others: [], habit: ''};
    if (g.game_over()) M = {cp: 0, mate: null, pv: [u]};
    if (!M) { if (!aft) return null; M = {...aft, pv: [u, ...aft.pv]}; if (M.mate !== null && mateFor(M, me) > 0) M.mate += Math.sign(M.mate); }
    const w0 = winFor(B, me), w1 = winFor(M, me), d = w0 - w1, cd = cpFor(B, me) - cpFor(M, me), ma = mateFor(M, me), mb = mateFor(B, me);
    let n = u === B.pv[0] ? 0 : d < 2 && cd < 30 ? 1 : d < 6 ? 2 : d < 11 ? 3 : d < 20 ? 4 : 5;
    if (n && n < 3 && cd >= 200 && !(mb > 0)) n = 3;              // already winning or lost, but it still gives a lot away
    if (n && mb > 0 && ma > 0) n = ma <= mb + 1 ? 1 : 2;          // both force mate
    if (n && mb < 0 && ma < 0) n = -ma >= -mb - 1 ? 2 : 3;        // both get mated
    if (n && n < 3 && mb > 0 && mb < 4 && !(ma > 0)) n = 3;       // a short checkmate was missed
    const lv = RANK[n], ok = lines.filter(l => l.pv[0] !== u && w0 - winFor(l, me) < 3 && cpFor(B, me) - cpFor(l, me) < 50);
    const san = l => new Chess(fen).move(uci(l.pv[0])).san, legal = new Chess(fen).moves().length;
    const J = {lv, name: LV[lv], m: v, M, B, base: w1, me, others: ok.map(san), only: legal === 1};
    if (n < 3) { const p = praise(fen, M, last, n === 0); Object.assign(J, p); const x = lines[1];
      if (J.only) J.note = 'It was also the only legal move.';
      else if (n === 0 && x) { const gap = w0 - winFor(x, me); if (gap >= 11) J.note = `It was the only good move here. The next one, ${san(x)}, is much worse.`; else if (ok.length) J.note = `Other moves are about as good: ${and(ok.slice(0, 3).map(san))}.`; }
      else if (n) J.note = `The engine's first choice was ${san(B)}, but the difference is ${n === 1 ? 'tiny' : 'small'}.`;
      return J; }
    Object.assign(J, blame(fen, M, B, last)); J.habit = J.kind && J.kind !== 'quiet' ? HABIT(J.kind) : '';
    if (J.missed && w1 >= 40) J.name = 'Missed chance';
    const dd = does(fen, u, last), good = [...dd.big.filter(t => /^It (gives check|threatens|stops a checkmate|moves the \w+ out|deals|is a fork|pins)/.test(t)), ...dd.small.filter(t => /^It (castles|develops|puts)/.test(t))];
    J.idea = good[0] || ''; if (n === 3 && w0 >= 95 && w1 >= 90) J.note = 'You are still winning easily, so this costs little.'; else if (n === 3 && w0 <= 8) J.note = 'You were already losing here, so the result may not change.';
    return J;
  }
  // puzzles whose first position is still a normal game: nobody is far ahead and there is a real choice (checked with the engine)
  const DAILY = 'Bc8Ls Fhrt0 Q428s MDNhR 3hbXY Jfv15 4MaNE bCT2G 4ipLV kN17e LCB3U ebHHj IJamO iPmZ5 YvTVD T2efR z6H79 6ozfH kC7Fy LdphH H6mQg vLASm XaARU WzHOS 83ZbY QsPp8 RgDde zDMDw mQLZL XWcl1 L9xwp N3urK CSAzz HEUPu pCXNV kdhhf app4 app8 app12 app16 app21 app26 app30 app34 app38 app46 app52 app57 app61 app65 app69 app74 app78 app84 app90 app94 app99 app103 app108 app113 app118 app122 app127 app132 app136 app140 app144 app148 app153 app160 app164 app168 app172 app178 app182 app186 app190 app194 app198 app204 app209 app213 app218 app222 app226 app230 app235 app240 app245 app249 app254 app259 app269 app274 app280 app288 app296 app301 app305 app310 app314 app318 app322 app327 app332 app337 app343 app350 app355 app359 app366 app370 app375 app381 app385 app390 app394 app398 app402 app406 app411 app415 app421 app426 app430 app434 app440 app447 app452 app2 app49 app83 app106 app128 app157 app202 app236 app261 app277 app290 app309 app339 app365 app387 app424 app443 ZXVLG snpPh pUDTm 3P3uD cYPbK rNqrs xFsKm bYXcx HKIFI 49vxy eTCzI t0snD uEHpH 6ZgRE wgR0N xQ0jN 30839 xsTth 4rjLq KZ2aY KZCUH ZZPvs eulIJ 6VV22 95Bz9 KPYpY MsTqt XM53W 7JOHv jW6GO QJpgX sSAAN go8LF 6pOGL nqz3O 60wjc 24DDQ vbKrI sklXS DBr3z 1oq7y eowa5 RG55a zkSj7 ucYbq pqhBP hfMHE eQFpC 5HdYt 7Da16 95XoT ClIp7 HnQRv D3B5h INFt0 p9WzU FPeqc w1Xok vmf6Q 8MWDU HzFYq 7IBYl Wnt6R dCjBK kbnN6 Soq0s 56yoS JP4rT mu3Ab h06AQ f0qcA 6xsOt ofvdm 6mmdQ Jqtx1 1byqg gj4wP u7Cp7 0DC0x 1ZHJw ZMTE6 ca8Hw K0HEl SjLBG sMn5Y uqpql 9hEbr 49e7p ypEGD 683BQ YuR0f arxic 7yEbQ iDq2c 524JC gRmqH QBVJC 7mQ5N Q9FvX ejsoo WTgo5 LHBno ytwcN Q2iLs zXXsx F5Qoc tAz1e fXz1V 2O7HZ vD6f2 kSSum ra0yO 6DB9G FZnig 3pwaP bUQVw df8bI VKumJ dDhjF QpOvd pjRsE 2MA4A wTU29 wB17X cFAgO NGSWR G0tiu iZ8G7 rWbfh J5Oac NWNYj NXwsh OGD2E 9WuCL 1KfD5 SfxjH DThD9 DrN12 NEsrm qcAS5 dqPT8 bZhxE uXb57 1M8D7 S4M0J xdyDA OiMRA HV929 UjRPw 0lgWX Ue4Lp sUNKR uYUoU S4IAd mB6RY Pe6G5 0kDWS fSRMO LarSA yqgUl 5897U 8DZR5 iUdxT qJ6vW fq6An 3bfR2 fKs57 EfdXB lAZvO blUuz Xs9qn 0GEB2 ndPUR eQy7i 7K6hD Dyr2X uyXdP 0WpWF vSPjP Z3zOr LbqW9 X3omc rqZTd 5Z4Lc uydJC BpjDm NcpC2 0PcuK gyFRR QEm3b Idovv dPLju gLXLF bf3Be kRJtw 04q0u uWUB1 0lLwr cV1wq 0Y3oP IzkXl 4A0A8 roZCb YXXyT jYdrb app5 app9 app13 app17 app23 app27 app31 app35 app39 app43 app48 app54 app58 app62 app66 app70 app75 app79 app87 app91 app95 app100 app104 app109 app114 app119 app123 app129 app133 app137 app141 app145 app150 app156 app169 app173 app179 app183 app187 app191 app195 app199 app205 app210 app215 app219 app223 app227 app232 app237 app241 app246 app250 app255 app260 app265 app270 app275 app281 app292 app297 app302 app306 app311 app315 app319 app323 app329 app333 app338 app345 app351 app356 app360 app367 app372 app376 app382 app386 app391 app395 app399 app403 app408 app412 app417 app427 app431 app435 app441 app448 app453 app18 app53 app85 app110 app149 app175 app208 app243 app268 app291 app326 app341 app352 app371 app407 app438 app446 vZXQ2 FJsqi u7Jds TGvPe rD1Cj uEOqf ijtDo 6Lptr c8jTg 23mTu X9lia NKiEN XZZbt Cu7jP f6WkG r0Pfk LaBjG u5fca Dxw1r B0ZNe x3ARj 5Q6Pb vIq5k YXeEx nLzmr 8AL2h 43Q3U NtFPE Ur7xM nSH1A mJDcO hA7jw YV1fl qfbAZ DrIZb LSwHr BZTmH WKHNW HKxje GfpaH rMRGZ ufDbz 0vt8c Gq9Cy rXjIK yte93 RwJRh sh8in EGWzF kga2R Q5D4A 4FRJG rvjDt 4kcky WHOQX Fywhw hJUup 1yx4w Kgs2B bTn5U NlP4b nnqpM q80fo rlS4a drIMU YAG22 Eg2rF PEPiN Db5Fv 7td2b kS2Q6 bDnbO d3twI FwvK6 9FxX2 FYIRr DrAoL f9tv3 IZAY2 ICKXh w40bG b1m6c k5OYw DMve8 YYmI5 fKhdQ sXdCc YylQr aM7a8 SQj7E trovx pITZ3 Fj6VV JBgHp 9dty7 J0TxR zgXjA QaMAS CIamA M824L zmwxR xDiuA OdvST EeKIl u3Wc0 X4p1Y K4xB0 VZ7KP IIaid lkmPF NS3WK E4zgr vTjCP faZAS 2u5a3 GC60H hSoYq 883xq VC5cS 3Fqz4 OkUUP IcFmo aqvwn FsbiQ f4Lfl eiZ0M weVzQ quPFB jAGRV er7RA IZg8e MKCXC ag7rF Oqw6T 8ZdpE 6ByYN ItSTV 2rqHB MIDKY 2Jfm0 AAT0j TrJUi 2ciHU I1gYJ us5Qb LsJzM EHFmO LoNwO 8szH0 DBKIe iWkT1 PMGTB 4PYCh X2e51 IBV2J dpJqe MH4BD xQ1oo mK5zx sr0Yy vDVLM Cemh2 ugpuB AnbmI zJKxq uPqBY Xl23Y xaIMq 1nUO4 EDXa8 afqgO R1BXW cK1m1 atpE4 kosB6 bzZw3 vBwrm H0Pl4 goJF3 hyqgs hMmie vYOUH aJulG CL3EP Baw3J BnMQ6 MSBQ8 VdjUH sbJbw mI3Ah 6dDu1 slHMO MK05T YjIJa h2pTH J8KAJ E9TU5 5rKip kCYzA ORxo3 ja5r5 ZYdBW oLm5I MH01d 13pj2 nYF0f Q9ZeU app1 app6 app10 app14 app19 app24 app28 app32 app36 app40 app44 app50 app55 app59 app63 app67 app71 app76 app81 app88 app92 app96 app101 app105 app111 app115 app120 app125 app130 app134 app138 app142 app146 app151 app158 app162 app166 app170 app174 app180 app184 app188 app192 app196 app201 app206 app216 app220 app224 app228 app233 app238 app242 app247 app251 app256 app262 app266 app271 app278 app283 app293 app298 app303 app307 app312 app316 app320 app324 app330 app334 app340 app346 app353 app357 app363 app368 app373 app377 app383 app388 app392 app396 app400 app404 app409 app413 app419 app423 app428 app432 app436 app444 app449 app454 app22 app73 app86 app116 app154 app177 app214 app253 app272 app287 app295 app328 app344 app361 app378 app416 app439 app450 oY29r ERntX wQTHH t2Zw8 hmsI6 auG1p mtXqa U7IuZ MKKVk cPZur m2aeI S3eOe TMBwD PeMod D587f HKadb mTGx4 a0kzR tHxyJ bXl7K 7vjpA xddrO uTcvG KMgC1 Kfzvj Jmx78 orjzh Xypt7 qyziG yzAXL wduxv HMZiO En2NL pLAWD qDOKU wVNjF ymcYc kNmxm ELUs6 OWU1S xLmjE jqsnl 3odvQ ZC0uK l6tLj BzPP3 Y3Ech uIPlq H88NX 6aG2u vpiVh 46F0C ufqZ3 Yyt6X Ck0RB 7oApw 1jwCv KNEve oFzhT lPNnp qQcBq KDVb6 9JpLi rZ960 9A6fb aNO0W HLLyj fcaiq 4Ubf6 85MxF 35PSg tewjc s5ejg uV53U zDgqy Oqi5H yJaZy mDlAP cM2ys O6Y6N pVwyE I5eYK BbJcX VJEDB tX6Id VJUwR fBBYt iKKrD mQON9 Q2pTm lnKIe z4AAB QjRyK dNQzk jNeJs oRrVp B1T3h IsoUm irxDi wgjvd wplz1 hHMpa FgQ6g H7AkR grJyU kT4iG GfxEP MQMOP eBBMW V7qj2 wGi5K JMhZv ijVAv MOuWU bm2Oc 82eSs WTHN1 VwYO8 xI8CQ 8fYPx bdsYA enDRE G4JhH Ru9Ws wdDwr EIGgF Zk9kf ZkJpz Q4jS8 3lvEQ MZ6Pc oYb4V RSmrb J699g 6FUiE jc79Y RTkGA P4ZIo k4Sxr m8P8S Yhhkv smucK cbPcq BWBXY LlQ9H LoBQY 6MDUr ePH1H PfuNn VTN4H MRWA1 VuJwt KGmzQ zl5XD oK0xl fcMFN meqnq k76zU AJ4sw Svb9v WaNMN DYdxX QetYA W0Mxq Dptrv PX3Lr apd39 Rewjz f8k7a 2crmn mf4Qp kYEXt Ajbgb Mhnml H67H0 app7 app11 app15 app20 app25 app29 app33 app37 app41 app45 app51 app56 app60 app64 app68 app72 app77 app82 app89 app93 app98 app102 app107 app112 app117 app126 app131 app135 app139 app143 app147 app152 app159 app163 app167 app171 app176 app181 app185 app189 app193 app197 app203 app207 app212 app217 app221 app225 app229 app234 app239 app244 app248 app252 app258 app263 app267 app273 app279 app284 app294 app299 app304 app308 app313 app317 app321 app325 app331 app335 app342 app349 app354 app358 app364 app369 app374 app380 app384 app389 app393 app397 app401 app405 app410 app414 app420 app425 app429 app433 app437 app445 app451 1fSFn app47 app80 app97 app124 app155 app200 app231 app257 app276 app289 app300 app336 app347 app362 app379 app418 app442 7Lx1z eN1Ve 1zoHz zmBzz gLXCp 5FRJb 8r4rc SpT8p vmqJM tAo02 of1Pq sJqDT tG86b EFtpn Aw7Vn h1x6n U33C9 ve5kW vxjwF ehNIZ flSSA xB2Pq acLR6 FGalf ehO2z YayTn T2JIR 8Vr5Z pTBWd eaokh VkCTO nM9S9 XJYS0 YHsPJ NyqzC QVcQC hrNVr EcfcT xZSXM HfQCe RCLMB mXJnY BS2fp 6oe9K GDy9X XP4yM p1nEz WPxsy LyMxr ULwK5 3r8xM wLHcT Y4o5E fUjM0 DmENw CQOOW UyJtQ 2eM9s O3VaW 8rIlv XNGco TPMPe noasf wGqHn XiPwG cmyC9 kdr4a Qz0Fp RExx5 7TC8J qy8Uv Yapw6 CKroh FIStC arQA9 LDIfb YiQdH 9dIzK s6sIQ OXFtR eQapb x198C sie7C gKoGy KtyFN kixYj 60wgf kpCxr sbunh c8ebE JYOtF d7EVL Ggwdo BxQBz ZvgVB aLp7G S52PY m1dF3 c8VhI 9F0yL ca0Xh 5Dtxt zSxLp MEXVp YYLb2 CuIPN Vxd4e Ky0X2 ndBrd xNYqm 21Xb9 IRXyk vKfx2 5UfUJ STjEv ZTb4O SwObK t8rjx SJPZL 566nh 1im3k OTEpS uuyjq 9M3uj K1CN4 yvD1I frty0 1bjpQ yAP2L eUQLi GaAZy Uod3R 45Dov VYS5E IKRui 2wc5B eg2wj l93Xv mEo1N bHGBT VT6HX YJEsd A531V pX5No bPK3s WetYy waKWu kW4zX 97ufK B3wSt O7E8N zQP8U 8bnHU 57vx0 zK24T fCegu JxmGa vR2so AZmaM KJB5z yUSYr 3AZG3 uvyeJ CY6FM y0ld9 jG17C eGbVK P5YIE IxL0T MwXlv iQEP4 FCWwP FNPjA BOt7Z Q8LRE YpAV5'.split(' ');
  return {DAILY, judge, praise, calm, retort, does, walk, attacks, LV};
})();
