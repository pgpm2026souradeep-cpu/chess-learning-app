/* Talks to Stockfish (GPL-3.0, separate program in stockfish.js / stockfish.wasm) through its text protocol, in a background worker.
   One search runs at a time; asking for a new one stops the old one. Scores are given from White's side. */
const Engine = (() => {
  let fails = 0, w = null, ready = null, onLine = null, chain = Promise.resolve(), dead = null, last = 0, busy = false;
  const drop = () => { try { w && w.terminate(); } catch {} w = null; onLine = null; busy = false; ready = ++fails < 4 ? null : Promise.resolve(false); };
  addEventListener('online', () => { if (!w) { fails = 0; ready = null; } });
  const start = () => ready ||= new Promise(res => {
    const t = setTimeout(() => res(false), 25000);
    try {
      w = new Worker('stockfish.js');
      w.onerror = () => { clearTimeout(t); res(false); if (dead) dead(); };
      w.onmessage = e => { const l = String(e.data); if (l === 'uciok') { clearTimeout(t); res(true); } if (onLine) onLine(l); };
      w.postMessage('uci');
      // the worker says nothing when its big file cannot be loaded, so look at the same file here and give up at once
      fetch('stockfish.wasm').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => { clearTimeout(t); res(false); });
    } catch { clearTimeout(t); res(false); }
  });
  const run = (fen, {ms = 800, depth = 0, pv = 1, elo = 0, info = null, keep = false} = {}) => {
    const id = ++last;
    if (busy && w && !keep) w.postMessage('stop');
    return chain = chain.then(async () => {
      if (!keep && id !== last) return null;
      const sign = fen.split(' ')[1] === 'w' ? 1 : -1, out = [];
      let best = null;
      for (let go = 0; go < 2 && best === null; go++) {
      if (!await start()) { drop(); continue; }
      busy = true; out.length = 0;
            best = await new Promise(res => {
        const t = setTimeout(() => res(null), (depth ? 20000 : ms) + 10000); dead = () => { clearTimeout(t); res(null); };
        onLine = l => {
          const m = l.match(/^info depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+) (?!\w*bound).*?pv (.+)/);
          if (m) { out[m[2] - 1] = {depth: +m[1], cp: m[3] === 'cp' ? sign * m[4] : null, mate: m[3] === 'mate' ? sign * m[4] : null, pv: m[5].trim().split(' ')}; if (info && +m[2] === pv && id === last) info(out.slice()); }
          if (l.startsWith('bestmove')) { clearTimeout(t); res(l.split(' ')[1]); }
        };
        w.postMessage('setoption name MultiPV value ' + pv);
        w.postMessage('setoption name UCI_LimitStrength value ' + !!elo);
        if (elo) w.postMessage('setoption name UCI_Elo value ' + elo);
        w.postMessage('position fen ' + fen);
        w.postMessage('go ' + (depth ? 'depth ' + depth : 'movetime ' + ms));
        if (id !== last && !keep) w.postMessage('stop');
      });
      dead = null; onLine = null; busy = false;
      if (best === null) drop();
      }
      if (best === null) return null;
      return !keep && id !== last ? null : {best: best === '(none)' ? null : best, lines: out.filter(Boolean)};
    });
  };
  return {start, run, stop: () => { last++; if (busy && w) w.postMessage('stop'); }};
})();
