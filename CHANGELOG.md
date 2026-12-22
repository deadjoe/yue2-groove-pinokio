# What's new

Each entry is one app release.  To get it: open YUE2 // GROOVE in Pinokio, click
**Update**, then **Start**.  The footer of the page shows the version you are on.

**If Update seems not to have taken** (the footer still shows the old version, or a new
feature listed here is missing): quit Pinokio completely, open it again, and click **Update**
once more.  Pinokio keeps the update steps it loaded at launch until it is restarted, so the
first Update after a launcher change can run the old steps.

## 1.0.23 — 2026-12-22

**The Windows GGUF engine brings its own Visual C++ runtime**

- yue2.cpp's programs need Microsoft's Visual C++ runtime (`msvcp140.dll`, `vcruntime140.dll`,
  `vcomp140.dll`). The Windows engine package now includes them, so it no longer depends on
  them being installed on the PC. Most Pinokio installs already found them, so for most people
  nothing changes.
- Update keeps the engine files you already have (same version), so nothing is downloaded. If
  the GGUF engine never started for you on Windows, with an error about a missing
  `msvcp140.dll` or `vcruntime140.dll`: delete the folder `app\bin\yue2cpp` inside the
  YUE2 // GROOVE folder in Pinokio and click **Update** again. It downloads the new package,
  about 740 MB.
- When the GGUF engine fails, its last lines are kept with the error, so a memory problem is
  easier to tell apart from a damaged model file. If GitHub's API can't be reached, the engine
  download falls back to the release that first carried the current build.
- Songs sound the same; the engine build and the models are unchanged.

## 1.0.22 — 2026-12-18

**Clearer records of how a song was rendered**

- On a small graphics card a long song is rendered in parts, and a part can fall back to the
  earlier solver by itself. A song's `config.json` now says how many parts there were and how
  many fell back, and the library shows a fallback when there was one.
- Songs sound the same and take the same time as with 1.0.21. Nothing is downloaded again.

## 1.0.21 — 2026-12-17

**Songs take about half the time with the GGUF engine**

- For Macs with Apple Silicon, NVIDIA cards under 16 GB, and anyone who picked BACKEND → **gguf**.
  The last and longest step, turning the finished performance into audio, is about 2.6 times
  faster. On an M1 Max a 4:42 song took 5:48 instead of 12:56; on an RTX 2070 8 GB a minute of
  music takes about 40 seconds instead of 72.
- The sound is computed to the same accuracy as before, and memory use is unchanged. The same
  seed can give a different take than in 1.0.20.
- Update downloads the new engine: about 3 MB on a Mac, 740 MB on Windows, 770 MB on Linux. The
  YuE2 models are not downloaded again. On Windows, coming from a version before 1.0.18,
  Update may also download the Cover model again, about 2.5 GB, once. The first song after
  Update can take about a minute longer.
- The PyTorch engine is unchanged.

**Fewer failed installs on Windows.** Install and Update could stop with "WinError 1314" while
downloading the Cover model. If you saw that, run **Update** once more.

## 1.0.20 — 2026-12-15

**Macs make songs about twice as fast**

- On a Mac with Apple Silicon, songs are now made with the GGUF engine (the same YuE2 model,
  8-bit, through yue2.cpp on Metal) instead of PyTorch. On an M1 Max, 24 full songs took
  113 minutes instead of 246 for the same amount of music, 2.2× faster.
- Quality: in a blind listening test of 20 song pairs, the GGUF take was preferred 7 times
  and the PyTorch take 4 times; the rest were ties or both needed another try. Both engines
  showed the same kinds of problems. A seed gives a different take than it did on PyTorch.
- The first song after Update prepares the GGUF files from the weights already on disk:
  about a minute and 4.3 GB of extra disk, no download, once.
- Want PyTorch back? Choose BACKEND → **torch** in the Settings rail; the choice is kept. If you
  picked a BACKEND yourself before, that choice is kept too.
