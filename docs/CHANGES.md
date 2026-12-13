# Style + cutscene update
- Bubble tilt: removed `transform: rotate(-1.5deg)` from `.bubble` in `src/style.css`. Add it back there if you ever want it.
- Palette is CSS variables at the top of `src/style.css` (`--ink`, `--paper`, `--mute`). Only orange/red in the bossfight are colored.
- Icons are lucide. To use another icon: import it from 'lucide' in `src/main.ts`, add it to `icons()`, use `<i data-lucide="icon-name">`.
- Pre-boss cutscene text: `LINES.intro` in `src/config.ts`. Typing speed (45ms/char), fade times and pauses are in `startBoss()` / `typeText()` in `src/main.ts`.
- Beep pitch: random playbackRate 0.7 to 1.8 per character, never close to the previous one.
- Boss timer starts only after the fade back in finishes. Input is blocked for the whole cutscene.
