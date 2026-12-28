/* Linked accounts. On its own website the app checks Lichess and Chess.com for newly finished games by itself.
   A claude.ai page may not contact other sites, so there only add() is used. Unfinished games are never taken. */
const Sync = (() => {
  const OWN = document.documentElement.dataset.site === 'own', EVERY = 36e5, MAX = 200;
  const month = (n = 0) => { const d = new Date(), x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - n, 1)); return x.getUTCFullYear() + '/' + String(x.getUTCMonth() + 1).padStart(2, '0'); };
  const plain = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  let busy = false, state = {};   // state[site] is the last problem, or ''
  let E;   // what app.js shares with this file, see Sync.use there
  // MG is the saved list of games in app.js, reached as E.MG: acc = username per site, last = time of the last good check, news = games that arrived by themselves
  function tidy() {
    E.MG.acc = plain(E.MG.acc); E.MG.last = plain(E.MG.last); if (!(E.MG.accAt > 0)) E.MG.accAt = 0; if (!Number.isInteger(E.MG.news) || E.MG.news < 0) E.MG.news = 0;
    for (const s in E.SITE) { if (typeof E.MG.acc[s] !== 'string' || !/^[\w-]{2,40}$/.test(E.MG.acc[s])) delete E.MG.acc[s]; if (!(E.MG.last[s] <= Date.now())) delete E.MG.last[s]; }
  }
  // games saved before accounts could be linked belong to the site and name that were typed then
  function adopt() {
    tidy(); if (Object.keys(E.MG.acc).length || !E.MG.games.length || !/^[\w-]{2,40}$/.test(E.MG.user) || !E.MG.games.some(g => g.me)) return;
    E.MG.acc[E.MG.site] = E.MG.user; for (const g of E.MG.games) g.s ||= E.MG.site; E.saveMG();
  }
  const url = (site, user, when) => { const u = encodeURIComponent(user); return site === 'lichess' ? `https://lichess.org/api/games/user/${u}?max=50${when ? '&since=' + when : ''}` : `https://api.chess.com/pub/player/${u.toLowerCase()}/games/${when}/pgn`; };
  // Chess.com sometimes refuses a browser request that works a moment later, so the website asks up to four times
  async function get(u, go = () => true) {
    let t = '', st = 0;
    for (let n = 0; n < (OWN ? 4 : 1) && !st; n++) {
      if (n) await E.wait(900 * n); if (!go()) break;
      const c = new AbortController(), z = setTimeout(() => c.abort(), 25000);
      try { const r = await fetch(u, {signal: c.signal, cache: 'no-cache'}); if (r.ok) t = await r.text(); st = r.status; } catch {}
      clearTimeout(z);
    }
    return {t, st};
  }
  // adds PGN text to the saved games; games that are already there stay as they are
  function add(text, site, user, finished) {
    tidy(); const u = user.toLowerCase(), ok = []; let odd = 0, open = 0;
    for (const g of E.splitGames(text)) {
      const va = E.tagIn(g, 'Variant'); if (va && !/^(standard|from position)$/i.test(va) || /960/.test(E.tagIn(g, 'Event'))) { odd++; continue; }
      const res = E.tagIn(g, 'Result') || '*'; if (finished && res === '*') { open++; continue; }
      const r = E.readPgn(g, 18); if (r.err) { odd++; continue; }
      ok.push({s: site, w: E.tagIn(g, 'White') || 'White', b: E.tagIn(g, 'Black') || 'Black', r: res, d: (E.tagIn(g, 'UTCDate') || E.tagIn(g, 'Date')).replace(/\./g, '-'), me: !u ? '' : E.tagIn(g, 'White').toLowerCase() === u ? 'w' : E.tagIn(g, 'Black').toLowerCase() === u ? 'b' : '', f: r.fen, o: (!r.fen && E.bookName(r.sans) || [])[1] || '', p: g.replace(/\{[^}]*\}/g, '').replace(/^\s*\[(?!FEN)[^\]]*\]\s*$/gm, '').replace(/\s+/g, ' ').trim()});
    }
    if (!ok.length) return {fresh: 0, same: 0, odd, open, read: 0};
    // a different name on the same site is a different player, so that site's older games go
    if (site && E.MG.acc[site] && E.MG.acc[site].toLowerCase() !== u) { E.MG.games = E.MG.games.filter(g => g.s !== site); delete E.MG.last[site]; E.MG.news = 0; }
    const at = new Map(E.MG.games.map(g => [Coach.id(g), g])); let fresh = 0;
    for (const g of ok) { const i = Coach.id(g), old = at.get(i); if (old) { old.s ||= g.s; old.me ||= g.me; } else { at.set(i, g); fresh++; } }
    E.MG.games = [...at.values()].sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0).slice(0, MAX); E.saveMG();
    return {fresh, same: ok.length - fresh, odd, open, read: ok.length};
  }
  function link(site, user) { tidy(); E.MG.acc[site] = user; E.MG.accAt = Date.now(); E.MG.last[site] = Date.now(); state[site] = ''; E.saveMG(); }
  function unlink(site) { tidy(); delete E.MG.acc[site]; E.MG.accAt = Date.now(); delete E.MG.last[site]; delete state[site]; E.saveMG(); paint(); }
  function forget() { E.MG.acc = {}; E.MG.accAt = Date.now(); E.MG.last = {}; E.MG.news = 0; state = {}; }
  async function one(site) {
    const user = E.MG.acc[site], last = E.MG.last[site], box = E.MG, still = () => E.MG === box && E.MG.acc[site] === user, began = Date.now(); let got = 0;
    // Chess.com hands out whole months, late, so the month before is asked for as well while a late game could still be in it
    const asks = site === 'lichess' ? [last ? last - 864e5 : 0] : !last || new Date().getUTCDate() <= 3 || new Date(last).getUTCMonth() !== new Date().getUTCMonth() ? [month(1), month()] : [month()];
    for (const a of asks) {
      const {t, st} = await get(url(site, user, a), still); if (!still()) return 0;
      if (st === 404 && site === 'chesscom') continue;   // no games in that month
      if (st !== 200) { state[site] = st === 404 ? 'name' : st === 429 ? 'wait' : 'none'; return got; }
      if (t.trim()) got += add(t, site, user, true).fresh;
    }
    state[site] = ''; E.MG.last[site] = began; E.saveMG(); return got;
  }
  async function check(force) {
    if (!OWN || busy) return; tidy();
    const list = Object.keys(E.MG.acc).filter(s => force || !(Date.now() - E.MG.last[s] < EVERY)); if (!list.length) return;
    busy = true; paint(); let n = 0;
    try { await E.book(); for (const s of list) n += await one(s); } catch {}
    busy = false; if (n) { E.MG.news = document.getElementById('accs') ? 0 : E.MG.news + n; E.saveMG(); } paint(); if (n) E.synced();
  }
  const ago = t => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? m + (m === 1 ? ' minute ago' : ' minutes ago') : m < 1440 ? Math.floor(m / 60) + (m < 120 ? ' hour ago' : ' hours ago') : new Date(t).toLocaleDateString('en', {day: 'numeric', month: 'long'}); };
  const WHY = {name: 'That name was not found. Check the spelling.', wait: 'The site asked us to wait. Try again in a minute.', none: 'The site did not answer. The app will try again later.'};
  // fills the two places that can show news: a line on Today, and the linked accounts on My games
  function paint() {
    const n = E.MG.news || 0, a = document.getElementById('news'), b = document.getElementById('accs');
    if (a) a.innerHTML = OWN && n ? `<p><b>${n} new ${n === 1 ? 'game has' : 'games have'} come in.</b></p><p><a class="btn go" href="#coach">Let the coach look</a> <a class="btn" href="#games">See my games</a></p>` : '';
    if (!b) return; const L = OWN ? Object.keys(plain(E.MG.acc)) : [];
    b.innerHTML = L.length ? `<section><h2>Linked accounts</h2>${L.map(s => `<div class="acc"><p><b>${E.SITE[s]}: ${E.esc(E.MG.acc[s])}</b><br><span class="meta">${busy ? 'Checking for new games.' : state[s] ? WHY[state[s]] : E.MG.last[s] ? 'Checked ' + ago(E.MG.last[s]) + '.' : 'Not checked yet.'}</span></p><button class="btn" data-un="${s}" aria-label="Unlink ${E.SITE[s]}">Unlink</button></div>`).join('')}<div class="row"><button class="btn" id="sn" ${busy ? 'disabled' : ''}>Check now</button></div><p class="meta">The app checks by itself when you open it, at most once an hour. ${L.includes('chesscom') ? 'Chess.com hands over finished games late, often after 12 to 24 hours, so a game from today may arrive tomorrow. ' : ''}Games you are still playing are never fetched.</p></section>` : '';
    b.onclick = e => { const u = e.target.closest('[data-un]'); if (u) unlink(u.dataset.un); else if (e.target.closest('#sn')) check(true); };
  }
  const seen = () => { if (E.MG.news) { E.MG.news = 0; E.saveMG(); } };
  function start() { if (!OWN) return; adopt(); setTimeout(check, 1500); document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); }); }
  return {OWN, use(x) { E = x; }, add, get, url, link, forget, check, paint, seen, start};
})();
