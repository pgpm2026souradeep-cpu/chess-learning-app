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
  const CONFIG = {"firebase": {"apiKey": "AIzaSyDhlWVb9osNYIiGJ-Zwgq6EAtHggyL0uhY", "authDomain": "chess-learning-app-434d8.firebaseapp.com", "projectId": "chess-learning-app-434d8", "appId": "1:798873710377:web:faf763f27f6d2ef225d138"}, "hosts": ["pgpm2026souradeep-cpu.github.io"]}, KEY = 'chess-cloud', STAMP = new URL(document.currentScript.src).search, App = window.ChessApp;
  if (!CONFIG || !App || !CONFIG.hosts.includes(location.hostname)) return undefined;
  let K, auth, db, user = null, busy = false, again = false, note = '', bad = false, sent = '', saved = 0, clash = false, loading, mode = '', typed = '';
  let me = {}; try { me = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}   // uid: whose progress this browser holds, in: logged in
  const keep = x => { me = {...me, ...x}; try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(i => [i, v[i]])) : v);
  const wrong = 'That email and password do not match an account. Check both, or create an account if you are new. If you used Google before, press Continue with Google.';
  const SAY = {'auth/popup-blocked': 'Your browser stopped the Google window. Allow pop-ups for this site, then try again.', 'auth/popup-closed-by-user': 'The Google window was closed before you finished.', 'auth/cancelled-popup-request': '', 'auth/network-request-failed': 'There is no connection right now. Try again in a minute.', 'auth/unauthorized-domain': 'Logging in is not set up for this web address yet.', 'auth/operation-not-allowed': 'This way of logging in is not switched on yet.', 'auth/user-mismatch': 'That was a different account. Choose the one you are logged in with.',
    'auth/invalid-credential': wrong, 'auth/wrong-password': wrong, 'auth/user-not-found': wrong, 'auth/invalid-email': 'That does not look like an email address.', 'auth/email-already-in-use': 'There is already an account with this email. Log in instead. If you used Google before, press Continue with Google.', 'auth/weak-password': 'Choose a longer password, with at least 8 characters.', 'auth/password-does-not-meet-requirements': 'Choose a longer password, with at least 8 characters.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.', 'auth/user-disabled': 'This account has been switched off.',
    'permission-denied': 'The online copy refused the request. Your progress is safe in this browser.', 'resource-exhausted': 'The free online storage is full for today. Your progress is safe in this browser and will be saved later.', unavailable: 'The online copy did not answer. The app will try again.'};
  const fail = e => { bad = true; note = SAY[e && e.code] ?? 'Something went wrong. Your progress is safe in this browser.'; };
  const byPassword = () => user.providerData.some(p => p.providerId === 'password'), byGoogle = () => user.providerData.some(p => p.providerId === 'google.com');

  function sdk() {
    return loading ||= new Promise((ok, no) => { if (window.CloudSDK) return ok(); const s = document.createElement('script'); s.src = 'cloud-sdk.js' + STAMP; s.onload = ok; s.onerror = () => { loading = null; s.remove(); no({code: 'auth/network-request-failed'}); }; document.head.append(s); }).then(() => {
      if (auth) return; K = window.CloudSDK; const app = K.initializeApp(CONFIG.firebase);
      auth = K.initializeAuth(app, {persistence: [K.indexedDBLocalPersistence, K.browserLocalPersistence], popupRedirectResolver: K.browserPopupRedirectResolver}); db = K.getFirestore(app);
      if (CONFIG.emulator) { K.connectAuthEmulator(auth, CONFIG.emulator.auth, {disableWarnings: true}); K.connectFirestoreEmulator(db, '127.0.0.1', CONFIG.emulator.db); }
      return new Promise(ready => K.onAuthStateChanged(auth, async u => {
        const was = user; user = u; if (!u) { if (was || me.in) keep({in: false}); sent = ''; clash = false; } ready();
        if (u && (!was || was.uid !== u.uid)) {
          typed = ''; note = ''; bad = false;
          if (me.uid && me.uid !== u.uid) { clash = true; keep({in: true}); open('other'); } else { clash = false; if (dlg.open) open('account'); else paint(); await sync(); }
        } else { if (!u && dlg.open && /^(account|out|del|other)$/.test(mode)) open('in', true); paint(); }
      }));
    });
  }
  const ref = () => K.doc(db, 'progress', user.uid);
  // reads the online copy, merges it with this browser's, and writes only what changed. how 'theirs' puts the online copy in place of this browser's
  async function sync(how) {
    if (!user || clash) return; if (busy) { again = true; return; }
    busy = true; paint(); const who = user, first = me.uid !== who.uid, stop = () => user !== who;
    try {
      if (!first && me.had && !(await K.getDoc(ref())).exists()) await K.getIdToken(who, true);   // the account may have been deleted on another device
      if (stop()) return;
      let before, after;
      await K.runTransaction(db, async t => {
        const s = await t.get(ref()); before = App.read(); const r = s.exists() ? CloudMerge.clean(JSON.parse(s.data().data)) : null;
        after = !r ? (how === 'theirs' ? CloudMerge.clean({}) : before) : how === 'theirs' ? r : CloudMerge.merge(before, r, first);
        const text = canon(after); if (r && text === canon(r)) return;
        if (text.length > 650000) throw {code: 'too-big'};
        t.set(ref(), {v: 1, data: text, at: K.serverTimestamp()});
      });
      if (stop()) return;
      // something may have been solved while the answer was on its way, so merge once more before putting it back
      const now = App.read(); if (canon(now) !== canon(before) && how !== 'theirs') { after = CloudMerge.merge(now, after, false); again = true; }
      keep({uid: who.uid, in: true, had: true}); if (canon(after) !== canon(now)) App.write(after);
      sent = canon(App.read()); saved = Date.now(); if (bad) { bad = false; note = ''; }
    } catch (e) {
      if (e && /user-not-found|user-token-expired|user-disabled|invalid-user-token|invalid-refresh-token/.test(e.code)) { await K.signOut(auth).catch(() => {}); keep({in: false, uid: '', had: false}); bad = true; note = 'This account no longer exists. Your progress is still in this browser.'; paint(); } else fail(e);
    } finally { busy = false; paint(); if (again) { again = false; setTimeout(sync, 1000); } }
  }
  // runs one thing a person asked for, with the buttons resting meanwhile and any problem said in plain words
  async function act(f) { if (busy) return; note = ''; bad = false; busy = true; paint(); try { await f(); } catch (e) { fail(e); } finally { busy = false; paint(); } }
  const google = () => act(async () => { const p = new K.GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'}); await K.signInWithPopup(auth, p); }).then(look);
  const verify = async () => { await K.sendEmailVerification(user); note = 'We sent an email to ' + user.email + '. Open the link in it to confirm your address. Look in spam if you do not see it.'; };
  const submit = (email, pass) => {
    typed = email;
    if (mode === 'forgot') return act(async () => { await sdk(); await K.sendPasswordResetEmail(auth, email).catch(e => { if (e.code !== 'auth/user-not-found') throw e; }); note = 'If there is an account for ' + email + ', an email with a link to choose a new password is on its way. Look in spam if you do not see it.'; });
    if (mode === 'up' && pass.length < 8) { fail({code: 'auth/weak-password'}); return paint(); }
    const fresh = mode === 'up';
    return act(async () => { await sdk(); if (fresh) { await K.createUserWithEmailAndPassword(auth, email, pass); await verify().catch(() => {}); } else await K.signInWithEmailAndPassword(auth, email, pass); }).then(look);
  };
  async function logOut(wipe) {
    if (busy) return; if (canon(App.read()) !== sent) await sync();
    if (wipe && bad) { note = 'The newest progress is not saved online yet, so nothing was removed. Try again when you have a connection.'; return paint(); }
    await K.signOut(auth).catch(() => {}); keep({in: false}); if (wipe) { App.write(CloudMerge.clean({})); keep({uid: '', had: false}); }
    bad = false; note = wipe ? 'You are logged out, and your progress was removed from this browser.' : 'You are logged out. Your progress is still in this browser.'; open('in', true);
  }
  const remove = pass => act(async () => {
    const who = user;
    if (byGoogle()) { const p = new K.GoogleAuthProvider(); p.setCustomParameters({login_hint: who.email || ''}); await K.reauthenticateWithPopup(who, p); }
    else await K.reauthenticateWithCredential(who, K.EmailAuthProvider.credential(who.email, pass)).catch(e => { throw /credential|password/.test(e.code) ? {code: 'pass'} : e; });
    await K.deleteDoc(ref()); await K.deleteUser(who); keep({in: false, uid: '', had: false}); bad = false; note = 'Your account and the online copy are deleted. Your progress is still in this browser.'; open('in', true);
  });
  SAY.pass = 'That is not the password for this account.';

  /* ---------- what people see: two buttons at the top of every page, and one window ---------- */
  const ago = t => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m === 1 ? '1 minute ago' : m < 60 ? m + ' minutes ago' : 'earlier today'; };
  const b = (id, text, go = '') => `<button type="button" class="btn ${go}" data-c="${id}">${text}</button>`;
  const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  const face = () => { const n = (user.displayName || user.email || '?').trim(); return `<span class="face" aria-hidden="true">${esc([...n][0].toUpperCase())}</span>`; };
  const bar = document.createElement('div'); bar.id = 'acctBar'; document.getElementById('look')?.prepend(bar);
  const dlg = document.createElement('dialog'); dlg.id = 'login'; dlg.setAttribute('aria-labelledby', 'loginT'); document.body.append(dlg);
  const EMAIL = CONFIG.email;
  const VIEW = {
    in: () => [EMAIL ? 'Log in' : 'Log in or sign up', gate() + (EMAIL ? form('Log in', 'current-password') + `<p class="swap">${b('forgot', 'Forgot your password?', 'text')}</p><p class="swap">New here? ${b('up', 'Create an account', 'text')}</p>` : '')],
    up: () => ['Create your account', gate() + (EMAIL ? form('Create account', 'new-password') + `<p class="swap">Already have an account? ${b('in', 'Log in', 'text')}</p>` : '')],
    forgot: () => ['Choose a new password', `<p>Type the email address of your account. You will get an email with a link to choose a new password.</p>` + form('Send the link', '') + `<p class="swap">${b('in', 'Back to log in', 'text')}</p>`],
    account: () => ['Your account', `<div class="who">${face()}<div>${user.displayName ? `<b>${esc(user.displayName)}</b>` : ''}<span>${esc(user.email || '')}</span></div></div><p id="lgS" class="meta"></p>${byPassword() && !byGoogle() && !user.emailVerified ? `<div class="hint"><p>Please confirm your email address. It lets you get back in if you forget your password.</p><div class="row">${b('mail', 'Send the email again')}${b('seen', 'I have confirmed it')}</div></div>` : ''}<p>Your lessons, puzzle score and coach's notes are saved to your account. Log in on your phone or another computer to carry on there.</p><div class="stack">${b('now', 'Save now')}${b('out', 'Log out')}${b('del', 'Delete my account', 'text')}</div>`],
    out: () => ['Log out', `<p>Do you want to keep a copy of your progress in this browser? On a shared computer, remove it.</p><div class="stack">${b('outkeep', 'Log out and keep it', 'go')}${b('outwipe', 'Log out and remove it')}${b('account', 'Cancel', 'text')}</div>`],
    del: () => ['Delete your account', `<p>This deletes your account here and the online copy of your progress. It cannot be undone. The progress in this browser stays.${byGoogle() ? ' Your Google account is not affected. Google will ask you to confirm who you are.' : ''}</p>${byGoogle() ? '' : '<form id="delF"><label for="lgP">Your password</label><input id="lgP" type="password" autocomplete="current-password" required></form>'}<div class="stack">${b('delyes', 'Delete my account')}${b('account', 'Cancel', 'go')}</div>`],
    other: () => ["This browser holds another person's progress", `<p>Someone else was logged in here before. What should happen for ${esc(user.email || 'this account')}?</p><div class="stack">${b('theirs', 'Use only my online progress', 'go')}${b('both', 'Add the progress in this browser to mine')}${b('cancel', 'Log out again', 'text')}</div><p class="meta">The first choice removes the other person's progress from this browser. Their online copy stays as it is.</p>`]
  };
  const gate = () => `<p>Keep your progress safe and use it on your phone and computer. It is free.</p><div class="stack"><button type="button" class="btn google" data-c="google">${G}Continue with Google</button></div>${EMAIL ? '<p class="or"><span>or use your email</span></p>' : ''}`;
  const form = (go, pw) => `<form id="lgF"><label for="lgE">Email</label><input id="lgE" type="email" autocomplete="${pw === 'new-password' ? 'email' : 'username'}" required value="${esc(typed)}">${pw ? `<label for="lgP">Password</label><div class="pw"><input id="lgP" type="password" autocomplete="${pw}" required ${pw === 'new-password' ? 'minlength="8" aria-describedby="lgH"' : ''}><button type="button" class="btn" data-c="eye" aria-pressed="false">Show</button></div>${pw === 'new-password' ? '<p class="meta" id="lgH">At least 8 characters.</p>' : ''}` : ''}<button class="btn go">${go}</button></form>`;
  function open(m, say) {
    if (!user && /^(account|out|del|other)$/.test(m)) m = 'in'; if (user && !/^(account|out|del|other)$/.test(m)) m = 'account'; if (clash && m !== 'other') m = 'other';
    mode = m; if (!say) { note = ''; bad = false; }
    const [t, h] = VIEW[m]();
    dlg.innerHTML = `<div class="top"><h2 id="loginT" tabindex="-1">${t}</h2><button type="button" class="btn" data-c="close" aria-label="Close">✕</button></div><p id="lgN" role="status"></p>${h}${!user ? '<p class="meta foot">You can use the whole app without an account. <a href="#about">What is stored, and who can see it</a></p>' : ''}`;
    if (!dlg.open) dlg.showModal(); document.getElementById('loginT').focus({preventScroll: true}); dlg.scrollTop = 0;
    paint(); if (!auth) sdk().catch(fail).then(() => { if (user && mode !== 'other') open('account', true); paint(); });
  }
  function paint() {
    bar.innerHTML = user || me.in ? `<button data-c="account" aria-label="Your account">${user ? face() : '<span class="face" aria-hidden="true">…</span>'}<span class="word">Account</span></button>` : `<button data-c="in">Log in</button><button data-c="up" class="up">Sign up</button>`;
    const el = document.getElementById('acct'), state = busy ? 'Saving.' : saved ? 'Saved ' + ago(saved) + '.' : '';
    if (el) el.innerHTML = `<section class="acct"><h2>${user ? 'Your account' : 'Save your progress'}</h2>${user ? `<p>You are logged in as <b>${esc(user.email || user.displayName || '')}</b>. ${clash ? '' : state}</p><div class="row">${b(clash ? 'other' : 'account', clash ? 'Finish logging in' : 'Open my account')}</div>` : me.in ? '<p>Opening your account.</p>' : `<p>Create a free account to keep your progress and use it on your phone and computer.</p><div class="row">${b('up', 'Create a free account', 'go')}${b('in', 'Log in')}</div>`}${bad && user && !dlg.open ? `<p class="bad">${esc(note)}</p>` : ''}</section>`;
    if (!dlg.open) return;
    const n = document.getElementById('lgN'); n.className = bad ? 'bad' : 'good'; n.textContent = note; n.hidden = !note;
    const st = document.getElementById('lgS'); if (st) st.textContent = state;
    for (const x of dlg.querySelectorAll('.btn:not([data-c=close]):not([data-c=eye])')) x.disabled = busy || x.dataset.c === 'google' && !auth;
  }
  const click = e => {
    const t = e.target.closest('[data-c]'), c = t?.dataset.c; if (!c) { if (e.target.closest('a')) dlg.close(); return; }
    if (c === 'close') dlg.close(); else if (VIEW[c]) { typed = document.getElementById('lgE')?.value ?? typed; open(c); }
    else if (c === 'eye') { const p = document.getElementById('lgP'), on = p.type === 'password'; p.type = on ? 'text' : 'password'; t.textContent = on ? 'Hide' : 'Show'; t.setAttribute('aria-pressed', on); }
    else if (c === 'google') google(); else if (c === 'now') sync(); else if (c === 'mail') act(verify);
    else if (c === 'seen') act(async () => { await K.reload(user); if (user.emailVerified) { open('account'); note = 'Thank you. Your email address is confirmed.'; } else { bad = true; note = 'It is not confirmed yet. Open the link in the email first.'; } });
    else if (c === 'outkeep' || c === 'outwipe') logOut(c === 'outwipe');
    else if (c === 'delyes') { const f = document.getElementById('delF'); if (!f || f.reportValidity()) remove(document.getElementById('lgP')?.value); }
    else if (c === 'cancel') K.signOut(auth); else if (c === 'theirs' || c === 'both') { clash = false; open('account'); sync(c === 'theirs' ? 'theirs' : ''); }
  };
  bar.addEventListener('click', click); dlg.addEventListener('click', click); document.addEventListener('click', e => { if (e.target.closest('#acct')) click(e); });
  dlg.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'delF') return remove(document.getElementById('lgP').value); submit(document.getElementById('lgE').value.trim(), document.getElementById('lgP')?.value || ''); });
  dlg.addEventListener('close', () => { dlg.innerHTML = ''; mode = ''; if (!bad) note = ''; paint(); });
  const start = () => sdk().catch(fail).then(paint);
  const look = () => { if (user && !clash && !busy && canon(App.read()) !== sent) sync(); };
  setInterval(look, CONFIG.emulator ? 1e4 : 6e4);   // once a minute at most, and at once when the page is left: the free plan allows a fixed number of saves a day
  document.addEventListener('visibilitychange', () => { if (document.hidden) look(); else if (user && Date.now() - saved > 6e4) sync(); });
  addEventListener('online', () => { if (user) sync(); else if (me.in) start(); });
  if (me.in) start(); setTimeout(paint);
  return {paint, sync, get on() { return !!user; }};
})();
if (Cloud) window.Cloud = Cloud;
