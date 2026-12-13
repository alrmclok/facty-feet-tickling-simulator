import './style.css'
import { ITEMS, IMAGES, FEET, BOSS, ENC, PATHS, LINES, BPM } from './config'
import { state, save, saveSoon, exportCode, importCode, resetAll } from './state'
import * as A from './audio'
import { createIcons, ShoppingCart, Trophy, Settings, Swords, Lock } from 'lucide'
const icons = () => createIcons({ icons: { ShoppingCart, Trophy, Settings, Swords, Lock } })

const $ = (id: string) => document.getElementById(id)!
const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)]
const fmt = (n: number) => Math.floor(n).toLocaleString()
const item = (id: string) => ITEMS.find(i => i.id === id)!
const power = () => item(state.equipped).power
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const phImg = (src: string, alt: string, cls = '') =>
  `<img src="${src}" alt="${alt}" class="${cls}" draggable="false" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:this.className+' ph',textContent:this.alt}))">`
const mkSay = (id: string) => { let t: number; return (s: string) => { const b = $(id); b.textContent = s; b.classList.remove('hidden'); clearTimeout(t); t = window.setTimeout(() => b.classList.add('hidden'), 3200) } }
const say = mkSay('bubble'), yohanSay = mkSay('yBubble')
function toast(s: string) { const t = $('toast'); t.textContent = s; t.classList.remove('hidden'); setTimeout(() => t.classList.add('hidden'), 2600) }
function floatTxt(host: HTMLElement, txt: string, x: number, y: number, cls = '') {
  const d = document.createElement('div'); d.className = 'float ' + cls; d.textContent = txt; d.style.left = x + 'px'; d.style.top = y + 'px'; host.appendChild(d)
  d.animate([{ transform: 'translate(-50%,0)', opacity: 1 }, { transform: 'translate(-50%,-50px)', opacity: 0 }], { duration: 700 }).onfinish = () => d.remove()
}

const ACH = [
  { id: 'first', n: 'Tickle Tickle', d: 'Tickle once', ok: () => state.lifetime >= 1 },
  { id: '67', n: 'six seben (2)', d: 'Reach 67 total clicks', ok: () => state.lifetime >= 67 },
  { id: '100', n: 'Hey there! I am using WhatsApp.', d: '100 total clicks', ok: () => state.lifetime >= 100 },
  { id: '1k', n: 'Hey there! I am using Discord.', d: '1,000 total clicks', ok: () => state.lifetime >= 1000 },
  { id: '10k', n: 'hundreb click', d: '10,000 total clicks', ok: () => state.lifetime >= 10000 },
  { id: 'all', n: 'Owned Everything', d: 'Buy every item', ok: () => state.owned.length >= ITEMS.length },
  { id: 'perfect', n: 'PerfACT', d: 'Clear a phase with zero red clicks (iykyk)', ok: () => state.stats.perfect > 0 },
  { id: 'yohan', n: 'rip me and my baka life', d: 'Defeat #####', ok: () => state.beaten },
]
function checkAch() { for (const a of ACH) if (!state.ach.includes(a.id) && a.ok()) { state.ach.push(a.id); toast('Achievement: ' + a.n) } }

let since = 0, lastTap = Date.now()
function encounter() {
  if (!state.owned.includes('lightbulb') || state.beaten) return false
  since++
  const chance = Math.min(ENC.cap, ENC.start + ENC.step * (since - 1))
  return since >= ENC.pity || Math.random() * 100 < chance
}

