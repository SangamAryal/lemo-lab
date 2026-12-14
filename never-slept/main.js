// "What If You Never Slept?" — the Moon-breakup format, moved inside your body: your organs are the characters,
// and each one files a complaint as the hours without sleep pile up. Flat-vector explainer, vertical 1080×1920,
// canvas 2D, deterministic in t. Kit: kit.js (the Moon-film palette, faces, cards), people.js (you, Randy).
import { clamp, lerp, seg, ss, eio, eo, mulberry, TAU } from '/core/lib.js';
import * as K from './kit.js';
import * as PP from './people.js';
const { P, text, pop, card, glow, sparkle, arrow, face } = K;

const W = 1080, H = 1920, CX = W / 2;
const cv = document.getElementById('c'), g = cv.getContext('2d');
K.setup(g, W, H); K.makeStars(110, 5); PP.setup(g);
await document.fonts.load('900 80px NU'); await document.fonts.load('800 40px NU');
const words = await (await fetch('voices/words.json')).json();
const dur = await (await fetch('voices/dur.json')).json();
const lines = await (await fetch('lines.json')).json();

// ───────── timeline: each line starts after the previous one plus a small gap (longer around the punchlines)
const GAP = { v03: .1, v04: .15, v07: .3, v09: .3, v10: .35, v11: .45, v12: .45, v13: .5 };
const VO = {}; { let t = .6; for (const L of lines) { t += GAP[L.id] || 0; VO[L.id] = +t.toFixed(3); t += dur[L.id] + .28; } }
const DUR = +(VO.v13 + dur.v13 + 2.4).toFixed(2);
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const at = (id, w, k = 0, e = 1) => { let n = 0; for (const x of words[id]) if (nrm(x[0]).startsWith(nrm(w)) && n++ === k) return VO[id] + Math.max(0, x[e]); throw new Error(`${w} in ${id}`); };
const IDS = lines.map(l => l.id);
const S = [0, ...IDS.slice(1).map(id => VO[id] - .25), DUR];   // scene starts, one scene per line
const T = {
  never: at('v01', 'never'), naps: at('v01', 'naps'), body: at('v01', 'body'), complaints: at('v01', 'complaints'), organ: at('v01', 'organ'),
  h17: at('v02', '17'), brain2: at('v02', 'brain'), drinks: at('v02', 'drinks'),
  h24: at('v03', '24'), drunk: at('v03', 'drunk'),
  naps4: at('v04', 'naps'), micro: at('v04', 'microsleeps'), few: at('v04', 'few'), notice: at('v04', 'notice'),
  trash: at('v05', 'trash'), skip: at('v05', 'skip'), protein: at('v05', 'protein'), five: at('v05', '5'),
  stomach: at('v06', 'stomach'), hunger: at('v06', 'hunger'), full: at('v06', 'full'), k400: at('v06', '400'),
  day2: at('v07', 'two'), alarm: at('v07', 'panic'), sixty: at('v07', '60'), drop: at('v07', 'drop'), toast: at('v07', 'toast'), tragedy: at('v07', 'world'),
  immune: at('v08', 'immune'), sick: at('v08', 'sick'), six: at('v08', 'six'), four: at('v08', 'four'), cold: at('v08', 'cold'),
  day3: at('v09', 'three'), seeing: at('v09', 'seeing'), nearly: at('v09', 'nearly'),
  record: at('v10', 'record'), eleven: at('v10', '11'), count: at('v10', 'count'), stopped: at('v10', 'stopped'), s65: at('v10', '65'), forgot: at('v10', 'forgot'),
  lucky: at('v11', 'lucky'), rats: at('v11', 'rats'), weeks: at('v11', 'weeks'),
  lazy: at('v12', 'lazy'), shift: at('v12', 'shift'), cleaning: at('v12', 'cleaning'), fixing: at('v12', 'fixing'), memories: at('v12', 'memories'),
  honest: at('v13', 'honest'), hours: at('v13', 'hours'), night: at('v13', 'night'),
};
const sceneAt = t => { let i = 0; while (i < S.length - 2 && t >= S[i + 1]) i++; return i; };

// ───────── extra palette: organs, the bedroom
Object.assign(P, { brain: '#ff9ec4', brainD: '#e46c9c', brainL: '#ffc6dc', stom: '#ff8f6b', stomD: '#dd6446', cell: '#eef0ff', cellD: '#b9bde6', amy: '#ff6b5a', amyD: '#d94a3c',
  vir: '#7fe08a', virD: '#4fb760', rat: '#b9b6cc', ratD: '#8e8aa6', pink: '#ffb3c6', wall0: '#1c1650', wall1: '#2b2370', bed: '#5b6cff', bedD: '#4252d6', wood: '#8a5a3a', woodD: '#6a4228',
  bag: '#2f2c45', bagL: '#4a4668', bread: '#e8a95a', breadD: '#c9843a', butter: '#ffe37a' });
const YOU = PP.as('you'), RANDY = PP.as('teen', { hair: 'short', hairCol: '#5a3a22', top: '#ff6b5a', topD: '#d94f40' });
const kpop = (t, t0, x, y, fn, d = .4) => { const k = pop(t, t0, d); if (k > 0) { g.save(); g.translate(x, y); g.scale(k, k); fn(k); g.restore(); } };
function bubble(x, y, s, str, k = 1, tail = -1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `1000 ${s}px NU`; const w = g.measureText(str).width + s * 1.1, h = s * 1.7;
  g.fillStyle = P.white; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2.4); g.fill();
  g.beginPath(); g.moveTo(tail * w * .2, h * .4); g.lineTo(tail * w * .34, h * .95); g.lineTo(tail * w * .02, h * .45); g.fill();
  text(str, 0, s * .36, s, P.navy, 1000, null, 0); g.restore();
}
// the time stamp that runs through the film: HOUR 0 → 17 → 24 → DAY 2 → DAY 3 → DAY 11
function badge(t, t0, str, col = P.gold) {
  const k = pop(t, t0, .45); if (k <= 0) return; g.save(); g.translate(CX, 150); g.scale(k, k); g.font = '1000 54px NU'; const w = g.measureText(str).width + 150;
  g.fillStyle = 'rgba(12,10,44,.85)'; g.beginPath(); g.roundRect(-w / 2, -48, w, 96, 48); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
  g.save(); g.translate(-w / 2 + 52, 0); g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.stroke(); g.lineCap = 'round';   // a little clock
  const a = t * 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); g.moveTo(0, 0); g.lineTo(0, -12); g.stroke(); g.restore();
  text(str, 30, 19, 54, col, 1000, null, 0); g.restore();
}
function zzz(x, y, t, s = 1, a = 1) { for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1; text('z', x + p * 60 * s + Math.sin(p * 6) * 10, y - p * 120 * s, (34 + p * 30) * s, P.cyan, 1000, P.navy, 8, 'center', a * Math.sin(p * Math.PI)); } }

