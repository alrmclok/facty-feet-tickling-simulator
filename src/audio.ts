import { SOUNDS } from './config'
type K = keyof typeof SOUNDS
const MUS = ['idle', 'boss'] as const
const base: Record<string, HTMLAudioElement> = {}
const g: Record<string, number> = { idle: 0, boss: 0 }
let vol = { master: 0.8, music: 0.6, sfx: 0.8 }, active: string | null = null, on = false
export function init(v: typeof vol) {
  vol = v
  for (const k in SOUNDS) { const a = new Audio(SOUNDS[k as K]); a.preload = 'auto'; if (k === 'idle' || k === 'boss') a.loop = true; base[k] = a }
  window.setInterval(step, 50)
}
export const setVol = (v: typeof vol) => { vol = v }
export const start = () => { on = true }
export function music(n: string | null) { active = n; if (n && base[n] && g[n] === 0) base[n].currentTime = 0 }
export function sfx(n: K) {
  if (!on || !base[n]) return
  const a = base[n].cloneNode(true) as HTMLAudioElement // clone = overlapping plays
  a.volume = Math.min(1, vol.sfx * vol.master); a.play().catch(() => {})
}
export function sfxPitch(n: K, rate: number) { // different pitch per call
  if (!on || !base[n]) return
  const a = base[n].cloneNode(true) as HTMLAudioElement
  a.volume = Math.min(1, vol.sfx * vol.master); a.preservesPitch = false; a.playbackRate = rate; a.play().catch(() => {})
}
function step() { // crossfade + pause when tab hidden
  for (const k of MUS) {
    const a = base[k], t = on && active === k && !document.hidden ? vol.music * vol.master : 0
    g[k] += Math.max(-0.04, Math.min(0.04, t - g[k])); a.volume = Math.max(0, Math.min(1, g[k]))
    if (g[k] > 0 && a.paused) a.play().catch(() => {})
    else if (g[k] === 0 && t === 0 && !a.paused) a.pause()
  }
}
