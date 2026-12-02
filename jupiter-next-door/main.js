// "What If Jupiter Moved In Next Door?" — the Moon-breakup format again: our Moon leaves, and Jupiter moves into its spot.
// Flat-vector explainer, vertical 1080×1920, canvas 2D, deterministic in t. Same kit as moon-breakup and clingy-moon.
import { clamp, lerp, seg, ss, eio, eo, mulberry, TAU } from '/core/lib.js';

const W = 1080, H = 1920, CX = W / 2;
const cv = document.getElementById('c'), g = cv.getContext('2d');
await document.fonts.load('900 80px NU'); await document.fonts.load('800 40px NU');
const words = await (await fetch('voices/words.json')).json();
const dur = await (await fetch('voices/dur.json')).json();
const lines = await (await fetch('lines.json')).json();

// ───────── timeline: each line starts after the previous one plus a small gap (longer before and after punchlines)
const GAP = { v03: .2, v09: .45, v10: .45, v12: .5, v13: .55 };
const VO = {}; { let t = .6; for (const L of lines) { t += GAP[L.id] || 0; VO[L.id] = +t.toFixed(3); t += dur[L.id] + .28; } }
const DUR = +(VO.v13 + dur.v13 + 2.2).toFixed(2);
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const at = (id, w, k = 0, e = 1) => { let n = 0; for (const x of words[id]) if (nrm(x[0]).startsWith(nrm(w)) && n++ === k) return VO[id] + Math.max(0, x[e]); throw new Error(`${w} in ${id}`); };
const IDS = lines.map(l => l.id);
const S = [0, ...IDS.slice(1).map(id => VO[id] - .25), DUR];   // scene starts, one scene per line
const T = {
  slowly: at('v01', 'slowly'), jupiter: at('v01', 'jupiter'), next: at('v01', 'next'),
  bad: at('v02', 'bad'), three: at('v02', '300'), heavier: at('v02', 'heavier'), wouldnt: at('v02', 'wouldn'), wed: at('v02', 'wed'), its: at('v02', 'its'),
  already: at('v03', 'already'), ninety: at('v03', '95'), more: at('v03', 'more'), us: at('v03', 'us'),
  hogs: at('v04', 'hogs'), forty: at('v04', '40'), wider: at('v04', 'wider'), fists: at('v04', 'fists'), length: at('v04', 'length'),
  whip: at('v05', 'whip'), month: at('v05', 'month'), day: at('v05', 'day'),
  lap: at('v06', 'lap'), shadow: at('v06', 'shadow'), eclipse: at('v06', '2hour'), every: at('v06', 'every', 1),
  tides: at('v07', 'tides'), pull: at('v07', 'pull'), k25: at('v07', '25000'), oceans: at('v07', 'oceans'), pile: at('v07', 'pile'), km: at('v07', 'kilometres'),
  squeezes: at('v08', 'squeezes'), io: at('v08', 'io'), further: at('v08', 'further'), hard: at('v08', 'hard'), volcanic: at('v08', 'volcanic'),
  hug: at('v09', 'hug'), erupt: at('v09', 'erupt'),
  lock: at('v10', 'lock'), forever: at('v10', 'forever'), half: at('v10', 'half'), never: at('v10', 'never'),
  full: at('v11', 'full'), thousands: at('v11', 'thousands'), goodbye: at('v11', 'goodbye'), stars: at('v11', 'stars'),
  real: at('v12', 'real'), six: at('v12', '600'), dot: at('v12', 'dot'),
  trade: at('v13', 'trade'), little: at('v13', 'little'), sky: at('v13', 'sky'),
};
const sceneAt = t => { let i = 0; while (i < S.length - 2 && t >= S[i + 1]) i++; return i; };


// ───────── palette and drawing kit
const P = { bg0: '#0a0626', bg1: '#1d1152', star: '#b9a8ff', spark: '#ece6ff', navy: '#17163f', gold: '#ffc73a', red: '#ff4d6d', cyan: '#3fe0ff', white: '#ffffff',
  ocean: '#3d8be8', oceanD: '#2a63b8', land: '#5fcf7a', landD: '#3fa35e', moon: '#cfd4ea', moonD: '#a3a9c9', crater: '#b4b9d6', blush: '#ff9fb8', sun: '#ffcf4a', sunD: '#ff9a2e' };