// ───────── the characters
// your brain: a pink two-lobed blob with folds. o: tipsy (0..1 wobble + flush), shade (lampshade), cap (nightcap), bags, rot, broom
const FOLDS = (() => { const R = mulberry(77); return Array.from({ length: 9 }, (_, i) => { const x0 = -1 + (i % 3) * .7 + R() * .2, y0 = -.6 + Math.floor(i / 3) * .45 + R() * .1; return Array.from({ length: 5 }, (_, k) => [x0 + k * .11, y0 + (k % 2 ? .12 : -.06) + R() * .05]); }); })();
function brainPath(r) { g.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, k = 1 + .05 * Math.sin(a * 9) + .03 * Math.cos(a * 5 + 1); const y = Math.sin(a) * r * .86 * k; g.lineTo(Math.cos(a) * r * 1.16 * k, y > 0 ? y * .9 : y); } g.closePath(); }
function brain(x, y, r, t, mood = 'happy', o = {}) {
  const tip = o.tipsy || 0;
  g.save(); g.translate(x, y); g.rotate((o.rot || 0) + tip * Math.sin(t * 2.2) * .14); if (o.squash) g.scale(1 + o.squash, 1 - o.squash);
  glow(0, 0, r * 1.6, '255,150,200', .22);
  g.fillStyle = P.brainD; g.beginPath(); g.roundRect(-r * .16, r * .55, r * .32, r * .55, r * .14); g.fill();         // brain stem
  brainPath(r); g.fillStyle = P.brain; g.fill();
  g.save(); brainPath(r); g.clip();
  g.strokeStyle = P.brainD; g.lineWidth = r * .055; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const f of FOLDS) { g.beginPath(); f.forEach(([u, v], k) => k ? g.quadraticCurveTo((u + f[k - 1][0]) / 2 * r, (v + f[k - 1][1]) / 2 * r - r * .08, u * r, v * r) : g.moveTo(u * r, v * r)); g.stroke(); }
  g.beginPath(); g.moveTo(0, -r * .9); g.quadraticCurveTo(r * .06, -r * .5, 0, -r * .2); g.stroke();                     // the split between the halves
  if (tip > 0) { g.fillStyle = `rgba(255,60,90,${.25 * tip})`; g.fillRect(-r * 1.3, -r, r * 2.6, r * 2); }
  g.fillStyle = 'rgba(120,20,70,.22)'; g.beginPath(); g.arc(r * .4, r * .12, r * 1.25, 0, TAU); g.arc(-r * .15, -r * .08, r * 1.12, 0, TAU, true); g.fill('evenodd');
  g.restore();
  // face on a clean patch
  g.save(); g.translate(0, r * .18); g.fillStyle = P.brainL; g.globalAlpha *= .55; g.beginPath(); g.ellipse(0, 0, r * .62, r * .42, 0, 0, TAU); g.fill(); g.restore();
  g.save(); g.translate(0, r * .16); face(r * .62, mood, t, o.look || 0, .7, o.lookY || 0);
  if (o.bags) { g.strokeStyle = `rgba(110,40,110,${.45 + .4 * o.bags})`; g.lineWidth = r * .03; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * .19 + (o.look || 0) * r * .04, r * .03, r * .09, Math.PI * .15, Math.PI * .85); g.stroke(); } }
  if (tip > .3) { g.fillStyle = 'rgba(255,60,90,.55)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * .32, r * .12, r * .11, r * .07, 0, 0, TAU); g.fill(); } }
  g.restore();
  if (o.cap) { g.save(); g.translate(r * .2, -r * .78); g.rotate(.35); g.fillStyle = P.bed; g.beginPath(); g.moveTo(-r * .55, r * .12); g.quadraticCurveTo(-r * .2, -r * .7, r * .75, -r * .2); g.quadraticCurveTo(r * .3, -r * .05, r * .55, r * .12); g.closePath(); g.fill();
    g.fillStyle = P.white; g.beginPath(); g.roundRect(-r * .6, r * .02, r * 1.2, r * .2, r * .1); g.fill(); g.beginPath(); g.arc(r * .78, -r * .2, r * .12, 0, TAU); g.fill(); g.restore(); }
  if (o.shade) { g.save(); g.translate(r * .1, -r * .8); g.rotate(-.25 + Math.sin(t * 2.2) * .08); g.fillStyle = '#ffd36b'; g.beginPath(); g.moveTo(-r * .3, -r * .45); g.lineTo(r * .3, -r * .45); g.lineTo(r * .55, r * .12); g.lineTo(-r * .55, r * .12); g.closePath(); g.fill();
    g.fillStyle = '#e8b040'; g.fillRect(-r * .55, r * .05, r * 1.1, r * .07); g.fillStyle = '#c98a2a'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * r * .2, r * .15, r * .05, 0, TAU); g.fill(); } g.restore(); }
  g.restore();
}
// your stomach: a bean with a face. o: rot, squash
function stomach(x, y, r, t, mood = 'happy', o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); if (o.squash) g.scale(1 + o.squash, 1 - o.squash);
  glow(0, 0, r * 1.5, '255,150,110', .2);
  const path = () => { g.beginPath(); g.moveTo(-r * .55, -r * 1.05); g.bezierCurveTo(-r * .2, -r * .95, -r * .35, -r * .55, -r * .1, -r * .55); g.bezierCurveTo(r * .7, -r * .75, r * 1.25, -r * .2, r * 1.05, r * .35);
    g.bezierCurveTo(r * .85, r * 1.0, -r * .3, r * 1.05, -r * .85, r * .55); g.bezierCurveTo(-r * 1.25, r * .1, -r * .9, -r * .5, -r * .75, -r * .95); g.closePath(); };
  g.strokeStyle = P.stomD; g.lineWidth = r * .32; g.lineCap = 'round'; g.beginPath(); g.moveTo(-r * .62, -r * .8); g.quadraticCurveTo(-r * .7, -r * 1.25, -r * .45, -r * 1.55); g.stroke();   // food pipe
  path(); g.fillStyle = P.stom; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = P.stomD; g.lineWidth = r * .045; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-r * .6 + i * r * .35, r * .55); g.quadraticCurveTo(-r * .45 + i * r * .35, r * .3, -r * .5 + i * r * .4, r * .05); g.stroke(); }
  g.fillStyle = 'rgba(120,30,20,.22)'; g.beginPath(); g.arc(r * .4, r * .2, r * 1.3, 0, TAU); g.arc(-r * .15, -r * .05, r * 1.15, 0, TAU, true); g.fill('evenodd'); g.restore();
  g.save(); g.translate(r * .15, r * .05); face(r * .62, mood, t, o.look || 0, 1.9); g.restore();
  g.restore();
}
// an immune cell: a bumpy white blob. o: therm (thermometer), sign
function cell(x, y, r, t, mood = 'happy', o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  glow(0, 0, r * 1.5, '200,210,255', .2);
  const path = () => { g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU, k = 1 + .07 * Math.sin(a * 10 + t * 2) + .03 * Math.sin(a * 3); g.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); } g.closePath(); };
  path(); g.fillStyle = P.cell; g.fill();
  g.save(); path(); g.clip(); g.fillStyle = 'rgba(160,150,230,.35)'; g.beginPath(); g.ellipse(-r * .35, -r * .45, r * .32, r * .22, .4, 0, TAU); g.fill();
  g.fillStyle = 'rgba(60,50,130,.22)'; g.beginPath(); g.arc(r * .4, r * .15, r * 1.2, 0, TAU); g.arc(-r * .15, -r * .05, r * 1.08, 0, TAU, true); g.fill('evenodd'); g.restore();
  face(r * .75, mood, t, o.look || 0, 2.6);
  if (o.therm) { g.save(); g.translate(r * .05, r * .2); g.rotate(-.35); g.fillStyle = P.white; g.strokeStyle = P.navy; g.lineWidth = 4; g.beginPath(); g.roundRect(0, -r * .045, r * .62, r * .09, r * .045); g.fill(); g.stroke();
    g.fillStyle = P.red; g.beginPath(); g.arc(r * .6, 0, r * .07, 0, TAU); g.fill(); g.fillRect(r * .3, -r * .02, r * .3, r * .04); g.restore(); }
  if (o.scarf) { g.fillStyle = P.red; g.beginPath(); g.roundRect(-r * .75, r * .55, r * 1.5, r * .22, r * .1); g.fill(); g.beginPath(); g.roundRect(r * .3, r * .6, r * .22, r * .5, r * .08); g.fill(); }
  g.restore();
}
// the alarm centre (amygdala): an almond with a siren on its head
function amy(x, y, r, t, mood = 'scared', o = {}) {
  const on = o.on || 0;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0);
  if (on > 0) { const a = t * 7; g.save(); g.translate(0, -r * 1.15); g.globalAlpha *= on * .5; g.fillStyle = 'rgba(255,60,60,.6)';
    for (const s of [0, Math.PI]) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 4, a + s - .25, a + s + .25); g.closePath(); g.fill(); } g.restore(); }
  glow(0, 0, r * 1.5, '255,110,90', .25 + on * .2);
  g.fillStyle = P.amy; g.beginPath(); g.ellipse(0, 0, r * .8, r, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(120,20,20,.22)'; g.save(); g.beginPath(); g.ellipse(0, 0, r * .8, r, 0, 0, TAU); g.clip(); g.beginPath(); g.arc(r * .35, r * .15, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .05, r * 1.0, 0, TAU, true); g.fill('evenodd'); g.restore();
  g.fillStyle = '#5a5670'; g.beginPath(); g.roundRect(-r * .38, -r * 1.06, r * .76, r * .16, r * .05); g.fill();               // the siren
  g.fillStyle = on > 0 && Math.sin(t * 14) > 0 ? '#ff3a3a' : '#c23a4a'; g.beginPath(); g.arc(0, -r * 1.06, r * .3, Math.PI, TAU); g.fill();
  if (on > 0) glow(0, -r * 1.15, r * .9, '255,70,70', .6 * on);
  face(r * .7, mood, t, o.look || 0, 3.1);
  g.restore();
}
function virus(x, y, r, t, mood = 'smug', o = {}) {
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2 + x) * .15);
  g.strokeStyle = P.virD; g.lineWidth = r * .12; g.lineCap = 'round'; g.fillStyle = P.virD;
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); g.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25); g.stroke(); g.beginPath(); g.arc(Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3, r * .14, 0, TAU); g.fill(); }
  g.fillStyle = P.vir; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
  g.fillStyle = 'rgba(20,80,30,.22)'; g.beginPath(); g.arc(r * .35, r * .15, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .05, r * .98, 0, TAU, true); g.fill('evenodd');
  face(r * .8, mood, t, o.look || 0, x * .01);
  g.restore();
}
// a lab rat, side on. o: mood, halo, flip, wheel
function rat(x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s);
  g.strokeStyle = P.pink; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-110, 20); g.bezierCurveTo(-190, 30, -200, -40, -250 + Math.sin(t * 4) * 12, -30); g.stroke();   // tail
  g.fillStyle = P.rat; g.beginPath(); g.ellipse(-20, 0, 120, 78, 0, 0, TAU); g.fill();
  g.fillStyle = P.ratD; g.beginPath(); g.ellipse(-35, 40, 95, 36, 0, 0, Math.PI); g.fill();
  g.fillStyle = P.pink; for (const fx of [-90, 30]) { g.beginPath(); g.ellipse(fx, 74, 22, 10, 0, 0, TAU); g.fill(); }
  g.save(); g.translate(95, -40);
  g.fillStyle = P.rat; for (const [ex, ey] of [[-35, -62], [30, -66]]) { g.beginPath(); g.arc(ex, ey, 34, 0, TAU); g.fill(); g.fillStyle = P.pink; g.beginPath(); g.arc(ex, ey, 20, 0, TAU); g.fill(); g.fillStyle = P.rat; }
  g.beginPath(); g.ellipse(0, 0, 78, 66, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(58, 14, 44, 32, .2, 0, TAU); g.fill();
  g.fillStyle = P.pink; g.beginPath(); g.arc(98, 20, 11, 0, TAU); g.fill();
  g.strokeStyle = '#6a6780'; g.lineWidth = 3; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(88, 26); g.lineTo(140, 20 + k * 16); g.stroke(); }
  g.save(); g.translate(-6, -4); face(52, o.mood || 'happy', t, .4, 4.2); g.restore();
  if (o.bags) { g.strokeStyle = 'rgba(110,60,140,.8)'; g.lineWidth = 3.5; g.lineCap = 'round'; for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * 16 - 4, 3, 9, Math.PI * .15, Math.PI * .85); g.stroke(); } }
  g.restore();
  if (o.halo) { g.strokeStyle = P.gold; g.lineWidth = 9; g.globalAlpha *= o.halo; g.beginPath(); g.ellipse(95, -150, 62, 16, 0, 0, TAU); g.stroke(); }
  g.restore();
}
// ───────── props
function bedroom(t, o = {}) {                                                                    // a dark bedroom with a moonlit window
  const wob = o.wobble || 0;
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, P.wall0); gr.addColorStop(1, P.wall1); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 6;                                          // wallpaper stripes (they breathe on day three)
  for (let i = 0; i < 12; i++) { g.beginPath(); for (let y = 0; y <= 1400; y += 40) { const x = 45 + i * 90 + wob * Math.sin(y / 120 + t * 2.2 + i) * 26; y ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  if (o.window !== false) {
  const wx = o.wx ?? 800, wy = o.wy ?? 700;                                                     // window
  g.save(); g.translate(wx, wy); g.scale(.82, .82); if (wob) { g.rotate(Math.sin(t * 1.7) * .05 * wob); g.scale(1 + Math.sin(t * 2.3) * .04 * wob, 1 - Math.sin(t * 2.3) * .04 * wob); }
  g.fillStyle = P.bg0; g.beginPath(); g.roundRect(-170, -210, 340, 420, 16); g.fill();
  g.save(); g.beginPath(); g.roundRect(-170, -210, 340, 420, 16); g.clip(); for (const [sx, sy] of [[-120, -150], [-40, -60], [110, 100], [-100, 120], [60, -170]]) sparkle(sx, sy, 10 + Math.sin(t * 2 + sx) * 3, P.spark, .8);
  glow(70, -90, 120, '230,230,255', .3); K.moon(70, -90, 52, t, o.moonMood || 'sleepy', { look: -1 }); g.restore();
  g.strokeStyle = P.wood; g.lineWidth = 18; g.beginPath(); g.roundRect(-170, -210, 340, 420, 16); g.moveTo(0, -210); g.lineTo(0, 210); g.moveTo(-170, 0); g.lineTo(170, 0); g.stroke(); g.restore(); }
  g.fillStyle = '#16123e'; g.fillRect(0, 1400, W, H - 1400);                                       // floor
}
function bed(x, y, s, front) {                                                                    // front=false: headboard + pillow; true: blanket
  g.save(); g.translate(x, y); g.scale(s, s);
  if (!front) { g.fillStyle = P.wood; g.beginPath(); g.roundRect(-430, -420, 860, 520, [80, 80, 0, 0]); g.fill(); g.fillStyle = P.woodD; g.fillRect(-430, 40, 860, 60);
    g.fillStyle = '#eef0fb'; g.beginPath(); g.roundRect(-300, -290, 600, 170, 70); g.fill(); }
  else { g.fillStyle = P.bed; g.beginPath(); g.moveTo(-470, -60); g.quadraticCurveTo(0, -140, 470, -60); g.lineTo(470, 300); g.lineTo(-470, 300); g.closePath(); g.fill();
    g.fillStyle = P.bedD; g.fillRect(-470, 150, 940, 150); g.fillStyle = '#eef0fb'; g.beginPath(); g.moveTo(-470, -60); g.quadraticCurveTo(0, -140, 470, -60); g.lineTo(470, -10); g.quadraticCurveTo(0, -90, -470, -10); g.closePath(); g.fill(); }
  g.restore();
}
function glass(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = 'rgba(200,240,255,.5)'; g.beginPath(); g.moveTo(-60, -80); g.lineTo(60, -80); g.lineTo(0, 0); g.closePath(); g.fill();
  g.fillStyle = '#ff7aa8'; g.beginPath(); g.moveTo(-46, -66); g.lineTo(46, -66); g.lineTo(0, -12); g.closePath(); g.fill(); g.strokeStyle = 'rgba(220,240,255,.9)'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 70); g.moveTo(-34, 70); g.lineTo(34, 70); g.stroke();
  g.fillStyle = '#7fe08a'; g.beginPath(); g.arc(30, -84, 14, 0, TAU); g.fill(); g.restore(); }
