// All tunable numbers live here.
export const ITEMS = [
  { id: 'none', name: 'None', power: 1, price: 0, img: '/images/none.png' },
  { id: 'feather', name: 'Feather', power: 2, price: 25, img: '/images/feather.png' },
  { id: 'brush', name: 'Brush', power: 3, price: 150, img: '/images/brush.png' },
  { id: 'lightbulb', name: 'Lightbulb', power: 5, price: 500, img: '/images/lightbulb.png' },
  { id: 'question', name: '???', power: 10, price: 9999, img: '/images/feet.png' },
]
export const IMAGES = { facty: '/images/facty.png', feet: '/images/feet.png', yohan: '/images/yohan.png' }
export const SOUNDS = {
  idle: '/sounds/idle.mp3', boss: '/sounds/boss.mp3', click: '/sounds/click.wav', beep: '/sounds/beep.wav',
  attack: '/sounds/attack.wav', wrong: '/sounds/wrong.mp3', orange: '/sounds/orange.wav', done: '/sounds/done.mp3',
}
// Feet hotspot position/size relative to Facty's image. Tune these!
export const FEET = { left: '31%', top: '50%', width: '95%' }
// Random encounter (only after Lightbulb, never again once Yohan is beaten)
export const ENC = { start: 1, step: 0.25, cap: 10, pity: 120 } // percent; pity = guaranteed tap count
export const BOSS = {
  damage: 25, heal: 50,
  phases: [
    { hp: 3000, time: 40, safe: [4, 6], orange: 0.75, red: [2, 3] },
    { hp: 5000, time: 60, safe: [3, 5], orange: 0.5, red: [2, 3] },
  ],
}
export const BPM = 120 // boss song tempo: spikes and Yohan bop once per beat
export const PATHS = ['/', '/index.html', '/formaau;lgbtq.com']
export const LINES = {
  click: ['hehe stop it', 'my fact i mean feet are NOT ticklish', 'bruh', 'ok that one tickled', 'why is you like this', 'pls no', 'ahahaha okay okay',
    'is this a tickle simulator or a foot simulator', 'six seben', 'skill issue (yousr)', "i'm telling Maau", 'my feet are white am human', 'you have no mercy /mad', 'tickle harder i guess'],
  idle: ['...hello?', 'did you leave?', 'my feet are getting cold', 'tap tap tap', "i'm bored"],
  buy: ['ooh shiny', 'new toy unlocked', 'this is a war crime', 'finally quality tickling', 'my feet are white am human'],
  equip: ['good choice', 'wow spicy', 'back to basics', 'the classic', 'that tickles different'],
  intro: ['So you found the lightbulb, huh', 'You have tickled that poor thing too much or long enough i dont know', 'Now you will pay for it'],
  yStart: ['You dare chalenge me?', "Let's see let's see", 'This ends now'],
  yP2: ["Rip me and my baka life"],
  yRed: ['wrong move bud wrong move', 'rip you and your baka life', 'i got more health wow'],
}
