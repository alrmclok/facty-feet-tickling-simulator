# Facty Feet Tickling Simulator: project handoff

Paste this file into a new chat to give full context. Status at the time of writing: the game is built, the owner has tested it and says it all works. Remaining work is mostly assets and tuning (see "Open items").

## 1. What it is
A responsive browser Cookie Clicker-style game. Tap Facty's feet to earn clicks, buy and equip tickling items, and eventually get ambushed by an Evil Yohan bossfight (Yohan is from **Buckshot Fantasy**, not Fact Attack Adventures). No backend, no database, saves to localStorage.

- Stack: Vite 6 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + vanilla CSS animations + `lucide` (vanilla icons). **No React / Next.js.**
- Hosting: Vercel. Domain: `factyfeetticklingsimulator.alrm.my.id` (owner owns `alrm.my.id`), with and without `www.`.
- The game loads only on `/` and `/ForMaau;lgbtq.com`. Any other path shows a small 404 card. `vercel.json` rewrites every path to `index.html`, and the client checks `location.pathname` (lowercased, trailing slash stripped; allowed list is `PATHS` in config).

## 2. Workflow preferences of the owner
- Design first. Do not write code until they say "go" (or similar).
- Code deliverables come as a **zip with a `/docs` folder**. On updates, send only the changed files.
- Never create `README.md` unless told. (An exception was made once for the first zip of this project.) This handoff file is deliberately named differently.
- Tone they asked for: lively, simple, not formal; lots of cute text emoticons; constructive feedback on their ideas. No emoji inside the game itself.
- They are casual with English. Give each question a default so they can answer "use yours".

## 3. Gameplay
**Items** (one equipped at a time, purchases permanent, can switch back to None):

| Item | Click power | Price |
|---|---|---|
| None | +1 | 0 |
| Feather | +2 | 25 |
| Brush | +3 | 150 (suggested by Claude, accepted) |
| Lightbulb | +5 | 500 (suggested, accepted) |

- Two counters: `clicks` (spendable) and `lifetime` (stats and achievements). Buying auto-equips the new item.
- Facty's feet are a separate image positioned over Facty's image (`FEET` in config, percentages) and scale up (130 ms pop) on each tap. Tapping drops a trail image of the equipped item at the tap point (random rotation -80 to 80 degrees, never flipped, fades in 900 ms, max 30 on screen) plus a floating "+N". None equipped = no trail image. No per-item tickle animations.
- Random chatter in plain white speech bubbles (8% chance per tap, plus idle lines after 8 s, buy lines, equip lines).
- Equipment selector: bottom row, horizontally scrollable. Locked items open the shop when tapped. The shop is a panel.

**Encounter chance** (only after buying Lightbulb, never once Yohan has been beaten):
- Counts every feet tap (any equipment) since buying the Lightbulb or since the last loss.
- chance = min(10%, 1% + 0.25% per tap after the first). **Pity**: guaranteed at 120 taps. Resets on loss. Not saved across reloads.

## 4. Evil Yohan bossfight
Triggers by replacing the whole gameplay screen. Taps anywhere on the boss screen count.

| | Phase 1 | Phase 2 |
|---|---|---|
| HP | 3000 | 5000 |
| Time | 40 s | 60 s |
| Safe gap | random 4-6 s | random 3-5 s |
| Orange warning | 0.75 s | 0.5 s |
| Red | random 2-3 s | random 2-3 s |

- Cycle: safe, orange, red, safe...
- Safe and orange taps deal 25 damage. **Red taps deal no damage and heal Yohan +50 (capped at max HP)**, with the wrong-attack sound. Orange and red also show text labels "WARNING!" / "STOP!" and a screen-edge pulse (not colour-only).
- Phase 2 starts instantly after phase 1 is cleared.
- Timer uses real timestamps (hidden tab does not pause it). A page refresh mid-fight counts as a loss (localStorage flag `ffts-boss-live`).
- Loss (time runs out): result overlay, return to gameplay, encounter chance/pity reset.
- Victory: congratulations overlay, `Done` sound, `beaten = true` (no more random encounters), a **Replay** button appears in the header and on the result. Replay always starts at Phase 1 and changes **nothing** in the save or stats.
- Stats tracked: attempts, wins, best win time, wrong attacks (red taps), best CPS, perfect phases. CPS counter shows live during the fight.
- Phase 2 visual: Yohan circles in a figure 8 (CSS only).
- Yohan is "smaller, not too small": `clamp(150px, 34vh, 340px)`.