function keys(x, y, s, a = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.strokeStyle = '#d8d4dc'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 26, 0, TAU); g.stroke(); g.fillStyle = '#d8d4dc'; g.beginPath(); g.roundRect(20, -10, 90, 20, 6); g.fill(); g.fillRect(85, 8, 10, 16); g.fillRect(100, 8, 10, 12);
  g.fillStyle = P.navy; g.beginPath(); g.roundRect(-40, -54, 42, 34, 8); g.fill(); g.restore(); }
function noSign(x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = P.red; g.lineWidth = r * .16; g.beginPath(); g.arc(x, y, r, 0, TAU); g.moveTo(x - r * .7, y - r * .7); g.lineTo(x + r * .7, y + r * .7); g.stroke(); g.restore(); }
function trashbag(x, y, s, t, seed = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(seed * 3) * .15);
  g.fillStyle = P.bag; g.beginPath(); g.moveTo(-70, 60); g.bezierCurveTo(-100, -10, -60, -70, -14, -78); g.lineTo(14, -78); g.bezierCurveTo(60, -70, 100, -10, 70, 60); g.quadraticCurveTo(0, 82, -70, 60); g.fill();
  g.fillStyle = P.bagL; g.beginPath(); g.ellipse(-30, -10, 14, 34, .3, 0, TAU); g.fill(); g.fillStyle = P.gold; g.beginPath(); g.moveTo(-18, -80); g.lineTo(0, -104); g.lineTo(18, -80); g.fill();
  g.fillStyle = P.navy; for (let i = 0; i < 2; i++) { const a = t * 5 + seed * 7 + i * 3; g.beginPath(); g.arc(Math.cos(a) * 70, -100 + Math.sin(a * 1.3) * 30, 6, 0, TAU); g.fill(); }   // flies
  g.restore(); }
