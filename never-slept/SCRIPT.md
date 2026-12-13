# What If You Never Slept? — script (as built, 98.5 s)

**Format:** the Moon-breakup format (the channel's best performer, per Sangam on 2026-11-28), moved inside the body:
- the same narrator: Kokoro-82M **bm_george** (en-gb), per-line speed 1.0–1.08 (`voice_kokoro.py`);
- the same flat-vector kit: cute faced characters with moods (here your brain, stomach, an immune cell, the alarm centre, viruses, a lab rat), cel shading, word-pop captions with key words in gold;
- the same satire: the body as a workplace drama. Your organs file complaints one by one as the hours without sleep pile up;
- a running time stamp (HOUR 17 → HOUR 24 → DAY 2 → DAY 3 → DAY 11) so the consequences escalate, per Sangam's ask to "talk about consequences". No aliens; it ends on real science and a question.

| # | Line (narration) | On screen | Type |
|---|---|---|---|
| 1 | What if you never slept again? No naps, no bedtime, ever. Your body would start filing complaints, one organ at a time. | You wide awake in bed at night; title **What if you NEVER SLEPT?**; the brain, stomach and an immune cell pop up holding COMPLAINT notes | hook |
| 2 | Hour seventeen. Your brain already works about as well as if you'd had a couple of drinks. | **HOUR 17**; the brain goes tipsy with a cocktail, "hic!"; card **17 h awake ≈ 0.05% blood alcohol** | show → reward |
| 3 | Hour twenty-four? Now it's like being legally drunk. | **HOUR 24**; the brain in a lampshade, car keys crossed out; **0.10% blood alcohol / over the driving limit** | reward + joke |
| 4 | So your brain starts sneaking secret naps. Microsleeps, a few seconds long. And you don't even notice. | The brain nods off in a nightcap; on "Microsleeps" the whole screen blinks shut for a moment; you: "did I miss something?" | show → reward (gag) |
| 5 | Normally, your brain takes out the trash while you sleep. Skip one night, and a waste protein linked to Alzheimer's rises about five percent. | The brain sweeps up at night, then trash bags pile up around it; **+5% brain waste protein after 1 sleepless night (beta-amyloid, linked to Alzheimer's)** | show → reward |
| 6 | Your stomach joins the protest. Hunger hormone up. I'm full hormone down. Tired people eat almost four hundred extra calories a day. | The stomach yells FEED ME; two gauges (hunger up, I'm full down); food flies in; **+385 calories a day** | show → reward |
| 7 | Day two. Your brain's panic button gets sixty percent more sensitive. So tiny things feel huge. You drop your toast, and it feels like the end of the world. | **DAY 2**; the panic button (a little almond with a siren) starts flashing; **60% more sensitive**; you drop toast butter-side down and sob "NOOOO my toast" | reward + joke |
| 8 | Your immune cells call in sick too. People sleeping under six hours are about four times likelier to catch a cold. | An immune cell with a thermometer and scarf leaves through a door (OUT SICK); viruses stroll in; **under 6 h of sleep ≈ 4× more colds** | joke → reward |
| 9 | Day three. You start seeing things that aren't there. Nearly every study of extreme sleep loss reports it. | **DAY 3**; the bedroom walls breathe, the clock melts, a shadow figure appears; **hallucinations in nearly every study of extreme sleep loss** | show → reward |
| 10 | The record? Randy Gardner, aged seventeen, stayed awake for eleven days. Asked to count back from a hundred by sevens, he stopped at sixty-five. He forgot what he was doing. | **DAY 11**; card **Randy Gardner, 17 / 1964 · 11 days awake**, calendar counts up; 100, 93, 86, 79, 72, 65… ?; "wait… what was I doing?" | how we know + joke |
| 11 | And he got off lucky. In lab experiments, rats kept awake nonstop were dead within weeks. | Randy: "phew"; a tired lab rat in a cage floats up with a halo; **lab rats, no sleep: dead in 11–32 days** | consequence |
| 12 | So sleep isn't lazy. It's your body's night shift. Cleaning up, fixing things, and saving your memories. | You asleep; the brain sweeps, the immune cell fixes with a wrench, memories go into a MEMORIES cabinet; **your body's NIGHT SHIFT** | real science |
| 13 | Now, be honest. How many hours did you sleep last night? | **How many hours did YOU sleep?** 4 / 6 / 8+; "tell me in the comments ↓" | question ending |

**Length:** about 250 words, 89.5 s of speech, 98.5 s with gaps (lines 0.28 s apart, a little longer around the punchlines). "Hour" is heard correctly; whisper wrote it "Our", fixed in `voices/words.json` along with "record?", "60%" and "sevens".

## Fact table