### Pre-boss cutscene
When an encounter triggers (or Replay / debug summon): all input is locked, the idle music fades out, a black overlay fades in (600 ms), white monospace text types line by line (45 ms per character, 220 ms on `,` and `.`). Each non-space character plays `beep` at a different random pitch (`playbackRate` 0.7 to 1.8, never within 0.12 of the previous). 900 ms pause per line, 400 ms after the last. The screen swaps behind the black, boss music starts as it fades out (800 ms), and the boss timers start only after the fade finishes. Lines are `LINES.intro` in config (placeholder text, owner can rewrite).

## 5. Audio
Owner supplies 8 sounds: idle music, boss music (both loop), click (feet), beep (buttons, item switching, cutscene typing), attack, wrong attack, orange cue, done (victory).
- A "Tap to start" screen unlocks browser audio.
- Idle and boss music crossfade (about 1 s), and music pauses when the tab is hidden.
- SFX are cloned per play so rapid taps overlap.
- Sliders: master, music, SFX (saved). Defaults 0.8 / 0.6 / 0.8.
- Beep button sound plays on every `<button>` click via a delegated listener.

## 6. Assets
Missing files do not break anything: images show dashed placeholder boxes, sounds are silent.
- Images (transparent PNG) in `public/images/`: `facty.png`, `feet.png`, `none.png`, `feather.png`, `brush.png`, `lightbulb.png`, `yohan.png`. **The owner did not have these yet.** Paths/extensions can be changed in `src/config.ts`.
- Sounds in `public/sounds/`: `idle.mp3`, `boss.mp3`, `click.mp3`, `beep.mp3`, `attack.mp3`, `wrong.mp3`, `orange.mp3`, `done.mp3`.
- Optional decoration in `public/images/deco/`: `idle-bg.png`, `idle-bg-portrait.png`, `boss-bg.png`, `boss-bg-portrait.png`, `boss-spikes.png`. Backgrounds use `cover`, so landscape 16:9 (1920x1080) plus portrait 9:16 (1080x1920) with the important part in the middle 40%. The spikes file is one strip that tiles seamlessly left to right (e.g. 512x128), spikes pointing down from the top edge; it is repeated along the top and flipped for the bottom. Source of the style assets: frutigeraeroarchive.org/resources/metro (the owner has them, advice given was only 1 idle bg and 1 boss bg).

## 7. Visual style
- **Frutiger Metro, lightweight and uncluttered.** Accent **#3A64FD** (Facty's shirt) while idle. No emoji anywhere; lucide icons only (ShoppingCart, Trophy, Settings, Swords, Lock registered in `icons()`). Few colours.
- Idle: pale sky gradient background, one soft glow, glossy gradient buttons, frosted white panels, thin Segoe-UI-style numbers.
- Speech bubbles: flat white, 2 px black outline, rounded, bold Arial, **not tilted**, like the Buckshot Fantasy screenshot the owner showed.
- Boss theme: dark red (`--accent:#a31a1a`, dark red radial background). Layer order is **background, spikes, content**: `#boss` background, then `#bossSpikes` (z-index 1, with a CSS zigzag fallback that is hidden by setting `--zig:none` once `boss-spikes.png` exists), then bars/Yohan/text (z-index 2). Orange (`#ff8c00`) and red (`#d00000`) warnings repaint the whole boss screen.
- Bopping to BPM: `BPM` in config (placeholder 120, to adjust once the song exists) sets `--beat` (= 60/BPM seconds). Yohan scales 1.025 to 1 per beat; the spike layer 1.03 to 1. The animation begins when the boss screen appears (same moment the music starts), so it may need a start-offset setting if the song does not begin on beat 1 (not built).
- Respects `prefers-reduced-motion`.

