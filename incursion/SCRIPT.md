# What If an Incursion Happened for Real? — script (as built, 104.5 s)

**Idea (Sangam, 2026-12-21):** Marvel's Incursions, from Jonathan Hickman's *New Avengers* (2013–15) and *Secret Wars* (2015), and now *Avengers: Doomsday* (Dec 2026). Two Earths from neighbouring universes drift into the same spot; the sky turns red, the other Earth appears overhead, and there are eight hours before they touch. If one Earth is destroyed first, both universes survive; if not, both are lost. Sangam asked for the research and every calculation to be done before the script.

**Format:** the Moon-breakup format (the channel's best performer), as in *Jupiter Next Door* and *Never Slept*:
- the same narrator: Kokoro-82M **bm_george** (en-gb), per-line speed 1.04–1.1 (`voice_kokoro.py`);
- the same flat-vector kit: cute faced planets (our Earth, and its twin: mirrored continents, red glow), people reacting, cel shading, word-pop captions with key words in gold;
- the satire: Earth meets its own twin, and it's coming in too fast. A countdown badge runs through the film (8 HOURS LEFT → 1 HOUR → 5 MIN → 2 MIN → 0);
- comics beats are marked with a yellow **IN THE COMICS** box, so viewers can tell the fiction from the physics. Every number on screen comes from the model below. Plain words throughout; no aliens; it ends on a moral question.

| # | Line (narration) | On screen | Type |
|---|---|---|---|
| 1 | What if Marvel's Incursions were real? Another Earth, crashing into ours. Let's run the real math. | Title **What if INCURSIONS were real?**; a red portal opens and a second Earth pops out, heading for ours; chip **the real math** | hook |
| 2 | In the comics, the sky turns red, a second Earth appears overhead, and you get eight hours before they touch. | IN THE COMICS; night landscape, the sky goes red, the twin rises overhead; you and a gran react; badge **8 HOURS LEFT** | show |
| 3 | For gravity to crash them in exactly eight hours, the other Earth must appear about eighty thousand kilometres away. Five times closer than the Moon. | Card **gravity alone / crash in exactly 8 hours**; to-scale line: us, twin at **80,000 km**, Moon at **384,000 km**; **5× closer than the Moon** | reward |
| 4 | And it's Earth's twin. Same oceans, same cities. Even another you, staring back. | Mirror split: two identical Earths make the same faces; **EARTH'S TWIN**; two identical "you"s: "…hi?" "…hi?" | joke |
| 5 | Right away, it looks eighteen times wider than the Moon. And at night, it shines about a thousand times brighter than a full Moon. | The twin in the night sky, a dot-sized "our Moon" for scale, **18× wider**; the sky lights up; **~1,000× brighter than a full Moon** | show → reward |
| 6 | Its pull on our oceans? Over eight thousand times the Moon's. Beaches are not having a good day. | Pull arrows, the ocean bulges toward the twin; **8,000× the Moon's pull on our oceans**; a deck chair and umbrella fly off: "my beaches!!" | reward + joke |
| 7 | At first, it barely moves. In the first hour, it gets just seven hundred kilometres closer. In the last hour? Twenty-four thousand. | Bar chart "how much closer it gets each hour", hours 1–8, **700 km** → **24,000 km**; badge counts 8 → 1 HOUR LEFT | show → reward |
| 8 | Five minutes left, and it fills half the sky. You'd even feel lighter. Two minutes out, you'd weigh half your normal weight. | **5 MIN LEFT**; the twin's face fills the top of the sky; you float on a bathroom scale 100% → 83% → 50%; **you weigh ½ as much** | show → reward |
| 9 | Then, the crash. Ten kilometres a second. That's more than four hundred million dinosaur-killing asteroids, all at once. | The two Earths collide, white flash, shake; **10 km a second**; **×400,000,000+ dinosaur-killing asteroids** | reward |
| 10 | Enough heat to melt both planets several times over. Just one glowing ball of lava, twice as heavy as Earth. | A sad lava planet; **melts both planets several times over**; dashed circle "one Earth"; **2× the mass of Earth** | consequence |
| 11 | Scientists think it's happened before. Four and a half billion years ago, a planet the size of Mars hit the young Earth. The leftovers became our Moon. | **4.5 BILLION YEARS AGO**; a Mars-sized planet hits the young orange Earth; the debris ring clumps into the Moon: **= our Moon** | real science |
| 12 | In the comics, the only way out is to destroy the other Earth first. That takes about a million billion of the biggest bomb ever built. | IN THE COMICS; our Earth aims a bomb at the twin; card **Tsar Bomba, 50 megatons × 1,000,000,000,000,000** | reward |
| 13 | So, eight hours. Two Earths. Only one survives. Would you destroy the other Earth, full of other yous, to save this one? | Both Earths look at a big red **DESTROY** button; **8 HOURS LEFT**; **would YOU press it?**; "tell me in the comments ↓" | question ending |

**Length:** 273 words, 95.7 s of speech, 104.5 s with gaps. Whisper's spellings were fixed in `voices/words.json` (kilometres, Moon, Marvel's, Incursions, "yous" heard as "ewes", Its/It's, punctuation, "dinosaur-killing" joined).

## The model (all numbers on screen)

Two Earth-mass bodies (M = 5.972×10²⁴ kg, R = 6,371 km each) start at rest and fall together under Newtonian gravity alone, integrated in 0.1–1 s steps until the surfaces touch (centres 2R apart). Nothing else (spin, orbits, the Moon, tidal break-up) is included. The working is reproducible from the numbers below.

| Claim | Working / source | Hedge |
|---|---|---|
| Comics: sky turns red, a second Earth overhead, 8 hours until they touch; destroy one Earth or both universes die | Incursions created by Jonathan Hickman, *New Avengers* #1 (2013) ("this incursion will last for exactly 8 hours, at which point either both Earths are destroyed with their respective universes, or only one Earth is destroyed"; Comic Vine, *Universal Incursion*); Nerdist, *What Are Multiverse Incursions*; red skies at the incursion point (Marvel *Incursions* one-shot previews, ICv2 2026; Ranker). *Avengers: Doomsday* (Dec 2026) builds on them (Wikipedia; TheWrap) | "In the comics" box on screen; some summaries say six hours, the 8-hour figure is the common one |
| It must appear ~80,000 km away for gravity to close the gap in exactly 8 h | Binary search on the start distance: 82,716 km centre to centre (69,974 km surface to surface) → contact after 8.00 h | "about eighty thousand" |
| Five times closer than the Moon | 384,400 / 82,716 = 4.65 | "five times" (rounded) |
| Looks 18× wider than the Moon at the start | Seen from the near side: 2·asin(R / (d − R)) = 9.6°, vs the Moon's 0.52° → 18.5× | "eighteen times" |
| ~1,000× brighter than a full Moon at night | A full Earth seen from the Moon is ~43× brighter than the full Moon (Ethan Siegel, *Starts With a Bang*; Earth phase article: 40–55×). Scaled by distance²: 43 × (384,400 / 82,716)² ≈ 930× | "about a thousand"; full phase only |
| Its pull on our oceans is over 8,000× the Moon's | Tidal force ∝ mass / distance³: 81.3 × (384,400 / 82,716)³ = 8,160× | "over eight thousand"; the joke ("beaches") is not a claim about tide height, which depends on how oceans respond in hours |
| First hour: ~700 km closer; last hour: ~24,000 km | Gap closed per hour: 757, 2,301, 3,935, 5,748, 7,879, 10,609, 14,683, 24,062 km (bar chart uses these) | "just seven hundred" (757) |
| Five minutes left: it fills half the sky | 5 min before contact the gap is 2,894 km; from the facing side it spans 87° ≈ half of the 180° from horizon to horizon | "half" |
| You'd feel lighter; two minutes out, half your weight | On the side facing it, felt weight = g − (pull of the twin on you − pull of the twin on Earth as a whole) = g − [GM/(d−R)² − GM/d²]: 83% at 10 min, 69% at 5 min, 50% at 2 min, 25% at contact | ideal rigid spheres |
| Crash at ~10 km/s | Relative speed at contact 10.3 km/s (each Earth ~5.1 km/s) | "ten" |
| More than 400 million dinosaur-killing asteroids | Kinetic energy ½·(M/2)·v² = 1.58×10³² J. Chicxulub ≈ 4×10²³ J (100 teratons TNT; Wikipedia) → 3.8×10⁸; the 2022 *Nat Rev Earth Environ* review gives ~10²³ J → 1.6×10⁹. "More than 400 million" covers both | "more than" |
| Enough heat to melt both planets several times over | Melting both: 2M × (1,000 J/kg·K × ~1,500 K + 4×10⁵ J/kg latent heat) ≈ 2.3×10³¹ J → 1.58×10³² J is ~7×. Earth's gravitational binding energy is ~2.5×10³² J, so the energy is close to, but under, what it takes to blow them apart: they merge | "several times" (order-of-magnitude estimate) |
| One ball of lava, twice as heavy as Earth | Merged mass 2M (radius ≈ 2^⅓ ≈ 1.26× at the same density; the dashed circle on screen) | — |
| It's happened before: a Mars-sized planet hit the young Earth 4.5 billion years ago, the leftovers became the Moon | The giant-impact hypothesis (Theia), the leading explanation for the Moon's origin (NASA Science, *Moon formation*; Canup & Asphaug 2001, *Nature* 412:708) | "Scientists think" |
| A million billion of the biggest bomb ever built | Binding energy ~2.49×10³² J / Tsar Bomba 50 Mt = 2.09×10¹⁷ J → 1.19×10¹⁵ | "about"; on screen 1,000,000,000,000,000 |

## Build

`sh build.sh` (add `--vo` to remake the voice with Kokoro; set `KOKORO` to the folder with `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases, `pip install kokoro-onnx faster-whisper soundfile soxr`). After `--vo`, fix whisper's spellings in `voices/words.json` (see above). In the cloud, `LIB=$PWD/../tools/cloud-engine`. Thumbnails come from `index.html?thumb=v` and `?thumb=h`. The physics model is `physics.py` (prints every number in the table).
