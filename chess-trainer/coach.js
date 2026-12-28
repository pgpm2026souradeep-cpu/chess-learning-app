/* The personal coach: sorts a player's mistakes into habits. The engine finds the mistakes; these rules only name what kind they were. */
const Coach = (() => {
  // name, what it means, how to break the habit, and where in the app to train it
  const KINDS = {
    hung: ['Moving a piece to a square where it can be taken', 'You moved a piece onto a square your opponent attacked, and it was not protected well enough.', 'Before you let go of a piece, look at the square it lands on. Which enemy pieces reach it, and do you have enough guards?', ['Train counting', 'calculate/count']],
    threat: ['Missing what your opponent threatens', 'One of your pieces was already in danger, and your move did not deal with it.', 'After every move your opponent makes, ask: what does that move attack now? Do this before you think about your own plan.', ['Train spotting danger', 'calculate/think']],
    loose: ['Leaving another piece without protection', 'Your move took a guard away from a different piece, or opened a line to it.', 'Ask what the moving piece was protecting. If something depended on it, protect that first.', ['Train spotting danger', 'calculate/think']],
    trade: ['Losing out in trades', 'You started a series of captures that cost you more than you won.', 'Count before the first capture. List the attackers and the guards of that square, and work out who takes last.', ['Train counting', 'calculate/count']],
    freebie: ['Not taking a free piece', 'Your opponent left something you could win, and you played another move.', 'Look at every capture in every position, even the ones that seem silly at first.', ['Practise free pieces', 'puzzles/hangingPiece']],
    fork: ['Walking into a double attack', 'Your move let one enemy piece attack two of yours at once.', 'Look for squares from which a knight, pawn or queen could hit two of your pieces. Keep an eye on checks most of all.', ['Practise forks', 'puzzles/fork']],
    tactic: ['Missing a strong check, capture or threat', 'There was a forcing move that won something, and you chose a quieter one.', 'Before each move, list your checks, then captures, then threats. Follow each one for two moves.', ['Train the routine', 'calculate/think']],
    mateMiss: ['Missing a checkmate', 'You could have forced checkmate within three moves.', 'When the enemy king has few squares, look at every check until you are sure there is no mate.', ['Practise checkmates', 'puzzles/mateIn2']],
    mateAllow: ['Allowing a checkmate', 'Your move let your opponent force checkmate within three moves.', 'When enemy pieces gather near your king, ask which checks they have. Give your king an escape square early.', ['Learn the back-rank mate', 'pos-back-rank']],
    opening: ['Slips in the opening', 'You lost ground in the first ten moves without losing a piece at once.', 'Put a pawn in the centre, bring out knights and bishops, then castle. Learn a few more moves of the openings you really play.', ['Go to the lessons', 'lessons']],
    endgame: ['Mistakes in the endgame', 'Few pieces were left, and your move gave away part of your advantage or your chance to draw.', 'Bring your king towards the centre, and check what happens if pawns race.', ['Practise endgames', 'puzzles/endgame']],
    quiet: ['Quiet moves that gave up ground', 'Nothing was lost right away, but your position became worse.', 'When you see no tactic, improve your worst placed piece. The engine can show what it would have done.', ['See ahead training', 'calculate/see']]
  };
  const winFor = (l, c) => c === 'w' ? Facts.win(l) : 100 - Facts.win(l);
  const mateFor = (l, c) => l.mate === null ? 0 : (l.mate > 0) === (c === 'w') ? Math.abs(l.mate) : -Math.abs(l.mate);
  // before and after are engine lines (scores from White's side) for the position before and after the move that was played
  function classify(fen, san, before, after) {
    const g = new Chess(fen), me = g.turn(), op = Facts.other(me), loose = Facts.loose(g) || [], best = before.pv[0];
    const mm = mateFor(before, me); if (mm > 0 && mm <= 3) return 'mateMiss';
    const v = g.move(san), at = g.fen(), rep = after.pv[0], ma = mateFor(after, op);
    if (g.in_checkmate()) return 'quiet';
    if (ma > 0 && ma <= 3) return 'mateAllow';
    if (rep) {
      const r = new Chess(at).move(Facts.uci(rep));
      if (r && r.captured) {
        const n = Facts.take(new Chess(at), r).net;
        if (r.to === v.to) { const net = (v.captured ? Facts.V[v.captured] : 0) - n; if (net < 0 && n > 1) return v.captured ? 'trade' : 'hung'; }
        else if (n > 1) return loose.some(x => x.sq === r.to) ? 'threat' : 'loose';
      }
    }
    const b = best && new Chess(fen).move(Facts.uci(best));
    if (b && b.captured && Facts.take(new Chess(fen), b).net > 1) return 'freebie';
    if (rep && Facts.explain(at, rep).some(x => x.startsWith('It is a fork'))) return 'fork';
    if (b && (b.captured || /[+#]/.test(b.san) || Facts.explain(fen, best).some(x => /^It (is a fork|threatens to win)/.test(x)))) return 'tactic';
    if ((fen.split(' ')[0].match(/[nbrq]/gi) || []).length <= 5) return 'endgame';
    return +fen.split(' ')[5] <= 10 ? 'opening' : 'quiet';
  }
  // notes kept in this browser: games already looked at, and the positions to practise
  const KEY = 'chess-coach', GAP = [1, 3, 7, 16, 35], day = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  let D = {g: [], m: []};
  const okM = m => m && typeof m === 'object' && KINDS[m.k] && ['f', 's', 'b', 'w', 'due', 'g'].every(k => typeof m[k] === 'string') && Array.isArray(m.o) && Number.isFinite(m.d) && Number.isFinite(m.e) && Number.isInteger(m.x) && new Chess().validate_fen(m.f).valid && !!new Chess(m.f).move(m.s) && !!new Chess(m.f).move(Facts.uci(m.b));
  const load = () => { D = {g: [], m: []}; try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && Array.isArray(x.g) && Array.isArray(x.m)) D = {g: x.g.filter(g => g && typeof g.id === 'string' && Number.isFinite(g.n) && typeof g.d === 'string'), m: x.m.filter(okM)}; } catch {} };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} };
  const clear = () => { D = {g: [], m: []}; try { localStorage.removeItem(KEY); } catch {} };
  const put = x => { D = {g: x.g, m: x.m}; save(); load(); };
  const id = g => { let h = 5381; for (const c of g.w + g.b + g.d + g.p) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const add = (game, list) => { D.g = [game, ...D.g.filter(x => x.id !== game.id)].slice(0, 400); D.m = [...D.m.filter(x => x.g !== game.id), ...list].slice(-400); save(); };
  const due = k => D.m.filter(m => m.x < GAP.length && m.due <= day() && (!k || m.k === k)).sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : b.d - a.d);
  const mark = (m, ok) => { m.x = ok ? m.x + 1 : 0; m.due = day(ok ? GAP[Math.min(m.x, GAP.length - 1)] : 1); save(); };
  const habits = () => { const o = {}; for (const m of D.m) { const h = o[m.k] ||= {k: m.k, n: 0, d: 0, g: new Set()}; h.n++; h.d += m.d; h.g.add(m.g); } return Object.values(o).sort((a, b) => b.g.size - a.g.size || b.d - a.d); };
  return {KINDS, winFor, mateFor, classify, load, save, clear, put, id, add, due, mark, habits, day, get data() { return D; }};
})();
