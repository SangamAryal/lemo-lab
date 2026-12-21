// "What If an Incursion Happened for Real?" — the Moon-breakup format: Marvel's Incursion (another Earth, from another universe,
// crashing into ours) worked out with real gravity. Our Earth and its twin are the characters. Flat-vector explainer,
// vertical 1080×1920, canvas 2D, deterministic in t. Kit: kit.js (the Moon-film palette, faces, cards), people.js (you, the crowd).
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
const GAP = { v04: .15, v06: .1, v09: .3, v10: .25, v11: .45, v12: .4, v13: .5 };
const VO = {}; { let t = .6; for (const L of lines) { t += GAP[L.id] || 0; VO[L.id] = +t.toFixed(3); t += dur[L.id] + .28; } }
const DUR = +(VO.v13 + dur.v13 + 2.6).toFixed(2);
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const at = (id, w, k = 0, e = 1) => { let n = 0; for (const x of words[id]) if (nrm(x[0]).startsWith(nrm(w)) && n++ === k) return VO[id] + Math.max(0, x[e]); throw new Error(`${w} in ${id}`); };
const IDS = lines.map(l => l.id);
const S = [0, ...IDS.slice(1).map(id => VO[id] - .25), DUR];   // scene starts, one scene per line
const T = {
  marvel: at('v01', 'marvel'), incursions: at('v01', 'incursions'), another: at('v01', 'another'), crashing: at('v01', 'crashing'), math: at('v01', 'math'),
  comics: at('v02', 'comics'), red: at('v02', 'red'), second: at('v02', 'second'), overhead: at('v02', 'overhead'), eight: at('v02', 'eight'), touch: at('v02', 'touch'),
  gravity: at('v03', 'gravity'), crash3: at('v03', 'crash'), k80: at('v03', '80'), km3: at('v03', 'kilometres'), five3: at('v03', 'five'), moon3: at('v03', 'moon'),
  twin: at('v04', 'twin'), oceans: at('v04', 'oceans'), cities: at('v04', 'cities'), you4: at('v04', 'you'), staring: at('v04', 'staring'),
  eighteen: at('v05', '18'), wider: at('v05', 'wider'), night: at('v05', 'night'), shines: at('v05', 'shines'), thousand: at('v05', '1', 1), brighter: at('v05', 'brighter'),
  pull: at('v06', 'pull'), oceans6: at('v06', 'oceans'), k8: at('v06', '8'), beaches: at('v06', 'beaches'),
  barely: at('v07', 'barely'), firsth: at('v07', 'hour'), k700: at('v07', '700'), lasth: at('v07', 'last'), k24: at('v07', '24'),
  fivemin: at('v08', 'five'), fills: at('v08', 'fills'), half: at('v08', 'half'), lighter: at('v08', 'lighter'), twomin: at('v08', 'two'), weigh: at('v08', 'weigh'), half2: at('v08', 'half', 1),
  crash: at('v09', 'crash'), ten: at('v09', '10'), k400: at('v09', '400'), dino: at('v09', 'dinosaur'), once: at('v09', 'once'),
  heat: at('v10', 'heat'), melt: at('v10', 'melt'), several: at('v10', 'several'), glowing: at('v10', 'glowing'), lava: at('v10', 'lava'), twice: at('v10', 'twice'),
  scientists: at('v11', 'scientists'), before: at('v11', 'before'), four: at('v11', 'four'), mars: at('v11', 'mars'), hit: at('v11', 'hit'), young: at('v11', 'young'), leftovers: at('v11', 'leftovers'), moon11: at('v11', 'moon'),
  comics12: at('v12', 'comics'), destroy: at('v12', 'destroy'), first12: at('v12', 'first'), takes: at('v12', 'takes'), million: at('v12', 'million'), biggest: at('v12', 'biggest'), built: at('v12', 'built'),
  eight13: at('v13', 'eight'), two13: at('v13', 'two'), survives: at('v13', 'survives'), would: at('v13', 'would'), destroy13: at('v13', 'destroy'), yous: at('v13', 'yous'), save: at('v13', 'save'),
};
const sceneAt = t => { let i = 0; while (i < S.length - 2 && t >= S[i + 1]) i++; return i; };

// ───────── extra palette: the twin's red glow, the night landscape, lava
Object.assign(P, { ocean: '#3d8be8', land: '#5fcf7a', twinGlow: '255,80,110', sky0: '#0b1640', sky1: '#28307a', red0: '#3a0614', red1: '#a4182e',
  hill0: '#2f8f55', hill1: '#1f6a40', hill2: '#164d31', lava0: '#ff6a2a', lava1: '#ffb43a', crust: '#5a1e12', young: '#d9773a', youngD: '#a8502a', theia: '#c8564a', theiaD: '#93392f' });
