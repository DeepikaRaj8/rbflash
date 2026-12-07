// ---- Add or edit categories here ----
const A = (s, e) => Array.from({length: e.charCodeAt(0) - s.charCodeAt(0) + 1}, (_, i) => String.fromCharCode(s.charCodeAt(0) + i));
const SHAPES = {
  Circle:'<circle cx="50" cy="50" r="42"/>',
  Square:'<rect x="10" y="10" width="80" height="80"/>',
  Triangle:'<polygon points="50,8 94,90 6,90"/>',
  Rectangle:'<rect x="4" y="25" width="92" height="50"/>',
  Star:'<polygon points="50,5 61,38 96,38 68,58 78,92 50,71 22,92 32,58 4,38 39,38"/>',
  Heart:'<path d="M50 90 C10 60 5 30 25 18 C38 10 48 18 50 28 C52 18 62 10 75 18 C95 30 90 60 50 90Z"/>',
  Oval:'<ellipse cx="50" cy="50" rx="46" ry="30"/>',
  Diamond:'<polygon points="50,4 92,50 50,96 8,50"/>'
};
const CATEGORIES = [
  {id:'caps',   title:'Capital Letters', icon:'A', type:'text',  items:A('A','Z')},
  {id:'small',  title:'Small Letters',   icon:'a', type:'text',  items:A('a','z')},
  {id:'numbers',title:'Numbers',         icon:'7', type:'num',   items:Array.from({length:20},(_, i)=>i+1)},
  {id:'shapes', title:'Shapes',          icon:'\u25B2', type:'shape', items:Object.keys(SHAPES)}
];
const COLORS = ['#FFD6A5','#FFADAD','#FDFFB6','#CAFFBF','#9BF6FF','#A0C4FF','#BDB2FF','#FFC6FF'];

// ---- State ----
const $ = id => document.getElementById(id);
const opts = {sound:true, shuffle:false, auto:false};
try { Object.assign(opts, JSON.parse(localStorage.getItem('fc-opts')) || {}); } catch (e) {}
let cat, deck = [], idx = 0, timer = null;

function show(v){ ['home','player','done'].forEach(n => $(n).classList.toggle('hidden', n !== v)); }
function saveOpts(){ try { localStorage.setItem('fc-opts', JSON.stringify(opts)); } catch (e) {} }

// ---- Home ----
CATEGORIES.forEach((c, i) => {
  const b = document.createElement('button');
  b.className = 'tile'; b.style.background = COLORS[i % COLORS.length];
  b.innerHTML = `<b>${c.icon}</b>${c.title}`;
  b.onclick = () => start(c);
  $('tiles').appendChild(b);
});
[['optSound','sound'],['optShuffle','shuffle'],['optAuto','auto']].forEach(([id, k]) => {
  const b = $(id); b.setAttribute('aria-pressed', opts[k]);
  b.onclick = () => { opts[k] = !opts[k]; b.setAttribute('aria-pressed', opts[k]); saveOpts(); };
});

// ---- Player ----
function start(c){
  cat = c; deck = [...c.items]; idx = 0;
  if (opts.shuffle) for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  show('player'); render(); startTimer();
}
function render(){
  const it = deck[idx], el = $('card');
  el.style.background = COLORS[idx % COLORS.length];
  $('player').style.background = COLORS[idx % COLORS.length];
  if (cat.type === 'text') el.innerHTML = `<div class="glyph">${it}</div>`;
  else if (cat.type === 'num') el.innerHTML = `<div class="num" style="display:contents"><div class="glyph">${it}</div><div class="dots">${'<i></i>'.repeat(it)}</div></div>`;
  else el.innerHTML = `<div class="glyph" style="font-size:0"><svg viewBox="0 0 100 100" fill="currentColor">${SHAPES[it]}</svg></div><div class="name">${it}</div>`;
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  $('barFill').style.width = ((idx + 1) / deck.length * 100) + '%';
  speak(String(it));
}
function speak(t){
  if (!opts.sound || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.rate = .85; u.lang = 'en-US'; speechSynthesis.speak(u);
}
function next(){ if (idx < deck.length - 1) { idx++; render(); } else finish(); }
function prev(){ if (idx > 0) { idx--; render(); } }
function startTimer(){ stopTimer(); if (opts.auto) timer = setInterval(next, 2000); }
function stopTimer(){ clearInterval(timer); timer = null; }
function goHome(){ stopTimer(); speechSynthesis && speechSynthesis.cancel(); show('home'); }
function finish(){ stopTimer(); show('done'); confetti(); speak('Great job!'); }

$('zr').onclick = () => { next(); startTimer(); };
$('zl').onclick = () => { prev(); startTimer(); };
$('homeBtn').onclick = e => { e.stopPropagation(); goHome(); };
$('doneHome').onclick = goHome;
$('again').onclick = () => start(cat);
document.addEventListener('keydown', e => {
  if ($('player').classList.contains('hidden')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') next();
  if (e.key === 'ArrowLeft') prev();
});
// swipe (left swipe = next, right swipe = previous)
let sx = null;
$('player').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, {passive:true});
$('player').addEventListener('touchend', e => {
  if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
  if (Math.abs(dx) > 60) { dx < 0 ? next() : prev(); e.preventDefault(); startTimer(); }
});

// ---- Confetti ----
function confetti(){
  const cv = $('confetti'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#FFD43B','#FF6B6B','#4DABF7','#40C057','#F06595','#9775FA'];
  const ps = Array.from({length:220}, () => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5,
    w: 8 + Math.random() * 10, h: 5 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)],
    vy: 3 + Math.random() * 5, vx: -2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4
  }));
  const end = performance.now() + 5000;
  (function frame(t){
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore(); });
    if (t < end) requestAnimationFrame(frame); else ctx.clearRect(0, 0, cv.width, cv.height);
  })(performance.now());
}
