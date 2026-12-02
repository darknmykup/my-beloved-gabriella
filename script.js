/* ================= EDIT HERE ================= */
const CONFIG = {
  heroVideo: 'media/video5.mp4',   // optional muted background video for the top, e.g. 'media/hero.mp4'
  lines: ['BROOO IS YOUR DAY TODAY', 'YOU ARE THE PRETTYIEST GIRL', 'IM SO GLAD THAT I KNOWWWW YOU']
};

// Put your files in a "media" folder and fill in "src". Empty src = placeholder.
// type: 'img' or 'video' (videos are always muted and only play while visible)
const MEDIA = [
  { type: 'img', src: 'media/photo1.jpg', cap: 'PRETTY GIRL' },
  { type: 'video', src: 'media/video1.mp4', cap: 'I LOVE WHEN I SEE YOUR FACE BRO ' },
  { type: 'video', src: 'media/video2.mp4', cap: 'URRRR BODY TEA' },
  { type: 'video', src: 'media/video3.mp4', cap: 'U REMEMBER THAT VIDEO, I FUCKING LOVE IT' },
  { type: 'video', src: 'media/video4.mp4', cap: 'URRRRR CATSSSS' },
  { type: 'video', src: 'media/video5.mp4', cap: 'I LOVE THE FACT U WAS TAKING A SHOWER THIS MOMENT 😭' },
  { type: 'video', src: 'media/video6.mp4', cap: 'DAMN BRO U ARE SO 🤤🤤🤤🤤' }
];

// Cards: [title, text]  (swap in your inside jokes!)
const REASONS = [
  ['I REMEMBER WHEN I FIRST MET YOU', 'TS LOWK MADE ME HAPPY, CUZ WE LOOK ALIKE IN TASTE N SHI'],
  ['YEAT', 'TS MADE US CLOSER, I LOVE YOUR TASTE IN MUSIC BTW, AND YEAT IS ONE OF THEM'],
  ['HOW PRETTY U ARE', 'NAH BRO, TS FOR REAL, REAL TALK, U REAL BEAUTIFULL, LOWK A PRINCESS'],
  ['OUR MESSAGES', 'BRO LOWK I WAS A LIL BIT SHY, CUZ I DUNNO HOW I ENDED TALKING WITH YOU SM IN INSTRAGRAM 😭 BUT YEAH, NOW WE GOT 400+ STREAK IN TIKTOK'],
  ['THATS YOUR DAY THO', 'NOW ITS YOUR FUCKING BIRTHDAY BR0OOOOO, AND IM GLAD IM HERE TO SEND THIS TO YOU, AND WISH YOU THE BEST'],
  ['QUEEN', 'AND JUST KEEP BEING WHO YOU ARE BRO, CUZ I FUCKING LOVE YOU, AND I WANNA MET YOU FOR REAL']
];
/* ============================================= */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const buzz = p => navigator.vibrate && navigator.vibrate(p);

/* ---------- Confetti engine ---------- */
const cv = $('#fx'), cx = cv.getContext('2d'), COL = ['#f6c453', '#ff4d8d', '#fff4e6', '#c77dff', '#ffe6a8'];
let P = [], raf = 0;
const fit = () => { const r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); };
fit(); addEventListener('resize', fit);

function boom(x = innerWidth / 2, y = innerHeight / 2, n = 140) {
  if (reduce) n = Math.min(n, 25);
  for (let i = 0; i < n; i++) {
    const a = rand(0, 6.28), v = rand(4, 13);
    P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, w: rand(6, 12), h: rand(3, 8), r: rand(0, 6), vr: rand(-.2, .2), c: COL[i % 5], l: 1 });
  }
  if (!raf) tick();
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  P = P.filter(p => p.l > 0 && p.y < innerHeight + 40);
  P.forEach(p => {
    p.vy += .25; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= .006;
    cx.save(); cx.globalAlpha = Math.max(p.l, 0); cx.translate(p.x, p.y); cx.rotate(p.r);
    cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
  });
  raf = P.length ? requestAnimationFrame(tick) : 0;
}
const party = (n = 5) => { for (let i = 0; i < n; i++) setTimeout(() => boom(rand(0, innerWidth), rand(0, innerHeight * .5), 90), i * 280); };

/* ---------- Gate → hero ---------- */
$$('.hero-txt>*,.arch').forEach((e, i) => e.style.setProperty('--i', i));
if (CONFIG.heroVideo) $('#bgv').src = CONFIG.heroVideo;

$('#open').onclick = () => {
  $('#gate').classList.add('out');
  document.body.classList.remove('locked');
  boom(innerWidth / 2, innerHeight / 2, 200); setTimeout(() => party(4), 600); buzz(40);
  typeLoop();
};

async function typeLoop() {
  const el = $('#type'), wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(1600);
  for (let i = 0; ; i++) {
    for (const ch of CONFIG.lines[i % CONFIG.lines.length]) { el.textContent += ch; await wait(55); }
    await wait(1800);
    while (el.textContent) { el.textContent = el.textContent.slice(0, -1); await wait(22); }
    await wait(300);
  }
}