function broom(x, y, s, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.strokeStyle = P.wood; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -170); g.lineTo(0, 60); g.stroke();
  g.fillStyle = P.gold; g.beginPath(); g.moveTo(-26, 50); g.lineTo(26, 50); g.lineTo(48, 140); g.lineTo(-48, 140); g.closePath(); g.fill(); g.restore(); }
function pizza(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = P.bread; g.beginPath(); g.moveTo(0, 80); g.lineTo(-70, -60); g.quadraticCurveTo(0, -90, 70, -60); g.closePath(); g.fill();
  g.fillStyle = '#ffd04a'; g.beginPath(); g.moveTo(0, 66); g.lineTo(-56, -48); g.quadraticCurveTo(0, -70, 56, -48); g.closePath(); g.fill(); g.fillStyle = '#e8453a'; for (const [a, b] of [[-18, -30], [20, -20], [0, 20]]) { g.beginPath(); g.arc(a, b, 12, 0, TAU); g.fill(); } g.restore(); }
function donut(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = P.bread; g.beginPath(); g.arc(0, 0, 60, 0, TAU); g.arc(0, 0, 22, 0, TAU, true); g.fill('evenodd');
  g.fillStyle = '#ff7ab0'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; g.lineTo(Math.cos(a) * (50 + Math.sin(a * 6) * 5), Math.sin(a) * (50 + Math.sin(a * 6) * 5)); } g.arc(0, 0, 26, 0, TAU, true); g.fill('evenodd'); g.restore(); }
function toast(x, y, s, rot = 0, down = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = P.breadD; g.beginPath(); g.roundRect(-70, -60, 140, 120, [50, 50, 14, 14]); g.fill();
  g.fillStyle = P.bread; g.beginPath(); g.roundRect(-58, -48, 116, 98, [42, 42, 10, 10]); g.fill(); if (!down) { g.fillStyle = P.butter; g.beginPath(); g.roundRect(-30, -20, 60, 40, 8); g.fill(); } g.restore(); }
function hormoneBar(x, y, label, val, col, up, a = 1) {                                          // a vertical level gauge with an arrow
  if (a <= 0) return; g.save(); g.globalAlpha *= a; card(x, y, 260, 420);
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(x - 40, y - 150, 80, 260, 20); g.fill();
  g.fillStyle = col; const hh = 260 * clamp(val); g.beginPath(); g.roundRect(x - 40, y + 110 - hh, 80, hh, 20); g.fill();
  arrow(x + 90, up ? y + 60 : y - 110, x + 90, up ? y - 110 : y + 60, col, 14, a > 0 ? 1 : 0);
  text(label, x, y + 175, 36, P.white, 1000, null, 0); g.restore();
}
function door(x, y, s, open) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#0c0a2a'; g.fillRect(-110, -300, 220, 300); g.fillStyle = P.wood;
  g.beginPath(); g.moveTo(-110, -300); g.lineTo(-110 + 220 * (1 - open * .7), -300 - open * 30); g.lineTo(-110 + 220 * (1 - open * .7), 30 * open); g.lineTo(-110, 0); g.closePath(); g.fill(); g.restore(); }
