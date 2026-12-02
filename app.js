/* Berlin Expo Kit — iPad sales & showcase app. No prices, no internal data. */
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
const toast = t => { $$('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };

/* ================= PIN LOCK (soft lock for the sales team) ================= */
async function sha(s){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('berlin-kit:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function lockScreen(){
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'lock'; let v = '';
    d.innerHTML = `<div class="l"><img src="img/logo-wordmark.webp" alt="Berlin Machineries" style="height:54px"><div class="mono">Sales &amp; Expo Kit · enter team PIN</div><div class="dots">${'<i></i>'.repeat(6)}</div>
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
const NAV = [['home', 'Showcase', 'home'], ['machines', 'Machines', 'grid'], ['cats', 'Catalogues', 'book'], ['ind', 'Industries', 'factory'], ['finder', 'Finder', 'target'], ['answers', 'Answers', 'chat'], ['visitors', 'Visitors', 'user']];
function shell(){
  document.body.insertAdjacentHTML('afterbegin', `<header class="top"><a href="#home"><img class="logo" src="img/logo-wordmark.webp" alt="Berlin Machineries"></a>
    <nav class="nav">${NAV.map(n => `<a href="#${n[0]}" data-n="${n[0]}">${n[1]}</a>`).join('')}</nav>
    <div class="tact"><button class="pill red" id="bExpo" title="Expo mode — attract loop">${I.play}<span>Expo</span></button><a class="icon" href="#settings" title="Settings">${I.gear}</a></div></header>
    <main id="main"></main><nav class="tabbar">${NAV.map(n => `<a href="#${n[0]}" data-n="${n[0]}">${I[n[2]]}${n[1]}</a>`).join('')}</nav>`);
  $('#bExpo').onclick = () => attract();
}
const ROUTES = {};
function route(){
  const h = decodeURIComponent((location.hash || '#home').slice(1)); const [v, ...a] = h.split('/');
  const fn = ROUTES[v] || ROUTES.home; const main = $('#main');
  main.innerHTML = `<div class="view">${fn(...a)}</div>`;
  const sec = { line: 'machines', ind: 'ind' }[v] || v;
  $$('[data-n]').forEach(x => x.classList.toggle('on', x.dataset.n === sec));
  window.scrollTo(0, 0); (AFTER[v] || (() => {}))(...a);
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
    <div class="cta"><a class="pill dark" href="#machines">${I.grid} Explore machines</a><a class="pill" href="#finder">${I.target} Find the right machine</a><a class="pill" href="#cats">${I.book} Catalogues</a></div></div>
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
    <div class="btnrow" style="margin-top:auto">${l.cat.map(c => `<button class="pill dark" data-view="${c}|1">${I.book} ${esc(catById(c).t)}</button>`).join('')}<button class="pill" data-share="${l.cat.join(',')}">${I.share} Share</button></div></div>
    <div class="b"><img src="${l.img}" alt=""></div></section>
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
  const l = lineById(lid), s = l.series[+i], c = s.c || l.cat[0];
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in"><div class="grab"></div><div class="sd"><div class="pic">${s.img ? `<img src="${s.img}" alt="">` : `<img src="${pageImg(c, s.p)}" alt="">`}</div>
    <div><div class="mono">${esc(l.t)}</div><h2 class="disp">${esc(s.n)}</h2><div class="red" style="font-weight:700">${esc(s.tag)}</div><div class="mono" style="margin:6px 0 10px">${esc(s.models)}</div>
    <div class="k2">${s.k.map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>
    <ul class="tick">${s.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <div class="btnrow"><button class="pill dark" data-view="${c}|${s.p}">${I.book} Catalogue page ${s.p}</button>${(s.more || []).map(m => `<button class="pill" data-view="${c}|${m[1]}">${esc(m[0])} · p.${m[1]}</button>`).join('')}<button class="pill" data-sharepage="${c}|${s.p}|${esc(s.n)}">${I.share} Share</button></div>
    <p class="mono" style="margin-top:14px;text-transform:none;letter-spacing:0">Source: ${esc(catById(c).t)} catalogue 2026, page ${s.p}. Final figures are confirmed in the quotation.</p></div></div></div>`;
  d.addEventListener('click', e => { if(e.target === d) d.remove(); });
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
  ${SEL ? '<p class="note">Tap the catalogues to send, then press <b>Send</b>. The customer receives download links.</p>' : ''}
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
function sendPack(ids, to){
  const me = store.get('me', {});
  const txt = `Berlin Machineries — catalogues as discussed:\n\n${ids.map(id => `• ${catById(id).t}: ${absUrl(pdfUrl(id))}`).join('\n')}\n\n${me.name ? me.name + ' · ' + (me.phone || '') + '\n' : ''}${K.company.phone} · ${K.company.email}\n${K.company.web}`;
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in" style="max-width:720px"><div class="grab"></div><h2 class="disp" style="font-size:30px;margin:0 0 6px">Send catalogues</h2><p class="mono" style="text-transform:none;letter-spacing:0">${ids.length} catalogue${ids.length > 1 ? 's' : ''}</p>
    <label style="display:block;margin:12px 0 6px;font-weight:650">Customer WhatsApp number (optional)</label><input class="inp" id="pkPh" inputmode="tel" placeholder="e.g. 98xxxxxxxx" value="${esc(to || '')}" style="width:100%">
    <textarea class="inp" id="pkTx" rows="9" style="width:100%;margin-top:12px">${esc(txt)}</textarea>
    <div class="btnrow"><button class="pill red" id="pkWa">${I.wa} WhatsApp</button><button class="pill dark" id="pkMail">✉ E-mail</button><button class="pill" id="pkShare">${I.share} More…</button><button class="pill" id="pkCopy">Copy</button></div></div>`;
  d.addEventListener('click', e => { if(e.target === d) d.remove(); }); document.body.appendChild(d);
  const tx = () => $('#pkTx').value;
  $('#pkWa').onclick = () => { let n = ($('#pkPh').value || '').replace(/\D/g, ''); if(n.length === 10) n = '91' + n; window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(tx()), '_blank'); };
  $('#pkMail').onclick = () => { location.href = 'mailto:?subject=' + encodeURIComponent('Berlin Machineries — catalogues') + '&body=' + encodeURIComponent(tx()); };
  $('#pkShare').onclick = async () => { try{ await navigator.share({ title: 'Berlin Machineries catalogues', text: tx() }); }catch(e){ if(e.name !== 'AbortError') toast('Sharing is not available here'); } };
  $('#pkCopy').onclick = async () => { try{ await navigator.clipboard.writeText(tx()); toast('Copied'); }catch(e){ toast('Copy not available'); } };
}

/* ================= VIEWER / PRESENT ================= */
function viewer(cid, page = 1){
  const c = catById(cid), ix = IDX[cid];
  if(!c || !ix) return;
  if(isManual(cid)){ window.open(pdfUrl(cid), '_blank', 'noopener'); return; }
  const n = ix.n; page = Math.max(1, Math.min(n, +page || 1));
  const v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = `<div class="vb"><button class="icon" data-x title="Close">${I.x}</button><span class="ttl">${esc(c.t)}</span><span class="pn"><span id="pn">${page}</span> / ${n}</span>
    <button class="icon" data-clean title="Present full screen">${I.expand}</button><button class="icon" data-shr title="Share this page">${I.share}</button><a class="icon" href="${pdfUrl(cid)}" download target="_blank" rel="noopener" title="Download PDF">${I.dl}</a></div>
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
function sharePage(cid, p){
  const c = catById(cid); const url = absUrl(pdfUrl(cid));
  const text = `${c.t} — Berlin Machineries catalogue 2026 (see page ${p}): ${url}`;
  if(navigator.share) navigator.share({ title: c.t, text }).catch(() => {}); else sendPack([cid]);
}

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
    ${!r.faq.length && !r.ser.length && !pg.length && !r.obj.length ? `<div class="box"><b>No match in the catalogues.</b><p>Note the question in <a class="red" href="#visitors">Visitors</a> and confirm the answer with Berlin before replying.</p></div>` : ''}`;
}

const LINES_SHORT = () => K.lines.map(l => [l.id, l.word + ' · ' + l.t]);
const catsFor = ints => [...new Set((ints || []).flatMap(i => (lineById(i) || { cat: [] }).cat))];
/* ================= VISITORS — card scan, photos, discussion sheet, Bitrix24 =================
   Everything (records + photos) lives in this iPad's IndexedDB. Only the enquiry form goes to Bitrix24. */
const DB = (() => {
  let p = null, mem = null;
  const open = () => p || (p = new Promise((res, rej) => { try{ const r = indexedDB.open('berlin-kit', 1);
    r.onupgradeneeded = () => { const d = r.result; ['visitors', 'photos'].forEach(n => { if(!d.objectStoreNames.contains(n)) d.createObjectStore(n, { keyPath: 'id' }); }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }catch(e){ rej(e); } }).catch(() => { mem = { visitors: new Map(), photos: new Map() }; return null; }));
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
const EVT = () => store.get('event', '');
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
const B24D = { on: false, url: '', mode: 'lead', src: 'TRADE_SHOW', user: '', cat: '0', photos: false, blind: false, srcs: null, cats: null };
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
  const rows = [['Exhibition', v.event], ['Interested in', ints.join(', ')], ['Industry', v.industry], ['Lead', v.stage], ['Buying timeline', v.when], ['Next step', (v.tags || []).join(', ')], ['Notes', v.notes], ['Met by', v.by], ['Met on', new Date(v.at).toLocaleString('en-IN')],
    ['Photos', (v.photos || []).length ? (v.photos || []).map(p => KIND[p.k]).filter((x, i, a) => a.indexOf(x) === i).join(', ') + (c.photos && !c.blind ? ' — attached in the timeline' : ' — kept on the expo iPad') : '']].filter(r => r[1]);
  const multi = (val, type) => val ? [{ VALUE: val, VALUE_TYPE: type }] : null;
  return { TITLE: (v.event || 'Expo') + ' — ' + (v.company || v.name), NAME: first, LAST_NAME: last, POST: v.desig, COMPANY_TITLE: v.company,
    PHONE: [v.phone, v.phone2].filter(Boolean).map(x => ({ VALUE: x, VALUE_TYPE: /^(\+?91)?[6-9]\d{9}$/.test(x.replace(/[^\d+]/g, '')) ? 'MOBILE' : 'WORK' })), EMAIL: multi(v.email, 'WORK'), WEB: multi(v.web, 'WORK'),
    ADDRESS: v.address, ADDRESS_CITY: v.city, SOURCE_ID: c.src, SOURCE_DESCRIPTION: [v.event, v.by].filter(Boolean).join(' · '), COMMENTS: rows.map(r => `[B]${r[0]}:[/B] ${r[1]}`).join('\n'), ASSIGNED_BY_ID: c.user, OPENED: 'Y' };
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
function badge(v){ const b = v.b24 || {}; const m = { sent: ['ok', b.id ? `Bitrix #${b.id}` : 'In Bitrix'], pending: ['wait', 'To send'], update: ['wait', 'Update to send'], error: ['err', 'Bitrix failed'], off: ['off', 'iPad only'] }[b.state || 'off'] || ['off', 'iPad only'];
  return `<span class="bx ${m[0]}" data-vb="${v.id}">${m[1]}</span>`; }
const b24Link = v => { const b = v.b24 || {}; return b.id && b.host ? `https://${b.host}/crm/${b.type === 'deal' ? 'deal' : 'lead'}/details/${b.id}/` : ''; };

/* ---------- capture form ---------- */
let FORM = null;
const newForm = () => ({ id: null, photos: [], auto: new Set(), ocr: '', int: new Set(), tags: new Set(), stage: '', when: '' });
const FIELDS = [['name', 'Name *', 'text'], ['desig', 'Designation', 'text'], ['company', 'Company', 'text'], ['phone', 'Mobile / WhatsApp *', 'tel'], ['phone2', 'Other phone', 'tel'], ['email', 'E-mail', 'email'], ['web', 'Website', 'url'], ['city', 'City', 'text']];
const STAGES = ['Hot', 'Warm', 'Cold'], WHEN = ['Immediate', '1–3 months', '3–6 months', 'Exploring'], NEXT = ['Send quotation', 'Factory visit', 'Demo / trial cut', 'Call back', 'Send catalogue'];
const slug = s => String(s || 'visitor').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'visitor';
function fileName(v, p){ const same = (v.photos || []).filter(x => x.k === p.k), n = same.length > 1 ? '-' + (same.indexOf(p) + 1) : ''; return `${(v.at || '').slice(0, 10)}_${slug(v.company || v.name)}_${{ card: 'card', back: 'card-back', sheet: 'sheet' }[p.k]}${n}.jpg`; }
const filled = v => (v.photos || []).length;
ROUTES.visitors = () => {
  if(!FORM) FORM = newForm(); const F = FORM, ev = EVT(), c = B24.cfg(), editing = F.id && VS.find(x => x.id === F.id);
  const warn = isIOS() && !isStandalone() ? `<div class="note" style="margin-bottom:14px"><b>Open the kit from its Home Screen icon.</b> Visitors saved in a Safari tab are kept separately and Safari may clear them. In Safari tap Share → Add to Home Screen.</div>` : DB.isMem() ? `<div class="note" style="margin-bottom:14px">This preview cannot keep data — visitors here are lost when you close it. On the iPad app they are stored safely.</div>` : '';
  return `${warn}<div class="sec" style="margin-top:0"><div><h2 class="disp" style="font-size:44px">Visitors</h2><button class="evchip" id="vEv">${ev ? '● ' + esc(ev) : '+ Set exhibition name'}</button></div>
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
    <label class="flbl" style="display:flex;flex-direction:column;gap:6px">Notes — job, material, size, quantity<textarea class="inp" name="notes" rows="3">${esc(editing ? editing.notes || '' : '')}</textarea></label>
    <div class="btnrow"><button class="pill red big" type="submit">${editing ? 'Save changes' : 'Save visitor'}</button>${editing ? '' : `<label class="chk"><input type="checkbox" name="send" ${store.get('vsend', true) ? 'checked' : ''}> Then send catalogues on WhatsApp</label>`}</div>
    <p class="dest">${B24.ready(c) ? `${IC.sync} Saved on this iPad and sent to Bitrix24 as a ${c.mode === 'deal' ? 'deal' : 'lead'}. Photos stay on the iPad${c.photos ? ' (and are attached in Bitrix)' : ''}.` : `Saved on this iPad only. <a class="red" href="#settings">Connect Bitrix24</a> to send enquiries to the CRM.`}</p></form>
  <div><div class="vhead"><div class="inpw">${I.search}<input class="inp" id="vq" placeholder="Search visitors" value="${esc(VQ)}"></div><select class="inp" id="vfe"><option value="cur" ${VF === 'cur' ? 'selected' : ''}>${ev ? 'This exhibition' : 'No exhibition set'}</option><option value="all" ${VF === 'all' ? 'selected' : ''}>All exhibitions</option></select></div>
    <div id="vlist" class="vlist"></div></div></div>`;
};
let VQ = '', VF = 'cur';
function listFiltered(){ const ev = EVT(), q = norm(VQ).trim(); return VS.filter(v => (VF === 'all' || (v.event || '') === ev) && (!q || norm([v.name, v.company, v.phone, v.city, v.email, v.notes].join(' ')).includes(q))); }
function paintList(){ const el = $('#vlist'); if(!el) return; const vs = listFiltered();
  el.innerHTML = `<h3 class="mono" style="margin:4px 0 2px">${vs.length} visitor${vs.length === 1 ? '' : 's'}${VF === 'cur' && EVT() ? ' at ' + esc(EVT()) : ''}</h3>` + (vs.map(v => `<div class="vrow" data-vopen="${v.id}"><div class="vt" data-vth="${v.id}">${esc(((v.name || '?').match(/\b[A-Za-z]/g) || ['?']).slice(0, 2).join('').toUpperCase())}</div>
    <div><b>${esc(v.name)}</b>${v.company ? ` · ${esc(v.company)}` : ''}<small>${esc([v.phone, v.city, v.stage, v.when].filter(Boolean).join(' · '))}</small><small>${esc((v.int || []).map(i => (lineById(i) || {}).word).join(' · '))}</small>
    <div class="vmeta">${badge(v)}${filled(v) ? `<span class="bx off">${IC.cam} ${filled(v)}</span>` : ''}<span class="tm">${new Date(v.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${v.by ? ' · ' + esc(v.by) : ''}</span></div></div>
    <button class="icon" data-vwa="${v.id}" title="Send catalogues">${I.wa}</button></div>`).join('') || '<p class="note">No visitors yet. Scan a visiting card to start.</p>');
  vs.slice(0, 80).forEach(async v => { if(!v.th) return; const el2 = $(`[data-vth="${v.id}"]`); if(el2){ const u = URL.createObjectURL(v.th); el2.innerHTML = `<img src="${u}" alt="">`; } });
}
AFTER.visitors = () => {
  const F = FORM, f = $('#vf');
  if(!VS_READY){ loadVS().then(() => { if(location.hash.startsWith('#visitors')) route(); }); }
  if(F.vals){ Object.entries(F.vals).forEach(([k, x]) => { const el = f.elements[k]; if(el && el.type !== 'checkbox') el.value = x; }); F.vals = null; }
  paintList(); paintSync();
  const dirty = () => { window.VDIRTY = F.photos.length || $$('#vf input.inp, #vf textarea').some(i => i.value.trim()); };
  f.addEventListener('input', e => { if(e.target.name) { F.auto.delete(e.target.name); e.target.classList.remove('auto'); } dirty(); });
  $$('[data-int]', f).forEach(b => b.onclick = () => { b.classList.toggle('on'); F.int[b.classList.contains('on') ? 'add' : 'delete'](b.dataset.int); });
  $$('[data-tag]', f).forEach(b => b.onclick = () => { b.classList.toggle('on'); F.tags[b.classList.contains('on') ? 'add' : 'delete'](b.dataset.tag); });
  $$('[data-seg]', f).forEach(g => g.onclick = e => { const b = e.target.closest('[data-v]'); if(!b) return; const k = g.dataset.seg, on = F[k] !== b.dataset.v; F[k] = on ? b.dataset.v : ''; $$('button', g).forEach(x => x.classList.toggle('on', on && x === b)); });
  $$('[data-cap]', f).forEach(b => b.onclick = () => capture(b.dataset.cap));
  $('#vth').onclick = e => { const r = e.target.closest('[data-trm]'); if(r){ const p = F.photos.splice(+r.dataset.trm, 1)[0]; if(p && p.url) URL.revokeObjectURL(p.url); keepForm(); route(); return; } const t = e.target.closest('[data-tview]'); if(t) photoView([F.photos[+t.dataset.tview]]); };
  const cn = $('#vCancel'); if(cn) cn.onclick = () => { FORM = null; window.VDIRTY = false; route(); };
  f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f).entries()); Object.keys(d).forEach(k => d[k] = typeof d[k] === 'string' ? d[k].trim() : d[k]);
    if(!d.name){ toast('Add the visitor’s name'); f.elements.name.focus(); return; }
    if(!d.phone && !d.email){ toast('Add a mobile number or e-mail'); f.elements.phone.focus(); return; }
    if(d.send !== undefined || !F.id) store.set('vsend', !!d.send);
    const me = store.get('me', {}), old = F.id ? VS.find(x => x.id === F.id) : null, c = B24.cfg();
    const v = Object.assign(old || { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: new Date().toISOString(), event: EVT(), by: me.name || '', b24: { state: B24.ready(c) ? 'pending' : 'off' } },
      { name: d.name, desig: d.desig, company: d.company, phone: d.phone, phone2: d.phone2, email: d.email.toLowerCase(), web: d.web, city: d.city, address: d.address, industry: d.industry, notes: d.notes, int: [...F.int], tags: [...F.tags], stage: F.stage, when: F.when, ocr: F.ocr || (old && old.ocr) || '' });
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
    toast(old ? 'Changes saved' : B24.ready(c) ? 'Visitor saved · sending to Bitrix24' : 'Visitor saved on this iPad');
    route(); b24Sync();
    if(!old && d.send){ const ids = catsFor(v.int); sendPack(ids.length ? ids : K.catalogues.filter(x => x.div !== 'ctrl').slice(0, 4).map(x => x.id), v.phone); }
  };
  $('#vq').oninput = e => { VQ = e.target.value; paintList(); };
  $('#vfe').onchange = e => { VF = e.target.value; paintList(); };
  $('#vlist').onclick = e => { const w = e.target.closest('[data-vwa]'); if(w){ e.stopPropagation(); const v = VS.find(x => x.id === w.dataset.vwa); if(v) sendPack(catsFor(v.int).length ? catsFor(v.int) : [K.catalogues[0].id], v.phone); return; }
    const o = e.target.closest('[data-vopen]'); if(o) visitorSheet(o.dataset.vopen); };
  $('#vEv').onclick = () => eventSheet();
  $('#vExp').onclick = () => exportSheet();
  $$('[data-syncpill]').forEach(b => b.onclick = () => b24Sync(true));
  dirty();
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
  const v = VS.find(x => x.id === id); if(!v) return; const b = v.b24 || {}, link = b24Link(v);
  const ph = []; for(const p of v.photos || []){ const r = await DB.get('photos', p.id); if(r && r.blob) ph.push({ id: p.id, k: p.k, blob: r.blob, url: URL.createObjectURL(r.blob), name: fileName(v, p) }); }
  const row = (k, x) => x ? `<div><span>${k}</span>${esc(x)}</div>` : '';
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in" style="max-width:980px"><div class="grab"></div><div class="vsh"><div><div class="mono">${esc(v.event || 'Visitor')}${v.by ? ' · met by ' + esc(v.by) : ''} · ${new Date(v.at).toLocaleString('en-IN')}</div><h2 class="disp" style="font-size:34px;margin:6px 0 2px">${esc(v.name)}</h2><p style="margin:0;color:var(--steel);font-weight:600">${esc([v.desig, v.company].filter(Boolean).join(' · '))}</p></div>${badge(v)}</div>
    ${ph.length ? `<div class="vphotos">${ph.map((p, i) => `<figure data-pv="${i}"><img src="${p.url}" alt=""><figcaption>${KIND[p.k]}</figcaption></figure>`).join('')}</div>` : ''}
    <div class="kv">${row('Mobile', v.phone)}${row('Other phone', v.phone2)}${row('E-mail', v.email)}${row('Website', v.web)}${row('City', v.city)}${row('Address', v.address)}${row('Industry', v.industry)}${row('Interested in', (v.int || []).map(i => (lineById(i) || {}).t).join(', '))}${row('Lead', v.stage)}${row('Buying timeline', v.when)}${row('Next step', (v.tags || []).join(', '))}${row('Notes', v.notes)}</div>
    ${b.state === 'error' ? `<p class="note" style="margin-top:14px"><b>Bitrix24 did not accept this enquiry:</b> ${esc(b.err || '')}</p>` : b.err && b.state !== 'sent' ? `<p class="note" style="margin-top:14px">${esc(b.err)}</p>` : ''}
    <div class="btnrow"><button class="pill red" data-a="wa">${I.wa} Send catalogues</button>${v.phone ? `<a class="pill" href="tel:${esc(v.phone.replace(/[^\d+]/g, ''))}">Call</a>` : ''}<button class="pill" data-a="edit">${IC.edit} Edit</button>${ph.length ? `<button class="pill" data-a="share">${I.share} Share photos</button>` : ''}
      ${B24.ready() && b.state !== 'sent' ? `<button class="pill dark" data-a="sync">${IC.sync} Send to Bitrix24</button>` : ''}${link ? `<a class="pill" href="${esc(link)}" target="_blank" rel="noopener">Open in Bitrix24 ${I.r}</a>` : ''}<button class="pill" data-a="del" style="margin-left:auto">${I.x} Delete</button></div></div>`;
  const close = () => { ph.forEach(p => URL.revokeObjectURL(p.url)); d.remove(); };
  d.addEventListener('click', async e => { if(e.target === d){ close(); return; }
    const pv = e.target.closest('[data-pv]'); if(pv){ photoView(ph, +pv.dataset.pv); return; }
    const a = e.target.closest('[data-a]'); if(!a) return; const k = a.dataset.a;
    if(k === 'wa') sendPack(catsFor(v.int).length ? catsFor(v.int) : [K.catalogues[0].id], v.phone);
    if(k === 'share') shareFiles(ph.map(p => new File([p.blob], p.name, { type: 'image/jpeg' })), v.name);
    if(k === 'sync'){ if(b.state === 'off' || b.state === 'error') v.b24.state = v.b24.id ? 'update' : 'pending'; await saveV(v); close(); b24Sync(true); }
    if(k === 'edit'){ FORM = newForm(); FORM.id = v.id; FORM.int = new Set(v.int || []); FORM.tags = new Set(v.tags || []); FORM.stage = v.stage || ''; FORM.when = v.when || ''; FORM.ocr = v.ocr || '';
      FORM.photos = ph.map(p => ({ id: p.id, k: p.k, blob: p.blob, url: URL.createObjectURL(p.blob) })); close(); location.hash === '#visitors' ? route() : location.hash = '#visitors'; window.scrollTo(0, 0); }
    if(k === 'del'){ if(!a.dataset.armed){ a.dataset.armed = 1; a.classList.add('red'); a.lastChild.textContent = ' Tap again to delete'; setTimeout(() => { if(a.isConnected){ delete a.dataset.armed; a.classList.remove('red'); a.lastChild.textContent = ' Delete'; } }, 3000); return; }
      for(const p of v.photos || []) await DB.del('photos', p.id); await DB.del('visitors', v.id); VS = VS.filter(x => x.id !== v.id); close(); toast(b.state === 'sent' ? 'Deleted from this iPad (stays in Bitrix24)' : 'Visitor deleted'); paintList(); }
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
function eventSheet(){
  const recent = [...new Set(VS.map(v => v.event).filter(Boolean))].slice(0, 8), cur = EVT();
  const d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div class="in" style="max-width:640px"><div class="grab"></div><h2 class="disp" style="font-size:30px;margin:0 0 6px">Exhibition</h2><p style="color:var(--steel);margin:0 0 14px">Every visitor is tagged with this name, and it goes to Bitrix24 as the lead source detail. Set it once per expo.</p>
    <input class="inp" id="evN" style="width:100%" placeholder="e.g. IMTEX 2027 · Bengaluru · Hall 3" value="${esc(cur)}">${recent.length ? `<div class="chips" style="margin-top:12px">${recent.map(e => `<button class="chip" data-e="${esc(e)}">${esc(e)}</button>`).join('')}</div>` : ''}
    <div class="btnrow"><button class="pill red" id="evS">Save</button>${cur ? '<button class="pill" id="evC">Clear</button>' : ''}</div></div>`;
  document.body.appendChild(d); const set = val => { store.set('event', val.trim()); d.remove(); VF = 'cur'; route(); toast(val.trim() ? 'Exhibition: ' + val.trim() : 'Exhibition cleared'); };
  d.addEventListener('click', e => { if(e.target === d) d.remove(); const c = e.target.closest('[data-e]'); if(c) $('#evN').value = c.dataset.e; if(e.target.closest('#evS')) set($('#evN').value); if(e.target.closest('#evC')) set(''); });
  setTimeout(() => $('#evN').focus(), 300);
}
function visitorsCsv(vs){
  const h = ['Date', 'Exhibition', 'Name', 'Designation', 'Company', 'Mobile', 'Other phone', 'E-mail', 'Website', 'City', 'Address', 'Industry', 'Interested in', 'Lead', 'Buying timeline', 'Next step', 'Notes', 'Met by', 'Bitrix24', 'Bitrix24 ID', 'Photo files'];
  const st = { sent: 'Sent', pending: 'Not sent yet', update: 'Update not sent', error: 'Failed', off: 'Not connected' };
  const rows = vs.map(v => [new Date(v.at).toLocaleString('en-IN'), v.event, v.name, v.desig, v.company, v.phone, v.phone2, v.email, v.web, v.city, v.address, v.industry, (v.int || []).map(i => (lineById(i) || {}).t).join('; '), v.stage, v.when, (v.tags || []).join('; '), v.notes, v.by, st[(v.b24 || {}).state || 'off'], (v.b24 || {}).id || '', (v.photos || []).map(p => 'photos/' + fileName(v, p)).join('; ')]);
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
  d.innerHTML = `<div class="in" style="max-width:640px"><div class="grab"></div><h2 class="disp" style="font-size:30px;margin:0 0 6px">Export visitors</h2><p style="color:var(--steel);margin:0 0 14px">Make a backup at the end of every expo day — save it to Files, AirDrop it or send it to yourself.</p>
    <div class="seg" id="exS"><button class="on" data-v="cur">${ev ? esc(ev) : 'No exhibition'} · ${cur.length}</button><button data-v="all">All · ${VS.length}</button></div>
    <div class="exo"><button class="box" data-x="zip"><b>Full backup (.zip)</b><small>Excel sheet + every card and discussion-sheet photo</small></button><button class="box" data-x="csv"><b>Excel sheet only (.csv)</b><small>Opens in Excel / Google Sheets</small></button></div>
    <p class="mono" style="text-transform:none;letter-spacing:0;margin-top:12px">${store.get('lastBackup', '') ? 'Last backup: ' + new Date(store.get('lastBackup')).toLocaleString('en-IN') : 'No backup made on this iPad yet.'}</p></div>`;
  document.body.appendChild(d); let scope = 'cur';
  d.addEventListener('click', async e => { if(e.target === d){ d.remove(); return; }
    const s = e.target.closest('#exS [data-v]'); if(s){ scope = s.dataset.v; $$('#exS button', d).forEach(b => b.classList.toggle('on', b === s)); return; }
    const x = e.target.closest('[data-x]'); if(!x) return; const vs = scope === 'all' ? VS : cur; if(!vs.length){ toast('No visitors to export'); return; }
    const base = 'berlin-expo-visitors_' + slug(scope === 'all' ? 'all' : ev || 'visitors') + '_' + new Date().toISOString().slice(0, 10), csv = visitorsCsv(vs);
    if(x.dataset.x === 'csv'){ await shareFiles([new File([csv], base + '.csv', { type: 'text/csv' })], 'Expo visitors'); }
    else { x.querySelector('small').textContent = 'Preparing…'; const files = [{ name: 'visitors.csv', data: new TextEncoder().encode(csv) }];
      for(const v of vs) for(const p of v.photos || []){ const r = await DB.get('photos', p.id); if(r && r.blob) files.push({ name: 'photos/' + fileName(v, p), data: new Uint8Array(await r.blob.arrayBuffer()) }); }
      files.push({ name: 'visitors.json', data: new TextEncoder().encode(JSON.stringify(vs.map(v => Object.assign({}, v, { th: undefined })), null, 1)) });
      await shareFiles([new File([zipStore(files)], base + '.zip', { type: 'application/zip' })], 'Expo visitors backup'); }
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
ROUTES.settings = () => { const me = store.get('me', {}), c = B24.cfg(), host = c.url ? B24.host(c) : '', offN = VS.filter(v => !v.b24 || v.b24.state === 'off').length;
  const srcs = c.srcs && c.srcs.length ? c.srcs : [['TRADE_SHOW', 'Trade show / exhibition']], cats = c.cats && c.cats.length ? c.cats : [['0', 'General']];
  const st = !c.url ? ['off', 'Not set up'] : !c.on ? ['off', 'Switched off'] : c.blind ? ['wait', 'Connected · no confirmation'] : ['ok', 'Connected'];
  return `<div class="sec" style="margin-top:0"><h2 class="disp" style="font-size:44px">Settings</h2></div>
  <div class="twocol"><div class="box"><h3>This iPad</h3><div class="vform" style="grid-template-columns:1fr">
     <label>Salesperson name (added to messages and enquiries)<input class="inp" id="meN" value="${esc(me.name || '')}"></label><label>Salesperson phone<input class="inp" id="meP" inputmode="tel" value="${esc(me.phone || '')}"></label>
     <label>Current exhibition<input class="inp" id="meE" placeholder="e.g. IMTEX 2027 · Bengaluru · Hall 3" value="${esc(EVT())}"></label>
     <label>Expo mode starts after idle (minutes, 0 = off)<input class="inp" id="meI" type="number" min="0" max="60" value="${store.get('idle', 3)}"></label></div>
     <div class="btnrow"><button class="pill red" id="meS">Save</button></div>
     <h3 style="margin-top:24px">Offline</h3><p>Save every catalogue page, PDF and the card reader on this iPad so the kit works without internet at the expo (about 70 MB).</p><div class="btnrow"><button class="pill dark" id="offB">${I.dl} Save everything for offline</button></div><div id="offS" class="mono" style="margin-top:10px;text-transform:none;letter-spacing:0"></div>
     <h3 style="margin-top:24px">Install on iPad</h3><p>In Safari tap <b>Share</b> → <b>Add to Home Screen</b>, then always open the kit from that icon. Visitors are stored inside the Home Screen app.</p>
     <h3 style="margin-top:24px">Team PIN</h3><p>Change the PIN for this iPad only.</p><div class="btnrow"><input class="inp" id="pinN" inputmode="numeric" maxlength="6" placeholder="New 6-digit PIN" style="width:200px"><button class="pill" id="pinS">Change PIN</button><button class="pill" id="lockB">${I.lock} Lock now</button></div></div>
   <div class="box"><div class="b24h"><h3 style="margin:0">Bitrix24 CRM</h3><span class="bx ${st[0]}">${st[1]}</span></div>
     <p>Each visitor enquiry is sent to your Bitrix24 as soon as the iPad is on Wi-Fi. If the expo Wi-Fi drops, enquiries wait safely on the iPad and go automatically when it is back. Card and discussion-sheet photos stay on the iPad.</p>
     <label class="chk" style="margin-top:14px"><input type="checkbox" id="bOn" ${c.on || !c.url ? 'checked' : ''}> Send visitor enquiries to Bitrix24</label>
     <div class="flbl">Inbound webhook URL</div>${host ? `<div class="masked" id="bMask"><span>${esc(host)} · key hidden</span><button class="pill" id="bChg">Change</button></div>` : ''}
     <input class="inp" id="bUrl" ${host ? 'hidden' : ''} style="width:100%" placeholder="https://yourcompany.bitrix24.in/rest/1/abc123xyz/" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="url">
     <div class="flbl">Create each visitor in Bitrix24 as</div><div class="seg" id="bMode"><button class="${c.mode !== 'deal' ? 'on' : ''}" data-v="lead">Lead</button><button class="${c.mode === 'deal' ? 'on' : ''}" data-v="deal">Deal + contact + company</button></div>
     <div class="vform" style="margin-top:12px"><label>Source<select class="inp" id="bSrc">${srcs.map(x => `<option value="${esc(x[0])}" ${x[0] === c.src ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>
       <label id="bCatW" ${c.mode === 'deal' ? '' : 'hidden'}>Deal pipeline<select class="inp" id="bCat">${cats.map(x => `<option value="${esc(x[0])}" ${String(x[0]) === String(c.cat) ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>
       <label>Responsible user ID (optional)<input class="inp" id="bUser" inputmode="numeric" placeholder="Webhook owner" value="${esc(c.user || '')}"></label></div>
     <label class="chk" style="margin-top:12px"><input type="checkbox" id="bPh" ${c.photos ? 'checked' : ''}> Also attach card and sheet photos to the Bitrix24 record</label>
     <div class="btnrow"><button class="pill red" id="bSave">Save &amp; test connection</button>${c.url && c.on ? `<button class="pill" data-syncpill>${IC.sync}<span>Sync now</span></button>` : ''}${c.url && c.on && offN ? `<button class="pill" id="bOld">Send ${offN} earlier visitor${offN > 1 ? 's' : ''}</button>` : ''}</div>
     <div id="bRes">${c.blind ? '<p class="note" style="margin-top:12px">Bitrix24 accepts enquiries from this iPad but does not let it read the reply, so the kit cannot confirm each one. Check the first few in Bitrix24.</p>' : ''}</div>
     <details class="help"><summary>How to get the webhook URL (once, about 2 minutes)</summary><ol><li>In Bitrix24 open <b>Developer resources → Other → Inbound webhook</b>.</li><li>Under permissions tick <b>CRM (crm)</b> only, then <b>Save</b>.</li><li>Copy the webhook URL and paste it above, then tap <b>Save &amp; test connection</b>.</li><li>Create it while signed in as a user who is allowed to add leads — enquiries are recorded as created by that user unless you set a responsible user ID.</li></ol>
       <p>On a Bitrix24 set to simple CRM (no leads), choose <b>Deal + contact + company</b>, or keep Lead — Bitrix24 turns it into a deal automatically.</p><p>The webhook URL works like a password. It is stored only on this iPad and never in the kit’s public files. If an iPad is lost, delete that webhook in Bitrix24 and make a new one.</p></details></div></div>
  <div class="box" style="margin-top:16px"><h3>Visitor data on this iPad</h3><p id="vStat">Checking…</p><div class="btnrow"><button class="pill" id="vBk">${I.dl} Export / backup</button><button class="pill" id="vClr">Delete all visitor data…</button></div></div>
  <p class="foot">Berlin Expo Kit · catalogues 2026 · ${esc(K.company.web)}</p>`; };
AFTER.settings = () => {
  if(!VS_READY){ loadVS().then(() => { if(location.hash === '#settings') route(); }); }
  $('#meS').onclick = () => { store.set('me', { name: $('#meN').value.trim(), phone: $('#meP').value.trim() }); store.set('event', $('#meE').value.trim()); store.set('idle', Math.max(0, +$('#meI').value || 0)); armIdle(); toast('Saved'); };
  $('#offB').onclick = () => offline($('#offS'));
  $('#pinS').onclick = async () => { const p = $('#pinN').value.trim(); if(!/^\d{6}$/.test(p)){ toast('Enter 6 digits'); return; } store.set('pin', await sha(p)); $('#pinN').value = ''; toast('PIN changed on this iPad'); };
  $('#lockB').onclick = () => { sessionStorage.removeItem('kit.ok'); lockScreen(); };
  offStatus($('#offS'));
  let mode = B24.cfg().mode === 'deal' ? 'deal' : 'lead';
  $('#bMode').onclick = e => { const b = e.target.closest('[data-v]'); if(!b) return; mode = b.dataset.v; $$('#bMode button').forEach(x => x.classList.toggle('on', x === b)); $('#bCatW').hidden = mode !== 'deal'; };
  const chg = $('#bChg'); if(chg) chg.onclick = () => { $('#bMask').hidden = true; $('#bUrl').hidden = false; $('#bUrl').focus(); };
  $('#bSave').onclick = async () => {
    const old = B24.cfg(), raw = ($('#bUrl').hidden ? old.url : $('#bUrl').value.trim()) || '';
    const m = raw.match(/^(https:\/\/[^/\s]+\/rest\/\d+\/[A-Za-z0-9_]+)(?:\/.*)?$/);
    if(!m){ toast(raw ? 'That is not a Bitrix24 webhook URL' : 'Paste the webhook URL first'); $('#bUrl').hidden = false; $('#bUrl').focus(); return; }
    const c = Object.assign({}, old, { url: m[1] + '/', on: $('#bOn').checked, mode, src: $('#bSrc').value, cat: $('#bCat').value, user: $('#bUser').value.replace(/\D/g, ''), photos: $('#bPh').checked, blind: false });
    if(c.url !== old.url){ c.srcs = null; c.cats = null; }
    $('#bRes').innerHTML = '<p class="note" style="margin-top:12px">Testing the connection…</p>';
    const r = await b24Test(c);
    if(!r.ok && !r.net) c.on = false;
    store.set('b24', c); route();
    $('#bRes').innerHTML = r.ok ? `<p class="note ok" style="margin-top:12px"><b>Connected to ${esc(B24.host(c))}.</b> ${r.blind ? 'Bitrix24 accepts enquiries but does not let the iPad read replies, so each one cannot be confirmed. Leads mode is used.' : 'New visitors will go to Bitrix24 as ' + (c.mode === 'deal' ? 'deals.' : 'leads.')}</p>`
      : r.net ? `<p class="note" style="margin-top:12px"><b>Saved, but not tested:</b> ${esc(r.msg)}. Enquiries will be sent when the iPad is online.</p>`
      : `<p class="note" style="margin-top:12px"><b>Bitrix24 refused the connection:</b> ${esc(r.msg)}. Sending is switched off until this is fixed.</p>`;
    if(r.ok) b24Sync();
  };
  const bo = $('#bOld'); if(bo) bo.onclick = async () => { for(const v of VS.filter(x => !x.b24 || x.b24.state === 'off')){ v.b24 = Object.assign(v.b24 || {}, { state: 'pending' }); await saveV(v); } route(); b24Sync(true); };
  $$('[data-syncpill]').forEach(b => b.onclick = () => b24Sync(true)); paintSync();
  $('#vBk').onclick = () => exportSheet();
  $('#vClr').onclick = e => { const b = e.currentTarget, unsent = VS.filter(v => v.b24 && ['pending', 'update', 'error'].includes(v.b24.state)).length;
    if(!b.dataset.armed){ b.dataset.armed = 1; b.classList.add('red'); b.textContent = unsent ? `${unsent} not in Bitrix24 yet — tap again to delete anyway` : 'Tap again to delete everything'; setTimeout(() => { if(b.isConnected){ delete b.dataset.armed; b.classList.remove('red'); b.textContent = 'Delete all visitor data…'; } }, 4000); return; }
    DB.clear('visitors').then(() => DB.clear('photos')).then(() => { VS = []; toast('All visitor data deleted from this iPad'); route(); }); };
  (async () => { const el = $('#vStat'); if(!el) return; const n = VS.length, p = VS.reduce((a, v) => a + (v.photos || []).length, 0); let sz = '';
    try{ if(navigator.storage && navigator.storage.estimate){ const e = await navigator.storage.estimate(); sz = ` · the kit uses ${Math.round((e.usage || 0) / 1048576)} MB of this iPad`; } }catch(er){}
    let per = ''; try{ if(navigator.storage && navigator.storage.persisted) per = (await navigator.storage.persisted()) ? ' · protected from automatic clean-up' : ''; }catch(er){}
    el.textContent = `${n} visitor${n === 1 ? '' : 's'} and ${p} photo${p === 1 ? '' : 's'}${sz}${per}. ${store.get('lastBackup', '') ? 'Last backup ' + new Date(store.get('lastBackup')).toLocaleString('en-IN') + '.' : 'No backup made yet.'}`; })();
};
const OCR_FILES = ['ocr/tesseract.min.js', 'ocr/worker.min.js', 'ocr/tesseract-core-simd-lstm.wasm.js', 'ocr/tesseract-core-lstm.wasm.js', 'ocr/eng.traineddata.gz'];
function allAssets(){ const a = OCR_FILES.slice(); K.catalogues.forEach(c => { a.push(pdfUrl(c.id)); const ix = IDX[c.id]; if(ix && ix.w) for(let p = 1; p <= ix.n; p++){ a.push(pageImg(c.id, p)); a.push(pageImg(c.id, p, 1)); } }); return a; }
async function offStatus(el){ if(!el || !('caches' in window)) return; try{ const c = await caches.open('kit-media'); const keys = await c.keys(); const all = allAssets(); el.textContent = `${Math.min(keys.length, all.length)} of ${all.length} files saved on this iPad.`; }catch(e){} }
async function offline(el){
  if(!('caches' in window)){ toast('Offline saving is not available in this browser'); return; }
  const all = allAssets(); const c = await caches.open('kit-media'); let n = 0, fail = 0; toast('Saving for offline…');
  for(const u of all){ try{ if(!(await c.match(u))){ const r = await fetch(u); if(r.ok) await c.put(u, r); else fail++; } }catch(e){ fail++; } n++; if(el && n % 10 === 0) el.textContent = `Saving… ${n} / ${all.length}`; }
  if(el) el.textContent = fail ? `${all.length - fail} saved, ${fail} failed — try again on Wi-Fi.` : `All ${all.length} files saved on this iPad.`;
  toast(fail ? 'Some files failed — try again' : 'Ready for offline');
}

/* ================= EXPO MODE (attract loop) ================= */
let ATT = null;
function attract(){
  if(ATT) return; const d = document.createElement('div'); d.className = 'attract'; ATT = d;
  const slides = K.lines.map(l => `<div class="sl"><div class="tx"><div class="mono" style="color:#ff8a95">${esc(l.t)}</div><div class="w disp">${l.word}</div><h2>${esc(l.head)}</h2><p>${esc(l.lead)}</p>
    <div class="st">${l.stats.slice(0, 3).map(s => `<div><b>${esc(s[0])} <small style="font-size:.5em">${esc(s[1])}</small></b><span>${esc(s[2])}</span></div>`).join('')}</div></div><div class="im"><img src="${l.img}" alt=""></div></div>`);
  slides.push(`<div class="sl"><div class="tx"><div class="mono" style="color:#ff8a95">After-sales service</div><div class="w disp" style="font-size:clamp(60px,10vw,150px)">UPTIME</div><h2>is the product.</h2><p>Installed, commissioned and supported by Berlin’s own field engineers. ${esc(K.company.stations)}.</p>
    <div class="st">${K.company.stats.slice(0, 3).map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div></div><div class="im"><img src="img/mascot.webp" alt="" style="object-fit:contain"></div></div>`);
  d.innerHTML = `<img class="brand" src="img/logo-wordmark.webp" alt="">${slides.join('')}<div class="touch">TOUCH TO EXPLORE</div><div class="bar"></div>`;
  document.body.appendChild(d); if(d.requestFullscreen) d.requestFullscreen().catch(() => {});
  const ss = $$('.sl', d); let i = 0; ss[0].classList.add('on');
  const t = setInterval(() => { ss[i].classList.remove('on'); i = (i + 1) % ss.length; ss[i].classList.add('on'); }, 7000);
  const exit = () => { clearInterval(t); d.remove(); ATT = null; if(document.fullscreenElement) document.exitFullscreen().catch(() => {}); location.hash = '#home'; armIdle(); };
  d.addEventListener('pointerdown', exit, { once: true });
}
let idleT = null;
function armIdle(){ clearTimeout(idleT); const m = store.get('idle', 3); if(m > 0) idleT = setTimeout(() => { if(!$('.lock') && !$('.viewer') && !$('.sheet') && !$('.cam') && !$('.photov') && !window.VDIRTY) attract(); else armIdle(); }, m * 60000); }
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { if(!ATT) armIdle(); }, { passive: true }));

/* ================= GLOBAL CLICKS ================= */
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if(v){ e.preventDefault(); const [c, p] = v.dataset.view.split('|'); viewer(c, p); return; }
  const o = e.target.closest('[data-open]'); if(o){ e.preventDefault(); const cid = o.dataset.open;
    if(SEL){ SEL.has(cid) ? SEL.delete(cid) : SEL.add(cid); const y = window.scrollY; route(); window.scrollTo(0, y); return; } viewer(cid, 1); return; }
  const s = e.target.closest('[data-series]'); if(s){ e.preventDefault(); const [l, i] = s.dataset.series.split('|'); seriesSheet(l, i); return; }
  const sh = e.target.closest('[data-share]'); if(sh){ e.preventDefault(); sendPack(sh.dataset.share.split(',')); return; }
  const sp = e.target.closest('[data-sharepage]'); if(sp){ e.preventDefault(); const [c, p] = sp.dataset.sharepage.split('|'); sharePage(c, p); }
});

/* ================= BOOT ================= */
(async () => {
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  shell(); window.addEventListener('hashchange', route); route(); armIdle();
  loadVS().then(() => { if(/^#(visitors|settings)/.test(location.hash)) route(); b24Sync(); });
  if(sessionStorage.getItem('kit.ok') !== '1') await lockScreen();
})();
})();