## 8. Code map
```
index.html          static skeleton: start screen, #game, #boss, panels, #result, #cut, #toast
vercel.json         rewrite /(.*) -> /index.html
src/main.ts         all game logic and UI wiring
src/config.ts       every tunable number and line of text
src/state.ts        Save type, load/save, export/import/reset
src/audio.ts        music crossfade, sfx cloning, sfxPitch
src/style.css       Tailwind import + all custom CSS
public/images, public/sounds, public/images/deco
docs/               ASSETS.md, TUNING.md, DEPLOY.md, CHANGES.md, STYLE.md
```
**config.ts exports:** `ITEMS`, `IMAGES`, `SOUNDS`, `FEET`, `ENC` (start 1, step 0.25, cap 10, pity 120), `BOSS` (damage 25, heal 50, phases), `BPM`, `PATHS`, `LINES` (click, idle, buy, equip, intro, yStart, yP2, yRed).

**main.ts notes:**
- Images are written via `phImg()` with an `onerror` that swaps in a dashed placeholder div, so element references go stale. Feet taps use event delegation on `#stageInner` (`closest('.feet')`) for that reason.
- `tap()` handles the feet (blocked while `locked`), `encounter()` decides the ambush, `startBoss()` is async and runs the cutscene, `tick()` (33 ms interval) advances the timer and the safe/orange/red state machine, `bossTap()` handles hits/heals/phase change, `endBoss(win)` handles results.
- `?debug` in the URL shows a bar with "+1000 clicks", "Summon Yohan" (replay mode, no save impact) and a chance/pity readout.
- To hide the tap stamp and +N text: comment out `if (state.equipped !== 'none') trail(x, y)` and `floatTxt($('stageInner'), '+' + g, x, y - 20)` in `tap()`, or CSS `.trail, #stageInner .float {display:none}`. A `SHOW_TRAIL` / `SHOW_NUMBERS` config switch was offered but not built.

**Save** (localStorage key `ffts-save-v1`, saved debounced 400 ms, every 5 s, and on unload): `clicks, lifetime, owned[], equipped, beaten, vol{master,music,sfx}, stats{attempts,wins,bestTime,wrong,bestCps,perfect}, ach[]`. Settings has export/import (base64 JSON) and reset. localStorage is not automatic: the game writes it itself, and clearing site data or private mode wipes it.

**Achievements:** First Tickle (1 click), 6-7 (67 total clicks), Warming Up (100), Foot Fanatic (1,000), Tickle Legend (10,000), Owned Everything, Perfect Phase (clear a phase with zero red clicks), Beat Yohan.

## 9. Deployment steps
1. Push the project to GitHub, import in Vercel (Vite, build `npm run build`, output `dist`).
2. Add `factyfeetticklingsimulator.alrm.my.id` and the `www.` version in Vercel > Domains; add the DNS records Vercel shows (CNAME) where `alrm.my.id` DNS is managed.
3. Test the `;` in `/ForMaau;lgbtq.com` after deploying (it is handled client-side, so the rewrite is a plain catch-all).
Local: `npm install`, `npm run dev`, `npm run build`.

## 10. History of decisions and fixes
- Balance note: with red time included, Phase 1 needs about 4.3 taps/s and Phase 2 about 5.2 taps/s outside red. The owner accepted it and will tune later (easiest knob: `BOSS.damage`, 25 to 30).
- Panels bug (page behind looked mirrored to the right when shop/settings opened): fixed by removing nested `backdrop-filter` blur on overlay and card and painting the page background on `html` only. The owner tested afterwards and reported everything fine.
- Style went through: Comic Sans / yellow buttons (rejected as too AI-looking), then paper-and-ink flat, then the current Frutiger Metro.

## 11. Open items
- Owner still needs to supply the 7 images (then tune `FEET` so the feet sit on Facty) and the 8 sounds; set `BPM` once the boss song exists.
- Possibly add a beat start-offset setting, `SHOW_TRAIL` / `SHOW_NUMBERS` switches, a re-written `LINES.intro`, Yohan and Facty dialogue polish.
- Not verified by the assistant: real in-browser look, audio feel, mobile performance (the owner has since tested and says it is fine).
