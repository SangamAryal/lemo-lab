"""Score for "What If an Incursion Happened for Real?": the Moon-breakup score kit (original, synthesized), re-sectioned for this film."""
import os, sys, json, numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, limit
HERE = os.path.dirname(os.path.abspath(__file__))
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']
T = {e['name']: e['t'] for e in ev['ev'] if e['type'] == 'cue'}; VO = {e['id']: e['t'] for e in ev['ev'] if e['type'] == 'vo'}
SCN = [e['t'] for e in ev['ev'] if e['type'] == 'scene']
rng = np.random.default_rng(6); NS = int((DUR + 3) * SR); out = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(x, t, g=1., pan=0.):
    if 0 <= t < DUR + 2: add(out, np.asarray(x, np.float32), t, g, pan)
def pad(ms, d, v=.3, bright=1800, att=1.0, rel=1.4):
    t = tt(d); x = np.zeros(len(t))
    for m in ms:
        for det in (-.07, .06):
            ph = 2 * np.pi * hz(m) * 2 ** (det / 12) * t + rng.uniform(0, 6); x += sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 7))
    return lp(x, bright) * np.minimum(1, t / att) * np.minimum(1, (d - t) / rel) * v * .07
def pluck(m, v=.4, d=.6, b=3800):
    f = hz(m); t = tt(d); x = sum(np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (3 + k * 2)) for k in range(1, 7)); return lp(x * np.minimum(1, t / .002), b) * v * .4
def bell(m, v=.4): t = tt(2.4); return sum(np.sin(2 * np.pi * hz(m) * r * t) * np.exp(-t / tau) * a for r, tau, a in [(1, 1.3, 1), (2.0, .5, .2), (3.01, .3, .12), (5.4, .12, .08)]) * v * .26
def bass(m, d, v=.5): t = tt(d); x = np.sin(2 * np.pi * hz(m) * t) + .35 * np.sin(4 * np.pi * hz(m) * t); return x * np.minimum(1, t / .02) * np.exp(-t / 1.4) * np.minimum(1, (d - t) / .1) * v * .5
def kick(v=.5): t = tt(.35); return np.sin(2 * np.pi * (50 + 90 * np.exp(-t / .03)) * t) * np.exp(-t / .12) * v
def shaker(v=.2): t = tt(.06); return bp(rng.standard_normal(len(t)), 4000, 10000) * np.exp(-t / .02) * v
def every(a, b, s):
    t = a
    while t < b - 1e-6: yield t; t += s
B = .5                                     # 120 bpm
CH = {'Bb': [58, 62, 65, 70], 'Gm': [55, 58, 62, 67], 'Eb': [51, 58, 63, 67], 'F': [53, 57, 60, 65], 'Cm': [48, 55, 60, 63], 'Dm': [50, 57, 62, 65]}
ROOT = {'Bb': 34, 'Gm': 31, 'Eb': 39, 'F': 29, 'Cm': 36, 'Dm': 38}
def section(t0, t1, prog, arp=True, drums=False, v=1., bright=2200):
    bar = 4 * B; k = 0
    for t in every(t0, t1, bar):
        c = prog[k % len(prog)]; d = min(bar + .4, t1 - t + .4)
        put(pad(CH[c], d, .3 * v, bright, .4, .5), t, 1, 0); put(bass(ROOT[c], min(bar, t1 - t), .5 * v), t)
        if arp:
            notes = CH[c] + [CH[c][1] + 12]
            for i, tq in enumerate(every(t, min(t + bar, t1), B / 2)): put(pluck(notes[[0, 2, 1, 3, 4, 3, 1, 2][i % 8]] + 12, .3 * v), tq, 1, (-1) ** i * .3)
        if drums:
            for i, tq in enumerate(every(t, min(t + bar, t1), B)): put(kick(.35 * v), tq) if i % 2 == 0 else None; put(shaker(.12 * v), tq + B / 2, 1, .3)
        k += 1
s = [0] + SCN + [DUR]
# 0 · the hook: bright and curious, a bell when the twin bursts out
section(.3, s[1], ['Bb', 'Gm', 'Eb', 'F'], arp=True, v=.85)
put(bell(82, .5), T['another'], 1, .2); put(bell(86, .4), T['math'], 1, -.2)
# 1 · the comics: dark, the sky turns red
section(s[1], s[2], ['Gm', 'Eb', 'Cm', 'Dm'], arp=False, v=.9, bright=1600)
put(bell(70, .5), T['red'], 1, 0); put(bell(67, .45), T['second'], 1, .2)
# 2-3 · the real numbers, the twin: light pulse
section(s[2], s[4], ['Bb', 'F', 'Gm', 'Eb'], arp=True, v=.85)
put(bell(84, .4), T['k80'], 1, .2); put(bell(89, .4), T['five3'], 1, -.2); put(bell(82, .35), T['twin'], 1, .3)
# 4 · the bright night: wide and shimmering
section(s[4], s[5], ['Eb', 'F', 'Bb', 'Bb'], arp=True, v=.9, bright=2800)
for i, t in enumerate(every(T['shines'] - .2, s[5], B / 2)): put(bell([82, 86, 89, 94][i % 4], .18), t, 1, (-1) ** i * .3)
# 5 · tides: tense
section(s[5], s[6], ['Gm', 'Eb', 'Cm', 'Dm'], arp=True, v=.85, bright=1800)
# 6-7 · slow, then sudden: the beat comes in and drives to the crash
section(s[6], s[7], ['Gm', 'Eb', 'Cm', 'Dm'], arp=True, drums=True, v=.85, bright=2000)
section(s[7], s[8] - .3, ['Cm', 'Dm', 'Eb', 'F'], arp=True, drums=True, v=1., bright=2600)
# 8 · the crash: everything stops, then the impact (sfx) and a low drone
put(pad([43, 50, 55], s[9] - T['crash'] + .5, .45, 900, .3, 1.2), T['crash'])
# 9 · lava: slow and low
section(s[9], s[10], ['Cm', 'Gm', 'Eb', 'Dm'], arp=False, v=.8, bright=1500)
# 10 · it happened before: warm, wonder
section(s[10], s[11], ['Bb', 'Eb', 'F', 'Bb'], arp=True, v=.85, bright=2400)
put(bell(89, .45), T['moon11'], 1, .3)
# 11 · the comics' way out: tense again
section(s[11], s[12], ['Gm', 'Eb', 'Cm', 'Dm'], arp=True, v=.85, bright=1800)
# 12 · the question: open, resolves at the very end
section(s[12], DUR - 1.5, ['Eb', 'F', 'Gm', 'F'], arp=True, v=.85, bright=2400)
put(pad(CH['Gm'] + [74], 3.2, .4, 3000, .2, 2.5), DUR - 3.3); put(bell(79, .5), DUR - 3.3)
out = hp(out.T, 35).T.astype(np.float32); out = np.stack([limit(out[:, c], .9) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'music'), exist_ok=True); sf.write(os.path.join(HERE, 'music/score.wav'), out[:int(DUR * SR)], SR)
print('score', DUR, 'peak', float(np.abs(out).max()))
