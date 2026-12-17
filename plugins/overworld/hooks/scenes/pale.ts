// Pale Garden: the grove the colour forgot. Pale oaks with grey leaves and moss hanging off them in long
// strands, eyeblossoms opening orange in the dark, a creaking heart pulsing inside one trunk, and the
// creaking itself, standing very still next to a wolf.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, hash, light, rect, specks, svg, terrain } from '../pixels'

/** A pale oak: a two-wide trunk with roots, a grey canopy, moss strands that sway, maybe a creaking heart. */
function paleOak(defs: Defs, x: number, h: number, seed: number, { heart = false, far = false } = {}): string {
  const trunk = far ? '#3c3e3a' : '#57534c'
  const bark = far ? '#343632' : '#47433d'
  const leaves = far ? ['#5c605a', '#666a62', '#545852'] : ['#9a9e94', '#aeb2a6', '#878b82']
  let out = rect(x, GROUND - h, 40, h, trunk)
  for (let y = GROUND - h; y < GROUND; y += 20) out += rect(x + (Math.floor(y / 20) % 2) * 22, y, 8, 12, bark)
  out += rect(x - 14, GROUND - 16, 14, 16, trunk) + rect(x + 40, GROUND - 22, 16, 22, trunk)
  const top = GROUND - h
  const blobs: Array<[number, number, number, number]> = [[-120, -40, 280, 80], [-90, -100, 220, 70], [-50, -150, 150, 60], [-150, 0, 110, 46], [110, -10, 100, 50]]
  blobs.forEach(([dx, dy, w, bh], i) => { out += rect(x + dx, top + dy, w, bh, leaves[i % 3]!) })
  for (let i = 0; i < 22; i += 1) {
    out += rect(x - 140 + Math.floor(hash(seed, i) * 32) * 10, top - 150 + Math.floor(hash(seed, i + 30) * 19) * 10, 10, 10, i % 3 ? leaves[1]! : '#6e7268', 'opacity="0.8"')
  }
  for (let i = 0; i < 7; i += 1) {
    const vx = x - 130 + i * 50 + Math.floor(hash(seed + 4, i) * 3) * 6
    const len = 40 + Math.floor(hash(seed + 9, i) * 7) * 18
    let strand = ''
    for (let y = 0; y < len; y += 10) strand += rect(vx + (Math.floor(y / 10) % 2) * 3, top + 30 + y, 6, 10, far ? '#62665e' : '#b4b8aa')
    out += `<g class="sway" style="animation-duration:7s;animation-delay:-${(i * 1.1 + seed).toFixed(1)}s">${strand}</g>`
  }
  if (!far) out += rect(x + 30, top + 120, 10, 8, '#e08a3a') + rect(x - 2, top + 200, 8, 8, '#e08a3a')
  if (heart) {
    out += rect(x + 8, GROUND - 170, 24, 24, '#2e2a26') +
      `<g class="pulse" style="animation-duration:2.6s">${light(defs, x + 20, GROUND - 158, 46, '#ff9a3c', 0.5)}${rect(x + 14, GROUND - 164, 12, 12, '#ff9a3c')}</g>`
  }
  return out
}

/** An eyeblossom: a grey bud whose orange eye glows on and off. */
function eyeblossom(defs: Defs, x: number, delay: number): string {
  return rect(x + 4, GROUND - 22, 4, 22, '#5a6052') + rect(x + 8, GROUND - 12, 6, 4, '#5a6052') + rect(x, GROUND - 30, 12, 10, '#7a7e74') +
    `<g class="pulse" style="animation-duration:4.4s;animation-delay:-${delay}s">${light(defs, x + 6, GROUND - 26, 24, '#ffa24a', 0.7)}${rect(x + 2, GROUND - 30, 8, 8, '#ffb060')}${rect(x + 4, GROUND - 28, 4, 4, '#fff0d0')}</g>`
}

/** A band of mist that fades out at its top and bottom edges and slowly breathes. */
function mist(defs: Defs, top: number, depth: number, colour: string, strength: number, delay = 0): string {
  const fade = defs.vertical([[0, colour, 0], [0.5, colour, strength], [1, colour, 0]])
  return `<g class="breathe" style="animation-duration:14s;animation-delay:-${delay}s">${rect(0, top, WIDTH, depth, fade)}</g>`
}

export function pale(still = false): string {
  const defs = new Defs()
  const sky = defs.vertical([[0, '#101211'], [0.6, '#1c1f1d'], [1, '#2c302d']])
  const spores = `<g opacity="0.6">${specks(22, { x: 100, y: 300, w: 1400, h: 500 }, 17, '#d6dacb', 4, 'rise')}</g>`

  const body =
    rect(0, 0, WIDTH, HEIGHT, sky) +
    specks(26, { x: 0, y: 0, w: WIDTH, h: 300 }, 17, '#d8dcd0', 2, 'twinkle') +
    light(defs, 1220, 170, 200, '#e8eadf', 0.16) + rect(1192, 142, 56, 56, '#d6d9cc') + rect(1204, 156, 12, 10, '#c0c4b6') +
    mist(defs, 300, 220, '#6a6e66', 0.55) +
    paleOak(defs, 620, 300, 3, { far: true }) + paleOak(defs, 1000, 260, 5, { far: true }) + paleOak(defs, 1300, 320, 6, { far: true }) +
    mist(defs, 540, 200, '#8a8e84', 0.4, 4) +
    paleOak(defs, 200, 420, 7, { heart: true }) + paleOak(defs, 1480, 460, 11) +
    terrain(defs, { top: '#8c9184', topDark: '#6c7066', soil: '#2c2a27', specks: ['#34312d', '#25231f', '#3a3733'], tufts: '#a2a798' }, 17) +
    rect(360, GROUND - 6, 140, 6, '#9fa496') + rect(820, GROUND - 6, 90, 6, '#9fa496') +
    eyeblossom(defs, 420, 0) + eyeblossom(defs, 470, 1.6) + eyeblossom(defs, 760, 2.9) + eyeblossom(defs, 900, 0.8) + eyeblossom(defs, 1380, 2.2) +
    spores +
    mob('creaking', MOB_LEFT, GROUND, 7, 0) + mob('wolf', MOB_LEFT + 120, GROUND, 6, 0.7)

  return svg('Pale Garden: a colourless grove at night, pale oaks hung with moss, eyeblossoms glowing orange, a creaking heart in a trunk, a creaking and a wolf', defs, body, still, 0.36)
}