const R0 = mulberry(5), STARS = Array.from({ length: 110 }, () => ({ x: R0() * W, y: R0() * H, k: R0(), r: R0(), tw: R0() * 6 }));
function bg(t, top = P.bg0, bot = P.bg1, a = 1) {
  g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (const [x, y, r, c] of [[200, 520, 420, 'rgba(120,60,200,.16)'], [900, 1250, 520, 'rgba(70,40,180,.14)'], [420, 1700, 480, 'rgba(160,70,200,.10)']]) { const n = g.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, c); n.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = n; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (const s of STARS) { const y = s.y, tw = .55 + .45 * Math.sin(t * 2 + s.tw); if (s.k < .13) sparkle(s.x, y, (10 + s.r * 14) * (.8 + .2 * tw), P.spark, .9 * a); else { g.globalAlpha = (.3 + .5 * s.r) * tw * a; g.fillStyle = P.star; g.beginPath(); g.arc(s.x, y, 1.4 + s.r * 2.6, 0, TAU); g.fill(); } }
  g.restore();
}
function sparkle(x, y, r, col = P.spark, a = 1) { g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x + r * .14, y - r * .14, x + r, y); g.quadraticCurveTo(x + r * .14, y + r * .14, x, y + r); g.quadraticCurveTo(x - r * .14, y + r * .14, x - r, y); g.quadraticCurveTo(x - r * .14, y - r * .14, x, y - r); g.fill(); g.restore(); }
function glow(x, y, r, rgb, a = .6) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function text(s, x, y, px, col = P.white, wt = 900, outline = P.navy, ow = 14, align = 'center', a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${wt} ${px}px NU`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  if (outline) { g.lineWidth = ow; g.strokeStyle = outline; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); g.restore();
}
const pop = (t, t0, d = .35) => { const u = clamp((t - t0) / d); return u <= 0 ? 0 : 1 + Math.sin(u * Math.PI) * .18 * (1 - u) - (1 - eo(u)) * .9; };   // scale-in with a little overshoot
function arrow(x0, y0, x1, y1, col, w = 16, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
  const ang = Math.atan2(y1 - y0, x1 - x0), hl = w * 2.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(ang) * hl * .6, y1 - Math.sin(ang) * hl * .6); g.stroke();
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(ang - .5) * hl, y1 - Math.sin(ang - .5) * hl); g.lineTo(x1 - Math.cos(ang + .5) * hl, y1 - Math.sin(ang + .5) * hl); g.closePath(); g.fill(); g.restore();
}

// ───────── the characters
// face: mood = 'happy' | 'worried' | 'annoyed' | 'sad' | 'guilty' | 'scared' | 'love'; look = eye offset (-1..1)
function face(r, mood, t, look = 0, blinkSeed = 0) {
  const ex = r * .3, ey = -r * .05, ew = r * .11, eh = r * .15;
  const bl = ((t + blinkSeed) % 3.7) < .12 ? .12 : 1;                      // blink
  g.fillStyle = P.navy;
  for (const s of [-1, 1]) {
    g.save(); g.translate(s * ex + look * r * .06, ey);
    if (mood === 'annoyed') { g.beginPath(); g.ellipse(0, 0, ew, eh * .55, 0, 0, TAU); g.fill(); g.lineWidth = r * .045; g.strokeStyle = P.navy; g.lineCap = 'round'; g.beginPath(); g.moveTo(-ew * 1.2, -eh * (s > 0 ? .9 : 1.5)); g.lineTo(ew * 1.2, -eh * (s > 0 ? 1.5 : .9)); g.stroke(); }
    else if (mood === 'love') { g.fillStyle = P.red; g.beginPath(); g.moveTo(0, eh * .6); g.bezierCurveTo(-ew * 1.6, -eh * .2, -ew * .5, -eh * 1.2, 0, -eh * .3); g.bezierCurveTo(ew * .5, -eh * 1.2, ew * 1.6, -eh * .2, 0, eh * .6); g.fill(); g.fillStyle = P.navy; }
    else { g.beginPath(); g.ellipse(0, 0, ew, eh * bl, 0, 0, TAU); g.fill(); if (bl > .5) { g.fillStyle = P.white; g.beginPath(); g.arc(-ew * .3, -eh * .35, ew * .38, 0, TAU); g.fill(); g.fillStyle = P.navy; } }
    if (mood === 'worried' || mood === 'scared' || mood === 'sad') { g.lineWidth = r * .04; g.strokeStyle = P.navy; g.lineCap = 'round'; g.beginPath(); g.moveTo(-ew * 1.1, -eh * (s > 0 ? 1.7 : 1.2)); g.lineTo(ew * 1.1, -eh * (s > 0 ? 1.2 : 1.7)); g.stroke(); }
    g.restore();
  }
  g.fillStyle = 'rgba(255,140,170,.55)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * .5, r * .17, r * .1, r * .06, 0, 0, TAU); g.fill(); }
  g.strokeStyle = P.navy; g.lineWidth = r * .045; g.lineCap = 'round'; g.beginPath();
  const my = r * .22;
  if (mood === 'happy' || mood === 'love') g.arc(0, my - r * .08, r * .14, Math.PI * .15, Math.PI * .85);
  else if (mood === 'guilty') { g.moveTo(-r * .12, my); g.quadraticCurveTo(0, my + r * .04, r * .12, my - r * .04); }
  else if (mood === 'annoyed') { g.moveTo(-r * .1, my + r * .02); g.lineTo(r * .1, my - r * .01); }
  else if (mood === 'scared') { g.stroke(); g.fillStyle = P.navy; g.beginPath(); g.ellipse(0, my + r * .02, r * .07, r * .09, 0, 0, TAU); g.fill(); return; }
  else g.arc(0, my + r * .1, r * .12, Math.PI * 1.15, Math.PI * 1.85);   // sad / worried
  g.stroke();
}
function earth(x, y, r, t, mood = 'happy', o = {}) {
  g.save(); g.translate(x, y); if (o.squash) g.scale(1 + o.squash, 1 - o.squash);
  glow(0, 0, r * 1.45, '90,170,255', .28);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.save(); g.clip();
  g.fillStyle = P.ocean; g.fillRect(-r, -r, 2 * r, 2 * r);
  const rot = (o.rot ?? t * .25) % TAU;                                     // continents slide across as it spins
  for (const [u, v, s] of [[.2, -.35, .42], [.75, .15, .5], [1.3, -.1, .36], [1.85, .4, .3], [2.6, -.3, .45], [3.4, .25, .4], [4.2, -.2, .5], [5.0, .3, .35], [5.7, -.45, .3]]) {
    const a = u + rot, cx = Math.sin(a) * r, vis = Math.cos(a); if (vis < -.1) continue;
    g.fillStyle = P.land; g.beginPath(); g.ellipse(cx, v * r, r * s * .55 * Math.max(.2, vis), r * s * .36, 0, 0, TAU); g.ellipse(cx + r * s * .25 * vis, v * r + r * s * .2, r * s * .35 * Math.max(.2, vis), r * s * .25, 0, 0, TAU); g.fill();
  }
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(0, -r * .93, r * .45, r * .12, 0, 0, TAU); g.fill();   // ice cap
  g.fillStyle = 'rgba(20,30,90,.28)'; g.beginPath(); g.arc(r * .35, r * .1, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .08, r * 1.02, 0, TAU, true); g.fill('evenodd');   // cel shadow
  g.restore();
  if (!o.noFace) face(r, mood, t, o.look || 0, 0);
  g.restore();
}
function moon(x, y, r, t, mood = 'happy', o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.tilt || 0);
  glow(0, 0, r * 1.5, '200,200,255', .22);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.save(); g.clip();
  g.fillStyle = P.moon; g.fillRect(-r, -r, 2 * r, 2 * r);
  for (const [cx, cy, s] of [[-.45, -.45, .2], [.4, -.55, .13], [.55, .35, .18], [-.55, .4, .12], [.05, .65, .1], [-.1, -.75, .08]]) { g.fillStyle = P.crater; g.beginPath(); g.arc(cx * r, cy * r, s * r, 0, TAU); g.fill(); g.fillStyle = P.moonD; g.beginPath(); g.arc(cx * r + s * r * .2, cy * r + s * r * .2, s * r * .75, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(40,30,100,.3)'; g.beginPath(); g.arc(r * .35, r * .1, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .08, r * 1.02, 0, TAU, true); g.fill('evenodd');
  g.restore();
  if (!o.noFace) face(r, mood, t, o.look || 0, 1.3);
  g.restore();
}
function sun(x, y, r, t, o = {}) {
  const red = o.red || 0;
  glow(x, y, r * (2.2 + .1 * Math.sin(t * 2)), red ? '255,90,60' : '255,200,80', .5);
  g.save(); g.translate(x, y);
  const N = 14; g.fillStyle = red ? '#ff7a4a' : P.sunD; g.beginPath(); for (let i = 0; i <= N * 2; i++) { const a = i / (N * 2) * TAU + t * .15, rr = r * (i % 2 ? 1.12 : 1.24); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill();
  g.fillStyle = red ? '#ff5a3c' : P.sun; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
  g.fillStyle = red ? 'rgba(160,30,30,.3)' : 'rgba(255,140,40,.35)'; g.beginPath(); g.arc(r * .3, r * .15, r * 1.05, 0, TAU); g.arc(-r * .12, -r * .06, r, 0, TAU, true); g.fill('evenodd');
  g.restore();
}
function hand(x0, y0, x1, y1, col, w) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - w, x1, y1); g.stroke(); g.restore(); }
function card(x, y, w, h, a = 1) { g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(12,10,44,.72)'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 24); g.fill(); g.strokeStyle = 'rgba(185,168,255,.4)'; g.lineWidth = 3; g.stroke(); g.restore(); }

// a lumpy potato moon. o: { col, dark, light, rot, grooves (0..1), crack (0..1), squash, shades }
function potatoPath(r, seed = 0) {
  g.beginPath();
  for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, k = 1 + .1 * Math.cos(2 * a) + .05 * Math.sin(3 * a + 1 + seed) + .03 * Math.cos(5 * a + seed * 2); g.lineTo(Math.cos(a) * r * 1.22 * k, Math.sin(a) * r * .92 * k); }
  g.closePath();
}
function potato(x, y, r, t, mood = 'happy', o = {}) {
  const col = o.col || P.pho, dark = o.dark || P.phoD, light = o.light || P.phoL, seed = o.seed || 0;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); if (o.squash) g.scale(1 + o.squash, 1 - o.squash * .7);
  glow(0, 0, r * 1.6, '230,200,180', .16);
  potatoPath(r, seed); g.fillStyle = col; g.fill();
  g.save(); potatoPath(r, seed); g.clip();
  // craters (Phobos keeps its big Stickney crater on the left)
  for (const [cx, cy, s] of (o.big === false ? [] : [[-.72, .05, .34]]).concat([[.55, -.4, .14], [.75, .35, .12], [-.2, -.6, .1], [.1, .6, .11], [-.5, -.45, .08]])) {
    g.fillStyle = dark; g.beginPath(); g.arc(cx * r, cy * r, s * r, 0, TAU); g.fill(); g.fillStyle = light; g.beginPath(); g.arc(cx * r - s * r * .2, cy * r - s * r * .25, s * r * .55, 0, TAU); g.fill(); }
  // the grooves: long parallel stretch marks
  const gv = o.grooves || 0;
  if (gv > 0) { g.strokeStyle = dark; g.lineCap = 'round'; g.lineWidth = r * .045;
    for (let i = 0; i < 6; i++) { const yy = (-.55 + i * .22) * r, L = clamp(gv * 1.6 - i * .1); if (L <= 0) continue; g.beginPath(); for (let k = 0; k <= 20 * L; k++) { const u = k / 20, xx = (-1.1 + u * 2.2) * r; g.lineTo(xx, yy + Math.sin(u * 3 + i) * r * .05 + (xx / r) ** 2 * r * .06); } g.stroke(); } }
  g.fillStyle = 'rgba(40,25,30,.3)'; g.beginPath(); g.arc(r * .4, r * .12, r * 1.25, 0, TAU); g.arc(-r * .2, -r * .1, r * 1.12, 0, TAU, true); g.fill('evenodd');
  // cracks
  const ck = o.crack || 0;
  if (ck > 0) { g.strokeStyle = '#2a1a20'; g.lineWidth = r * .06; g.lineJoin = 'round'; const R = mulberry(31);
    for (let j = 0; j < 4; j++) { let px = 0, py = 0, a = j * TAU / 4 + .4; g.beginPath(); g.moveTo(px, py); for (let k = 0; k < 5 * ck; k++) { a += (R() - .5) * .9; px += Math.cos(a) * r * .28; py += Math.sin(a) * r * .22; g.lineTo(px, py); } g.stroke(); } }
  g.restore();
  if (!o.noFace) { g.save(); g.translate(r * .15, -r * .02); face(r * .72, mood, t, o.look || 0, 2.1 + seed); g.restore(); }
  if (o.shades) { g.save(); g.translate(r * .15 + (o.look || 0) * r * .04, -r * .06); g.fillStyle = '#111'; for (const s of [-1, 1]) { g.beginPath(); g.roundRect(s * r * .22 - r * .16, -r * .1, r * .32, r * .2, r * .06); g.fill(); } g.fillRect(-r * .1, -r * .05, r * .2, r * .04); g.restore(); }
  g.restore();
}
function arm(x0, y0, x1, y1, bend, col = P.marsD, w = 34) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, cx = mx - dy / L * bend, cy = my + dx / L * bend;
  g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
  g.fillStyle = col; g.beginPath(); g.arc(x1, y1, w * .75, 0, TAU); g.fill(); g.restore();
}
function heart(x, y, s, col = P.red, a = 1, broken = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  const shape = () => { g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -55, 0, -22); g.bezierCurveTo(30, -55, 60, -10, 0, 30); g.fill(); };
  if (!broken) shape();
  else for (const sd of [-1, 1]) { g.save(); g.translate(sd * broken * 16, broken * 8); g.rotate(sd * broken * .22); g.beginPath(); g.moveTo(0, -60); g.lineTo(sd * 8, -22); g.lineTo(-sd * 6, -4); g.lineTo(sd * 6, 12); g.lineTo(0, 40); g.lineTo(sd * 80, 40); g.lineTo(sd * 80, -60); g.closePath(); g.clip(); shape(); g.restore(); }
  g.restore();
}
function bubble(x, y, s, str, k, tail = -1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `1000 ${s}px NU`; const w = g.measureText(str).width + s * 1.1, h = s * 1.7;
  g.fillStyle = P.white; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2.4); g.fill();
  g.beginPath(); g.moveTo(tail * w * .2, h * .4); g.lineTo(tail * w * .34, h * .95); g.lineTo(tail * w * .02, h * .45); g.fill();
  text(str, 0, s * .36, s, P.navy, 1000, null, 0); g.restore();
}
function flag(x, y, s, t, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * s, k * s); g.fillStyle = '#e8e0d8'; g.fillRect(-4, -120, 8, 120);
  g.fillStyle = P.flag; g.beginPath(); g.moveTo(4, -120); for (let i = 0; i <= 10; i++) g.lineTo(4 + i * 9, -120 + Math.sin(t * 6 + i * .6) * 5); for (let i = 10; i >= 0; i--) g.lineTo(4 + i * 9, -70 + Math.sin(t * 6 + i * .6) * 5); g.fill(); g.restore(); }
function box(x, y, s, str) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#d9a86a'; g.fillRect(-70, -55, 140, 110); g.fillStyle = '#b8864a'; g.fillRect(-70, -55, 140, 22); g.fillStyle = '#c99858'; g.fillRect(-12, -55, 24, 110);
  text(str, 0, 22, 30, P.navy, 1000, null, 0); g.restore(); }
function suitcase(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#3fb7ff'; g.beginPath(); g.roundRect(-55, -40, 110, 80, 12); g.fill(); g.strokeStyle = '#2a7ab8'; g.lineWidth = 8; g.beginPath(); g.roundRect(-20, -58, 40, 22, 6); g.stroke(); g.fillStyle = '#ffc73a'; g.fillRect(-55, -6, 110, 10); g.restore(); }
// ───────── new characters: Jupiter (the clingy neighbour), Io, and the Earth's landscape
Object.assign(P, { j0: '#f6e7c8', j1: '#e2b07a', j2: '#c47d4e', j3: '#efd2a2', spot: '#d65a3c', spotD: '#a8402b', jarm: '#b8723f',
  io: '#f2d24b', ioD: '#c98a2a', ioL: '#fff07a', rock: '#a08a7a', rockD: '#7a6658', rockL: '#c2ad9c',
  sky0: '#0b1640', sky1: '#28307a', hill0: '#2f8f55', hill1: '#1f6a40', hill2: '#164d31', skin: '#f1c19a', skinD: '#d79a72', lava: '#ff6a2a' });
function jupiter(x, y, r, t, mood = 'happy', o = {}) {
  g.save(); g.translate(x, y); if (o.squash) g.scale(1 + o.squash, 1 - o.squash);
  glow(0, 0, r * 1.5, o.glowRGB || '255,200,140', o.glowA ?? .26);
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.save(); g.clip();
  g.fillStyle = P.j0; g.fillRect(-r, -r, 2 * r, 2 * r);
  const sh = t * .6;                                                          // the bands wobble a little as it spins
  for (const [v, h, c] of [[-.86, .1, P.j2], [-.66, .12, P.j1], [-.42, .1, P.j3], [-.22, .13, P.j1], [.05, .09, P.j3], [.2, .14, P.j2], [.42, .1, P.j1], [.62, .12, P.j3], [.82, .12, P.j1]]) {
    g.fillStyle = c; g.beginPath(); g.moveTo(-r, (v - h / 2) * r);
    for (let k = 0; k <= 24; k++) { const xx = -r + k / 24 * 2 * r; g.lineTo(xx, (v - h / 2) * r + Math.sin(xx / r * 6 + sh + v * 9) * r * .015); }
    for (let k = 24; k >= 0; k--) { const xx = -r + k / 24 * 2 * r; g.lineTo(xx, (v + h / 2) * r + Math.sin(xx / r * 5 - sh + v * 7) * r * .015); }
    g.fill();
  }
  // the Great Red Spot, drifting slowly across
  const sx = ((o.spot ?? .45) + Math.sin(t * .2) * .05) * r;
  g.fillStyle = P.spotD; g.beginPath(); g.ellipse(sx, r * .5, r * .2, r * .1, 0, 0, TAU); g.fill();
  g.fillStyle = P.spot; g.beginPath(); g.ellipse(sx - r * .01, r * .49, r * .15, r * .065, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(60,20,30,.28)'; g.beginPath(); g.arc(r * .35, r * .1, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .08, r * 1.02, 0, TAU, true); g.fill('evenodd');
  g.restore();
  if (!o.noFace) face(r * .9, mood, t, o.look || 0, .4);
  g.restore();
}
function io(x, y, r, t, mood = 'happy', o = {}) {
  potato(x, y, r, t, mood, { col: P.io, dark: P.ioD, light: P.ioL, big: false, seed: 1.3, ...o });
}
// a volcanic plume: an umbrella of particles thrown up and falling back
function plume(x, y, h, ang, t, k, col = '255,225,140') {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); const R = mulberry(9);
  for (let i = 0; i < 60; i++) { const sp = (R() - .5) * 1.6, ph = (t * .8 + R()) % 1, u = ph * k;
    const px = sp * h * .55 * u, py = -h * k * (4 * u * (1 - u)) ; g.fillStyle = `rgba(${col},${(1 - ph) * .9})`; g.beginPath(); g.arc(px, py, 3 + R() * 7, 0, TAU); g.fill(); }
  g.restore();
}
// the night landscape on Earth. o: { star (star alpha), lit (0..1 sky brightened by Jupiter) }
function land(t, o = {}) {
  const lit = o.lit || 0;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, lit ? `rgb(${lerp(11, 60, lit)},${lerp(22, 70, lit)},${lerp(64, 130, lit)})` : P.sky0); gr.addColorStop(.65, lit ? `rgb(${lerp(40, 150, lit)},${lerp(48, 120, lit)},${lerp(122, 150, lit)})` : P.sky1); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const sa = o.star ?? 1; if (sa > 0) for (const s of STARS) { if (s.y > 1150) continue; const tw = .55 + .45 * Math.sin(t * 2 + s.tw); if (s.k < .13) sparkle(s.x, s.y, (8 + s.r * 12) * tw, P.spark, .9 * sa); else { g.globalAlpha = (.3 + .5 * s.r) * tw * sa; g.fillStyle = P.star; g.beginPath(); g.arc(s.x, s.y, 1.4 + s.r * 2.4, 0, TAU); g.fill(); g.globalAlpha = 1; } }
}
function hills(lit = 0) {
  const c = (a, b) => lit ? b : a;
  g.fillStyle = c(P.hill2, '#3a6a52'); g.beginPath(); g.moveTo(0, 1240); for (let x = 0; x <= W; x += 30) g.lineTo(x, 1240 - Math.max(0, Math.sin(x / 230 + .4)) * 120 - Math.sin(x / 61) * 8); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  g.fillStyle = c(P.hill1, '#3f8a5c'); g.beginPath(); g.moveTo(0, 1330); for (let x = 0; x <= W; x += 30) g.lineTo(x, 1330 + Math.sin(x / 180 + 2) * 30); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  g.fillStyle = c('#174f34', '#2f7a4c'); g.beginPath(); g.moveTo(0, 1520); for (let x = 0; x <= W; x += 30) g.lineTo(x, 1520 + Math.sin(x / 140 + 1) * 20); g.lineTo(W, H); g.lineTo(0, H); g.fill();
}
function fist(x, y, s) {                                                      // a fist seen from the back, knuckles up
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = P.skin; g.strokeStyle = P.skinD; g.lineWidth = 6;
  g.beginPath(); g.roundRect(-150, -170, 300, 330, 70); g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(-112 + i * 75, -150, 40, 32, 0, Math.PI, TAU); g.fill(); g.stroke(); }
  g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(-150 + i * 75, -150); g.lineTo(-150 + i * 75, -40); } g.stroke();
  g.fillStyle = P.skinD; g.beginPath(); g.ellipse(-60, 60, 110, 40, -.15, 0, TAU); g.fill();   // the thumb
  g.restore();
}
function lockIcon(x, y, s, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s);
  g.strokeStyle = '#d8d4dc'; g.lineWidth = 14; g.beginPath(); g.arc(0, -30, 34, Math.PI, TAU); g.lineTo(34, 0); g.moveTo(-34, 0); g.lineTo(-34, -30); g.stroke();
  g.fillStyle = P.gold; g.beginPath(); g.roundRect(-52, -6, 104, 80, 14); g.fill(); g.fillStyle = P.navy; g.beginPath(); g.arc(0, 26, 11, 0, TAU); g.fill(); g.fillRect(-4, 26, 8, 26); g.restore(); }
function telescope(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#1b1a3a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(-40, 90); g.moveTo(0, 0); g.lineTo(40, 90); g.moveTo(0, 0); g.lineTo(0, 90); g.stroke();
  g.rotate(-.6); g.fillStyle = '#e8e4f0'; g.beginPath(); g.roundRect(-60, -18, 150, 36, 8); g.fill(); g.fillStyle = '#9b97b0'; g.fillRect(70, -22, 26, 44); g.restore(); }

// ───────── scenes
const SC = [];
const kpop = (t, t0, x, y, fn, d = .4) => { const k = pop(t, t0, d); if (k > 0) { g.save(); g.translate(x, y); g.scale(k, k); fn(k); g.restore(); } };
const title2 = (a, b, y, s1 = 96, s2 = 110, c2 = P.gold) => { text(a, 0, y - 10, s1); text(b, 0, y + s2 * .95, s2, c2); };
// 0 · our Moon leaves… and Jupiter moves in next door
SC[0] = (t) => {
  bg(t);
  const sw = eio(seg(t, T.jupiter - .35, T.jupiter + .3));                  // the Moon slides off, Jupiter slides in
  const gap = ss(seg(t, T.slowly - .2, T.slowly + 1.0)) * 90;
  earth(CX - 170 - gap * .3 - sw * 120, 1000 + sw * 60, 190 - sw * 50, t, t > T.jupiter + .2 ? 'scared' : t > T.slowly ? 'sad' : 'happy', { look: t > T.jupiter ? 1 : .6 });
  if (sw < 1) { g.save(); g.translate(sw * W * .9, -sw * 300); moon(CX + 230 + gap, 960 - gap * .2, 120, t, 'guilty', { look: 1, tilt: Math.sin(t * 1.4) * .05 }); if (t > T.slowly - .1) suitcase(CX + 330 + gap, 1110 - gap * .2, .9); g.restore(); }
  if (sw > 0) {
    const jx = lerp(W + 420, CX + 230, sw), jy = 960, bob = Math.sin(t * 3) * 8;
    jupiter(jx, jy + bob, 320, t, 'love', { look: -1 });
    box(jx - 190, jy + 360, .9, 'MY STUFF'); box(jx + 20, jy + 372, .8, 'MOONS');
    kpop(t, T.next - .1, jx - 120, jy - 420, () => bubble(0, 0, 46, 'hi neighbour!', 1, -1));
  }
  const k0 = pop(t, .15, .5) * (1 - seg(t, T.jupiter - .4, T.jupiter - .1));
  if (k0 > 0) { g.save(); g.translate(CX, 330); g.scale(k0, k0); title2('Our Moon', 'is leaving…', 0, 100, 100); g.restore(); }
  const k1 = pop(t, T.jupiter, .5); if (k1 > 0) { g.save(); g.translate(CX, 250); g.scale(k1, k1); text('What if', 0, 0, 84); text('JUPITER', 0, 120, 140, P.gold, 1000, P.navy, 18); text('moved in next door?', 0, 200, 64); g.restore(); }
};
// 1 · 318× heavier, so we'd be ITS moon
SC[1] = (t) => {
  bg(t);
  const jx = CX, jy = 1000, jr = 270, orb = 420, ob = ss(seg(t, T.wed - .4, T.wed + .2));
  const a0 = -.75, a = a0 + Math.max(0, t - T.wed) * 1.1, ex = jx + Math.cos(a) * orb, ey = jy + Math.sin(a) * orb * .78;
  if (ob > 0) { g.save(); g.globalAlpha *= ob; g.strokeStyle = 'rgba(185,168,255,.4)'; g.setLineDash([16, 14]); g.lineWidth = 4; g.beginPath(); g.ellipse(jx, jy, orb, orb * .78, 0, 0, TAU); g.stroke(); g.restore(); }
  const behind = Math.sin(a) < -.2 && ob > 0;
  if (behind) earth(ex, ey, 72, t, 'worried', { look: -1 });
  jupiter(jx, jy, jr, t, t > T.wed ? 'love' : 'happy', { look: Math.cos(a) });
  if (!behind) earth(ex, ey, 72, t, t > T.wouldnt ? 'scared' : 'worried', { look: -1 });
  if (t > T.bad - .1 && t < T.three - .2) kpop(t, T.bad - .1, ex - 30, ey - 130, () => bubble(0, 0, 40, 'uh oh', 1, 1));
  if (t > T.its - .1) kpop(t, T.its - .1, ex, ey - 120, () => text('moon', 0, 0, 44, P.cyan, 1000, P.navy, 10));
  kpop(t, T.three - .15, CX, 330, () => { card(0, 0, 720, 200); if (t < T.wed - .1) { text('318×', 0, 16, 104, P.gold, 1000, null, 0); text('heavier than Earth', 0, 70, 40, P.white, 800, null, 0); } else { const k = pop(t, T.wed - .1); g.save(); g.scale(k, k); text("we'd be", 0, -12, 56, P.white, 1000, null, 0); text('ITS MOON', 0, 66, 92, P.gold, 1000, null, 0); g.restore(); } });
};
// 2 · about 95 moons… now 96
SC[2] = (t) => {
  bg(t);
  const jx = CX, jy = 1000, jr = 210, n = Math.round(95 * ss(seg(t, T.already - .3, T.ninety + .2)));
  const R = mulberry(41), M = Array.from({ length: 95 }, () => ({ rr: 270 + R() * 230, a: R() * TAU, sp: .15 + R() * .5, s: 4 + R() * 9, tl: (R() - .5) * .5 }));
  const drawM = (front) => M.forEach((m, i) => { if (i >= n) return; const a = m.a + t * m.sp, inF = Math.sin(a) > 0; if (inF !== front) return; const x = jx + Math.cos(a) * m.rr, y = jy + Math.sin(a) * m.rr * .42 + Math.cos(a) * m.rr * m.tl;
    g.fillStyle = i % 3 ? P.rockL : P.rock; g.beginPath(); g.ellipse(x, y, m.s * 1.2, m.s, a, 0, TAU); g.fill(); });
  drawM(false); jupiter(jx, jy, jr, t, 'love', { look: 0 }); drawM(true);
  // Earth joins the collection
  const ej = ss(seg(t, T.more - .4, T.more + .5)), ea = lerp(-2.6, -.6, ej), ex = lerp(160, jx + Math.cos(ea) * 380, ej), ey = lerp(560, jy + Math.sin(ea) * 380 * .42 - 60, ej);
  if (t > T.more - .5) earth(ex, ey, 64, t, t > T.us ? 'annoyed' : 'worried', { look: 1 });
  kpop(t, T.us - .1, ex, ey - 110, () => text('us', 0, 0, 64, P.cyan, 1000, P.navy, 12));
  const k = pop(t, T.ninety - .2); if (k > 0) { g.save(); g.translate(CX, 330); g.scale(k, k); card(0, 0, 640, 200); const nn = t > T.more - .05 ? 96 : 95; const kk = nn === 96 ? pop(t, T.more - .05) : 1; g.save(); g.scale(kk, kk); text(String(nn), -110, 34, 130, nn === 96 ? P.cyan : P.gold, 1000, null, 0); g.restore(); text('moons', 130, 30, 70, P.white, 1000, null, 0); g.restore(); }
};
// 3 · it hogs the sky: 40× wider than the Moon, two fists at arm's length
SC[3] = (t) => {
  land(t);
  const rise = eo(seg(t, S[3] - .2, T.hogs + .5)), jy = lerp(1500, 780, rise);
  jupiter(CX, jy, 400, t, 'love', { look: 0, glowA: .35 });
  hills();
  const kf = ss(seg(t, T.fists - .35, T.fists + .25)), fo = (1 - kf) * 900;
  if (kf > 0) { arm(CX + 380, H + 120, CX + 60, 760 + fo, -60, P.skinD, 150); fist(CX + 20, 580 + fo, 1.2); arm(CX - 320, H + 120, CX - 40, 1160 + fo, 50, P.skinD, 150); fist(CX - 20, 980 + fo, 1.2); }
  // the little Moon for scale
  const km = ss(seg(t, T.forty - .4, T.forty));
  if (km > 0) { g.save(); g.globalAlpha *= km; moon(170, 300, 10, t, 'happy', { noFace: true }); text('our Moon', 170, 360, 36, P.cyan, 900, P.navy, 8); g.restore(); }
  kpop(t, T.forty - .1, CX + 80, 200, () => text('40× wider', 0, 0, 96, P.gold, 1000, P.navy, 16));
  kpop(t, T.fists - .1, CX + 80, 290, () => text('= 2 fists at arm’s length', 0, 0, 50, P.white, 1000, P.navy, 12));
};
// 4 · a month lasts a day and a half
SC[4] = (t) => {
  bg(t);
  const jx = CX, jy = 1000, u = t - S[4], a = -1.2 + u * 2.4 + ss(seg(t, T.whip - .3, T.whip + .3)) * .5, orb = 380, ex = jx + Math.cos(a) * orb, ey = jy + Math.sin(a) * orb * .7;
  g.save(); g.strokeStyle = 'rgba(185,168,255,.35)'; g.setLineDash([16, 14]); g.lineWidth = 4; g.beginPath(); g.ellipse(jx, jy, orb, orb * .7, 0, 0, TAU); g.stroke(); g.restore();
  const behind = Math.sin(a) < 0;
  const trail = () => { for (let k = 1; k < 8; k++) { const b = a - k * .08; g.globalAlpha = .45 - k * .05; g.fillStyle = '#7fc0ff'; g.beginPath(); g.arc(jx + Math.cos(b) * orb, jy + Math.sin(b) * orb * .7, 60 - k * 6, 0, TAU); g.fill(); } g.globalAlpha = 1; };
  if (behind) { trail(); earth(ex, ey, 64, t, 'scared', { look: -Math.cos(a) }); }
  jupiter(jx, jy, 230, t, 'happy', { look: Math.cos(a) });
  if (!behind) { trail(); earth(ex, ey, 64, t, 'scared', { look: -Math.cos(a) }); }
  kpop(t, T.month - .15, CX, 330, () => { card(0, 0, 760, 210); text('1 month', 0, -2, 84, P.white, 1000, null, 0); if (t > T.day - .1) { const k = pop(t, T.day - .1); g.save(); g.scale(k, k); text('= 1.5 days', 0, 76, 72, P.gold, 1000, null, 0); g.restore(); } });
};
// 5 · into its shadow: a two-hour eclipse every lap
SC[5] = (t) => {
  bg(t);
  sun(-60, 980, 200, t);
  const jx = CX - 90, jy = 980, jr = 190;
  g.save(); g.fillStyle = 'rgba(2,2,20,.62)'; g.beginPath(); g.moveTo(jx, jy - jr); g.lineTo(W + 40, jy - jr + 14); g.lineTo(W + 40, jy + jr - 14); g.lineTo(jx, jy + jr); g.fill(); g.restore();
  jupiter(jx, jy, jr, t, 'guilty', { look: 1 });
  const u = clamp((t - (S[5] + .1)) / (S[6] - S[5] - .2)), ex = CX + 330, ey = lerp(560, 1360, eio(u)), er = 80;
  const ins = clamp(1 - Math.max(0, Math.abs(ey - jy) - (jr - er)) / (2 * er));
  earth(ex, ey, er, t, ins > .5 ? 'scared' : 'worried', { look: -1 });
  if (ins > 0) { g.save(); g.fillStyle = `rgba(2,2,25,${.78 * ins})`; g.beginPath(); g.arc(ex, ey, er + 3, 0, TAU); g.fill(); g.restore(); if (ins > .6) { g.fillStyle = P.white; for (const s of [-1, 1]) { g.beginPath(); g.arc(ex + s * er * .3, ey - er * .05, er * .1, 0, TAU); g.fill(); } } }   // only the eyes show in the dark
  kpop(t, T.shadow - .1, CX + 190, jy + 14, () => text('shadow', 0, 0, 40, '#9aa6ff', 1000, P.navy, 10));
  kpop(t, T.eclipse - .15, CX, 330, () => { card(0, 0, 760, 210); text('2-hour eclipse', 0, 6, 80, P.gold, 1000, null, 0); text('every 1.5 days', 0, 70, 46, P.white, 900, null, 0); });
};
// 6 · tides 25,000× stronger: the oceans pile up
SC[6] = (t) => {
  bg(t);
  jupiter(-140, 1000, 430, t, 'happy', { look: 1 });
  const ex = CX + 200, ey = 1000, er = 180, bk = ss(seg(t, T.oceans - .3, T.km + .6)), wob = Math.sin(t * 5) * 6 * bk;
  const rx = er * (1 + .55 * bk) + wob, ry = er * (1 - .06 * bk);
  g.save(); g.fillStyle = P.ocean; g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(ex - rx * .55, ey - ry * .2, rx * .22, ry * .08, 0, 0, TAU); g.fill(); g.restore();
  earth(ex, ey, er, t, t > T.oceans ? 'scared' : 'worried', { look: -1 });
  const pa = ss(seg(t, T.pull - .3, T.pull + .2)); if (pa > 0) for (const dy of [-110, 0, 110]) arrow(ex - er - 10 - (rx - er), ey + dy * .9, ex - er - 150 - (rx - er), ey + dy * .9, P.red, 14, pa);
  kpop(t, T.km - .1, CX + 220, 1300, () => text('kilometres high', 0, 0, 58, P.gold, 1000, P.navy, 12));
  kpop(t, T.k25 - .2, CX, 330, () => { card(0, 0, 820, 210); text('25,000×', 0, 14, 100, P.gold, 1000, null, 0); text('the Moon’s tidal pull', 0, 72, 44, P.white, 900, null, 0); });
};
// 7 · Io: squeezed into the most volcanic world
SC[7] = (t) => {
  bg(t);
  jupiter(-60, 980, 400, t, 'happy', { look: 1 });
  const sq = ss(seg(t, T.squeezes - .3, T.squeezes + .2)) * Math.sin(t * 7) * .09 + ss(seg(t, T.hard - .3, T.hard)) * .06 * Math.sin(t * 11);
  const ix = CX + 260, iy = 1000, ir = 140, kv = ss(seg(t, T.squeezes, T.volcanic + .2));
  plume(ix - 40, iy - ir * .8, 260 * kv, -.2, t, kv); plume(ix + 90, iy - ir * .6, 200 * kv, .4, t + .3, kv, '255,150,80'); plume(ix + 120, iy + ir * .4, 150 * kv, 1.6, t + .6, kv * .8);
  io(ix, iy, ir, t, t > T.hard ? 'scared' : 'worried', { rot: -.1, squash: sq, look: -1 });
  if (kv > 0) { const R = mulberry(5); g.fillStyle = '#7a2e12'; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(ix + (R() - .5) * ir * 1.8, iy + (R() - .5) * ir * 1.1, 6 + R() * 10, 0, TAU); g.fill(); } }
  kpop(t, T.io - .1, ix - 200, iy - ir - 40, () => text('Io', 0, 0, 72, P.io, 1000, P.navy, 14));
  kpop(t, T.further - .2, CX + 60, 1290, () => { card(0, 0, 820, 150); text('Io: 422,000 km', 0, -10, 46, P.io, 1000, null, 0); text('our new spot: 384,000 km', 0, 46, 40, P.cyan, 900, null, 0); });
  kpop(t, T.volcanic - .2, CX, 330, () => { card(0, 0, 900, 210); text('MOST VOLCANIC', 0, 10, 92, P.lava, 1000, null, 0); text('world in the solar system', 0, 70, 44, P.white, 900, null, 0); });
};
// 8 · Jupiter would hug us until we erupt
SC[8] = (t) => {
  bg(t, '#1a0816', '#3c1424');
  const jx = CX - 140, jy = 1020, jr = 330, sq = ss(seg(t, T.hug - .3, T.hug + .5)), er_ = ss(seg(t, T.erupt - .2, T.erupt + .3));
  const ex = lerp(CX + 340, CX + 300, sq), ey = 820, shake = er_ * 7 * Math.sin(t * 47);
  jupiter(jx, jy, jr, t, 'love', { look: 1 });
  for (let i = 0; i < 5; i++) { const ph = (t * .5 + i / 5) % 1; heart(CX - 60 + Math.sin(i * 1.7 + t) * 110, 640 - ph * 260, 1 + i * .08, P.red, Math.sin(ph * Math.PI) * (1 - er_)); }
  plume(ex + shake - 30, ey - 115, 240 * er_, -.3, t, er_, '255,120,50'); plume(ex + shake + 50, ey - 105, 200 * er_, .35, t + .4, er_, '255,190,80');
  earth(ex + shake, ey, 120, t, er_ > .3 ? 'scared' : 'worried', { look: -1, squash: -sq * .08 - er_ * .06 });
  if (sq > 0) { g.save(); g.globalAlpha *= sq; arm(jx + jr * .55, jy - jr * .83, ex - 20, ey - 110, -70, P.jarm, 40); arm(jx + jr * .97, jy - jr * .05, ex + 40, ey + 100, 60, P.jarm, 40); g.restore(); }
  if (er_ > 0) heart(CX - 60, 560, 2, P.red, 1, er_);
  kpop(t, T.hug - .1, ex - 40 + shake, ey - 250, () => bubble(0, 0, 40, er_ > .4 ? 'too tight!!' : 'help', 1, 1));
  kpop(t, T.erupt - .1, CX, 300, () => { text('until we', 0, 0, 80, P.white, 1000); text('ERUPT', 0, 120, 130, P.lava, 1000, P.navy, 18); });
};
// 9 · one side locked to face Jupiter forever
SC[9] = (t) => {
  bg(t);
  const jx = CX, jy = 1040, u = t - S[9], a = -Math.PI / 2 - .8 + u * .26, orb = 400, ex = jx + Math.cos(a) * orb, ey = jy + Math.sin(a) * orb * .88, er = 110;
  g.save(); g.strokeStyle = 'rgba(185,168,255,.3)'; g.setLineDash([16, 14]); g.lineWidth = 4; g.beginPath(); g.ellipse(jx, jy, orb, orb * .88, 0, 0, TAU); g.stroke(); g.restore();
  jupiter(jx, jy, 190, t, 'love', { look: Math.cos(a) });
  const toJ = Math.atan2(jy - ey, jx - ex), kh = ss(seg(t, T.half - .3, T.half + .2));
  earth(ex, ey, er, t, 'worried', { rot: -toJ * .0, look: Math.cos(toJ), noFace: false });
  if (kh > 0) { g.save(); g.translate(ex, ey); g.rotate(toJ); g.beginPath(); g.arc(0, 0, er + 2, 0, TAU); g.clip();
    g.fillStyle = `rgba(5,8,40,${.62 * ss(seg(t, T.never - .3, T.never + .2))})`; g.fillRect(-er - 4, -er - 4, er + 4, 2 * er + 8); g.restore();
    g.save(); g.translate(ex, ey); g.rotate(toJ); g.strokeStyle = `rgba(255,199,58,${kh})`; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, er + 10, -Math.PI / 2 + .15, Math.PI / 2 - .15); g.stroke(); g.restore(); }
  lockIcon(ex, ey - er - 60, .7 * pop(t, T.lock - .1), 1);
  kpop(t, T.half - .15, CX, 290, () => { card(0, 60, 900, 260); text('one half: Jupiter 24/7', 0, 30, 58, P.gold, 1000, null, 0); });
  kpop(t, T.never - .15, CX, 410, () => text('other half: never', 0, 0, 58, P.cyan, 1000, null, 0));
  if (t > T.lock - .2 && t < T.half - .2) kpop(t, T.lock - .1, CX, 330, () => text('locked', 0, 0, 96, P.white, 1000, P.navy, 16));
};
// 10 · a full Jupiter, thousands of times brighter than a full Moon — goodbye, stars
SC[10] = (t) => {
  const lit = ss(seg(t, T.full - .2, T.thousands + .4)), st = 1 - ss(seg(t, T.goodbye - .3, T.stars + .3));
  land(t, { star: Math.min(1, st + (1 - lit) * 0), lit: lit * .8 });
  glow(CX, 700, 900, '255,240,210', .25 + lit * .35);
  jupiter(CX, 700, 380, t, 'happy', { look: .4, glowA: .3 + lit * .4, glowRGB: '255,240,200' });
  hills(lit > .5 ? 1 : 0);
  telescope(830, 1390, 1.1);
  kpop(t, T.goodbye - .1, 680, 1240, () => bubble(0, 0, 40, 'where did the stars go?', 1, 1));
  kpop(t, T.thousands - .2, CX, 190, () => { text('1,000s× brighter', 0, 0, 84, P.gold, 1000, P.navy, 16); text('than a full Moon', 0, 66, 50, P.white, 1000, P.navy, 12); });
};
// 11 · the real Jupiter: ~600 million km away, just a bright dot
SC[11] = (t) => {
  bg(t);
  earth(220, 980, 110, t, t > T.six ? 'happy' : 'worried', { look: 1 }); moon(380, 830, 40, t, 'guilty', { look: 1 });
  const kl = ss(seg(t, T.six - .5, T.six + .3));
  g.save(); g.strokeStyle = P.cyan; g.lineWidth = 6; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(350, 980); g.lineTo(lerp(350, 890, kl), 980); g.stroke(); g.restore();
  const tw = 1 + .2 * Math.sin(t * 5); sparkle(950, 980, 34 * tw * (t > T.dot - .2 ? 1.4 : 1), P.j0, 1); g.fillStyle = P.j0; g.beginPath(); g.arc(950, 980, 9, 0, TAU); g.fill();
  kpop(t, T.real - .1, 950, 900, () => text('Jupiter', 0, 0, 48, P.j1, 1000, P.navy, 10));
  kpop(t, T.six - .1, CX + 80, 1070, () => text('~600 million km', 0, 0, 58, P.cyan, 1000, P.navy, 12));
  kpop(t, T.dot - .15, CX, 330, () => { text('just a', 0, 0, 80, P.white, 1000); text('bright dot', 0, 110, 110, P.gold, 1000); });
};
// 12 · would you trade?
SC[12] = (t) => {
  bg(t);
  card(CX, 720, 960, 360);
  earth(CX - 200, 730, 110, t, 'happy', { look: 1 }); moon(CX + 140, 690, 60, t, 'happy', { look: -1 });
  text('our little Moon', CX + 140, 860, 50, P.cyan, 1000, P.navy, 10, 'center', ss(seg(t, T.little - .3, T.little)));
  card(CX, 1170, 960, 380);
  g.save(); g.beginPath(); g.roundRect(CX - 480, 980, 960, 380, 24); g.clip(); jupiter(CX + 150, 1150, 240, t, 'love', { look: -1 }); earth(CX - 300, 1240, 70, t, 'scared', { look: 1 }); g.restore();
  text('a sky full of Jupiter', CX, 1340, 50, P.gold, 1000, P.navy, 10, 'center', ss(seg(t, T.sky - .3, T.sky)));
  kpop(t, S[12] + .2, CX, 300, () => { text('would you', 0, 0, 90, P.white, 1000); text('trade?', 0, 110, 110, P.gold, 1000); });
};
const SCENE_FOR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// ───────── captions: word-pops, key words in gold (lower middle, above the Shorts UI)
const KEY = new Set(['moon', 'slowly', 'jupiter', 'next', 'door', '300', 'heavier', 'its', '95', 'more', 'us', 'hogs', '40', 'wider', 'two', 'fists', 'month', 'day', 'half', 'shadow', '2hour', 'eclipse',
  'tides', '25000', 'harder', 'kilometres', 'high', 'io', 'volcanic', 'hug', 'erupt', 'lock', 'forever', 'never', 'thousands', 'brighter', 'stars', '600', 'million', 'bright', 'dot', 'trade', 'sky']);
const CAP = [];
for (const [id, ws] of Object.entries(words)) {
  const toks = []; for (const w of ws) { if (/^[,.]/.test(w[0]) && toks.length) { const p = toks[toks.length - 1]; p.w += w[0]; p.t1 = w[2]; } else toks.push({ w: w[0], t0: Math.max(0, w[1]), t1: w[2] }); }
  let line = [], n = 0; const flush = () => { if (line.length) CAP.push({ words: line.map(x => ({ ...x, t0: VO[id] + x.t0, t1: VO[id] + x.t1 })) }); line = []; n = 0; };
  for (const tk of toks) { line.push(tk); n += tk.w.length + 1; if (n > 18 || /[.?!,]$/.test(tk.w) && n > 9) flush(); }
  flush();
}
for (let i = 0; i < CAP.length; i++) { const c = CAP[i], e = c.words[c.words.length - 1].t1; c.t0 = c.words[0].t0 - .05; c.t1 = i + 1 < CAP.length ? Math.min(CAP[i + 1].words[0].t0 - .02, e + .7) : e + .8; }
function captions(t) {
  const c = CAP.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  g.save(); g.font = '900 74px NU';
  const ws = c.words.map(w => ({ ...w, s: w.w.replace(/[,]$/, ''), wd: g.measureText(w.w.replace(/[,]$/, '') + ' ').width }));
  const rows = [[]]; let rw = 0; for (const w of ws) { if (rw + w.wd > 900 && rows[rows.length - 1].length) { rows.push([]); rw = 0; } rows[rows.length - 1].push(w); rw += w.wd; }
  rows.forEach((row, ri) => { const tot = row.reduce((p, w) => p + w.wd, 0); let x = CX - tot / 2; const y = 1530 + ri * 88;
    for (const w of row) { const k = clamp((t - w.t0) / .1); if (k > 0) { g.save(); g.globalAlpha = k; g.translate(x, y); const s = .85 + .15 * eo(k); g.scale(s, s); g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = P.navy; g.textAlign = 'left'; g.strokeText(w.s, 0, 0); g.fillStyle = KEY.has(nrm(w.w)) ? P.gold : P.white; g.fillText(w.s, 0, 0); g.restore(); } x += w.wd; } });
  g.restore();
}

// ───────── frame: scenes with a zoom-and-fade transition between them
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  const i = sceneAt(t), s0 = S[i], tr = .45;
  const draw = (k, tt, z, a) => { g.save(); g.globalAlpha = a; g.translate(CX, H / 2); g.scale(z, z); g.translate(-CX, -H / 2); SC[SCENE_FOR[k]](tt); g.restore(); };
  const u = clamp((t - s0) / tr);
  if (i > 0 && u < 1 && SCENE_FOR[i] !== SCENE_FOR[i - 1]) { draw(i - 1, t, 1 + .12 * eio(u), 1); draw(i, t, .9 + .1 * eo(u), eo(u)); }
  else draw(i, t, 1 + (t - s0) * .004, 1);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  captions(t);
  const fi = 1 - seg(t, 0, .3), fo = seg(t, DUR - .6, DUR); if (fi > 0 || fo > 0) { g.fillStyle = `rgba(0,0,0,${Math.max(fi, fo)})`; g.fillRect(0, 0, W, H); }
}

// ───────── events for the score and the mix
const EV = [];
for (const [id, t] of Object.entries(VO)) EV.push({ type: 'vo', id, t });
for (const [k, v] of Object.entries(T)) EV.push({ type: 'cue', name: k, t: +v.toFixed(3) });
S.forEach((s, i) => { if (i > 0 && i < S.length - 1) EV.push({ type: 'scene', i, t: +s.toFixed(3) }); });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR; window.render = render;
window.SUBS = lines.map((l, i) => { const ws = words[l.id], t0 = VO[l.id] - .05, nx = lines[i + 1] ? VO[lines[i + 1].id] - .05 : DUR; return { t0, t1: Math.max(Math.min(VO[l.id] + ws[ws.length - 1][2] + .6, nx), t0 + 1.8), text: l.sub || l.text }; });

// ───────── thumbnails (index.html?thumb=v → 1080×1920; ?thumb=h → a 1080×608 band at the top, scaled to 1280×720 afterwards)
function thumb(kind) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; const t = 2.0;
  if (kind === 'v') {
    bg(t);
    jupiter(CX - 60, 1150, 400, t, 'love', { look: 1 });
    const ex = CX + 330, ey = 830;
    earth(ex, ey, 120, t, 'scared', { look: -1, squash: -.06 });
    arm(CX - 60 + 400 * .55, 1150 - 400 * .83, ex - 20, ey - 110, -80, P.jarm, 46); arm(CX - 60 + 400 * .97, 1150 - 400 * .05, ex + 40, ey + 100, 70, P.jarm, 46);
    heart(CX + 120, 640, 1.4); heart(CX - 40, 700, .9, P.red, .85);
    moon(150, 1680, 60, t, 'guilty', { look: -1 }); suitcase(195, 1745, .5); text('ours left…', 210, 1600, 44, P.cyan, 1000, P.navy, 10);
    text('WHAT IF', CX, 260, 110, P.white, 1000, P.navy, 18); text('JUPITER', CX, 420, 180, P.gold, 1000, P.navy, 24); text('MOVED IN?', CX, 560, 120, P.white, 1000, P.navy, 18);
  } else {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, 608); g.clip(); bg(t);
    jupiter(260, 380, 260, t, 'love', { look: 1 });
    earth(520, 200, 72, t, 'scared', { look: -1 });
    arm(260 + 260 * .55, 380 - 260 * .83, 500, 140, -50, P.jarm, 32); arm(260 + 260 * .97, 380 - 260 * .05, 540, 260, 50, P.jarm, 32);
    heart(600, 80, .8);
    text('WHAT IF', 830, 200, 70, P.white, 1000, P.navy, 12); text('JUPITER', 830, 330, 112, P.gold, 1000, P.navy, 16); text('MOVED IN?', 830, 440, 76, P.white, 1000, P.navy, 12);
    g.restore();
  }
}
const QS = new URLSearchParams(location.search);
if (QS.get('thumb')) window.render = () => thumb(QS.get('thumb'));
window.render(+(QS.get('t') ?? 1.5));
window.READY = true;