function shadowMan(x, y, s, t, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.fillStyle = 'rgba(5,3,20,.9)';
  g.beginPath(); g.arc(0, -520, 80, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-120, -430); g.quadraticCurveTo(0, -470, 120, -430); g.lineTo(150 + Math.sin(t * 2) * 20, 0); g.lineTo(-150 - Math.sin(t * 2) * 20, 0); g.closePath(); g.fill();
  g.fillStyle = '#ffe36b'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 30, -530, 14, ((t * 1.3) % 3) < .12 ? 2 : 10, 0, 0, TAU); g.fill(); } g.restore(); }
function calendar(x, y, s, n, a = 1) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.fillStyle = P.white; g.beginPath(); g.roundRect(-120, -130, 240, 260, 24); g.fill();
  g.fillStyle = P.red; g.beginPath(); g.roundRect(-120, -130, 240, 70, [24, 24, 0, 0]); g.fill(); text('DAY', 0, -78, 44, P.white, 1000, null, 0); text(String(n), 0, 90, 130, P.navy, 1000, null, 0); g.restore(); }
function cabinet(x, y, s, n) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#6c74c9'; g.beginPath(); g.roundRect(-120, -220, 240, 440, 18); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = '#5961b3'; g.beginPath(); g.roundRect(-100, -200 + i * 140, 200, 120, 12); g.fill(); g.fillStyle = '#d8d4dc'; g.fillRect(-30, -150 + i * 140, 60, 14); }
  text('MEMORIES', 0, -240, 40, P.gold, 1000, P.navy, 10); g.restore(); }
function wrench(x, y, s, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.fillStyle = '#c9cfe6'; g.beginPath(); g.roundRect(-10, -10, 120, 22, 10); g.fill();
  g.beginPath(); g.arc(120, 0, 30, 0, TAU); g.fill(); g.fillStyle = P.wall1; g.beginPath(); g.roundRect(118, -12, 40, 24, 4); g.fill(); g.restore(); }

