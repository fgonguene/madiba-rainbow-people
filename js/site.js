/* Madiba and the Rainbow People — site behaviour.
   Vanilla JS, no dependency. Edit CONFIG for links, dates and switches. */
{
const CONFIG = {
  release: '2026-12-05',
  // Newsletter: paste a form endpoint (Formspree, Mailchimp form action, Buttondown…) — empty = local confirmation only.
  newsletterEndpoint: '',
  // Set to true only once the French master of the audiobook exists (marathon of 25 December).
  frenchMasterReady: false,
  videos: {
    a: { h: 'assets/video/madiba_trailer-a_prophecy_1280x720.mp4', v: 'assets/video/madiba_trailer-a_prophecy_720x1280.mp4' },
    b: { h: 'assets/video/madiba_trailer-b_minzinzela_1280x720.mp4', v: 'assets/video/madiba_trailer-b_minzinzela_720x1280.mp4' }
  },
  // French trailers (vertical masters only): a = Winzilé, b = Minzinzela.
  // No 'h' variant: the player falls back to 'v' and switches to the 9/16 frame.
  videosFr: {
    a: { v: 'assets/video/madiba_trailer_winzile_fr_720x1280.mp4' },
    b: { v: 'assets/video/madiba_trailer_minzinzela_fr_720x1280.mp4' }
  },
  seasons: {
    christmas:    { kicker: 'Christmas 2026', title: 'The Best Christmas Gift Ever', sub: 'a fable about freedom, to read together.' },
    bhm:          { kicker: 'Black History Month · February 2027', title: 'A river remembers what kings forget.', sub: 'A fable about freedom, to read together — and a memory to pass on.' },
    francophonie: { kicker: '20 March · International Day of La Francophonie', title: 'Born in French. Told to the world.', sub: 'A fable first written in French, to read together in every language.' },
    evergreen:    { kicker: 'A fable in seven colors', title: 'A river remembers what kings forget.', sub: 'a fable about freedom, to read together.' }
  },
  seasonsFr: {
    christmas:    { kicker: 'Noël 2026', title: 'Le plus beau cadeau de Noël', sub: 'une fable sur la liberté, à lire ensemble.' },
    bhm:          { kicker: 'Mois de l’histoire des Noirs · février 2027', title: 'Un fleuve se souvient de ce que les rois oublient.', sub: 'Une fable sur la liberté, à lire ensemble — et une mémoire à transmettre.' },
    francophonie: { kicker: '20 mars · Journée internationale de la Francophonie', title: 'Née en français. Racontée au monde entier.', sub: 'Une fable d’abord écrite en français, à lire ensemble dans toutes les langues.' },
    evergreen:    { kicker: 'Une fable en sept couleurs', title: 'Un fleuve se souvient de ce que les rois oublient.', sub: 'une fable sur la liberté, à lire ensemble.' }
  }
};
const DATA = window.MADIBA_DATA || { prologue: [], rfi: [] };
/* Language pages: /en/ and /fr/ share this file. Each page sets
   window.MADIBA_BASE ('../'), MADIBA_LANG ('en'|'fr') and MADIBA_CAP before loading it. */
const BASE = window.MADIBA_BASE || '';
const FR = (window.MADIBA_LANG || 'en') === 'fr';
const L = FR ? {
  availPre: 'Disponible le 5 décembre sur Amazon', availNow: 'Disponible dès maintenant sur Amazon',
  copied: 'Lien copié', copy: 'Copier le lien',
  newsBad: 'Veuillez saisir une adresse e-mail valide.', newsOk: 'Merci — le fleuve vous écrira.',
  newsErr: 'Une erreur est survenue. Écrivez à contact@madiba-rainbow-people.org.',
  playPro: 'Écouter l’extrait du chapitre 1', pausePro: 'Mettre l’extrait en pause'
} : {
  availPre: 'Available December 5 on Amazon', availNow: 'Available now on Amazon',
  copied: 'Link copied', copy: 'Copy link',
  newsBad: 'Please enter a valid email address.', newsOk: 'Thank you — the river will write to you.',
  newsErr: 'Something went wrong. Please write to contact@madiba-rainbow-people.org.',
  playPro: 'Play the prologue', pausePro: 'Pause the prologue'
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const today = new Date(); const ymd = d => new Date(d + 'T12:00:00');
const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let store = null; try { store = window.sessionStorage; } catch (e) { store = null; }

/* ---------- season (three campaign windows) ---------- */
function autoSeason(d) {
  const m = d.getMonth() + 1, day = d.getDate();
  if (m === 12 || (m === 1 && day <= 6)) return 'christmas';
  if ((m === 1 && day > 6) || m === 2) return 'bhm';
  if (m === 3) return 'francophonie';
  return 'evergreen';
}
const qs = new URLSearchParams(location.search).get('season');
const hashSeason = ['christmas', 'bhm', 'francophonie'].find(s => location.hash === '#' + s);
let season = qs || hashSeason || autoSeason(today);
function applySeason(s) {
  const dict = FR && CONFIG.seasonsFr ? CONFIG.seasonsFr : CONFIG.seasons;
  const c = dict[s] || dict.evergreen; season = s;
  $('[data-s="kicker"]').textContent = c.kicker; $('[data-s="title"]').textContent = c.title; $('[data-s="sub"]').textContent = c.sub;
  $$('.window').forEach(w => w.classList.toggle('now', w.dataset.window === s));
  $$('#seasonPick button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.season === s)));
}
applySeason(season);
if (location.hash === '#preview' || qs || hashSeason) $('#seasonPick').classList.add('on');
$$('#seasonPick button').forEach(b => b.addEventListener('click', () => applySeason(b.dataset.season)));

/* ---------- availability, agenda, marathon ---------- */
$('#avail').textContent = today < ymd(CONFIG.release) ? L.availPre : L.availNow;
{ let nextSet = false; $$('#agenda li').forEach(li => { const d = ymd(li.dataset.date); const end = new Date(d); end.setDate(end.getDate() + (li.dataset.date.endsWith('-01') ? 27 : 0));
  if (end < today && d.toDateString() !== today.toDateString()) li.classList.add('past'); else if (!nextSet) { li.classList.add('next'); nextSet = true; } }); }
if (CONFIG.frenchMasterReady) { const f = $('[data-fr-master]'); f.textContent = 'Français'; f.className = 'ok'; }

/* ---------- Amazon store switch ---------- */
$$('.market button').forEach(b => b.addEventListener('click', () => {
  $$('.market button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-asin]').forEach(a => a.href = 'https://' + b.dataset.host + '/dp/' + a.dataset.asin);
  $('.prices').textContent = b.dataset.host === 'www.amazon.com' ? 'Paperback, 153 pages · ISBN 9798146269627 · Prices shown on Amazon.com' : 'Paperback, 153 pages · ISBN 9798146269627 · Local price and availability on ' + b.dataset.host.replace('www.', '');
}));

/* ---------- share ---------- */
const SHARE_URL = FR ? 'https://madiba-rainbow-people.org/fr/' : 'https://madiba-rainbow-people.org/';
const SHARE_TXT = FR ? 'Madiba et le peuple arc-en-ciel — Le plus beau cadeau de Noël : une fable sur la liberté, à lire ensemble.' : 'Madiba and the Rainbow People — The Best Christmas Gift Ever: a fable about freedom, to read together.';
const shareLinks = {
  whatsapp: 'https://wa.me/?text=' + encodeURIComponent(SHARE_TXT + ' ' + SHARE_URL),
  facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(SHARE_URL),
  x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(SHARE_TXT) + '&url=' + encodeURIComponent(SHARE_URL),
  linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(SHARE_URL)
};
$$('[data-share]').forEach(el => {
  if (el.tagName === 'A') { el.href = shareLinks[el.dataset.share]; el.target = '_blank'; }
  else el.addEventListener('click', () => { const done = () => { el.textContent = L.copied; setTimeout(() => el.textContent = L.copy, 2200); };
    try { navigator.clipboard.writeText(SHARE_URL).then(done, () => { el.textContent = SHARE_URL; }); } catch (e) { el.textContent = SHARE_URL; } });
});

/* ---------- the golden river (shared drawing) ---------- */
function river(cv, opt = {}) {
  const ctx = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, vis = true, t0 = performance.now(), px = .5, energy = opt.energy || (() => 0);
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const ro = new ResizeObserver(size); ro.observe(cv); size();
  const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }); io.observe(cv);
  if (opt.pointer) addEventListener('pointermove', e => { px = e.clientX / innerWidth; }, { passive: true });
  const strands = opt.strands || 7, yr = opt.y ?? .5, amp = opt.amp ?? .12;
  function frame(now) {
    requestAnimationFrame(frame); if (!vis || !W) return;
    const t = reduce ? 0 : (now - t0) / 1000, e = energy();
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    const y0 = H * yr, A = H * amp * (0.45 + 1.6 * e);
    for (let s = 0; s < strands; s++) {
      const ph = s * .9, f = .006 + s * .0009, sp = 1.4 + s * .22, main = s === Math.floor(strands / 2);
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const p = x / W, tap = Math.pow(Math.sin(Math.PI * p), .7), pull = opt.pointer ? Math.exp(-((p - px) ** 2) / .02) * .6 : 0;
        const y = y0 + tap * (A * (1 + pull) * Math.sin(x * f + t * sp + ph) * (.6 + .4 * Math.sin(t * .7 + s)) + A * .35 * Math.sin(x * f * 2.7 - t * sp * 1.3 + ph * 2));
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      const g = ctx.createLinearGradient(0, 0, W, 0), a = main ? .95 : .45;
      g.addColorStop(0, 'rgba(138,109,47,0)'); g.addColorStop(.2, `rgba(212,175,55,${a})`); g.addColorStop(.5, `rgba(255,241,184,${a})`); g.addColorStop(.8, `rgba(212,175,55,${a})`); g.addColorStop(1, 'rgba(138,109,47,0)');
      ctx.strokeStyle = g; ctx.lineWidth = main ? 2.4 : 1.1; ctx.stroke();
      ctx.globalAlpha = .07; ctx.lineWidth = main ? 14 : 7; ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  requestAnimationFrame(frame);
}
river($('#gateRiver'), { y: innerWidth < 760 ? .9 : .8, amp: .05 });
river($('#heroRiver'), { y: .62, amp: .14, pointer: true });

/* ---------- the gate: liseré + 4-second signature (theme M1) ---------- */
const gate = $('#gate'), nav = $('#nav');
let sig = null;
function openSite(withSound) {
  $('#gateLisere').classList.add('on');
  if (withSound) { try { sig = new Audio(BASE + 'assets/audio/madiba_signature_m1.mp3'); sig.volume = .9; const p = sig.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  setTimeout(() => { gate.classList.add('gone'); document.body.classList.remove('gated'); nav.classList.add('show'); kick(); }, reduce ? 0 : 3000);
  try { store && store.setItem('madiba-gate', '1'); } catch (e) {}
}
$('#enterSound').addEventListener('click', () => openSite(true));
{ const silent = $('#enterSilent'); if (silent) silent.addEventListener('click', () => openSite(false)); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !gate.classList.contains('gone')) openSite(true); });
let seen = false; try { seen = store && store.getItem('madiba-gate') === '1'; } catch (e) {}
if (seen || reduce) { gate.classList.add('gone'); document.body.classList.remove('gated'); nav.classList.add('show'); }

/* ---------- reveals on the beat ---------- */
const rvIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; el.classList.add('in', 'on');
  if (el.classList.contains('iris')) setTimeout(() => el.classList.add('done'), 1700); rvIO.unobserve(el); }), { threshold: .18 });
