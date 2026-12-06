/* Berlin Sales Kit — showcase, customer meetings, quotations and PDF sharing.
   The public site carries no prices: the price book, customers and quotations live only on each device. */
(() => {
'use strict';
const K = window.KIT, IDX = window.IDX || {}, OBJ = window.OBJ || [];
const SITE = 'https://sarvagya2202.github.io/berlin-sales-kit/';
const PIN_HASH = 'd42fd3648f22d7770e75ac161f43675c6aed8fc2f444fa73d3bf5bd3e3a3dc93';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d){ try{ const v = localStorage.getItem('kit.' + k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem('kit.' + k, JSON.stringify(v)); }catch(e){} } };
const lineById = id => K.lines.find(l => l.id === id);
const catById = id => K.catalogues.find(c => c.id === id);
const pageImg = (cid, p, thumb) => `pages/${cid}/${String(p).padStart(2, '0')}${thumb ? '-t' : ''}.webp`;
const pdfUrl = cid => `pdf/${cid}.pdf`;
const absUrl = rel => new URL(rel, SITE).href;
const isManual = cid => !(IDX[cid] && IDX[cid].w);
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></svg>',
  factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21V10l6 4V10l6 4V4h6v17z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.5-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>'
};
Object.assign(I, {
  brief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2a5 5 0 0 1 6 4.8"/></svg>',
  meet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 4.5h11v8.5H8l-3 3v-3H3z"/><path d="M14 9h7v8h-2v3l-3-3h-5v-4"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5h8l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h4.5"/><path d="M9.5 11h5M9.5 13.6h5M12 11c2 0 2 3.6-.5 3.6H10l3.6 3.9"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
});
const toast = t => { $$('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };

/* ================= PIN LOCK (soft lock for the sales team) ================= */
async function sha(s){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('berlin-kit:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function lockScreen(){
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'lock'; let v = '';
    d.innerHTML = `<div class="l"><img src="img/logo-wordmark.webp" alt="Berlin Machineries" style="height:54px"><div class="mono">Sales Kit · enter team PIN</div><div class="dots">${'<i></i>'.repeat(6)}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button data-k="${n}">${n}</button>`).join('')}</div><div class="mono">${esc(K.company.tagline)}</div></div>
      <div class="r"><div class="disp">Advanced<br>EDM &amp;<br>Conven&shy;tional</div></div>`;
    document.body.appendChild(d);
    const paint = () => $$('.dots i', d).forEach((i, n) => i.classList.toggle('f', n < v.length));
    const key = async k => {
      if(k === '⌫'){ v = v.slice(0, -1); paint(); return; }
      if(v.length >= 6) return; v += k; paint();
      if(v.length === 6){ const h = await sha(v); const ok = h === (store.get('pin', null) || PIN_HASH);
        if(ok){ sessionStorage.setItem('kit.ok', '1'); d.remove(); document.removeEventListener('keydown', kd); res(); }
        else { $('.dots', d).classList.add('err'); setTimeout(() => { v = ''; paint(); $('.dots', d).classList.remove('err'); }, 450); } }
    };
    d.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if(b) key(b.dataset.k); });
    const kd = e => { if(/^\d$/.test(e.key)) key(e.key); if(e.key === 'Backspace') key('⌫'); };
    document.addEventListener('keydown', kd);
  });
}

/* ================= SHELL ================= */
const NAV = [['home', 'Showcase', 'home'], ['machines', 'Machines', 'grid'], ['cats', 'Catalogues', 'book'], ['ind', 'Industries', 'factory'], ['finder', 'Finder', 'target'], ['calc', 'Calculate', 'calc'], ['answers', 'Answers', 'chat'], ['desk', 'Sales desk', 'brief']];
const TABS = [['home', 'Showcase', 'home'], ['machines', 'Machines', 'grid'], ['cats', 'Catalogues', 'book'], ['desk', 'Desk', 'brief'], ['more', 'More', 'more']];
function shell(){
  document.body.insertAdjacentHTML('afterbegin', `<header class="top"><a href="#home"><img class="logo" src="img/logo-wordmark.webp" alt="Berlin Machineries"></a>
    <nav class="nav">${NAV.map(n => `<a href="#${n[0]}" data-n="${n[0]}" class="${n[0] === 'desk' ? 'dk' : ''}">${n[1]}${n[0] === 'desk' ? '<i class="nb" data-due hidden></i>' : ''}</a>`).join('')}</nav>
    <div class="tact"><button class="pill meetb" data-meetbtn title="Start a customer meeting">${I.meet}<span>Meeting</span></button><button class="pill" id="bExpo" title="Showcase loop — full-screen attract mode">${I.play}<span>Expo</span></button><button class="me" data-me title="Profile & settings"></button></div></header>
    <main id="main"></main><nav class="tabbar">${TABS.map(n => n[0] === 'more' ? `<a href="#" data-more>${I.more}${n[1]}</a>` : `<a href="#${n[0]}" data-n="${n[0]}">${I[n[2]]}${n[1]}${n[0] === 'desk' ? '<i class="nb" data-due hidden></i>' : ''}</a>`).join('')}</nav>`);
  $('#bExpo').onclick = () => attract();
  $$('[data-meetbtn]').forEach(b => b.onclick = () => MEET.get() ? meetEnd() : meetStart());
  $$('[data-me]').forEach(b => b.onclick = () => meMenu());
  $$('[data-more]').forEach(b => b.onclick = e => { e.preventDefault(); moreSheet(); });
  paintMe(); paintMeet();
}
const ROUTES = {};
function route(){
  const h = decodeURIComponent((location.hash || '#home').slice(1)); const [v, ...a] = h.split('/');
  const fn = ROUTES[v] || ROUTES.home; const main = $('#main');
  main.innerHTML = `<div class="view">${fn(...a)}</div>`;
  const sec = { line: 'machines', ind: 'ind', customers: 'desk', visitors: 'desk', quotes: 'desk', quote: 'desk' }[v] || v;
  $$('[data-n]').forEach(x => x.classList.toggle('on', x.dataset.n === sec));
  window.scrollTo(0, 0); (AFTER[v] || (() => {}))(...a);
  if(v === 'line' && a[0] && lineById(a[0])) meetTrack('lines', a[0]); paintDue();
}
const AFTER = {};

/* ================= SHOWCASE (home) ================= */
const FACTS = [
  ['Wire cut', 'The wire is reused.', 'Molybdenum wire winds back and forth on the drum and is reused, which keeps running cost low.'],
  ['Spark EDM', 'No cutting force.', 'Thin ribs and delicate details are burned, not machined, so they do not deflect or break.'],
  ['Twin-head', 'Two cavities, one datum.', 'Each head burns its own cavity at the same time, from one clamping — rough on one while the other finishes.'],
  ['EDM drill', 'Hardness doesn’t matter.', 'Only conductivity matters: small holes through hardened steel and carbide alike.'],
  ['BM Series', 'No homing after power-up.', 'Absolute AC servos keep their position — switch on and continue.'],
  ['FDK-77160', '8000 kg on the table.', '1800 × 1600 mm of travel and 950 mm Z for the largest dies.'],
  ['Spark finish', 'Mirror to Ra 0.1 µm.', 'The PIKA circuit on the BM Series burns a mirror finish straight from the machine.'],
  ['Grinding', 'Flat to 0.002 mm.', 'Microfeed and least count of 0.002 mm on OT and FH grinders.']
];
ROUTES.home = () => `
  <section class="hero"><div class="hl"><div class="mono">Berlin Machineries · Pune, India</div>
    <h1 class="disp">Advanced EDM <span>& Conventional</span> Machinery</h1>
    <p>Wire cut, spark and EDM drills; radial drills, grinders, saws, lathes and milling — a complete tool room from one supplier, installed and serviced by our own engineers.</p>
    <div class="cta"><a class="pill dark" href="#machines">${I.grid} Explore machines</a><a class="pill" href="#finder">${I.target} Find the right machine</a><a class="pill" href="#cats">${I.book} Catalogues</a><a class="pill" href="#calc">${I.calc} Calculators</a></div></div>
    <div class="hr"><div class="lab"><span class="mono" style="color:#ffd1d6">2026 range</span><b id="hrw">WIRE</b></div><img id="hri" src="img/w-hyper.webp" alt=""><canvas class="spark" id="spk"></canvas></div></section>
  <div class="stats">${K.company.stats.map(s => `<div class="stat"><b data-count="${esc(s[0])}">${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>
  <div class="sec"><h2 class="disp">The range</h2><span class="mono">Tap a line</span></div>
  <div class="lines">${K.lines.map(l => `<a class="lcard ${l.div}" href="#line/${l.id}"><div class="w disp">${l.word}</div><div class="t">${esc(l.t)}</div><div class="s">${l.series.length} ${l.series.length === 1 ? 'series' : 'series'} · ${esc(l.head)}</div><img src="${l.img}" alt="" loading="lazy"></a>`).join('')}</div>
  <div class="sec"><h2 class="disp">Did you know?</h2><span class="mono">Swipe</span></div>
  <div class="facts">${FACTS.map(f => `<div class="fact"><span class="mono">${esc(f[0])}</span><b>${esc(f[1])}</b><p>${esc(f[2])}</p></div>`).join('')}</div>
  <div class="sec"><h2 class="disp">Why Berlin</h2></div>
  <div class="why">${K.company.why.map((w, i) => `<div><i>0${i + 1}</i><b>${esc(w[0])}</b><p>${esc(w[1])}</p></div>`).join('')}</div>
  <div class="sec"><h2 class="disp">Uptime is the product</h2></div>
  <section class="service"><div class="sl"><div class="mono">After-sales service</div><ul>${K.company.service.map(s => `<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join('')}</ul></div>
    <div class="sr2"><div class="mono" style="color:#ff8a95">Service stations</div><b class="disp" style="font-size:42px">10+ · 250+ · 20+</b><span style="color:#C9CDD3;max-width:60%">${esc(K.company.stations)}</span><span style="color:#9aa1a9;font-size:13px;max-width:55%">Meet Veer, the Berlin eagle.</span><img src="img/mascot.webp" alt="Veer, the Berlin eagle"></div></section>
  <div class="sec"><h2 class="disp">Trusted by</h2></div><div class="clients"><img src="img/clients.webp" alt="Berlin clients" loading="lazy"></div>
  <p class="foot">${esc(K.company.disclaimer)}<br>${esc(K.company.phone)} · ${esc(K.company.email)} · ${esc(K.company.web)}</p>`;
let heroT = null;
AFTER.home = () => {
  const ls = K.lines; let i = 0; clearInterval(heroT);
  heroT = setInterval(() => { const img = $('#hri'), w = $('#hrw'); if(!img){ clearInterval(heroT); return; } i = (i + 1) % ls.length; img.style.opacity = 0; setTimeout(() => { img.src = ls[i].img; w.textContent = ls[i].word; img.style.opacity = 1; }, 450); }, 3800);
  sparks($('#spk'));
};
function sparks(cv){
  if(!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d'); let P = [];
  const fit = () => { cv.width = cv.offsetWidth * 2; cv.height = cv.offsetHeight * 2; }; fit();
  const tick = () => { if(!cv.isConnected) return; ctx.clearRect(0, 0, cv.width, cv.height);
    if(Math.random() < .5){ const x = cv.width * (.45 + Math.random() * .15), y = cv.height * (.55 + Math.random() * .1); for(let k = 0; k < 4; k++) P.push({ x, y, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 2, l: 1 }); }
    P = P.filter(p => p.l > 0); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .45; p.l -= .035; ctx.strokeStyle = `rgba(255,${200 + Math.random() * 55 | 0},120,${p.l})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 1.6, p.y - p.vy * 1.6); ctx.stroke(); });
    requestAnimationFrame(tick); };
  tick();
}

/* ================= MACHINES ================= */
ROUTES.machines = () => `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Machines</h2><span class="mono">${K.lines.reduce((a, l) => a + l.series.length, 0)} series · 14 catalogues</span></div>
  <h3 class="mono" style="margin:6px 0 12px">Advanced EDM</h3><div class="lines">${K.lines.filter(l => l.div === 'edm').map(lineCard).join('')}</div>
  <h3 class="mono" style="margin:28px 0 12px">Conventional machinery</h3><div class="lines">${K.lines.filter(l => l.div === 'conv').map(lineCard).join('')}</div>`;
