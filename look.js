/* The look of the app: the animated scene on Today, celebrations, and board styles.
   December 1 to 25 is Christmas, December 26 to 31 counts down to New Year, January 1 to 7 celebrates it. The rest of the year has a calm evening scene. */
const Look = (() => {
  const $ = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion: reduce)');
  let P = {board: 'cobalt', motion: true};
  try { const x = JSON.parse(localStorage.getItem('chess-look')); if (x && typeof x === 'object') P = {board: String(x.board), motion: x.motion !== false, force: x.force === true}; } catch {}
  const BOARDS = {cobalt: ['Cobalt', '#e6ecff', '#5f80dd'], winter: ['Winter ice', '#f4fafd', '#86b4cf'], holiday: ['Candy cane', '#fff1ec', '#c8443b'], walnut: ['Walnut', '#f0d9b5', '#a9744f'], forest: ['Pine', '#eef1dc', '#5c8a5a']};
  if (!BOARDS[P.board]) P.board = 'cobalt';
  const save = () => { try { localStorage.setItem('chess-look', JSON.stringify(P)); } catch {} };
  // Where the device asks for less movement the page stays still, until the person presses Play animation.
  const moving = () => still.matches ? P.force === true : P.motion;
  const flip = () => { if (still.matches) P.force = !P.force; else P.motion = !P.motion; if (!moving()) { rockets = []; sparks = []; paintSky(0); } };
  const paint = () => { document.documentElement.dataset.board = P.board; document.documentElement.classList.toggle('calm', !moving()); };
  paint();

  /* ----- season ----- */
  const season = (d = new Date()) => { const m = d.getMonth(), n = d.getDate(); return m === 11 ? (n <= 25 ? 'xmas' : 'eve') : m === 0 && n <= 7 ? 'newyear' : 'plain'; };
  const until = () => { const d = new Date(), s = season(d), y = d.getFullYear(), to = s === 'xmas' ? new Date(y, 11, 25) : new Date(y + 1, 0, 1); return Math.max(0, to - d); };

  /* ----- scene ----- */
  const pc = (p, x, y, w, extra = '') => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 45 45" ${extra}>${PIECES[p]}</svg>`;
  const hat = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-15 0C-12 -20 2 -30 20 -24C12 -20 14 -8 15 0Z" fill="#d8342b"/><path d="M2 -26C10 -28 16 -26 20 -24C12 -20 14 -8 15 0H6C8 -10 6 -20 2 -26Z" fill="#a8211c"/><rect x="-18" y="-3" width="36" height="8" rx="4" fill="#fff"/><circle cx="21" cy="-23" r="5" fill="#fff"/></g>`;
  const win = (x, y) => `<rect class="win" x="${x}" y="${y}" width="9" height="13" rx="4" fill="#ffd45e"/>`;
  function town(s) {
    const cold = s !== 'plain', snow = cold ? '#f4f8ff' : '#2f56c9', snow2 = cold ? '#cddcff' : '#2447b4', snow3 = cold ? '#9db8f5' : '#1b3a9c';
    const cap = (x, y, w) => cold ? `<path d="M${x} ${y}q${w * .1} -9 ${w * .28} -6q${w * .22} -8 ${w * .44} 0q${w * .2} -3 ${w * .28} 6q-${w * .1} 8 -${w * .22} 3q-${w * .14} 9 -${w * .3} 2q-${w * .2} 6 -${w * .48} -5z" fill="#fff"/>` : '';
    const tree = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h / 100})"><rect x="-5" y="-14" width="10" height="16" fill="#5b3a24"/>${[[0, 34], [-26, 28], [-50, 21]].map(([t, w]) => `<path d="M${-w} ${-12 + t}L0 ${-52 + t}L${w} ${-12 + t}Z" fill="#17644b"/><path d="M0 ${-52 + t}L${w} ${-12 + t}H${w * .25}Z" fill="#0f4a38"/>${cold ? `<path d="M${-w * .42} ${-29 + t}L0 ${-52 + t}L${w * .42} ${-29 + t}Q0 ${-22 + t} ${-w * .42} ${-29 + t}Z" fill="#fff"/>` : ''}`).join('')}</g>`;
    return `<svg class="town" viewBox="0 0 1200 340" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs><linearGradient id="gMoon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf0"/><stop offset="1" stop-color="#ffe7a8"/></linearGradient></defs>
      <circle cx="985" cy="122" r="92" fill="#ffe9ad" opacity=".16"/><circle cx="985" cy="122" r="72" fill="url(#gMoon)"/><circle cx="960" cy="100" r="11" fill="#f3d991"/><circle cx="1010" cy="140" r="16" fill="#f3d991"/><circle cx="1012" cy="92" r="6" fill="#f3d991"/>
      <path d="M0 250Q200 190 420 236T820 214T1200 226V340H0Z" fill="${snow3}"/>
      ${tree(735, 244, 74)}${tree(1150, 246, 92)}${tree(560, 254, 58)}
      ${pc('q', 1032, 140, 112)}
      <path d="M0 284Q260 226 560 268T1200 244V340H0Z" fill="${snow2}"/>
      ${pc('R', 782, 156, 128)}${win(827, 222)}${win(842, 222)}${win(857, 222)}${cap(803, 178, 86)}
      ${pc('k', 922, 122, 150)}
      ${pc('B', 652, 188, 104)}${pc('N', 1080, 196, 118)}
      <path d="M0 312Q320 262 640 300T1200 286V340H0Z" fill="${snow}"/>
      ${pc('P', 760, 246, 66)}${pc('P', 872, 252, 60)}${pc('P', 1020, 248, 64)}${s === 'xmas' || s === 'eve' ? hat(793, 262, .62, -8) + hat(1052, 263, .6, 8) : ''}
      <path d="M0 330Q300 300 700 322T1200 312V340H0Z" fill="${cold ? '#fff' : '#3b64da'}"/>
    </svg>${cold ? `<svg class="sleigh" viewBox="0 0 330 100" aria-hidden="true"><path d="M48 50Q140 78 238 62" fill="none" stroke="#ffd45e" stroke-width="2"/>${pc('N', 0, 14, 60)}${pc('N', 60, 24, 60)}${pc('N', 120, 30, 60)}${pc('K', 246, 4, 62)}${hat(277, 15, .62, 6)}<path d="M224 44Q232 66 252 62H312Q326 60 322 36Q334 66 312 82H250Q222 82 224 44Z" fill="#d8342b"/><path d="M236 84H318M252 82V92M304 82V92M226 92H314Q328 92 328 82" fill="none" stroke="#ffd45e" stroke-width="4" stroke-linecap="round"/></svg>` : ''}`;
  }
  let el = null, shown = '', lit = 0, clock = 0, raf = 0, cx = null, W = 0, H = 0, flakes = [], sparks = [], rockets = [], next = 0, seen = true, finale = false, dpr = 1;
  const COL = ['#ffd45e', '#ff7a5c', '#ffffff', '#8fb4ff', '#7fe0b0'];
  const cell = (n, l) => `<span class="cell"><b>${String(n).padStart(2, '0')}</b><i>${l}</i></span>`;
  function words() {
    const s = season(), y = new Date().getFullYear(), h = new Date().getHours(), hello = h < 5 ? 'Late night chess' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const T = {xmas: [until() ? 'Christmas is coming' : 'Merry Christmas!', until() ? '' : 'May your knights be merry and your moves be bright.'], eve: [`Hello, ${y + 1}. Your move is next.`, ''], newyear: [`Happy New Year ${y}!`, 'A fresh board and a new first move. What will you learn this year?'], plain: [hello, 'The board is set. A few good moves today will show up in your next game.']}[s];
    $('hT').textContent = T[0]; $('hP').textContent = T[1]; $('hP').hidden = !T[1];
    $('hL').textContent = lit >= 10 ? 'All 10 lights are on. Today\'s training is complete!' : `${lit} of 10 lights on. Today's training lights the rest.`;
  }
  function tickClock() {
    const s = season(); if (s !== shown) { build(); return; }
    const ms = until(), box = $('hC'), on = s === 'eve' || s === 'xmas' && ms > 0; box.hidden = !on; if (!on) return;
    const t = Math.ceil(ms / 1000), d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24, m = Math.floor(t / 60) % 60;
    box.innerHTML = cell(d, d === 1 ? 'day' : 'days') + cell(h, 'hours') + cell(m, 'min') + cell(t % 60, 'sec');
    box.setAttribute('aria-label', `${d} days, ${h} hours and ${m} minutes until ${s === 'eve' ? 'New Year' : 'Christmas'}`);
  }
  function build() {
    const was = shown; shown = season(); el.dataset.s = shown;
    el.innerHTML = `${town(shown)}<canvas id="hX" aria-hidden="true"></canvas><div class="wire" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 2Q50 52 100 2"/></svg>${Array.from({length: 10}, (_, i) => { const x = .05 + i * .1, y = 2 + 50 * x * (1 - x) * 2; return `<span class="bulb" style="left:${x * 100}%;top:${y}px;--c:${['#ff6a4d', '#ffd23f', '#58d39b', '#8fb4ff', '#ff9ec4'][i % 5]};--d:${(i * .37 % 1.6).toFixed(2)}s"></span>`; }).join('')}</div>
      <div class="msg"><h2 id="hT"></h2><div id="hC" role="timer"></div><p id="hP"></p><p id="hL"></p></div><div class="hbtn">${shown === 'plain' ? '' : '<button id="hF">Launch a firework</button>'}<button id="hM"></button></div>`;
    $('hM').onclick = () => { flip(); save(); paint(); motionLabel(); run(); };
    if ($('hF')) $('hF').onclick = show;
    motionLabel(); words(); bulbs(); tickClock(); size(); if (was === 'eve' && shown === 'newyear') { finale = true; party(); }
  }
  const motionLabel = () => { if ($('hM')) $('hM').textContent = moving() ? 'Pause animation' : 'Play animation'; };
  const bulbs = () => el.querySelectorAll('.bulb').forEach((b, i) => b.classList.toggle('on', i < lit));
  function size() { const c = $('hX'); if (!c) return; dpr = Math.min(1.5, devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight; c.width = W * dpr; c.height = H * dpr; cx = c.getContext('2d'); cx.scale(dpr, dpr);
    flakes = shown === 'plain' ? [] : Array.from({length: Math.min(110, Math.round(W / 11))}, () => ({x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.4, v: .25 + Math.random() * .7, p: Math.random() * 6})); paintSky(0); }
  // The button always gives a firework, also while the animation is paused. Where the device asks for less movement, it opens at once and only fades.
  function show() {
    const from = W < 640 ? .12 : .42, gap = (.94 - from) / 3, order = [1, 0, 2];
    order.forEach((n, i) => { const x = W * (from + gap * (n + .2 + Math.random() * .6)); if (still.matches && !moving()) burst(x, H * (.2 + Math.random() * .22), 60, COL[(n + Math.floor(Math.random() * 2) * 3) % 5], true); else launch(x, i * 13); });
    seen = true; run();
  }
  const launch = (x, wait = 0) => { if (rockets.length < 30) rockets.push({x, y: H, to: H * (.14 + Math.random() * .3), v: H / 48 + Math.random() * 2, w: wait, c: COL[Math.floor(Math.random() * COL.length)]}); };
  const burst = (x, y, n = 64, c, fixed = false) => {
    const c2 = c || COL[Math.floor(Math.random() * 5)], size = 1 + Math.random() * .4;
    for (let i = 0; i < n && sparks.length < 1400; i++) { const a = i / n * 6.283, s = (i % 3 ? 2.4 + Math.random() * 1.2 : .8 + Math.random() * 1.2) * size, dx = Math.cos(a) * s, dy = Math.sin(a) * s, far = fixed ? 24 : 0; sparks.push({x: x + dx * far, y: y + dy * far, dx, dy, l: 1, c: i % 4 ? c2 : '#fff', fixed}); }
  };
  function paintSky(k) {
    if (!cx) return; cx.clearRect(0, 0, W, H);
    for (const r of rockets) { if (r.w > 0) { r.w -= k; continue; } r.y -= r.v * k; cx.fillStyle = r.c; cx.fillRect(r.x - 2, r.y, 4, 18); if (r.y <= r.to) { burst(r.x, r.y, 64, r.c); r.x = -1; } }
    rockets = rockets.filter(r => r.x >= 0);
    cx.lineWidth = 3; cx.lineCap = 'round';
    for (const s of sparks) {
      if (!s.fixed) { s.x += s.dx * k; s.y += s.dy * k; s.dy += .022 * k; s.dx *= 1 - .014 * k; s.dy *= 1 - .008 * k; }
      s.l -= .0095 * k; cx.globalAlpha = Math.max(0, Math.min(1, s.l * 1.6)); cx.strokeStyle = s.c; cx.beginPath(); cx.moveTo(s.x - s.dx * 3.5, s.y - s.dy * 3.5); cx.lineTo(s.x, s.y); cx.stroke();
    }
    sparks = sparks.filter(s => s.l > 0); cx.globalAlpha = .9; cx.fillStyle = '#fff'; if (!moving()) k = 0;
    for (const f of flakes) { f.y += f.v * k; f.x += Math.sin(f.p += .012 * k) * .35 * k; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; } cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.3); cx.fill(); }
    cx.globalAlpha = 1;
  }
  let last = 0;
  function frame(t) { raf = 0; if (!el || el.hidden || !seen || document.hidden || !moving() && !sparks.length && !rockets.length) return; const k = Math.min(3, (t - last) / 16.7 || 1); last = t; paintSky(k);
    if (moving() && t > next && (shown === 'eve' || shown === 'newyear')) { next = t + (finale || shown === 'newyear' ? 1100 : 3600) + Math.random() * 1200; launch(W * (.3 + Math.random() * .65)); } raf = requestAnimationFrame(frame); }
  const run = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const hero = (n, open) => { el = $('hero'); el.hidden = !open; if (!open) { clearInterval(clock); clock = 0; return; } const up = n > lit; lit = n;
    if (!el.firstChild) { build(); new ResizeObserver(() => { if (!el.hidden && (el.clientWidth !== W || el.clientHeight !== H)) size(); }).observe(el); new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; run(); }).observe(el); el.addEventListener('click', e => { if (!e.target.closest('button') && shown !== 'plain' && moving()) { const r = el.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top); } }); }
    else { words(); bulbs(); if (up && moving() && shown !== 'plain') launch(W * .7); }
    if (!clock) clock = setInterval(tickClock, 1000); tickClock(); run(); };
  document.addEventListener('visibilitychange', run); still.addEventListener('change', () => { paint(); if (el && el.firstChild) motionLabel(); run(); });

  /* ----- celebration over the board ----- */
  function party() {
    if (!moving()) return; const w = $('wrap'); if (!w || !w.offsetParent) return; const box = document.createElement('div'); box.className = 'party'; box.setAttribute('aria-hidden', 'true'); w.append(box);
    const set = ['P', 'N', 'B', 'R', 'Q', 'K'];
    for (let i = 0; i < 26; i++) { const e = document.createElement('span'), a = Math.random() * 6.283, d = 60 + Math.random() * 190; e.innerHTML = i % 3 ? '' : `<svg viewBox="0 0 45 45">${PIECES[set[i % 6]]}</svg>`; if (i % 3) e.style.background = COL[i % 5]; else e.className = 'pc'; box.append(e);
      e.animate([{transform: 'translate(-50%,-50%) scale(.3)', opacity: 1}, {transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 60}px) rotate(${a * 90}deg)`, opacity: 1, offset: .6}, {transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d + 90}px) rotate(${a * 200}deg)`, opacity: 0}], {duration: 1300 + Math.random() * 400, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards'}); }
    setTimeout(() => box.remove(), 1800);
  }

  /* ----- board styles ----- */
  function menu() {
    const b = $('lookB'), m = $('lookM'), close = f => { m.hidden = true; b.setAttribute('aria-expanded', 'false'); if (f) b.focus(); };
    const fill = () => { m.innerHTML = `<p>Board style</p>${Object.entries(BOARDS).map(([k, v]) => `<button data-k="${k}" aria-pressed="${P.board === k}"><span class="sw" style="--a:${v[1]};--b:${v[2]}"></span>${v[0]}</button>`).join('')}<button data-m aria-pressed="${moving()}">${moving() ? 'Animations are on' : 'Animations are off'}</button>`; };
    b.onclick = () => { if (!m.hidden) return close(); fill(); m.hidden = false; b.setAttribute('aria-expanded', 'true'); m.querySelector('[aria-pressed=true]').focus(); };
    m.onclick = e => { const x = e.target.closest('button'); if (!x) return; const mo = 'm' in x.dataset; if (mo) flip(); else P.board = x.dataset.k; save(); paint(); fill(); m.querySelector(mo ? '[data-m]' : `[data-k=${P.board}]`).focus(); if (el && el.firstChild) motionLabel(); run(); };
    m.onkeydown = e => { if (e.key === 'Escape') close(1); }; document.addEventListener('pointerdown', e => { if (!m.hidden && !e.target.closest('#look')) close(); });
  }
  return {hero, party, menu, moving};
})();