function kick() { $$('.rv,.iris,.foot-lisere').forEach(el => rvIO.observe(el)); }
if (!gate || gate.classList.contains('gone')) kick();

/* ---------- language switch: same page, other shore ---------- */
$$('.langsw a').forEach(a => a.addEventListener('click', () => { if (location.hash) a.href = a.getAttribute('href') + location.hash; }));

/* ---------- navigation: current arc + chronometer beads ---------- */
const secs = $$('main > section'), links = $$('#arcs a'), beads = [...$$('.beads i'), ...$$('#mbeads i')], visited = new Set();
const navIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const i = secs.indexOf(e.target);
  links.forEach((a, k) => a.classList.toggle('cur', k === i)); for (let k = 0; k <= i; k++) visited.add(k);
  beads.forEach((b, k) => b.classList.toggle('on', visited.has(k % 7)));
  $$('.pillar').forEach(p => $$('.tile', p).forEach(t => { const n = +t.dataset.i; t.classList.toggle('on', visited.has(n)); t.classList.toggle('cur', n === i); }));
  $$('#mfrieze .tile').forEach(t => t.classList.toggle('on', visited.has(+t.dataset.i))); }), { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => navIO.observe(s));
const menu = $('#menuBtn'), arcs = $('#arcs');
menu.addEventListener('click', () => { const o = arcs.classList.toggle('open'); menu.setAttribute('aria-expanded', String(o)); });
links.forEach(a => a.addEventListener('click', () => { arcs.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));

/* ---------- cover: light tilt under the hand ---------- */
const cover = $('#cover');
if (cover && !reduce && matchMedia('(hover:hover)').matches) {
  addEventListener('pointermove', e => { const r = cover.getBoundingClientRect(); const x = (e.clientX - r.left - r.width / 2) / innerWidth, y = (e.clientY - r.top - r.height / 2) / innerHeight;
    cover.style.transform = `rotateY(${-8 + x * 10}deg) rotateX(${2 - y * 6}deg)`; }, { passive: true });
}

/* ---------- illustrations (illus.js) ---------- */
if (window.MadibaIllus) { MadibaIllus.render(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => $$('.pillar').forEach(p => { MadibaIllus.render(p.parentNode); }), 300); }); }
/* twenty-seven moons light up one by one over the island */
{ const isl = $('[data-ill="island"]'); if (isl) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect();
  $$('.moon', isl).forEach((m, k) => setTimeout(() => m.classList.add('on'), reduce ? 0 : 120 * k)); }, { threshold: .4 }).observe(isl); }
