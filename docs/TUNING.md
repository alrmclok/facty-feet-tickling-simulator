# Tuning (everything is in src/config.ts)
- ITEMS: power and price. Brush 150 and Lightbulb 500 are my suggestions.
- ENC: encounter chance starts 1%, +0.25% per tap, cap 10%, guaranteed at 120 taps (pity). Resets on loss. Not saved on reload.
- BOSS: damage 25, heal 50, per-phase hp/time/safe/orange/red durations.
  Phase 1 needs roughly 4.3 taps/sec and Phase 2 roughly 5.2 taps/sec outside red. Raise `damage` to ease it.
- Use `?debug` to jump straight into the fight (replay mode never touches your save).
- Refreshing mid-fight counts as a loss. The timer uses real timestamps, so hiding the tab does not pause it.