/* ---------- Unlock cards ---------- */
let opened = 0;
$('#pcount').textContent = `0 / ${REASONS.length}`;
REASONS.forEach(([t, d], i) => {
  const w = document.createElement('div'); w.className = 'rv'; w.style.transitionDelay = i * 90 + 'ms';
  w.innerHTML = `<div class="card" tabindex="0"><div class="f"><svg class="crn s"><use href="#crown"/></svg><small>Tap to unlock</small></div><div class="b"><h3>${t}</h3><p>${d}</p></div></div>`;
  const c = w.firstChild;
  const flip = () => {
    if (c.classList.contains('open')) return;
    c.classList.add('open'); opened++; buzz(30);
    $('#pbar').style.width = opened / REASONS.length * 100 + '%';
    $('#pcount').textContent = `${opened} / ${REASONS.length}`;
    const b = c.getBoundingClientRect(); boom(b.left + b.width / 2, b.top + b.height / 2, 45);
    if (opened === REASONS.length) setTimeout(() => { $('#secret').classList.add('show'); party(6); buzz([60, 40, 60]); }, 900);
  };
  c.onclick = flip; c.onkeydown = e => e.key === 'Enter' && flip();
  $('#cards').append(w);
});

/* ---------- Gallery + lightbox ---------- */
MEDIA.forEach((m, i) => {
  const f = document.createElement('figure');
  f.className = 'mem rv'; f.style.transitionDelay = (i % 4) * 90 + 'ms';
  const body = !m.src ? `<em>${m.type === 'video' ? '🎬 Add video' : '📸 Add photo'}</em>`
    : m.type === 'video' ? `<video src="${m.src}" poster="${m.src.replace('.mp4', '.jpg')}" muted loop playsinline autoplay preload="auto"></video>`
    : `<img src="${m.src}" alt="${m.cap}" loading="lazy">`;
  f.innerHTML = body + `<figcaption>${m.cap}</figcaption>`;
  f.onclick = () => m.src && view(m);
  $('#grid').append(f);
});

const lb = $('#lb'), lbc = $('#lbc');
function view(m) {
  lbc.innerHTML = m.type === 'video' ? `<video src="${m.src}" muted loop playsinline autoplay></video>` : `<img src="${m.src}" alt="">`;
  lb.classList.add('on');
}
const shut = () => { lb.classList.remove('on'); lbc.innerHTML = ''; };
$('#lbx').onclick = shut; lb.onclick = e => e.target === lb && shut();
addEventListener('keydown', e => e.key === 'Escape' && shut());

/* ---------- Videos: always muted, play only while visible ---------- */
const vo = new IntersectionObserver(es => es.forEach(x => {
  const v = x.target; v.muted = true;
  x.isIntersecting ? v.play().catch(() => {}) : v.pause();
}), { threshold: .15 });
$$('.mem video,.bgv[src]').forEach(v => vo.observe(v));

/* ---------- Scroll reveal + progress bar ---------- */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .15 });
$$('.rv').forEach(e => io.observe(e));
addEventListener('scroll', () => {
  $('#bar').style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + '%';
}, { passive: true });

/* ---------- Birthday cake ---------- */
$('#blow').onclick = function () {
  const out = $('#cake').classList.toggle('out');
  this.textContent = out ? 'HELL YEAHHHHHH' : 'BLOW TF OUT THE CANDLESSSSSSSS';
  $('#letter').classList.toggle('show', out);
  if (out) { party(8); buzz([60, 40, 60]); }
};

/* ---------- Extras ---------- */
$('#party').onclick = () => { party(3); buzz(30); };

let taps = 0; // easter egg: tap the crown 5 times → crown rain
$('#crown').onclick = e => {
  boom(e.clientX, e.clientY, 60);
  if (++taps % 5) return;
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('span');
    s.className = 'rc'; s.textContent = '👑';
    s.style.cssText = `left:${rand(0, 100)}vw;animation-delay:${rand(0, 1.5)}s;font-size:${rand(18, 44)}px`;
    document.body.append(s); setTimeout(() => s.remove(), 5000);
  }
};

if (matchMedia('(pointer:fine)').matches)
  addEventListener('pointermove', e => { const g = $('#glow'); g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; });

for (let i = 0; i < 16; i++) { // slow floating gold dust
  const s = document.createElement('i'); s.className = 'sp';
  s.style.cssText = `left:${rand(0, 100)}vw;--s:${rand(2, 6)}px;--d:${rand(10, 20)}s;--dl:-${rand(0, 15)}s;--x:${rand(-40, 40)}px`;
  document.body.append(s);
}

/* ---------- v2: decoration + navigation ---------- */
$$('.mq b').forEach(b => b.textContent = 'Happy Birthday ✦ Gabriella ✦ Queen ✦ '.repeat(5));

$$('.hero,#wish').forEach(s => { // twinkling stars
  for (let i = 0; i < 8; i++) {
    const t = document.createElement('i'); t.className = 'st';
    t.style.cssText = `left:${rand(3, 95)}%;top:${rand(5, 92)}%;--z:${rand(8, 20)}px;animation-delay:${rand(0, 3)}s`;
    s.append(t);
  }
});

const links = $$('.nav a'), so = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('#top,#reasons,#memories,#wish').forEach(s => so.observe(s));

const tilt = $('.arch img'); // desktop: the photo follows the pointer
if (tilt && matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e =>
  tilt.style.transform = `perspective(900px) rotateY(${(e.clientX / innerWidth - .5) * 10}deg) rotateX(${(.5 - e.clientY / innerHeight) * 8}deg)`);