/* dawn arcs draw themselves */
{ const d = $('.dawn'); if (d) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { d.classList.add('in'); o.disconnect(); } }, { threshold: .2 }).observe(d); }
/* ---------- trailers ---------- */
$$('.player[data-video]').forEach(p => {
  const portrait = () => innerHeight > innerWidth && innerWidth < 760;
  const img = $('img', p); if (portrait()) { img.src = img.dataset.v; p.classList.add('v'); }
  $('.play', p).addEventListener('click', () => {
    const entry = ((FR && CONFIG.videosFr) || CONFIG.videos)[p.dataset.video];
    const src = BASE + (entry[portrait() ? 'v' : 'h'] || entry.v || entry.h);
    if (!entry.h) p.classList.add('v');
    const v = document.createElement('video'); v.src = src; v.controls = true; v.playsInline = true; v.autoplay = true; v.setAttribute('aria-label', p.dataset.label);
    p.innerHTML = ''; p.appendChild(v); const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  });
});

/* ---------- RFI interview with FR / EN subtitles ---------- */
{
  const v = $('#rfiVideo'), caps = $('#rfiCaps'), btn = $('#rfiPlayer .play'); let lang = window.MADIBA_CAP || 'en';
  btn.addEventListener('click', () => { btn.remove(); v.controls = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); });
  const show = () => { if (lang === 'off') { caps.innerHTML = ''; return; } const t = v.currentTime; const c = DATA.rfi.find(c => t >= c.a && t < c.b);
    caps.innerHTML = ''; if (!c) return; const sm = document.createElement('small'); sm.textContent = c.spk; const sp = document.createElement('span'); sp.textContent = c[lang]; caps.append(sm, sp); };
  v.addEventListener('timeupdate', show);
  $$('.capbar button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.cap; $$('.capbar button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); show(); }));
}