// ───────── scenes
const SC = [];
// 0 · what if you never slept? your organs start filing complaints
SC[0] = (t) => {
  bedroom(t);
  bed(CX - 90, 1250, 1, false);
  const tired = ss(seg(t, T.body - .3, T.organ));
  PP.bust(CX - 90, 1270, .9, t, { ...YOU, mood: t < T.naps ? 'grin' : t < T.body ? 'awe' : 'worried', look: t < T.body ? .3 : -.3, bags: tired * .5, held: t < T.naps ? null : undefined });
  bed(CX - 90, 1250, 1, true);
  // the complaints: brain, stomach, a cell pop up holding notes
  [[170, 880, 'brain', T.complaints - .15], [CX - 90, 560, 'stom', T.complaints + .25], [930, 1150, 'cell', T.organ - .05]].forEach(([x, y, who, t0]) => kpop(t, t0, x, y, () => {
    if (who === 'brain') brain(0, 0, 95, t, 'annoyed', { look: 1 }); else if (who === 'stom') stomach(0, 0, 80, t, 'annoyed', { look: 0 }); else cell(0, 0, 78, t, 'annoyed', { look: -1 });
    g.save(); g.rotate(-.12); g.fillStyle = P.white; g.beginPath(); g.roundRect(-70, 70, 150, 110, 10); g.fill(); text('COMPLAINT', 5, 110, 24, P.red, 1000, null, 0); g.fillStyle = '#b9b6cc'; for (let i = 0; i < 3; i++) g.fillRect(-48, 128 + i * 16, 105 - i * 20, 7); g.restore();
  }, .45));
  const gone = 1 - ss(seg(t, T.complaints - .4, T.complaints - .1));
  if (gone > 0) [['naps', T.naps - .1, 560], ['bedtime', T.naps + .55, 680]].forEach(([w, t0, y]) => kpop(t, t0, 250, y, () => { g.globalAlpha *= gone; text('no ' + w, 0, 0, 64, P.white, 1000, P.navy, 12); const k = ss(seg(t, t0 + .2, t0 + .45)); g.strokeStyle = P.red; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-150, -18); g.lineTo(-150 + 300 * k, -18); g.stroke(); }));
  const k0 = pop(t, .15, .5); if (k0 > 0) { g.save(); g.translate(CX, 230); g.scale(k0, k0); text('What if you', 0, 0, 88); text('NEVER SLEPT?', 0, 130, 124, P.gold, 1000, P.navy, 18); g.restore(); }
};
// 1 · hour 17: your brain works like it's had a couple of drinks
SC[1] = (t) => {
  K.bg(t);
  badge(t, S[1] + .05, 'HOUR 17');
  const tip = ss(seg(t, T.brain2, T.drinks + .3));
  brain(CX - 40, 980, 230, t, tip > .5 ? 'smug' : 'sleepy', { tipsy: tip, look: .4, bags: .5 });
  if (tip > 0) glass(CX + 280, 1080 + Math.sin(t * 2.2) * 10, 1.3 * eo(seg(t, T.brain2, T.brain2 + .4)));
  if (t > T.drinks) for (let i = 0; i < 2; i++) { const p = ((t - T.drinks) * .8 + i * .5) % 1; text('hic!', CX - 260 + i * 60, 760 - p * 120, 50, P.white, 1000, P.navy, 10, 'center', Math.sin(p * Math.PI)); }
  kpop(t, T.drinks - .15, CX, 410, () => { card(0, 0, 780, 200); text('17 h awake ≈', 0, -18, 56, P.white, 1000, null, 0); text('0.05% blood alcohol', 0, 62, 70, P.gold, 1000, null, 0); });
};
// 2 · hour 24: like being legally drunk
SC[2] = (t) => {
  K.bg(t);
  badge(t, S[2] + .05, 'HOUR 24', P.red);
  brain(CX, 1000, 240, t, 'wink', { tipsy: 1, shade: t > T.drunk - .2, look: -.2, bags: .7 });
  keys(CX + 250, 1330, 1.8); noSign(CX + 290, 1330, 150, ss(seg(t, T.drunk, T.drunk + .3)));
  kpop(t, T.h24 - .1, CX, 410, () => { card(0, 0, 780, 200); text('24 h awake ≈', 0, -18, 56, P.white, 1000, null, 0); text('0.10% blood alcohol', 0, 62, 70, P.red, 1000, null, 0); });
  kpop(t, T.drunk - .1, CX - 180, 1350, () => { text('over the', 0, 0, 56, P.white, 1000, P.navy, 12); text('driving limit', 0, 64, 56, P.red, 1000, P.navy, 12); }, .4);
};
// 3 · microsleeps: secret naps a few seconds long (the screen itself blacks out, see render)
SC[3] = (t) => {
  K.bg(t);
  badge(t, S[2] + .05, 'HOUR 24', P.red);
  const nod = t > T.naps4 - .3 && t < T.notice ? Math.max(0, Math.sin((t - T.naps4) * 2.4)) : 0;
  brain(CX + 230, 820, 170, t, t > T.naps4 - .3 && t < T.notice ? 'sleepy' : 'worried', { rot: nod * .25, bags: .8, cap: t > T.naps4 - .3 && t < T.notice + .3 });
  if (t > T.naps4 - .1 && t < T.notice) zzz(CX + 390, 640, t, 1.2);
  PP.bust(CX - 230, 1440, .85, t, { ...YOU, mood: t > T.notice - .2 ? 'happy' : 'think', look: .4, bags: .7 });
  kpop(t, T.few - .1, CX + 230, 1100, () => { card(0, 0, 460, 120); text('a few seconds', 0, 20, 54, P.gold, 1000, null, 0); });
  kpop(t, T.notice - .05, 300, 860, () => bubble(0, 0, 44, 'did I miss something?', 1, -1));
  kpop(t, T.naps4 - .15, CX, 400, () => text('secret naps', 0, 0, 96, P.cyan, 1000, P.navy, 16));
};
// 4 · no sleep, no trash day: a waste protein rises about 5%
SC[4] = (t) => {
  K.bg(t);
  const pile = ss(seg(t, T.skip - .1, T.protein + .3));
  const bx = CX, by = 980;
  // normally: the brain sweeps up at night (moon icon), then the bags pile up
  if (pile < 1) { g.save(); g.globalAlpha *= 1 - pile; K.moon(170, 320, 60, t, 'sleepy', { noFace: false }); g.restore(); }
  brain(bx, by, 210, t, pile > .3 ? 'sad' : 'happy', { cap: pile < .3, bags: pile * .8, look: pile > .3 ? 1 : 0 });
  if (pile < .5) broom(bx + 260, by + 80, 1.2, Math.sin(t * 6) * .3);
  const BAGS = [[-300, 230, 1.2], [300, 250, 1.3], [-150, 300, 1.1], [150, 320, 1.15], [-380, 60, 1], [390, 80, 1.05], [-260, -150, .95], [280, -170, 1], [0, 360, 1.2], [-60, -300, .9]];
  BAGS.forEach(([dx, dy, s], i) => { const k = pop(t, lerp(T.skip, T.protein + .2, i / BAGS.length), .35); if (k > 0) trashbag(bx + dx, by + dy - (1 - k) * 200, s * k, t, i); });
  kpop(t, T.protein - .2, CX, 360, () => { card(0, 0, 820, 220); text('+5%', -250, 50, 120, P.gold, 1000, null, 0); text('brain waste protein', 110, -2, 46, P.white, 1000, null, 0); text('after 1 sleepless night', 110, 54, 40, P.cyan, 900, null, 0); });
  kpop(t, T.five + .3, CX, 1460, () => text('(beta-amyloid, linked to Alzheimer’s)', 0, 0, 38, P.white, 900, P.navy, 10));
};
// 5 · your stomach joins the protest: hunger hormone up, full hormone down, +385 calories
SC[5] = (t) => {
  K.bg(t);
  const yell = t > T.stomach - .1 && t < T.k400 - .3;
  stomach(CX, 800, 210, t, yell ? 'keen' : t > T.k400 ? 'love' : 'annoyed', { squash: yell ? Math.sin(t * 16) * .03 : 0 });
  kpop(t, T.stomach + .1, CX + 270, 520, () => bubble(0, 0, 54, 'FEED ME', 1, -1));
  const hu = ss(seg(t, T.hunger, T.hunger + .8)), fu = ss(seg(t, T.full, T.full + .8));
  hormoneBar(220, 1250, 'hunger', .35 + .55 * hu, P.red, true, ss(seg(t, T.hunger - .3, T.hunger)));
  hormoneBar(W - 220, 1250, "I'm full", .8 - .55 * fu, P.cyan, false, ss(seg(t, T.full - .3, T.full)));
  if (t > T.k400 - .6) { const u = seg(t, T.k400 - .6, T.k400 + .6); [[pizza, -1, 0], [donut, 1, .2], [pizza, 1, .45]].forEach(([fn, sd, d], i) => { const v = clamp((u - d) * 2); if (v > 0 && v < 1) fn(CX + sd * lerp(420, 60, v), lerp(1150, 820, v) - Math.sin(v * Math.PI) * 220, .9 * (1 - v * .5), v * 6); }); }
  kpop(t, T.k400 - .15, CX, 320, () => { card(0, 0, 640, 170); text('+385 calories', 0, 10, 82, P.gold, 1000, null, 0); text('a day', 0, 62, 40, P.white, 900, null, 0); });
};
// 6 · day 2: the brain's panic button (amygdala) is 60% more sensitive — dropped toast feels like the end of the world
SC[6] = (t) => {
  bedroom(t);
  badge(t, S[6] + .05, 'DAY 2');
  const on = ss(seg(t, T.alarm - .1, T.alarm + .3));
  amy(300, 860, 130, t, on > .5 ? 'scared' : 'worried', { on, look: -1 });
  const fall = seg(t, T.drop - .1, T.toast + .2);
  const cry = t > T.toast + .1;
  PP.bust(CX + 180, 1450, .85, t, { ...YOU, mood: cry ? 'cry' : fall > 0 ? 'shock' : 'worried', look: -.5, lookY: fall > 0 ? 1 : 0, bags: .9, shake: t > T.tragedy - .2 ? 1 : 0 });
  if (fall <= 0) toast(CX - 20, 1150 + Math.sin(t * 3) * 6, 1, 0, 0);
  if (fall > 0) toast(lerp(CX - 20, CX - 200, fall), lerp(1150, 1420, eio(fall)), 1, -fall * 3.1, fall > .95 ? 1 : 0);
  if (fall >= 1) { g.fillStyle = P.butter; g.beginPath(); g.ellipse(CX - 200, 1470, 70, 12, 0, 0, TAU); g.fill(); }
  kpop(t, T.sixty - .15, 330, 420, () => { card(0, 0, 520, 200); text('60%', 0, 30, 120, P.red, 1000, null, 0); text('more sensitive', 0, 80, 40, P.white, 900, null, 0); });
  kpop(t, T.alarm - .1, 300, 1100, () => text('panic button', 0, 0, 44, P.white, 1000, P.navy, 10));
  kpop(t, T.tragedy - .1, CX + 200, 880, () => bubble(0, 0, 48, 'NOOOO my toast', 1, -1));
};
// 7 · your immune cells call in sick: under 6 hours → ~4× more colds
SC[7] = (t) => {
  K.bg(t);
  const leave = ss(seg(t, T.sick, T.cold + .6)), open = ss(seg(t, T.sick - .3, T.sick + .3));
  door(CX + 300, 1240, 1.2, open);
  const cx = lerp(CX - 160, CX + 230, leave), cy = 1000 + Math.abs(Math.sin(t * 5)) * -14;
  cell(cx, cy, 130 * (1 - leave * .3), t, 'sad', { therm: true, scarf: true, look: 1 });
  kpop(t, T.sick - .2, cx - 30, cy - 220, () => { g.rotate(-.08); g.fillStyle = P.white; g.beginPath(); g.roundRect(-150, -50, 300, 100, 14); g.fill(); text('OUT SICK', 0, 20, 56, P.red, 1000, null, 0); });
  const vin = ss(seg(t, T.four - .2, T.cold + .3));
  [[160, 1180, 60], [330, 1320, 46], [120, 1400, 40], [430, 1150, 36]].forEach(([x, y, r], i) => { const k = clamp(vin * 1.6 - i * .2); if (k > 0) virus(lerp(-100, x, eo(k)), y, r, t, 'smug', { look: 1 }); });
  kpop(t, T.six - .1, CX, 360, () => { card(0, 0, 840, 220); text('under 6 h of sleep', 0, -34, 52, P.white, 1000, null, 0); const k = pop(t, T.four - .1); g.save(); g.translate(0, 58); g.scale(k, k); text('≈ 4× more colds', 0, 18, 78, P.gold, 1000, null, 0); g.restore(); });
};
// 8 · day 3: you start seeing things — hallucinations in nearly every study
SC[8] = (t) => {
  const wob = ss(seg(t, T.seeing - .3, T.seeing + .6));
  bedroom(t, { wobble: wob, moonMood: wob > .5 ? 'wink' : 'sleepy' });
  badge(t, S[8] + .05, 'DAY 3', P.red);
  shadowMan(260, 1380, 1.1, t, ss(seg(t, T.seeing, T.seeing + .8)) * .95);
  // a melting wall clock
  g.save(); g.translate(CX - 40, 650); g.scale(1, 1 + wob * .25 * (1 + Math.sin(t * 2))); g.fillStyle = P.white; g.beginPath(); g.ellipse(0, 0, 80, 80 + wob * 30, 0, 0, TAU); g.fill();
  g.strokeStyle = P.navy; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(t * 5) * 55, Math.sin(t * 5) * 55); g.moveTo(0, 0); g.lineTo(Math.cos(-t * 3) * 38, Math.sin(-t * 3) * 38); g.stroke(); g.restore();
  PP.bust(CX + 160, 1460, .9, t, { ...YOU, mood: wob > .4 ? 'scared' : 'worried', look: -.8, bags: 1, shake: wob * .6 });
  kpop(t, T.nearly - .15, CX, 360, () => { card(0, 0, 820, 210); text('hallucinations', 0, 6, 84, P.gold, 1000, null, 0); text('in nearly every study of extreme sleep loss', 0, 62, 32, P.white, 900, null, 0); });
};
// 9 · the record: Randy Gardner, 17, eleven days — then 100, 93, 86, 79, 72, 65… and he forgot
SC[9] = (t) => {
  K.bg(t);
  badge(t, T.eleven - .1, 'DAY 11', P.red);
  const n = Math.max(1, Math.min(11, Math.round(lerp(1, 11, seg(t, T.record + .2, T.eleven + .1)))));
  calendar(830, 820, 1.1, n, ss(seg(t, T.record - .1, T.record + .2)));
  PP.bust(330, 1440, .95, t, { ...RANDY, mood: t > T.forgot - .1 ? 'think' : t > T.count ? 'think' : 'happy', look: .5, lookY: -.4, bags: clamp(seg(t, T.record, T.eleven)) * 1, tilt: t > T.forgot ? -.12 : 0 });
  kpop(t, T.record - .05, CX, 360, () => { card(0, 0, 820, 180); text('Randy Gardner, 17', 0, -6, 64, P.white, 1000, null, 0); text('1964 · 11 days awake', 0, 56, 44, P.gold, 900, null, 0); });
  const NUM = [100, 93, 86, 79, 72, 65], c0 = T.count + .2;
  NUM.forEach((v, i) => { const tt = lerp(c0, T.s65, i / 5); kpop(t, tt, 720 + (i % 2) * 120, 1080 + i * 60, () => text(String(v), 0, 0, 60, i === 5 ? P.gold : P.white, 1000, P.navy, 12)); });
  if (t > T.stopped) kpop(t, T.forgot - .1, 760, 1520, () => text('… ?', 0, 0, 90, P.cyan, 1000, P.navy, 14));
  kpop(t, T.forgot - .05, 360, 790, () => bubble(0, 0, 42, 'wait… what was I doing?', 1, 1));
};
// 10 · he got off lucky: rats kept awake were dead within weeks
SC[10] = (t) => {
  K.bg(t);
  const up = ss(seg(t, T.weeks - .2, T.weeks + 1.2));
  // a lab cage
  g.save(); g.strokeStyle = 'rgba(210,210,240,.55)'; g.lineWidth = 6; g.beginPath(); g.roundRect(150, 860, 780, 520, 30); g.stroke(); for (let x = 200; x < 930; x += 60) { g.beginPath(); g.moveTo(x, 860); g.lineTo(x, 1380); g.stroke(); } g.restore();
  if (up < 1) { g.save(); g.globalAlpha *= 1 - up; rat(CX, 1250, 1.3, t, { mood: 'sad', bags: 1 }); g.restore(); }
  if (up > 0) { g.save(); g.globalAlpha *= up; rat(CX, 1250 - up * 360, 1.1, t, { mood: 'sleepy', halo: up }); g.restore(); }
  kpop(t, T.lucky - .2, 250, 620, () => { PP.bust(0, 120, .6, t, { ...RANDY, mood: 'relief', bags: .6 }); });
  kpop(t, T.lucky - .1, 520, 440, () => bubble(0, 0, 44, 'phew', 1, -1));
  kpop(t, T.weeks - .15, CX + 160, 250, () => { card(0, 0, 620, 200); text('lab rats, no sleep:', 0, -20, 44, P.white, 1000, null, 0); text('dead in 11–32 days', 0, 52, 60, P.red, 1000, null, 0); });
};
// 11 · sleep isn't lazy: it's your body's night shift — cleaning, fixing, saving memories
SC[11] = (t) => {
  bedroom(t, { window: false });
  bed(CX, 1330, .85, false);
  PP.bust(CX, 1345, .7, t, { ...YOU, mood: 'sleepy', tilt: .2 });
  bed(CX, 1330, .85, true);
  zzz(CX + 130, 960, t, 1.1);
  kpop(t, T.cleaning - .15, 190, 760, () => { brain(0, 0, 115, t, 'happy', { look: 1 }); broom(140, 50, .85, Math.sin(t * 7) * .35); });
  kpop(t, T.fixing - .15, CX - 30, 620, () => { cell(0, 0, 95, t, 'happy'); wrench(50, 30, 1.1, Math.sin(t * 8) * .4 - .4); });
  kpop(t, T.memories - .15, 900, 1020, () => { cabinet(0, 40, .75, 0); for (let i = 0; i < 2; i++) { const p = (t * .9 + i * .5) % 1; g.fillStyle = P.gold; g.globalAlpha *= 1; g.fillRect(-160 + p * 120, -120 + p * 70, 60, 44); } });
  const kl = pop(t, T.lazy - .3) * (1 - ss(seg(t, T.shift - .4, T.shift - .15))); if (kl > 0) { g.save(); g.translate(CX, 380); g.scale(kl, kl); text('sleep isn’t', 0, 0, 80); text('LAZY', 0, 120, 130, P.cyan, 1000, P.navy, 18); g.restore(); }
  kpop(t, T.shift - .15, CX, 330, () => { text("your body's", 0, 0, 70); text('NIGHT SHIFT', 0, 110, 120, P.gold, 1000, P.navy, 18); });
};
// 12 · be honest: how many hours did you sleep last night?
SC[12] = (t) => {
  bedroom(t, { window: false });
  kpop(t, T.honest - .3, 190, 1150, () => brain(0, 0, 105, t, 'annoyed', { look: 1, bags: .4 }));
  kpop(t, T.hours - .2, 890, 1150, () => stomach(0, 0, 90, t, 'smug', { look: -1 }));
  PP.bust(CX, 1500, .95, t, { ...YOU, mood: 'think', look: .4, lookY: -.3, bags: .4 });
  kpop(t, T.honest - .1, CX, 330, () => { text('How many hours', 0, 0, 86); text('did YOU sleep?', 0, 110, 104, P.gold, 1000, P.navy, 16); });
  ['4', '6', '8+'].forEach((s, i) => kpop(t, T.night + i * .2, CX + (i - 1) * 250, 620, () => { card(0, 0, 200, 140); text(s, 0, 30, 90, [P.red, P.cyan, P.gold][i], 1000, null, 0); }));
  kpop(t, T.night + .8, CX, 780, () => text('tell me in the comments ↓', 0, 0, 46, P.white, 1000, P.navy, 10));
};
const SCENE_FOR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// ───────── captions: word-pops, key words in gold (lower middle, above the Shorts UI)
const KEY = new Set(['never', 'slept', 'complaints', 'organ', 'hour', '17', 'drinks', '24', 'drunk', 'secret', 'naps', 'microsleeps', 'notice', 'trash', 'protein', 'alzheimers', '5', 'stomach', 'hunger', 'up', 'full', 'down', '400',
  'day', 'panic', 'button', '60', 'sensitive', 'huge', 'toast', 'world', 'immune', 'sick', 'six', 'four', 'cold', 'three', 'seeing', 'record', 'randy', 'gardner', '11', '100', '65', 'forgot', 'lucky', 'rats', 'dead', 'weeks', 'lazy', 'night', 'shift', 'memories', 'hours', 'honest']);