const lineCard = l => `<a class="lcard ${l.div}" href="#line/${l.id}"><div class="w disp">${l.word}</div><div class="t">${esc(l.t)}</div><div class="s">${l.series.map(s => esc(s.n)).join(' · ')}</div><img src="${l.img}" alt="" loading="lazy"></a>`;
ROUTES.line = id => {
  const l = lineById(id); if(!l) return ROUTES.machines();
  const pg = (c, p) => c || l.cat[0];
  return `<a class="back" href="#machines">${I.l} All machines</a>
  <section class="lhero ${l.div}"><div class="a"><div class="mono">${esc(l.t)}</div><div class="w disp">${l.word}</div><h1>${esc(l.head)}</h1><p class="lead">${esc(l.lead)}</p>
    <div class="btnrow" style="margin-top:auto">${l.cat.map(c => `<button class="pill dark" data-view="${c}|1">${I.book} ${esc(catById(c).t)}</button>`).join('')}<button class="pill" data-share="${l.cat.join(',')}">${I.wa} Send PDF</button></div></div>
    <div class="b"><img src="${l.img}" alt=""><div class="floats">${l.stats.map(s => `<div class="ft"><i></i><span>${esc(s[2])}</span><b>${esc(s[0])}<small>${esc(s[1])}</small></b></div>`).join('')}</div></div></section>
  <div class="kstats">${l.stats.map(s => `<div><b>${esc(s[0])}<small>${esc(s[1])}</small></b><span>${esc(s[2])}</span></div>`).join('')}</div>
  <div class="sec"><h2 class="disp">Series</h2><span class="mono">Tap for details</span></div>
  <div class="series">${l.series.map((s, i) => `<button class="scard" data-series="${l.id}|${i}"><div class="im">${s.img ? `<img src="${s.img}" alt="" loading="lazy">` : `<img class="pg" src="${pageImg(s.c || l.cat[0], s.p, 1)}" alt="" loading="lazy">`}</div>
     <div class="bd"><div class="tg">${esc(s.tag)}</div><h3>${esc(s.n)}</h3><div class="m">${esc(s.models)}</div><div class="k2">${s.k.slice(0, 4).map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div></div></button>`).join('')}</div>
  <div class="twocol" style="margin-top:18px"><div class="box"><h3>How it works</h3><p>${esc(l.how)}</p><h3 style="margin-top:16px">Materials</h3><p>${esc(l.materials)}</p></div>
    <div class="box"><h3>Where it works</h3><ul class="tick">${l.apps.map(a => `<li>${esc(a)}</li>`).join('')}</ul><div class="chips" style="margin-top:14px">${K.industries.filter(n => n.use.some(u => u[0] === l.id)).map(n => `<a class="chip red" href="#ind/${n.id}">${esc(n.n)}</a>`).join('')}</div></div></div>
  <div class="sec"><h2 class="disp">Go to page</h2><span class="mono">Opens the catalogue</span></div>
  <div class="pages">${l.pages.map(p => { const c = p[2] || l.cat[0]; return `<button class="ptile" data-view="${c}|${p[1]}"><img src="${pageImg(c, p[1], 1)}" alt="" loading="lazy"><span>${esc(p[0])}</span><small>${esc(catById(c).vol)} · p.${p[1]}</small></button>`; }).join('')}</div>
  <p class="foot">${esc(K.company.disclaimer)}</p>`;
};
function seriesSheet(lid, i){
  const l = lineById(lid), s = l.series[+i], c = s.c || l.cat[0]; meetTrack('lines', lid); meetTrack('series', lid + '|' + i);
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in"><div class="grab"></div><div class="sd"><div class="pic">${s.img ? `<img src="${s.img}" alt="">` : `<img src="${pageImg(c, s.p)}" alt="">`}</div>
    <div><div class="mono">${esc(l.t)}</div><h2 class="disp">${esc(s.n)}</h2><div class="red" style="font-weight:700">${esc(s.tag)}</div><div class="mono" style="margin:6px 0 10px">${esc(s.models)}</div>
    <div class="k2">${s.k.map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>
    <ul class="tick">${s.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <div class="btnrow"><button class="pill dark" data-view="${c}|${s.p}">${I.book} Catalogue page ${s.p}</button>${(s.more || []).map(m => `<button class="pill" data-view="${c}|${m[1]}">${esc(m[0])} · p.${m[1]}</button>`).join('')}<button class="pill" data-sharepage="${c}|${s.p}|${esc(s.n)}">${I.wa} Send PDF</button><button class="pill red" data-qadd="${lid}|${i}">${I.quote} Quotation</button></div>
    <p class="mono" style="margin-top:14px;text-transform:none;letter-spacing:0">Source: ${esc(catById(c).t)} catalogue 2026, page ${s.p}. Final figures are confirmed in the quotation.</p></div></div></div>`;
  d.addEventListener('click', e => { if(e.target === d || e.target.closest('[data-qadd]')) d.remove(); });
  let y0 = null; const inr = $('.in', d);
  inr.addEventListener('touchstart', e => { y0 = inr.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  inr.addEventListener('touchend', e => { if(y0 != null && e.changedTouches[0].clientY - y0 > 90) d.remove(); }, { passive: true });
  document.body.appendChild(d);
}

/* ================= CATALOGUE LIBRARY ================= */
let LIBF = 'all', SEL = null;
ROUTES.cats = () => {
  const list = K.catalogues.filter(c => LIBF === 'all' || c.div === LIBF);
  return `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Catalogues</h2>
    <div class="btnrow" style="margin:0"><button class="pill ${SEL ? 'red' : ''}" id="bSel">${I.share} ${SEL ? 'Cancel' : 'Send a pack'}</button><button class="pill" id="bOff">${I.dl} Save for offline</button></div></div>
  <div class="tabs2">${[['all', 'All'], ['edm', 'Advanced EDM'], ['conv', 'Conventional'], ['ctrl', 'Control manuals']].map(f => `<button class="chip ${LIBF === f[0] ? 'on' : ''}" data-f="${f[0]}">${f[1]}</button>`).join('')}</div>
  ${SEL ? '<p class="note">Tap the catalogues to send, then press <b>Send</b>. They go as PDF files on WhatsApp, with a formal message.</p>' : ''}
  ${[['edm', 'Advanced EDM'], ['conv', 'Conventional machinery'], ['ctrl', 'Control manuals']].filter(g => list.some(c => c.div === g[0])).map(g => `<h3 class="mono" style="margin:18px 0 10px">${g[1]}</h3><div class="lib ${g[0] === 'edm' ? 'wide' : ''} ${SEL ? 'selmode' : ''}">${list.filter(c => c.div === g[0]).map(c => { const ix = IDX[c.id] || {}; const man = isManual(c.id);
    return `<div class="cat ${SEL && SEL.has(c.id) ? 'sel' : ''}" data-cat="${c.id}"><span class="tick">✓</span><button class="cv ${ix.w > ix.h ? 'land' : ''}" data-open="${c.id}" style="width:100%">${man ? `<div class="man"><span>${esc(c.word)}</span><small>${esc(c.t)}</small></div>` : `<img src="${pageImg(c.id, 1, 1)}" alt="" loading="lazy">`}</button>
      <div class="ti">${esc(c.t)}</div><div class="vo">${esc(c.vol)} · ${ix.n || ''} pages · ${ix.mb || ''} MB</div>
      <div class="acts"><button class="v" data-open="${c.id}">View</button><a href="${pdfUrl(c.id)}" download target="_blank" rel="noopener">PDF</a><button data-share="${c.id}">Share</button></div></div>`; }).join('')}</div>`).join('')}
  ${SEL ? `<div class="packbar"><b>${SEL.size} selected</b><button class="pill red" id="bSend">${I.share} Send</button></div>` : ''}`;
};
AFTER.cats = () => {
  $$('[data-f]').forEach(b => b.onclick = () => { LIBF = b.dataset.f; route(); });
  $('#bSel').onclick = () => { SEL = SEL ? null : new Set(); route(); };
  $('#bOff').onclick = () => offline();
  const bs = $('#bSend'); if(bs) bs.onclick = () => { if(!SEL.size){ toast('Select at least one catalogue'); return; } sendPack([...SEL]); };
};
function sendPack(ids, to){ shareCats(ids, to && typeof to === 'object' ? to : (to ? { phone: to } : null)); }

/* ================= VIEWER / PRESENT ================= */
function viewer(cid, page = 1){
  const c = catById(cid), ix = IDX[cid];
  if(!c || !ix) return; meetTrack('cats', cid);
  if(isManual(cid)){ window.open(pdfUrl(cid), '_blank', 'noopener'); return; }
  const n = ix.n; page = Math.max(1, Math.min(n, +page || 1));
  const v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = `<div class="vb"><button class="icon" data-x title="Close">${I.x}</button><span class="ttl">${esc(c.t)}</span><span class="pn"><span id="pn">${page}</span> / ${n}</span>
    <button class="icon" data-clean title="Present full screen">${I.expand}</button><button class="icon" data-shr title="Send this catalogue as PDF">${I.wa}</button><a class="icon" href="${pdfUrl(cid)}" download target="_blank" rel="noopener" title="Download PDF">${I.dl}</a></div>
    <div style="position:relative;flex:1;display:flex;min-height:0"><button class="nav-arr l" data-p="-1">${I.l}</button><div class="strip">${Array.from({ length: n }, (_, i) => `<div class="slide"><img data-src="${pageImg(cid, i + 1)}" alt="Page ${i + 1}"></div>`).join('')}</div><button class="nav-arr r" data-p="1">${I.r}</button></div>
    <div class="thumbs">${Array.from({ length: n }, (_, i) => `<button data-t="${i + 1}"><img src="${pageImg(cid, i + 1, 1)}" alt="" loading="lazy"></button>`).join('')}</div>`;
  document.body.appendChild(v);
  const strip = $('.strip', v), slides = $$('.slide', v);
  const load = i => [i - 1, i, i + 1].forEach(k => { const s = slides[k]; if(s){ const im = $('img', s); if(!im.src) im.src = im.dataset.src; } });
  let cur = page - 1;
  const go = (i, smooth) => { i = Math.max(0, Math.min(n - 1, i)); load(i); strip.scrollTo({ left: i * strip.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); };
  const mark = i => { cur = i; $('#pn', v).textContent = i + 1; load(i); $$('.thumbs button', v).forEach((b, k) => b.classList.toggle('on', k === i)); const tb = $$('.thumbs button', v)[i]; if(tb) tb.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); };
  strip.addEventListener('scroll', () => { const i = Math.round(strip.scrollLeft / strip.clientWidth); if(i !== cur) mark(i); }, { passive: true });
  requestAnimationFrame(() => { go(page - 1); mark(page - 1); });
  const close = () => { v.remove(); document.removeEventListener('keydown', kd); if(document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
  v.addEventListener('click', e => {
    const t = e.target.closest('button'); if(!t) return;
    if(t.hasAttribute('data-x')) close();
    else if(t.dataset.p) go(cur + +t.dataset.p, true);
    else if(t.dataset.t) go(+t.dataset.t - 1, true);
    else if(t.hasAttribute('data-clean')){ v.classList.add('clean'); if(v.requestFullscreen) v.requestFullscreen().catch(() => {}); toast('Presenting — tap the top edge to show controls'); }
    else if(t.hasAttribute('data-shr')) sharePage(cid, cur + 1);
  });
  v.addEventListener('click', e => { if(v.classList.contains('clean') && (e.clientY < 80)) v.classList.remove('clean'); });
  let lastTap = 0; strip.addEventListener('click', e => { const now = Date.now(); if(now - lastTap < 300){ const s = e.target.closest('.slide'); if(s) s.classList.toggle('zoom'); } lastTap = now; });
  const kd = e => { if(e.key === 'ArrowRight') go(cur + 1, true); if(e.key === 'ArrowLeft') go(cur - 1, true); if(e.key === 'Escape') close(); };
  document.addEventListener('keydown', kd);
  window.addEventListener('resize', () => go(cur), { once: false });
}
function sharePage(cid, p){ shareCats([cid], null, { page: p }); }

/* ================= INDUSTRIES ================= */
ROUTES.ind = id => {
  if(id){ const n = K.industries.find(x => x.id === id); if(!n) return ROUTES.ind();
    return `<a class="back" href="#ind">${I.l} All industries</a><div class="sec" style="margin-top:0"><div><div class="mono">Industry</div><h2 class="disp" style="font-size:46px">${esc(n.n)}</h2></div></div>
    <div class="box" style="margin-bottom:16px"><h3>What they make</h3><p>${esc(n.need)}</p></div>
    <div class="uses">${n.use.map(u => { const l = lineById(u[0]); return `<a class="use" href="#line/${l.id}"><img src="${l.img}" alt="" loading="lazy"><div><div class="w disp">${l.word}</div><b>${esc(l.t)}</b><div style="color:var(--steel);font-size:14.5px">${esc(u[1])}</div></div><span class="pill go">Open ${I.r}</span></a>`; }).join('')}</div>
    <p class="foot">References are to Berlin 2026 catalogues.</p>`; }
  return `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Industries</h2><span class="mono">What the customer makes → which Berlin machine</span></div>
  <div class="inds">${K.industries.map(n => `<a class="icard" href="#ind/${n.id}"><span class="ic">${n.ic}</span><h3>${esc(n.n)}</h3><p>${esc(n.need)}</p><div class="chips" style="margin-top:auto">${n.use.slice(0, 4).map(u => `<span class="chip" style="padding:5px 10px;font-size:12px">${lineById(u[0]).word}</span>`).join('')}</div>${n.img ? `<img class="bgimg" src="${n.img}" alt="">` : ''}</a>`).join('')}</div>`;
};

/* ================= MACHINE FINDER (expo game) ================= */
let FJ = null, FW = null;
ROUTES.finder = () => {
  const q = K.finder[0];
  const job = FJ && q.opts.find(o => o[0] === FJ);
  let res = '';
  if(job){ const l = lineById(job[3]);
    if(l.id === 'wire'){
      res = `<div class="result"><div class="mono">Step 2 · What matters most?</div><div class="finder" style="margin-top:12px">${K.wireNeeds.map(w => `<button class="fopt ${FW === w[0] ? 'on' : ''}" data-fw="${w[0]}"><b>${esc(w[1])}</b><span>${w[2].join(' · ')}</span></button>`).join('')}</div>
        ${FW ? (() => { const w = K.wireNeeds.find(x => x[0] === FW); const ss = w[2].map(n => l.series.findIndex(s => s.n === n)).filter(i => i >= 0);
          return `<div style="margin-top:20px"><div class="mono">Berlin recommends</div><h2 class="disp" style="font-size:40px;margin:6px 0">${w[2].map(esc).join(' · ')}</h2><p style="color:var(--steel)">${esc(w[3])}</p>
            <div class="series" style="margin-top:12px">${ss.map(i => { const s = l.series[i]; return `<button class="scard" data-series="wire|${i}"><div class="im"><img src="${s.img}" alt=""></div><div class="bd"><div class="tg">${esc(s.tag)}</div><h3>${esc(s.n)}</h3><div class="k2">${s.k.slice(0, 2).map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div></div></button>`; }).join('')}</div></div>`; })() : ''}</div>`;
    } else {
      res = `<div class="result"><div class="mono">Berlin recommends</div><div style="display:grid;grid-template-columns:1fr 1.2fr;gap:20px;align-items:center"><img src="${l.img}" alt="" style="max-height:260px;margin:auto"><div><div class="w disp red" style="font-size:72px">${l.word}</div><h2 style="margin:4px 0">${esc(l.t)}</h2><p style="color:var(--steel)">${esc(l.lead)}</p>
        <div class="chips">${l.series.map((s, i) => `<button class="chip" data-series="${l.id}|${i}">${esc(s.n)}</button>`).join('')}</div><div class="btnrow"><a class="pill dark" href="#line/${l.id}">Explore ${esc(l.word.toLowerCase())} ${I.r}</a><button class="pill" data-view="${l.cat[0]}|1">${I.book} Catalogue</button></div></div></div></div>`;
    } }
  return `<div class="veer"><img src="img/mascot.webp" alt=""><div><b>Not sure which machine?</b><p>Tell Veer what you make. We’ll match the machine — then confirm it with a trial on your part.</p></div></div>
    <div class="mono" style="margin-bottom:10px">Step 1 · ${esc(q.q)}</div>
    <div class="finder">${q.opts.map(o => `<button class="fopt ${FJ === o[0] ? 'on' : ''}" data-fj="${o[0]}"><b>${esc(o[1])}</b><span>${esc(o[2])}</span><span class="w disp">${lineById(o[3]).word}</span></button>`).join('')}</div>${res}
    ${FJ ? '<div class="btnrow"><button class="pill" id="fReset">Start again</button></div>' : ''}`;
};
AFTER.finder = () => {
  $$('[data-fj]').forEach(b => b.onclick = () => { FJ = b.dataset.fj; FW = null; route(); setTimeout(() => { const r = $('.result'); if(r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); });
  $$('[data-fw]').forEach(b => b.onclick = () => { FW = b.dataset.fw; const y = window.scrollY; route(); window.scrollTo(0, y); setTimeout(() => { const r = $('.result .series'); if(r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); });
  const r = $('#fReset'); if(r) r.onclick = () => { FJ = FW = null; route(); };
};

/* ================= ANSWERS (search everything) ================= */
let ATAB = 'faq', AQ = '';
const norm = s => String(s).toLowerCase();
function snippet(t, terms){ const low = norm(t); let i = -1; for(const w of terms){ i = low.indexOf(w); if(i >= 0) break; } if(i < 0) i = 0;
  const s = Math.max(0, i - 70); let out = esc((s ? '…' : '') + t.slice(s, s + 200) + '…'); terms.forEach(w => { if(w.length > 1) out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return out; }
function searchAll(q){
  const terms = norm(q).split(/\s+/).filter(w => w.length > 1); if(!terms.length) return null;
  const rx = terms.map(w => new RegExp((/^\d/.test(w) ? '(?<![\\d.])' : '') + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (/\d$/.test(w) ? '(?![\\d])' : ''), 'g'));
  const sc = t => { const l = norm(t); let s = 0; for(const r of rx){ const m = l.match(r); if(!m) return 0; s += m.length; } return s; };
  const faq = K.faq.map(f => [sc(f[0] + ' ' + f[1]) + (sc(f[0]) ? 5 : 0), f]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  const ser = []; K.lines.forEach(l => l.series.forEach((s, i) => { const v = sc([l.t, s.n, s.tag, s.models, s.pts.join(' '), s.k.map(k => k.join(' ')).join(' ')].join(' ')); if(v) ser.push([v, l, s, i]); }));
  ser.sort((a, b) => b[0] - a[0]);
  const pages = []; Object.keys(IDX).forEach(cid => (IDX[cid].tx || []).forEach((t, p) => { const v = sc(t); if(v) pages.push([v, cid, p + 1, t]); }));
  pages.sort((a, b) => b[0] - a[0]);
  const obj = OBJ.map(o => [sc(o.join(' ')), o]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  return { terms, faq, ser, pages, obj };
}
const qaHTML = f => `<details class="qa"><summary>${esc(f[0])}</summary><div>${esc(f[1])}${f[2] ? `<div class="chips" style="margin-top:10px">${f[2].filter(x => lineById(x)).map(x => `<a class="chip" href="#line/${x}">${lineById(x).word} ${I.r}</a>`).join('')}</div>` : ''}</div></details>`;
const objHTML = o => `<details class="qa"><summary>“${esc(o[1])}”</summary><div><span class="mono">${esc(o[0])}</span><p style="margin:6px 0"><b>What it usually means:</b> ${esc(o[2])}</p><div class="say"><b>You can say:</b> ${esc(o[3])}</div></div></details>`;
ROUTES.answers = () => `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Answers</h2><span class="mono">Searches every catalogue page and manual</span></div>
  <div class="search">${I.search}<input id="aq" type="search" placeholder="Ask anything — e.g. taper 45, aluminium, finish, 8000 kg, ZNC, service" value="${esc(AQ)}" autocomplete="off" enterkeyhint="search"></div>
  <div id="ares"></div>`;
AFTER.answers = () => { const i = $('#aq'); i.oninput = () => { AQ = i.value; paintAns(); }; paintAns(); if(!AQ) setTimeout(() => i.focus({ preventScroll: true }), 300); };
function paintAns(){
  const box = $('#ares'); if(!box) return; const r = searchAll(AQ);
  if(!r){ box.innerHTML = `<div class="tabs2"><button class="chip ${ATAB === 'faq' ? 'on' : ''}" data-at="faq">Customer questions</button><button class="chip ${ATAB === 'obj' ? 'on' : ''}" data-at="obj">Objection handling · for sales team</button></div>
    ${ATAB === 'faq' ? K.faq.map(qaHTML).join('') : `<p class="note">Sales-team coaching. Keep this tab closed when the customer is looking at the screen.</p>${OBJ.map(objHTML).join('')}`}`;
    $$('[data-at]', box).forEach(b => b.onclick = () => { ATAB = b.dataset.at; paintAns(); }); return; }
  const pg = r.pages.slice(0, 24);
  box.innerHTML = `${r.faq.length ? `<h3 class="mono">Quick answers</h3>${r.faq.slice(0, 6).map((f, i) => i ? qaHTML(f) : qaHTML(f).replace('<details class="qa">', '<details class="qa" open>')).join('')}` : ''}
    ${r.ser.length ? `<h3 class="mono" style="margin-top:18px">Machines</h3><div class="chips">${r.ser.slice(0, 12).map(x => `<button class="chip" data-series="${x[1].id}|${x[3]}"><b>${x[1].word}</b> ${esc(x[2].n)}</button>`).join('')}</div>` : ''}
    ${pg.length ? `<h3 class="mono" style="margin-top:18px">Catalogue & manual pages (${r.pages.length})</h3><div class="hits">${pg.map(x => { const c = catById(x[1]); const man = isManual(x[1]);
      return `<button class="hit" data-view="${x[1]}|${x[2]}">${man ? `<span style="width:96px;height:72px;border-radius:8px;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:800">PDF</span>` : `<img src="${pageImg(x[1], x[2], 1)}" alt="" loading="lazy">`}<span><b>${esc(c.t)} · p.${x[2]}</b><small>${snippet(x[3], r.terms)}</small></span></button>`; }).join('')}</div>` : ''}
    ${r.obj.length ? `<h3 class="mono" style="margin-top:18px">Objection handling · sales team</h3>${r.obj.slice(0, 4).map(objHTML).join('')}` : ''}
    ${!r.faq.length && !r.ser.length && !pg.length && !r.obj.length ? `<div class="box"><b>No match in the catalogues.</b><p>Note the question on the customer in <a class="red" href="#customers">Customers</a> and confirm the answer with Berlin before replying.</p></div>` : ''}`;
}

const LINES_SHORT = () => K.lines.map(l => [l.id, l.word + ' · ' + l.t]);
const catsFor = ints => [...new Set((ints || []).flatMap(i => (lineById(i) || { cat: [] }).cat))];
/* ================= VISITORS — card scan, photos, discussion sheet, Bitrix24 =================
   Everything (records + photos) lives in this iPad's IndexedDB. Only the enquiry form goes to Bitrix24. */
const DB = (() => {
  let p = null, mem = null;
  const open = () => p || (p = new Promise((res, rej) => { try{ const r = indexedDB.open('berlin-kit', 2);
    r.onupgradeneeded = () => { const d = r.result; ['visitors', 'photos', 'quotes'].forEach(n => { if(!d.objectStoreNames.contains(n)) d.createObjectStore(n, { keyPath: 'id' }); }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }catch(e){ rej(e); } }).catch(() => { mem = { visitors: new Map(), photos: new Map(), quotes: new Map() }; return null; }));
  const tx = async (st, mode, fn) => { const d = await open();
    if(!d){ const m = mem[st]; return fn({ getAll: () => ({ result: [...m.values()] }), get: k => ({ result: m.get(k) }), put: v => { m.set(v.id, v); return {}; }, delete: k => { m.delete(k); return {}; }, clear: () => { m.clear(); return {}; } }).result; }
    return new Promise((res, rej) => { const t = d.transaction(st, mode); const q = fn(t.objectStore(st)); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }); };
  return { all: st => tx(st, 'readonly', s => s.getAll()), get: (st, k) => tx(st, 'readonly', s => s.get(k)), put: (st, v) => tx(st, 'readwrite', s => s.put(v)), del: (st, k) => tx(st, 'readwrite', s => s.delete(k)), clear: st => tx(st, 'readwrite', s => s.clear()), isMem: () => !!mem };
})();
let VS = [], VS_READY = false;
let VSP = null;
function loadVS(){ return VSP || (VSP = loadVS0()); }
async function loadVS0(){
  try{ const old = store.get('visitors', null);
    if(old && old.length){ for(const v of old) await DB.put('visitors', Object.assign({ photos: [], b24: { state: 'off' } }, v)); localStorage.removeItem('kit.visitors'); }
    VS = (await DB.all('visitors')) || []; }catch(e){ VS = []; }
  VS.sort((a, b) => a.at < b.at ? 1 : -1); VS_READY = true;
}
const saveV = async v => { await DB.put('visitors', v); const i = VS.findIndex(x => x.id === v.id); if(i < 0) VS.unshift(v); else VS[i] = v; };
const EVT = () => OCC().name || '';
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('image')); i.src = src; });
const loadScript = src => new Promise((res, rej) => { if($(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s); });
function scaled(src, max){ const w = src.naturalWidth || src.videoWidth || src.width, h = src.naturalHeight || src.videoHeight || src.height; const s = Math.min(1, max / Math.max(w, h)); const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; }
function rotated(src, deg){ const c = document.createElement('canvas'); const q = ((deg % 360) + 360) % 360; c.width = q % 180 ? src.height : src.width; c.height = q % 180 ? src.width : src.height; const x = c.getContext('2d'); x.translate(c.width / 2, c.height / 2); x.rotate(q * Math.PI / 180); x.drawImage(src, -src.width / 2, -src.height / 2); return c; }
const toJpeg = (cv, max = 1600, q = .82) => new Promise(r => scaled(cv, max).toBlob(r, 'image/jpeg', q));
const isStandalone = () => navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && 'ontouchend' in document);
const IC = {
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16.2c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10h4.5M14 13.5h3"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M6 10h12M6 14h8"/></svg>',
  sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5h8l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h4.5M9 12h6M9 15.5h6M9 8.5h2.5"/></svg>',
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8h3.5L8.5 5h7l2 3H21v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg>',
  rot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>',
  sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.6-4M4 4v4h4M4 13a8 8 0 0 0 14.6 4M20 20v-4h-4"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
};
const KIND = { card: 'Visiting card', back: 'Card back', sheet: 'Discussion sheet' };

/* ---------- camera with framing guide (falls back to the iPad photo picker) ---------- */
function camera(kind){
  return new Promise(res => {
    const card = kind !== 'sheet', AR = card ? 1.62 : 1 / 1.414;
    const d = document.createElement('div'); d.className = 'cam';
    d.innerHTML = `<video playsinline muted autoplay></video><div class="frame"><i></i><i></i><i></i><i></i></div>
      <div class="ctop"><button class="pill" data-c="x">${I.x} Cancel</button><div class="ttl">${KIND[kind]}</div><div class="cbtn"><label class="pill">${IC.cam} Sharper photo<input type="file" accept="image/*" capture="environment" hidden data-c="lib"></label><label class="pill">${I.book} Photos<input type="file" accept="image/*" hidden data-c="lib"></label></div></div>
      <div class="cmsg" hidden><p>Camera not available here.</p><label class="pill red">${IC.cam} Take photo<input type="file" accept="image/*" capture="environment" hidden data-c="lib"></label></div>
      <div class="cbot"><p>${card ? 'Fit the card inside the frame · hold steady · avoid glare' : 'Fit the whole sheet inside the frame'}</p><button class="shut" data-c="snap" aria-label="Take photo"></button></div>
      <div class="crev" hidden><img alt=""><div class="cbtn"><button class="pill" data-c="retake">${IC.cam} Retake</button><button class="pill" data-c="rot">${IC.rot} Rotate</button><button class="pill red" data-c="use">Use photo ${I.r}</button></div></div>`;
    document.body.appendChild(d);
    const vid = $('video', d), fr = $('.frame', d); let stream = null, shot = null, fromLib = false;
    const place = () => { const W = innerWidth, H = innerHeight, top = 90, bot = 150; let w = Math.min(W * (card ? .84 : .7), (H - top - bot) * AR); let h = w / AR; if(h > H - top - bot){ h = H - top - bot; w = h * AR; } Object.assign(fr.style, { width: w + 'px', height: h + 'px', left: (W - w) / 2 + 'px', top: top + (H - top - bot - h) / 2 + 'px' }); };
    place(); addEventListener('resize', place);
    const stop = () => { if(stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
    const done = v => { stop(); removeEventListener('resize', place); d.remove(); res(v); };
    const review = cv => { shot = cv; $('.crev img', d).src = cv.toDataURL('image/jpeg', .85); $('.crev', d).hidden = false; };
    const noCam = () => { vid.hidden = true; fr.hidden = true; $('.cbot', d).hidden = true; $('.cmsg', d).hidden = false; };
    if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
      navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 3840 }, height: { ideal: 2160 } }, audio: false })
        .then(s => { stream = s; vid.srcObject = s; return vid.play(); }).catch(noCam);
    } else noCam();
    d.addEventListener('change', async e => { const inp = e.target.closest('[data-c="lib"]'); if(!inp || !inp.files[0]) return; const u = URL.createObjectURL(inp.files[0]);
      try{ const im = await loadImg(u); fromLib = true; review(scaled(im, 2600)); }catch(er){ toast('Could not open that photo'); } URL.revokeObjectURL(u); inp.value = ''; });
    d.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if(!b) return; const c = b.dataset.c;
      if(c === 'x') done(null);
      if(c === 'snap'){ if(!vid.videoWidth){ toast('Camera is starting…'); return; }
        const W = vid.clientWidth, H = vid.clientHeight, vw = vid.videoWidth, vh = vid.videoHeight, s = Math.max(W / vw, H / vh), ox = (W - vw * s) / 2, oy = (H - vh * s) / 2, r = fr.getBoundingClientRect();
        const pad = card ? 0.04 : 0.02, sx = Math.max(0, (r.left - ox) / s - r.width / s * pad), sy = Math.max(0, (r.top - oy) / s - r.height / s * pad), sw = Math.min(vw - sx, r.width / s * (1 + 2 * pad)), sh = Math.min(vh - sy, r.height / s * (1 + 2 * pad));
        const cv = document.createElement('canvas'); cv.width = Math.round(sw); cv.height = Math.round(sh); cv.getContext('2d').drawImage(vid, sx, sy, sw, sh, 0, 0, cv.width, cv.height); fromLib = false; review(cv); }
      if(c === 'retake'){ $('.crev', d).hidden = true; shot = null; if(!stream) noCam(); }
      if(c === 'rot' && shot) review(rotated(shot, 90));
      if(c === 'use' && shot) done(shot);
    });
  });
}

/* ---------- visiting-card OCR (Tesseract, runs on the iPad, no internet needed once saved) ---------- */
let OCRW = null, OCRP = null;
async function ocrWorker(){
  if(!OCRW) OCRW = (async () => { await loadScript('ocr/tesseract.min.js'); const abs = p => new URL(p, location.href).href;
    const w = await Tesseract.createWorker('eng', 1, { workerPath: abs('ocr/worker.min.js'), corePath: abs('ocr/'), langPath: abs('ocr/'), gzip: true, workerBlobURL: false, logger: m => OCRP && OCRP(m) });
    await w.setParameters({ tessedit_pageseg_mode: '11', preserve_interword_spaces: '1', user_defined_dpi: '300' }); return w; })().catch(e => { OCRW = null; throw e; });
  return OCRW;
}
function ocrPrep(src){
  const W = 2000, s = W / src.width, c = document.createElement('canvas'); c.width = W; c.height = Math.round(src.height * s);
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, c.width, c.height);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data, hist = new Uint32Array(256), tot = d.length / 4;
  for(let i = 0; i < d.length; i += 4){ const g = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; d[i] = g; hist[g]++; }
  let lo = 0, hi = 255, n = 0; while(lo < 254 && n + hist[lo] < tot * .01) n += hist[lo++]; n = 0; while(hi > lo + 1 && n + hist[hi] < tot * .01) n += hist[hi--];
  const k = 255 / Math.max(1, hi - lo); for(let i = 0; i < d.length; i += 4){ const g = Math.max(0, Math.min(255, (d[i] - lo) * k)); d[i] = d[i + 1] = d[i + 2] = g; }
  x.putImageData(im, 0, 0); return c;
}
async function ocrCard(cv, prog){
  OCRP = m => { if(prog && m.status) prog(m.status, m.progress); };
  const w = await ocrWorker(); let best = null;
  for(const deg of [0, 90, 270]){
    const { data } = await w.recognize(ocrPrep(deg ? rotated(cv, deg) : cv), {}, { text: true, blocks: true });
    const lines = (data.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines)).map(l => ({ t: l.text.replace(/\s+/g, ' ').trim(), h: l.bbox.y1 - l.bbox.y0, c: l.confidence })).filter(l => l.t && l.c > 25 && /[A-Za-z0-9]{2}/.test(l.t));
    const score = data.confidence * Math.min(1, lines.length / 5);
    if(!best || score > best.score) best = { score, lines, deg };
    if(data.confidence >= 55 && lines.length >= 4) break;
  }
  OCRP = null; return best;
}

/* ---------- read the card text into fields ---------- */
const CITIES = 'Navi Mumbai,Greater Noida,New Delhi,Chhatrapati Sambhajinagar,Pimpri Chinchwad,Pimpri,Chinchwad,Bhosari,Chakan,Talegaon,Ranjangaon,Hinjewadi,Pune,Mumbai,Thane,Vasai,Bhiwandi,Palghar,Nashik,Sinnar,Aurangabad,Nagpur,Kolhapur,Satara,Sangli,Ahmednagar,Jalgaon,Solapur,Ahmedabad,Vadodara,Baroda,Surat,Rajkot,Jamnagar,Bhavnagar,Vapi,Ankleshwar,Bharuch,Morbi,Gandhinagar,Mehsana,Sanand,Halol,Delhi,Noida,Gurgaon,Gurugram,Faridabad,Ghaziabad,Manesar,Sonipat,Bahadurgarh,Rewari,Dharuhera,Bawal,Ludhiana,Jalandhar,Amritsar,Mohali,Chandigarh,Panchkula,Ambala,Yamunanagar,Karnal,Panipat,Rohtak,Hisar,Jaipur,Jodhpur,Udaipur,Kota,Bhiwadi,Neemrana,Alwar,Ajmer,Bhilwara,Indore,Pithampur,Bhopal,Jabalpur,Gwalior,Dewas,Raipur,Bhilai,Durg,Bilaspur,Lucknow,Kanpur,Agra,Aligarh,Meerut,Moradabad,Bareilly,Varanasi,Prayagraj,Allahabad,Gorakhpur,Rudrapur,Haridwar,Dehradun,Kolkata,Howrah,Durgapur,Asansol,Siliguri,Haldia,Jamshedpur,Ranchi,Dhanbad,Bokaro,Patna,Bhubaneswar,Cuttack,Rourkela,Guwahati,Hyderabad,Secunderabad,Visakhapatnam,Vizag,Vijayawada,Guntur,Nellore,Tirupati,Kakinada,Bengaluru,Bangalore,Hosur,Mysuru,Mysore,Tumakuru,Belagavi,Belgaum,Hubballi,Hubli,Dharwad,Mangaluru,Mangalore,Chennai,Coimbatore,Tiruppur,Madurai,Trichy,Tiruchirappalli,Salem,Erode,Sriperumbudur,Oragadam,Ambattur,Kochi,Cochin,Thiruvananthapuram,Trivandrum,Kozhikode,Calicut,Thrissur,Palakkad,Goa,Margao,Panaji,Silvassa,Daman,Baddi,Parwanoo,Jammu,Srinagar'.split(',');
const RX = {
  desig: /\b(manager|director|proprietor|partner|owner|founder|co-founder|ceo|cto|coo|cfo|m\.?d\.?|chairman|president|vp|gm|agm|dgm|sr\.?|senior|head|engineer|executive|officer|in-?charge|supervisor|consultant|designer|purchase|procurement|sales|marketing|production|operations|tool ?room|maintenance|quality|admin|accounts|business development|associate|lead|specialist|technician|foreman|planning)\b/i,
  co: /\b(pvt|private|ltd|limited|llp|inc|corp|corporation|co\.|company|industries|industry|industrial|engineering|engineers|enterprises?|tools|tooling|technologies|technology|tech|works|precision|auto|automotive|components|moulds?|molds?|dies|systems|solutions|manufacturing|manufacturers|forge|forgings|castings|fabricat\w*|products|machines|machinery|plastics|polymers|metals?|steels?|group|international|exports?|trading|traders|agencies|associates|udyog)\b/i,
  legal: /\b(pvt|private|ltd|limited|llp|inc|corporation)\b/i,
  addr: /\b(road|rd|street|st|nagar|plot|gat|midc|sector|sec|industrial|estate|area|near|opp|opposite|floor|phase|shed|gala|survey|s\.? ?no|village|taluka|tal|dist|district|block|chowk|marg|lane|colony|park|highway|bldg|building|complex|unit|wadi|peth|gaon|nagari|society|tower|plaza|pin|pincode)\b\.?/i,
  email: /[a-z0-9._%+-]+\s?@\s?[a-z0-9-]+(?:\s?\.\s?[a-z0-9-]+)*\s?\.\s?[a-z]{2,}/i,
  web: /\b(?:https?:\/\/)?(?:www\s?\.\s?)?[a-z0-9-]{2,}(?:\.[a-z0-9-]{2,})*\.(?:com|in|co\.in|net|org|biz|info|co|io|org\.in|net\.in)\b(?:\/\S*)?/i,
  free: /^(gmail|yahoo|rediffmail|hotmail|outlook|live|icloud|ymail|rediff|aol|protonmail)$/i,
  pin: /\b(\d{3}) ?(\d{3})\b/
};
function phonesIn(s){
  const out = [];
  for(const p0 of s.split(/[\/,;|]|\bor\b/i)){ const part = p0.replace(/[\dOoIl+()\-\s]{8,}/g, m => (m.match(/\d/g) || []).length >= 5 ? m.replace(/[Oo]/g, '0').replace(/(\d)[Il](?=\d)/g, (x, d) => d + '1') : m); const m = part.match(/\+?\(?\d[\d\s\-().]{6,}\d/g) || [];
    for(const x of m){ let dg = x.replace(/\D/g, ''); if(dg.length === 13 && /^[47]91[6-9]/.test(dg)) dg = dg.slice(1); if(dg.length === 12 && dg.startsWith('91')) dg = dg.slice(2); if(dg.length === 11 && dg.startsWith('0') && /^0[6-9]/.test(dg) && !/^0(20|22|40|44|33|80|79|11)/.test(dg)) dg = dg.slice(1);
      if(dg.length === 10 && /^[6-9]/.test(dg)) out.push({ v: '+91 ' + dg.slice(0, 5) + ' ' + dg.slice(5), mob: 1, raw: x });
      else if((dg.length === 10 || dg.length === 11) && dg.startsWith('0')) out.push({ v: dg.length === 11 ? dg.slice(0, 3) + ' ' + dg.slice(3) : dg, mob: 0, raw: x });
      else if(dg.length >= 8 && dg.length <= 12 && !/^\d{6}$/.test(dg)) out.push({ v: x.trim(), mob: 0, raw: x }); } }
  return out;
}
function parseCard(lines){
  const L = lines.map(l => ({ ...l, t: l.t.replace(/^[^A-Za-z0-9+(@]+|[^A-Za-z0-9).]+$/g, '').trim() })).filter(l => l.t.length > 1);
  L.forEach(l => { if(/@/.test(l.t)) l.t = l.t.replace(/\b([a-z0-9]+) ([a-z0-9._-]+@)/i, (m, a, b) => /^(e|email|mail|id)$/i.test(a) ? m : a + '.' + b).replace(/@\s?([a-z0-9-]+(?:\.[a-z0-9-]+)*)\s(com|in|net|org|co)\b/ig, '@$1.$2');
    l.t = l.t.replace(/\b(www)\s?[.,]?\s?([a-z0-9-]{3,})\s?[.,]\s?(com|in|net|org|co)\b/ig, '$1.$2.$3'); });
  const all = L.map(l => l.t).join('\n'), f = {};
  const em = all.match(RX.email); if(em) f.email = em[0].replace(/\s/g, '').toLowerCase();
  const webs = L.map(l => l.t.replace(RX.email, ' ')).map(t => (t.match(RX.web) || [])[0]).filter(Boolean);
  if(webs.length) f.web = (webs.find(w => /www/i.test(w)) || webs[0]).replace(/\s/g, '').toLowerCase().replace(/^https?:\/\//, '');
  const ph = []; L.forEach(l => ph.push(...phonesIn(l.t.replace(RX.email, ' '))));
  const uniq = [...new Map(ph.map(p => [p.v.replace(/\D/g, ''), p])).values()].sort((a, b) => b.mob - a.mob);
  const mob = uniq.filter(p => p.mob), oth = uniq.filter(p => !p.mob);
  if(mob[0]) f.phone = mob[0].v; f.phone2 = (mob[1] || oth[0] || {}).v;
  let dom = ''; const host = (f.web || (f.email || '').split('@')[1] || '').replace(/^www\./, ''); const d0 = host.split('.')[0]; if(d0 && !RX.free.test(d0)) dom = d0.replace(/[^a-z0-9]/g, '');
  const local = f.email ? f.email.split('@')[0].replace(/[^a-z]/g, ' ') : '';
  const kindOf = l => { const t = l.t; if(RX.email.test(t) || /\bwww\b/i.test(t) || RX.web.test(t) && !/\s/.test(t)) return 'web';
    const digits = (t.match(/\d/g) || []).length, ph = phonesIn(t);
    if(ph.length && digits > t.replace(/\s/g, '').length * .4) return 'phone';
    if((RX.addr.test(t) && /\d/.test(t)) || /\b\d{3} ?\d{3}\b/.test(t) && !ph.length || (RX.addr.test(t) && /,/.test(t))) return 'addr';
    if(/\b(gst|gstin|cin|pan|tin)\b/i.test(t)) return 'junk';
    return 'text'; };
  L.forEach(l => l.k = kindOf(l));
  const flat = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  // company
  const cand = L.filter(l => l.k === 'text');
  const coScore = l => { let s = 0; if(RX.co.test(l.t)) s += 2; if(RX.legal.test(l.t)) s += 2; if(dom && dom.length > 3 && (flat(l.t).includes(dom) || dom.includes(flat(l.t).slice(0, 6)) && flat(l.t).length >= 4)) s += 3; if(RX.desig.test(l.t) && !RX.legal.test(l.t)) s -= 3; return s; };
  let co = cand.map(l => [coScore(l), l]).filter(x => x[0] >= 2).sort((a, b) => b[0] - a[0] || b[1].h - a[1].h)[0];
  // designation (may share a line with the name: "Rajesh Patil - Purchase Manager")
  let desigL = cand.find(l => RX.desig.test(l.t) && (!co || l !== co[1]) && l.t.split(' ').length <= 7);
  let nameFromDesig = '';
  if(desigL){ const parts = desigL.t.split(/\s[-–|,]\s|\s[|]\s?|,\s/); const np = parts.length > 1 && parts.find(p => !RX.desig.test(p)); if(np && /^[A-Za-z. ]{3,32}$/.test(np.trim()) && np.trim().split(/\s+/).length >= 2){ nameFromDesig = np.trim(); f.desig = parts.filter(p => p !== np).join(', '); } else f.desig = desigL.t; }
  // name
  const nameScore = l => { const t = l.t.replace(/^(mr|mrs|ms|dr|er|shri|smt)\.?\s+/i, ''); const w = t.split(/\s+/);
    if(l === (co && co[1]) || l === desigL || /\d|@/.test(t) || w.length > 4 || t.length > 34 || !/^[A-Za-z][A-Za-z.' ]+$/.test(t)) return -9;
    let s = 0; if(RX.co.test(t)) s -= 3; if(RX.desig.test(t)) s -= 3; if(w.length >= 2 && w.length <= 3) s += 1; if(w.length === 1) s -= 1;
    if(local && w.some(x => x.length >= 3 && local.includes(x.toLowerCase()))) s += 3;
    const i = L.indexOf(l); if(desigL && Math.abs(L.indexOf(desigL) - i) === 1) s += 2;
    if(w.every(x => /^[A-Z][a-z.']+$/.test(x) || /^[A-Z.]+$/.test(x))) s += 1; return s; };
  const nm = cand.map(l => [nameScore(l), l]).filter(x => x[0] >= 1).sort((a, b) => b[0] - a[0] || b[1].h - a[1].h)[0];
  f.name = nameFromDesig || (nm ? nm[1].t.replace(/^(mr|mrs|ms|dr|er|shri|smt)\.?\s+/i, '') : '');
  if(!co){ const rest = cand.filter(l => (!nm || l !== nm[1]) && l !== desigL && l.t.length > 3 && !RX.desig.test(l.t)).sort((a, b) => b.h - a.h)[0]; if(rest && dom && flat(rest.t).slice(0, 4) === dom.slice(0, 4)) co = [1, rest]; }
  if(co){ const i = L.indexOf(co[1]), nx = L[i + 1], pv = L[i - 1], ok = l => l && l.k === 'text' && l !== desigL && (!nm || l !== nm[1]) && l.t.split(' ').length <= 4 && !RX.desig.test(l.t);
    f.company = co[1].t; if(ok(nx) && (RX.legal.test(nx.t) || RX.co.test(nx.t)) && !RX.legal.test(co[1].t)) f.company += ' ' + nx.t; else if(ok(pv) && /^(pvt|private|ltd|limited|llp|\(?india\)?)\b/i.test(co[1].t)) f.company = pv.t + ' ' + f.company; }
  if(f.name && f.name === f.name.toUpperCase()) f.name = f.name.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());
  // address + city
  const addr = L.filter(l => l.k === 'addr').map(l => { let t = l.t; phonesIn(t).forEach(p => t = t.replace(p.raw, '')); return t.replace(/\b(tel|ph|phone|mob|mobile|cell|m|t|fax|e|email|w|web)\s*[:.]\s*$/i, '').replace(/[\s,:;-]+$/, '').trim(); }).filter(Boolean);
  if(addr.length) f.address = addr.join(', ').replace(/\s*,\s*,/g, ',');
  const hay = (f.address || '') || all; let cs = null, at = -1;
  CITIES.forEach(c => { const re = new RegExp('\\b' + c + '\\b', 'ig'); let m; while((m = re.exec(hay))){ const p = m.index + (/\s*[-–,:]?\s*\d{3} ?\d{3}/.test(hay.slice(m.index + c.length, m.index + c.length + 12)) ? 1e6 : 0); if(p > at || (p === at && c.length > cs.length)){ at = p; cs = c; } } });
  if(cs) f.city = cs; else { const m = (f.address || '').match(/([A-Za-z][A-Za-z ]{2,24})\s*[-–,:]?\s*\d{3} ?\d{3}\b/); if(m) f.city = m[1].trim().split(/\s+/).slice(-2).join(' '); }
  Object.keys(f).forEach(k => { if(!f[k]) delete f[k]; else f[k] = String(f[k]).trim(); });
  return f;
}

/* ---------- Bitrix24 (inbound webhook, called straight from the iPad) ---------- */
const B24D = { on: false, url: '', mode: 'lead', src: 'TRADE_SHOW', src2: 'OTHER', qAttach: true, user: '', cat: '0', photos: false, blind: false, srcs: null, cats: null };
const B24 = {
  cfg: () => Object.assign({}, B24D, store.get('b24', {})),
  ready: c => { c = c || B24.cfg(); return !!(c.on && c.url); },
  host: c => { try{ return new URL(c.url).host; }catch(e){ return ''; } },
  async call(method, params, c){
    c = c || B24.cfg(); const url = c.url.replace(/\/*$/, '/') + method + '.json', body = qs(params || {});
    const opt = { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body };
    if(c.blind){ await fetch(url, Object.assign(opt, { mode: 'no-cors' })).catch(() => { const e = new Error('No connection to Bitrix24'); e.net = 1; throw e; }); return { result: null }; }
    let r; try{ r = await fetch(url, opt); }catch(e){ const er = new Error(navigator.onLine ? 'Could not reach Bitrix24' : 'No internet'); er.net = 1; throw er; }
    let j = null; try{ j = await r.json(); }catch(e){}
    if(r.status === 503 || (j && j.error === 'QUERY_LIMIT_EXCEEDED')){ const e = new Error('Bitrix24 busy — will retry'); e.net = 1; throw e; }
    if(!r.ok || !j || j.error){ const msg = { NO_AUTH_FOUND: 'Webhook not recognised — check the URL', INVALID_CREDENTIALS: 'Webhook not recognised — check the URL', insufficient_scope: 'Webhook has no CRM permission — tick CRM (crm) in Bitrix24', ACCESS_DENIED: 'The webhook user is not allowed to create this in CRM', ERROR_METHOD_NOT_FOUND: 'Bitrix24 method not available on this plan' }[j && j.error];
      const e = new Error(msg || (j && (j.error_description || j.error)) || ('Bitrix24 replied ' + r.status)); e.code = j && j.error; throw e; }
    return j;
  }
};
function qs(o, pre, out){ out = out || []; for(const k of Object.keys(o)){ const v = o[k]; if(v == null || v === '') continue; const key = pre ? `${pre}[${k}]` : k; if(typeof v === 'object') qs(v, key, out); else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(v)); } return out.join('&'); }
function b24Fields(v, c){
  const parts = (v.name || '').trim().split(/\s+/), first = parts.shift() || v.name, last = parts.join(' ');
  const ints = (v.int || []).map(i => (lineById(i) || {}).t).filter(Boolean);
  const rows = [['Occasion', occLabel(v)], ['Interested in', ints.join(', ')], ['Industry', v.industry], ['Lead', v.stage], ['Buying timeline', v.when], ['Next step', (v.tags || []).join(', ')], ['Follow up on', v.follow ? fmtD(v.follow) : ''], ['Notes', v.notes], ['Met by', v.by], ['Met on', new Date(v.at).toLocaleString('en-IN')],
    ['Meetings', (v.log || []).filter(l => l.t === 'meet').slice(0, 5).map(l => fmtD(l.at) + ' — ' + l.d).join(' | ')],
    ['Photos', (v.photos || []).length ? (v.photos || []).map(p => KIND[p.k]).filter((x, i, a) => a.indexOf(x) === i).join(', ') + (c.photos && !c.blind ? ' — attached in the timeline' : ' — kept on the sales kit') : '']].filter(r => r[1]);
  const multi = (val, type) => val ? [{ VALUE: val, VALUE_TYPE: type }] : null;
  return { TITLE: occLabel(v) + ' — ' + (v.company || v.name), NAME: first, LAST_NAME: last, POST: v.desig, COMPANY_TITLE: v.company,
    PHONE: [v.phone, v.phone2].filter(Boolean).map(x => ({ VALUE: x, VALUE_TYPE: /^(\+?91)?[6-9]\d{9}$/.test(x.replace(/[^\d+]/g, '')) ? 'MOBILE' : 'WORK' })), EMAIL: multi(v.email, 'WORK'), WEB: multi(v.web, 'WORK'),
    ADDRESS: v.address, ADDRESS_CITY: v.city, SOURCE_ID: v.mtype && v.mtype !== 'expo' ? (c.src2 || c.src) : c.src, SOURCE_DESCRIPTION: [occLabel(v), v.by].filter(Boolean).join(' · '), COMMENTS: rows.map(r => `[B]${r[0]}:[/B] ${r[1]}`).join('\n'), ASSIGNED_BY_ID: (TEAM.get(v.uid) || {}).b24 || c.user, OPENED: 'Y' };
}
const pick = (o, ks) => Object.fromEntries(ks.filter(k => o[k] != null && o[k] !== '').map(k => [k, o[k]]));
async function b24Send(v){
  const c = B24.cfg(), b = v.b24, F = b24Fields(v, c), upd = b.state === 'update' && b.id;
  const changedMulti = () => { const s = b.last || {}; return pick({ PHONE: s.phone !== v.phone || s.phone2 !== v.phone2 ? F.PHONE : null, EMAIL: s.email !== v.email ? F.EMAIL : null, WEB: s.web !== v.web ? F.WEB : null }, ['PHONE', 'EMAIL', 'WEB']); };
  const step = async () => { b.at = new Date().toISOString(); await saveV(v); };
  if(upd ? b.type === 'deal' : c.mode === 'deal' && !c.blind){
    const CT = ['NAME', 'LAST_NAME', 'POST', 'ADDRESS', 'ADDRESS_CITY', 'SOURCE_ID', 'SOURCE_DESCRIPTION', 'ASSIGNED_BY_ID', 'OPENED'];
    if(upd){ if(b.ct) await B24.call('crm.contact.update', { id: b.ct, fields: Object.assign(pick(F, CT), changedMulti()) }); await B24.call('crm.deal.update', { id: b.id, fields: pick(F, ['TITLE', 'COMMENTS']) }); }
    else {
      if(v.company && !b.co){ b.co = (await B24.call('crm.company.add', { fields: { TITLE: v.company, WEB: F.WEB, ADDRESS_CITY: v.city, SOURCE_ID: c.src, ASSIGNED_BY_ID: c.user, OPENED: 'Y' } })).result; await step(); }
      if(!b.ct){ b.ct = (await B24.call('crm.contact.add', { fields: Object.assign(pick(F, CT.concat(['PHONE', 'EMAIL', 'WEB'])), { COMPANY_ID: b.co }) })).result; await step(); }
      if(!b.id){ b.id = (await B24.call('crm.deal.add', { fields: pick(Object.assign({}, F, { CONTACT_ID: b.ct, COMPANY_ID: b.co, CATEGORY_ID: c.cat }), ['TITLE', 'CONTACT_ID', 'COMPANY_ID', 'CATEGORY_ID', 'SOURCE_ID', 'SOURCE_DESCRIPTION', 'COMMENTS', 'ASSIGNED_BY_ID', 'OPENED']), params: { REGISTER_SONET_EVENT: 'Y' } })).result; }
      b.type = 'deal';
    }
  } else {
    if(upd && b.type === 'lead') await B24.call('crm.lead.update', { id: b.id, fields: Object.assign(pick(F, ['TITLE', 'NAME', 'LAST_NAME', 'POST', 'COMPANY_TITLE', 'ADDRESS', 'ADDRESS_CITY', 'COMMENTS']), changedMulti()) });
    else if(!upd){ b.id = (await B24.call('crm.lead.add', { fields: F, params: { REGISTER_SONET_EVENT: 'Y' } })).result; b.type = 'lead'; }
  }
  if(c.photos && !c.blind && b.id && !b.ph && (v.photos || []).length){
    const files = []; for(const p of v.photos){ const r = await DB.get('photos', p.id); if(r && r.blob) files.push([fileName(v, p), await blobB64(r.blob)]); }
    if(files.length){ await B24.call('crm.timeline.comment.add', { fields: { ENTITY_ID: b.id, ENTITY_TYPE: b.type, COMMENT: 'Visiting card / discussion sheet' + (v.event ? ' — ' + v.event : ''), FILES: files } }); b.ph = 1; }
  }
  b.last = { phone: v.phone, phone2: v.phone2, email: v.email, web: v.web }; b.state = 'sent'; b.err = ''; b.host = B24.host(c); b.blind = !!c.blind; await step();
}
const blobB64 = blob => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(blob); });
let SYNCING = false;
async function b24Sync(manual){
  if(!B24.ready()){ if(manual) toast('Set up Bitrix24 in Settings first'); return; }
  if(SYNCING) return; if(!navigator.onLine){ if(manual) toast('No internet — enquiries will go when Wi-Fi is back'); return; }
  SYNCING = true; let ok = 0, bad = 0, wait = false; paintSync();
  try{
    for(const v of VS.filter(x => x.b24 && (['pending', 'update'].includes(x.b24.state) || (manual && x.b24.state === 'error'))).reverse()){
      try{ await b24Send(v); ok++; }
      catch(e){ v.b24.err = e.message; if(e.net){ wait = true; await saveV(v); break; } v.b24.state = 'error'; bad++; await saveV(v); }
      await new Promise(r => setTimeout(r, 400));
    }
    if(!wait){ try{ await loadQS(); await b24Quotes(); }catch(e){} }
  } finally { SYNCING = false; }
  if(ok || bad || manual) toast(bad ? `${ok} sent to Bitrix24 · ${bad} failed — open the visitor to see why` : wait ? (ok ? `${ok} sent · rest waiting for internet` : 'Waiting for internet') : ok ? `${ok} enquir${ok > 1 ? 'ies' : 'y'} sent to Bitrix24` : 'Everything is already in Bitrix24');
  paintSync();
}
const pendingN = () => VS.filter(v => v.b24 && ['pending', 'update'].includes(v.b24.state)).length;
function paintSync(){ const n = pendingN(), e = VS.filter(v => v.b24 && v.b24.state === 'error').length;
  $$('[data-syncpill]').forEach(b => { b.hidden = !B24.ready(); b.classList.toggle('busy', SYNCING); b.querySelector('span').textContent = SYNCING ? 'Sending…' : n ? `${n} to send` : e ? `${e} failed · retry` : 'Bitrix24 ✓'; });
  $$('[data-vb]').forEach(el => { const v = VS.find(x => x.id === el.dataset.vb); if(v) el.outerHTML = badge(v); });
}
addEventListener('online', () => b24Sync());
setInterval(() => { if(pendingN()) b24Sync(); }, 60000);
function badge(v){ const b = v.b24 || {}; const m = { sent: ['ok', b.id ? `Bitrix #${b.id}` : 'In Bitrix'], pending: ['wait', 'To send'], update: ['wait', 'Update to send'], error: ['err', 'Bitrix failed'], off: ['off', 'Device only'] }[b.state || 'off'] || ['off', 'Device only'];
  return `<span class="bx ${m[0]}" data-vb="${v.id}">${m[1]}</span>`; }
const b24Link = v => { const b = v.b24 || {}; return b.id && b.host ? `https://${b.host}/crm/${b.type === 'deal' ? 'deal' : 'lead'}/details/${b.id}/` : ''; };

/* ---------- capture form ---------- */
let FORM = null;
const newForm = () => ({ id: null, photos: [], auto: new Set(), ocr: '', int: new Set(), tags: new Set(), stage: '', when: '', follow: '', mtype: '', meet: '' });
let PENDING_CAP = null;
const FIELDS = [['name', 'Name *', 'text'], ['desig', 'Designation', 'text'], ['company', 'Company', 'text'], ['phone', 'Mobile / WhatsApp *', 'tel'], ['phone2', 'Other phone', 'tel'], ['email', 'E-mail', 'email'], ['web', 'Website', 'url'], ['city', 'City', 'text']];
const STAGES = ['Hot', 'Warm', 'Cold'], WHEN = ['Immediate', '1–3 months', '3–6 months', 'Exploring'], NEXT = ['Send quotation', 'Factory visit', 'Demo / trial cut', 'Call back', 'Send catalogue'];
const slug = s => String(s || 'visitor').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'visitor';
function fileName(v, p){ const same = (v.photos || []).filter(x => x.k === p.k), n = same.length > 1 ? '-' + (same.indexOf(p) + 1) : ''; return `${(v.at || '').slice(0, 10)}_${slug(v.company || v.name)}_${{ card: 'card', back: 'card-back', sheet: 'sheet' }[p.k]}${n}.jpg`; }
const filled = v => (v.photos || []).length;
ROUTES.visitors = () => {
  if(!FORM) FORM = newForm(); const F = FORM, ev = EVT(), o = OCC(), c = B24.cfg(), editing = F.id && VS.find(x => x.id === F.id);
  const warn = isIOS() && !isStandalone() ? `<div class="note" style="margin-bottom:14px"><b>Open the kit from its Home Screen icon.</b> Customers saved in a Safari tab are kept separately and Safari may clear them. In Safari tap Share → Add to Home Screen.</div>` : DB.isMem() ? `<div class="note" style="margin-bottom:14px">This preview cannot keep data — customers here are lost when you close it. In the installed app they are stored safely.</div>` : '';
  return `${deskTabs('customers')}${warn}<div class="sec" style="margin-top:0"><div><h2 class="disp" style="font-size:44px">Customers</h2><button class="evchip" id="vEv">● ${esc(mtName(o.type))}${o.name ? ' · ' + esc(o.name) : ''} <span style="color:var(--mute);font-weight:600">· change</span></button></div>
    <div class="btnrow" style="margin:0"><button class="pill" data-syncpill ${B24.ready() ? '' : 'hidden'}>${IC.sync}<span>Bitrix24</span></button><button class="pill" id="vExp">${I.dl} Export</button></div></div>
  <div class="vgrid"><form class="box" id="vf" autocomplete="off">${editing ? `<div class="editbar">Editing <b>${esc(editing.name)}</b><button type="button" class="pill" id="vCancel">Cancel</button></div>` : ''}
    <div class="caps"><button type="button" class="cap main" data-cap="card">${IC.card}<b>${F.photos.some(p => p.k === 'card') ? 'Rescan card' : 'Scan visiting card'}</b><small>Reads the card and fills the form</small></button>
      <button type="button" class="cap" data-cap="back">${IC.back}<b>Card back</b><small>Optional</small></button>
      <button type="button" class="cap" data-cap="sheet">${IC.sheet}<b>Discussion sheet</b><small>${F.photos.filter(p => p.k === 'sheet').length ? 'Add another page' : 'Photo of your notes'}</small></button></div>
    <div class="thumbs" id="vth">${F.photos.map((p, i) => `<div class="th"><img src="${p.url}" alt="" data-tview="${i}"><span>${KIND[p.k]}</span><button type="button" data-trm="${i}" aria-label="Remove">${I.x}</button></div>`).join('')}</div>
    <div id="vocr">${F.ocrHtml || ''}</div>
    <div class="vform">${FIELDS.map(f => `<label>${f[1]}<input class="inp${F.auto.has(f[0]) ? ' auto' : ''}" name="${f[0]}" type="${f[2] === 'tel' ? 'text' : f[2] === 'url' ? 'text' : f[2]}" ${f[2] === 'tel' ? 'inputmode="tel"' : f[2] === 'email' ? 'inputmode="email" autocapitalize="off"' : f[2] === 'url' ? 'inputmode="url" autocapitalize="off"' : ''} value="${esc(editing ? editing[f[0]] || '' : '')}"></label>`).join('')}
      <label class="wide">Address<textarea class="inp${F.auto.has('address') ? ' auto' : ''}" name="address" rows="2">${esc(editing ? editing.address || '' : '')}</textarea></label>
      <label class="wide">Industry<select class="inp" name="industry"><option value="">—</option>${K.industries.map(n => `<option ${editing && editing.industry === n.n ? 'selected' : ''}>${esc(n.n)}</option>`).join('')}</select></label></div>
    <div class="flbl">Interested in</div><div class="chips">${LINES_SHORT().map(x => `<button type="button" class="chip${F.int.has(x[0]) ? ' on' : ''}" data-int="${x[0]}">${esc(x[1])}</button>`).join('')}</div>
    <div class="two"><div><div class="flbl">Lead</div><div class="seg" data-seg="stage">${STAGES.map(s => `<button type="button" class="${F.stage === s ? 'on' : ''} s-${s.toLowerCase()}" data-v="${s}">${s}</button>`).join('')}</div></div>
      <div><div class="flbl">Buying timeline</div><div class="seg" data-seg="when">${WHEN.map(s => `<button type="button" class="${F.when === s ? 'on' : ''}" data-v="${s}">${s}</button>`).join('')}</div></div></div>
    <div class="flbl">Next step</div><div class="chips">${NEXT.map(t => `<button type="button" class="chip${F.tags.has(t) ? ' on' : ''}" data-tag="${t}">${t}</button>`).join('')}</div>
    <div class="flbl">Follow up on</div><div class="fu"><input class="inp" type="date" name="follow" value="${esc(editing ? editing.follow || '' : F.follow || '')}">${[['Tomorrow', 1], ['3 days', 3], ['1 week', 7], ['2 weeks', 14]].map(x => `<button type="button" class="chip" data-fd="${x[1]}">${x[0]}</button>`).join('')}</div>
    <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Notes — job, material, size, quantity<textarea class="inp" name="notes" rows="3">${esc(editing ? editing.notes || '' : '')}</textarea></label>
    <div class="btnrow"><button class="pill red big" type="submit">${editing ? 'Save changes' : 'Save customer'}</button>${editing ? '' : `<label class="chk"><input type="checkbox" name="send" ${store.get('vsend', true) ? 'checked' : ''}> Then send the catalogue PDFs on WhatsApp</label>`}</div>
    <p class="dest">${B24.ready(c) ? `${IC.sync} Saved on this device and sent to Bitrix24 as a ${c.mode === 'deal' ? 'deal' : 'lead'}, assigned to ${esc(ME().name || 'the webhook user')}. Photos stay on the device${c.photos ? ' (and are attached in Bitrix)' : ''}.` : `Saved on this device only. <a class="red" href="#settings/crm">Connect Bitrix24</a> to send enquiries to the CRM.`}</p></form>
  <div><div class="vhead"><div class="inpw">${I.search}<input class="inp" id="vq" placeholder="Search customers" value="${esc(VQ)}"></div><select class="inp" id="vfe">${[['cur', o.type === 'expo' && ev ? 'This exhibition' : 'Today'], ['mine', 'My customers'], ['due', 'Follow-ups due'], ['all', 'Everyone on this device']].map(x => `<option value="${x[0]}" ${VF === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div>
    <div id="vlist" class="vlist"></div></div></div>`;
};
let VQ = '', VF = 'cur';
function listFiltered(){ const ev = EVT(), o = OCC(), q = norm(VQ).trim(), td = ymd(), me = ME();
  const inScope = v => VF === 'all' || (VF === 'mine' && (!me.id || v.uid === me.id || (!v.uid && v.by === me.name))) || (VF === 'due' && dueOf(v)) || (VF === 'cur' && (o.type === 'expo' && ev ? (v.event || '') === ev : ymd(new Date(v.at)) === td || (v.log || []).some(l => l.t === 'meet' && ymd(new Date(l.at)) === td)));
  const r = VS.filter(v => inScope(v) && (!q || norm([v.name, v.company, v.phone, v.city, v.email, v.notes].join(' ')).includes(q))); if(VF === 'due') r.sort((a, b) => a.follow < b.follow ? -1 : 1); return r; }
function paintList(){ const el = $('#vlist'); if(!el) return; const vs = listFiltered();
  el.innerHTML = `<h3 class="mono" style="margin:4px 0 2px">${vs.length} customer${vs.length === 1 ? '' : 's'}${VF === 'cur' ? (OCC().type === 'expo' && EVT() ? ' at ' + esc(EVT()) : ' today') : VF === 'due' ? ' to follow up' : ''}</h3>` + (vs.map(v => `<div class="vrow" data-vopen="${v.id}"><div class="vt" data-vth="${v.id}">${esc(((v.name || '?').match(/\b[A-Za-z]/g) || ['?']).slice(0, 2).join('').toUpperCase())}</div>
    <div><b>${esc(v.name)}</b>${v.company ? ` · ${esc(v.company)}` : ''}<small>${esc([v.phone, v.city, v.stage, v.when].filter(Boolean).join(' · '))}</small><small>${esc((v.int || []).map(i => (lineById(i) || {}).word).join(' · '))}</small>
    <div class="vmeta">${badge(v)}${v.follow ? `<span class="bx ${dueOf(v) ? 'err' : 'off'}">${I.cal} ${esc(v.follow === ymd() ? 'Today' : fmtD(v.follow))}</span>` : ''}${QS.some(q => q.cid === v.id) ? `<span class="bx off">${I.quote} ${QS.filter(q => q.cid === v.id).length}</span>` : ''}${filled(v) ? `<span class="bx off">${IC.cam} ${filled(v)}</span>` : ''}<span class="tm">${new Date(v.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${v.by ? ' · ' + esc(v.by) : ''}</span></div></div>
    <button class="icon" data-vwa="${v.id}" title="Send catalogue PDFs">${I.wa}</button></div>`).join('') || '<p class="note">No customers here yet. Scan a visiting card to start.</p>');
  vs.slice(0, 80).forEach(async v => { if(!v.th) return; const el2 = $(`[data-vth="${v.id}"]`); if(el2){ const u = URL.createObjectURL(v.th); el2.innerHTML = `<img src="${u}" alt="">`; } });
}
AFTER.visitors = () => {
  const F = FORM, f = $('#vf');
  if(!VS_READY){ loadVS().then(() => { if(/^#(visitors|customers)/.test(location.hash)) route(); }); }
  if(!QS_READY) loadQS().then(() => paintList());
  if(F.vals){ Object.entries(F.vals).forEach(([k, x]) => { const el = f.elements[k]; if(el && el.type !== 'checkbox') el.value = x; }); F.vals = null; }
  paintList(); paintSync();
  const dirty = () => { window.VDIRTY = F.photos.length || $$('#vf input.inp, #vf textarea').some(i => i.value.trim()); };
  f.addEventListener('input', e => { if(e.target.name) { F.auto.delete(e.target.name); e.target.classList.remove('auto'); } dirty(); });
  $$('[data-int]', f).forEach(b => b.onclick = () => { b.classList.toggle('on'); F.int[b.classList.contains('on') ? 'add' : 'delete'](b.dataset.int); });
  $$('[data-tag]', f).forEach(b => b.onclick = () => { b.classList.toggle('on'); F.tags[b.classList.contains('on') ? 'add' : 'delete'](b.dataset.tag); });
  $$('[data-seg]', f).forEach(g => g.onclick = e => { const b = e.target.closest('[data-v]'); if(!b) return; const k = g.dataset.seg, on = F[k] !== b.dataset.v; F[k] = on ? b.dataset.v : ''; $$('button', g).forEach(x => x.classList.toggle('on', on && x === b)); });
  $$('[data-cap]', f).forEach(b => b.onclick = () => capture(b.dataset.cap));
  $$('[data-fd]', f).forEach(b => b.onclick = () => { f.elements.follow.value = addDays(+b.dataset.fd); F.follow = f.elements.follow.value; });
  $('#vth').onclick = e => { const r = e.target.closest('[data-trm]'); if(r){ const p = F.photos.splice(+r.dataset.trm, 1)[0]; if(p && p.url) URL.revokeObjectURL(p.url); keepForm(); route(); return; } const t = e.target.closest('[data-tview]'); if(t) photoView([F.photos[+t.dataset.tview]]); };
  const cn = $('#vCancel'); if(cn) cn.onclick = () => { FORM = null; window.VDIRTY = false; route(); };
  f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f).entries()); Object.keys(d).forEach(k => d[k] = typeof d[k] === 'string' ? d[k].trim() : d[k]);
    if(!d.name){ toast('Add the customer’s name'); f.elements.name.focus(); return; }
    if(!d.phone && !d.email){ toast('Add a mobile number or e-mail'); f.elements.phone.focus(); return; }
    if(d.send !== undefined || !F.id) store.set('vsend', !!d.send);
    const me = ME(), old = F.id ? VS.find(x => x.id === F.id) : null, c = B24.cfg(), mt = F.mtype || OCC().type;
    const v = Object.assign(old || { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: new Date().toISOString(), event: mt === 'expo' ? EVT() : (OCC().type === mt ? EVT() : ''), mtype: mt, by: me.name || '', uid: me.id || '', log: F.meet ? [{ at: new Date().toISOString(), t: 'meet', d: F.meet, by: me.name || '' }] : [], b24: { state: B24.ready(c) ? 'pending' : 'off' } },
      { follow: d.follow || '', name: d.name, desig: d.desig, company: d.company, phone: d.phone, phone2: d.phone2, email: d.email.toLowerCase(), web: d.web, city: d.city, address: d.address, industry: d.industry, notes: d.notes, int: [...F.int], tags: [...F.tags], stage: F.stage, when: F.when, ocr: F.ocr || (old && old.ocr) || '' });
    try{
      const keep = new Set(F.photos.filter(p => p.id).map(p => p.id));
      for(const p of (old ? old.photos : [])) if(!keep.has(p.id)) await DB.del('photos', p.id);
      v.photos = []; for(const p of F.photos){ if(!p.id){ p.id = v.id + '-' + Math.random().toString(36).slice(2, 7); await DB.put('photos', { id: p.id, vid: v.id, k: p.k, blob: p.blob, at: new Date().toISOString() }); } v.photos.push({ id: p.id, k: p.k }); }
      const cardP = F.photos.find(p => p.k === 'card') || F.photos[0]; v.th = cardP ? await thumbOf(cardP.blob) : null;
      if(old && old.b24 && old.b24.state === 'sent' && old.b24.id) old.b24.state = 'update';
      if(old && old.b24 && old.b24.state === 'off' && B24.ready(c)) old.b24.state = 'pending';
      await saveV(v);
    }catch(er){ toast('Could not save — iPad storage may be full'); return; }
    if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    F.photos.forEach(p => p.url && URL.revokeObjectURL(p.url)); FORM = null; window.VDIRTY = false;
    toast(old ? 'Changes saved' : B24.ready(c) ? 'Customer saved · sending to Bitrix24' : 'Customer saved on this device');
    route(); b24Sync();
    if(!old && d.send){ const ids = catsFor(v.int); shareCats(ids.length ? ids : [K.catalogues[0].id], v); }
  };
  $('#vq').oninput = e => { VQ = e.target.value; paintList(); };
  $('#vfe').onchange = e => { VF = e.target.value; paintList(); };
  $('#vlist').onclick = e => { const w = e.target.closest('[data-vwa]'); if(w){ e.stopPropagation(); const v = VS.find(x => x.id === w.dataset.vwa); if(v) shareCats(catsFor(v.int).length ? catsFor(v.int) : [K.catalogues[0].id], v); return; }
    const o = e.target.closest('[data-vopen]'); if(o) visitorSheet(o.dataset.vopen); };
  $('#vEv').onclick = () => occSheet();
  $('#vExp').onclick = () => exportSheet();
  $$('[data-syncpill]').forEach(b => b.onclick = () => b24Sync(true));
  dirty();
  if(PENDING_CAP){ const k = PENDING_CAP; PENDING_CAP = null; setTimeout(() => capture(k), 200); }
};
function keepForm(){ const f = $('#vf'); if(!f) return; const d = Object.fromEntries(new FormData(f).entries()); FORM.vals = d; }
const thumbOf = async blob => { const u = URL.createObjectURL(blob); try{ const im = await loadImg(u); return await new Promise(r => scaled(im, 240).toBlob(r, 'image/jpeg', .7)); } finally { URL.revokeObjectURL(u); } };
async function capture(kind){
  keepForm(); const cv = await camera(kind); if(!cv) return;
  const blob = await toJpeg(cv, 1800, .82), p = { k: kind, blob, url: URL.createObjectURL(blob) };
  if(kind !== 'sheet'){ const i = FORM.photos.findIndex(x => x.k === kind); if(i >= 0){ URL.revokeObjectURL(FORM.photos[i].url); FORM.photos.splice(i, 1, p); } else FORM.photos.splice(kind === 'card' ? 0 : FORM.photos.filter(x => x.k === 'card').length, 0, p); }
  else FORM.photos.push(p);
  route(); window.VDIRTY = true;
  if(kind === 'card') readCard(cv);
}
async function readCard(cv){
  const box = $('#vocr'); if(!box) return;
  const bar = s => { box.innerHTML = `<div class="ocrb"><div class="spin"></div><div><b>Reading the card…</b><small>${esc(s)}</small></div></div>`; };
  bar('Starting the reader on this iPad');
  try{
    const r = await ocrCard(cv, (st, pr) => bar(st === 'recognizing text' ? `Recognising text ${Math.round((pr || 0) * 100)}%` : /load|initializ/i.test(st) ? 'Loading the reader (first time only)' : st));
    const f = parseCard(r.lines); FORM.ocr = r.lines.map(l => l.t).join('\n');
    let n = 0; const form = $('#vf');
    Object.entries(f).forEach(([k, val]) => { const el = form && form.elements[k]; if(el && (!el.value.trim() || FORM.auto.has(k))){ el.value = val; el.classList.add('auto'); FORM.auto.add(k); n++; } });
    FORM.ocrHtml = box.innerHTML = `<div class="ocrb ${n ? 'ok' : ''}"><div><b>${n ? `${n} field${n > 1 ? 's' : ''} filled from the card` : 'Could not read much from this photo'}</b><small>${n ? 'Check the highlighted fields — the reader can misread small print.' : 'Try again closer, flat and without glare — or type the details.'}</small>
      <details><summary>Text found on the card</summary><pre>${esc(FORM.ocr || '—')}</pre></details></div></div>`;
    window.VDIRTY = true;
  }catch(e){ FORM.ocrHtml = box.innerHTML = `<div class="ocrb err"><div><b>Card reader not available</b><small>${navigator.onLine ? 'Please type the details. The photo is saved.' : 'Connect to Wi-Fi once (or use “Save everything for offline” in Settings) so the reader is stored on this iPad. The photo is saved.'}</small></div></div>`; }
}

/* ---------- visitor detail, photos, exhibition name, export ---------- */
async function visitorSheet(id){
  await loadQS(); const v = VS.find(x => x.id === id); if(!v) return; const b = v.b24 || {}, link = b24Link(v), vq = QS.filter(q => q.cid === v.id);
  const ph = []; for(const p of v.photos || []){ const r = await DB.get('photos', p.id); if(r && r.blob) ph.push({ id: p.id, k: p.k, blob: r.blob, url: URL.createObjectURL(r.blob), name: fileName(v, p) }); }
  const row = (k, x) => x ? `<div><span>${k}</span>${esc(x)}</div>` : '';
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in" style="max-width:980px"><div class="grab"></div><div class="vsh"><div><div class="mono">${esc(occLabel(v))}${v.by ? ' · met by ' + esc(v.by) : ''} · ${new Date(v.at).toLocaleString('en-IN')}</div><h2 class="disp" style="font-size:34px;margin:6px 0 2px">${esc(v.name)}</h2><p style="margin:0;color:var(--steel);font-weight:600">${esc([v.desig, v.company].filter(Boolean).join(' · '))}</p></div>${badge(v)}</div>
    ${ph.length ? `<div class="vphotos">${ph.map((p, i) => `<figure data-pv="${i}"><img src="${p.url}" alt=""><figcaption>${KIND[p.k]}</figcaption></figure>`).join('')}</div>` : ''}
    <div class="kv">${row('Mobile', v.phone)}${row('Other phone', v.phone2)}${row('E-mail', v.email)}${row('Website', v.web)}${row('City', v.city)}${row('Address', v.address)}${row('Industry', v.industry)}${row('Interested in', (v.int || []).map(i => (lineById(i) || {}).t).join(', '))}${row('Lead', v.stage)}${row('Buying timeline', v.when)}${row('Next step', (v.tags || []).join(', '))}${row('Follow up on', v.follow ? fmtD(v.follow) + (dueOf(v) ? ' · due' : '') : '')}${row('Notes', v.notes)}</div>
    ${vq.length ? `<div class="flbl">Quotations</div><div class="qlist">${vq.map(qRow).join('')}</div>` : ''}
    ${(v.log || []).length ? `<div class="flbl">Activity</div><div class="alog">${v.log.slice(0, 12).map(l => `<div class="al al-${l.t}"><i></i><div><b>${esc(fmtD(l.at))}</b>${l.by ? ` · ${esc(l.by)}` : ''}<span>${esc(l.d)}</span></div></div>`).join('')}</div>` : ''}
    ${b.state === 'error' ? `<p class="note" style="margin-top:14px"><b>Bitrix24 did not accept this enquiry:</b> ${esc(b.err || '')}</p>` : b.err && b.state !== 'sent' ? `<p class="note" style="margin-top:14px">${esc(b.err)}</p>` : ''}
    <div class="btnrow"><button class="pill wa" data-a="wa">${I.wa} Send catalogues</button><button class="pill dark" data-a="quote">${I.quote} Quotation</button><button class="pill" data-a="msg">${I.chat} Message</button><button class="pill" data-a="meet">${I.meet} Start meeting</button>${v.follow ? `<button class="pill" data-a="fudone">${I.check} Follow-up done</button>` : ''}${v.phone ? `<a class="pill" href="tel:${esc(v.phone.replace(/[^\d+]/g, ''))}">Call</a>` : ''}<button class="pill" data-a="edit">${IC.edit} Edit</button>${ph.length ? `<button class="pill" data-a="share">${I.share} Share photos</button>` : ''}
      ${B24.ready() && b.state !== 'sent' ? `<button class="pill dark" data-a="sync">${IC.sync} Send to Bitrix24</button>` : ''}${link ? `<a class="pill" href="${esc(link)}" target="_blank" rel="noopener">Open in Bitrix24 ${I.r}</a>` : ''}<button class="pill" data-a="del" style="margin-left:auto">${I.x} Delete</button></div></div>`;
  const close = () => { ph.forEach(p => URL.revokeObjectURL(p.url)); d.remove(); };
  d.addEventListener('click', async e => { if(e.target === d){ close(); return; }
    const pv = e.target.closest('[data-pv]'); if(pv){ photoView(ph, +pv.dataset.pv); return; }
    const a = e.target.closest('[data-a]'); if(!a) return; const k = a.dataset.a;
    if(k === 'wa') shareCats(catsFor(v.int).length ? catsFor(v.int) : [K.catalogues[0].id], v);
    if(k === 'quote'){ close(); newQuote({ cid: v.id }); }
    if(k === 'meet'){ close(); meetStart(v); }
    if(k === 'msg') shareMsg(v, dueOf(v) || (v.at && ymd(new Date(v.at)) !== ymd()) ? 'follow' : 'thanks');
    if(k === 'fudone'){ const was = v.follow; v.follow = ''; v.log = v.log || []; v.log.unshift({ at: new Date().toISOString(), t: 'fu', d: 'Follow-up done (was due ' + fmtD(was) + ')', by: ME().name || '' }); await saveV(v); close(); paintList(); paintDue(); toast('Follow-up marked done — set the next one with Edit'); }
    if(k === 'share') shareFiles(ph.map(p => new File([p.blob], p.name, { type: 'image/jpeg' })), v.name);
    if(k === 'sync'){ if(b.state === 'off' || b.state === 'error') v.b24.state = v.b24.id ? 'update' : 'pending'; await saveV(v); close(); b24Sync(true); }
    if(k === 'edit'){ FORM = newForm(); FORM.id = v.id; FORM.int = new Set(v.int || []); FORM.tags = new Set(v.tags || []); FORM.stage = v.stage || ''; FORM.when = v.when || ''; FORM.ocr = v.ocr || '';
      FORM.photos = ph.map(p => ({ id: p.id, k: p.k, blob: p.blob, url: URL.createObjectURL(p.blob) })); close(); location.hash === '#visitors' ? route() : location.hash = '#visitors'; window.scrollTo(0, 0); }
    if(k === 'del'){ if(!a.dataset.armed){ a.dataset.armed = 1; a.classList.add('red'); a.lastChild.textContent = ' Tap again to delete'; setTimeout(() => { if(a.isConnected){ delete a.dataset.armed; a.classList.remove('red'); a.lastChild.textContent = ' Delete'; } }, 3000); return; }
      for(const p of v.photos || []) await DB.del('photos', p.id); await DB.del('visitors', v.id); VS = VS.filter(x => x.id !== v.id); close(); toast(b.state === 'sent' ? 'Deleted from this device (stays in Bitrix24)' : 'Customer deleted'); paintList(); }
  });
  document.body.appendChild(d);
}
function photoView(list, i = 0){
  const d = document.createElement('div'); d.className = 'photov'; let n = i;
  const paint = () => { d.innerHTML = `<img src="${list[n].url}" alt=""><div class="pvt"><span class="mono" style="color:#fff">${KIND[list[n].k] || ''}${list.length > 1 ? ` · ${n + 1} / ${list.length}` : ''}</span><button class="icon" data-x>${I.x}</button></div>${list.length > 1 ? `<button class="icon nav l" data-d="-1">${I.l}</button><button class="icon nav r" data-d="1">${I.r}</button>` : ''}`; };
  paint(); d.addEventListener('click', e => { const s = e.target.closest('[data-d]'); if(s){ n = (n + +s.dataset.d + list.length) % list.length; paint(); return; } if(e.target.closest('[data-x]') || e.target === d) d.remove(); });
  document.body.appendChild(d);
}
async function shareFiles(files, title){
  try{ if(navigator.canShare && navigator.canShare({ files })){ await navigator.share({ files, title }); return true; } }catch(e){ if(e.name === 'AbortError') return true; }
  files.forEach((f, i) => setTimeout(() => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, i * 300));
  return true;
}
function eventSheet(){ occSheet(); }
function visitorsCsv(vs){
  const h = ['Date', 'Occasion', 'Name', 'Designation', 'Company', 'Mobile', 'Other phone', 'E-mail', 'Website', 'City', 'Address', 'Industry', 'Interested in', 'Lead', 'Buying timeline', 'Next step', 'Notes', 'Follow up on', 'Met by', 'Quotations', 'Bitrix24', 'Bitrix24 ID', 'Photo files'];
  const st = { sent: 'Sent', pending: 'Not sent yet', update: 'Update not sent', error: 'Failed', off: 'Not connected' };
  const rows = vs.map(v => [new Date(v.at).toLocaleString('en-IN'), occLabel(v), v.name, v.desig, v.company, v.phone, v.phone2, v.email, v.web, v.city, v.address, v.industry, (v.int || []).map(i => (lineById(i) || {}).t).join('; '), v.stage, v.when, (v.tags || []).join('; '), v.notes, v.follow || '', v.by, QS.filter(q => q.cid === v.id).map(q => q.no + ' (' + q.status + ')').join('; '), st[(v.b24 || {}).state || 'off'], (v.b24 || {}).id || '', (v.photos || []).map(p => 'photos/' + fileName(v, p)).join('; ')]);
  return '﻿' + [h].concat(rows).map(r => r.map(x => { x = x == null ? '' : String(x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(',')).join('\r\n');
}
const CRC = (() => { const t = new Uint32Array(256); for(let n = 0; n < 256; n++){ let c = n; for(let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u => { let c = 0xFFFFFFFF; for(let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files){ // files: [{name, data: Uint8Array}] — "stored" zip (photos are already compressed)
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0; const now = new Date();
  const dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF, dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
  for(const f of files){ const nm = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, sz, true); h.setUint32(22, sz, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), nm, f.data);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, sz, true); c.setUint32(24, sz, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), nm); off += 30 + nm.length + sz; }
  const csz = cen.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csz, true); e.setUint32(16, off, true);
  return new Blob(parts.concat(cen, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
}
function exportSheet(){
  const ev = EVT(), cur = VS.filter(v => (v.event || '') === ev);
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in" style="max-width:640px"><div class="grab"></div><h2 class="disp" style="font-size:30px;margin:0 0 6px">Export customers</h2><p style="color:var(--steel);margin:0 0 14px">Make a backup at the end of every day of meetings or exhibition — save it to Files, AirDrop it or send it to yourself.</p>
    <div class="seg" id="exS"><button class="on" data-v="cur">${ev ? esc(ev) : 'No exhibition name'} · ${cur.length}</button><button data-v="all">All · ${VS.length}</button></div>
    <div class="exo"><button class="box" data-x="zip"><b>Full backup (.zip)</b><small>Excel sheet + every card and discussion-sheet photo</small></button><button class="box" data-x="csv"><b>Excel sheet only (.csv)</b><small>Opens in Excel / Google Sheets</small></button></div>
    <p class="mono" style="text-transform:none;letter-spacing:0;margin-top:12px">${store.get('lastBackup', '') ? 'Last backup: ' + new Date(store.get('lastBackup')).toLocaleString('en-IN') : 'No backup made on this device yet.'}</p></div>`;
  document.body.appendChild(d); let scope = 'cur';
  d.addEventListener('click', async e => { if(e.target === d){ d.remove(); return; }
    const s = e.target.closest('#exS [data-v]'); if(s){ scope = s.dataset.v; $$('#exS button', d).forEach(b => b.classList.toggle('on', b === s)); return; }
    const x = e.target.closest('[data-x]'); if(!x) return; const vs = scope === 'all' ? VS : cur; if(!vs.length){ toast('No customers to export'); return; }
    const base = 'berlin-customers_' + slug(scope === 'all' ? 'all' : ev || 'customers') + '_' + new Date().toISOString().slice(0, 10), csv = visitorsCsv(vs);
    if(x.dataset.x === 'csv'){ await shareFiles([new File([csv], base + '.csv', { type: 'text/csv' })], 'Customers'); }
    else { x.querySelector('small').textContent = 'Preparing…'; const files = [{ name: 'visitors.csv', data: new TextEncoder().encode(csv) }];
      for(const v of vs) for(const p of v.photos || []){ const r = await DB.get('photos', p.id); if(r && r.blob) files.push({ name: 'photos/' + fileName(v, p), data: new Uint8Array(await r.blob.arrayBuffer()) }); }
      files.push({ name: 'visitors.json', data: new TextEncoder().encode(JSON.stringify(vs.map(v => Object.assign({}, v, { th: undefined })), null, 1)) });
      await shareFiles([new File([zipStore(files)], base + '.zip', { type: 'application/zip' })], 'Customers backup'); }
    store.set('lastBackup', new Date().toISOString()); d.remove();
  });
}

/* ================= SETTINGS ================= */
async function b24Test(c){
  try{
    await B24.call(c.mode === 'deal' ? 'crm.deal.fields' : 'crm.lead.fields', {}, c);
    try{ const s = await B24.call('crm.status.list', { order: { SORT: 'ASC' }, filter: { ENTITY_ID: 'SOURCE' } }, c); c.srcs = (s.result || []).map(x => [x.STATUS_ID, x.NAME]);
      if(c.srcs.length && !c.srcs.some(x => x[0] === c.src)) c.src = (c.srcs.find(x => x[0] === 'TRADE_SHOW') || c.srcs[0])[0]; }catch(e){}
    if(c.mode === 'deal'){ try{ const k = await B24.call('crm.category.list', { entityTypeId: 2 }, c); c.cats = (((k.result || {}).categories) || []).map(x => [String(x.id), x.name]); if(c.cats.length && !c.cats.some(x => x[0] === String(c.cat))) c.cat = c.cats[0][0]; }catch(e){} }
    return { ok: true };
  }catch(e){
    if(e.net && navigator.onLine){ try{ await fetch(c.url.replace(/\/*$/, '/') + 'crm.lead.fields.json', { method: 'POST', mode: 'no-cors' }); c.blind = true; c.mode = 'lead'; return { ok: true, blind: true }; }catch(e2){} }
    return { ok: false, net: !!e.net, msg: e.message };
  }
}
const OCR_FILES = ['lib/jspdf.umd.min.js', 'lib/pdf-fonts.js', 'ocr/tesseract.min.js', 'ocr/worker.min.js', 'ocr/tesseract-core-simd-lstm.wasm.js', 'ocr/tesseract-core-lstm.wasm.js', 'ocr/eng.traineddata.gz'];
function allAssets(){ const a = OCR_FILES.slice(); K.catalogues.forEach(c => { a.push(pdfUrl(c.id)); const ix = IDX[c.id]; if(ix && ix.w) for(let p = 1; p <= ix.n; p++){ a.push(pageImg(c.id, p)); a.push(pageImg(c.id, p, 1)); } }); return a; }
async function offStatus(el){ if(!el || !('caches' in window)) return; try{ const c = await caches.open('kit-media'); const keys = await c.keys(); const all = allAssets(); el.textContent = `${Math.min(keys.length, all.length)} of ${all.length} files saved on this iPad.`; }catch(e){} }
async function offline(el){
  if(!('caches' in window)){ toast('Offline saving is not available in this browser'); return; }
  const all = allAssets(); const c = await caches.open('kit-media'); let n = 0, fail = 0; toast('Saving for offline…');
  for(const u of all){ try{ if(!(await c.match(u))){ const r = await fetch(u); if(r.ok) await c.put(u, r); else fail++; } }catch(e){ fail++; } n++; if(el && n % 10 === 0) el.textContent = `Saving… ${n} / ${all.length}`; }
  if(el) el.textContent = fail ? `${all.length - fail} saved, ${fail} failed — try again on Wi-Fi.` : `All ${all.length} files saved on this iPad.`;
  toast(fail ? 'Some files failed — try again' : 'Ready for offline');
}

/* ================= ANIMATED SCENES (shared by Calculators and Expo mode) ================= */
const SVGDEFS = `<defs>
  <linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F8FA"/><stop offset=".55" stop-color="#D9DEE4"/><stop offset="1" stop-color="#B4BCC5"/></linearGradient>
  <linearGradient id="gArm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DDE1E6"/></linearGradient>
  <linearGradient id="gCu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8622E"/><stop offset=".45" stop-color="#F0AE7A"/><stop offset="1" stop-color="#A9551F"/></linearGradient>
  <linearGradient id="gDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3138"/><stop offset="1" stop-color="#111418"/></linearGradient>
  <radialGradient id="gGlow"><stop offset="0" stop-color="#FFF1C9"/><stop offset=".35" stop-color="#FF9A3C" stop-opacity=".85"/><stop offset="1" stop-color="#F21C31" stop-opacity="0"/></radialGradient>
  <radialGradient id="gBlue"><stop offset="0" stop-color="#E3EFF8"/><stop offset="1" stop-color="#E3EFF8" stop-opacity="0"/></radialGradient>
  <pattern id="pGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#C9DCEA" stroke-width="1"/></pattern>
</defs>`;
const rad = d => d * Math.PI / 180;
const ease = (a, b, k) => a + (b - a) * k;
function sparkPool(g, n){ const P = []; for(let i = 0; i < n; i++){ const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', 0); c.setAttribute('fill', i % 3 ? '#FFB347' : '#FFF4CF'); g.appendChild(c); P.push({ c, l: 0 }); }
  return { emit(x, y, sp = 3){ const p = P.find(q => q.l <= 0); if(!p) return; Object.assign(p, { x, y, vx: (Math.random() - .5) * sp * 2, vy: (Math.random() - .7) * sp * 2, l: 1 }); },
    step(){ P.forEach(p => { if(p.l <= 0){ p.c.setAttribute('r', 0); return; } p.x += p.vx; p.y += p.vy; p.vy += .25; p.l -= .07; p.c.setAttribute('cx', p.x.toFixed(1)); p.c.setAttribute('cy', p.y.toFixed(1)); p.c.setAttribute('r', Math.max(0, 2.6 * p.l).toFixed(2)); p.c.setAttribute('opacity', Math.max(0, p.l).toFixed(2)); }); } };
}
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Wire-cut taper: side view of a C-frame, the upper guide moves on U/V and tilts the wire */
function sceneTaper(stage, o = {}){
  stage.innerHTML = `<svg viewBox="0 0 800 470" class="csvg" role="img" aria-label="Taper cutting animation">${SVGDEFS}
    <circle cx="330" cy="250" r="260" fill="url(#gBlue)"/>
    <rect x="712" y="34" width="60" height="420" rx="12" fill="url(#gArm)" stroke="#CBD0D6"/><rect x="712" y="34" width="60" height="10" rx="5" fill="#AD1423"/>
    <rect id="uarm" y="72" height="24" rx="8" fill="url(#gArm)" stroke="#CBD0D6"/>
    <rect x="300" y="408" width="412" height="24" rx="8" fill="url(#gArm)" stroke="#CBD0D6"/>
    <g transform="translate(300 0)"><rect x="-24" y="398" width="48" height="42" rx="8" fill="url(#gDark)"/><path d="M-8 398h16l-4-8h-8z" fill="#5A6068"/></g>
    <rect x="40" y="374" width="640" height="12" rx="4" fill="#C3CAD2"/>
    <polygon id="wpl" fill="url(#gSteel)" stroke="#A5AEB8"/><polygon id="wpr" fill="url(#gSteel)" stroke="#A5AEB8"/>
    <line id="wire" stroke="#59626C" stroke-width="2.2"/><line id="wcut" stroke="#F21C31" stroke-width="3.6" stroke-linecap="round"/>
    <circle id="glow" r="30" fill="url(#gGlow)"/><g id="spk"></g>
    <g id="uhead"><rect x="-27" y="60" width="54" height="42" rx="8" fill="url(#gDark)"/><rect x="-27" y="60" width="54" height="7" rx="3" fill="#F21C31"/><path d="M-8 102h16l-4 8h-8z" fill="#5A6068"/></g>
    <g font-family="Inter,system-ui,sans-serif" font-weight="700" fill="#111418">
      <line id="dH" x1="46" x2="46" stroke="#111418" stroke-width="1.5"/><line id="dHt" x1="38" x2="54" stroke="#111418" stroke-width="1.5"/><line id="dHb" x1="38" x2="54" stroke="#111418" stroke-width="1.5"/>
      <text id="tH" font-size="16" text-anchor="middle"></text>
      <line id="dRef" stroke="#3D6E99" stroke-width="1.5" stroke-dasharray="5 5"/><line id="dA" stroke="#3D6E99" stroke-width="2"/><text id="tA" font-size="17" fill="#3D6E99" text-anchor="middle"></text>
      <path id="arc" fill="none" stroke="#AD1423" stroke-width="2.2"/><text id="tTh" font-size="17" fill="#AD1423"></text></g>
    <text x="24" y="30" font-family="Inter,system-ui" font-size="13" font-weight="700" fill="#6B7078" letter-spacing="1">SIDE VIEW · UPPER GUIDE MOVES ON U / V</text></svg>`;
  const s = stage.querySelector('svg'), q = id => s.querySelector('#' + id), sp = sparkPool(q('spk'), 36);
  const st = { H: o.H || 80, th: o.th || 3, tH: o.H || 80, tTh: o.th || 3, demo: !!o.demo, t0: performance.now() };
  const draw = () => {
    const t = Math.tan(rad(st.th)), xw = y => 300 + (390 - y) * t, yb = 372, yt = yb - (40 + 190 * Math.min(st.H, 400) / 400), xu = xw(110), xt = xw(yt), xb = xw(yb);
    q('uhead').setAttribute('transform', `translate(${xu.toFixed(1)} 0)`); q('uarm').setAttribute('x', xu.toFixed(1)); q('uarm').setAttribute('width', (712 - xu).toFixed(1));
    q('wpl').setAttribute('points', `60,${yt} ${xt - 4},${yt} ${xb - 4},${yb} 60,${yb}`); q('wpr').setAttribute('points', `${xt + 4},${yt} 660,${yt} 660,${yb} ${xb + 4},${yb}`);
    [['wire', xu, 110, 300, 390], ['wcut', xt, yt, xb, yb]].forEach(([id, a, b, c, d]) => { const l = q(id); l.setAttribute('x1', a.toFixed(1)); l.setAttribute('y1', b); l.setAttribute('x2', c.toFixed(1)); l.setAttribute('y2', d); });
    q('dH').setAttribute('y1', yt); q('dH').setAttribute('y2', yb); q('dHt').setAttribute('y1', yt); q('dHt').setAttribute('y2', yt); q('dHb').setAttribute('y1', yb); q('dHb').setAttribute('y2', yb);
    const tH = q('tH'); tH.setAttribute('x', 26); tH.setAttribute('y', (yt + yb) / 2); tH.setAttribute('transform', `rotate(-90 26 ${(yt + yb) / 2})`); tH.textContent = `H ${Math.round(st.H)} mm`;
    q('dRef').setAttribute('x1', xb); q('dRef').setAttribute('x2', xb); q('dRef').setAttribute('y1', yb); q('dRef').setAttribute('y2', yt - 26);
    q('dA').setAttribute('x1', xb); q('dA').setAttribute('x2', xt); q('dA').setAttribute('y1', yt - 18); q('dA').setAttribute('y2', yt - 18);
    const a = st.H * t; q('tA').setAttribute('x', ((xb + xt) / 2 + (xt - xb < 90 ? 70 : 0)).toFixed(1)); q('tA').setAttribute('y', yt - 30); q('tA').textContent = `a = ${a.toFixed(a < 10 ? 2 : 1)} mm`;
    const r = 52; q('arc').setAttribute('d', `M${xb} ${yb - r} A${r} ${r} 0 0 1 ${(xb + r * Math.sin(rad(st.th))).toFixed(1)} ${(yb - r * Math.cos(rad(st.th))).toFixed(1)}`);
    q('tTh').setAttribute('x', (xb + 10 + (r + 14) * Math.sin(rad(st.th / 2))).toFixed(1)); q('tTh').setAttribute('y', (yb - 12 - (r + 6) * Math.cos(rad(st.th / 2))).toFixed(1)); q('tTh').textContent = `θ ${st.th.toFixed(st.th < 10 ? 1 : 0)}°`;
    return { xw, yt, yb };
  };
  const loop = now => { if(!s.isConnected) return;
    if(st.demo){ const ph = ((now - st.t0) / 9000) % 1; st.tTh = (o.max || 30) * (ph < .5 ? ph * 2 : 2 - ph * 2); st.tTh = Math.round(st.tTh * 2) / 2; }
    st.H = ease(st.H, st.tH, .14); st.th = ease(st.th, st.tTh, .12);
    const g = draw();
    if(!RM()){ for(let k = 0; k < 3; k++){ const y = g.yt + Math.random() * (g.yb - g.yt); sp.emit(g.xw(y) + (Math.random() - .5) * 4, y, 2.6); }
      const gy = g.yt + Math.random() * (g.yb - g.yt); q('glow').setAttribute('cx', g.xw(gy).toFixed(1)); q('glow').setAttribute('cy', gy.toFixed(1)); q('glow').setAttribute('r', (18 + Math.random() * 16).toFixed(1)); }
    sp.step(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(H, th){ st.tH = H; st.tTh = th; st.demo = false; }, demo(on){ st.demo = on; st.t0 = performance.now(); } };
}

/* Wire-cut cutting time: the wire traces a die profile, the clock runs (sped up) */
function sceneCut(stage){
  const n = 12, c = [400, 238], R = 150, r = 118; let d = '';
  for(let i = 0; i < n; i++){ const a0 = (i / n) * 2 * Math.PI, w = 2 * Math.PI / n, pts = [[R, a0 + w * .12], [R, a0 + w * .38], [r, a0 + w * .55], [r, a0 + w * .95]];
    pts.forEach(([rr, a], j) => { d += `${i === 0 && j === 0 ? 'M' : 'L'}${(c[0] + rr * Math.cos(a)).toFixed(1)} ${(c[1] + rr * Math.sin(a)).toFixed(1)} `; }); }
  d += 'Z';
  stage.innerHTML = `<svg viewBox="0 0 800 470" class="csvg" role="img" aria-label="Wire path animation">${SVGDEFS}
    <rect x="110" y="34" width="580" height="408" rx="18" fill="url(#gSteel)" stroke="#A5AEB8"/><rect x="110" y="34" width="580" height="408" rx="18" fill="url(#pGrid)" opacity=".35"/>
    <circle cx="${c[0] + R + 34}" cy="${c[1]}" r="6" fill="none" stroke="#6B7078" stroke-width="2"/><path d="M${c[0] + R + 28} ${c[1]}h-26" stroke="#6B7078" stroke-width="2" stroke-dasharray="4 4"/>
    <path id="pb" d="${d}" fill="#E9EDF1" stroke="#9AA3AD" stroke-width="2" stroke-dasharray="6 6"/><path id="pc" d="${d}" fill="none" stroke="#F21C31" stroke-width="4.5" stroke-linejoin="round"/>
    <circle id="gl" r="26" fill="url(#gGlow)"/><g id="spk"></g><circle id="dot" r="6.5" fill="#fff" stroke="#AD1423" stroke-width="3"/>
    <text x="130" y="64" font-family="Inter,system-ui" font-size="13" font-weight="700" fill="#5A6068" letter-spacing="1">TOP VIEW · WIRE PATH (SHOWN SPED UP)</text></svg>
    <div class="sclock"><small>Machining time</small><b id="clk">0 min</b><small id="tot"></small></div>`;
  const s = stage.querySelector('svg'), pc = s.querySelector('#pc'), dot = s.querySelector('#dot'), gl = s.querySelector('#gl'), len = pc.getTotalLength(), sp = sparkPool(s.querySelector('#spk'), 30);
  pc.style.strokeDasharray = len; let total = 0, t0 = performance.now();
  const loop = now => { if(!s.isConnected) return; const T = 7000, ph = (Math.max(0, now - t0) % (T + 1400)) / T, p = Math.min(1, ph);
    pc.style.strokeDashoffset = len * (1 - p); const pt = pc.getPointAtLength(len * p); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); gl.setAttribute('cx', pt.x); gl.setAttribute('cy', pt.y);
    if(p < 1 && !RM()) for(let k = 0; k < 2; k++) sp.emit(pt.x, pt.y, 3); sp.step();
    const ck = stage.querySelector('#clk'); if(ck) ck.textContent = fmtT(total * p); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(min){ total = min; const tt = stage.querySelector('#tot'); if(tt) tt.textContent = 'of ' + fmtT(min); t0 = performance.now(); } };
}

/* Spark EDM: the electrode sinks into the block, the cavity grows */
function sceneSpark(stage){
  stage.innerHTML = `<svg viewBox="0 0 800 470" class="csvg" role="img" aria-label="Spark EDM animation">${SVGDEFS}
    <rect x="300" y="0" width="200" height="54" rx="10" fill="url(#gDark)"/><rect x="300" y="46" width="200" height="8" fill="#F21C31"/>
    <rect id="quill" x="380" width="40" fill="#8E98A3"/><rect id="hold" width="0" height="16" rx="4" fill="#5A6068"/><rect id="elec" fill="url(#gCu)" rx="3"/>
    <rect x="140" y="168" width="520" height="276" rx="14" fill="#EAF3FA" stroke="#BFD3E3" stroke-width="2"/>
    <path id="wave" fill="none" stroke="#9CC3E0" stroke-width="2.5"/>
    <rect x="220" y="262" width="360" height="150" rx="6" fill="url(#gSteel)" stroke="#A5AEB8"/><rect id="cav" y="262" rx="2" fill="#7F8994"/>
    <circle id="gl" r="34" fill="url(#gGlow)"/><g id="spk"></g><g id="bub"></g>
    <g font-family="Inter,system-ui" font-weight="700"><line x1="620" y1="262" x2="620" y2="412" stroke="#C9CED4" stroke-width="6" stroke-linecap="round"/><line id="dg" x1="620" y1="262" x2="620" y2="262" stroke="#AD1423" stroke-width="6" stroke-linecap="round"/><text id="dt" x="636" y="266" font-size="15" fill="#AD1423"></text></g>
    <text x="24" y="458" font-family="Inter,system-ui" font-size="13" font-weight="700" fill="#5A6068" letter-spacing="1">SECTION VIEW · ELECTRODE IN DIELECTRIC</text></svg>
    <div class="sclock"><small>Roughing time</small><b id="clk">0 min</b><small id="tot"></small></div>`;
  const s = stage.querySelector('svg'), q = id => s.querySelector('#' + id), sp = sparkPool(q('spk'), 30), bub = [];
  for(let i = 0; i < 10; i++){ const b = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); b.setAttribute('fill', 'none'); b.setAttribute('stroke', '#9CC3E0'); b.setAttribute('stroke-width', '1.5'); q('bub').appendChild(b); bub.push({ b, y: 0, x: 0, l: 0 }); }
  let cw = 160, dmax = 80, D = 20, total = 0, t0 = performance.now();
  const loop = now => { if(!s.isConnected) return; const T = 7000, ph = (Math.max(0, now - t0) % (T + 2000)) / T;
    const p = Math.min(1, ph), back = ph > 1 ? Math.min(1, (ph - 1) / .18) : 0, dp = dmax * p, ye = 262 + dp - 3 - back * 120, ew = cw - 10, x0 = 400 - ew / 2;
    q('elec').setAttribute('x', x0); q('elec').setAttribute('width', ew); q('elec').setAttribute('y', ye - 120); q('elec').setAttribute('height', 120);
    q('hold').setAttribute('x', 400 - ew / 2 - 6); q('hold').setAttribute('width', ew + 12); q('hold').setAttribute('y', ye - 136);
    q('quill').setAttribute('y', 54); q('quill').setAttribute('height', Math.max(0, ye - 136 - 54));
    q('cav').setAttribute('x', 400 - cw / 2); q('cav').setAttribute('width', cw); q('cav').setAttribute('height', dp);
    q('dg').setAttribute('y2', 262 + 150 * p); q('dt').setAttribute('y', 266 + 150 * p); q('dt').textContent = `${(D * p).toFixed(1)} mm`;
    let w = 'M140 200'; for(let x = 140; x <= 660; x += 20) w += ` L${x} ${(200 + Math.sin(x / 40 + now / 500) * 3).toFixed(1)}`; q('wave').setAttribute('d', w);
    if(p < 1 && !back && !RM()){ for(let k = 0; k < 3; k++) sp.emit(x0 + Math.random() * ew, ye + 2, 2.2); q('gl').setAttribute('cx', x0 + Math.random() * ew); q('gl').setAttribute('cy', ye + 2); q('gl').setAttribute('r', 20 + Math.random() * 18); }
    else q('gl').setAttribute('r', 0);
    sp.step();
    bub.forEach(o => { if(o.l <= 0 && p < 1 && Math.random() < .05){ o.x = x0 + Math.random() * ew; o.y = ye; o.l = 1; } if(o.l > 0){ o.y -= 1.6; o.x += Math.sin(o.y / 9) * .5; o.l = o.y < 205 ? 0 : o.l; } o.b.setAttribute('cx', o.x); o.b.setAttribute('cy', o.y); o.b.setAttribute('r', o.l > 0 ? 3.5 : 0); });
    const ck = stage.querySelector('#clk'); if(ck) ck.textContent = fmtT(total * p); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(L, Dd, min){ cw = 70 + 200 * Math.min(L, 300) / 300; dmax = 16 + 134 * Math.min(Dd, 150) / 150; D = Dd; total = min; const tt = stage.querySelector('#tot'); if(tt) tt.textContent = 'of ' + fmtT(min); t0 = performance.now(); } };
}

/* Will it fit: top view of the table travel and the job */
function sceneFit(stage){
  stage.innerHTML = `<svg viewBox="0 0 800 470" class="csvg" role="img" aria-label="Job on machine table">${SVGDEFS}
    <g id="tbl"><rect id="tr" rx="10" fill="#EAF3FA" stroke="#3D6E99" stroke-width="2.5"/><rect id="trg" rx="10" fill="url(#pGrid)"/></g>
    <g id="jg"><rect id="jsh" rx="6" fill="#111418" opacity=".12"/><rect id="job" rx="6" stroke-width="3"/></g>
    <g font-family="Inter,system-ui" font-weight="700"><text id="tl" font-size="15" fill="#3D6E99" text-anchor="middle"></text><text id="jl" font-size="15" text-anchor="middle"></text></g>
    <text x="24" y="30" font-family="Inter,system-ui" font-size="13" font-weight="700" fill="#5A6068" letter-spacing="1">TOP VIEW · X–Y TABLE TRAVEL VS YOUR PROFILE</text></svg><img class="fimg" alt="">`;
  const s = stage.querySelector('svg'), q = id => s.querySelector('#' + id);
  const cur = { tx: 300, ty: 200, jx: 100, jy: 80, drop: 0 }, tgt = { ...cur }; let ok = true, label = '', jlab = '';
  const loop = () => { if(!s.isConnected) return; Object.keys(cur).forEach(k => cur[k] = ease(cur[k], tgt[k], .14)); tgt.drop = 0;
    const cx = 400, cy = 252, sh = ok ? 0 : Math.sin(performance.now() / 45) * 3 * Math.min(1, cur.drop + .3);
    const R = (el, w, h, dx = 0, dy = 0) => { el.setAttribute('x', (cx - w / 2 + dx).toFixed(1)); el.setAttribute('y', (cy - h / 2 + dy).toFixed(1)); el.setAttribute('width', Math.max(0, w).toFixed(1)); el.setAttribute('height', Math.max(0, h).toFixed(1)); };
    R(q('tr'), cur.tx, cur.ty); R(q('trg'), cur.tx, cur.ty);
    const k = 1 + cur.drop * .12; R(q('job'), cur.jx * k, cur.jy * k, sh); R(q('jsh'), cur.jx * k, cur.jy * k, 8 + cur.drop * 20 + sh, 10 + cur.drop * 20);
    q('job').setAttribute('fill', ok ? 'rgba(30,107,52,.16)' : 'rgba(242,28,49,.16)'); q('job').setAttribute('stroke', ok ? '#1E6B34' : '#F21C31');
    q('tl').setAttribute('x', cx); q('tl').setAttribute('y', cy - cur.ty / 2 - 12); q('tl').textContent = label;
    q('jl').setAttribute('x', cx); q('jl').setAttribute('y', cy + 6); q('jl').setAttribute('fill', ok ? '#1E6B34' : '#AD1423'); q('jl').textContent = jlab;
    requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(m, L, W, fits){ let l = L, w = W; if(!(l <= m.x && w <= m.y) && (l <= m.y && w <= m.x)){ l = W; w = L; }
    const sc = Math.min(620 / Math.max(m.x, l), 340 / Math.max(m.y, w)); tgt.tx = m.x * sc; tgt.ty = m.y * sc; tgt.jx = l * sc; tgt.jy = w * sc; cur.drop = 1; ok = fits;
    label = `${m.n} · X ${m.x} × Y ${m.y} mm travel`; jlab = `${L} × ${W} mm`; const im = stage.querySelector('.fimg'); if(m.img && im.getAttribute('src') !== m.img){ im.src = m.img; im.classList.remove('in'); void im.offsetWidth; im.classList.add('in'); } } };
}

/* Spindle speed: rotating chuck / drill / cutter with chips */
function sceneRpm(stage){
  stage.innerHTML = `<svg viewBox="0 0 800 470" class="csvg" role="img" aria-label="Spindle rotation animation">${SVGDEFS}
    <circle cx="400" cy="240" r="215" fill="url(#gBlue)"/><circle id="blur" cx="400" cy="240" r="170" fill="none" stroke="#C9D3DC" stroke-width="40" opacity="0"/>
    <g id="rot"></g><g id="tool"></g><g id="chips"></g>
    <text x="24" y="30" font-family="Inter,system-ui" font-size="13" font-weight="700" fill="#5A6068" letter-spacing="1" id="cap">FRONT VIEW</text></svg>
    <div class="sclock"><small>Spindle speed</small><b id="clk">0</b><small>rev / min</small></div>`;
  const s = stage.querySelector('svg'), q = id => s.querySelector('#' + id), ch = [];
  for(let i = 0; i < 26; i++){ const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('fill', 'none'); p.setAttribute('stroke-width', '3'); p.setAttribute('stroke-linecap', 'round'); q('chips').appendChild(p); ch.push({ p, l: 0 }); }
  let mode = '', rpm = 0, shown = 0, ang = 0, last = performance.now(), wr = 80;
  const build = () => { const g = q('rot'), t = q('tool');
    if(mode === 'turn'){ g.innerHTML = `<circle cx="400" cy="240" r="170" fill="url(#gDark)"/><circle cx="400" cy="240" r="150" fill="none" stroke="#3A4149" stroke-width="2"/>${[0, 120, 240].map(a => `<rect x="388" y="${240 - 168}" width="24" height="${168 - wr - 4}" rx="4" fill="#5A6068" transform="rotate(${a} 400 240)"/><rect x="392" y="${240 - wr - 26}" width="16" height="24" rx="3" fill="#8E98A3" transform="rotate(${a} 400 240)"/>`).join('')}<circle cx="400" cy="240" r="${wr}" fill="url(#gSteel)" stroke="#9AA3AD"/><circle cx="400" cy="240" r="${wr * .18}" fill="#C3CAD2"/><path d="M400 ${240 - wr + 8}v${wr * .5}" stroke="#AD1423" stroke-width="4" stroke-linecap="round"/>`;
      t.innerHTML = `<path d="M${400 + wr + 2} 236 l90 -22 v30 z" fill="#E7B931" stroke="#9C7A12"/><rect x="${400 + wr + 86}" y="208" width="140" height="40" rx="6" fill="url(#gDark)"/>`; q('cap').textContent = 'FRONT VIEW · CHUCK AND WORKPIECE'; }
    else if(mode === 'drill'){ g.innerHTML = `<circle cx="400" cy="240" r="${wr}" fill="url(#gSteel)" stroke="#9AA3AD" stroke-width="2"/>${[0, 180].map(a => `<path d="M400 240 C ${400 + wr * .2} ${240 - wr * .5}, ${400 + wr * .75} ${240 - wr * .6}, ${400 + wr * .55} ${240 - wr * .85}" fill="none" stroke="#5A6068" stroke-width="${Math.max(3, wr * .12)}" stroke-linecap="round" transform="rotate(${a} 400 240)"/>`).join('')}<circle cx="400" cy="240" r="${Math.max(4, wr * .1)}" fill="#AD1423"/>`;
      t.innerHTML = ''; q('cap').textContent = 'TOP VIEW · DRILL POINT'; }
    else { const nT = 6; g.innerHTML = `<circle cx="400" cy="240" r="${wr}" fill="url(#gDark)"/>${Array.from({ length: nT }, (_, i) => `<path d="M400 ${240 - wr - 4} l14 22 h-22 z" fill="#E7B931" stroke="#9C7A12" transform="rotate(${i * 360 / nT} 400 240)"/>`).join('')}<circle cx="400" cy="240" r="${wr * .35}" fill="#5A6068"/><circle cx="400" cy="240" r="${wr * .12}" fill="#AD1423"/>`;
      t.innerHTML = ''; q('cap').textContent = 'TOP VIEW · MILLING CUTTER'; } };
  const loop = now => { if(!s.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now;
    const vis = rpm > 0 ? .12 + 1.3 * Math.log10(Math.max(1, rpm)) / Math.log10(5000) : 0; ang = (ang + vis * 360 * dt * (RM() ? .2 : 1)) % 360; q('rot').setAttribute('transform', `rotate(${ang.toFixed(1)} 400 240)`);
    q('blur').setAttribute('opacity', Math.min(.55, Math.max(0, (vis - .7) * .9)).toFixed(2)); q('blur').setAttribute('r', mode === 'turn' ? 160 : wr);
    shown = ease(shown, rpm, .12); const ck = stage.querySelector('#clk'); if(ck) ck.textContent = fmtN(shown);
    const ex = mode === 'turn' ? 400 + wr : 400 + wr * .7, ey = mode === 'turn' ? 236 : 240 - wr * .7;
    if(rpm > 0 && !RM() && Math.random() < .5){ const c = ch.find(o => o.l <= 0); if(c){ Object.assign(c, { x: ex, y: ey, vx: 2 + Math.random() * 3, vy: -2 - Math.random() * 3, l: 1, r: Math.random() * 6 + 4 }); c.p.setAttribute('stroke', Math.random() < .5 ? '#5B8DB8' : '#C9A227'); } }
    ch.forEach(o => { if(o.l <= 0){ o.p.setAttribute('d', ''); return; } o.x += o.vx; o.y += o.vy; o.vy += .22; o.l -= .025; o.p.setAttribute('d', `M${o.x.toFixed(1)} ${o.y.toFixed(1)} q ${o.r} ${-o.r} ${o.r * 1.6} 0 t ${o.r} ${o.r}`); o.p.setAttribute('opacity', Math.max(0, o.l).toFixed(2)); });
    requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(m, D, n){ const r2 = mode === 'turn' ? 46 + 64 * Math.min(D, 300) / 300 : 60 + 90 * Math.min(D, 125) / 125; if(m !== mode || Math.abs(r2 - wr) > .5){ mode = m; wr = r2; build(); } rpm = n; } };
}

/* ================= CALCULATORS ================= */
const fmtN = (n, d = 0) => (isFinite(n) ? n : 0).toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: d });
function fmtT(min){ if(!isFinite(min) || min <= 0) return '0 min'; if(min < 1) return Math.max(1, Math.round(min * 60)) + ' s'; const tot = Math.round(min), h = Math.floor(tot / 60), m = tot % 60; return h ? `${h} h ${String(m).padStart(2, '0')} min` : `${m} min`; }
function tweenTo(el, to, fmt){ if(!el) return; const from = el.__v == null ? to : el.__v, t0 = performance.now(); el.__v = to;
  const st = now => { const k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if(k < 1 && el.isConnected) requestAnimationFrame(st); }; requestAnimationFrame(st); }
// Catalogue figures (2026 catalogues; see data.js series key figures)
const TAPER = [['N-Series', 3, 30, '±3° std · 15°/30° optional'], ['FDK LM', 3, 30, '±3° std · 15°/30° optional'], ['SF', 6, 6, '±6° / 80 mm, standard'], ['SFX', 6, 6, '±6° / 80 mm'], ['Premium', 0, 45, 'to 45° optional · PS-7755/7763'], ['Premium Servo', 0, 45, 'to 45° optional'], ['FDK-77160', 0, 45, 'to 45° optional']];
const FIT = [['N-Series', 550, 450, 550, 380, 'max. job height'], ['Premium', 700, 600, 1600, 600, 'max. Z travel'], ['Super', 630, 800, 1200, 400, 'max. cutting thickness'], ['FZT', 800, 630, 1200, 0, ''], ['FDK LM', 800, 630, 1600, 0, ''], ['FDK-77100', 1200, 1000, 4000, 950, 'max. Z travel'], ['FDK-77160', 1800, 1600, 8000, 950, 'max. Z travel']]
  .map(r => ({ n: r[0], x: r[1], y: r[2], kg: r[3], z: r[4], zl: r[5] }));
const RPMR = [['Micromill™ turret mills', 70, 4620, 'mill'], ['All-geared vertical mills', 60, 1700, 'mill'], ['Universal knee mills', 60, 1700, 'mill'], ['FS / FQ precision lathes (B models)', 9, 1600, 'turn']];
const seriesImg = n => { const s = (lineById('wire').series || []).find(x => x.n === n); return s && s.img; };
const CICON = {
  taper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 3l6 18M4 3h10M10 21h10"/></svg>',
  cut: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  fit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>',
  rpm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 12l5-3M12 3v2M3 12h2M19 12h2"/></svg>',
  calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/></svg>'
};
const CALCS = [
  { id: 'taper', name: 'Taper angle', desc: 'Wire cut · die clearance', scene: sceneTaper,
    ctl: [['H', 'Job thickness', 'mm', 5, 400, 1, 80], ['th', 'Taper angle', '°', 0, 45, .5, 3], ['W', 'Profile size at the bottom', 'mm', 1, 300, 1, 20]],
    run(v, sc){ const a = v.H * Math.tan(rad(v.th)), top = v.W + 2 * a; sc.set(v.H, v.th);
      const caps = TAPER.map(r => { const ok = v.th <= r[2], std = v.th <= r[1]; return `<div class="cap2 ${ok ? 'ok' : 'no'}"><b>${esc(r[0])}</b><span>${esc(r[3])}</span><i>${ok ? (std ? '✓ standard' : '✓ option') : '—'}</i></div>`; }).join('');
      const mx = Math.max(top, v.W), sb = 110 / mx, st = 110 / mx;
      return { res: [['Offset per side', a, x => fmtN(x, x < 10 ? 2 : 1) + ' mm', 'a = H × tan θ'], ['Size at the top', top, x => fmtN(x, 2) + ' mm', `bottom ${fmtN(v.W)} + 2a`], ['Total difference', 2 * a, x => fmtN(x, 2) + ' mm', 'top − bottom']],
        extra: `<div class="tvw"><svg viewBox="0 0 140 140"><rect x="${70 - top * st / 2}" y="${70 - top * st / 2}" width="${top * st}" height="${top * st}" fill="rgba(173,20,35,.08)" stroke="#AD1423" stroke-width="2"/><rect x="${70 - v.W * sb / 2}" y="${70 - v.W * sb / 2}" width="${v.W * sb}" height="${v.W * sb}" fill="#EAF3FA" stroke="#3D6E99" stroke-width="2"/></svg><div><b style="color:var(--red)">Top ${fmtN(top, 2)} mm</b><b style="color:#3D6E99">Bottom ${fmtN(v.W)} mm</b><small>Opening widens towards the top — typical die clearance.</small></div></div>
          <div class="flbl">Berlin machines for ${fmtN(v.th, 1)}° · 2026 catalogues</div><div class="caps2">${caps}</div><p class="cnote">Taper figures from the 2026 catalogues. Confirm the exact model and thickness limits with Berlin before quoting.</p>` }; } },
  { id: 'cut', name: 'Cutting time', desc: 'Wire cut · main cut', scene: sceneCut,
    ctl: [['L', 'Cutting length (profile perimeter)', 'mm', 10, 5000, 10, 400], ['H', 'Job thickness', 'mm', 5, 400, 1, 50], ['v', 'Cutting speed', 'mm²/min', 20, 300, 5, 100]],
    pre: { v: [['HYPER · max. 280–300', 300], ['SF · max. ≥ 200', 200], ['SFX · max. ≥ 180', 180]] },
    run(v, sc){ const A = v.L * v.H, min = A / v.v; sc.set(min);
      return { res: [['Cutting area', A / 100, x => fmtN(x, 0) + ' cm²', `${fmtN(v.L)} mm × ${fmtN(v.H)} mm`], ['Main-cut time', min, fmtT, `at ${fmtN(v.v)} mm²/min`], ['Cut per hour', v.v * 60 / 100, x => fmtN(x, 0) + ' cm²/h', 'area cut in one hour']],
        extra: `<p class="cnote">Presets are the <b>maximum</b> cutting speeds in the 2026 catalogues. Real speed is lower and depends on material, thickness, wire and the finish required — skim cuts for finish add time. Use a conservative speed when quoting.</p>` }; } },
  { id: 'spark', name: 'Spark EDM time', desc: 'Cavity roughing', scene: sceneSpark,
    ctl: [['L', 'Cavity length', 'mm', 1, 500, 1, 60], ['W', 'Cavity width', 'mm', 1, 500, 1, 40], ['D', 'Cavity depth', 'mm', .5, 200, .5, 20], ['r', 'Metal removal rate', 'mm³/min', 10, 700, 10, 200]],
    pre: { r: [['ZNC · up to 700 (100 A)', 700]] },
    run(v, sc){ const V = v.L * v.W * v.D, min = V / v.r; sc.set(Math.max(v.L, v.W), v.D, min);
      return { res: [['Metal to remove', V / 1000, x => fmtN(x, 1) + ' cm³', `${fmtN(v.L)} × ${fmtN(v.W)} × ${fmtN(v.D, 1)} mm`], ['Roughing time', min, fmtT, `at ${fmtN(v.r)} mm³/min`], ['Depth per hour', v.D / Math.max(min / 60, 1e-9), x => fmtN(x, 1) + ' mm/h', 'average sinking']],
        extra: `<p class="cnote">700 mm³/min is the maximum processing speed of the ZNC range with the 100 A generator (2026 catalogue). Finishing passes remove far less per minute, so total time is longer. Treat this as a roughing estimate.</p>` }; } },
  { id: 'fit', name: 'Will it fit?', desc: 'Wire cut · table & weight', scene: sceneFit,
    ctl: [['L', 'Profile length', 'mm', 10, 2000, 5, 500], ['W', 'Profile width', 'mm', 10, 2000, 5, 400], ['T', 'Job thickness', 'mm', 5, 1000, 5, 150], ['kg', 'Job weight', 'kg', 1, 8000, 5, 300]],
    run(v, sc, F){ const chk = m => { const xy = (v.L <= m.x && v.W <= m.y) || (v.L <= m.y && v.W <= m.x), kg = v.kg <= m.kg, z = !m.z || v.T <= m.z; return { xy, kg, z, all: xy && kg && z }; };
      const R = FIT.map(m => ({ m, c: chk(m) })), first = R.find(r => r.c.all); let sel = R.find(r => r.m.n === F.sel) || first || R[R.length - 1]; F.sel = sel.m.n;
      sc.set(Object.assign({ img: seriesImg(sel.m.n) }, sel.m), v.L, v.W, sel.c.all);
      const list = R.map(r => `<button class="cap2 ${r.c.all ? 'ok' : 'no'}${r === sel ? ' sel' : ''}" data-fit="${esc(r.m.n)}"><b>${esc(r.m.n)}</b><span>${r.m.x} × ${r.m.y} mm · ${fmtN(r.m.kg)} kg${r.m.z ? ` · ${r.m.z} mm ${esc(r.m.zl)}` : ''}</span><i>${r.c.all ? '✓ fits' : !r.c.xy ? '✗ size' : !r.c.kg ? '✗ weight' : '✗ height'}</i></button>`).join('');
      const n = R.filter(r => r.c.all).length;
      return { res: [['Series that fit', n, x => Math.round(x) + ' of ' + FIT.length, first ? 'smallest: ' + first.m.n : 'ask Berlin for options'], ['Profile area', v.L * v.W / 1e4, x => fmtN(x, 1) + ' dm²', `${fmtN(v.L)} × ${fmtN(v.W)} mm`], ['Job weight', v.kg, x => fmtN(x) + ' kg', `thickness ${fmtN(v.T)} mm`]],
        extra: `<div class="flbl">Wire cut series · largest model of each · tap to view</div><div class="caps2">${list}</div><p class="cnote">Checks the profile against X–Y table travel, the weight against max. workpiece and, where listed, the thickness against job height or Z travel — figures for the largest model in each series, from the 2026 catalogues.</p>` }; } },
  { id: 'rpm', name: 'Spindle speed', desc: 'Turning · drilling · milling', scene: sceneRpm,
    ctl: [['D', 'Diameter', 'mm', 1, 800, 1, 50], ['vc', 'Cutting speed', 'm/min', 5, 400, 1, 25]],
    pre: { vc: [['Mild steel · HSS 25', 25], ['Mild steel · carbide 150', 150], ['Cast iron · HSS 20', 20], ['Tool steel · carbide 90', 90], ['Aluminium · HSS 90', 90]] },
    modes: [['turn', 'Turning'], ['drill', 'Drilling'], ['mill', 'Milling']],
    run(v, sc, F){ const n = 1000 * v.vc / (Math.PI * v.D); sc.set(F.mode, v.D, n);
      const rel = RPMR.filter(r => r[3] === F.mode), chips = rel.map(r => { const ok = n >= r[1] && n <= r[2]; return `<div class="cap2 ${ok ? 'ok' : 'no'}"><b>${esc(r[0])}</b><span>${fmtN(r[1])}–${fmtN(r[2])} rpm</span><i>${ok ? '✓ in range' : n > r[2] ? 'above max.' : 'below min.'}</i></div>`; }).join('');
      return { res: [['Spindle speed', n, x => fmtN(x) + ' rpm', 'n = 1000 × Vc ÷ (π × D)'], ['Surface speed', v.vc, x => fmtN(x) + ' m/min', 'at the cutting edge'], ['Per second', n / 60, x => fmtN(x, 1) + ' rev/s', '']],
        extra: `${rel.length ? `<div class="flbl">Berlin spindle ranges · 2026 catalogues</div><div class="caps2">${chips}</div>` : ''}<p class="cnote">Cutting-speed presets are typical starting points, not Berlin figures — always check the tool maker’s chart for your tool and material.</p>` }; } }
];
let CALC_ID = 'taper';
ROUTES.calc = id => { const c = CALCS.find(x => x.id === id) || CALCS.find(x => x.id === CALC_ID) || CALCS[0]; CALC_ID = c.id;
  return `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Calculators</h2><span class="mono">Live · works offline</span></div>
  <div class="ctabs">${CALCS.map(x => `<a href="#calc/${x.id}" class="ctab${x === c ? ' on' : ''}">${CICON[x.id]}<b>${esc(x.name)}</b><small>${esc(x.desc)}</small></a>`).join('')}</div>
  <div class="cwrap"><div class="cstage" id="cst"></div>
    <div class="box cpanel">${c.modes ? `<div class="seg" id="cmode" style="margin-bottom:14px">${c.modes.map(m => `<button data-m="${m[0]}">${m[1]}</button>`).join('')}</div>` : ''}
      ${c.ctl.map(k => `<div class="ctl"><label for="c_${k[0]}">${esc(k[1])}</label><div class="crow"><input type="range" id="r_${k[0]}" min="${k[3]}" max="${k[4]}" step="${k[5]}" value="${k[6]}"><div class="cnum"><input class="inp" id="c_${k[0]}" inputmode="decimal" value="${k[6]}"><span>${esc(k[2])}</span></div></div>
        ${c.pre && c.pre[k[0]] ? `<div class="chips pre">${c.pre[k[0]].map(p => `<button class="chip" data-pre="${k[0]}|${p[1]}">${esc(p[0])}</button>`).join('')}</div>` : ''}</div>`).join('')}
      <div class="cres" id="cres">${'<div class="rc"><span></span><b></b><small></small></div>'.repeat(3)}</div><div id="cex"></div>
      ${c.id === 'taper' ? `<button class="pill" id="cdemo">${I.play} Auto demo</button>` : ''}</div></div>`; };
AFTER.calc = id => { const c = CALCS.find(x => x.id === CALC_ID); const sc = c.scene($('#cst')); const F = { mode: c.modes ? c.modes[0][0] : '', sel: '' };
  const val = () => Object.fromEntries(c.ctl.map(k => { let n = parseFloat(String($('#c_' + k[0]).value).replace(',', '.')); if(!isFinite(n) || n <= 0) n = k[6]; return [k[0], Math.min(k[4] * 5, n)]; }));
  const run = () => { const out = c.run(val(), sc, F); $$('#cres .rc').forEach((el, i) => { const r = out.res[i]; if(!r){ el.hidden = true; return; } $('span', el).textContent = r[0]; tweenTo($('b', el), r[1], r[2]); $('small', el).textContent = r[3] || ''; });
    $('#cex').innerHTML = out.extra || ''; $$('#cex [data-fit]').forEach(b => b.onclick = () => { F.sel = b.dataset.fit; run(); });
    $$('#cmode [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === F.mode)); };
  const halt = () => { F.sel = ''; const dm = $('#cdemo'); if(dm && dm.classList.contains('red')){ dm.classList.remove('red'); dm.lastChild.textContent = ' Auto demo'; } };
  c.ctl.forEach(k => { const r = $('#r_' + k[0]), n = $('#c_' + k[0]);
    r.oninput = () => { halt(); n.value = r.value; run(); }; n.oninput = () => { halt(); const x = parseFloat(n.value); if(isFinite(x)) r.value = x; run(); }; });
  $$('[data-pre]').forEach(b => b.onclick = () => { halt(); const [k, x] = b.dataset.pre.split('|'); $('#c_' + k).value = x; $('#r_' + k).value = x; run(); });
  $$('#cmode [data-m]').forEach(b => b.onclick = () => { F.mode = b.dataset.m; run(); });
  const dm = $('#cdemo'); if(dm) dm.onclick = () => { const going = dm.classList.toggle('red'); sc.demo(going); dm.lastChild.textContent = going ? ' Stop demo' : ' Auto demo'; if(!going) run(); };
  run();
};

/* ================= EXPO MODE (bright attract loop) ================= */
let ATT = null;
function expoSlides(){
  const seen = new Set(), cap = { wire: 6, spark: 2, config: 3, drill: 2, rdrill: 2, grind: 1, cut: 1, turn: 2, mill: 2 };
  const pools = Object.keys(cap).map(id => { const l = lineById(id); return l ? l.series.filter(s => s.img && !seen.has(s.img) && seen.add(s.img)).slice(0, cap[id]).map(s => ({ t: 'm', l, s })) : []; });
  const ms = []; for(let r = 0; pools.some(p => p.length); r++) pools.forEach(p => { if(p.length) ms.push(p.shift()); });
  const out = []; ms.forEach((m, i) => { out.push(m); if(i === 3) out.push({ t: 'taper' }); if(i === 8) out.push({ t: 'service' }); if(i === 13) out.push({ t: 'clients' }); });
  out.push({ t: 'qr' }); return out;
}
function expoSlide(x){
  const info = (kick, h, p, extra = '') => `<div class="info"><div class="kick"><i></i>${kick}</div><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}${extra}</div>`;
  if(x.t === 'm'){ const k = (x.s.k || []).slice(0, 3);
    return `<div class="xs m" data-d="6500" ${x.l.div === 'edm' ? 'data-edm="1"' : ''}><div class="wipe"></div><div class="stage"><div class="disc"></div><div class="ring"></div><img src="${x.s.img}" alt=""><div class="floor"></div></div>
      ${info(esc(x.l.t), esc(x.s.n), esc(x.s.tag), `<div class="kc">${k.map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div>`)}</div>`; }
  if(x.t === 'taper') return `<div class="xs t" data-d="11000"><div class="wipe"></div><div class="tstage"></div>${info('Wire cut · taper cutting', 'Tapers up to 45°', '±3° standard on N-Series and FDK LM, 15°/30° optional — up to 45° optional on Premium PS-7755/7763 and FDK-77160.')}</div>`;
  if(x.t === 'service') return `<div class="xs m sv" data-d="7000"><div class="wipe"></div><div class="stage"><div class="disc"></div><div class="ring"></div><img src="img/mascot.webp" alt=""><div class="floor"></div></div>
    ${info('After-sales service', 'Uptime is the product', esc(K.company.stations), `<div class="kc">${K.company.stats.slice(0, 3).map(s => `<div><b data-cnt="${esc(s[0])}">${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>`)}</div>`;
  if(x.t === 'clients') return `<div class="xs m cl" data-d="7000"><div class="wipe"></div><div class="stage"><div class="disc"></div><img src="img/clients.webp" alt=""></div>${info('Trusted by', 'Our customers', '')}</div>`;
  return `<div class="xs m qr" data-d="8000"><div class="wipe"></div><div class="stage"><div class="disc"></div><div class="ring"></div><div class="qcard"><img src="img/qr-whatsapp.svg" alt="WhatsApp QR code"><span>Scan with your phone camera</span></div></div>
    ${info('Talk to us', 'Chat with Berlin on WhatsApp', `${esc(K.company.phone)} · ${esc(K.company.email)}<br>${esc(K.company.web)}`)}</div>`;
}
function attract(){
  if(ATT) return; const S = expoSlides(), d = document.createElement('div'); d.className = 'attract x2'; ATT = d;
  d.innerHTML = `<div class="xbg"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div><img class="brand" src="img/logo-wordmark.webp" alt=""><div class="touch"><i></i>Touch to explore</div>
    ${S.map(expoSlide).join('')}<canvas class="xsp"></canvas><div class="prog">${S.map(() => '<i><b></b></i>').join('')}</div>`;
  document.body.appendChild(d); if(d.requestFullscreen) d.requestFullscreen().catch(() => {});
  const sl = $$('.xs', d), pr = $$('.prog i', d), cv = $('.xsp', d), ctx = cv.getContext('2d'); let i = -1, T = null, P = [], edm = false, live = true;
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const go = n => { clearTimeout(T); if(i >= 0){ const o = sl[i]; o.classList.remove('on'); o.classList.add('off'); setTimeout(() => o.classList.remove('off'), 1100); pr[i].classList.remove('cur'); pr[i].classList.add('done'); }
    i = n % sl.length; if(i === 0) pr.forEach(p => p.className = ''); const s = sl[i], dur = +s.dataset.d || 6500; s.classList.add('on'); pr[i].style.setProperty('--d', dur + 'ms'); pr[i].classList.add('cur'); edm = !!s.dataset.edm;
    if(s.classList.contains('t') && !s.__sc){ s.__sc = sceneTaper($('.tstage', s), { demo: true, H: 80, max: 30 }); }
    $$('[data-cnt]', s).forEach(b => { const m = b.dataset.cnt.match(/^(\d+)(.*)$/); if(m){ b.__v = 0; tweenTo(b, +m[1], x => Math.round(x) + m[2]); } });
    T = setTimeout(() => go(i + 1), dur); };
  const tick = () => { if(!live) return; ctx.clearRect(0, 0, cv.width, cv.height);
    if(edm && !RM()){ const st = $('.xs.on .stage img', d); if(st){ const r = st.getBoundingClientRect(); if(Math.random() < .55){ const x = r.left + r.width * (.42 + Math.random() * .16), y = r.top + r.height * (.5 + Math.random() * .12); for(let k = 0; k < 5; k++) P.push({ x, y, vx: (Math.random() - .5) * 7, vy: -Math.random() * 7 - 1.5, l: 1 }); } } }
    P = P.filter(p => p.l > 0); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .32; p.l -= .03; ctx.strokeStyle = `rgba(${242},${(90 + p.l * 120) | 0},${(40 + p.l * 40) | 0},${p.l})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8); ctx.stroke(); });
    requestAnimationFrame(tick); };
  go(0); tick();
  const exit = () => { live = false; clearTimeout(T); removeEventListener('resize', fit); d.remove(); ATT = null; if(document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#home'; armIdle(); };
  d.addEventListener('pointerdown', exit, { once: true });
}

I.calc = CICON.calc;

let idleT = null;
function armIdle(){ clearTimeout(idleT); const m = store.get('idle', 3); if(m > 0 && OCC().type === 'expo') idleT = setTimeout(() => { if(!$('.lock') && !$('.viewer') && !$('.sheet') && !$('.cam') && !$('.photov') && !window.VDIRTY && !MEET.get() && !/^#(quote|settings)/.test(location.hash)) attract(); else armIdle(); }, m * 60000); }
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { if(!ATT) armIdle(); }, { passive: true }));

/* =====================================================================
   SALES DESK — team, occasions, meetings, quotations, PDF sharing
   Everything below stays on the device (IndexedDB / localStorage). Prices are never part of the public site.
   ===================================================================== */
const ymd = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const addDays = (n, from) => { const d = from ? new Date(from + 'T00:00') : new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const fmtD = s => s ? new Date(String(s).length === 10 ? s + 'T00:00' : s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const ini = n => ((String(n || '').match(/\b[A-Za-z]/g) || ['?']).slice(0, 2).join('')).toUpperCase();
const HUES = ['#AD1423', '#3D6E99', '#111418', '#1E6B34', '#8A5A00', '#5B3E99'];
const hue = s => HUES[[...String(s || '')].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length];
const av = (m, cls = '') => `<span class="av ${cls}" style="--h:${hue(m && m.name)}">${esc(ini(m && m.name))}</span>`;
const uid36 = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const inr = (n, d = 0) => (isFinite(n) ? +n : 0).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[,\s₹]/g, '')); return isFinite(n) ? n : 0; };
const waNum = p => { let n = String(p || '').replace(/\D/g, ''); if(n.length === 11 && n[0] === '0') n = n.slice(1); if(n.length === 10) n = '91' + n; return n; };
const sheetEl = (html, cls = '', max = 760) => { const d = document.createElement('div'); d.className = 'sheet ' + cls; d.innerHTML = `<div class="in" style="max-width:${max}px"><div class="grab"></div>${html}</div>`; d.addEventListener('click', e => { if(e.target === d) d.remove(); }); document.body.appendChild(d); return d; };
const safeName = s => String(s || '').replace(/[·•|]/g, '-').replace(/&/g, 'and').replace(/[\/\\:*?"<>#%'’]/g, '-').replace(/\s*-\s*-+\s*/g, ' - ').replace(/\s+/g, ' ').trim().replace(/[.\s-]+$/, '');

/* ---------- Indian states (for GST: CGST+SGST inside Maharashtra, IGST outside) ---------- */
const STATES = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'];
const STATE_OF = (() => { const m = {}; Object.entries({
  'Maharashtra': 'Navi Mumbai,Chhatrapati Sambhajinagar,Pimpri Chinchwad,Pimpri,Chinchwad,Bhosari,Chakan,Talegaon,Ranjangaon,Hinjewadi,Pune,Mumbai,Thane,Vasai,Bhiwandi,Palghar,Nashik,Sinnar,Aurangabad,Nagpur,Kolhapur,Satara,Sangli,Ahmednagar,Jalgaon,Solapur',
  'Gujarat': 'Ahmedabad,Vadodara,Baroda,Surat,Rajkot,Jamnagar,Bhavnagar,Vapi,Ankleshwar,Bharuch,Morbi,Gandhinagar,Mehsana,Sanand,Halol',
  'Delhi': 'Delhi,New Delhi', 'Chandigarh': 'Chandigarh', 'Bihar': 'Patna', 'Assam': 'Guwahati', 'Goa': 'Goa,Margao,Panaji',
  'Uttar Pradesh': 'Greater Noida,Noida,Ghaziabad,Lucknow,Kanpur,Agra,Aligarh,Meerut,Moradabad,Bareilly,Varanasi,Prayagraj,Allahabad,Gorakhpur',
  'Haryana': 'Gurgaon,Gurugram,Faridabad,Manesar,Sonipat,Bahadurgarh,Rewari,Dharuhera,Bawal,Panchkula,Ambala,Yamunanagar,Karnal,Panipat,Rohtak,Hisar',
  'Punjab': 'Ludhiana,Jalandhar,Amritsar,Mohali', 'Rajasthan': 'Jaipur,Jodhpur,Udaipur,Kota,Bhiwadi,Neemrana,Alwar,Ajmer,Bhilwara',
  'Madhya Pradesh': 'Indore,Pithampur,Bhopal,Jabalpur,Gwalior,Dewas', 'Chhattisgarh': 'Raipur,Bhilai,Durg,Bilaspur', 'Uttarakhand': 'Rudrapur,Haridwar,Dehradun',
  'West Bengal': 'Kolkata,Howrah,Durgapur,Asansol,Siliguri,Haldia', 'Jharkhand': 'Jamshedpur,Ranchi,Dhanbad,Bokaro', 'Odisha': 'Bhubaneswar,Cuttack,Rourkela',
  'Telangana': 'Hyderabad,Secunderabad', 'Andhra Pradesh': 'Visakhapatnam,Vizag,Vijayawada,Guntur,Nellore,Tirupati,Kakinada',
  'Karnataka': 'Bengaluru,Bangalore,Mysuru,Mysore,Tumakuru,Belagavi,Belgaum,Hubballi,Hubli,Dharwad,Mangaluru,Mangalore',
  'Tamil Nadu': 'Hosur,Chennai,Coimbatore,Tiruppur,Madurai,Trichy,Tiruchirappalli,Salem,Erode,Sriperumbudur,Oragadam,Ambattur',
  'Kerala': 'Kochi,Cochin,Thiruvananthapuram,Trivandrum,Kozhikode,Calicut,Thrissur,Palakkad',
  'Dadra and Nagar Haveli and Daman and Diu': 'Silvassa,Daman', 'Himachal Pradesh': 'Baddi,Parwanoo', 'Jammu and Kashmir': 'Jammu,Srinagar'
}).forEach(([st, cs]) => cs.split(',').forEach(c => m[c.toLowerCase()] = st)); return m; })();
const stateOf = city => { const c = String(city || '').toLowerCase().trim(); if(!c) return ''; if(STATE_OF[c]) return STATE_OF[c]; const hit = Object.keys(STATE_OF).find(k => new RegExp('\\b' + k + '\\b').test(c)); return hit ? STATE_OF[hit] : ''; };

/* ================= TEAM (several salespeople, one kit) ================= */
const TEAM = {
  list(){ let t = store.get('team', null);
    if(!t){ t = (K.team || []).filter(m => m && m.name).map((m, i) => Object.assign({ id: 'u-' + slug(m.name), role: i ? 'sales' : 'admin' }, m));
      const me = store.get('me', {}); if(me.name && !t.some(m => norm(m.name) === norm(me.name))) t.unshift({ id: uid36(), name: me.name, phone: me.phone || '', role: t.length ? 'sales' : 'admin' });
      if(t.length) store.set('team', t); }
    return t; },
  save(t){ store.set('team', t); paintMe(); },
  get(id){ return TEAM.list().find(m => m.id === id) || null; },
  cur(){ return TEAM.get(store.get('uid', '')); },
  isAdmin(){ const t = TEAM.list(); if(!t.some(m => m.role === 'admin')) return true; const c = TEAM.cur(); return !!(c && c.role === 'admin'); }
};
const ME = () => TEAM.cur() || (() => { const me = store.get('me', {}); return { id: '', name: me.name || '', phone: me.phone || '' }; })();
const memberHash = (m, pin) => sha('member:' + m.id + ':' + pin);
function paintMe(){ const m = ME(); $$('[data-me]').forEach(b => { b.innerHTML = m.name ? av(m) : `<span class="av" style="--h:#5A6068">${I.user}</span>`; b.title = m.name ? m.name + ' · profile & settings' : 'Profile & settings'; }); }

/* ================= THEMES — Classic · Carbon · Showroom, remembered per salesperson ================= */
const THEMES = [['classic', 'Classic', 'Light grid, Berlin red'], ['carbon', 'Carbon', 'Dark cockpit, racing-red glow'], ['showroom', 'Showroom', 'Studio white, glass panels']];
const THEME_BG = { classic: '#F4F4F2', carbon: '#0B0C0E', showroom: '#E8EAED' };
const themeNow = () => { const t = store.get('themes', {}), v = t[store.get('uid', '')] || t._ || 'classic'; return THEMES.some(x => x[0] === v) ? v : 'classic'; };
function applyTheme(){ const t = themeNow(); document.documentElement.dataset.theme = t; const m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = THEME_BG[t]; $$('[data-theme-set]').forEach(b => b.classList.toggle('on', b.dataset.themeSet === t)); }
function setTheme(id){ const t = store.get('themes', {}), u = store.get('uid', ''); if(u) t[u] = id; t._ = id; store.set('themes', t); document.documentElement.classList.add('tswitch'); applyTheme(); setTimeout(() => document.documentElement.classList.remove('tswitch'), 450); }
const themeCards = (cls = '') => `<div class="thm ${cls}">${THEMES.map(x => `<button type="button" class="thc ${themeNow() === x[0] ? 'on' : ''}" data-theme-set="${x[0]}" aria-label="${x[1]} look"><span class="tsw tsw-${x[0]}"><i></i><i></i><i></i></span><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>`;

function whoPick(cancelable){
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'lock who'; let pinFor = null, v = '';
    const finish = m => { if(m){ store.set('uid', m.id); sessionStorage.setItem('kit.who', '1'); applyTheme(); } d.remove(); document.removeEventListener('keydown', kd); paintMe(); if(m && cancelable) route(); res(m); };
    const side = `<div class="r"><div class="disp">Who’s<br>selling<br>today?</div></div>`;
    const paint = () => { const t = TEAM.list(), cur = TEAM.cur();
      if(!t.length){
        d.innerHTML = `<div class="l"><img src="img/logo-wordmark.webp" alt="Berlin Machineries" style="height:50px"><div class="wbox"><div class="mono">First time on this device</div><h2 class="disp">Your profile</h2>
          <p>Your name and number go on the messages, catalogues and quotations you send. Add the rest of the team later in Settings → Team.</p>
          <form id="wF" class="vform" style="grid-template-columns:1fr 1fr"><label class="wide">Your name *<input class="inp" name="name" autocomplete="name"></label><label>Designation<input class="inp" name="desig" placeholder="e.g. Sales Manager"></label><label>Region<input class="inp" name="region" placeholder="e.g. Pune"></label>
            <label>Mobile<input class="inp" name="phone" inputmode="tel"></label><label>E-mail<input class="inp" name="email" inputmode="email" autocapitalize="off"></label>
            <div class="wide btnrow" style="margin:4px 0 0"><button class="pill red big" type="submit">Continue ${I.r}</button></div></form>
          <p class="mono" style="text-transform:none;letter-spacing:0">You become the kit’s admin on this device: team, price book and quotation terms.</p></div></div>${side}`;
        $('#wF', d).onsubmit = e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); if(!f.name.trim()){ toast('Add your name'); return; }
          const m = { id: uid36(), name: f.name.trim(), desig: f.desig.trim(), region: f.region.trim(), phone: f.phone.trim(), email: f.email.trim().toLowerCase(), code: ini(f.name), role: 'admin' }; TEAM.save([m]); finish(m); };
        setTimeout(() => { const i = $('#wF input', d); if(i) i.focus(); }, 300); return; }
      if(pinFor){ d.innerHTML = `<div class="l">${av(pinFor, 'xl')}<div class="mono">${esc(pinFor.name)} · personal PIN</div><div class="dots">${'<i></i>'.repeat(pinFor.pinLen || 4)}</div>
          <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '‹', 0, '⌫'].map(n => `<button data-k="${n}">${n}</button>`).join('')}</div><div class="mono">‹ back to the team</div></div>${side}`; return; }
      d.innerHTML = `<div class="l"><img src="img/logo-wordmark.webp" alt="Berlin Machineries" style="height:46px"><div class="wbox"><div class="mono">Berlin Sales Kit · ${t.length} in the team</div><h2 class="disp">Choose your profile</h2>
        <div class="wgrid">${t.map(m => `<button class="wcard ${cur && cur.id === m.id ? 'on' : ''}" data-m="${m.id}">${av(m, 'lg')}<b>${esc(m.name)}</b><small>${esc([m.desig, m.region].filter(Boolean).join(' · ') || (m.role === 'admin' ? 'Admin' : 'Sales'))}</small>${m.pin ? `<i class="lk">${I.lock}</i>` : ''}</button>`).join('')}</div>
        ${cancelable ? '<div class="btnrow"><button class="pill" data-x>Cancel</button></div>' : ''}</div></div>${side}`;
    };
    const key = async k => { if(!pinFor) return; const n = pinFor.pinLen || 4;
      if(k === '‹'){ pinFor = null; v = ''; paint(); return; } if(k === '⌫'){ v = v.slice(0, -1); } else if(v.length < n) v += k;
      $$('.dots i', d).forEach((i, x) => i.classList.toggle('f', x < v.length));
      if(v.length === n){ const ok = (await memberHash(pinFor, v)) === pinFor.pin; if(ok) finish(pinFor); else { $('.dots', d).classList.add('err'); setTimeout(() => { v = ''; $$('.dots i', d).forEach(i => i.classList.remove('f')); $('.dots', d).classList.remove('err'); }, 450); } } };
    d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ finish(null); return; }
      const c = e.target.closest('[data-m]'); if(c){ const m = TEAM.get(c.dataset.m); if(!m) return; if(m.pin && !(cancelable === 'free')){ pinFor = m; v = ''; paint(); } else finish(m); return; }
      const k = e.target.closest('[data-k]'); if(k) key(k.dataset.k); });
    const kd = e => { if(!pinFor) return; if(/^\d$/.test(e.key)) key(e.key); if(e.key === 'Backspace') key('⌫'); if(e.key === 'Escape') key('‹'); };
    document.addEventListener('keydown', kd);
    paint(); document.body.appendChild(d);
  });
}
async function ensureWho(){ const t = TEAM.list();
  if(!t.length || !TEAM.cur() || (store.get('shared', false) && sessionStorage.getItem('kit.who') !== '1')) await whoPick(false); paintMe(); }
function meMenu(){ const m = ME(), adm = TEAM.isAdmin(), o = OCC();
  const d = sheetEl(`<div class="mecard">${av(m, 'xl')}<div><h2 class="disp" style="font-size:28px;margin:0">${esc(m.name || 'Not set')}</h2><div style="color:var(--steel);font-weight:600">${esc([m.desig, m.region].filter(Boolean).join(' · ') || (m.role === 'admin' ? 'Admin' : 'Sales team'))}</div><div class="mono" style="margin-top:4px;text-transform:none;letter-spacing:0">${esc([m.phone, m.email].filter(Boolean).join(' · '))}</div></div></div>
    <button class="occbar" data-a="occ"><span class="mono">Now</span><b>${esc(mtName(o.type))}${o.name ? ' · ' + esc(o.name) : ''}</b><span class="red">Change ${I.r}</span></button>
    <div class="flbl">Look</div>${themeCards('sm')}
    <div class="mlist">${[['desk', I.brief, 'Sales desk', 'Follow-ups, customers and quotations'], ['quote', I.quote, 'New quotation', 'Pick a machine, add the price, send the PDF'], ['who', I.users, 'Switch user', TEAM.list().length > 1 ? 'Hand the kit to a colleague' : 'Add colleagues in Settings → Team'], ['settings', I.gear, 'Settings', adm ? 'Team, price book, quotation terms, Bitrix24' : 'This device, offline, PIN'], ['lock', I.lock, 'Lock the kit', 'Ask for the team PIN again']]
      .map(x => `<button data-a="${x[0]}">${x[1]}<span><b>${x[2]}</b><small>${x[3]}</small></span>${I.r}</button>`).join('')}</div>`, '', 560);
  d.addEventListener('click', async e => { const a = e.target.closest('[data-a]'); if(!a) return; d.remove(); const k = a.dataset.a;
    if(k === 'desk') location.hash = '#desk'; if(k === 'settings') location.hash = '#settings'; if(k === 'quote') newQuote({});
    if(k === 'occ') occSheet(); if(k === 'who') whoPick(true);
    if(k === 'lock'){ sessionStorage.removeItem('kit.ok'); sessionStorage.removeItem('kit.who'); await lockScreen(); await ensureWho(); route(); } });
}

/* ================= OCCASIONS (expo, customer visit, office meeting, call) ================= */
const MT = [['visit', 'Customer visit'], ['office', 'At our office'], ['expo', 'Exhibition'], ['video', 'Video call'], ['call', 'Phone call']];
const mtName = k => (MT.find(x => x[0] === k) || MT[0])[1];
const OCC = () => { const o = store.get('occ', null); if(o) return o; const ev = store.get('event', ''); return { type: ev ? 'expo' : 'visit', name: ev }; };
const occLabel = v => v.mtype === 'expo' || (!v.mtype && v.event) ? (v.event || 'Exhibition') : mtName(v.mtype) + (v.event ? ' · ' + v.event : '');
function occSheet(){
  const o = OCC(), recent = [...new Set(VS.map(v => v.event).filter(Boolean))].slice(0, 8);
  const ph = { expo: 'e.g. IMTEX 2027 · Bengaluru · Hall 3', visit: 'Optional — e.g. Bhosari MIDC visits', office: 'Optional — e.g. Pimpri office', video: 'Optional', call: 'Optional' };
  const d = sheetEl(`<h2 class="disp" style="font-size:30px;margin:0 0 6px">What are you doing now?</h2><p style="color:var(--steel);margin:0 0 14px">Every customer you save is tagged with this, and it goes to Bitrix24 with the enquiry. Exhibition mode also turns on the idle showcase loop.</p>
    <div class="seg" id="ocT">${MT.map(x => `<button data-v="${x[0]}" class="${o.type === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
    <label class="flbl" style="display:block">Name <span id="ocH" style="font-weight:500">${o.type === 'expo' ? '(the exhibition)' : '(optional)'}</span></label><input class="inp" id="ocN" style="width:100%" placeholder="${esc(ph[o.type])}" value="${esc(o.name || '')}">
    ${recent.length ? `<div class="chips" style="margin-top:12px">${recent.map(e => `<button class="chip" data-e="${esc(e)}">${esc(e)}</button>`).join('')}</div>` : ''}
    <div class="btnrow"><button class="pill red" id="ocS">Save</button></div>`, '', 640);
  let t = o.type;
  d.addEventListener('click', e => { const b = e.target.closest('#ocT [data-v]'); if(b){ t = b.dataset.v; $$('#ocT button', d).forEach(x => x.classList.toggle('on', x === b)); $('#ocN', d).placeholder = ph[t]; $('#ocH', d).textContent = t === 'expo' ? '(the exhibition)' : '(optional)'; }
    const c = e.target.closest('[data-e]'); if(c) $('#ocN', d).value = c.dataset.e;
    if(e.target.closest('#ocS')){ const n = $('#ocN', d).value.trim(); if(t === 'expo' && !n){ toast('Add the exhibition name'); return; } store.set('occ', { type: t, name: n }); store.set('event', t === 'expo' ? n : ''); d.remove(); VF = 'cur'; route(); armIdle(); toast(mtName(t) + (n ? ' · ' + n : '')); } });
}

/* ================= MESSAGES (formal, editable templates) ================= */
const MSGS = () => { const o = store.get('tpl', {}); return K.messages.map(m => Object.assign({}, m, { text: o[m.id] || m.text, edited: !!o[m.id] })); };
function signature(m){ m = m || ME(); return [m.name, m.desig, 'Berlin Machineries Pvt. Ltd., Pune', [m.phone || K.company.phone, m.email || K.company.email].filter(Boolean).join(' | '), K.company.web].filter(Boolean).join('\n'); }
function whenPhrase(v){ const t = (v && v.mtype) || (v && v.event ? 'expo' : OCC().type), same = !v || !v.at || ymd(new Date(v.at)) === ymd();
  if(t === 'expo'){ const ev = (v && v.event) || OCC().name; return ev ? 'at ' + ev : 'at the exhibition'; }
  if(!same) return 'during our recent meeting';
  return { visit: 'during our meeting today', office: 'during your visit to our office today', video: 'on our video call today', call: 'on our call today' }[t] || 'today'; }
const interestOf = v => { const l = ((v && v.int) || []).map(i => (lineById(i) || {}).t).filter(Boolean); return l.length ? ' for ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]) : ''; };
const fillMsg = (t, vars) => String(t).replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : '').replace(/\n{3,}/g, '\n\n').trim();
const custOf = id => id ? VS.find(v => v.id === id) || null : null;

/* ================= SEND SHEET — real PDFs on WhatsApp, with a formal message ================= */
function sendSheet(o){
  // o: { title, kind: 'cat'|'quote'|'msg', files: [{ name, size, make }], extra: [{ name, size, make, label, on }], cust, vars, tpl, onSent }
  const cust = Object.assign({}, o.cust || {}), me = ME(); let tplId = o.tpl, msgEdited = false;
  const tpls = MSGS().filter(m => m.kind === o.kind);
  if(!tplId || !tpls.some(t => t.id === tplId)) tplId = (tpls[0] || {}).id;
  const vars = () => Object.assign({ name: cust.name || 'Sir/Madam', company: cust.company || '', when: whenPhrase(cust.at ? cust : null), interest: interestOf(cust), signature: signature(me), me: me.name || '' }, o.vars || {});
  const files = (o.files || []).map(f => ({ f, st: 'wait' })), extra = (o.extra || []).map(f => ({ f, st: 'off', on: !!f.on }));
  const active = () => files.concat(extra.filter(x => x.on));
  const d = sheetEl(`<div class="shd"><div><h2 class="disp" style="font-size:30px;margin:0">${esc(o.title || 'Send to customer')}</h2><p class="mono" style="text-transform:none;letter-spacing:0;margin:4px 0 0">${esc(cust.company || cust.name || 'Choose who it goes to')}</p></div><button class="icon" data-x>${I.x}</button></div>
    <div class="sgrid"><div>
      <label class="flbl" style="display:block;margin-top:6px">Customer WhatsApp number</label><div class="sto"><input class="inp" id="sTo" inputmode="tel" placeholder="98xxx xxxxx — or choose in WhatsApp" value="${esc(cust.phone || '')}"><button class="pill" id="sPick">${I.users} ${cust.id ? 'Change' : 'Customer'}</button></div>
      ${tpls.length > 1 ? `<div class="flbl">Message</div><div class="chips" id="sTp">${tpls.map(t => `<button class="chip ${t.id === tplId ? 'on' : ''}" data-t="${t.id}">${esc(t.name)}</button>`).join('')}</div>` : '<div class="flbl">Message</div>'}
      <textarea class="inp msg" id="sTx" rows="12" style="width:100%;margin-top:8px"></textarea>
      <p class="cnote">*Bold* shows in bold on WhatsApp. Edit freely — standard texts are set by your admin in Settings → Messages.</p></div>
    <div><div class="flbl" style="margin-top:6px">${o.kind === 'msg' ? 'No attachment' : 'Attachments'}</div><div class="sfiles" id="sF"></div>
      ${extra.length ? `<div class="flbl">Also attach</div><div class="chips" id="sEx">${extra.map((x, i) => `<button class="chip ${x.on ? 'on' : ''}" data-ex="${i}">${esc(x.f.label || x.f.name)}</button>`).join('')}</div>` : ''}
      <div class="wsteps">
        <div class="wst"><i>1</i><div><b>Message</b><small>Opens ${esc(cust.name ? cust.name.split(' ')[0] + '’s' : 'the')} WhatsApp chat with the message ready — press send.</small></div><button class="pill wa" id="sMsg">${I.wa} Open chat</button></div>
        ${o.kind === 'msg' ? '' : `<div class="wst"><i>2</i><div><b>PDF${active().length > 1 ? 's' : ''}</b><small>Choose WhatsApp → the same chat. ${navigator.canShare ? 'They arrive as documents.' : 'On this computer the PDFs download — drag them into WhatsApp Web.'}</small></div><button class="pill wa" id="sPdf" disabled>${I.share} Send PDF${active().length > 1 ? 's' : ''}</button></div>`}
      </div>
      <div class="btnrow" style="margin-top:12px">${o.kind === 'msg' ? '' : `<button class="pill" id="sAll">${I.share} PDF + message together</button><button class="pill" id="sDl">${I.dl} Download</button>`}<button class="pill" id="sMail">${I.mail} E-mail</button><button class="pill" id="sCp">${I.copy} Copy message</button></div>
    </div></div>`, 'send', 1040);
  const tx = $('#sTx', d), msg = () => tx.value;
  const setTpl = () => { const t = tpls.find(x => x.id === tplId); tx.value = t ? fillMsg(t.text, vars()) : fillMsg((o.vars && o.vars.text) || '', vars()); };
  setTpl(); tx.oninput = () => { msgEdited = true; };
  const paintF = () => { const box = $('#sF', d); if(!box) return; const a = active();
    box.innerHTML = o.kind === 'msg' ? '<p class="cnote" style="margin:0">Text only.</p>' : a.map(x => `<div class="sfile ${x.st}"><span class="pdf">PDF</span><div><b>${esc(x.f.name)}</b><small>${x.st === 'ok' ? (x.blob ? (x.blob.size / 1048576).toFixed(1) + ' MB · ready' : 'ready') : x.st === 'err' ? esc(x.err || 'Could not prepare') : x.f.size ? x.f.size + ' MB · preparing…' : 'Preparing…'}</small></div>${x.st === 'ok' ? `<span class="okc">${I.check}</span>` : x.st === 'err' ? '<span class="red">!</span>' : '<span class="spin"></span>'}</div>`).join('');
    const ready = a.length && a.every(x => x.st === 'ok'), bp = $('#sPdf', d); if(bp){ bp.disabled = !ready; bp.lastChild.textContent = ready ? ` Send PDF${a.length > 1 ? 's' : ''}` : ' Preparing…'; } };
  const prep = x => { if(x.st === 'ok' || x.st === 'busy') return; x.st = 'busy'; paintF(); Promise.resolve().then(() => x.f.make()).then(b => { x.blob = b; x.st = 'ok'; }).catch(e => { x.st = 'err'; x.err = navigator.onLine ? (e.message || 'Could not prepare') : 'Offline and not saved on this device'; }).then(paintF); };
  files.forEach(prep); paintF();
  const fileObjs = () => active().filter(x => x.blob).map(x => new File([x.blob], x.f.name, { type: 'application/pdf' }));
  let logged = {};
  const sent = how => { if(logged[how]) return; logged[how] = 1; if(o.onSent) o.onSent(how, { to: $('#sTo', d).value, files: active().map(x => x.f.name), tpl: tplId, cust }); };
  const download = () => { fileObjs().forEach((f, i) => setTimeout(() => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); }, i * 350)); };
  d.addEventListener('click', async e => {
    if(e.target.closest('[data-x]')){ d.remove(); return; }
    if(e.target.closest('#sPick')){ custPick(v => { Object.keys(cust).forEach(k => delete cust[k]); Object.assign(cust, v); $('#sTo', d).value = v.phone || ''; $('.shd .mono', d).textContent = v.company || v.name; if(!msgEdited) setTpl(); $('#sPick', d).lastChild.textContent = ' Change'; }); return; }
    const t = e.target.closest('[data-t]'); if(t){ if(msgEdited && !confirmSwap(t)) return; tplId = t.dataset.t; msgEdited = false; $$('#sTp .chip', d).forEach(c => c.classList.toggle('on', c === t)); setTpl(); return; }
    const ex = e.target.closest('[data-ex]'); if(ex){ const x = extra[+ex.dataset.ex]; x.on = !x.on; ex.classList.toggle('on', x.on); if(x.on) prep(x); paintF(); const bp = $('#sPdf', d); if(bp) $('b', bp.closest('.wst')).textContent = active().length > 1 ? 'PDFs' : 'PDF'; return; }
    if(e.target.closest('#sMsg')){ const n = waNum($('#sTo', d).value); window.open(`https://wa.me/${n}?text=${encodeURIComponent(msg())}`, '_blank'); sent('whatsapp'); return; }
    if(e.target.closest('#sPdf')){ const fs = fileObjs(); if(!fs.length) return;
      if(navigator.canShare && navigator.canShare({ files: fs })){ try{ await navigator.share({ files: fs, title: o.title || 'Berlin Machineries' }); sent('whatsapp-pdf'); }catch(er){ if(er.name !== 'AbortError') toast('Sharing did not work — try Download'); } }
      else { download(); sent('download'); toast('PDF downloaded — attach it in the WhatsApp chat'); } return; }
    if(e.target.closest('#sAll') || e.target.closest('#sMail')){ const fs = fileObjs(), mail = !!e.target.closest('#sMail');
      if(mail && (!fs.length || !(navigator.canShare && navigator.canShare({ files: fs })))){ location.href = `mailto:${encodeURIComponent(cust.email || '')}?subject=${encodeURIComponent(o.subject || o.title || 'Berlin Machineries')}&body=${encodeURIComponent(msg().replace(/\*/g, ''))}`; if(fs.length){ download(); toast('Attach the downloaded PDF to the e-mail'); } sent('email'); return; }
      const data = { title: o.subject || o.title, text: mail ? msg().replace(/\*/g, '') : msg() }; if(fs.length) data.files = fs;
      try{ await navigator.share(data); sent(mail ? 'email' : 'share'); }catch(er){ if(er.name !== 'AbortError'){ if(fs.length){ download(); toast('Downloaded — share sheet not available here'); } else toast('Sharing is not available here'); } } return; }
    if(e.target.closest('#sDl')){ if(!fileObjs().length){ toast('Still preparing…'); return; } download(); sent('download'); return; }
    if(e.target.closest('#sCp')){ try{ await navigator.clipboard.writeText(msg()); toast('Message copied'); }catch(er){ tx.select(); toast('Select and copy the text'); } }
  });
  function confirmSwap(t){ if(t.dataset.armed) return true; t.dataset.armed = 1; toast('Tap again to replace your edited text'); setTimeout(() => delete t.dataset.armed, 2500); return false; }
  return d;
}

/* ---------- catalogues as PDF files ---------- */
const catFileName = id => { const c = catById(id); return safeName(c.div === 'ctrl' ? `Berlin - ${c.t}` : `Berlin Machineries - ${c.t} - Catalogue 2026`) + '.pdf'; };
const catFile = id => ({ name: catFileName(id), size: (IDX[id] || {}).mb || '', label: catById(id).t, make: () => fetch(pdfUrl(id)).then(r => { if(!r.ok) throw new Error('Could not download the catalogue'); return r.blob(); }) });
function shareCats(ids, cust, o = {}){
  ids = [...new Set(ids)].filter(catById); if(!ids.length) ids = [K.catalogues[0].id];
  cust = cust || meetCust() || {};
  const items = ids.map(id => `• ${catById(id).t}${o.page && ids.length === 1 ? ` — please see page ${o.page}` : ''}`).join('\n');
  sendSheet({ title: ids.length > 1 ? `Send ${ids.length} catalogues` : 'Send catalogue', kind: 'cat', cust, files: ids.map(catFile), tpl: cust.mtype === 'expo' || (!cust.mtype && OCC().type === 'expo') ? 'catexpo' : 'cat',
    subject: 'Berlin Machineries — product catalogue' + (ids.length > 1 ? 's' : ''), vars: { catalogues: ids.length > 1 ? 'product catalogues' : 'product catalogue', items },
    onSent: (how, inf) => { const cu = inf.cust || {}; if(cu.id) logAct(cu.id, 'cat', `Catalogue${ids.length > 1 ? 's' : ''} sent (${how === 'whatsapp' || how === 'whatsapp-pdf' ? 'WhatsApp' : how}): ${ids.map(i => catById(i).t).join(', ')}`); } });
}
function shareMsg(cust, tpl){ sendSheet({ title: 'Message the customer', kind: 'msg', cust: cust || {}, tpl, onSent: (how, inf) => { const cu = inf.cust || {}; if(cu.id) logAct(cu.id, 'msg', 'WhatsApp message: ' + ((MSGS().find(m => m.id === tpl) || {}).name || 'message')); } }); }
async function logAct(cid, t, dsc){ if(!cid) return; await loadVS(); const v = VS.find(x => x.id === cid); if(!v) return; const me = ME();
  v.log = v.log || []; v.log.unshift({ at: new Date().toISOString(), t, d: dsc, by: me.name || '' }); if(v.log.length > 100) v.log.length = 100; await saveV(v); }

/* ================= MEETING MODE — the kit notes what you show, then wraps up the meeting ================= */
const MEET = { get: () => store.get('meet', null), set: m => { store.set('meet', m); paintMeet(); } };
const meetCust = () => { const m = MEET.get(); if(!m) return null; return custOf(m.cid) || (m.who ? { name: m.who, company: m.co || '', phone: m.phone || '', mtype: m.mtype } : null); };
function meetTrack(kind, key){ const m = MEET.get(); if(!m || !key) return; m[kind] = m[kind] || []; if(!m[kind].includes(key)){ m[kind].push(key); store.set('meet', m); paintMeet(); } }
async function meetStart(v){ await loadVS();
  if(v){ MEET.set({ id: uid36(), t0: Date.now(), cid: v.id, who: v.name, co: v.company || '', phone: v.phone || '', mtype: OCC().type === 'expo' ? 'expo' : (v.mtype && v.mtype !== 'expo' ? v.mtype : OCC().type), lines: [], series: [], cats: [] }); toast('Meeting started — show anything; the kit notes it'); return; }
  const recent = VS.slice(0, 40); let q = '', mt = OCC().type;
  const d = sheetEl(`<h2 class="disp" style="font-size:30px;margin:0 0 4px">Start a meeting</h2><p style="color:var(--steel);margin:0 0 12px">Pick the customer, or start now and add the visiting card at the end. While the meeting runs, the kit notes which machines and catalogues you show.</p>
    <div class="seg" id="mT">${MT.map(x => `<button data-v="${x[0]}" class="${mt === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
    <div class="inpw" style="margin:14px 0 10px">${I.search}<input class="inp" id="mQ" placeholder="Search customers by name, company, city"></div><div class="mpick" id="mL"></div>
    <div class="btnrow"><button class="pill red big" id="mNew">${I.meet} Start without a customer</button></div>`, '', 720);
  const paint = () => { const qq = norm(q).trim(), list = recent.concat(qq ? VS.slice(40) : []).filter(v => !qq || norm([v.name, v.company, v.city, v.phone].join(' ')).includes(qq)).slice(0, 12);
    $('#mL', d).innerHTML = list.map(v => `<button class="vrow" data-c="${v.id}">${av(v)}<div><b>${esc(v.name)}</b>${v.company ? ` · ${esc(v.company)}` : ''}<small>${esc([v.city, v.stage, occLabel(v)].filter(Boolean).join(' · '))}</small></div>${I.r}</button>`).join('') || '<p class="note">No saved customers match. Start without one and add the card at the end.</p>'; };
  paint(); $('#mQ', d).oninput = e => { q = e.target.value; paint(); };
  d.addEventListener('click', e => { const b = e.target.closest('#mT [data-v]'); if(b){ mt = b.dataset.v; $$('#mT button', d).forEach(x => x.classList.toggle('on', x === b)); return; }
    const c = e.target.closest('[data-c]'); if(c){ const v = VS.find(x => x.id === c.dataset.c); d.remove(); MEET.set({ id: uid36(), t0: Date.now(), cid: v.id, who: v.name, co: v.company || '', phone: v.phone || '', mtype: mt, lines: [], series: [], cats: [] }); toast('Meeting with ' + v.name + ' started'); return; }
    if(e.target.closest('#mNew')){ d.remove(); MEET.set({ id: uid36(), t0: Date.now(), cid: '', who: '', mtype: mt, lines: [], series: [], cats: [] }); toast('Meeting started — the kit notes what you show'); } });
}
function paintMeet(){ const m = MEET.get(); let b = $('#mbar');
  $$('[data-meetbtn]').forEach(x => { x.classList.toggle('live', !!m); const s = x.querySelector('span'); if(s) s.textContent = m ? 'In meeting' : 'Meeting'; });
  if(!m){ if(b) b.remove(); document.body.classList.remove('meeting'); return; }
  if(!b){ b = document.createElement('div'); b.id = 'mbar'; b.className = 'mbar'; document.body.appendChild(b);
    b.addEventListener('click', e => { const a = e.target.closest('[data-mb]'); if(!a) return; const k = a.dataset.mb, mm = MEET.get(); if(!mm) return;
      if(k === 'send'){ const ids = catsFor(mm.lines).concat(mm.cats || []); shareCats(ids.length ? ids : [K.catalogues[0].id], meetCust()); }
      if(k === 'quote') newQuote({ cid: mm.cid, cust: custOf(mm.cid) ? null : { name: mm.who || '', company: mm.co || '', phone: mm.phone || '' } });
      if(k === 'end') meetEnd(); }); }
  document.body.classList.add('meeting');
  const mins = Math.max(0, Math.round((Date.now() - m.t0) / 60000)), n = (m.lines || []).length;
  b.innerHTML = `<i class="dot"></i><div class="mt"><b>${esc(m.who ? m.who + (m.co ? ' · ' + m.co : '') : 'Meeting in progress')}</b><small>${esc(mtName(m.mtype))} · ${mins} min${n ? ` · ${n} line${n > 1 ? 's' : ''} shown` : ''}</small></div>
    <button data-mb="send" title="Send catalogues">${I.wa}<span>Send</span></button><button data-mb="quote" title="Make a quotation">${I.quote}<span>Quote</span></button><button data-mb="end" class="end">End</button>`;
}
setInterval(() => { if(MEET.get()) paintMeet(); }, 30000);
function meetEnd(){ const m = MEET.get(); if(!m) return; const v = custOf(m.cid), mins = Math.max(1, Math.round((Date.now() - m.t0) / 60000));
  const lines = [...new Set((m.lines || []).concat((m.series || []).map(s => s.split('|')[0])))].filter(lineById);
  const ser = (m.series || []).map(s => { const [l, i] = s.split('|'), L = lineById(l); return L && L.series[+i] ? L.series[+i].n : null; }).filter(Boolean);
  const int = new Set(lines.length ? lines : (v ? v.int || [] : [])), tags = new Set(); let stage = v ? v.stage || '' : '', when = v ? v.when || '' : '', follow = addDays(3);
  const d = sheetEl(`<div class="shd"><div><div class="mono">${esc(mtName(m.mtype))} · ${mins} min</div><h2 class="disp" style="font-size:30px;margin:4px 0 0">Wrap up${m.who ? ' · ' + esc(m.who) : ''}</h2></div><button class="icon" data-x>${I.x}</button></div>
    ${ser.length || (m.cats || []).length ? `<div class="box" style="margin:12px 0;padding:16px"><b>Shown in this meeting</b><div class="chips" style="margin-top:8px">${ser.map(s => `<span class="chip">${esc(s)}</span>`).join('')}${(m.cats || []).map(c => `<span class="chip">${I.book} ${esc(catById(c).t)}</span>`).join('')}</div></div>` : ''}
    <div class="flbl">Interested in</div><div class="chips">${LINES_SHORT().map(x => `<button type="button" class="chip${int.has(x[0]) ? ' on' : ''}" data-int="${x[0]}">${esc(x[1])}</button>`).join('')}</div>
    <div class="two"><div><div class="flbl">Lead</div><div class="seg" data-seg="stage">${STAGES.map(s => `<button type="button" class="${stage === s ? 'on' : ''} s-${s.toLowerCase()}" data-v="${s}">${s}</button>`).join('')}</div></div>
      <div><div class="flbl">Buying timeline</div><div class="seg" data-seg="when">${WHEN.map(s => `<button type="button" class="${when === s ? 'on' : ''}" data-v="${s}">${s}</button>`).join('')}</div></div></div>
    <div class="flbl">Next step</div><div class="chips">${NEXT.map(t => `<button type="button" class="chip" data-tag="${t}">${t}</button>`).join('')}</div>
    <div class="flbl">Follow up on</div><div class="fu"><input class="inp" type="date" id="eF" value="${follow}">${[['Tomorrow', 1], ['3 days', 3], ['1 week', 7], ['2 weeks', 14]].map(x => `<button class="chip" data-fd="${x[1]}">${x[0]}</button>`).join('')}</div>
    <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Meeting notes — job, material, size, quantity, budget<textarea class="inp" id="eN" rows="4"></textarea></label>
    <div class="btnrow"><button class="pill red big" id="eS">${v ? 'Save to ' + esc(v.name.split(' ')[0]) : 'Save & add the customer’s card'} ${I.r}</button><button class="pill" id="eD" style="margin-left:auto">Discard meeting</button></div>`, '', 900);
  d.addEventListener('click', async e => {
    if(e.target.closest('[data-x]')){ d.remove(); return; }
    const ib = e.target.closest('[data-int]'); if(ib){ ib.classList.toggle('on'); int[ib.classList.contains('on') ? 'add' : 'delete'](ib.dataset.int); return; }
    const tb = e.target.closest('[data-tag]'); if(tb){ tb.classList.toggle('on'); tags[tb.classList.contains('on') ? 'add' : 'delete'](tb.dataset.tag); return; }
    const sb = e.target.closest('[data-seg] [data-v]'); if(sb){ const g = sb.closest('[data-seg]'), k = g.dataset.seg, on = !sb.classList.contains('on'); $$('button', g).forEach(x => x.classList.toggle('on', on && x === sb)); if(k === 'stage') stage = on ? sb.dataset.v : ''; else when = on ? sb.dataset.v : ''; return; }
    const fd = e.target.closest('[data-fd]'); if(fd){ $('#eF', d).value = addDays(+fd.dataset.fd); return; }
    if(e.target.closest('#eD')){ if(!e.target.closest('#eD').dataset.armed){ const b = e.target.closest('#eD'); b.dataset.armed = 1; b.classList.add('red'); b.textContent = 'Tap again to discard'; return; } MEET.set(null); d.remove(); toast('Meeting discarded'); return; }
    if(e.target.closest('#eS')){
      const notes = $('#eN', d).value.trim(), fu = $('#eF', d).value, summary = `${mtName(m.mtype)} · ${mins} min${ser.length ? ' · shown: ' + ser.join(', ') : ''}${notes ? ' · ' + notes : ''}`;
      if(v){ v.int = [...new Set((v.int || []).concat([...int]))]; v.tags = [...new Set((v.tags || []).concat([...tags]))]; if(stage) v.stage = stage; if(when) v.when = when; if(fu) v.follow = fu;
        if(notes) v.notes = (v.notes ? v.notes + '\n' : '') + `[${fmtD(ymd())}] ${notes}`;
        v.log = v.log || []; v.log.unshift({ at: new Date().toISOString(), t: 'meet', d: summary, by: ME().name }); if(v.b24 && v.b24.state === 'sent' && v.b24.id) v.b24.state = 'update';
        await saveV(v); MEET.set(null); d.remove(); toast('Meeting saved to ' + v.name); b24Sync(); afterMeet(v, int);
      } else {
        FORM = newForm(); FORM.int = int; FORM.tags = tags; FORM.stage = stage; FORM.when = when; FORM.mtype = m.mtype; FORM.follow = fu; FORM.meet = summary; FORM.vals = { name: m.who || '', company: m.co || '', phone: m.phone || '', notes };
        MEET.set(null); d.remove(); location.hash = '#customers'; toast('Scan the visiting card to finish');
      } } });
}
function afterMeet(v, int){
  const d = sheetEl(`<h2 class="disp" style="font-size:28px;margin:0 0 6px">Follow through while it’s fresh</h2><p style="color:var(--steel);margin:0 0 14px">${esc(v.name)} is saved${v.follow ? ' · follow-up on ' + fmtD(v.follow) : ''}.</p>
    <div class="mlist">${[['cat', I.wa, 'Send catalogues on WhatsApp', 'The PDFs for what you discussed, with a formal note'], ['quote', I.quote, 'Make the quotation', 'Machine, price, GST and terms — PDF in a minute'], ['thanks', I.chat, 'Send a thank-you message', 'Text only, from your number']].map(x => `<button data-a="${x[0]}">${x[1]}<span><b>${x[2]}</b><small>${x[3]}</small></span>${I.r}</button>`).join('')}</div>
    <div class="btnrow"><button class="pill" data-x>Later</button></div>`, '', 600);
  d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ d.remove(); return; } const a = e.target.closest('[data-a]'); if(!a) return; d.remove();
    if(a.dataset.a === 'cat'){ const ids = catsFor([...int]); shareCats(ids.length ? ids : catsFor(v.int), v); }
    if(a.dataset.a === 'quote') newQuote({ cid: v.id }); if(a.dataset.a === 'thanks') shareMsg(v, 'thanks'); });
}

/* ================= QUOTATIONS — storage, numbering, totals ================= */
let QS = [], QS_READY = false, QSP = null;
const loadQS = () => QSP || (QSP = (async () => { try{ QS = (await DB.all('quotes')) || []; }catch(e){ QS = []; } QS.sort((a, b) => (a.upd || a.at) < (b.upd || b.at) ? 1 : -1); QS_READY = true; })());
const saveQ = async q => { q.upd = new Date().toISOString(); q.total = qCalc(q).grand; await DB.put('quotes', q); const i = QS.findIndex(x => x.id === q.id); if(i < 0) QS.unshift(q); else QS[i] = q; };
const QST = ['Draft', 'Sent', 'Negotiation', 'Won', 'Lost'];
const QSET_D = () => ({ addr: K.company.city, gstin: '', state: 'Maharashtra', prefix: 'BM/Q', days: 30, gst: 18, intro: K.quoteIntro, close: K.quoteClose, terms: Object.fromEntries(K.terms.map(t => [t[0], t[2]])), bank: { name: '', acc: '', ifsc: '', branch: '' }, photos: true, specs: true, pages: true, showBank: true });
const QSET = () => { const s = store.get('qset', {}), d = QSET_D(); return Object.assign(d, s, { terms: Object.assign(d.terms, s.terms || {}), bank: Object.assign(d.bank, s.bank || {}) }); };
const PRICES = () => store.get('prices', {});
const EXTRAS_D = [{ n: 'Taper set-up up to 30° (wire cut)', hsn: '8466' }, { n: 'Rotary axis (wire cut)', hsn: '8466' }, { n: 'Vise and clamp set', hsn: '8466' }, { n: 'Servo voltage stabiliser', hsn: '8504' }, { n: 'Annual maintenance contract · 1 year', hsn: '' }, { n: 'Additional operator training · per day', hsn: '' }];
const EXTRAS = () => store.get('extras', null) || EXTRAS_D.map(x => Object.assign({ id: slug(x.n), price: 0 }, x));
const FY = (d = new Date()) => { const y = d.getFullYear() % 100, s = d.getMonth() >= 3 ? y : y - 1; return `${String(s).padStart(2, '0')}-${String(s + 1).padStart(2, '0')}`; };
function nextQNo(){ const me = ME(), fy = FY(), code = (me.code || ini(me.name) || 'BM').toUpperCase(), pre = `${QSET().prefix || 'BM/Q'}/${fy}/${code}/`, key = (me.id || 'x') + '|' + fy, seq = store.get('qseq', {});
  const used = QS.map(q => q.no.startsWith(pre) ? parseInt(q.no.slice(pre.length), 10) : 0).filter(n => n > 0); seq[key] = Math.max(seq[key] || 0, ...used, 0) + 1; store.set('qseq', seq); return pre + String(seq[key]).padStart(4, '0'); }
const qInter = q => q.taxMode ? q.taxMode === 'igst' : !!(q.cust && q.cust.state && norm(q.cust.state) !== norm(QSET().state || 'Maharashtra'));
function qCalc(q){ const r2 = x => Math.round(x * 100) / 100;
  const lines = (q.items || []).map(it => { const gross = r2(num(it.qty) * num(it.price)), disc = r2(gross * num(it.disc) / 100); return { gross, disc, net: r2(gross - disc) }; });
  const sub = r2(lines.reduce((a, l) => a + l.gross, 0)), ldisc = r2(lines.reduce((a, l) => a + l.disc, 0)), spec = r2(num(q.sdisc)), frt = q.freight === 'amt' ? r2(num(q.frAmt)) : 0;
  const taxable = r2(sub - ldisc - spec + frt), rate = num(q.gst), inter = qInter(q), half = r2(taxable * rate / 200), tax = inter ? r2(taxable * rate / 100) : r2(half * 2);
  const pre = r2(taxable + tax), grand = Math.round(pre);
  return { lines, sub, ldisc, spec, frt, taxable, rate, inter, tax, cgst: inter ? 0 : half, sgst: inter ? 0 : half, igst: inter ? tax : 0, round: r2(grand - pre), grand };
}
function inWords(n){ const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const two = x => x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? '-' + a[x % 10] : ''), three = x => [x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' : '', x % 100 ? two(x % 100) : ''].filter(Boolean).join(' ');
  const w = r => r >= 1e7 ? [w(Math.floor(r / 1e7)), 'Crore', w(r % 1e7)].filter(Boolean).join(' ') : r >= 1e5 ? [two(Math.floor(r / 1e5)), 'Lakh', w(r % 1e5)].filter(Boolean).join(' ') : r >= 1e3 ? [two(Math.floor(r / 1e3)), 'Thousand', w(r % 1e3)].filter(Boolean).join(' ') : three(r);
  const r = Math.floor(Math.abs(n)), p = Math.round((Math.abs(n) - r) * 100); return 'Indian Rupees ' + (w(r) || 'Zero') + (p ? ' and ' + two(p) + ' Paise' : '') + ' Only'; }
const qCust = v => v ? { company: v.company || '', name: v.name || '', desig: v.desig || '', phone: v.phone || '', email: v.email || '', address: v.address || '', city: v.city || '', state: stateOf(v.city) || stateOf(v.address), gstin: '' } : {};
function itemFor(lid, si, model){ const l = lineById(lid), s = l.series[+si], pr = PRICES()[`${lid}|${s.n}|${model}`];
  return { id: uid36(), kind: 'm', line: lid, si: +si, sn: s.n, model, title: model, desc: `${l.t} — ${s.n} (${s.tag}). Supplied with the standard accessories listed in the Berlin catalogue.`,
    specs: s.k.map(k => [k[0], k[1]]), pts: s.pts.slice(0, 3), hsn: (K.hsn || {})[lid] || '', qty: 1, price: pr || 0, disc: 0, img: s.img || '', cat: s.c || l.cat[0], page: s.p }; }
const qSubject = q => { const m = (q.items || []).filter(i => i.kind === 'm'); if(!m.length) return q.subject || 'Machine tools'; const l = lineById(m[0].line); return `${l ? l.t : 'Machine'} — ${m.map(i => i.title).filter((x, i, a) => a.indexOf(x) === i).join(', ')}`; };
const qFileName = q => safeName(`Berlin Quotation ${q.no.replace(/\//g, '-')} - ${q.cust.company || q.cust.name || 'Customer'}`) + '.pdf';
async function newQuote(o = {}){ await loadQS(); await loadVS(); const me = ME(), s = QSET(), v = custOf(o.cid);
  if(!me.name){ toast('Set up your profile first'); await whoPick(true); }
  const q = { id: uid36(), no: nextQNo(), rev: 0, at: new Date().toISOString(), date: ymd(), days: s.days, uid: ME().id, by: ME().name, status: 'Draft', cid: v ? v.id : '', cust: v ? qCust(v) : Object.assign({ company: '', name: '', phone: '' }, o.cust || {}),
    subject: '', items: o.item ? [o.item] : [], gst: s.gst, taxMode: '', freight: 'excl', frAmt: 0, sdisc: 0, terms: Object.assign({}, s.terms), intro: s.intro, close: s.close,
    opt: { photos: s.photos, specs: s.specs, pages: s.pages, bank: s.showBank }, pagesOff: [], log: [] };
  await saveQ(q); location.hash = '#quote/' + q.id; if(!o.item) setTimeout(() => machinePick(q), 350); }
async function reviseQuote(q){ const base = q.no.replace(/-R\d+$/, ''), rev = Math.max(...QS.filter(x => x.no.replace(/-R\d+$/, '') === base).map(x => x.rev || 0)) + 1;
  const n = JSON.parse(JSON.stringify(q)); Object.assign(n, { id: uid36(), no: `${base}-R${rev}`, rev, parent: q.id, at: new Date().toISOString(), date: ymd(), status: 'Draft', log: [], sent: null, b24: null, uid: ME().id || q.uid, by: ME().name || q.by });
  await saveQ(n); location.hash = '#quote/' + n.id; toast('Revision ' + rev + ' created'); }
async function dupQuote(q){ const n = JSON.parse(JSON.stringify(q)); Object.assign(n, { id: uid36(), no: nextQNo(), rev: 0, parent: null, at: new Date().toISOString(), date: ymd(), status: 'Draft', log: [], sent: null, b24: null, uid: ME().id, by: ME().name, cid: '', cust: { company: '', name: '', phone: '' } });
  await saveQ(n); location.hash = '#quote/' + n.id; toast('Copied as ' + n.no + ' — choose the customer'); }
function qPages(q){ const out = [], seen = new Set(), add = (c, p, t) => { const k = c + '|' + p; if(catById(c) && !isManual(c) && !seen.has(k)){ seen.add(k); out.push({ k, c, p: +p, t }); } };
  (q.items || []).filter(i => i.kind === 'm' && lineById(i.line)).forEach(i => { const l = lineById(i.line), s = l.series[i.si] || {}, c = s.c || l.cat[0];
    add(c, s.p || i.page, s.n); (s.more || []).forEach(m => add(c, m[1], m[0])); l.pages.filter(p => /accessor|specification/i.test(p[0])).forEach(p => add(p[2] || l.cat[0], p[1], p[0])); });
  return out; }

/* ================= SALES DESK ================= */
const deskTabs = on => `<div class="dtabs">${[['desk', 'Overview', I.brief], ['customers', 'Customers', I.users], ['quotes', 'Quotations', I.quote]].map(t => `<a href="#${t[0]}" class="${on === t[0] ? 'on' : ''}">${t[2]}<span>${t[1]}</span></a>`).join('')}</div>`;
let DSCOPE = 'mine';
const mineV = v => DSCOPE === 'all' || !ME().id || v.uid === ME().id || (!v.uid && v.by === ME().name);
const mineQ = q => DSCOPE === 'all' || !ME().id || q.uid === ME().id;
const dueOf = v => v.follow && v.follow <= ymd() && !['Won', 'Lost'].includes(v.stage);
ROUTES.desk = () => {
  if(!VS_READY || !QS_READY) return `${deskTabs('desk')}<div class="box"><div class="spin"></div></div>`;
  const me = ME(), h = new Date().getHours(), greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening', mon = ymd().slice(0, 7);
  const vs = VS.filter(mineV), qs = QS.filter(mineQ), due = vs.filter(dueOf).sort((a, b) => a.follow < b.follow ? -1 : 1), next = vs.filter(v => v.follow && v.follow > ymd()).sort((a, b) => a.follow < b.follow ? -1 : 1).slice(0, 6);
  const hot = vs.filter(v => v.stage === 'Hot'), qm = qs.filter(q => (q.date || '').startsWith(mon) && q.status !== 'Draft'), qv = qm.reduce((a, q) => a + (q.total || 0), 0), won = qs.filter(q => q.status === 'Won' && (q.upd || '').startsWith(mon)).reduce((a, q) => a + (q.total || 0), 0);
  const met = vs.filter(v => (v.at || '').startsWith(mon)).length + vs.reduce((a, v) => a + (v.log || []).filter(l => l.t === 'meet' && (l.at || '').startsWith(mon) && ymd(new Date(l.at)) !== ymd(new Date(v.at))).length, 0);
  const pipe = QST.map(s => [s, qs.filter(q => q.status === s).length, qs.filter(q => q.status === s).reduce((a, q) => a + (q.total || 0), 0)]);
  const tgt = DSCOPE === 'all' ? TEAM.list().reduce((a, x) => a + num(x.target), 0) : num(me.target), pct = tgt ? won / tgt : (qv ? won / qv : 0);
  const gcard = `<div class="box gcard"><div class="bh"><h3>${tgt ? 'Monthly target' : 'Won this month'}</h3><span class="mono">${esc(new Date().toLocaleDateString('en-IN', { month: 'long' }))}</span></div>
    ${gauge(pct, Math.round(pct * 100) + '%', tgt ? 'of ' + inrS(tgt) + ' target' : 'of the value quoted')}
    <div class="gfoot"><div><b>${inrS(won)}</b><span>won</span></div><div><b>${inrS(qv)}</b><span>quoted</span></div><div><b>${tgt ? inrS(Math.max(0, tgt - won)) : met}</b><span>${tgt ? 'to go' : 'meetings'}</span></div></div>
    ${!tgt && TEAM.isAdmin() ? '<a class="gset" href="#settings/team">Set monthly targets in Settings → Team</a>' : ''}</div>`;
  const o = OCC(), m = MEET.get();
  return `${deskTabs('desk')}<section class="dhero"><div><div class="mono">${esc(new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }))}</div><h1 class="disp">${greet}${me.name ? ', ' + esc(me.name.split(' ')[0]) : ''}</h1>
      <button class="occbar" id="dOcc"><span class="mono">Now</span><b>${esc(mtName(o.type))}${o.name ? ' · ' + esc(o.name) : ''}</b><span class="red">Change ${I.r}</span></button></div>
    <div class="dscope seg" id="dSc"><button data-v="mine" class="${DSCOPE === 'mine' ? 'on' : ''}">Mine</button><button data-v="all" class="${DSCOPE === 'all' ? 'on' : ''}">Whole team on this device</button></div></section>
  <div class="qacts">${[['meet', I.meet, m ? 'Meeting running' : 'Start a meeting', m ? 'Tap to wrap it up' : 'The kit notes what you show', 'red'], ['scan', IC.card, 'Scan a visiting card', 'Reads the card, fills the form', ''], ['quote', I.quote, 'New quotation', 'Branded PDF with GST and terms', 'dark'], ['cats', I.wa, 'Send catalogues', 'Real PDFs on WhatsApp', '']].map(x => `<button class="qact ${x[4]}" data-qa="${x[0]}">${x[1]}<b>${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div>
  <div class="dash">${gcard}<div class="kpis">${[[due.length, 'Follow-ups due', due.length ? 'today or overdue' : 'all clear', due.length ? 'red' : ''], [hot.length, 'Hot leads', 'marked Hot', ''], [inrS(qv), 'Quoted this month', `${qm.length} quotation${qm.length === 1 ? '' : 's'} sent`, ''], [inrS(won), 'Won this month', `${met} meeting${met === 1 ? '' : 's'} this month`, 'won']].map(k => `<div class="kpi ${k[3]}"><b>${k[0]}</b><span>${k[1]}</span><small>${k[2]}</small></div>`).join('')}</div></div>
  <div class="dgrid"><div class="box"><div class="bh"><h3>Follow-ups</h3><a class="red" href="#customers" data-vf="due">All ${I.r}</a></div>
      ${due.length ? due.slice(0, 8).map(v => fuRow(v, true)).join('') : '<p class="cnote" style="margin:0 0 8px">Nothing due. Set a follow-up date on every customer you meet — the desk reminds you here.</p>'}
      ${next.length ? `<div class="flbl">Coming up</div>${next.map(v => fuRow(v, false)).join('')}` : ''}</div>
    <div class="box"><div class="bh"><h3>Quotations</h3><a class="red" href="#quotes">All ${I.r}</a></div>
      <div class="pipe">${pipe.map(p => `<a href="#quotes" data-qf="${p[0]}" class="ps ps-${p[0].toLowerCase()}"><b>${p[1]}</b><span>${p[0]}</span><small>₹ ${inr(p[2])}</small></a>`).join('')}</div>
      ${qs.slice(0, 6).map(qRow).join('') || '<p class="cnote">No quotations yet. Make one from a customer, a machine page or the button above.</p>'}</div></div>
  <p class="foot">The desk shows data saved on this device${B24.ready() ? ' — every enquiry also goes to Bitrix24' : ''}. ${QS.length ? '' : 'Prices come from the price book in Settings.'}</p>`;
};
const inrS = n => { n = +n || 0; return n >= 1e7 ? '₹ ' + (n / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : n >= 1e5 ? '₹ ' + (n / 1e5).toFixed(1).replace(/\.0$/, '') + ' L' : '₹ ' + inr(n); };
function gauge(pct, big, small){ const R = 84, C = 2 * Math.PI * R, arc = C * .75, p = Math.max(0, Math.min(1, pct || 0));
  const ticks = Array.from({ length: 31 }, (_, i) => { const a = (135 + i * 9) * Math.PI / 180, r1 = i % 5 ? 69 : 64, r2 = 74, f = n => n.toFixed(1); return `<line x1="${f(100 + r1 * Math.cos(a))}" y1="${f(100 + r1 * Math.sin(a))}" x2="${f(100 + r2 * Math.cos(a))}" y2="${f(100 + r2 * Math.sin(a))}" class="${i % 5 ? '' : 'mj'}${i / 30 <= p && p > 0 ? ' lit' : ''}"/>`; }).join('');
  return `<div class="gauge" style="--p:${p}"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="gt" cx="100" cy="100" r="${R}" stroke-dasharray="${arc.toFixed(1)} ${C.toFixed(1)}" transform="rotate(135 100 100)"/><circle class="gv" cx="100" cy="100" r="${R}" stroke-dasharray="${(arc * p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(135 100 100)"/><g class="gk">${ticks}</g></svg><div class="gc"><b>${esc(big)}</b><span>${esc(small)}</span></div></div>`; }
const fuRow = (v, due) => `<div class="furow" data-vopen="${v.id}">${av(v)}<div><b>${esc(v.name)}</b>${v.company ? ` · ${esc(v.company)}` : ''}<small>${esc([(v.tags || []).join(', ') || 'Follow up', v.stage].filter(Boolean).join(' · '))}</small></div><span class="fd ${due ? (v.follow < ymd() ? 'late' : 'today') : ''}">${v.follow === ymd() ? 'Today' : fmtD(v.follow).replace(/ \d{4}$/, '')}</span><button class="icon" data-fumsg="${v.id}" title="Follow-up message">${I.wa}</button></div>`;
const qRow = q => `<a class="qrow" href="#quote/${q.id}"><span class="qs qs-${(q.status || 'Draft').toLowerCase()}">${esc(q.status || 'Draft')}</span><div><b>${esc(q.cust.company || q.cust.name || 'Customer not set')}</b><small>${esc(q.no)} · ${esc(fmtD(q.date))}${q.by ? ' · ' + esc(q.by) : ''}</small></div><b class="amt">₹ ${inr(q.total || 0)}</b></a>`;
AFTER.desk = () => {
  if(!VS_READY || !QS_READY){ Promise.all([loadVS(), loadQS()]).then(() => { if(location.hash.startsWith('#desk')) route(); }); return; }
  $('#dOcc').onclick = () => occSheet();
  $('#dSc').onclick = e => { const b = e.target.closest('[data-v]'); if(b){ DSCOPE = b.dataset.v; route(); } };
  $$('[data-qa]').forEach(b => b.onclick = () => { const k = b.dataset.qa; if(k === 'meet') MEET.get() ? meetEnd() : meetStart(); if(k === 'scan'){ PENDING_CAP = 'card'; location.hash = '#customers'; } if(k === 'quote') newQuote({}); if(k === 'cats') location.hash = '#cats'; });
  $$('[data-vf]').forEach(a => a.onclick = () => { VF = a.dataset.vf; });
  $$('[data-qf]').forEach(a => a.onclick = () => { QF = a.dataset.qf; });
  $$('[data-fumsg]').forEach(b => b.onclick = e => { e.stopPropagation(); const v = custOf(b.dataset.fumsg); if(v) fuSend(v); });
  $$('.furow[data-vopen]').forEach(r => r.onclick = () => visitorSheet(r.dataset.vopen));
};
function fuSend(v){ const q = QS.filter(x => x.cid === v.id && ['Sent', 'Negotiation'].includes(x.status))[0]; if(q) shareQuote(q, 'quotefu'); else shareMsg(v, 'follow'); }

/* ---------- quotation list ---------- */
let QF = 'all', QQ = '';
ROUTES.quotes = () => {
  if(!QS_READY) return `${deskTabs('quotes')}<div class="box"><div class="spin"></div></div>`;
  const list = QS.filter(mineQ).filter(q => (QF === 'all' || q.status === QF) && (!QQ || norm([q.no, q.cust.company, q.cust.name, q.cust.city, qSubject(q), q.by].join(' ')).includes(norm(QQ))));
  return `${deskTabs('quotes')}<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Quotations</h2><div class="btnrow" style="margin:0"><button class="pill" id="qCsv">${I.dl} Export</button><button class="pill red" id="qNew">${I.plus} New quotation</button></div></div>
  <div class="vhead"><div class="inpw">${I.search}<input class="inp" id="qQ" placeholder="Search number, customer, machine" value="${esc(QQ)}"></div><div class="seg" id="qSc"><button data-v="mine" class="${DSCOPE === 'mine' ? 'on' : ''}">Mine</button><button data-v="all" class="${DSCOPE === 'all' ? 'on' : ''}">Team</button></div></div>
  <div class="tabs2">${['all'].concat(QST).map(s => `<button class="chip ${QF === s ? 'on' : ''}" data-qf="${s}">${s === 'all' ? 'All' : s} · ${QS.filter(mineQ).filter(q => s === 'all' || q.status === s).length}</button>`).join('')}</div>
  <div class="qlist">${list.map(qRow).join('') || '<p class="note">No quotations here yet. Tap <b>New quotation</b>, or open a customer and choose <b>Quotation</b>.</p>'}</div>
  <p class="foot">Quotations and prices are kept on this device only. Back them up from Settings → Data.</p>`;
};
AFTER.quotes = () => { if(!QS_READY){ loadQS().then(() => { if(location.hash.startsWith('#quotes')) route(); }); return; }
  $('#qNew').onclick = () => newQuote({}); $('#qCsv').onclick = () => quotesCsv();
  $('#qQ').oninput = e => { QQ = e.target.value; const y = scrollY; route(); scrollTo(0, y); const i = $('#qQ'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); };
  $$('[data-qf]').forEach(b => b.onclick = () => { QF = b.dataset.qf; route(); });
  $('#qSc').onclick = e => { const b = e.target.closest('[data-v]'); if(b){ DSCOPE = b.dataset.v; route(); } };
};
function quotesCsv(){ const h = ['Quotation No.', 'Date', 'Status', 'Customer', 'Contact', 'City', 'State', 'Subject', 'Taxable value', 'GST', 'Grand total', 'Prepared by'];
  const rows = QS.map(q => { const c = qCalc(q); return [q.no, q.date, q.status, q.cust.company, q.cust.name, q.cust.city, q.cust.state, q.subject || qSubject(q), c.taxable, c.tax, c.grand, q.by]; });
  const csv = '﻿' + [h].concat(rows).map(r => r.map(x => { x = x == null ? '' : String(x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(',')).join('\r\n');
  shareFiles([new File([csv], 'berlin-quotations_' + ymd() + '.csv', { type: 'text/csv' })], 'Quotations'); }

/* ---------- quotation editor ---------- */
ROUTES.quote = id => {
  if(!QS_READY) return `${deskTabs('quotes')}<div class="box"><div class="spin"></div></div>`;
  const q = QS.find(x => x.id === id); if(!q) return `${deskTabs('quotes')}<div class="note">This quotation is not on this device. <a class="red" href="#quotes">All quotations</a></div>`;
  const c = q.cust || {}, S = QSET(), pages = qPages(q), cust = custOf(q.cid);
  const fld = (k, label, o = {}) => `<label class="${o.wide ? 'wide' : ''}">${label}<input class="inp" data-q="cust.${k}" value="${esc(c[k] || '')}" ${o.attr || ''}></label>`;
  return `${deskTabs('quotes')}<div class="qhead"><a class="back" href="#quotes">${I.l} Quotations</a><div class="qno"><span class="mono">Quotation</span><b>${esc(q.no)}</b>${q.by ? `<small>by ${esc(q.by)}</small>` : ''}</div>
    <div class="seg qstat" id="qSt">${QST.map(s => `<button data-v="${s}" class="${q.status === s ? 'on' : ''} qs-${s.toLowerCase()}">${s}</button>`).join('')}</div></div>
  <div class="qwrap"><div class="qmain">
    <section class="box"><div class="bh"><h3>Customer</h3><div class="btnrow" style="margin:0"><button class="pill" id="qPick">${I.users} ${cust ? 'Change' : 'Pick from customers'}</button></div></div>
      ${cust ? `<p class="cnote" style="margin:-4px 0 10px">Linked to <a class="red" href="#customers" data-vopen2="${cust.id}">${esc(cust.name)}</a> — sending logs it on the customer.</p>` : ''}
      <div class="vform">${fld('company', 'Company *')}${fld('name', 'Contact person')}${fld('desig', 'Designation')}${fld('phone', 'Mobile / WhatsApp', { attr: 'inputmode="tel"' })}${fld('email', 'E-mail', { attr: 'inputmode="email" autocapitalize="off"' })}${fld('city', 'City')}
        <label>State (for GST)<select class="inp" data-q="cust.state"><option value="">—</option>${STATES.map(s => `<option ${c.state === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>${fld('gstin', 'Customer GSTIN', { attr: 'autocapitalize="characters" maxlength="15"' })}
        <label class="wide">Address<textarea class="inp" data-q="cust.address" rows="2">${esc(c.address || '')}</textarea></label></div></section>
    <section class="box"><div class="bh"><h3>Machines &amp; items</h3><span class="mono">${q.items.length} item${q.items.length === 1 ? '' : 's'}</span></div>
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px;margin-top:0">Subject<input class="inp" data-q="subject" placeholder="${esc(qSubject(q))}" value="${esc(q.subject || '')}"></label>
      <div class="qitems">${q.items.map((it, i) => qItemHTML(q, it, i)).join('') || '<p class="note">Add the machine you are offering. The description, key figures and catalogue pages fill in by themselves.</p>'}</div>
      <div class="btnrow"><button class="pill red" id="qAddM">${I.plus} Add machine</button><button class="pill" id="qAddX">${I.plus} Accessory / service</button></div></section>
    <section class="box"><h3>Price, tax &amp; validity</h3>
      <div class="vform"><label>Quotation date<input class="inp" type="date" data-q="date" value="${esc(q.date)}"></label><label>Valid for (days)<input class="inp" data-q="days" inputmode="numeric" value="${esc(q.days)}"></label>
        <label>Special discount (₹, before GST)<input class="inp" data-q="sdisc" data-n inputmode="decimal" value="${q.sdisc || ''}" placeholder="0"></label><label>GST rate (%)<input class="inp" data-q="gst" data-n inputmode="decimal" value="${esc(q.gst)}"></label></div>
      <div class="flbl">GST type</div><div class="seg" id="qTx">${[['', 'Automatic'], ['cgst', 'CGST + SGST'], ['igst', 'IGST']].map(t => `<button data-v="${t[0]}" class="${(q.taxMode || '') === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
      <p class="cnote" id="qTxN"></p>
      <div class="flbl">Freight &amp; transit insurance</div><div class="fu"><div class="seg" id="qFr">${[['excl', 'Customer’s scope'], ['incl', 'Included'], ['amt', 'Charged']].map(t => `<button data-v="${t[0]}" class="${q.freight === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div><input class="inp" data-q="frAmt" data-n inputmode="decimal" placeholder="₹ amount" value="${q.frAmt || ''}" style="width:160px" ${q.freight === 'amt' ? '' : 'hidden'}></div></section>
    <section class="box"><details class="qdet"><summary><h3 style="margin:0">Letter &amp; terms</h3><span class="mono">Pre-filled from Settings · edit for this customer</span></summary>
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Opening paragraph<textarea class="inp" data-q="intro" rows="3">${esc(q.intro)}</textarea></label>
      ${K.terms.map(t => `<label class="flbl" style="display:flex;flex-direction:column;gap:6px">${esc(t[1])}<textarea class="inp" data-q="terms.${t[0]}" rows="2">${esc(q.terms[t[0]] == null ? '' : q.terms[t[0]])}</textarea></label>`).join('')}
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Closing paragraph<textarea class="inp" data-q="close" rows="3">${esc(q.close)}</textarea></label>
      <div class="btnrow"><button class="pill" id="qRst">Reset to the standard text</button></div></details></section>
    <section class="box"><h3>What goes in the PDF</h3><div class="qopts">${[['photos', 'Machine photos in the item table'], ['specs', 'Technical highlights (key figures)'], ['pages', 'Annexure: catalogue pages'], ['bank', 'Bank details' + (S.bank.acc ? '' : ' (add them in Settings → Quotation)')]].map(o => `<label class="chk"><input type="checkbox" data-opt="${o[0]}" ${q.opt[o[0]] ? 'checked' : ''}> ${o[1]}</label>`).join('')}</div>
      ${pages.length && q.opt.pages ? `<div class="flbl">Catalogue pages to annex · tap to leave one out</div><div class="qpages">${pages.map(p => `<button class="qpg ${q.pagesOff.includes(p.k) ? 'off' : ''}" data-pg="${p.k}"><img src="${pageImg(p.c, p.p, 1)}" alt="" loading="lazy"><span>${esc(p.t)}</span><small>${esc(catById(p.c).vol)} · p.${p.p}</small></button>`).join('')}</div>` : ''}</section>
  </div><aside class="qside"><div class="box qsum" id="qsum"></div></aside></div>`;
};
function qItemHTML(q, it, i){ const ml = it.kind === 'm' ? (K.models[`${it.line}|${it.sn}`] || []) : [];
  return `<div class="qit" data-i="${i}"><div class="qim">${it.img ? `<img src="${it.img}" alt="">` : `<span>${it.kind === 'm' ? esc((lineById(it.line) || {}).word || '') : '+'}</span>`}</div><div class="qbd">
    <div class="qt"><input class="inp qtitle" data-qi="${i}|title" value="${esc(it.title)}">${ml.length > 1 ? `<select class="inp qmodel" data-qmodel="${i}">${ml.map(m => `<option ${m === it.model ? 'selected' : ''}>${esc(m)}</option>`).join('')}${ml.includes(it.model) ? '' : `<option selected>${esc(it.model)}</option>`}</select>` : ''}
      <div class="qtools"><button class="icon" data-qmv="${i}|-1" title="Move up" ${i ? '' : 'disabled'}>${I.up}</button><button class="icon" data-qmv="${i}|1" title="Move down" ${i < q.items.length - 1 ? '' : 'disabled'}>${I.down}</button><button class="icon" data-qrm="${i}" title="Remove">${I.trash}</button></div></div>
    <textarea class="inp" data-qi="${i}|desc" rows="2">${esc(it.desc)}</textarea>
    ${it.specs && it.specs.length ? `<div class="qspecs">${it.specs.map(s => `<span><b>${esc(s[0])}</b> ${esc(s[1])}</span>`).join('')}</div>` : ''}
    <div class="qnums"><label>HSN<input class="inp" data-qi="${i}|hsn" value="${esc(it.hsn || '')}"></label><label>Qty<input class="inp" data-qi="${i}|qty" data-n inputmode="numeric" value="${esc(it.qty)}"></label>
      <label class="pr">Unit price ₹<input class="inp" data-qi="${i}|price" data-n inputmode="decimal" value="${it.price ? esc(it.price) : ''}" placeholder="0"></label><label>Disc. %<input class="inp" data-qi="${i}|disc" data-n inputmode="decimal" value="${it.disc ? esc(it.disc) : ''}" placeholder="0"></label>
      <div class="qamt"><span>Amount</span><b id="qa${i}">₹ ${inr(qCalc(q).lines[i] ? qCalc(q).lines[i].net : 0, 2)}</b></div></div>
    ${it.kind === 'm' && !it.price ? `<p class="cnote warn" id="qw${i}">No price yet${TEAM.isAdmin() ? ' — type it here, or set it once in Settings → Price book' : ' — type it here'}.</p>` : ''}</div></div>`; }
function paintQSum(q){ const el = $('#qsum'); if(!el) return; const C = qCalc(q), miss = [];
  if(!q.cust.company && !q.cust.name) miss.push('customer'); if(!q.items.length) miss.push('a machine'); if(q.items.some(i => !num(i.price))) miss.push('prices');
  el.innerHTML = `<div class="mono">Quotation value</div><div class="qgrand">₹ ${inr(C.grand)}</div><div class="cnote" style="margin:2px 0 12px">${esc(inWords(C.grand))}</div>
    <div class="qtot">${[['Subtotal', C.sub], C.ldisc ? ['Item discounts', -C.ldisc] : null, C.spec ? ['Special discount', -C.spec] : null, C.frt ? ['Freight & insurance', C.frt] : null, ['Taxable value', C.taxable], C.inter ? [`IGST @ ${C.rate}%`, C.igst] : [`CGST @ ${C.rate / 2}%`, C.cgst], C.inter ? null : [`SGST @ ${C.rate / 2}%`, C.sgst], C.round ? ['Round off', C.round] : null].filter(Boolean).map(r => `<div><span>${r[0]}</span><b>${r[1] < 0 ? '− ' : ''}₹ ${inr(Math.abs(r[1]), 2)}</b></div>`).join('')}</div>
    ${miss.length ? `<p class="note" style="margin:12px 0 0">Add ${miss.join(', ')} before sending.</p>` : ''}
    <div class="qbtns"><button class="pill wa big" id="qSend" ${miss.length ? 'disabled' : ''}>${I.wa} Send on WhatsApp</button><button class="pill dark" id="qPrev">${I.eye} Preview PDF</button><button class="pill" id="qDl">${I.dl} Download PDF</button></div>
    <div class="qbtns sm"><button class="pill" id="qRev">${I.copy} Revise</button><button class="pill" id="qDup">${I.copy} Copy for another customer</button><button class="pill" id="qDel">${I.trash} Delete</button></div>
    ${(q.log || []).length ? `<div class="flbl">History</div><div class="qlog">${q.log.slice(0, 6).map(l => `<div><b>${esc(fmtD(l.at))}</b> ${esc(l.d)}</div>`).join('')}</div>` : ''}
    <p class="cnote">Saved automatically on this device.</p>`;
  const tn = $('#qTxN'); if(tn) tn.textContent = q.taxMode ? '' : (q.cust.state ? `${q.cust.state} → ${C.inter ? 'IGST (inter-state)' : 'CGST + SGST (within ' + (QSET().state || 'Maharashtra') + ')'}.` : 'Choose the customer’s state above — the kit then picks CGST + SGST or IGST.');
  C.lines.forEach((l, i) => { const a = $('#qa' + i); if(a) a.textContent = '₹ ' + inr(l.net, 2); const w = $('#qw' + i); if(w) w.hidden = !!num((q.items[i] || {}).price); });
}
let QSAVE = null;
AFTER.quote = id => {
  if(!QS_READY){ Promise.all([loadQS(), loadVS()]).then(() => { if(location.hash.startsWith('#quote/')) route(); }); return; }
  const q = QS.find(x => x.id === id); if(!q) return; if(!VS_READY) loadVS();
  const save = (now) => { clearTimeout(QSAVE); QSAVE = setTimeout(() => saveQ(q), now ? 0 : 500); };
  const set = (path, val) => { const ks = path.split('.'); let o = q; while(ks.length > 1){ const k = ks.shift(); o = o[k] = o[k] || {}; } o[ks[0]] = val; };
  const rerender = () => { saveQ(q).then(() => { const y = scrollY; route(); scrollTo(0, y); }); };
  paintQSum(q);
  const main = $('.qwrap');
  main.addEventListener('input', e => { const t = e.target;
    if(t.dataset.q){ const v = t.dataset.n != null ? num(t.value) : t.value; set(t.dataset.q, t.dataset.q === 'days' ? Math.max(1, parseInt(t.value, 10) || 30) : v);
      if(t.dataset.q === 'cust.city' && !q.cust.stateManual){ const st = stateOf(t.value); if(st){ q.cust.state = st; const s = $('[data-q="cust.state"]'); if(s) s.value = st; } }
      if(t.dataset.q === 'cust.state') q.cust.stateManual = true; paintQSum(q); save(); return; }
    if(t.dataset.qi){ const [i, k] = t.dataset.qi.split('|'), it = q.items[+i]; it[k] = t.dataset.n != null ? num(t.value) : t.value; paintQSum(q); save(); } });
  main.addEventListener('change', e => { const t = e.target;
    if(t.dataset.q === 'cust.state'){ q.cust.state = t.value; q.cust.stateManual = true; paintQSum(q); save(); }
    if(t.dataset.qmodel != null){ const it = q.items[+t.dataset.qmodel]; it.model = t.value; it.title = t.value; const pr = PRICES()[`${it.line}|${it.sn}|${it.model}`]; if(pr) it.price = pr; rerender(); }
    if(t.dataset.opt){ q.opt[t.dataset.opt] = t.checked; rerender(); } });
  main.addEventListener('click', async e => {
    const b = e.target.closest('button'); if(!b) { const lk = e.target.closest('[data-vopen2]'); if(lk){ e.preventDefault(); visitorSheet(lk.dataset.vopen2); } return; }
    if(b.id === 'qPick') return custPick(v => { q.cid = v.id; q.cust = Object.assign(qCust(v), { gstin: q.cust.gstin || '' }); rerender(); });
    if(b.id === 'qAddM') return machinePick(q);
    if(b.id === 'qAddX') return extraPick(q);
    if(b.id === 'qRst'){ const S = QSET(); q.terms = Object.assign({}, S.terms); q.intro = S.intro; q.close = S.close; rerender(); toast('Standard text restored'); return; }
    if(b.dataset.qmv){ const [i, d] = b.dataset.qmv.split('|').map(Number), j = i + d; if(j < 0 || j >= q.items.length) return; [q.items[i], q.items[j]] = [q.items[j], q.items[i]]; rerender(); return; }
    if(b.dataset.qrm != null){ if(!b.dataset.armed){ b.dataset.armed = 1; b.classList.add('armed'); setTimeout(() => { if(b.isConnected){ delete b.dataset.armed; b.classList.remove('armed'); } }, 2500); toast('Tap again to remove'); return; } q.items.splice(+b.dataset.qrm, 1); rerender(); return; }
    if(b.dataset.pg){ const k = b.dataset.pg, i = q.pagesOff.indexOf(k); if(i < 0) q.pagesOff.push(k); else q.pagesOff.splice(i, 1); b.classList.toggle('off', i < 0); save(); return; }
    const seg = b.closest('#qSt,#qTx,#qFr'); if(seg){ const v = b.dataset.v;
      if(seg.id === 'qSt'){ q.status = v; (q.log = q.log || []).unshift({ at: new Date().toISOString(), d: 'Marked ' + v + (ME().name ? ' by ' + ME().name : '') }); if(q.cid && ['Won', 'Lost'].includes(v)){ const c = custOf(q.cid); if(c){ c.stage = v === 'Won' ? 'Won' : c.stage; await logAct(c.id, 'quote', `Quotation ${q.no} marked ${v}`); } } }
      if(seg.id === 'qTx') q.taxMode = v; if(seg.id === 'qFr'){ q.freight = v; }
      rerender(); return; } });
  const side = $('#qsum');
  side.addEventListener('click', async e => { const b = e.target.closest('button'); if(!b) return;
    if(b.id === 'qSend'){ await saveQ(q); shareQuote(q); }
    if(b.id === 'qPrev' || b.id === 'qDl'){ await saveQ(q); const t0 = b.innerHTML; b.disabled = true; b.innerHTML = '<span class="spin"></span> Making the PDF…';
      try{ const blob = await quotePdf(q); if(b.id === 'qPrev') pdfPreview(blob, qFileName(q)); else shareFiles([new File([blob], qFileName(q), { type: 'application/pdf' })], 'Quotation'); }
      catch(er){ console.error(er); toast('Could not make the PDF — ' + (navigator.onLine ? er.message : 'connect once so the PDF engine is saved')); }
      b.disabled = false; b.innerHTML = t0; }
    if(b.id === 'qRev') reviseQuote(q);
    if(b.id === 'qDup') dupQuote(q);
    if(b.id === 'qDel'){ if(!b.dataset.armed){ b.dataset.armed = 1; b.classList.add('red'); b.lastChild.textContent = ' Tap again to delete'; setTimeout(() => { if(b.isConnected){ delete b.dataset.armed; b.classList.remove('red'); b.lastChild.textContent = ' Delete'; } }, 3000); return; }
      await DB.del('quotes', q.id); QS = QS.filter(x => x.id !== q.id); location.hash = '#quotes'; toast('Quotation deleted'); }
  });
};
function custPick(cb){ loadVS().then(() => { let qq = '';
  const d = sheetEl(`<h2 class="disp" style="font-size:28px;margin:0 0 10px">Choose the customer</h2><div class="inpw" style="margin-bottom:10px">${I.search}<input class="inp" id="cpQ" placeholder="Name, company, city or phone"></div><div class="mpick" id="cpL"></div>`, '', 680);
  const paint = () => { const n = norm(qq).trim(); $('#cpL', d).innerHTML = VS.filter(v => !n || norm([v.name, v.company, v.city, v.phone].join(' ')).includes(n)).slice(0, 30).map(v => `<button class="vrow" data-c="${v.id}">${av(v)}<div><b>${esc(v.name)}</b>${v.company ? ` · ${esc(v.company)}` : ''}<small>${esc([v.city, v.phone].filter(Boolean).join(' · '))}</small></div>${I.r}</button>`).join('') || '<p class="note">No customers saved yet — type the details in the form instead.</p>'; };
  paint(); $('#cpQ', d).oninput = e => { qq = e.target.value; paint(); }; setTimeout(() => $('#cpQ', d).focus(), 300);
  d.addEventListener('click', e => { const c = e.target.closest('[data-c]'); if(c){ d.remove(); cb(VS.find(v => v.id === c.dataset.c)); } }); }); }
function machinePick(q, start){
  let lid = start ? start[0] : null, si = start ? start[1] : null; const m = MEET.get();
  const d = sheetEl('<div id="mpI"></div>', 'mpick-sheet', 980);
  const add = model => { const it = itemFor(lid, si, model); d.remove();
    if(!q){ const mm = MEET.get(); newQuote({ item: it, cid: mm && mm.cid, cust: mm && !mm.cid ? { name: mm.who || '', company: mm.co || '', phone: mm.phone || '' } : null }); return; }
    q.items.push(it); saveQ(q).then(() => { if(location.hash === '#quote/' + q.id){ const y = scrollY; route(); scrollTo(0, y); } else location.hash = '#quote/' + q.id; toast(model + ' added'); }); };
  const paint = () => { const box = $('#mpI', d);
    if(!lid){ const disc = m ? (m.series || []).map(s => s.split('|')).filter(([l, i]) => lineById(l) && lineById(l).series[+i]) : [];
      box.innerHTML = `<div class="shd"><h2 class="disp" style="font-size:30px;margin:0">Add a machine</h2><button class="icon" data-x>${I.x}</button></div>
        ${disc.length ? `<div class="flbl">Shown in this meeting</div><div class="chips">${disc.map(([l, i]) => `<button class="chip red" data-ls="${l}|${i}">${esc(lineById(l).series[+i].n)}</button>`).join('')}</div>` : ''}
        <div class="flbl">Choose the line</div><div class="mplines">${K.lines.map(l => `<button class="mpl ${l.div}" data-l="${l.id}"><span class="w disp">${l.word}</span><b>${esc(l.t)}</b><img src="${l.img}" alt="" loading="lazy"></button>`).join('')}</div>`; return; }
    const l = lineById(lid);
    if(si == null){ box.innerHTML = `<div class="shd"><button class="back" data-bk="l">${I.l} All lines</button><button class="icon" data-x>${I.x}</button></div><h2 class="disp" style="font-size:30px;margin:0 0 12px">${esc(l.t)}</h2>
        <div class="series">${l.series.map((s, i) => `<button class="scard" data-s="${i}"><div class="im">${s.img ? `<img src="${s.img}" alt="" loading="lazy">` : `<img class="pg" src="${pageImg(s.c || l.cat[0], s.p, 1)}" alt="" loading="lazy">`}</div><div class="bd"><div class="tg">${esc(s.tag)}</div><h3>${esc(s.n)}</h3><div class="m">${esc(s.models)}</div></div></button>`).join('')}</div>`; return; }
    const s = l.series[si], ml = K.models[`${lid}|${s.n}`] || [s.models], P = PRICES();
    box.innerHTML = `<div class="shd"><button class="back" data-bk="s">${I.l} ${esc(l.t)}</button><button class="icon" data-x>${I.x}</button></div>
      <div class="sd"><div class="pic">${s.img ? `<img src="${s.img}" alt="">` : `<img src="${pageImg(s.c || l.cat[0], s.p, 1)}" alt="">`}</div><div><div class="mono">${esc(l.t)}</div><h2 class="disp" style="font-size:34px;margin:6px 0">${esc(s.n)}</h2><div class="red" style="font-weight:700">${esc(s.tag)}</div>
        <div class="flbl">Choose the model</div><div class="mpmodels">${ml.map(x => { const p = P[`${lid}|${s.n}|${x}`]; return `<button class="mpm" data-m="${esc(x)}"><b>${esc(x)}</b><small>${p ? '₹ ' + inr(p) : 'price not set'}</small></button>`; }).join('')}</div>
        <div class="flbl">Or type another model / configuration</div><div class="fu"><input class="inp" id="mpX" placeholder="e.g. ${esc(ml[0] || '')} with 30° taper" style="flex:1"><button class="pill red" id="mpXa">Add</button></div></div></div>`;
  };
  paint();
  d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ d.remove(); return; }
    const bk = e.target.closest('[data-bk]'); if(bk){ if(bk.dataset.bk === 'l'){ lid = null; si = null; } else si = null; paint(); return; }
    const ls = e.target.closest('[data-ls]'); if(ls){ [lid, si] = ls.dataset.ls.split('|'); si = +si; paint(); return; }
    const lb = e.target.closest('[data-l]'); if(lb){ lid = lb.dataset.l; const l = lineById(lid); si = l.series.length === 1 ? 0 : null; paint(); return; }
    const sb = e.target.closest('[data-s]'); if(sb){ si = +sb.dataset.s; paint(); return; }
    const mb = e.target.closest('[data-m]'); if(mb){ add(mb.dataset.m); return; }
    if(e.target.closest('#mpXa')){ const v = $('#mpX', d).value.trim(); if(v) add(v); else toast('Type the model'); } });
}
function extraPick(q){ const X = EXTRAS();
  const d = sheetEl(`<div class="shd"><h2 class="disp" style="font-size:28px;margin:0">Accessory or service</h2><button class="icon" data-x>${I.x}</button></div>
    <div class="flbl">From the price book</div><div class="mpmodels">${X.map((x, i) => `<button class="mpm" data-x2="${i}"><b>${esc(x.n)}</b><small>${x.price ? '₹ ' + inr(x.price) : 'price not set'}</small></button>`).join('')}</div>
    <div class="flbl">Or a custom line</div><div class="vform"><label class="wide">Description<input class="inp" id="xN" placeholder="e.g. Optional: high-pressure dielectric pump"></label><label>HSN / SAC<input class="inp" id="xH"></label><label>Unit price ₹<input class="inp" id="xP" inputmode="decimal"></label></div>
    <div class="btnrow"><button class="pill red" id="xA">${I.plus} Add line</button></div>`, '', 760);
  const add = it => { q.items.push(Object.assign({ id: uid36(), kind: 'x', qty: 1, disc: 0, desc: '', specs: [], img: '' }, it)); d.remove(); saveQ(q).then(() => { const y = scrollY; route(); scrollTo(0, y); }); };
  d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ d.remove(); return; }
    const b = e.target.closest('[data-x2]'); if(b){ const x = X[+b.dataset.x2]; add({ title: x.n, model: x.n, hsn: x.hsn || '', price: num(x.price) }); return; }
    if(e.target.closest('#xA')){ const n = $('#xN', d).value.trim(); if(!n){ toast('Describe the item'); return; } add({ title: n, model: n, hsn: $('#xH', d).value.trim(), price: num($('#xP', d).value) }); } });
}
function pdfPreview(blob, name){ const u = URL.createObjectURL(blob);
  const d = document.createElement('div'); d.className = 'viewer pdfv'; d.innerHTML = `<div class="vb"><button class="icon" data-x title="Close">${I.x}</button><span class="ttl">${esc(name)}</span><button class="icon" data-dl title="Download">${I.dl}</button></div><iframe src="${u}#view=FitH" title="Quotation preview"></iframe>`;
  document.body.appendChild(d); d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ d.remove(); URL.revokeObjectURL(u); } if(e.target.closest('[data-dl]')) shareFiles([new File([blob], name, { type: 'application/pdf' })], name); }); }
function shareQuote(q, tpl){ const C = qCalc(q), cust = Object.assign({}, custOf(q.cid) || {}, { name: q.cust.name || (custOf(q.cid) || {}).name, company: q.cust.company, phone: q.cust.phone || (custOf(q.cid) || {}).phone, email: q.cust.email, id: q.cid });
  const cats = [...new Set(q.items.filter(i => i.kind === 'm').map(i => i.cat).filter(catById))];
  const valid = fmtD(addDays(+q.days || 30, q.date));
  sendSheet({ title: 'Send quotation', kind: 'quote', cust, tpl: tpl || (q.rev ? 'quoterev' : (q.status === 'Draft' ? 'quote' : 'quotefu')), subject: `Quotation ${q.no} — Berlin Machineries`,
    files: [{ name: qFileName(q), make: () => quotePdf(q) }], extra: cats.map(c => Object.assign(catFile(c), { label: catById(c).t + ' catalogue', on: false })),
    vars: { qno: q.no, qdate: fmtD(q.date), valid, subject: q.subject || qSubject(q), total: inr(C.grand) },
    onSent: async how => { if(q.status === 'Draft') q.status = 'Sent'; (q.log = q.log || []).unshift({ at: new Date().toISOString(), d: `Sent (${how.startsWith('whatsapp') ? 'WhatsApp' : how}) by ${ME().name || 'team'}` }); q.sent = q.sent || new Date().toISOString();
      if(B24.ready() && B24.cfg().qAttach !== false) q.b24 = { state: 'pending' };
      await saveQ(q); if(q.cid) await logAct(q.cid, 'quote', `Quotation ${q.no} · ₹ ${inr(C.grand)} sent`); if(location.hash === '#quote/' + q.id) paintQSum(q); b24Sync(); } });
}

/* ================= QUOTATION PDF (A4, Polar White · Glacier Blue · Racing Red) ================= */
const PC = { ink: [17, 20, 24], red: [173, 20, 35], blue: [61, 110, 153], ice: [234, 243, 250], polar: [246, 248, 250], steel: [90, 96, 104], mute: [120, 126, 134], line: [222, 226, 230], white: [255, 255, 255] };
let PDFLIB = null; const IMGC = {};
const pdfLib = () => PDFLIB || (PDFLIB = (async () => { await loadScript('lib/jspdf.umd.min.js'); await loadScript('lib/pdf-fonts.js'); if(!window.jspdf || !window.PDF_FONTS) throw new Error('PDF engine not loaded'); return window.jspdf.jsPDF; })().catch(e => { PDFLIB = null; throw e; }));
async function imgData(src, o = {}){ const k = src + '|' + JSON.stringify(o); if(IMGC[k]) return IMGC[k];
  const im = await loadImg(src), c = scaled(im, o.max || 1600); let data;
  if(o.png) data = c.toDataURL('image/png'); else { const c2 = document.createElement('canvas'); c2.width = c.width; c2.height = c.height; const x = c2.getContext('2d'); x.fillStyle = o.bg || '#fff'; x.fillRect(0, 0, c2.width, c2.height); x.drawImage(c, 0, 0); data = c2.toDataURL('image/jpeg', o.q || .86); }
  return IMGC[k] = { data, w: c.width, h: c.height, fmt: o.png ? 'PNG' : 'JPEG' }; }
async function quotePdf(q){
  const jsPDF = await pdfLib(), FT = window.PDF_FONTS, S = QSET(), C = qCalc(q), me = TEAM.get(q.uid) || ME(), cu = q.cust || {};
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  [['r', 'Inter', 'normal'], ['b', 'Inter', 'bold'], ['sb', 'InterSB', 'normal'], ['d', 'Archivo', 'normal']].forEach(([k, n, st]) => { const fn = `${n}-${k}.ttf`; doc.addFileToVFS(fn, FT[k]); doc.addFont(fn, n, st); });
  doc.setLineHeightFactor(1.42);
  doc.setProperties({ title: `Quotation ${q.no}`, subject: q.subject || qSubject(q), author: 'Berlin Machineries Pvt. Ltd.', creator: 'Berlin Sales Kit' });
  const W = 210, H = 297, M = 14, CW = W - 2 * M, BOT = H - 20;
  const F = (f, sz, c = 'ink') => { const m = { r: ['Inter', 'normal'], b: ['Inter', 'bold'], sb: ['InterSB', 'normal'], d: ['Archivo', 'normal'] }[f]; doc.setFont(m[0], m[1]); doc.setFontSize(sz); doc.setTextColor(...PC[c]); };
  const fill = c => doc.setFillColor(...PC[c]), stroke = c => doc.setDrawColor(...PC[c]);
  const T = (s, x, yy, o) => doc.text(Array.isArray(s) ? s : String(s), x, yy, o), wrap = (s, w) => doc.splitTextToSize(String(s || ''), w), lh = sz => sz * 0.3528 * 1.42;
  const logo = await imgData('img/logo-wordmark.webp', { png: true, max: 700 }).catch(() => null);
  let y = 0;
  const miniHead = () => { fill('red'); doc.rect(0, 0, W, 1.6, 'F'); if(logo) doc.addImage(logo.data, 'PNG', M, 7, 34, 34 * logo.h / logo.w);
    F('sb', 8, 'mute'); T(`Quotation ${q.no}`, W - M, 12, { align: 'right' }); stroke('line'); doc.setLineWidth(.25); doc.line(M, 17, W - M, 17); y = 24; };
  const need = h => { if(y + h > BOT){ doc.addPage('a4', 'portrait'); miniHead(); return true; } return false; };
  const label = (s, x, yy, c = 'blue') => { F('sb', 6.8, c); doc.setCharSpace(.35); T(s.toUpperCase(), x, yy); doc.setCharSpace(0); };

  /* header */
  fill('red'); doc.rect(0, 0, W, 2.4, 'F'); fill('blue'); doc.rect(0, 2.4, W, .6, 'F');
  if(logo) doc.addImage(logo.data, 'PNG', M, 9, 58, 58 * logo.h / logo.w);
  F('d', 25, 'ink'); T('QUOTATION', W - M, 19.5, { align: 'right' });
  const valid = addDays(+q.days || 30, q.date), meta = [['No.', q.no], ['Date', fmtD(q.date)], ['Valid until', fmtD(valid)]].concat(q.rev ? [['Revision', 'R' + q.rev]] : []);
  meta.forEach((m, i) => { const yy = 26 + i * 4.6; F('r', 8, 'mute'); T(m[0], W - M - 46, yy); F('sb', 8.4, 'ink'); T(m[1], W - M, yy, { align: 'right' }); });
  y = Math.max(26 + meta.length * 4.6, 31) + 2;
  const coLine = ['Berlin Machineries Pvt. Ltd.', S.addr, S.gstin ? 'GSTIN ' + S.gstin : '', K.company.phone, K.company.email, K.company.web].filter(Boolean).join('   ·   ');
  F('r', 7.4, 'steel'); const cl = wrap(coLine, CW - 8); fill('polar'); doc.roundedRect(M, y, CW, 5 + cl.length * 3.4, 1.6, 1.6, 'F'); T(cl, M + 4, y + 4.6); y += 5 + cl.length * 3.4 + 6;

  /* parties */
  const bw = (CW - 6) / 2, toL = [], byL = [];
  F('r', 8.6); const pushW = (arr, s, f = 'r', sz = 8.6, c = 'ink') => { if(!s) return; F(f, sz); wrap(s, bw - 10).forEach(t => arr.push([t, f, sz, c])); };
  pushW(toL, cu.company || cu.name || 'Customer', 'b', 10.5); if(cu.company && cu.name) pushW(toL, 'Kind attn.: ' + cu.name + (cu.desig ? ', ' + cu.desig : ''), 'sb', 8.6);
  pushW(toL, cu.address, 'r', 8.2, 'steel'); pushW(toL, [cu.city, cu.state].filter(Boolean).join(', '), 'r', 8.2, 'steel'); pushW(toL, [cu.phone, cu.email].filter(Boolean).join('  ·  '), 'r', 8.2, 'steel'); if(cu.gstin) pushW(toL, 'GSTIN ' + cu.gstin, 'sb', 8.2);
  pushW(byL, me.name || 'Berlin Machineries', 'b', 10.5); pushW(byL, me.desig, 'sb', 8.6); pushW(byL, 'Berlin Machineries Pvt. Ltd.', 'r', 8.2, 'steel'); pushW(byL, [me.phone || K.company.phone, me.email || K.company.email].filter(Boolean).join('  ·  '), 'r', 8.2, 'steel'); if(me.region) pushW(byL, me.region, 'r', 8.2, 'steel');
  const hL = arr => arr.reduce((a, l) => a + lh(l[2]), 0), bh = Math.max(hL(toL), hL(byL)) + 13;
  [[M, 'Prepared for', toL], [M + bw + 6, 'Prepared by', byL]].forEach(([x, t, arr], k) => { fill(k ? 'polar' : 'ice'); doc.roundedRect(x, y, bw, bh, 2, 2, 'F'); fill(k ? 'steel' : 'blue'); doc.rect(x, y + 3, .9, bh - 6, 'F');
    label(t, x + 5, y + 6.5, k ? 'steel' : 'blue'); let yy = y + 11.5; arr.forEach(l => { F(l[1], l[2], l[3]); T(l[0], x + 5, yy); yy += lh(l[2]); }); });
  y += bh + 7;

  /* subject + letter */
  F('b', 10.4); const subj = wrap('Subject: Quotation for ' + (q.subject || qSubject(q)), CW); T(subj, M, y); y += subj.length * lh(10.4) + 2.5;
  F('r', 9.2); T('Dear ' + (cu.name || 'Sir/Madam') + ',', M, y); y += lh(9.2) + 1.2; const intro = wrap(q.intro, CW); F('r', 9.2, 'steel'); T(intro, M, y); y += intro.length * lh(9.2) + 4;

  /* item table */
  const cols = [['#', 8, 'center'], ['Description', 0, 'left'], ['HSN', 15, 'center'], ['Qty', 11, 'center'], ['Unit price (₹)', 27, 'right'], ['Amount (₹)', 28, 'right']];
  cols[1][1] = CW - cols.reduce((a, c) => a + c[1], 0); let cx = M; cols.forEach(c => { c.x = cx; cx += c[1]; });
  const tHead = () => { fill('ink'); doc.rect(M, y, CW, 8, 'F'); F('sb', 7.6, 'white'); cols.forEach(c => { const x = c[2] === 'center' ? c.x + c[1] / 2 : c[2] === 'right' ? c.x + c[1] - 2.5 : c.x + 2.5; T(c[0], x, y + 5.3, { align: c[2] }); }); y += 8; };
  need(30); tHead();
  for(let i = 0; i < q.items.length; i++){ const it = q.items[i], L = C.lines[i], dw = cols[1][1] - 5, img = q.opt.photos && it.img ? await imgData(it.img, { max: 360, q: .82 }).catch(() => null) : null, tx = img ? 20 : 0;
    F('b', 9.4); const tl = wrap(it.title || it.model, dw - tx); F('r', 7.9); const dl = wrap(it.desc, dw - tx); const sl = it.specs && it.specs.length ? (F('r', 7.2), wrap(it.specs.map(s => s[0] + ' ' + (/^[A-Z][a-z]/.test(s[1]) ? s[1][0].toLowerCase() + s[1].slice(1) : s[1])).join('  ·  '), dw - tx)) : [];
    const disc = num(it.disc) ? `Less ${num(it.disc)}% discount: − ₹ ${inr(L.disc, 2)}` : '';
    const rh = Math.max(tl.length * lh(9.4) + dl.length * lh(7.9) + sl.length * lh(7.2) + (disc ? lh(7.6) : 0) + 7, img ? 22 : 0);
    if(need(rh + 2)) tHead();
    if(i % 2){ fill('polar'); doc.rect(M, y, CW, rh, 'F'); }
    let yy = y + 5.4; F('sb', 8.6, 'mute'); T(String(i + 1), cols[0].x + cols[0][1] / 2, yy, { align: 'center' });
    if(img){ const s = Math.min(17 / img.w, 17 / img.h); doc.addImage(img.data, 'JPEG', cols[1].x + 2.5 + (17 - img.w * s) / 2, y + 3, img.w * s, img.h * s); }
    const x1 = cols[1].x + 2.5 + tx; F('b', 9.4, 'ink'); T(tl, x1, yy); yy += tl.length * lh(9.4); F('r', 7.9, 'steel'); T(dl, x1, yy); yy += dl.length * lh(7.9);
    if(sl.length){ F('r', 7.2, 'blue'); T(sl, x1, yy); yy += sl.length * lh(7.2); } if(disc){ F('sb', 7.6, 'red'); T(disc, x1, yy); }
    F('r', 8.6, 'ink'); const vy = y + 5.4; T(it.hsn || '—', cols[2].x + cols[2][1] / 2, vy, { align: 'center' }); T(String(num(it.qty)), cols[3].x + cols[3][1] / 2, vy, { align: 'center' });
    T(inr(num(it.price), 2), cols[4].x + cols[4][1] - 2.5, vy, { align: 'right' }); F('sb', 8.8, 'ink'); T(inr(L.net, 2), cols[5].x + cols[5][1] - 2.5, vy, { align: 'right' });
    y += rh; stroke('line'); doc.setLineWidth(.2); doc.line(M, y, W - M, y); }
  y += 5;

  /* totals */
  const rows = [['Subtotal', C.sub], C.ldisc ? ['Less: item discounts', -C.ldisc] : null, C.spec ? ['Less: special discount', -C.spec] : null, q.freight === 'amt' ? ['Freight & transit insurance', C.frt] : null, ['Taxable value', C.taxable, 1],
    C.inter ? [`IGST @ ${C.rate}%`, C.igst] : [`CGST @ ${C.rate / 2}%`, C.cgst], C.inter ? null : [`SGST @ ${C.rate / 2}%`, C.sgst], C.round ? ['Round off', C.round] : null].filter(Boolean);
  const tw = 84, th = rows.length * 6 + 14; need(th + 4); const tx0 = W - M - tw, ty0 = y;
  rows.forEach((r, i) => { const yy = y + 4.6 + i * 6; F(r[2] ? 'sb' : 'r', 8.4, r[2] ? 'ink' : 'steel'); T(r[0], tx0 + 3, yy); F(r[2] ? 'sb' : 'r', 8.6, 'ink'); T((r[1] < 0 ? '− ' : '') + inr(Math.abs(r[1]), 2), W - M - 3, yy, { align: 'right' }); if(r[2]){ stroke('line'); doc.line(tx0 + 3, yy - 4.2, W - M - 3, yy - 4.2); } });
  y += rows.length * 6 + 1; fill('red'); doc.roundedRect(tx0, y, tw, 11, 1.8, 1.8, 'F'); F('sb', 8, 'white'); T('GRAND TOTAL', tx0 + 4, y + 7); F('b', 12.5, 'white'); T('₹ ' + inr(C.grand, 2), W - M - 4, y + 7.4, { align: 'right' });
  const lw = CW - tw - 6; fill('ice'); doc.roundedRect(M, ty0, lw, th - 2, 2, 2, 'F'); label('Amount in words', M + 5, ty0 + 6.5); F('b', 8.8, 'ink'); const aw = wrap(inWords(C.grand), lw - 10); T(aw, M + 5, ty0 + 11.5);
  let ny = ty0 + 11.5 + aw.length * lh(8.8) + 2; F('r', 7.6, 'steel');
  const fr = q.freight === 'incl' ? 'Freight and transit insurance to your site are included.' : q.freight === 'amt' ? 'Freight and transit insurance are charged as shown.' : 'Freight and transit insurance are extra, in the customer’s scope.';
  [C.inter ? `IGST applies (supply from ${S.state} to ${cu.state || 'another state'}).` : `CGST + SGST apply${cu.state ? ` (supply within ${S.state})` : ''}.`, fr].forEach(s => { wrap(s, lw - 10).forEach(t => { if(ny < ty0 + th - 4){ T(t, M + 5, ny); ny += lh(7.6); } }); });
  y = Math.max(y + 11, ty0 + th) + 8;

  /* technical highlights */
  const mach = q.items.filter(i => i.kind === 'm' && i.specs && i.specs.length);
  if(q.opt.specs && mach.length){ need(52 + ((mach[0].pts || []).length) * 4); F('d', 11.5, 'ink'); T('TECHNICAL HIGHLIGHTS', M, y); fill('red'); doc.rect(M, y + 2, 14, .9, 'F'); y += 8;
    mach.forEach(it => { const pts = (it.pts || []).slice(0, 3); F('r', 7.8); const pl = pts.map(p => wrap(p, CW - 8)); const ch = 26 + pl.reduce((a, l) => a + l.length * lh(7.8), 0) + (pts.length ? 2 : 0);
      need(ch + 4); stroke('line'); doc.setLineWidth(.25); doc.roundedRect(M, y, CW, ch, 2, 2, 'S');
      F('b', 9.6, 'ink'); T(it.title, M + 4, y + 6); const l = lineById(it.line) || {}; F('r', 7.6, 'mute'); T(`${l.t || ''} · ${it.sn}`, W - M - 4, y + 6, { align: 'right' });
      const n = it.specs.length, gw = (CW - 8 - (n - 1) * 3) / n; it.specs.forEach((s, k) => { const x = M + 4 + k * (gw + 3); fill('polar'); doc.roundedRect(x, y + 9, gw, 13.5, 1.5, 1.5, 'F'); F('b', 9.6, 'ink'); T(wrap(s[0], gw - 5)[0], x + 2.5, y + 15); F('r', 6.8, 'mute'); T(wrap(s[1], gw - 5).slice(0, 2), x + 2.5, y + 19); });
      let yy = y + 27.5; pl.forEach(ls => { F('r', 7.8, 'steel'); fill('red'); doc.circle(M + 5.2, yy - 1.1, .55, 'F'); T(ls, M + 7.5, yy); yy += ls.length * lh(7.8); });
      y += ch + 4; });
    F('r', 7, 'mute'); const fn = wrap('Key figures from the Berlin 2026 catalogue; where a range is offered they are the largest value in the series. Model-wise specifications are in the annexed catalogue pages.', CW); need(fn.length * 3.4 + 4); T(fn, M, y); y += fn.length * lh(7) + 6; }

  /* terms */
  const tList = K.terms.map(t => [t[1], String((q.terms || {})[t[0]] == null ? t[2] : q.terms[t[0]]).replace('{days}', q.days || 30), t[0]]).filter(t => t[1].trim());
  const def = Object.fromEntries(K.terms.map(t => [t[0], t[2]]));
  tList.forEach(t => { if(t[2] === 'freight' && t[1] === def.freight && q.freight !== 'excl') t[1] = q.freight === 'incl' ? 'Freight and transit insurance up to your site are included in the price. Unloading and positioning at site are in the customer’s scope.' : 'Freight and transit insurance up to your site are charged as shown above. Unloading and positioning at site are in the customer’s scope.'; });
  need(34); F('d', 11.5, 'ink'); T('TERMS & CONDITIONS', M, y); fill('red'); doc.rect(M, y + 2, 14, .9, 'F'); y += 8;
  tList.forEach(t => { F('r', 8.1); const tl = wrap(t[1], CW - 44); const h = tl.length * lh(8.1) + 2.6; need(h); F('sb', 8.1, 'ink'); T(t[0], M, y); F('r', 8.1, 'steel'); T(tl, M + 44, y); y += h; stroke('line'); doc.setLineWidth(.15); doc.line(M, y - 1.4, W - M, y - 1.4); y += 1.2; });
  y += 4;

  /* bank */
  if(q.opt.bank && S.bank && S.bank.acc){ need(32); fill('polar'); doc.roundedRect(M, y, CW, 28, 2, 2, 'F'); label('Bank details for payment', M + 5, y + 6.5);
    [['Account name', 'Berlin Machineries Pvt. Ltd.'], ['Bank', S.bank.name], ['Account no.', S.bank.acc], ['IFSC', S.bank.ifsc], ['Branch', S.bank.branch]].filter(r => r[1]).forEach((r, i) => { const x = M + 5 + (i % 3) * ((CW - 10) / 3), yy = y + 12 + Math.floor(i / 3) * 9; F('r', 6.8, 'mute'); T(r[0], x, yy); F('sb', 8.2, 'ink'); T(r[1], x, yy + 3.4); });
    y += 35; }

  /* closing + signature */
  F('r', 9); const cl2 = wrap(q.close, CW); need(cl2.length * lh(9) + 36); F('r', 9, 'steel'); T(cl2, M, y); y += cl2.length * lh(9) + 6;
  F('r', 9, 'ink'); T('Warm regards,', M, y); y += 5.5; F('b', 9.4, 'ink'); T('For Berlin Machineries Pvt. Ltd.', M, y); y += 13;
  stroke('line'); doc.setLineWidth(.3); doc.line(M, y - 3.5, M + 62, y - 3.5);
  F('b', 10, 'ink'); T(me.name || 'Sales team', M, y + 1); F('r', 8.2, 'steel'); T([me.desig, [me.phone, me.email].filter(Boolean).join(' · ')].filter(Boolean), M, y + 5.4);
  if(q.opt.pages){ const pg = qPages(q).filter(p => !q.pagesOff.includes(p.k)); if(pg.length){ F('r', 8, 'mute'); T(`Annexure: ${pg.length} catalogue page${pg.length > 1 ? 's' : ''} attached.`, W - M, y + 1, { align: 'right' }); } }

  /* annexure — catalogue pages */
  if(q.opt.pages){ const pg = qPages(q).filter(p => !q.pagesOff.includes(p.k));
    for(let i = 0; i < pg.length; i++){ const p = pg[i], im = await imgData(pageImg(p.c, p.p), { max: 1800, q: .8 }).catch(() => null); if(!im) continue;
      doc.addPage('a4', 'landscape'); const PW = 297, PH = 210; fill('red'); doc.rect(0, 0, PW, 1.6, 'F'); if(logo) doc.addImage(logo.data, 'PNG', M, 6, 30, 30 * logo.h / logo.w);
      F('sb', 8, 'ink'); T(`ANNEXURE ${i + 1}  ·  ${catById(p.c).t.toUpperCase()}  ·  PAGE ${p.p}`, PW - M, 10.5, { align: 'right' });
      const bw2 = PW - 2 * M, bh2 = PH - 16 - 14, s = Math.min(bw2 / im.w, bh2 / im.h), iw = im.w * s, ih = im.h * s; stroke('line'); doc.setLineWidth(.2); doc.rect(M + (bw2 - iw) / 2 - .3, 16 - .3, iw + .6, ih + .6, 'S'); doc.addImage(im.data, 'JPEG', M + (bw2 - iw) / 2, 16, iw, ih); } }

  /* footer on every page */
  const n = doc.getNumberOfPages();
  for(let i = 1; i <= n; i++){ doc.setPage(i); const PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight();
    stroke('line'); doc.setLineWidth(.25); doc.line(M, PH - 12.5, PW - M, PH - 12.5);
    F('r', 6.9, 'mute'); T(`Berlin Machineries Pvt. Ltd.  ·  ${K.company.web}  ·  ${K.company.email}  ·  ${K.company.phone}`, M, PH - 8.6);
    T(`${q.no}  ·  Page ${i} of ${n}`, PW - M, PH - 8.6, { align: 'right' }); F('r', 6, 'mute'); T('Computer-generated quotation. Specifications may change without notice; the figures in this quotation are those offered.', M, PH - 5.2); }
  return doc.output('blob');
}

/* ---------- Bitrix24: attach sent quotations to the customer's lead / deal ---------- */
async function b24Quotes(){ const c = B24.cfg(); if(!B24.ready(c) || c.blind || c.qAttach === false) return 0; let n = 0;
  for(const q of QS.filter(x => x.b24 && x.b24.state === 'pending')){ const v = custOf(q.cid), b = v && v.b24; if(!b || !b.id || b.state !== 'sent'){ continue; }
    try{ const blob = await quotePdf(q), C = qCalc(q);
      await B24.call('crm.timeline.comment.add', { fields: { ENTITY_ID: b.id, ENTITY_TYPE: b.type || 'lead', COMMENT: `Quotation ${q.no} · ₹ ${inr(C.grand)} incl. GST · ${q.subject || qSubject(q)} · sent by ${q.by || 'sales team'}`, FILES: [[qFileName(q), await blobB64(blob)]] } });
      await B24.call(b.type === 'deal' ? 'crm.deal.update' : 'crm.lead.update', { id: b.id, fields: { OPPORTUNITY: C.grand, CURRENCY_ID: 'INR' } }).catch(() => {});
      q.b24 = { state: 'sent', at: new Date().toISOString() }; await saveQ(q); n++;
    }catch(e){ if(e.net) break; q.b24 = { state: 'error', err: e.message }; await saveQ(q); } }
  return n; }

/* ================= SETTINGS (tabs) ================= */
const STABS = [['device', 'This device'], ['team', 'Team'], ['quote', 'Quotation'], ['prices', 'Price book'], ['messages', 'Messages'], ['crm', 'Bitrix24'], ['data', 'Data']];
let STAB = 'device';
const adminNote = () => TEAM.isAdmin() ? '' : `<p class="note" style="margin-bottom:14px">${I.lock} Only an admin can change this. You are signed in as <b>${esc(ME().name || 'no one')}</b>.</p>`;
const ro = () => TEAM.isAdmin() ? '' : 'disabled';
ROUTES.settings = tab => { STAB = STABS.some(t => t[0] === tab) ? tab : STAB;
  const head = `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Settings</h2></div><div class="stabs">${STABS.map(t => `<a href="#settings/${t[0]}" class="${STAB === t[0] ? 'on' : ''}">${t[1]}</a>`).join('')}</div>`;
  return head + (SET_HTML[STAB] || SET_HTML.device)() + `<p class="foot">Berlin Sales Kit · catalogues 2026 · ${esc(K.company.web)}</p>`; };
AFTER.settings = () => { if(!VS_READY){ loadVS().then(() => { if(location.hash.startsWith('#settings')) route(); }); } (SET_AFTER[STAB] || (() => {}))(); };
const SET_HTML = {}, SET_AFTER = {};

SET_HTML.device = () => { const m = ME(), o = OCC();
  return `<div class="twocol"><div class="box"><h3>Signed in</h3><div class="mecard" style="margin:6px 0 14px">${av(m, 'lg')}<div><b style="font-size:18px">${esc(m.name || 'Not set')}</b><div style="color:var(--steel)">${esc([m.desig, m.region].filter(Boolean).join(' · '))}</div></div></div>
      <div class="btnrow" style="margin-top:0"><button class="pill" id="dWho">${I.users} Switch user</button>${m.id ? `<button class="pill" id="dMe">${IC.edit} Edit my profile</button>` : ''}</div>
      <label class="chk" style="margin-top:16px"><input type="checkbox" id="dShared" ${store.get('shared', false) ? 'checked' : ''}> Shared device — ask who is using the kit each time it is unlocked</label>
      <h3 style="margin-top:24px">Now</h3><button class="occbar" id="dOcc2"><span class="mono">Occasion</span><b>${esc(mtName(o.type))}${o.name ? ' · ' + esc(o.name) : ''}</b><span class="red">Change ${I.r}</span></button>
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Showcase loop starts after idle — exhibitions only (minutes, 0 = off)<input class="inp" id="meI" type="number" min="0" max="60" value="${store.get('idle', 3)}" style="max-width:200px"></label>
      <h3 style="margin-top:24px">Team PIN</h3><p>The PIN that unlocks the kit on this device.</p><div class="btnrow"><input class="inp" id="pinN" inputmode="numeric" maxlength="6" placeholder="New 6-digit PIN" style="width:200px"><button class="pill" id="pinS">Change PIN</button><button class="pill" id="lockB">${I.lock} Lock now</button></div></div>
    <div><div class="box" style="margin-bottom:16px"><h3>Look</h3><p class="cnote" style="margin-top:0">Your own choice — each salesperson keeps theirs on this device.</p>${themeCards()}</div>
    <div class="box"><h3>Offline</h3><p>Save every catalogue page, PDF, the card reader and the PDF engine on this device so the kit — and quotations — work without internet (about 75 MB).</p><div class="btnrow"><button class="pill dark" id="offB">${I.dl} Save everything for offline</button></div><div id="offS" class="mono" style="margin-top:10px;text-transform:none;letter-spacing:0"></div>
      <h3 style="margin-top:24px">Install</h3><p><b>iPad / iPhone:</b> in Safari tap Share → Add to Home Screen. <b>Android:</b> in Chrome tap ⋮ → Install app. Then always open the kit from that icon — customers and quotations are stored inside the installed app.</p>
      <h3 style="margin-top:24px">Sending PDFs on WhatsApp</h3><p>Step 1 opens the customer’s chat with the formal message typed in. Step 2 hands the PDF to WhatsApp through the share sheet — choose WhatsApp, then the same chat. On a computer the PDF downloads; drag it into WhatsApp Web.</p></div></div></div>`; };
SET_AFTER.device = () => {
  $('#dWho').onclick = () => whoPick(true); const me = $('#dMe'); if(me) me.onclick = () => memberSheet(ME().id, true);
  $('#dShared').onchange = e => { store.set('shared', e.target.checked); toast(e.target.checked ? 'The kit will ask who is using it' : 'The kit remembers the last user'); };
  $('#dOcc2').onclick = () => occSheet();
  $('#meI').onchange = e => { store.set('idle', Math.max(0, +e.target.value || 0)); armIdle(); toast('Saved'); };
  $('#offB').onclick = () => offline($('#offS')); offStatus($('#offS'));
  $('#pinS').onclick = async () => { const p = $('#pinN').value.trim(); if(!/^\d{6}$/.test(p)){ toast('Enter 6 digits'); return; } store.set('pin', await sha(p)); $('#pinN').value = ''; toast('Team PIN changed on this device'); };
  $('#lockB').onclick = async () => { sessionStorage.removeItem('kit.ok'); sessionStorage.removeItem('kit.who'); await lockScreen(); await ensureWho(); route(); };
};

SET_HTML.team = () => { const t = TEAM.list(), adm = TEAM.isAdmin();
  return `${adminNote()}<div class="twocol"><div class="box"><div class="bh"><h3>Sales team · ${t.length}</h3>${adm ? `<button class="pill red" id="tAdd">${I.plus} Add member</button>` : ''}</div>
      <div class="tlist">${t.map(m => `<button class="trow" data-tm="${m.id}" ${adm || m.id === ME().id ? '' : 'disabled'}>${av(m)}<div><b>${esc(m.name)}</b>${m.id === ME().id ? ' <span class="bx ok">you</span>' : ''}<small>${esc([m.desig, m.region, m.phone].filter(Boolean).join(' · '))}</small></div><span class="bx ${m.role === 'admin' ? 'err' : 'off'}">${m.role === 'admin' ? 'Admin' : 'Sales'}</span>${m.pin ? `<span class="bx off">${I.lock} PIN</span>` : ''}</button>`).join('') || '<p class="note">No one yet.</p>'}</div>
      <p class="cnote">Each member’s name and number go on their messages and quotations, quotation numbers carry their code, and Bitrix24 enquiries are assigned to their Bitrix24 user. Give admins a personal PIN so only they can change prices and terms.</p></div>
    <div class="box"><h3>Set up other devices</h3><p>Make a setup file here — team, price book, quotation terms and messages — and open it on every iPad and phone in Settings → Team → Import. Send it privately: it contains prices.</p>
      <label class="chk" style="margin-top:12px"><input type="checkbox" id="xB24" ${adm ? '' : 'disabled'}> Include the Bitrix24 connection (the webhook works like a password)</label>
      <div class="btnrow"><button class="pill dark" id="xExp" ${ro()}>${I.share} Share setup file</button><label class="pill ${adm ? '' : 'dis'}">${I.dl} Import setup file<input type="file" accept=".json,application/json" id="xImp" hidden ${ro()}></label></div>
      <p class="cnote">Customers and quotations are not in the setup file — every device keeps its own, and Bitrix24 brings the enquiries together.</p></div></div>`; };
SET_AFTER.team = () => { const a = $('#tAdd'); if(a) a.onclick = () => memberSheet(null);
  $$('[data-tm]').forEach(b => b.onclick = () => memberSheet(b.dataset.tm, b.dataset.tm === ME().id && !TEAM.isAdmin()));
  $('#xExp').onclick = () => exportSetup($('#xB24').checked);
  $('#xImp').onchange = e => { const f = e.target.files[0]; if(f) importSetup(f); e.target.value = ''; }; };
function memberSheet(id, self){ const t = TEAM.list(), m = id ? TEAM.get(id) : { id: uid36(), role: t.length ? 'sales' : 'admin' }, adm = TEAM.isAdmin(), lastAdmin = m.role === 'admin' && t.filter(x => x.role === 'admin').length === 1;
  const d = sheetEl(`<div class="shd"><h2 class="disp" style="font-size:28px;margin:0">${id ? 'Edit member' : 'Add a team member'}</h2><button class="icon" data-x>${I.x}</button></div>
    <form id="tmF" class="vform" style="margin-top:12px"><label>Name *<input class="inp" name="name" value="${esc(m.name || '')}"></label><label>Designation<input class="inp" name="desig" value="${esc(m.desig || '')}" placeholder="e.g. Sales Engineer"></label>
      <label>Mobile<input class="inp" name="phone" inputmode="tel" value="${esc(m.phone || '')}"></label><label>E-mail<input class="inp" name="email" inputmode="email" autocapitalize="off" value="${esc(m.email || '')}"></label>
      <label>Region<input class="inp" name="region" value="${esc(m.region || '')}" placeholder="e.g. Pune · West"></label><label>Code on quotation numbers<input class="inp" name="code" maxlength="4" autocapitalize="characters" value="${esc(m.code || ini(m.name || ''))}"></label>
      ${adm ? `<label>Role<select class="inp" name="role" ${lastAdmin ? 'disabled' : ''}><option value="sales" ${m.role !== 'admin' ? 'selected' : ''}>Sales — sends catalogues and quotations</option><option value="admin" ${m.role === 'admin' ? 'selected' : ''}>Admin — also team, prices, terms</option></select></label>
      <label>Bitrix24 user ID<input class="inp" name="b24" inputmode="numeric" value="${esc(m.b24 || '')}" placeholder="Enquiries are assigned to them"></label>
      <label>Monthly order target (₹)<input class="inp" name="target" inputmode="numeric" value="${m.target || ''}" placeholder="e.g. 5000000 — drives the desk gauge"></label>` : ''}
      <label class="wide">Personal PIN (4 digits, optional)<input class="inp" name="pin" inputmode="numeric" maxlength="4" placeholder="${m.pin ? 'PIN set — type a new one to change, or 0000 to remove' : 'Leave empty for no PIN'}"></label></form>
    <div class="btnrow"><button class="pill red" id="tmS">Save</button>${id && adm && !lastAdmin && id !== ME().id ? `<button class="pill" id="tmD" style="margin-left:auto">${I.trash} Remove</button>` : ''}</div>`, '', 760);
  d.addEventListener('click', async e => { if(e.target.closest('[data-x]')){ d.remove(); return; }
    if(e.target.closest('#tmS')){ const f = Object.fromEntries(new FormData($('#tmF', d)).entries()); if(!f.name.trim()){ toast('Add the name'); return; }
      Object.assign(m, { name: f.name.trim(), desig: f.desig.trim(), phone: f.phone.trim(), email: f.email.trim().toLowerCase(), region: f.region.trim(), code: (f.code || ini(f.name)).trim().toUpperCase() });
      if(adm){ if(f.role && !lastAdmin) m.role = f.role; m.b24 = (f.b24 || '').replace(/\D/g, ''); m.target = num(f.target); }
      if(f.pin){ if(f.pin === '0000'){ delete m.pin; } else if(/^\d{4}$/.test(f.pin)){ m.pin = await memberHash(m, f.pin); m.pinLen = 4; } else { toast('PIN must be 4 digits'); return; } }
      const list = TEAM.list(), i = list.findIndex(x => x.id === m.id); if(i < 0) list.push(m); else list[i] = m; TEAM.save(list); if(!store.get('uid', '')) store.set('uid', m.id); d.remove(); route(); toast('Saved'); }
    const del = e.target.closest('#tmD'); if(del){ if(!del.dataset.armed){ del.dataset.armed = 1; del.classList.add('red'); del.lastChild.textContent = ' Tap again to remove'; return; } TEAM.save(TEAM.list().filter(x => x.id !== m.id)); d.remove(); route(); toast(m.name + ' removed from this device'); } });
}
function exportSetup(withB24){ const b = store.get('b24', null), setup = { kind: 'berlin-sales-kit-setup', v: 1, at: new Date().toISOString(), by: ME().name, team: TEAM.list(), qset: store.get('qset', {}), prices: PRICES(), extras: EXTRAS(), tpl: store.get('tpl', {}) };
  if(withB24 && b) setup.b24 = b;
  shareFiles([new File([JSON.stringify(setup, null, 1)], `Berlin Sales Kit setup ${ymd()}.json`, { type: 'application/json' })], 'Berlin Sales Kit setup'); }
async function importSetup(file){ let s; try{ s = JSON.parse(await file.text()); }catch(e){ toast('That is not a setup file'); return; }
  if(!s || s.kind !== 'berlin-sales-kit-setup'){ toast('That is not a Berlin Sales Kit setup file'); return; }
  const d = sheetEl(`<h2 class="disp" style="font-size:28px;margin:0 0 6px">Import setup</h2><p style="color:var(--steel)">From ${esc(s.by || 'a colleague')} · ${esc(fmtD(s.at))}</p>
    <ul class="tick">${[[s.team && s.team.length, `${(s.team || []).length} team members`], [s.prices && Object.keys(s.prices).length, `${Object.keys(s.prices || {}).length} prices`], [s.qset && Object.keys(s.qset).length, 'Quotation setup and terms'], [s.tpl && Object.keys(s.tpl).length, 'Message texts'], [s.b24, 'Bitrix24 connection']].filter(x => x[0]).map(x => `<li>${esc(x[1])}</li>`).join('')}</ul>
    <p class="cnote">This replaces the same settings on this device. Customers and quotations here are kept.</p><div class="btnrow"><button class="pill red" id="iY">Import</button><button class="pill" data-x>Cancel</button></div>`, '', 600);
  d.addEventListener('click', e => { if(e.target.closest('[data-x]')){ d.remove(); return; } if(!e.target.closest('#iY')) return;
    if(s.team) store.set('team', s.team); if(s.qset) store.set('qset', s.qset); if(s.prices) store.set('prices', s.prices); if(s.extras) store.set('extras', s.extras); if(s.tpl) store.set('tpl', s.tpl); if(s.b24) store.set('b24', s.b24);
    d.remove(); if(!TEAM.cur()) whoPick(false).then(route); else { paintMe(); route(); } toast('Setup imported'); }); }

SET_HTML.quote = () => { const S = QSET(), r = ro();
  return `${adminNote()}<div class="twocol"><div class="box"><h3>Company on the quotation</h3><div class="vform" style="grid-template-columns:1fr 1fr">
      <label class="wide">Address line<input class="inp" data-s="addr" value="${esc(S.addr)}" ${r} placeholder="Plot, area, Pimpri, Pune 411018, Maharashtra"></label><label>Company GSTIN<input class="inp" data-s="gstin" value="${esc(S.gstin)}" ${r} autocapitalize="characters" maxlength="15"></label>
      <label>State of supply<select class="inp" data-s="state" ${r}>${STATES.map(s => `<option ${S.state === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
      <label>Number prefix<input class="inp" data-s="prefix" value="${esc(S.prefix)}" ${r}></label><label>Default validity (days)<input class="inp" data-s="days" data-n inputmode="numeric" value="${S.days}" ${r}></label><label>Default GST (%)<input class="inp" data-s="gst" data-n inputmode="decimal" value="${S.gst}" ${r}></label></div>
      <p class="cnote">Numbers look like <b>${esc(S.prefix)}/${FY()}/${esc((ME().code || ini(ME().name) || 'XX').toUpperCase())}/0001</b> — prefix, financial year, salesperson code, running number.</p>
      <h3 style="margin-top:20px">Bank details</h3><div class="vform"><label>Bank<input class="inp" data-s="bank.name" value="${esc(S.bank.name)}" ${r}></label><label>Account number<input class="inp" data-s="bank.acc" value="${esc(S.bank.acc)}" ${r}></label><label>IFSC<input class="inp" data-s="bank.ifsc" value="${esc(S.bank.ifsc)}" ${r} autocapitalize="characters"></label><label>Branch<input class="inp" data-s="bank.branch" value="${esc(S.bank.branch)}" ${r}></label></div>
      <h3 style="margin-top:20px">PDF defaults</h3><div class="qopts">${[['photos', 'Machine photos'], ['specs', 'Technical highlights'], ['pages', 'Catalogue pages annexure'], ['showBank', 'Bank details']].map(o => `<label class="chk"><input type="checkbox" data-s="${o[0]}" data-b ${S[o[0]] ? 'checked' : ''} ${r}> ${o[1]}</label>`).join('')}</div></div>
    <div class="box"><h3>Standard letter &amp; terms</h3><p class="cnote" style="margin-top:0">Every new quotation starts with this text. The salesperson can still edit it for one customer.</p>
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Opening paragraph<textarea class="inp" data-s="intro" rows="3" ${r}>${esc(S.intro)}</textarea></label>
      ${K.terms.map(t => `<label class="flbl" style="display:flex;flex-direction:column;gap:6px">${esc(t[1])}<textarea class="inp" data-s="terms.${t[0]}" rows="2" ${r}>${esc(S.terms[t[0]])}</textarea></label>`).join('')}
      <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Closing paragraph<textarea class="inp" data-s="close" rows="3" ${r}>${esc(S.close)}</textarea></label>
      <p class="cnote">{days} is replaced with the validity. These are starting texts — please have them checked by accounts before the first quotation goes out.</p></div></div>`; };
SET_AFTER.quote = () => { const v = $('.view'); const upd = t => { if(!t.dataset.s) return; const s = store.get('qset', {}), ks = t.dataset.s.split('.'); let o = s; while(ks.length > 1){ const k = ks.shift(); o = o[k] = o[k] || {}; }
    o[ks[0]] = t.dataset.b != null ? t.checked : t.dataset.n != null ? num(t.value) : t.value; store.set('qset', s); };
  v.addEventListener('change', e => { upd(e.target); toast('Saved'); }); v.addEventListener('input', e => { if(e.target.tagName !== 'SELECT' && e.target.type !== 'checkbox') upd(e.target); }); };

SET_HTML.prices = () => { const P = PRICES(), X = EXTRAS(), r = ro(), set = Object.keys(P).filter(k => P[k]).length;
  return `${adminNote()}<p class="note" style="margin-bottom:14px">${I.lock} Prices stay on this device and in the setup file you share privately. They are never published on the website.</p>
  <div class="box" style="margin-bottom:16px"><div class="bh"><h3>Machines</h3><span class="mono">${set} price${set === 1 ? '' : 's'} set</span></div><p class="cnote" style="margin-top:0">Basic price per machine, before GST, in ₹. A quotation picks it up when the model is chosen; the salesperson can still change it.</p>
    ${K.lines.map(l => `<details class="pbl"><summary><span class="w disp">${l.word}</span><b>${esc(l.t)}</b><span class="mono">${l.series.reduce((a, s) => a + (K.models[`${l.id}|${s.n}`] || []).filter(m => P[`${l.id}|${s.n}|${m}`]).length, 0)} set</span></summary>
      ${l.series.map(s => `<div class="pser"><b>${esc(s.n)}</b><div class="prow">${(K.models[`${l.id}|${s.n}`] || []).map(m => `<label><span>${esc(m)}</span><input class="inp" data-pk="${esc(`${l.id}|${s.n}|${m}`)}" inputmode="decimal" placeholder="₹" value="${P[`${l.id}|${s.n}|${m}`] || ''}" ${r}></label>`).join('')}</div></div>`).join('')}</details>`).join('')}</div>
  <div class="box"><div class="bh"><h3>Accessories &amp; services</h3>${TEAM.isAdmin() ? `<button class="pill" id="pxA">${I.plus} Add</button>` : ''}</div>
    <div class="pxl">${X.map((x, i) => `<div class="pxr"><input class="inp" data-px="${i}|n" value="${esc(x.n)}" ${r}><input class="inp" data-px="${i}|hsn" value="${esc(x.hsn || '')}" placeholder="HSN/SAC" ${r}><input class="inp" data-px="${i}|price" inputmode="decimal" placeholder="₹" value="${x.price || ''}" ${r}>${TEAM.isAdmin() ? `<button class="icon" data-pxd="${i}">${I.trash}</button>` : ''}</div>`).join('')}</div></div>`; };
SET_AFTER.prices = () => { const v = $('.view');
  v.addEventListener('input', e => { const t = e.target;
    if(t.dataset.pk){ const P = PRICES(); const n = num(t.value); if(n) P[t.dataset.pk] = n; else delete P[t.dataset.pk]; store.set('prices', P); }
    if(t.dataset.px){ const X = EXTRAS(), [i, k] = t.dataset.px.split('|'); X[+i][k] = k === 'price' ? num(t.value) : t.value; store.set('extras', X); } });
  v.addEventListener('click', e => { if(e.target.closest('#pxA')){ const X = EXTRAS(); X.push({ id: uid36(), n: 'New item', hsn: '', price: 0 }); store.set('extras', X); route(); }
    const dl = e.target.closest('[data-pxd]'); if(dl){ const X = EXTRAS(); X.splice(+dl.dataset.pxd, 1); store.set('extras', X); route(); } }); };

SET_HTML.messages = () => `${adminNote()}<p class="cnote" style="margin:0 0 14px">Formal texts used when you send catalogues, quotations and follow-ups on WhatsApp or e-mail. Placeholders: {name} {company} {when} {interest} {catalogues} {items} {subject} {qno} {qdate} {total} {valid} {signature}. Put *stars* around words for bold on WhatsApp.</p>
  <div class="msgs">${MSGS().map(m => `<div class="box"><div class="bh"><h3>${esc(m.name)}</h3>${m.edited ? `<button class="pill" data-tr="${m.id}" ${ro()}>Reset</button>` : '<span class="mono">Standard</span>'}</div><textarea class="inp msg" data-tp="${m.id}" rows="12" ${ro()}>${esc(m.text)}</textarea></div>`).join('')}</div>`;
SET_AFTER.messages = () => { const v = $('.view');
  v.addEventListener('input', e => { const t = e.target; if(!t.dataset.tp) return; const o = store.get('tpl', {}); o[t.dataset.tp] = t.value; store.set('tpl', o); });
  v.addEventListener('click', e => { const b = e.target.closest('[data-tr]'); if(!b) return; const o = store.get('tpl', {}); delete o[b.dataset.tr]; store.set('tpl', o); route(); toast('Standard text restored'); }); };

SET_HTML.crm = () => { const c = B24.cfg(), host = c.url ? B24.host(c) : '', offN = VS.filter(v => !v.b24 || v.b24.state === 'off').length;
  const srcs = c.srcs && c.srcs.length ? c.srcs : [['TRADE_SHOW', 'Trade show / exhibition'], ['OTHER', 'Other']], cats = c.cats && c.cats.length ? c.cats : [['0', 'General']];
  const st = !c.url ? ['off', 'Not set up'] : !c.on ? ['off', 'Switched off'] : c.blind ? ['wait', 'Connected · no confirmation'] : ['ok', 'Connected'];
  return `${adminNote()}<div class="box"><div class="b24h"><h3 style="margin:0">Bitrix24 CRM</h3><span class="bx ${st[0]}">${st[1]}</span></div>
     <p>Each customer enquiry is sent to your Bitrix24 as soon as the device is online — from exhibitions, customer visits and office meetings alike. If the Wi-Fi drops, enquiries wait safely and go when it is back. Each one is assigned to the salesperson’s Bitrix24 user (Settings → Team).</p>
     <label class="chk" style="margin-top:14px"><input type="checkbox" id="bOn" ${c.on || !c.url ? 'checked' : ''} ${ro()}> Send customer enquiries to Bitrix24</label>
     <div class="flbl">Inbound webhook URL</div>${host ? `<div class="masked" id="bMask"><span>${esc(host)} · key hidden</span><button class="pill" id="bChg" ${ro()}>Change</button></div>` : ''}
     <input class="inp" id="bUrl" ${host ? 'hidden' : ''} style="width:100%" placeholder="https://yourcompany.bitrix24.in/rest/1/abc123xyz/" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="url" ${ro()}>
     <div class="flbl">Create each customer in Bitrix24 as</div><div class="seg" id="bMode"><button class="${c.mode !== 'deal' ? 'on' : ''}" data-v="lead">Lead</button><button class="${c.mode === 'deal' ? 'on' : ''}" data-v="deal">Deal + contact + company</button></div>
     <div class="vform" style="margin-top:12px"><label>Source · exhibitions<select class="inp" id="bSrc">${srcs.map(x => `<option value="${esc(x[0])}" ${x[0] === c.src ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>
       <label>Source · visits, meetings, calls<select class="inp" id="bSrc2">${srcs.map(x => `<option value="${esc(x[0])}" ${x[0] === (c.src2 || 'OTHER') ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>
       <label id="bCatW" ${c.mode === 'deal' ? '' : 'hidden'}>Deal pipeline<select class="inp" id="bCat">${cats.map(x => `<option value="${esc(x[0])}" ${String(x[0]) === String(c.cat) ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>
       <label>Default responsible user ID<input class="inp" id="bUser" inputmode="numeric" placeholder="Webhook owner" value="${esc(c.user || '')}"></label></div>
     <label class="chk" style="margin-top:12px"><input type="checkbox" id="bPh" ${c.photos ? 'checked' : ''}> Also attach card and sheet photos to the Bitrix24 record</label>
     <label class="chk" style="margin-top:8px"><input type="checkbox" id="bQa" ${c.qAttach !== false ? 'checked' : ''}> Attach each quotation PDF you send to the customer’s lead / deal and set its value</label>
     <div class="btnrow"><button class="pill red" id="bSave" ${ro()}>Save &amp; test connection</button>${c.url && c.on ? `<button class="pill" data-syncpill>${IC.sync}<span>Sync now</span></button>` : ''}${c.url && c.on && offN ? `<button class="pill" id="bOld">Send ${offN} earlier customer${offN > 1 ? 's' : ''}</button>` : ''}</div>
     <div id="bRes">${c.blind ? '<p class="note" style="margin-top:12px">Bitrix24 accepts enquiries from this device but does not let it read the reply, so the kit cannot confirm each one, and quotations cannot be attached. Check the first few in Bitrix24.</p>' : ''}</div>
     <details class="help"><summary>How to get the webhook URL (once, about 2 minutes)</summary><ol><li>In Bitrix24 open <b>Developer resources → Other → Inbound webhook</b>.</li><li>Under permissions tick <b>CRM (crm)</b> only, then <b>Save</b>.</li><li>Copy the webhook URL and paste it above, then tap <b>Save &amp; test connection</b>.</li><li>Create it while signed in as a user who is allowed to add leads.</li></ol>
       <p>On a Bitrix24 set to simple CRM (no leads), choose <b>Deal + contact + company</b>, or keep Lead — Bitrix24 turns it into a deal automatically.</p><p>The webhook URL works like a password. It is stored only on this device, never in the kit’s public files. If a device is lost, delete that webhook in Bitrix24 and make a new one.</p></details></div>`; };
SET_AFTER.crm = () => {
  let mode = B24.cfg().mode === 'deal' ? 'deal' : 'lead';
  $('#bMode').onclick = e => { const b = e.target.closest('[data-v]'); if(!b || !TEAM.isAdmin()) return; mode = b.dataset.v; $$('#bMode button').forEach(x => x.classList.toggle('on', x === b)); $('#bCatW').hidden = mode !== 'deal'; };
  const chg = $('#bChg'); if(chg) chg.onclick = () => { $('#bMask').hidden = true; $('#bUrl').hidden = false; $('#bUrl').focus(); };
  const quick = () => { const c = B24.cfg(); Object.assign(c, { photos: $('#bPh').checked, qAttach: $('#bQa').checked, src: $('#bSrc').value, src2: $('#bSrc2').value, user: $('#bUser').value.replace(/\D/g, '') }); store.set('b24', c); };
  ['#bPh', '#bQa', '#bSrc', '#bSrc2', '#bUser'].forEach(s => { const el = $(s); if(el) el.onchange = () => { if(TEAM.isAdmin()){ quick(); toast('Saved'); } }; });
  $('#bSave').onclick = async () => {
    const old = B24.cfg(), raw = ($('#bUrl').hidden ? old.url : $('#bUrl').value.trim()) || '';
    const m = raw.match(/^(https:\/\/[^/\s]+\/rest\/\d+\/[A-Za-z0-9_]+)(?:\/.*)?$/);
    if(!m){ toast(raw ? 'That is not a Bitrix24 webhook URL' : 'Paste the webhook URL first'); $('#bUrl').hidden = false; $('#bUrl').focus(); return; }
    const c = Object.assign({}, old, { url: m[1] + '/', on: $('#bOn').checked, mode, src: $('#bSrc').value, src2: $('#bSrc2').value, cat: $('#bCat').value, user: $('#bUser').value.replace(/\D/g, ''), photos: $('#bPh').checked, qAttach: $('#bQa').checked, blind: false });
    if(c.url !== old.url){ c.srcs = null; c.cats = null; }
    $('#bRes').innerHTML = '<p class="note" style="margin-top:12px">Testing the connection…</p>';
    const r = await b24Test(c); if(!r.ok && !r.net) c.on = false;
    if(c.srcs && c.srcs.length && !c.srcs.some(x => x[0] === c.src2)) c.src2 = (c.srcs.find(x => x[0] === 'OTHER') || c.srcs[0])[0];
    store.set('b24', c); route();
    $('#bRes').innerHTML = r.ok ? `<p class="note ok" style="margin-top:12px"><b>Connected to ${esc(B24.host(c))}.</b> ${r.blind ? 'Bitrix24 accepts enquiries but does not let the device read replies, so each one cannot be confirmed. Leads mode is used.' : 'New customers will go to Bitrix24 as ' + (c.mode === 'deal' ? 'deals.' : 'leads.')}</p>`
      : r.net ? `<p class="note" style="margin-top:12px"><b>Saved, but not tested:</b> ${esc(r.msg)}. Enquiries will be sent when the device is online.</p>`
      : `<p class="note" style="margin-top:12px"><b>Bitrix24 refused the connection:</b> ${esc(r.msg)}. Sending is switched off until this is fixed.</p>`;
    if(r.ok) b24Sync(); };
  const bo = $('#bOld'); if(bo) bo.onclick = async () => { for(const v of VS.filter(x => !x.b24 || x.b24.state === 'off')){ v.b24 = Object.assign(v.b24 || {}, { state: 'pending' }); await saveV(v); } route(); b24Sync(true); };
  $$('[data-syncpill]').forEach(b => b.onclick = () => b24Sync(true)); paintSync();
};

SET_HTML.data = () => `<div class="twocol"><div class="box"><h3>Customers on this device</h3><p id="vStat">Checking…</p><div class="btnrow"><button class="pill" id="vBk">${I.dl} Export / backup</button><button class="pill" id="vClr">Delete all customer data…</button></div></div>
  <div class="box"><h3>Quotations on this device</h3><p>${QS_READY ? `${QS.length} quotation${QS.length === 1 ? '' : 's'} · ₹ ${inr(QS.reduce((a, q) => a + (q.total || 0), 0))} in total.` : 'Loading…'}</p><div class="btnrow"><button class="pill" id="qBk">${I.dl} Export quotations (.csv)</button></div><p class="cnote">To keep a quotation PDF, download it from the quotation — or let Bitrix24 store it on the customer’s record.</p></div></div>`;
SET_AFTER.data = () => { if(!QS_READY) loadQS().then(() => { if(location.hash.startsWith('#settings/data')) route(); });
  $('#vBk').onclick = () => exportSheet(); $('#qBk').onclick = () => quotesCsv();
  $('#vClr').onclick = e => { const b = e.currentTarget, unsent = VS.filter(v => v.b24 && ['pending', 'update', 'error'].includes(v.b24.state)).length;
    if(!b.dataset.armed){ b.dataset.armed = 1; b.classList.add('red'); b.textContent = unsent ? `${unsent} not in Bitrix24 yet — tap again to delete anyway` : 'Tap again to delete everything'; setTimeout(() => { if(b.isConnected){ delete b.dataset.armed; b.classList.remove('red'); b.textContent = 'Delete all customer data…'; } }, 4000); return; }
    DB.clear('visitors').then(() => DB.clear('photos')).then(() => { VS = []; toast('All customer data deleted from this device'); route(); }); };
  (async () => { const el = $('#vStat'); if(!el) return; const n = VS.length, p = VS.reduce((a, v) => a + (v.photos || []).length, 0); let sz = '';
    try{ if(navigator.storage && navigator.storage.estimate){ const e = await navigator.storage.estimate(); sz = ` · the kit uses ${Math.round((e.usage || 0) / 1048576)} MB of this device`; } }catch(er){}
    let per = ''; try{ if(navigator.storage && navigator.storage.persisted) per = (await navigator.storage.persisted()) ? ' · protected from automatic clean-up' : ''; }catch(er){}
    el.textContent = `${n} customer${n === 1 ? '' : 's'} and ${p} photo${p === 1 ? '' : 's'}${sz}${per}. ${store.get('lastBackup', '') ? 'Last backup ' + new Date(store.get('lastBackup')).toLocaleString('en-IN') + '.' : 'No backup made yet.'}`; })(); };

/* ---------- phone "More" sheet ---------- */
function moreSheet(){ const d = sheetEl(`<div class="mlist">${[['#ind', I.factory, 'Industries', 'What the customer makes → which machine'], ['#finder', I.target, 'Machine finder', 'Tap through to the right machine'], ['#calc', I.calc, 'Calculators', 'Taper, cutting time, fit, spindle speed'], ['#answers', I.chat, 'Answers', 'Searches every catalogue page'], ['expo', I.play, 'Showcase loop', 'Full-screen attract mode for a stall or showroom'], ['#settings', I.gear, 'Settings', 'Team, price book, quotation, Bitrix24']].map(x => `<button data-go="${x[0]}">${x[1]}<span><b>${x[2]}</b><small>${x[3]}</small></span>${I.r}</button>`).join('')}</div>`, '', 560);
  d.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if(!b) return; d.remove(); if(b.dataset.go === 'expo') attract(); else location.hash = b.dataset.go; }); }

ROUTES.customers = (...a) => ROUTES.visitors(...a); AFTER.customers = (...a) => AFTER.visitors(...a);
function paintDue(){ if(!VS_READY) return; const me = ME(), n = VS.filter(v => dueOf(v) && (!me.id || v.uid === me.id || (!v.uid && v.by === me.name))).length; $$('[data-due]').forEach(b => { b.hidden = !n; b.textContent = n; }); }

/* ================= GLOBAL CLICKS ================= */
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if(v){ e.preventDefault(); const [c, p] = v.dataset.view.split('|'); viewer(c, p); return; }
  const o = e.target.closest('[data-open]'); if(o){ e.preventDefault(); const cid = o.dataset.open;
    if(SEL){ SEL.has(cid) ? SEL.delete(cid) : SEL.add(cid); const y = window.scrollY; route(); window.scrollTo(0, y); return; } viewer(cid, 1); return; }
  const s = e.target.closest('[data-series]'); if(s){ e.preventDefault(); const [l, i] = s.dataset.series.split('|'); seriesSheet(l, i); return; }
  const sh = e.target.closest('[data-share]'); if(sh){ e.preventDefault(); sendPack(sh.dataset.share.split(',')); return; }
  const sp = e.target.closest('[data-sharepage]'); if(sp){ e.preventDefault(); const [c, p] = sp.dataset.sharepage.split('|'); sharePage(c, p); return; }
  const ts = e.target.closest('[data-theme-set]'); if(ts){ e.preventDefault(); setTheme(ts.dataset.themeSet); return; }
  const qa = e.target.closest('[data-qadd]'); if(qa){ e.preventDefault(); const [l, i] = qa.dataset.qadd.split('|'); machinePick(null, [l, +i]); }
});

/* ================= BOOT ================= */
(async () => {
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  applyTheme(); shell(); window.addEventListener('hashchange', route); route(); armIdle();
  Promise.all([loadVS(), loadQS()]).then(() => { if(/^#(visitors|customers|settings|desk|quote)/.test(location.hash)) route(); paintDue(); b24Sync(); });
  if(sessionStorage.getItem('kit.ok') !== '1') await lockScreen();
  await ensureWho(); if(/^#(desk|customers|visitors|quote|settings)/.test(location.hash)) route();
})();
})();