const YOU = PP.as('you'), GRAN = PP.as('gran'), KID = PP.as('kid2'), MUM = PP.as('mum');
const kpop = (t, t0, x, y, fn, d = .4) => { const k = pop(t, t0, d); if (k > 0) { g.save(); g.translate(x, y); g.scale(k, k); fn(k); g.restore(); } };
function bubble(x, y, s, str, k = 1, tail = -1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.font = `1000 ${s}px NU`; const w = g.measureText(str).width + s * 1.1, h = s * 1.7;
  g.fillStyle = P.white; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2.4); g.fill();
  g.beginPath(); g.moveTo(tail * w * .2, h * .4); g.lineTo(tail * w * .34, h * .95); g.lineTo(tail * w * .02, h * .45); g.fill();
  text(str, 0, s * .36, s, P.navy, 1000, null, 0); g.restore();
}
// the countdown that runs through the film, like the comics' eight hours
function badge(t, t0, str, col = P.gold) {
  const k = pop(t, t0, .45); if (k <= 0) return; g.save(); g.translate(CX, 150); g.scale(k, k); g.font = '1000 54px NU'; const w = g.measureText(str).width + 150;
  g.fillStyle = 'rgba(12,10,44,.85)'; g.beginPath(); g.roundRect(-w / 2, -48, w, 96, 48); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
  g.save(); g.translate(-w / 2 + 52, 0); g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 24, 0, TAU); g.stroke(); g.lineCap = 'round';
  const a = t * 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); g.moveTo(0, 0); g.lineTo(0, -12); g.stroke(); g.restore();
  text(str, 30, 19, 54, col, 1000, null, 0); g.restore();
}
// a yellow comic-book caption box, for the beats that come from the comics
function comicTag(t, t0, x, y, str = 'IN THE COMICS') {
  const k = pop(t, t0, .4); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-.03); g.font = '1000 46px NU'; const w = g.measureText(str).width + 60;
  g.fillStyle = P.navy; g.fillRect(-w / 2 + 8, -36 + 8, w, 72); g.fillStyle = '#ffe14a'; g.fillRect(-w / 2, -36, w, 72); g.strokeStyle = P.navy; g.lineWidth = 5; g.strokeRect(-w / 2, -36, w, 72);
  text(str, 0, 16, 46, P.navy, 1000, null, 0); g.restore();
}

// ───────── the characters: our Earth and its twin from the other universe
// o: twin (mirrored, red glow), lava (0..1, melts into a lava ball), noFace, look, lookY, squash, glowA, mood face scale
const CONT = [[.2, -.35, .42], [.75, .15, .5], [1.3, -.1, .36], [1.85, .4, .3], [2.6, -.3, .45], [3.4, .25, .4], [4.2, -.2, .5], [5.0, .3, .35], [5.7, -.45, .3]];
function planet(x, y, r, t, mood = 'happy', o = {}) {
  const lv = o.lava || 0, tw = o.twin ? 1 : 0;
  g.save(); g.translate(x, y); if (o.squash) g.scale(1 + o.squash, 1 - o.squash); if (o.rotZ) g.rotate(o.rotZ);
  glow(0, 0, r * 1.5, lv > .5 ? '255,120,40' : tw ? P.twinGlow : '90,170,255', (o.glowA ?? .3));
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.save(); g.clip();
  g.fillStyle = P.ocean; g.fillRect(-r, -r, 2 * r, 2 * r);
  if (tw) g.scale(-1, 1);                                                    // the twin is our Earth in a mirror
  const rot = (o.rot ?? t * .25) % TAU;
  for (const [u, v, s] of CONT) {
    const a = u + rot, cx = Math.sin(a) * r, vis = Math.cos(a); if (vis < -.1) continue;
    g.fillStyle = P.land; g.beginPath(); g.ellipse(cx, v * r, r * s * .55 * Math.max(.2, vis), r * s * .36, 0, 0, TAU); g.ellipse(cx + r * s * .25 * vis, v * r + r * s * .2, r * s * .35 * Math.max(.2, vis), r * s * .25, 0, 0, TAU); g.fill();
  }
  if (tw) g.scale(-1, 1);
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(0, -r * .93, r * .45, r * .12, 0, 0, TAU); g.fill();
  if (tw) { g.fillStyle = 'rgba(255,60,90,.13)'; g.fillRect(-r, -r, 2 * r, 2 * r); }
  if (lv > 0) {                                                              // molten: orange glow eats the surface, dark crust plates drift
    g.fillStyle = `rgba(255,${lerp(150, 100, lv)},40,${lv})`; g.fillRect(-r, -r, 2 * r, 2 * r);
    const R = mulberry(17); g.fillStyle = `rgba(90,30,18,${.85 * lv})`;
    for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + R() * .4, d = r * (.6 + R() * .3), px = Math.cos(a + t * .08) * d, py = Math.sin(a + t * .08) * d * .9, s = r * (.08 + R() * .1);
      g.beginPath(); for (let k = 0; k < 7; k++) { const b = k / 7 * TAU, q = s * (.7 + R() * .5); g.lineTo(px + Math.cos(b) * q, py + Math.sin(b) * q); } g.fill(); }
    g.fillStyle = `rgba(255,230,120,${.5 * lv})`; for (let i = 0; i < 9; i++) { const a = R() * TAU, d = R() * r * .8, p = .5 + .5 * Math.sin(t * 3 + i); g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, r * .03 * p + 2, 0, TAU); g.fill(); }
  }
  g.fillStyle = 'rgba(20,30,90,.28)'; g.beginPath(); g.arc(r * .35, r * .1, r * 1.1, 0, TAU); g.arc(-r * .15, -r * .08, r * 1.02, 0, TAU, true); g.fill('evenodd');   // cel shadow
  g.restore();
  if (!o.noFace) face(r * (o.faceK || 1), mood, t, o.look || 0, tw ? 1.9 : .7, o.lookY || 0);
  g.restore();
}
// the incursion portal: a swirling red ring
function portal(x, y, r, t, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  glow(0, 0, r * 1.7, '255,60,90', .45);
  for (let i = 0; i < 5; i++) { g.save(); g.rotate(t * (1.4 + i * .3) * (i % 2 ? -1 : 1)); g.strokeStyle = ['#ff3b5c', '#ff8a3a', '#ffd23f', '#c3245a', '#ff5ab0'][i]; g.lineWidth = 12 - i; g.lineCap = 'round';
    for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(0, 0, r * (1 - i * .07), j * TAU / 3, j * TAU / 3 + 1.4); g.stroke(); } g.restore(); }
  g.restore();
}
// the night landscape. o: red (0..1 the comics' red sky), lit (0..1 brightened by the twin), star
const R0 = mulberry(5), STARS = Array.from({ length: 90 }, () => ({ x: R0() * W, y: R0() * 1150, k: R0(), r: R0(), tw: R0() * 6 }));
function land(t, o = {}) {
  const red = o.red || 0, lit = o.lit || 0;
  const mix = (a, b, k) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); };
  const top = mix(mix(P.sky0, P.red0, red), '#3a4c9a', lit), bot = mix(mix(P.sky1, P.red1, red), '#8a8fc8', lit);
  const gr = g.createLinearGradient(0, 0, 0, 1300); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const sa = (o.star ?? 1) * (1 - lit) * (1 - red * .6);
  if (sa > 0) for (const s of STARS) { const tw = .55 + .45 * Math.sin(t * 2 + s.tw); if (s.k < .13) sparkle(s.x, s.y, (8 + s.r * 12) * tw, P.spark, .9 * sa); else { g.save(); g.globalAlpha *= (.3 + .5 * s.r) * tw * sa; g.fillStyle = P.star; g.beginPath(); g.arc(s.x, s.y, 1.4 + s.r * 2.4, 0, TAU); g.fill(); g.restore(); } }
}
function hills(t, o = {}) {
  const lit = o.lit || 0, red = o.red || 0, sh = o.shake ? [Math.sin(t * 53) * o.shake * 8, 0] : [0, 0];
  g.save(); g.translate(...sh);
  const col = (a, k) => k > 0 ? `rgba(${a},${k})` : null;
  const layers = [[1240, P.hill2, 120, 230, .4], [1330, P.hill1, 30, 180, 2], [1520, '#174f34', 20, 140, 1]];
  layers.forEach(([y0, c, amp, wl, ph], i) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(0, y0); for (let x = 0; x <= W; x += 30) g.lineTo(x, y0 - (i ? Math.sin(x / wl + ph) * amp : Math.max(0, Math.sin(x / wl + ph)) * amp + Math.sin(x / 61) * 8)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    if (lit > 0) { g.fillStyle = col('190,210,255', .18 * lit); g.fill(); } if (red > 0) { g.fillStyle = col('255,60,80', .18 * red); g.fill(); }
  });
  // a little town on the far hill, windows lit
  const R = mulberry(3); for (let i = 0; i < 9; i++) { const bx = 560 + i * 46, bh = 50 + R() * 70, by = 1236 - Math.max(0, Math.sin(bx / 230 + .4)) * 120;
    g.fillStyle = '#122a22'; g.fillRect(bx, by - bh, 38, bh + 20); g.fillStyle = '#ffd36b'; for (let k = 0; k < 3; k++) if (R() > .4) g.fillRect(bx + 8 + (k % 2) * 14, by - bh + 12 + k * 16, 8, 8); }
  g.restore();
}
function bomb(x, y, s, t, k = 1) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * k, s * k);
  g.fillStyle = '#23213a'; g.beginPath(); g.arc(0, 0, 100, 0, TAU); g.fill(); g.fillStyle = '#3a3760'; g.beginPath(); g.arc(-30, -34, 34, 0, TAU); g.fill();
  g.fillStyle = '#4a4670'; g.fillRect(-30, -128, 60, 34); g.strokeStyle = '#c9a26a'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -128); g.quadraticCurveTo(40, -190, 70, -170); g.stroke();
  sparkle(74, -172, 26 + 8 * Math.sin(t * 20), P.gold); g.restore();
}
function scale_(x, y, s, str, k = 1) {                                         // a bathroom scale with a read-out
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#e8e6f4'; g.beginPath(); g.roundRect(-150, -30, 300, 60, 20); g.fill(); g.fillStyle = '#c9c5dc'; g.fillRect(-150, 14, 300, 16);
  g.fillStyle = '#1b1a33'; g.beginPath(); g.roundRect(-60, -24, 120, 40, 8); g.fill(); text(str, 0, 6, 32, '#7fffb0', 1000, null, 0, 'center', k); g.restore();
}
function asteroid(x, y, r, t, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(t * .7);
  g.fillStyle = '#8a7a8a'; g.beginPath(); for (let i = 0; i < 9; i++) { const b = i / 9 * TAU, q = r * (.8 + .2 * Math.sin(i * 2.3)); g.lineTo(Math.cos(b) * q, Math.sin(b) * q); } g.fill();
  g.fillStyle = '#6a5a6e'; g.beginPath(); g.arc(r * .25, r * .1, r * .25, 0, TAU); g.fill(); g.restore();
}