| Claim | Source | Hedge / note |
|---|---|---|
| 17 h awake ≈ 0.05% blood alcohol ("a couple of drinks") | Williamson & Feyer 2000, *Occup Environ Med* 57:649 (PMID 10984335): after 17–19 h without sleep, performance on some tests was equivalent to or worse than at 0.05% BAC. 0.05% is roughly two to three standard drinks for an average adult | "about as well as" |
| 24 h awake ≈ 0.10%, "legally drunk", over the driving limit | Dawson & Reid 1997, *Nature* 388:235 (24 h of wakefulness ≈ 0.10% BAC); Lamond & Dawson 1999 found 20–25 h ≈ 0.10% depending on the task; Williamson & Feyer 2000 also reached the 0.1% level with longer waking. 0.10% is over the US limit (0.08%) and most other countries' limits | "like" |
| Microsleeps, a few seconds long, often unnoticed | Standard definition: brief, involuntary lapses into sleep lasting a fraction of a second to several seconds (up to ~15 s), common after sleep loss; people often don't realise they happened (e.g. Poudel et al. 2014; NHTSA drowsy-driving material) | "a few seconds" |
| The brain clears waste during sleep ("takes out the trash") | Xie et al. 2013, *Science* 342:373: the glymphatic system clears waste, including beta-amyloid, much faster during sleep (in mice) | metaphor |
| One sleepless night raises a waste protein linked to Alzheimer's by ~5% | Shokri-Kojori et al. 2018, *PNAS* 115:4483 (NIH): after ~31 h awake, beta-amyloid rose about 5% in the hippocampus and thalamus of 20 healthy adults | "about"; small study, on screen as "+5% … after 1 sleepless night" |
| Hunger hormone up, "I'm full" hormone down | Spiegel et al. 2004, *Ann Intern Med* 141:846: two nights of 4 h sleep raised ghrelin ~28% and lowered leptin ~18% | — |
| Tired people eat almost 400 extra calories a day | Al Khatib et al. 2017, *Eur J Clin Nutr* 71:614 (meta-analysis, 11 studies, 172 people): partial sleep deprivation → +385 kcal/day | "almost four hundred"; screen shows 385 |
| Day two: the brain's panic button is 60% more sensitive | Yoo, Gujar, Hu, Jolesz & Walker 2007, *Current Biology* 17:R877: after ~35 h awake the amygdala reacted over 60% more to negative images (UC Berkeley release) | "panic button" = the amygdala, the brain's threat and emotion centre; plain words at Sangam's request (2026-12-13) |
| Under 6 h sleep → ~4× likelier to catch a cold | Prather et al. 2015, *Sleep* 38:1353: people sleeping <6 h (actigraphy) were 4.2× likelier to develop a cold after exposure to the virus than those sleeping >7 h | "about four times"; this is short sleep, not none, so the line says "people sleeping under six hours" |
| Day three: seeing things; nearly every study reports it | Waters et al. 2018, *Front Psychiatry* 9:303 (systematic review, 21 studies, 760 people): nearly all studies reported perceptual changes (visual in 90%); hallucinations by day three | "nearly every study of extreme sleep loss" |
| Randy Gardner, 17, stayed awake 11 days (record attempt Dec 1963 – Jan 1964) | NPR, *Lessons from sleeplessness: the 60th anniversary of Randy Gardner's world record* (2024); Wikipedia: 264.4 h | screen says 1964, when it ended |
| He stopped at 65 counting back by sevens, and said he'd forgotten what he was doing | John J. Ross's observations, as summarised by Stanley Coren (*Sleep Thieves*) and ScienceAlert | — |
| He got off lucky | He slept 14 h afterwards and reported no lasting physical harm (NPR 2024) | "lucky" |
| Rats kept awake nonstop were dead within weeks | Rechtschaffen, Bergmann, Everson et al. 1989, *Sleep* 12:68: all totally sleep-deprived rats died or were euthanised near death within 11–32 days | "within weeks"; screen shows 11–32 days |
| Sleep cleans, repairs and saves memories | Glymphatic clearance (Xie 2013); immune function and tissue repair during sleep (Besedovsky et al. 2019, *Physiol Rev*); memory consolidation during sleep (Walker & Stickgold 2004; Diekelmann & Born 2010) | summary |

## Build

`sh build.sh` (add `--vo` to remake the voice with Kokoro; set `KOKORO` to the folder with `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the kokoro-onnx releases, `pip install kokoro-onnx faster-whisper soundfile soxr`). After `--vo`, fix whisper's spellings in `voices/words.json` (Hour, centre, 60%, sevens, punctuation). If whisper drops the end of a line (it did on v04), re-transcribe that line with `condition_on_previous_text=False` and the line as `initial_prompt`. In the cloud, `LIB=$PWD/../tools/cloud-engine`. Thumbnails come from `index.html?thumb=v` and `?thumb=h`.
