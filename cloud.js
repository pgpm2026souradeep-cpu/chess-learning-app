/* Website version only: an optional account, so that progress follows a learner between devices.
   Nothing here contacts Google until someone opens the sign-in box, or has signed in on this browser before. */
const CloudMerge = (() => {
  const day = s => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(s || ''); return m ? Date.UTC(+m[1], m[2] - 1, +m[3]) / 864e5 : -1; };
  const later = (a, b, k) => (a[k] || 0) >= (b[k] || 0) ? a : b;
  function user(l, r, first) {
    // the first time a browser meets an account, the side with more solved puzzles knows the player better
    const rate = first && l.n !== r.n ? (l.n > r.n ? l : r) : later(l, r, 'ra'), last = later(l, r, 'at');
    const seen = {...l.seen}; for (const k in r.seen) seen[k] = Math.max(seen[k] || 0, r.seen[k]);
    const o = {...last, r: rate.r, n: rate.n, ra: Math.max(l.ra || 0, r.ra || 0), at: Math.max(l.at || 0, r.at || 0), seen};
    if (first) o.see = Math.max(l.see, r.see);
    if (l.w || r.w) o.w = 1;
    const dl = day(l.day), dr = day(r.day); o.day = dl >= dr ? l.day : r.day; o.t = {...(dl >= dr ? l.t : r.t)};
    if (dl === dr) for (const k in r.t) o.t[k] = Math.max(o.t[k] || 0, r.t[k]);
    // two runs of training days that touch or overlap are one run
    const [a, b] = day(l.lastDay) >= day(r.lastDay) ? [l, r] : [r, l], ea = day(a.lastDay), eb = day(b.lastDay), sa = ea - a.streak + 1, sb = eb - b.streak + 1;
    o.lastDay = a.lastDay; o.streak = b.streak && sa <= eb + 1 ? ea - Math.min(sa, sb) + 1 : a.streak;
    return o;
  }
  function coach(l, r) {
    const g = new Map(r.g.map(x => [x.id, x])); for (const x of l.g) if (!g.has(x.id)) g.set(x.id, x);
    // of two copies of one practice position, the one that is due later was practised later
    const key = x => x.g + '|' + x.f + '|' + x.s, m = new Map(r.m.map(x => [key(x), x]));
    for (const x of l.m) { const y = m.get(key(x)); if (!y || x.due > y.due || x.due === y.due && x.x > y.x) m.set(key(x), x); }
    return {g: [...g.values()].slice(0, 400), m: [...m.values()].slice(-400)};
  }
  // l is this browser, r the online copy, first is true when this browser has not been joined to the account yet
  function merge(l, r, first) {
    if (!first && l.era.all !== r.era.all) return l.era.all > r.era.all ? l : r;
    const era = {all: Math.max(l.era.all, r.era.all), coach: Math.max(l.era.coach, r.era.coach)};
    const c = !first && l.era.coach !== r.era.coach ? (l.era.coach > r.era.coach ? l.coach : r.coach) : coach(l.coach, r.coach);
    const acc = first ? {...l.acc, ...r.acc} : l.accAt >= r.accAt ? l.acc : r.acc;
    return {done: {...r.done, ...l.done}, U: user(l.U, r.U, first), coach: c, acc, accAt: Math.max(l.accAt, r.accAt), era};
  }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, num = x => Number.isFinite(x) ? x : 0;
  // the online copy is data like any other: give every part a safe shape before it is used
  function clean(x) {
    x = obj(x); const c = obj(x.coach), u = obj(x.U), acc = {};
    for (const s of ['lichess', 'chesscom']) if (/^[\w-]{2,40}$/.test(obj(x.acc)[s] || '')) acc[s] = x.acc[s];
    return {done: obj(x.done), U: {...u, r: num(u.r) || 600, n: num(u.n), see: num(u.see) || 2, streak: num(u.streak), at: num(u.at), ra: num(u.ra), seen: obj(u.seen), t: obj(u.t), day: String(u.day || ''), lastDay: String(u.lastDay || '')}, coach: {g: Array.isArray(c.g) ? c.g.filter(y => y && y.id) : [], m: Array.isArray(c.m) ? c.m.filter(y => y && y.f) : []}, acc, accAt: num(x.accAt), era: {all: num(obj(x.era).all), coach: num(obj(x.era).coach)}};
  }
  return {merge, clean};
})();
const Cloud = (() => {
  const CONFIG = {"firebase": {"apiKey": "AIzaSyDhlWVb9osNYIiGJ-Zwgq6EAtHggyL0uhY", "authDomain": "chess-learning-app-434d8.firebaseapp.com", "projectId": "chess-learning-app-434d8", "appId": "1:798873710377:web:faf763f27f6d2ef225d138"}, "hosts": ["pgpm2026souradeep-cpu.github.io"]}, KEY = 'chess-cloud', App = window.ChessApp;
  if (!CONFIG || !App || !CONFIG.hosts.includes(location.hostname)) return undefined;
  let K, auth, db, user = null, busy = false, again = false, note = '', bad = false, sent = '', saved = 0, step = '', open = false, loading;
  let me = {}; try { me = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}   // uid: whose progress this browser holds, in: signed in
  const keep = x => { me = {...me, ...x}; try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(i => [i, v[i]])) : v);
  const SAY = {'auth/popup-blocked': 'Your browser stopped the Google window. Allow pop-ups for this site, then try again.', 'auth/popup-closed-by-user': 'The Google window was closed before you finished.', 'auth/cancelled-popup-request': '', 'auth/network-request-failed': 'There is no connection right now. Try again in a minute.', 'auth/unauthorized-domain': 'Sign-in is not set up for this web address yet.', 'auth/operation-not-allowed': 'Google sign-in is not switched on yet.', 'auth/user-mismatch': 'That was a different Google account. Choose the one you are signed in with.', 'permission-denied': 'The online copy refused the request. Your progress is safe in this browser.', 'resource-exhausted': 'The free online storage is full for today. Your progress is safe in this browser and will be saved later.', unavailable: 'The online copy did not answer. The app will try again.'};
  const fail = e => { bad = true; note = SAY[e && e.code] ?? 'Something went wrong. Your progress is safe in this browser.'; };
  function sdk() {
    return loading ||= new Promise((ok, no) => { if (window.CloudSDK) return ok(); const s = document.createElement('script'); s.src = 'cloud-sdk.js'; s.onload = ok; s.onerror = () => { loading = null; s.remove(); no({code: 'auth/network-request-failed'}); }; document.head.append(s); }).then(() => {
      if (auth) return; K = window.CloudSDK; const app = K.initializeApp(CONFIG.firebase);
      auth = K.initializeAuth(app, {persistence: [K.indexedDBLocalPersistence, K.browserLocalPersistence], popupRedirectResolver: K.browserPopupRedirectResolver}); db = K.getFirestore(app);
      if (CONFIG.emulator) { K.connectAuthEmulator(auth, CONFIG.emulator.auth, {disableWarnings: true}); K.connectFirestoreEmulator(db, '127.0.0.1', CONFIG.emulator.db); }
      return new Promise(ready => K.onAuthStateChanged(auth, async u => {
        const was = user; user = u; if (!u) { if (was || me.in) keep({in: false}); sent = ''; } ready(); paint();
        if (u && (!was || was.uid !== u.uid)) { if (me.uid && me.uid !== u.uid) { step = 'other'; keep({in: true}); paint(); } else { step = ''; await sync(); } }
      }));
    });
  }
  const ref = () => K.doc(db, 'progress', user.uid);
  // reads the online copy, merges it with this browser's, and writes only what changed. mode 'theirs' puts the online copy in place of this browser's
  async function sync(mode) {
    if (!user || step) return; if (busy) { again = true; return; }
    busy = true; paint(); const who = user, first = me.uid !== who.uid, stop = () => user !== who;
    try {
      if (!first && me.had && !(await K.getDoc(ref())).exists()) await K.getIdToken(who, true);   // the account may have been deleted on another device
      if (stop()) return;
      let before, after;
      await K.runTransaction(db, async t => {
        const s = await t.get(ref()); before = App.read(); const r = s.exists() ? CloudMerge.clean(JSON.parse(s.data().data)) : null;
        after = !r ? (mode === 'theirs' ? CloudMerge.clean({}) : before) : mode === 'theirs' ? r : CloudMerge.merge(before, r, first);
        const text = canon(after); if (r && text === canon(r)) return;
        if (text.length > 650000) throw {code: 'too-big'};
        t.set(ref(), {v: 1, data: text, at: K.serverTimestamp()});
      });
      if (stop()) return;
      // something may have been solved while the answer was on its way, so merge once more before putting it back
      const now = App.read(); if (canon(now) !== canon(before) && mode !== 'theirs') { after = CloudMerge.merge(now, after, false); again = true; }
      keep({uid: who.uid, in: true, had: true}); if (canon(after) !== canon(now)) App.write(after);
      sent = canon(App.read()); saved = Date.now(); bad = false; note = '';
    } catch (e) {
      if (e && /user-not-found|user-token-expired|user-disabled|invalid-user-token|invalid-refresh-token/.test(e.code)) { await K.signOut(auth).catch(() => {}); keep({in: false, uid: '', had: false}); bad = true; note = 'This account no longer exists. Your progress is still in this browser.'; } else fail(e);
    } finally { busy = false; paint(); if (again) { again = false; setTimeout(sync, 1000); } }
  }
  async function signIn() { note = ''; bad = false; try { const p = new K.GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'}); await K.signInWithPopup(auth, p); } catch (e) { fail(e); } paint(); }
  async function signOut(wipe) {
    step = ''; if (canon(App.read()) !== sent) await sync();
    if (wipe && bad) { note = 'The newest progress is not saved online yet, so nothing was removed. Try again when you have a connection.'; return paint(); }
    await K.signOut(auth).catch(() => {}); keep({in: false}); if (wipe) { App.write(CloudMerge.clean({})); keep({uid: '', had: false}); }
    bad = false; note = wipe ? 'You are signed out, and your progress was removed from this browser.' : 'You are signed out. Your progress is still in this browser.'; paint();
  }
  async function remove() {
    const who = user; busy = true; paint();
    try { const p = new K.GoogleAuthProvider(); p.setCustomParameters({login_hint: who.email || ''}); await K.reauthenticateWithPopup(who, p); await K.deleteDoc(ref()); step = ''; await K.deleteUser(who); keep({in: false, uid: '', had: false}); bad = false; note = 'Your account and the online copy are deleted. Your progress is still in this browser.'; }
    catch (e) { fail(e); } finally { busy = false; paint(); }
  }
  const ago = t => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m === 1 ? '1 minute ago' : m < 60 ? m + ' minutes ago' : 'earlier today'; };
  const b = (id, text, go = '') => `<button class="btn ${go}" data-c="${id}" ${busy ? 'disabled' : ''}>${text}</button>`;
  // the button at the top of every page opens the account part of Today
  const top = document.createElement('button'); top.id = 'acctB'; top.textContent = 'Sign in'; document.getElementById('look')?.prepend(top);
  const show = () => { const el = document.getElementById('acct'); if (!el) return; paint(); el.scrollIntoView({block: 'center'}); el.querySelector('summary, button')?.focus({preventScroll: true}); };
  top.addEventListener('click', () => { open = true; if (!auth) get().then(show); const home = /^#?(home)?$/.test(location.hash); if (!home) location.hash = 'home'; setTimeout(show, home ? 0 : 400); });
  function paint() {
    top.textContent = user ? 'Account' : 'Sign in';
    const el = document.getElementById('acct'); if (!el) return; const msg = `<p class="${bad ? 'bad' : 'meta'}" role="status">${esc(note)}</p>`;
    let h;
    if (user && step === 'other') h = `<h2>This browser holds another person's progress</h2><p>Someone else was signed in here before. What should happen for ${esc(user.email || 'this account')}?</p><div class="row">${b('theirs', 'Use only my online progress', 'go')}${b('both', 'Add the progress in this browser to mine')}${b('cancel', 'Sign out again')}</div><p class="meta">The first choice removes the other person's progress from this browser. Their online copy stays as it is.</p>`;
    else if (user && step === 'out') h = `<h2>Sign out</h2><p>Keep a copy of your progress in this browser? On a shared computer, remove it.</p><div class="row">${b('outkeep', 'Sign out and keep it', 'go')}${b('outwipe', 'Sign out and remove it')}${b('back', 'Cancel')}</div>`;
    else if (user && step === 'del') h = `<h2>Delete your account</h2><p>This deletes your account here and the online copy of your progress. It cannot be undone. Your Google account is not affected, and the progress in this browser stays. Google will ask you to confirm who you are.</p><div class="row">${b('delyes', 'Delete my account')}${b('back', 'Cancel', 'go')}</div>${msg}`;
    else if (user) h = `<h2>Your account</h2><p>Signed in as <b style="overflow-wrap:anywhere">${esc(user.email || user.displayName || 'your Google account')}</b>. Your progress follows you to every device where you sign in.</p><p class="meta" role="status">${busy ? 'Saving.' : saved ? 'Saved ' + ago(saved) + '.' : ''}</p>${note ? msg : ''}<div class="row">${b('now', 'Sync now')}${b('out', 'Sign out')}${b('del', 'Delete my account')}</div>`;
    else h = `<details ${open || note ? 'open' : ''}><summary>Use my progress on all my devices</summary><p>Sign in with Google, and your lessons, puzzle score and coach's notes follow you to your phone and computer. It is free and optional. Everything also works without an account.</p><div class="row"><button class="btn go" data-c="in" ${auth && !busy ? '' : 'disabled'}>${auth || bad ? 'Continue with Google' : 'Getting ready'}</button>${bad && !auth ? b('retry', 'Try again') : ''}</div><p class="meta">Your progress in this browser is added to your account, not replaced. The app gets your name, email address and profile picture link from Google, not your password. <a href="#about">What is stored, and who can see it</a></p>${note ? msg : ''}</details>`;
    el.innerHTML = `<section class="acct">${h}</section>`;
    const d = el.querySelector('details'); if (d) d.ontoggle = () => { open = d.open; if (open && !auth) get(); };
    el.onclick = e => { const c = e.target.closest('[data-c]')?.dataset.c; if (!c) return;
      if (c === 'in') signIn(); else if (c === 'retry') get(); else if (c === 'now') sync(); else if (c === 'out' || c === 'del') { step = c; paint(); } else if (c === 'back') { step = ''; paint(); }
      else if (c === 'outkeep' || c === 'outwipe') signOut(c === 'outwipe'); else if (c === 'delyes') remove();
      else if (c === 'cancel') { step = ''; K.signOut(auth); } else if (c === 'theirs') { step = ''; sync('theirs'); } else if (c === 'both') { step = ''; sync(); } };
  }
  const get = () => { bad = false; note = ''; return sdk().catch(fail).then(paint); };
  const look = () => { if (user && !step && !busy && canon(App.read()) !== sent) sync(); };
  setInterval(look, 1e4);
  document.addEventListener('visibilitychange', () => { if (document.hidden) look(); else if (user && Date.now() - saved > 6e4) sync(); });
  addEventListener('online', () => { if (user) sync(); else if (me.in) get(); });
  if (me.in) get(); setTimeout(paint);
  return {paint, sync, get on() { return !!user; }};
})();
if (Cloud) window.Cloud = Cloud;