const CAP = [];
for (const [id, ws] of Object.entries(words)) {
  const toks = []; for (const w of ws) { if (/^[,.%]/.test(w[0]) && toks.length) { const p = toks[toks.length - 1]; p.w += w[0]; p.t1 = w[2]; } else toks.push({ w: w[0], t0: Math.max(0, w[1]), t1: w[2] }); }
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
  rows.forEach((row, ri) => { const tot = row.reduce((p, w) => p + w.wd, 0); let x = CX - tot / 2; const y = 1650 + ri * 88;
    for (const w of row) { const k = clamp((t - w.t0) / .1); if (k > 0) { g.save(); g.globalAlpha = k; g.translate(x, y); const s = .85 + .15 * eo(k); g.scale(s, s); g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = P.navy; g.textAlign = 'left'; g.strokeText(w.s, 0, 0); g.fillStyle = KEY.has(nrm(w.w)) ? P.gold : P.white; g.fillText(w.s, 0, 0); g.restore(); } x += w.wd; } });
  g.restore();
}

// ───────── frame: scenes with a zoom-and-fade transition between them; the microsleep gag blacks the screen out
const MS0 = T.micro - .08, MS1 = T.micro + .7;
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  const i = sceneAt(t), s0 = S[i], tr = .45;
  const draw = (k, tt, z, a) => { g.save(); g.globalAlpha = a; g.translate(CX, H / 2); g.scale(z, z); g.translate(-CX, -H / 2); SC[SCENE_FOR[k]](tt); g.restore(); };
  const u = clamp((t - s0) / tr);
  if (i > 0 && u < 1 && SCENE_FOR[i] !== SCENE_FOR[i - 1]) { draw(i - 1, t, 1 + .12 * eio(u), 1); draw(i, t, .9 + .1 * eo(u), eo(u)); }
  else draw(i, t, 1 + (t - s0) * .004, 1);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  if (t > MS0 && t < MS1) {                                                                         // eyelids close, black, snap open
    const c = Math.min(seg(t, MS0, MS0 + .12), 1 - seg(t, MS1 - .1, MS1)), lid = H / 2 * eo(c);
    g.fillStyle = '#000'; g.fillRect(0, 0, W, lid); g.fillRect(0, H - lid, W, lid);
    if (c > .9) text('microsleep', CX, H / 2 - 120, 64, '#3a3560', 1000, null, 0);
  }
  captions(t);
  const fi = 1 - seg(t, 0, .3), fo = seg(t, DUR - .6, DUR); if (fi > 0 || fo > 0) { g.fillStyle = `rgba(0,0,0,${Math.max(fi, fo)})`; g.fillRect(0, 0, W, H); }
}