/* ---------- the voice of the Umfè: prologue player + live golden wave ---------- */
{
  const au = $('#prologue'), pp = $('#pp'), bar = $('#prog'), fill = $('#prog i'), tm = $('#ptime'), line = $('#nowline');
  let an = null, buf = null, level = 0;
  function analyser() { if (an || !window.AudioContext) return; try { const ac = new AudioContext(); const src = ac.createMediaElementSource(au); an = ac.createAnalyser(); an.fftSize = 512; buf = new Uint8Array(an.fftSize); src.connect(an); an.connect(ac.destination); ac.resume && ac.resume(); } catch (e) { an = null; } }
  const energy = () => { if (au.paused) return level *= .94; if (an) { an.getByteTimeDomainData(buf); let s = 0; for (const b of buf) s += ((b - 128) / 128) ** 2; level = level * .7 + Math.min(1, Math.sqrt(s / buf.length) * 4.5) * .3; } else level = .35 + .25 * Math.sin(performance.now() / 180); return level; };
  river($('#voiceWave'), { y: .5, amp: .16, strands: 9, energy });
  pp.addEventListener('click', () => { if (au.paused) { analyser(); const p = au.play(); if (p && p.catch) p.catch(() => {}); } else au.pause(); });
  au.addEventListener('play', () => { $('use', pp).setAttribute('href', '#pause'); pp.setAttribute('aria-label', L.pausePro); });
  au.addEventListener('pause', () => { $('use', pp).setAttribute('href', '#play'); pp.setAttribute('aria-label', L.playPro); });
  let last = '';
  // The scrolling lines are timed to the EN prologue master. The FR page plays
  // the chapter 1 audiobook excerpt instead: no timed lines, the chapter title stays.
  const LINES = FR ? (DATA.prologueFr || []) : DATA.prologue;
  au.addEventListener('timeupdate', () => { const t = au.currentTime, d = au.duration || 199; fill.style.width = (t / d * 100) + '%'; tm.textContent = fmt(t) + ' / ' + fmt(d); bar.setAttribute('aria-valuenow', String(Math.round(t)));
    if (!LINES.length) return;
    const c = LINES.find(c => t >= c[0] && t < c[1] + .35); const txt = c ? c[2] : ''; if (txt !== last) { last = txt; line.style.opacity = 0; setTimeout(() => { line.textContent = txt || ' '; line.style.opacity = 1; }, 180); } });
  const seek = x => { const r = bar.getBoundingClientRect(); au.currentTime = Math.max(0, Math.min(1, (x - r.left) / r.width)) * (au.duration || 199); };
  bar.addEventListener('click', e => seek(e.clientX));
  bar.addEventListener('keydown', e => { if (e.key === 'ArrowRight') au.currentTime += 5; if (e.key === 'ArrowLeft') au.currentTime -= 5; });
}

