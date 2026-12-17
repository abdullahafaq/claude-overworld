// Mushroom Fields: a lonely island at dusk with the sea all around. Mycelium underfoot, a giant red mushroom
// and a giant brown one, little mushrooms everywhere, spores drifting up, and a mooshroom with her calf.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, hash, hills, light, rect, specks, svg, terrain } from '../pixels'

const SEA = 540

function redMushroom(x: number, h: number): string {
  const cap = '#b8423a'
  let out = rect(x, GROUND - h, 40, h, '#e2dacb') + rect(x + 6, GROUND - h, 6, h, '#c8bfae') +
    rect(x - 80, GROUND - h - 50, 200, 50, cap) + rect(x - 60, GROUND - h - 90, 160, 40, cap) + rect(x - 30, GROUND - h - 116, 100, 26, cap) + rect(x - 80, GROUND - h - 6, 200, 6, '#8e3028')
  ;[[-60, -40], [-10, -80], [50, -36], [80, -70], [10, -110], [-40, -76]].forEach(([dx, dy]) => { out += rect(x + dx!, GROUND - h + dy!, 16, 14, '#efe6d8') })
  return out
}

function brownMushroom(x: number, h: number): string {
  return rect(x, GROUND - h, 36, h, '#d8cfbe') + rect(x + 6, GROUND - h, 6, h, '#bfb5a2') +
    rect(x - 140, GROUND - h - 36, 316, 36, '#8a6a52') + rect(x - 110, GROUND - h - 52, 256, 18, '#9a7a60') + rect(x - 140, GROUND - h - 6, 316, 6, '#6a503e')
}

function littleMushrooms(): string {
  let out = ''
  ;[60, 330, 380, 620, 700, 860, 1440, 1520].forEach((x, i) => {
    const red = i % 2 === 0
    out += rect(x + 4, GROUND - 14, 4, 14, '#d8cfbe') + rect(x, GROUND - 22, 12, 8, red ? '#b8423a' : '#8a6a52') + (red ? rect(x + 4, GROUND - 20, 3, 3, '#efe6d8') : '')
  })
  return out
}

function sea(defs: Defs): string {
  const water = defs.vertical([[0, '#3a3e56'], [1, '#22243a']])
  let glints = ''
  for (let i = 0; i < 10; i += 1) glints += rect(hash(62, i) * 1500, SEA + 30 + hash(63, i) * 120, 50, 3, '#6a6888', `class="shimmer" style="animation-duration:5s;animation-delay:-${i}s"`)
  return rect(0, SEA, WIDTH, GROUND - SEA, water) + rect(0, SEA, WIDTH, 4, '#8a7890', 'opacity="0.6"') + glints + rect(340, SEA + 20, 120, 4, '#e8b090', 'opacity="0.5"')
}

export function mushroom(still = false): string {
  const defs = new Defs()
  const sky = defs.vertical([[0, '#1c1824'], [0.55, '#3a2e3e'], [0.85, '#6a4e58'], [1, '#7a5a5e']])
  const island = [0, 0, 40, 80, 96, 112, 112, 96, 80, 64, 48, 32, 32, 48, 64, 80, 96, 80, 40, 0]

  const body =
    rect(0, 0, WIDTH, HEIGHT, sky) +
    specks(30, { x: 0, y: 0, w: WIDTH, h: 300 }, 61, '#f0e0e8', 2, 'twinkle') +
    light(defs, 420, 520, 300, '#e8a888', 0.25) + rect(380, SEA - 40, 80, 40, '#e8b090', 'opacity="0.8"') +
    sea(defs) +
    hills(defs, island, '#5a4a5a', '#7a6478', 61, GROUND + 4) +
    brownMushroom(1260, 200) + redMushroom(260, 240) + redMushroom(820, 150) +
    terrain(defs, { top: '#8a7486', topDark: '#6e5a6c', soil: '#4a3a32', specks: ['#56443a', '#3e302a', '#5e4c40'], tufts: '#9e88a0' }, 61) +
    littleMushrooms() +
    `<g opacity="0.6">${specks(24, { x: 100, y: 400, w: 1400, h: 440 }, 64, '#d8c8e0', 4, 'rise')}</g>` +
    mob('mooshroom', MOB_LEFT, GROUND, 6, 0) + mob('mooshroom', MOB_LEFT + 140, GROUND, 4, 1.3)

  return svg('Mushroom Fields: a mushroom island at dusk, a giant red and a giant brown mushroom, spores drifting, the sea all round, a mooshroom and her calf', defs, body, still)
}
