"""Score for "What If Jupiter Moved In Next Door?": the Moon-breakup score kit (original, synthesized), re-sectioned for this film."""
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
# 0 · the breakup → Jupiter moves in: gentle pad, bells
section(.3, s[1], ['Bb', 'Gm', 'Eb', 'F'], arp=False, v=.9)
for i, t in enumerate(every(.6, s[1], B * 2)): put(bell([77, 74, 70, 72][i % 4], .3), t, 1, (-1) ** i * .3)
put(bell(82, .5), T['jupiter'], 1, .2)
# 1-2 · we'd be its moon, moon number 96: light pulse
section(s[1], s[3], ['Bb', 'F', 'Gm', 'Eb'], arp=True, v=.85)
put(bell(82, .45), T['three'], 1, .2); put(bell(86, .4), T['wed'], 1, -.2); put(bell(84, .35), T['ninety'], 1, -.3); put(bell(89, .4), T['more'], 1, .3)
# 3 · the sky: wide and warm
section(s[3], s[4], ['Eb', 'Bb', 'F', 'Gm'], arp=False, v=.9, bright=2600)
put(bell(86, .4), T['forty'], 1, .2)
# 4-5 · the fast month and the eclipse: steady beat
section(s[4], s[6], ['Eb', 'F', 'Gm', 'F'], arp=True, drums=True, v=.9)
# 6-7 · tides and Io: tense
section(s[6], s[8], ['Gm', 'Eb', 'Cm', 'Dm'], arp=True, v=.85, bright=1800)
# 8 · the hug: sweet, then it erupts
section(s[8], s[9], ['Bb', 'Eb', 'Cm', 'Dm'], arp=False, v=.9, bright=2600)
put(bell(74, .5), T['erupt'], 1, 0); put(bell(70, .4), T['erupt'] + .35, 1, 0)
# 9 · locked: curious
section(s[9], s[10], ['Gm', 'Eb', 'Bb', 'F'], arp=True, v=.8, bright=2000)
# 10 · the bright night: big and shimmering
section(s[10], s[11], ['Eb', 'F', 'Bb', 'Bb'], arp=True, v=.95, bright=2800)
for i, t in enumerate(every(T['thousands'] - .2, s[11], B / 2)): put(bell([82, 86, 89, 94][i % 4], .2), t, 1, (-1) ** i * .3)
# 11 · the real Jupiter: relief
section(s[11], s[12], ['Bb', 'Eb', 'F', 'Bb'], arp=False, v=.85, bright=2200)
put(bell(89, .4), T['dot'], 1, .3)
# 12 · the question: open, resolves at the very end
section(s[12], DUR - 1.5, ['Eb', 'F', 'Gm', 'F'], arp=True, v=.85, bright=2400)
put(pad(CH['Bb'] + [74], 3.2, .4, 3000, .2, 2.5), DUR - 3.3); put(bell(82, .5), DUR - 3.3)
out = hp(out.T, 35).T.astype(np.float32); out = np.stack([limit(out[:, c], .9) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'music'), exist_ok=True); sf.write(os.path.join(HERE, 'music/score.wav'), out[:int(DUR * SR)], SR)
print('score', DUR, 'peak', float(np.abs(out).max()))