function renderTop() { $('clicks').textContent = fmt(state.clicks) + ' clicks'; $('perTap').textContent = '+' + power() + ' per tap'; $('replayBtn').classList.toggle('hidden', !state.beaten) }
function renderRow() {
  $('equipRow').innerHTML = ITEMS.map(i => { const own = state.owned.includes(i.id)
    return `<button class="eq ${state.equipped === i.id ? 'on' : ''} ${own ? '' : 'locked'}" data-id="${i.id}">${phImg(i.img, i.name, 'eqimg')}<b>${i.name}</b><small>${own ? '+' + i.power : '<i data-lucide="lock"></i>' + i.price}</small></button>` }).join('')
  icons()
}
function renderShop() {
  $('shopList').innerHTML = ITEMS.filter(i => i.id !== 'none').map(i => { const own = state.owned.includes(i.id)
    return `<div class="row ${own ? 'done' : ''}">${phImg(i.img, i.name, 'eqimg')}<div><b>${i.name}</b><br><small>+${i.power} per tap</small></div><button class="btn" data-buy="${i.id}" ${own || state.clicks < i.price ? 'disabled' : ''}>${own ? 'Owned' : i.price}</button></div>` }).join('')
}
function renderStats() {
  const s = state.stats
  const rows: [string, string][] = [['Total clicks', fmt(state.lifetime)], ['Current clicks', fmt(state.clicks)], ['Boss attempts', String(s.attempts)], ['Boss wins', String(s.wins)],
    ['Best win time', s.bestTime ? s.bestTime.toFixed(1) + 's' : '-'], ['Wrong attacks', String(s.wrong)], ['Best CPS', String(s.bestCps)]]
  $('statList').innerHTML = rows.map(r => `<div class="between"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')
  $('achList').innerHTML = ACH.map(a => `<div class="row ${state.ach.includes(a.id) ? '' : 'done'}"><i data-lucide="${state.ach.includes(a.id) ? 'trophy' : 'lock'}"></i><div><b>${a.n}</b><br><small>${a.d}</small></div></div>`).join('')
  icons()
}
function equip(id: string) { state.equipped = id; say(pick(LINES.equip)); renderTop(); renderRow(); saveSoon() }
function buy(id: string) {
  const i = item(id); if (state.owned.includes(id) || state.clicks < i.price) return
  state.clicks -= i.price; state.owned.push(id); state.equipped = id
  if (id === 'lightbulb') since = 0
  say(pick(LINES.buy)); renderTop(); renderRow(); renderShop(); checkAch(); save()
}

function trail(x: number, y: number) {
  const host = $('stageInner'), old = host.querySelectorAll('.trail'); if (old.length >= 30) old[0].remove()
  const im = new Image(); im.src = item(state.equipped).img; im.className = 'trail'; im.style.left = x - 32 + 'px'; im.style.top = y - 32 + 'px'
  im.onerror = () => im.remove(); const r = rnd(-80, 80); host.appendChild(im)
  im.animate([{ opacity: 1, transform: `rotate(${r}deg)` }, { opacity: 0, transform: `translateY(-10px) rotate(${r}deg)` }], { duration: 900 }).onfinish = () => im.remove()
}
function tap(e: PointerEvent) {
  const f = (e.target as HTMLElement).closest('.feet'); if (!f || locked) return
  e.preventDefault(); const g = power(); state.clicks += g; state.lifetime += g; lastTap = Date.now()
  A.sfx('click'); if (!calm) f.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 130 })
  const r = $('stageInner').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
  // if (state.equipped !== 'none') trail(x, y)
  floatTxt($('stageInner'), '+' + g, x, y - 20)
  if (Math.random() < 0.08) say(pick(LINES.click))
  if (encounter()) { save(); return startBoss(false) }
  renderTop(); checkAch(); saveSoon(); if (!$('debugBar').classList.contains('hidden')) debugInfo()
}

// ---- Bossfight ----
type St = 'safe' | 'orange' | 'red'
const FLAG = 'ffts-boss-live'
const B = { on: false, replay: false, phase: 0, hp: 0, max: 0, end: 0, t0: 0, st: 'safe' as St, stEnd: 0, hits: [] as number[], red: false, iv: 0 }
function setSt(s: St) {
  const p = BOSS.phases[B.phase]; B.st = s
  B.stEnd = performance.now() + 1000 * (s === 'safe' ? rnd(p.safe[0], p.safe[1]) : s === 'orange' ? p.orange : rnd(p.red[0], p.red[1]))
  $('boss').dataset.st = s; $('bossLabel').textContent = s === 'orange' ? 'WARNING!' : s === 'red' ? 'STOP!' : ''
  if (s === 'orange') A.sfx('orange')
}
function beginPhase(n: number) {
  const p = BOSS.phases[n]; B.phase = n; B.hp = B.max = p.hp; B.end = performance.now() + p.time * 1000; B.red = false
  $('phaseLbl').textContent = 'Evil Yohan - Phase ' + (n + 1); $('boss').dataset.ph = String(n + 1); setSt('safe'); bars()
}
function bars() {
  const p = BOSS.phases[B.phase], left = Math.max(0, B.end - performance.now())
  $('hpFill').style.width = (B.hp / B.max) * 100 + '%'; $('hpTxt').textContent = `HP ${Math.ceil(B.hp)} / ${B.max}`
  $('tFill').style.width = (left / (p.time * 1000)) * 100 + '%'; $('tTxt').textContent = (left / 1000).toFixed(1) + 's'
}
let locked = false
const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms))
async function fade(el: HTMLElement, to: number, ms: number) {
  const from = +getComputedStyle(el).opacity
  await el.animate([{ opacity: from }, { opacity: to }], { duration: ms }).finished; el.style.opacity = String(to)
}
async function typeText(el: HTMLElement, s: string) {
  el.textContent = ''; let last = 1
  for (const ch of s) {
    el.textContent += ch
    if (ch !== ' ') { let r: number; do { r = 0.7 + Math.random() * 1.1 } while (Math.abs(r - last) < 0.12); last = r; A.sfxPitch('beep', r) }
    await sleep(ch === ',' || ch === '.' ? 220 : 45)
  }
}
async function startBoss(replay: boolean) {
  if (locked) return
  locked = true; B.replay = replay
  if (!replay) { state.stats.attempts++; localStorage.setItem(FLAG, '1'); save() }
  A.music(null)
  const c = $('cut'), t = $('cutTxt'); t.textContent = ''; c.style.opacity = '0'; c.classList.remove('hidden')
  await fade(c, 1, 600)
  for (const l of LINES.intro) { await typeText(t, l); await sleep(900) }
  t.textContent = ''; await sleep(400)
  const p = BOSS.phases[0]; B.phase = 0; B.hp = B.max = p.hp; B.end = performance.now() + p.time * 1000; $('phaseLbl').textContent = 'Evil Yohan - Phase 1'; $('boss').dataset.ph = '1'; bars()
  $('result').classList.add('hidden'); $('game').classList.add('hidden'); $('boss').classList.remove('hidden')
  A.music('boss'); await fade(c, 0, 800); c.classList.add('hidden')
  B.on = true; B.t0 = performance.now(); B.hits = []; beginPhase(0); yohanSay(pick(LINES.yStart)); B.iv = window.setInterval(tick, 33); locked = false
}
function tick() {
  const now = performance.now(); if (now >= B.end) return endBoss(false)
  if (now >= B.stEnd) setSt(B.st === 'safe' ? 'orange' : B.st === 'orange' ? 'red' : 'safe')
  bars()
}
function bossTap(e: PointerEvent) {
  if (!B.on || (e.target as HTMLElement).closest('button')) return
  const now = performance.now(); B.hits = B.hits.filter(t => now - t < 1000); B.hits.push(now)
  const cps = B.hits.length; $('cps').textContent = cps + ' CPS'
  if (!B.replay && cps > state.stats.bestCps) state.stats.bestCps = cps
  if (B.st === 'red') {
    B.hp = Math.min(B.max, B.hp + BOSS.heal); B.red = true; if (!B.replay) state.stats.wrong++
    A.sfx('wrong'); floatTxt($('boss'), '+' + BOSS.heal, e.clientX, e.clientY, 'bad'); if (Math.random() < 0.4) yohanSay(pick(LINES.yRed))
  } else {
    B.hp -= BOSS.damage; A.sfx('attack'); floatTxt($('boss'), '-' + BOSS.damage, e.clientX, e.clientY)
    if (!calm) $('yohanImg').animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 90 })
  }
  bars()
  if (B.hp <= 0) {
    if (!B.replay && !B.red) state.stats.perfect++
    if (B.phase === 0) { beginPhase(1); yohanSay(pick(LINES.yP2)) } else endBoss(true)
  }
}
function endBoss(win: boolean) {
  clearInterval(B.iv); B.on = false; localStorage.removeItem(FLAG)
  const t = (performance.now() - B.t0) / 1000
  if (win && !B.replay) { state.beaten = true; state.stats.wins++; if (!state.stats.bestTime || t < state.stats.bestTime) state.stats.bestTime = t }
  since = 0; $('boss').dataset.st = 'safe'; $('boss').classList.add('hidden'); $('game').classList.remove('hidden')
  A.music(null); A.sfx(win ? 'done' : 'wrong')
  $('resTitle').textContent = win ? 'Congratulations!' : "Time's up."
  $('resTxt').textContent = win ? `You defeated Evil Yohan in ${t.toFixed(1)}s!${B.replay ? ' (Replay: your progress is untouched.)' : ' He will never bother you again.'}` : 'Evil Yohan wins this time... Back to tickling!'
  $('resReplay').classList.toggle('hidden', !state.beaten); $('result').classList.remove('hidden')
  renderTop(); checkAch(); save()
}

// ---- UI wiring ----
function debugInfo() { $('dbgInfo').textContent = `since:${since} chance:${Math.min(ENC.cap, ENC.start + ENC.step * Math.max(0, since)).toFixed(2)}%` }
function init() {
  const r = document.documentElement.style; r.setProperty('--beat', 60 / BPM + 's'); r.setProperty('--fx', FEET.left); r.setProperty('--fy', FEET.top); r.setProperty('--fw', FEET.width)
  $('stageInner').innerHTML = phImg(IMAGES.facty, 'Facty', 'facty') + phImg(IMAGES.feet, 'feet', 'feet')
  $('yohanImg').innerHTML = phImg(IMAGES.yohan, 'Evil Yohan')
  $('stageInner').addEventListener('pointerdown', tap); $('boss').addEventListener('pointerdown', bossTap)
  document.addEventListener('click', e => { const el = e.target as HTMLElement; if (el.closest('button')) A.sfx('beep')
    const o = el.closest('[data-open]') as HTMLElement | null; if (o) { const id = o.dataset.open!; if (id === 'shop') renderShop(); if (id === 'stats') renderStats(); $(id).classList.remove('hidden') }
    if (el.closest('[data-close]')) el.closest('.panel')!.classList.add('hidden')
    const b = el.closest('[data-buy]') as HTMLElement | null; if (b) buy(b.dataset.buy!) })
  $('equipRow').addEventListener('click', e => { const b = (e.target as HTMLElement).closest('.eq') as HTMLElement | null; if (!b) return
    const id = b.dataset.id!; if (state.owned.includes(id)) equip(id); else { renderShop(); $('shop').classList.remove('hidden') } })
  $('resBack').onclick = () => { $('result').classList.add('hidden'); A.music('idle') }
  $('resReplay').onclick = () => { $('result').classList.add('hidden'); startBoss(true) }
  $('replayBtn').onclick = () => startBoss(true)
  const sl: [string, 'master' | 'music' | 'sfx'][] = [['vm', 'master'], ['vmu', 'music'], ['vs', 'sfx']]
  for (const [id, k] of sl) { const el = $(id) as HTMLInputElement; el.value = String(state.vol[k] * 100); el.oninput = () => { state.vol[k] = +el.value / 100; A.setVol(state.vol); saveSoon() } }
  $('exp').onclick = () => prompt('Copy your save code:', exportCode())
  $('imp').onclick = () => { const c = prompt('Paste save code:'); if (c) { if (importCode(c)) { A.setVol(state.vol); renderTop(); renderRow(); toast('Save loaded!') } else toast('Bad code :(') } }
  $('rst').onclick = () => { if (confirm('Delete ALL progress?')) { resetAll(); A.setVol(state.vol); renderTop(); renderRow() } }
  if (new URLSearchParams(location.search).has('debug')) {
    $('debugBar').classList.remove('hidden'); debugInfo()
    $('dbgCash').onclick = () => { state.clicks += 1000; state.lifetime += 1000; renderTop() }
    $('dbgBoss').onclick = () => startBoss(true)
  }
  window.setInterval(() => { if (!B.on && Date.now() - lastTap > 8000) { say(pick(LINES.idle)); lastTap = Date.now() } }, 3000)
  window.setInterval(save, 5000); addEventListener('beforeunload', save)
  renderTop(); renderRow()
  $('startBtn').onclick = () => { A.init(state.vol); A.start(); A.music('idle'); $('start').classList.add('hidden'); say('hi hii! tickle my feet!')
    if (localStorage.getItem(FLAG)) { localStorage.removeItem(FLAG); setTimeout(() => toast('Evil Yohan won while you were gone...'), 800) } }
}
const path = decodeURIComponent(location.pathname).replace(/\/+$/, '').toLowerCase() || '/'
if (PATHS.includes(path)) init(); else { $('start').classList.add('hidden'); $('game').classList.add('hidden'); $('notfound').classList.remove('hidden') }