// ───────── scenes
const SC = [];
// 0 · hook: another Earth bursts out of a portal, heading for ours
SC[0] = (t) => {
  K.bg(t);
  const ko = Math.max(t > T.incursions - .1 && t < T.another - .25 ? .35 + .08 * Math.sin(t * 14) : 0, pop(t, T.another - .25, .6)), ap = ss(seg(t, T.crashing - .2, S[1] + .2));
  portal(760, 820, 210, t, ko);
  if (t > T.another - .25) planet(lerp(760, 690, ap), lerp(820, 860, ap), 170 * Math.min(1, ko), t, t > T.crashing ? 'keen' : 'happy', { twin: 1, look: -1, glowA: .4 });
  const sh = t > T.crashing ? Math.sin(t * 40) * 3 : 0;
  planet(300 + sh, 1220, 200, t, t > T.crashing - .1 ? 'scared' : t > T.another ? 'worried' : 'happy', { look: t > T.another ? 1 : .3, lookY: -.3 });
  if (t > T.crashing) arrow(620, 940, 470, 1080, P.red, 18, ss(seg(t, T.crashing, T.crashing + .3)));
  kpop(t, .15, CX, 250, () => { text('What if', 0, 0, 84); text('INCURSIONS', 0, 130, 136, P.gold, 1000, P.navy, 18); text('were real?', 0, 220, 72); }, .5);
  kpop(t, T.math - .15, CX, 1480, () => { card(0, 0, 560, 100); text('the real math', 0, 22, 58, P.cyan, 1000, null, 0); });
};
// 1 · the comics: the sky turns red, a second Earth overhead, eight hours
SC[1] = (t) => {
  const red = ss(seg(t, T.red - .2, T.red + .5)), up = eo(seg(t, T.second - .3, T.overhead + .2));
  land(t, { red });
  if (up > 0) planet(CX + 60, lerp(1250, 560, up), 175, t, 'keen', { twin: 1, look: -.3, lookY: .6, glowA: .5 });
  hills(t, { red });
  PP.bust(270, 1560, .8, t, { ...YOU, mood: up > .3 ? 'shock' : 'happy', look: .4, lookY: -1 });
  PP.bust(830, 1580, .72, t, { ...GRAN, mood: up > .3 ? 'scared' : 'happy', look: -.4, lookY: -1, arms: up > .5 ? 'cheeks' : undefined });
  comicTag(t, T.comics - .2, CX, 320);
  badge(t, T.eight - .15, '8 HOURS LEFT', P.red);
};
// 2 · to scale: it must appear ~80,000 km away, 5× closer than the Moon
SC[2] = (t) => {
  K.bg(t);
  const y = 1000, ex = 120, tx = 120 + 840 * 82.7 / 384.4, mx = 960, kd = ss(seg(t, T.k80 - .4, T.k80 + .2)), km = ss(seg(t, T.moon3 - .9, T.moon3 - .2));
  planet(ex, y, 82, t, 'worried', { look: 1 });
  planet(tx, y, 82, t, 'keen', { twin: 1, look: -1 });
  text('us', ex, y - 112, 40, P.cyan, 1000, P.navy, 8); text('twin', tx, y - 112, 40, '#ff8aa0', 1000, P.navy, 8);
  K.moon(mx, y, 30, t, 'happy', { noFace: false, look: -1 });
  const ga = ss(seg(t, T.gravity - .2, T.gravity + .3)) * (1 - kd);
  if (ga > 0) { const p = (t * 1.5) % 1; arrow(ex + 70, y - 90, ex + 70 + 40 + p * 20, y - 90, P.red, 10, ga); arrow(tx - 70, y - 90, tx - 110 - p * 20, y - 90, P.red, 10, ga); }
  if (kd > 0) { g.save(); g.globalAlpha *= kd; g.strokeStyle = P.gold; g.lineWidth = 6; g.beginPath(); g.moveTo(ex, y + 110); g.lineTo(lerp(ex, tx, kd), y + 110); g.stroke(); for (const xx of [ex, tx]) { g.beginPath(); g.moveTo(xx, y + 90); g.lineTo(xx, y + 130); g.stroke(); } g.restore();
    text('80,000 km', (ex + tx) / 2 + 30, y + 190, 66, P.gold, 1000, P.navy, 10, 'center', kd); }
  if (km > 0) { g.save(); g.globalAlpha *= km; g.strokeStyle = P.cyan; g.setLineDash([14, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(ex, y + 250); g.lineTo(lerp(ex, mx, km), y + 250); g.stroke(); g.setLineDash([]); for (const xx of [ex, mx]) { g.beginPath(); g.moveTo(xx, y + 230); g.lineTo(xx, y + 270); g.stroke(); } g.restore();
    text('384,000 km to the Moon', CX + 40, y + 330, 52, P.cyan, 1000, P.navy, 10, 'center', km); }
  text('distances to scale', 860, y - 110, 36, '#b9a8ff', 900, P.navy, 8, 'center', ss(seg(t, T.k80, T.k80 + .4)));
  if (t < T.five3 - .15) kpop(t, S[2] + .3, CX, 360, () => { card(0, 0, 860, 200); text('gravity alone', 0, 10, 86, P.white, 1000, null, 0); text('crash in exactly 8 hours', 0, 70, 46, P.gold, 900, null, 0); });
  kpop(t, T.five3 - .15, CX, 360, () => { card(0, 0, 840, 200); text('5× closer', 0, 10, 100, P.gold, 1000, null, 0); text('than the Moon', 0, 70, 46, P.white, 900, null, 0); });
  badge(t, -1, '8 HOURS LEFT', P.red);
};
// 3 · it's Earth's twin, even another you
SC[3] = (t) => {
  K.bg(t, '#120626', '#2a0f3e');
  const kb = ss(seg(t, T.you4 - .35, T.you4 + .1)), py = lerp(820, 640, kb), pr = lerp(190, 150, kb);
  g.save(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([18, 16]); g.lineWidth = 4; g.beginPath(); g.moveTo(CX, 260); g.lineTo(CX, 1560); g.stroke(); g.restore();   // the mirror line
  const sync = t > T.staring ? 'scared' : t > T.twin ? 'worried' : 'happy';
  planet(285, py, pr, t, sync, { look: 1 });
  planet(795, py, pr, t, sync, { twin: 1, look: -1 });
  kpop(t, T.oceans - .1, 285, py + pr + 70, () => text('same oceans', 0, 0, 40, P.cyan, 1000, P.navy, 8));
  kpop(t, T.cities - .1, 795, py + pr + 70, () => text('same cities', 0, 0, 40, P.cyan, 1000, P.navy, 8));
  if (kb > 0) {
    g.save(); g.globalAlpha *= kb;
    PP.bust(285, 1560 + (1 - kb) * 300, .75, t, { ...YOU, mood: t > T.staring ? 'shock' : 'think', look: 1 });
    g.save(); g.translate(795, 0); g.scale(-1, 1); PP.bust(0, 1560 + (1 - kb) * 300, .75, t, { ...YOU, mood: t > T.staring ? 'shock' : 'think', look: 1 }); g.restore();
    g.restore();
    kpop(t, T.staring - .05, 380, 1040, () => bubble(0, 0, 40, '…hi?', 1, -1)); kpop(t, T.staring + .05, 700, 1040, () => bubble(0, 0, 40, '…hi?', 1, 1));
  }
  kpop(t, T.twin - .15, CX, 340, () => { text("EARTH'S", 0, 0, 80, P.white, 1000); text('TWIN', 0, 110, 120, P.red, 1000, P.navy, 18); });
  badge(t, -1, '8 HOURS LEFT', P.red);
};
// 4 · in the sky: 18× wider than the Moon, ~1,000× brighter than a full Moon
SC[4] = (t) => {
  const lit = ss(seg(t, T.shines - .3, T.thousand + .3));
  land(t, { lit: lit * .75 });
  glow(CX, 600, 800, '255,200,220', .05 + lit * .35);
  planet(CX, 600, 190, t, 'keen', { twin: 1, look: .2, lookY: .5, glowA: .45 + lit * .3 });
  const km = ss(seg(t, T.eighteen - .4, T.eighteen));
  if (km > 0) { g.save(); g.globalAlpha *= km; K.moon(910, 560, 10.5, t, 'happy', { noFace: true }); text('our Moon', 910, 620, 36, P.cyan, 900, P.navy, 8); g.restore();
    g.save(); g.globalAlpha *= km; g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(CX - 190, 840); g.lineTo(CX + 190, 840); g.stroke(); g.restore(); }
  hills(t, { lit });
  PP.person(300, 1520, .62, t, { ...KID, mood: lit > .5 ? 'awe' : 'shock', arms: 'point', look: .5, lookY: -1 });
  PP.bust(800, 1580, .7, t, { ...MUM, mood: lit > .5 ? 'awe' : 'worried', look: -.5, lookY: -1, arms: lit > .5 ? 'mouth' : undefined });
  kpop(t, T.eighteen - .15, CX, 900, () => text('18× wider', 0, 0, 86, P.gold, 1000, P.navy, 16));
  kpop(t, T.thousand - .2, CX, 360, () => { card(0, 0, 900, 200); text('~1,000× brighter', 0, 12, 86, P.gold, 1000, null, 0); text('than a full Moon', 0, 70, 46, P.white, 900, null, 0); });
  badge(t, -1, '8 HOURS LEFT', P.red);
};
// 5 · its pull on our oceans: 8,000× the Moon's
SC[5] = (t) => {
  K.bg(t);
  planet(-90, 1000, 400, t, 'keen', { twin: 1, look: 1 });
  const ex = CX + 250, ey = 1000, er = 160, bk = ss(seg(t, T.oceans6 - .3, T.k8 + .5)), wob = Math.sin(t * 5) * 6 * bk;
  const rx = er * (1 + .4 * bk) + wob, ry = er * (1 - .05 * bk);
  if (bk > 0) { g.save(); g.fillStyle = 'rgba(110,190,255,.9)'; g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const xx = ex + sd * (er + (rx - er) * (.3 + k * .25)); g.beginPath(); g.arc(xx, ey - 40 + k * 40, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    g.restore(); }
  planet(ex, ey, er, t, t > T.beaches ? 'scared' : 'worried', { look: -1 });
  const pa = ss(seg(t, T.pull - .3, T.pull + .2)); if (pa > 0) for (const dy of [-110, 0, 110]) arrow(ex - er - 30 - (rx - er), ey + dy * .9, ex - er - 160 - (rx - er), ey + dy * .9, P.red, 14, pa);
  const kb = seg(t, T.beaches - .1, T.beaches + 1.6);                         // a deck chair and an umbrella get pulled away
  if (kb > 0) { g.save(); g.translate(lerp(ex - 60, 330, eo(kb)), lerp(ey - 230, 560, eo(kb))); g.rotate(kb * 5); K.deckchair(0, 0, .35); g.restore();
    g.save(); g.translate(lerp(ex + 40, 520, eo(kb * .9)), lerp(ey - 250, 420, eo(kb * .9))); g.rotate(-kb * 4);
    g.fillStyle = P.red; g.beginPath(); g.arc(0, 0, 70, Math.PI, TAU); g.fill(); g.fillStyle = P.white; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 70, Math.PI * 1.33, Math.PI * 1.66); g.fill(); g.strokeStyle = '#c78a4a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 90); g.stroke(); g.restore();
    kpop(t, T.beaches + .1, ex + 60, ey - er - 120, () => bubble(0, 0, 40, 'my beaches!!', 1, -1)); }
  kpop(t, T.k8 - .2, CX, 360, () => { card(0, 0, 860, 200); text('8,000×', 0, 14, 100, P.gold, 1000, null, 0); text('the Moon’s pull on our oceans', 0, 70, 40, P.white, 900, null, 0); });
  badge(t, -1, '8 HOURS LEFT', P.red);
};
// 6 · slow, then sudden: km closer each hour (from the physics model)
const CLOSE = [757, 2301, 3935, 5748, 7879, 10609, 14683, 24062];
SC[6] = (t) => {
  K.bg(t);
  const x0 = 150, x1 = 930, base = 1380, maxH = 760, bw = 70;
  const tb = i => i === 0 ? T.firsth - .3 : i === 7 ? T.lasth - .1 : lerp(T.k700 + .5, T.lasth - .5, (i - 1) / 5);
  g.save(); g.strokeStyle = 'rgba(185,168,255,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0 - 60, base); g.lineTo(x1 + 60, base); g.stroke(); g.restore();
  let shown = 0;
  CLOSE.forEach((v, i) => {
    const k = eo(seg(t, tb(i), tb(i) + .45)); if (k <= 0) return; shown = i + 1;
    const x = lerp(x0, x1, i / 7), h = Math.max(6, v / CLOSE[7] * maxH * k);
    g.fillStyle = i === 7 ? P.red : i === 0 ? P.gold : '#8a7cff'; g.beginPath(); g.roundRect(x - bw / 2, base - h, bw, h, [14, 14, 0, 0]); g.fill();
    text(`${i + 1}`, x, base + 56, 40, P.white, 1000, P.navy, 8);
    if (i === 0) kpop(t, T.k700 - .15, x + 20, base - h - 40, () => text('700 km', 0, 0, 50, P.gold, 1000, P.navy, 10));
    if (i === 7) { kpop(t, T.k24 - .15, x - 110, base - h - 30, () => text('24,000 km', 0, 0, 62, P.red, 1000, P.navy, 12)); }
  });
  text('hour', CX, base + 120, 40, '#b9a8ff', 900, P.navy, 8);
  { let hh = 0; for (let i = 0; i < 7; i++) hh += clamp((t - tb(i)) / .45);                         // model hours passed, stops at 7 (1 hour left)
    let closed = 0; for (let i = 0; i < 8; i++) closed += CLOSE[i] * clamp(hh - i); const gap = 1 - closed / 69974;
    const ey = 560, ex = 170, tx = ex + 120 + 620 * gap;
    planet(ex, ey, 55, t, gap < .3 ? 'scared' : 'worried', { look: 1 }); planet(tx, ey, 55, t, 'keen', { twin: 1, look: -1 });
    text(`${Math.round(gap * 69974 / 100) * 100 > 0 ? (Math.round(gap * 69974 / 100) * 100).toLocaleString('en-US') + ' km apart' : 'touching!'}`, CX, ey + 110, 40, P.cyan, 1000, P.navy, 8); }
  kpop(t, S[6] + .2, CX, 340, () => { card(0, 0, 860, 160); text('how much closer it gets', 0, -8, 50, P.white, 1000, null, 0); text('each hour', 0, 50, 44, P.cyan, 900, null, 0); });
  const left = Math.max(1, 8 - Math.max(0, shown - 1));
  badge(t, -1, left === 1 ? '1 HOUR LEFT' : `${left} HOURS LEFT`, P.red);
};
// 7 · five minutes left: it fills half the sky, and you get lighter
SC[7] = (t) => {
  const k2 = ss(seg(t, T.twomin - .3, T.twomin + .5)), fl = ss(seg(t, T.lighter - .3, T.lighter + .4));
  land(t, { red: 0, lit: .35 + k2 * .2 });
  const rr = lerp(900, 1300, k2), cy = lerp(780, 1020, k2) - rr + Math.sin(t * 2) * 6;
  planet(CX, cy, rr, t, 'keen', { twin: 1, glowA: .5, noFace: true });
  g.save(); g.strokeStyle = 'rgba(255,110,140,.85)'; g.lineWidth = 14; g.beginPath(); g.arc(CX, cy, rr, 0, TAU); g.stroke(); g.restore();
  g.save(); g.translate(CX, cy + rr - lerp(260, 330, k2)); face(lerp(330, 420, k2), k2 > .5 ? 'scared' : 'keen', t, 0, 1.9, 1); g.restore();
  hills(t, { lit: .5, shake: .4 + k2 });
  const float = fl * (18 + 22 * k2) + Math.sin(t * 2.4) * 6 * fl;
  scale_(CX + 170, 1520, .9, k2 > .5 ? '50%' : fl > .5 ? '83%' : '100%', 1);
  PP.person(CX + 170, 1488 - float, .7, t, { ...YOU, mood: k2 > .5 ? 'shock' : fl > .3 ? 'awe' : 'scared', arms: fl > .3 ? 'up' : 'down', lookY: -1 });
  kpop(t, T.weigh - .15, 290, 1250, () => { card(0, 0, 440, 200); text('you weigh', 0, -14, 56, P.white, 1000, null, 0); text('½ as much', 0, 60, 66, P.gold, 1000, null, 0); });
  kpop(t, T.fills - .15, CX, 330, () => text('half the sky', 0, 0, 80, P.white, 1000, P.navy, 16));
  badge(t, T.fivemin - .2, k2 > .5 ? '2 MIN LEFT' : '5 MIN LEFT', P.red);
};
// 8 · the crash: 10 km/s, more than 400 million dinosaur-killing asteroids
SC[8] = (t) => {
  const u = eio(seg(t, S[8] + .1, T.crash)), hit = seg(t, T.crash, T.crash + 1.8), fl = t > T.crash ? Math.exp(-(t - T.crash) * 2.5) : 0;
  const sh = t > T.crash ? Math.sin(t * 57) * 18 * Math.exp(-(t - T.crash) * 1.2) : 0;
  K.bg(t, '#1a0816', '#3c1424');
  g.save(); g.translate(sh, sh * .6);
  if (t < T.crash + .1) { planet(lerp(180, CX - 150, u), 980, 150, t, 'scared', { look: 1 }); planet(lerp(900, CX + 150, u), 980, 150, t, 'scared', { twin: 1, look: -1 }); }
  else { const r = 230 + hit * 50; glow(CX, 980, r * 2.4, '255,140,60', .7); planet(CX, 980, r, t, 'scared', { lava: 1, noFace: true, glowA: .6 });
    const R = mulberry(21); for (let i = 0; i < 40; i++) { const a = R() * TAU, d = (r + 40) + eo(hit) * (200 + R() * 500); g.fillStyle = i % 3 ? '#ff9a3c' : '#ffd36b'; g.beginPath(); g.arc(CX + Math.cos(a) * d, 980 + Math.sin(a) * d * .8, 6 + R() * 14, 0, TAU); g.fill(); } }
  g.restore();
  if (fl > 0) { g.fillStyle = `rgba(255,250,235,${fl})`; g.fillRect(0, 0, W, H); }
  kpop(t, T.ten - .15, CX, 360, () => { card(0, 0, 620, 150); text('10 km a second', 0, 22, 70, P.gold, 1000, null, 0); });
  if (t > T.k400 - .2) { const k = pop(t, T.k400 - .2);
    g.save(); g.translate(CX, 1380); g.scale(k, k); card(0, 0, 900, 220); asteroid(-330, -10, 50, t); text('×400,000,000+', 40, 0, 74, P.red, 1000, null, 0); text('dinosaur-killing asteroids', 40, 62, 42, P.white, 900, null, 0); g.restore(); }
};
// 9 · melted: one glowing ball of lava, twice as heavy as Earth
SC[9] = (t) => {
  K.bg(t, '#1a0816', '#3c1424');
  const k = ss(seg(t, S[9], T.melt + .4)), r = 260;
  glow(CX, 980, 700, '255,120,40', .35);
  planet(CX, 980, r, t, 'sad', { lava: .7 + .3 * k, glowA: .6, look: Math.sin(t * .8) * .5 });
  for (let i = 0; i < 18; i++) { const p = (t * .4 + i / 18) % 1, x = CX + Math.sin(i * 2.1) * 300; g.fillStyle = `rgba(255,${150 + i * 4},60,${.6 * Math.sin(p * Math.PI)})`; g.beginPath(); g.arc(x, 980 - r - p * 300, 5 + (i % 4) * 3, 0, TAU); g.fill(); }
  const kd = ss(seg(t, T.twice - .4, T.twice + .1));
  if (kd > 0) { g.save(); g.globalAlpha *= kd; g.strokeStyle = P.cyan; g.lineWidth = 5; g.setLineDash([14, 12]); g.beginPath(); g.arc(CX, 980, r / 1.26, 0, TAU); g.stroke(); g.restore();
    text('dashed: one Earth', CX, 980 + r + 60, 40, P.cyan, 900, P.navy, 8, 'center', kd); }
  kpop(t, T.melt - .15, CX, 360, () => { card(0, 0, 900, 200); text('melts both planets', 0, 4, 76, P.lava1, 1000, null, 0); text('several times over', 0, 64, 44, P.white, 900, null, 0); });
  kpop(t, T.twice - .1, CX, 1420, () => { card(0, 0, 760, 120); text('2× the mass of Earth', 0, 20, 58, P.gold, 1000, null, 0); });
};
// 10 · it's happened before: Theia hit the young Earth, the leftovers became the Moon
SC[10] = (t) => {
  K.bg(t);
  const ex = CX + 110, ey = 1000, er = 230, ki = eio(seg(t, T.four - .3, T.hit)), hit = seg(t, T.hit, T.hit + 1.5), lf = ss(seg(t, T.leftovers - .3, T.moon11 + .3));
  // the young Earth: hot, orange, no oceans yet
  g.save(); g.translate(ex, ey); glow(0, 0, er * 1.5, '255,150,80', .3); g.fillStyle = P.young; g.beginPath(); g.arc(0, 0, er, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.arc(0, 0, er, 0, TAU); g.clip(); const R = mulberry(8); g.fillStyle = P.youngD; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc((R() - .5) * er * 1.6, (R() - .5) * er * 1.6, er * (.08 + R() * .12), 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(60,20,30,.3)'; g.beginPath(); g.arc(er * .35, er * .1, er * 1.1, 0, TAU); g.arc(-er * .15, -er * .08, er * 1.02, 0, TAU, true); g.fill('evenodd'); g.restore();
  face(er, hit > 0 && hit < 1 ? 'scared' : lf > .5 ? 'love' : t > T.mars ? 'worried' : 'happy', t, -.6, .7); g.restore();
  if (t < T.hit) { const tx = lerp(-150, ex - er - 60, ki), ty = lerp(420, ey - 160, ki); g.save(); g.translate(tx, ty); glow(0, 0, 160, '255,120,100', .25); g.fillStyle = P.theia; g.beginPath(); g.arc(0, 0, 118, 0, TAU); g.fill(); g.fillStyle = P.theiaD; g.beginPath(); g.arc(30, 20, 30, 0, TAU); g.arc(-40, -30, 20, 0, TAU); g.fill(); face(118, 'scared', t, 1, 2.2); g.restore();
    if (t > T.mars - .1) kpop(t, T.mars - .1, tx + 60, ty - 160, () => text('Mars-sized planet', 0, 0, 42, P.theia, 1000, P.navy, 10)); }
  if (hit > 0) { const fl = Math.exp(-(t - T.hit) * 4); if (fl > .02) { g.fillStyle = `rgba(255,240,220,${fl * .8})`; g.fillRect(0, 0, W, H); }
    // the debris ring, then it clumps into the Moon
    const R2 = mulberry(12); for (let i = 0; i < 60; i++) { const a = R2() * TAU + t * (.6 + R2() * .3), d = er + 60 + R2() * 120 * eo(hit);
      const px = ex + Math.cos(a) * d * (1 - lf * .0), py = ey + Math.sin(a) * d * .35; const mx = ex + Math.cos(t * .6) * (er + 170), my = ey + Math.sin(t * .6) * (er + 170) * .35;
      g.fillStyle = '#c9b4a8'; g.globalAlpha = 1 - lf; g.beginPath(); g.arc(lerp(px, mx, lf), lerp(py, my, lf), 4 + (i % 4) * 2, 0, TAU); g.fill(); g.globalAlpha = 1; }
    if (lf > 0) { const mx = ex + Math.cos(t * .6) * (er + 170), my = ey + Math.sin(t * .6) * (er + 170) * .35; K.moon(mx, my, 72 * lf, t, 'happy', { look: -1 }); } }
  kpop(t, T.moon11 - .1, CX, 1430, () => text('= our Moon', 0, 0, 80, P.cyan, 1000, P.navy, 14));
  badge(t, T.four - .2, '4.5 BILLION YEARS AGO', P.gold);
  kpop(t, S[10] + .2, CX, 330, () => text('it happened before', 0, 0, 70, P.white, 1000, P.navy, 14));
};
// 11 · the comics' way out: destroy the other Earth first. A million billion of the biggest bomb
SC[11] = (t) => {
  K.bg(t);
  const kb = pop(t, T.destroy - .1);
  planet(270, 1060, 160, t, t > T.destroy ? 'annoyed' : 'worried', { look: 1, lookY: -.4 });
  planet(830, 780, 150, t, t > T.destroy ? 'scared' : 'keen', { twin: 1, look: -1, lookY: .4 });
  if (kb > 0) { bomb(560, 900, .9, t, kb); arrow(640, 860, 720, 820, P.red, 12, kb); }
  comicTag(t, T.comics12 - .2, CX, 320);
  if (t > T.takes - .2) { const k = pop(t, T.takes - .2); g.save(); g.translate(CX, 1380); g.scale(k, k); card(0, 0, 980, 280);
    text('the biggest bomb ever:', 0, -60, 48, P.white, 900, null, 0); text('Tsar Bomba, 50 megatons', 0, 0, 58, P.cyan, 1000, null, 0);
    if (t > T.million - .2) { const k2 = pop(t, T.million - .2); g.save(); g.scale(k2, k2); text('× 1,000,000,000,000,000', 0, 92, 66, P.gold, 1000, null, 0); g.restore(); } g.restore(); }
};
// 12 · the question: would you press it?
SC[12] = (t) => {
  K.bg(t, '#120626', '#2a0f3e');
  const pr = t > T.destroy13 ? 1 + .04 * Math.sin(t * 9) : 1;
  planet(280, 880, 170, t, 'worried', { look: .6, lookY: .5 });
  planet(800, 880, 170, t, 'worried', { twin: 1, look: -.6, lookY: .5 });
  text('our Earth', 280, 1110, 40, P.cyan, 1000, P.navy, 8); text('the other Earth', 800, 1110, 40, '#ff8aa0', 1000, P.navy, 8);
  // the big red button
  g.save(); g.translate(CX, 1320); g.scale(pr, pr); g.fillStyle = '#3a3760'; g.beginPath(); g.ellipse(0, 40, 170, 50, 0, 0, TAU); g.fill(); g.fillStyle = '#b8102e'; g.beginPath(); g.ellipse(0, 18, 130, 40, 0, 0, TAU); g.fill();
  g.fillStyle = P.red; g.beginPath(); g.ellipse(0, 0, 130, 40, 0, 0, TAU); g.fill(); g.restore();
  text('DESTROY', CX, 1440, 52, P.red, 1000, P.navy, 12, 'center', ss(seg(t, T.destroy13 - .3, T.destroy13)));
  badge(t, T.eight13 - .2, '8 HOURS LEFT', P.red);
  if (t < T.would - .15) kpop(t, T.survives - .2, CX, 380, () => { text('only one', 0, 0, 84, P.white, 1000); text('survives', 0, 110, 110, P.red, 1000, P.navy, 16); });
  kpop(t, T.would - .15, CX, 360, () => { text('would YOU', 0, 0, 90, P.white, 1000); text('press it?', 0, 110, 110, P.gold, 1000); });
  kpop(t, T.save + .8, CX, 1560, () => text('tell me in the comments ↓', 0, 0, 46, P.cyan, 1000, P.navy, 10));
};
const SCENE_FOR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// ───────── captions: word-pops, key words in gold (lower middle, above the Shorts UI)
const KEY = new Set(['marvels', 'incursions', 'another', 'earth', 'crashing', 'math', 'red', 'second', 'eight', 'hours', 'gravity', '80000', 'five', 'closer', 'moon', 'twin', 'you',
  '18', 'wider', 'night', '1000', 'brighter', 'pull', '8000', 'barely', '700', '24000', 'half', 'sky', 'lighter', 'crash', '10', '400', 'million', 'dinosaurkilling', 'melt', 'lava', 'twice', 'heavy',
  'happened', '45', 'billion', 'mars', 'hit', 'destroy', 'biggest', 'bomb', 'survives', 'yous', 'save']);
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
  rows.forEach((row, ri) => { const tot = row.reduce((p, w) => p + w.wd, 0); let x = CX - tot / 2; const y = 1680 + ri * 88;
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
    land(t, { red: 1 });
    planet(CX + 40, 1000, 330, t, 'keen', { twin: 1, look: -.2, lookY: .7, glowA: .55 });
    hills(t, { red: 1 });
    PP.bust(CX - 220, 1700, 1.05, t, { ...YOU, mood: 'shock', look: .5, lookY: -1 });
    badge(t, -1, '8 HOURS LEFT', P.red);
    text('WHAT IF', CX, 380, 110, P.white, 1000, P.navy, 18); text('INCURSIONS', CX, 540, 150, P.gold, 1000, P.navy, 24); text('WERE REAL?', CX, 680, 120, P.white, 1000, P.navy, 18);
  } else {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, 608); g.clip(); K.bg(t, '#1a0816', '#3c1424');
    planet(140, 340, 125, t, 'scared', { look: 1 }); planet(390, 300, 125, t, 'keen', { twin: 1, look: -1 });
    arrow(215, 130, 255, 130, P.red, 10); arrow(320, 130, 280, 130, P.red, 10);
    text('WHAT IF', 790, 200, 68, P.white, 1000, P.navy, 12); text('INCURSIONS', 790, 310, 74, P.gold, 1000, P.navy, 14); text('WERE REAL?', 790, 410, 64, P.white, 1000, P.navy, 12);
    g.restore();
  }
}
const QS = new URLSearchParams(location.search);
if (QS.get('thumb')) window.render = () => thumb(QS.get('thumb'));
window.render(+(QS.get('t') ?? 1.5));
window.READY = true;