// ───────── events for the score and the mix
const EV = [];
for (const [id, t] of Object.entries(VO)) EV.push({ type: 'vo', id, t });
for (const [k, v] of Object.entries(T)) EV.push({ type: 'cue', name: k, t: +v.toFixed(3) });
S.forEach((s, i) => { if (i > 0 && i < S.length - 1) EV.push({ type: 'scene', i, t: +s.toFixed(3) }); });
EV.push({ type: 'cue', name: 'ms0', t: +MS0.toFixed(3) }, { type: 'cue', name: 'ms1', t: +MS1.toFixed(3) });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR; window.render = render;
window.SUBS = lines.map((l, i) => { const ws = words[l.id], t0 = VO[l.id] - .05, nx = lines[i + 1] ? VO[lines[i + 1].id] - .05 : DUR; return { t0, t1: Math.max(Math.min(VO[l.id] + ws[ws.length - 1][2] + .6, nx), t0 + 1.8), text: l.sub || l.text }; });

// ───────── thumbnails (index.html?thumb=v → 1080×1920; ?thumb=h → a 1080×608 band at the top, scaled to 1280×720 afterwards)
function thumb(kind) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; const t = 2.0;
  if (kind === 'v') {
    bedroom(t, { wobble: .4, window: false });
    PP.bust(CX, 1640, 1.25, t, { ...YOU, mood: 'shock', look: .6, lookY: -.4, bags: 1 });
    brain(250, 980, 150, t, 'annoyed', { bags: 1, look: 1 }); stomach(840, 1000, 120, t, 'keen', {}); bubble(830, 800, 46, 'FEED ME', 1, -1);
    badge(t, -1, 'DAY 3', P.red);
    text('WHAT IF YOU', CX, 400, 110, P.white, 1000, P.navy, 18); text('NEVER', CX, 570, 190, P.gold, 1000, P.navy, 26); text('SLEPT?', CX, 730, 150, P.white, 1000, P.navy, 22);
  } else {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, 608); g.clip(); bedroom(t, { wobble: .4, window: false });
    PP.bust(250, 700, .8, t, { ...YOU, mood: 'shock', look: .6, lookY: -.4, bags: 1 });
    brain(520, 470, 85, t, 'annoyed', { bags: 1, look: -1 });
    text('WHAT IF YOU', 770, 200, 64, P.white, 1000, P.navy, 12); text('NEVER', 770, 330, 120, P.gold, 1000, P.navy, 16); text('SLEPT?', 770, 440, 90, P.white, 1000, P.navy, 12);
    g.restore();
  }
}
const QS = new URLSearchParams(location.search);
if (QS.get('thumb')) window.render = () => thumb(QS.get('thumb'));
window.render(+(QS.get('t') ?? 1.5));
window.READY = true;
