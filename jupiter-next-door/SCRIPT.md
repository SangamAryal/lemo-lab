# What If Jupiter Moved In Next Door? — script (as built, 88.8 s)

**Format:** the Moon-breakup format (the channel's best performer, 2.7k views against ~1.5k for the rest, per Sangam on 2026-11-28), same as *Mars Has a Clingy Moon*:
- the same narrator: Kokoro-82M **bm_george** (en-gb), per-line speed 1.02–1.1 (`voice_kokoro.py`);
- the same flat-vector kit: planets and moons as cute characters with faces and moods, cel shading, sparkle stars, word-pop captions with key words in gold;
- the same satire: space as a relationship drama. Our Moon is leaving us; Jupiter moves into its spot as the huge, clingy new neighbour.

**Reading of "next door":** Jupiter takes the Moon's place, 384,400 km from Earth. That keeps the sequel to the Moon breakup, and every consequence (who orbits whom, sky size, tides, eclipses, Io) can be worked out from real numbers. No aliens; it ends on the real Jupiter plus a question.

| # | Line (narration) | On screen | Type |
|---|---|---|---|
| 1 | Our Moon is slowly breaking up with us. So what if Jupiter moved in, right next door? | Earth sad, the Moon drifts off with a suitcase; Jupiter slides in with boxes (**MY STUFF**, **MOONS**), "hi neighbour!"; title **What if JUPITER moved in next door?** | hook |
| 2 | Bad news. Jupiter is over three hundred times heavier than Earth. So it wouldn't be our moon. We'd be its moon. | Card **318× heavier than Earth**; Earth starts orbiting Jupiter, card flips to **we'd be ITS MOON** | show → reward |
| 3 | Jupiter already has about ninety-five moons. Now it has one more. Us. | 95 little moons fill in around Jupiter, counter **95 → 96**, Earth joins the swarm, annoyed: "us" | joke → reward |
| 4 | And it hogs the whole sky. Forty times wider than our Moon. That's two fists, held at arm's length. | Night landscape, Jupiter rises and fills the sky; a dot-sized "our Moon" for scale; **40× wider**; two fists rise and just cover it | show → reward |
| 5 | We'd whip around it so fast, a month would last a day and a half. | Earth whips round Jupiter with a speed trail; card **1 month = 1.5 days** | show → reward |
| 6 | And every lap, we'd fall into its shadow. A two-hour solar eclipse, every day and a half. | Sun, Jupiter and its shadow band; Earth slides through and goes dark (only its eyes show); **2-hour eclipse / every 1.5 days** | show → reward |
| 7 | Then, the tides. Jupiter would pull on us twenty-five thousand times harder than the Moon. The oceans could pile up kilometres high. | Pull arrows towards Jupiter, **25,000× the Moon's tidal pull**; the ocean stretches into a bulge, **kilometres high** | show → reward |
| 8 | And it squeezes rock too. Its moon Io orbits just a bit further out. Jupiter squeezes it so hard, it's the most volcanic world in the solar system. | Io squashing in and out, plumes erupting; card **Io: 422,000 km / our new spot: 384,000 km**; **MOST VOLCANIC** | how we know |
| 9 | Basically, Jupiter would hug us until we erupt. | Jupiter (heart eyes) wraps its arms round Earth: "help" → "too tight!!", lava plumes, heart breaks; **until we ERUPT** | punchline |
| 10 | Eventually, it would lock one side of Earth to face it, forever. Half the planet sees Jupiter all the time. The other half never sees it at all. | A padlock on Earth's orbit, near half tinted gold, far half dark; **one half: Jupiter 24/7 / other half: never** | show → reward |
| 11 | And on that side, a full Jupiter would shine thousands of times brighter than a full Moon. Goodbye, stars. | The landscape lights up under a full Jupiter, the stars fade; a telescope: "where did the stars go?"; **1,000s× brighter than a full Moon** | reward + joke |
| 12 | Luckily, the real Jupiter keeps about six hundred million kilometres away. From here, it's just a bright dot. | Earth and Moon relieved; a dashed line to a twinkling dot, **~600 million km**; **just a bright dot** | real science |
| 13 | So would you trade our little Moon, for a sky full of Jupiter? | Two cards: Earth + little Moon / Earth under a sky-filling Jupiter; **would you trade?** | question ending |

**Length:** 237 words, 81 s of speech, 88.8 s with gaps (lines 0.28 s apart, longer around the punchlines). "Io" is voiced from the spelling "Eye-oh" (`say` in lines.json) so Kokoro pronounces it right.

## Fact table

Constants: Jupiter mass 1.898 × 10²⁷ kg, equatorial radius 71,492 km (mean 69,911 km), geometric albedo 0.538; Earth mass 5.972 × 10²⁴ kg; Moon mass 7.342 × 10²² kg, mean distance 384,400 km, geometric albedo 0.12, angular size ~0.52° (NASA Goddard planetary fact sheets).

| Claim | Source / working | Hedge / note |
|---|---|---|
| Our Moon is drifting away (callback) | NASA: about 3.8 cm a year (see `moon-breakup/FACTS.md`) | "slowly" |
| Jupiter is over 300× heavier than Earth (318× on screen) | 1.898e27 / 5.972e24 = 317.8 (NASA Jupiter fact sheet: "317.83" Earth masses) | — |
| So we'd orbit it, not the other way round | The Earth–Jupiter barycentre would sit 384,400 × 5.972e24 / (1.898e27 + 5.972e24) ≈ 1,200 km from Jupiter's centre, deep inside Jupiter. Earth is well inside Jupiter's Hill sphere at 1 AU (~10 million km), so the orbit is stable | — |
| Jupiter has about 95 moons | NASA Science, *Jupiter Moons* (95 officially recognized, as of 2025); some 2025 tallies give 97 | "about ninety-five" |
| 40× wider than our Moon | Angular diameter 2·atan(69,911 / 384,400) = 20.6°, vs the Moon's 0.52° → 39.8× | "forty times" |
| Two fists at arm's length | A fist at arm's length covers about 10° of sky (standard naked-eye rule of thumb, e.g. NASA/JPL "measuring the sky"); 20.6° ≈ 2 fists | rough, it's a rule of thumb |
| A month (one orbit) would last a day and a half | Kepler: P = 2π√(a³ / G(M_J + M_E)) with a = 384,400 km → 36.9 h = 1.54 days. Check: Io at 421,700 km takes 1.77 days (NASA) | "a day and a half" |
| A ~2-hour solar eclipse every lap | Orbital speed 2πa/P = 18.2 km/s; crossing a shadow ~139,800 km wide plus Earth's own 12,742 km → ~8,400 s ≈ 2.3 h. Io, at almost the same distance, is eclipsed by Jupiter every orbit for a bit over 2 hours | assumes Earth orbits in Jupiter's equatorial plane, as Io does |
| 25,000× the Moon's tidal pull | Tidal force ∝ M / d³; same distance, so the ratio is the mass ratio 1.898e27 / 7.342e22 = 25,850 | "twenty-five thousand" |
| The oceans could pile up kilometres high | The Moon's equilibrium tidal bulge is ~0.5 m; scaled 25,850× it is ~14 km. A real ocean wouldn't follow the equilibrium tide exactly, but the order of magnitude is kilometres | "could" |
| Io orbits just a bit further out | Io's orbit: 421,700 km (NASA), vs the Moon's 384,400 km | — |
| Jupiter's squeezing makes Io the most volcanic world in the solar system | NASA Science, *Io*: "the most volcanically active world in the solar system", heated by Jupiter's tides | Io's heating also needs the slightly eccentric orbit its sister moons keep forcing; the line only says what happens to Io, and the hug joke says "would", not how much |
| Jupiter would lock one side of Earth to face it | Tidal locking: all four Galilean moons (Io included) keep one face to Jupiter (NASA); a 25,000× stronger tide would brake Earth's spin far faster than the Moon does | "eventually" |
| Half the planet sees Jupiter all the time, the other half never | Consequence of the lock (like the Moon's far side never facing us) | — |
| A full Jupiter would shine thousands of times brighter than a full Moon | Same sunlight (both at 1 AU). Disc area 39.8² ≈ 1,580× the Moon's, albedo 0.538 vs 0.12 → ~7,000× | "thousands of times" |
| Goodbye, stars | A sky lit thousands of times brighter than full moonlight washes out the faint stars (full moonlight alone hides most of the Milky Way) | joke line |
| The real Jupiter keeps about 600 million km away | Closest approach to Earth ~588 million km (opposition, e.g. Sept 2022, NASA); usually more | "about" |
| From here it's just a bright dot | Jupiter is one of the brightest points in the night sky, but too small to show a disc to the naked eye (max ~50 arcseconds) | — |

## Build

`sh build.sh` (add `--vo` to remake the voice with Kokoro; set `KOKORO` to the folder with `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases, `pip install kokoro-onnx faster-whisper soundfile soxr`). After `--vo`, fix whisper's spellings in `voices/words.json` (Moon, kilometres, punctuation). In the cloud, `LIB=$PWD/../tools/cloud-engine`. Thumbnails come from `index.html?thumb=v` and `?thumb=h`.