/* ---------- newsletter ---------- */
$('#news').addEventListener('submit', async e => {
  e.preventDefault(); const em = $('#email'), msg = $('#newsMsg');
  if (!em.value || !em.checkValidity()) { msg.textContent = L.newsBad; em.focus(); return; }
  if (!CONFIG.newsletterEndpoint) { msg.textContent = L.newsOk; em.value = ''; return; }
  try { const r = await fetch(CONFIG.newsletterEndpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(e.target) });
    msg.textContent = r.ok ? L.newsOk : L.newsErr; if (r.ok) em.value = ''; }
  catch (err) { msg.textContent = L.newsErr; }
});

/* ---------- gallery strip ---------- */
$$('.strip-nav button').forEach(b => b.addEventListener('click', () => { const s = $('#strip'); s.scrollBy({ left: Number(b.dataset.dir) * s.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' }); }));
$('#strip').addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#strip').scrollBy({ left: 300 }); if (e.key === 'ArrowLeft') $('#strip').scrollBy({ left: -300 }); });

/* ---------- sticky Amazon button: always one tap away, hidden while the hero buy box is on screen ---------- */
{ const sb = $('#stickyBuy'), buy = $('#buy'); let heroVis = true;
  new IntersectionObserver(es => { heroVis = es[0].isIntersecting; sb.classList.toggle('show', !heroVis && document.body.classList.contains('gated') === false); }, { threshold: 0 }).observe(buy);
  addEventListener('scroll', () => sb.classList.toggle('show', !heroVis && !document.body.classList.contains('gated')), { passive: true }); }
}