- If you saved VAE → LEGACY or CUSTOM, or a DEVICE, in the Settings rail, the app keeps using
  PyTorch, because the GGUF engine supports only the standard VAE.
- NVIDIA cards and Windows: nothing changes.

**Lyric timing works with the GGUF engine.** Groove's lyric timing (used by apps built on
groove for lyrics in videos) now also times songs made with the GGUF engine.

## 1.0.18 — 2026-12-11

**INSTRUMENTAL COVER: turn a cover into an instrumental**

- 02 // COVER has a new **INSTRUMENTAL COVER** checkbox next to GENERATE COVER. Transcribe
  your song, tick it, type a STYLE and press GENERATE COVER: the melody of your song moves to
  the instruments and the cover is rendered without the vocal line. Nothing new is composed.
- LYRICS: empty, or section tags only (`[Verse]`, `[Chorus]` …). Lyrics with words are
  refused; untick the box to sing them.
- **Not a guarantee**, same as INSTRUMENTAL in 01 // GENERATE: vocals become rarer, not
  impossible. Listen to every take; if one still sings, try another seed, then CFG SCALE 1.5.

**Cover transcription uses the latest SheetSage2**

- Update moves SheetSage2 to its newest version (2026-12-08). Melodies come out the same as
  before; chord names in FULL SCORE transcriptions are now written in the song's key (for
  example `Bb` and `Eb` instead of `A#` and `D#`).
- Only small files are downloaded: the SheetSage2 and MERT weights did not change.

**Fixes**

