# Style notes
Accent #3A64FD (`--accent`, src/style.css). The bossfight sets its own dark red `--accent` on `#boss`.
Works with no extra assets. Optional files go in `public/images/deco/`.

## Layer order (bossfight)
1. background: `boss-bg.png` (cover) over a dark red gradient
2. spikes: `#bossSpikes`, pulses once per beat
3. content: bars, Yohan, text (z-index 2)

## Image ratios
- Backgrounds use `cover`, so they get cropped. Make two per scene and keep the important part in the middle 40%:
  landscape 16:9 (1920x1080): `idle-bg.png`, `boss-bg.png`
  portrait 9:16 (1080x1920): `idle-bg-portrait.png`, `boss-bg-portrait.png` (phones in portrait use these, with the landscape one as backup)
- Spikes: ONE strip that tiles seamlessly left to right (for example 512x128), spikes pointing DOWN from the top edge. Save as `boss-spikes.png`.
  It is repeated along the top, and flipped for the bottom. Height is `--sp-h` (default 64px). Then set `--zig:none` on `#boss` to hide the CSS fallback zigzag.
  A strip works on every screen shape, a full-screen frame PNG would get cropped.

## Knobs
- `BPM` in src/config.ts. Bop strength: scale values in `@keyframes bop` (Yohan) and `@keyframes spike` (spike layer).
- Phase 2 figure 8: `--orb` (2s = one loop per 4s), `--ax` (width), `--ay` (height) on `#boss`.
- Yohan size: `height: clamp(150px,34vh,340px)` on `#yohanImg img`.
