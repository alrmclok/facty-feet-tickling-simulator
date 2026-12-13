export interface Save {
  clicks: number; lifetime: number; owned: string[]; equipped: string; beaten: boolean
  vol: { master: number; music: number; sfx: number }
  stats: { attempts: number; wins: number; bestTime: number; wrong: number; bestCps: number; perfect: number }
  ach: string[]
}
const KEY = 'ffts-save-v1'
const def = (): Save => ({ clicks: 0, lifetime: 0, owned: ['none'], equipped: 'none', beaten: false,
  vol: { master: 0.8, music: 0.6, sfx: 0.8 }, stats: { attempts: 0, wins: 0, bestTime: 0, wrong: 0, bestCps: 0, perfect: 0 }, ach: [] })
const merge = (p: Partial<Save>): Save => { const d = def(); return { ...d, ...p, vol: { ...d.vol, ...p.vol }, stats: { ...d.stats, ...p.stats } } }
function load(): Save { try { const r = localStorage.getItem(KEY); if (r) return merge(JSON.parse(r)) } catch { /* ignore */ } return def() }
export const state: Save = load()
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode */ } }
let t: number | undefined
export function saveSoon() { clearTimeout(t); t = window.setTimeout(save, 400) }
export const exportCode = () => btoa(JSON.stringify(state))
export function importCode(c: string): boolean { try { Object.assign(state, merge(JSON.parse(atob(c.trim())))); save(); return true } catch { return false } }
export function resetAll() { Object.assign(state, def()); save() }