- MELODY VOICES (both / Vocal / Ins) now works on the default MELODY // VOCAL+INST
  transcription; before, it was ignored there. Choosing a voice the score does not have
  (Ins on a MELODY // VOCAL transcription) now says so instead of making a silent cover.
- INSTRUMENTAL no longer writes "Instrumental" twice when your STYLE already contains it.

(1.0.19 was released earlier the same day without the saved-settings fix; Update brings 1.0.20.
1.0.17 was a behind-the-scenes release: nothing changed in the app.)

## 1.0.16 — 2026-12-08

**INSTRUMENTAL: songs without vocals (best effort)**

- 01 // GENERATE has a new **INSTRUMENTAL** checkbox next to the seed. It runs YuE2's
  official recipe in one click: YuE2 writes the score, the vocal melody moves to the
  instrument part, and the song is rendered from that score.

**Before you use it**

- **Not a guarantee.** Vocals become rarer, not impossible. Listen to every take.
- If a take still sings, try another seed first, then **CFG SCALE 1.5**. CFG is not on by
  default because it uses more GPU memory, so 8 GB cards get shorter songs.
- Ambient pads, EDM, epic/trailer, choral-sounding orchestral and synth pop styles keep a
  voice most often.
- LYRICS: empty, or section tags only (`[Intro]`, `[Verse]`, `[Chorus]` …). Lyrics with
  words are refused; untick INSTRUMENTAL to sing them. Plan mode must be FULL or MELODY.
- Voice words in STYLE ("female vocals", a sung language) are removed for you. Describe
  instruments, genre, mood and tempo.

**How it was tested** (blind, 60 s clips, GGUF engine, Apple M1 Max)

Round 1, 12 styles, same seed: plain "no vocals" prompt vs INSTRUMENTAL.

| Style | Plain prompt | INSTRUMENTAL |
|---|---|---|
| warm solo piano | vocal | **clean** |
| cinematic orchestral | vocal | vocal |
| lo-fi hip hop | clean | clean |
| upbeat synth pop | vocal | vocal |
| acoustic folk | clean | clean |
| Chinese pop ballad | vocal | **clean** |
| smooth jazz | clean | clean |
| ambient soundscape | vocal | vocal |
| hard rock | clean | clean |
| EDM progressive house | vocal | vocal |
| bossa nova | vocal | **clean** |
| epic trailer | vocal | vocal |
| **Clips with a voice** | **8 / 12** | **5 / 12** |

Round 2, the 5 styles that still had a voice × 2 new seeds:

| Variant | Clips with a voice |
|---|---|
| INSTRUMENTAL as shipped | 7 / 10 |
| + CFG 1.5 | **5 / 10** (cleaned 2 synth-pop takes, none worse) |
| Positive wording, no voice words | 7 / 10 |
| Positive wording + CFG 1.5 | 8 / 10 |

Ambient, EDM and epic trailer kept a voice in every variant. These are small samples from
one listener: read them as direction. Per-take tables are in the release notes.

**Updating:** Stop the app, click **Update**, then **Start**. The footer should show
1.0.16 and 01 // GENERATE should have the INSTRUMENTAL checkbox. If not, fully restart
Pinokio and run **Update** again. Nothing new is downloaded: no new models and no
dependency changes.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.16

## 1.0.15 — 2026-12-08

**Cover on RTX 50 series, and downloads from the Library**

- Fix Cover failing on RTX 50 series (Blackwell) cards with "CUDA error: no kernel image is
  available for execution on the device". The Cover environment now uses the same CUDA 12.8
  build of PyTorch as song generation, so every card that can generate songs can also run
  Cover. **Update** repairs an existing Cover environment in place; no Reset is needed.
- 04 // LIBRARY: a new **FLAC** button next to the player saves the song's audio file,
  named after the work.

**Updating:** Stop the app, click **Update**, then **Start**. The footer should show
1.0.15. If it does not, fully restart Pinokio and run **Update** again. Update downloads
the new Cover PyTorch build (a few GB) once on NVIDIA machines.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.15

## 1.0.14 — 2026-12-08

**Fix: Update failed with "transformers==5.24.1 depends on Python>=3.11"**

- 1.0.13 asked for Transformers 5.24.1, which needs Python 3.11 or newer, but the app's
  Pinokio environment is Python 3.10, so **Update** stopped with a dependency error. Nothing
  was changed by that failed step: the app kept working on its previous packages.
- Python 3.10 now gets Transformers 5.20.2, the newest release that still supports it. It
  has no known security advisories, and in our checks its output was identical to the old
  version's.

**Updating:** Stop the app, click **Update**, then **Start**. No Reset is required. If the
footer still shows an older version, fully restart Pinokio and run **Update** again.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.14

## 1.0.13 — 2026-12-07

**Transformers 5 dependency update**

- The music engine now runs on Transformers 5 (5.20.2 on Pinokio's Python 3.10, see 1.0.14)
  with Hugging Face Hub 1.33.0 instead of Transformers 4.57.6. This clears the known
  security advisories against the old version.
  Songs are unchanged: the same request and seed give the same audio file, byte for byte
  (checked with the official weights on Apple silicon under 5.24.1; on a test model under 5.20.2).
- Accelerate is no longer installed; the app never used it.
- Install no longer pins Hugging Face Hub on its own after the Gradio repair; the app's
  override file decides the version, so Install and Update always agree.
- Cover (SheetSage2) keeps its own separate environment and is not affected.

**Updating:** Stop the app, click **Update**, then **Start**. No Reset is required. If the
footer still shows 1.0.12, fully restart Pinokio and run **Update** again.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.13

## 1.0.12 — 2026-10-26

**Cover dependency repair**

- Fix main-app uv overrides leaking into SheetSage2 installation and selecting Torch 2.10 alongside TorchAudio 2.8.
- Install and Update now share an isolated installer and repair the Cover environment to matching Torch/TorchAudio 2.8 builds. No Reset is required.
- Validate dependency versions, real imports and an audio resampling operation before declaring the Cover environment ready.

**Updating:** Stop the app, click **Update**, then **Start**. If Update still reports the old error, fully restart Pinokio and run **Update** again. Open Cover, click **CHECK ENVIRONMENT**, then retry your audio transcription.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.12

## 1.0.11 — 2026-10-23

**Windows Cover environment detection and diagnostics**

- AUTO-DETECT now checks the app directory and supports both Windows and Linux/macOS virtual environment layouts.
- CHECK ENVIRONMENT now imports TorchAudio to detect native-library loading failures, reports its version, and correctly detects Hugging Face Hub.
- Install and Update verify TorchAudio imports. New Linux/Windows SheetSage2 environments use CUDA wheels on NVIDIA machines and CPU wheels otherwise.
- Update does not rebuild an existing SheetSage2 environment. If its import check fails, keep the error output for diagnosis; this release does not claim to resolve every Windows DLL loading failure.
- No Reset is required to receive the detection and diagnostic improvements.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.11

## 1.0.10 — 2026-10-17

**Validated audio, checkpoint and score-renderer updates**

- Updated SoundFile, safetensors and abcjs; audio/model regression tests and
  desktop/mobile score comparisons passed.
- Keep Gradio at the tested 6.17.3. Install no longer independently replaces it
  with the latest Gradio, keeping the app and Hub runtime compatible. Installs
  already using a later Gradio return to this validated version during Update.
- Click **Update**, then **Start**. No Reset or model download is required for
  these dependency changes. The model versions and separate Cover environment
  are unchanged.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.10

## 1.0.9 — 2026-10-16

- macOS uses Torch 2.14.1, with dependency overrides that prevent ordinary uv
  project commands from restoring the old MPS runtime. Linux/CUDA retains 2.10.0.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.9

## 1.0.8 — 2026-09-26

**The colour button in the LIBRARY player works**

- After updating to 1.0.7, clicking the new colour button could do nothing: Pinokio's window
  kept using a saved copy of the old player. That is fixed, and future updates will always
  load the new version.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.8

## 1.0.7 — 2026-09-26

**Pick a colour for the LIBRARY player**

- When a song plays in the LIBRARY, its moving bars now come in four colours: the usual
  white, retro terminal green, red, or blue. Click the small button with the coloured dot next
  to the play controls to switch to the next one.
- Your choice is remembered in this browser, and the progress line under the bars uses the
  same colour.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.7

## 1.0.6 — 2026-09-26

**Cover transcription works again on new installs**

- If you installed on or after September 22, every Cover transcription failed after a few
  seconds with `FileNotFoundError: ... chord_spelling_sheetsage2.py`. A change in the
  SheetSage2 model on Hugging Face caused it, not your computer. Install now uses the
  SheetSage2 version the app was tested with.
- Already installed and seeing this error? Click **Update**, then **Start**. If Cover still
  fails, quit Pinokio completely, open it again, and click **Update** once more.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.6

## 1.0.5 — 2026-09-23

**Long songs are no longer cut off at 6 minutes**

- If your computer uses the GGUF engine (graphics cards under 16 GB, or BACKEND → `gguf` in the
  settings), every song stopped at about 6 minutes and showed as "truncated" in the LIBRARY, even
  with the length knobs at maximum — so songs ended before the lyrics did. That is fixed: songs now
  run as long as the length setting allows (up to 12 minutes).
- Remember that a song ends when its lyrics end: for a 10-minute song, write lyrics long enough
  for 10 minutes.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.5

## 1.0.4 — 2026-09-23

**Your settings are remembered, and a gear opens them**

- **Settings stay put.** What you pick in the settings (for example BACKEND → `gguf`, or ODE
  STEPS) is saved the moment you change it, and is still there after a page refresh or the next
  Start — no more setting the engine again every time. If you pick something this computer cannot
  run, that one setting goes back to automatic and the STATUS box under the settings says why.
  **RESET DEFAULTS** in the settings, or **Reset** in Pinokio, puts everything back to the
  defaults.
- **A gear icon opens the settings** (top right, next to SONG / STUDIO). It works from the SONG
  view too now: it switches to STUDIO and opens the settings — on a phone or iPad it scrolls down
  to them. Click it again in STUDIO to hide them.
- If you ever report a problem, the file `yue2_groove_settings.json` in the app folder shows
  your settings and your machine in one place — you can attach it.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.4

## 1.0.3 — 2026-09-22

**Random seeds, and songs up to 12 minutes**

- **SEED is `-1` by default now**, which means "a new random seed every song" — no more typing
  numbers. The seed that was used is shown in STATUS and saved with the work, so you can type it
  back in to repeat a take exactly; TRY ANOTHER SEED in the SONG view works as before. (EDIT keeps a
  fixed seed by default, because an edit is compared against its original.)
- **Songs can be longer than 6 minutes.** The 6-minute ceiling was the app's, not the model's.
  In ADVANCED // SAMPLING the length ceiling now goes up to 12 minutes, and a new BUDGET PRESET,
  **Long song (~10 min)**, sets everything a long song needs. A song still ends when its lyrics
  end, so a long song needs long lyrics. If the lyrics and score would not leave enough room for
  the length you asked for, the app shortens the ceiling and tells you in STATUS instead of
  failing halfway. Two honest notes: nobody has measured the model past 6 minutes, and on the
  original engine a longer ceiling needs more graphics memory (about 330 MB per extra minute) —
  on a 12 GB card, stay with the default.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.3

## 1.0.2 — 2026-09-21

**The GGUF engine, now checked on all three platforms**

- The engine from 1.0.1 has now generated full songs on macOS, Linux and Windows — on Windows on
  an 8 GB card (RTX 2070): a 4:51 song, 6 minutes, 6.1 GB of graphics memory. The docs say what
  each machine gets and how far it was tested (README → Requirements).
- **Windows:** the converted model file gets the same name on every platform now. If you already
  generated a song with 1.0.1 on Windows, the first song after this update converts the model once
  more (about a minute); the old file is no longer used — the terminal names it, and you can delete
  it (`app\models\gguf\YuE2-3B-Q8_0-4c1e36b64d88.gguf`, 3.8 GB).
- The very first song on a machine downloads the model weights (7.3 GB) before anything else
  happens; the STATUS line now says so instead of sitting silently at 5 %.
- Update no longer complains about missing engine binaries in the first two hours after a release.
- Also in the Docker image, for those who run it that way.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.2

## 1.0.1 — 2026-09-21

**A second engine for smaller graphics cards (and Windows)**

- If your NVIDIA card has less than 16 GB, or you are on Windows, songs now generate through
  the new **GGUF engine** — the same YuE2 model in a compact 8-bit form. It needs about
  **8 GB** of graphics memory for a full-length song instead of 11, and the composing stage
  is several times faster. In a blind listening test nobody could tell its rendering from
  the original. Update installs it; the app switches to it by itself when your card needs it.
- What to expect: the **first song** after the update takes about a minute longer (the model
  is converted once, +4.3 GB on disk). On Windows the very first song can also pause for a few
  minutes while the graphics driver compiles the engine — only once.
- The same seed makes a **different song** on this engine than on the original one. That is
  expected, not a fault; within one engine a seed still repeats exactly.
- Cards with 16 GB or more, and every Mac, keep the original engine. You can switch by hand
  in STUDIO → Settings → BACKEND.
- If the first song after the update stops with **`No module named 'gguf'`**, Update ran with
  the old steps: quit Pinokio, open it again, click Update, then Start (see the top of this page).

**Also**

- A quick reference for 12 / 16 GB cards and Windows: `docs/LOW_VRAM.md`.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v1.0.1

## 0.9.1 — 2026-09-20

- **iPhone / iPad:** tapping a text field (STYLE, LYRICS, SEED …) no longer zooms the
  page in, and the page no longer stays zoomed after you leave the field.  Pinch zoom
  still works.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v0.9.1

## 0.9.0 — 2026-09-19

**Fixes you will notice**

- **Phones and iPads:** the page now uses the whole screen.  Before, about a third of
  a phone's width was empty margin and there was a blank band under the title; on an
  iPad in landscape, tabs 05–07 were hidden behind a `⋯` menu.
- **04 LIBRARY:** the play button works again after you pause a work and pick another
  one (it used to do nothing every second time).

**Under the hood**

- The app's code was reorganised and cleaned up (new checks run on every change).
  Nothing changes in how you install, start or update it.

**Full details:** https://github.com/deadjoe/yue2_groove/releases/tag/v0.9.0
