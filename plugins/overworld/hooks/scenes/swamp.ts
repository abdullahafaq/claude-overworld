// Mangrove Swamp: murky water under mangroves whose roots arch up out of the mud, propagules swaying under
// the leaves, lily pads, fireflies, a witch's hut on stilts with a green glow in the window, and a slime
// and a frog sitting on the bank.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, hash, heights, hills, light, rect, svg } from '../pixels'

function mangrove(x: number, h: number, seed: number): string {
  const root = '#4a2e26'
  let out = ''
  for (let i = -2; i <= 2; i += 1) {
    const rx = x + 14 + i * 34
    out += rect(rx, GROUND - 70, 10, 70, root) + rect(Math.min(rx, x + 14), GROUND - 76, Math.abs(rx - (x + 14)) + 10, 10, root)
  }
  out += rect(x, GROUND - h, 38, h - 60, '#5a3a2e')
  const top = GROUND - h
  const leaves = ['#3e5a34', '#4a6a3c', '#344e2c']
  ;[[-110, -30, 260, 70], [-80, -80, 200, 56], [-140, 10, 120, 44], [100, 0, 90, 44]].forEach(([dx, dy, w, bh], i) => { out += rect(x + dx!, top + dy!, w!, bh!, leaves[i % 3]!) })
  for (let i = 0; i < 16; i += 1) out += rect(x - 130 + Math.floor(hash(seed, i) * 30) * 10, top - 80 + Math.floor(hash(seed, i + 20) * 13) * 10, 10, 10, i % 2 ? '#5a7a48' : '#2a4022')
  for (let i = 0; i < 4; i += 1) {
    out += `<g class="sway" style="animation-duration:6s;animation-delay:-${i + seed}s">${rect(x - 80 + i * 60, top + 40, 4, 20, '#6a8a4a')}${rect(x - 82 + i * 60, top + 60, 8, 10, '#8aa05a')}</g>`
  }
  return out
}

/** A witch's hut on stilts, a cauldron by the door and a green light in the window. */
function hut(defs: Defs, x: number): string {
  return rect(x + 10, GROUND - 120, 12, 120, '#3e2e22') + rect(x + 150, GROUND - 120, 12, 120, '#3e2e22') +
    rect(x, GROUND - 236, 172, 116, '#5e4632') + rect(x, GROUND - 236, 172, 8, '#4a3626') +
    rect(x - 16, GROUND - 260, 204, 26, '#3e3028') + rect(x + 10, GROUND - 284, 152, 26, '#3e3028') +
    rect(x + 112, GROUND - 210, 36, 30, '#2a201a') +
    `<g class="breathe" style="animation-duration:7s">${light(defs, x + 130, GROUND - 195, 70, '#a8e06a', 0.3)}${rect(x + 116, GROUND - 206, 28, 22, '#a8d078')}</g>` +
    rect(x + 128, GROUND - 206, 4, 22, '#2a201a') + rect(x + 30, GROUND - 200, 40, 80, '#3a2a1e') +
    rect(x + 60, GROUND - 160, 24, 30, '#2a2a2e') + rect(x + 64, GROUND - 168, 16, 10, '#5a5a62')
}

function water(defs: Defs): string {
  const murk = defs.vertical([[0, '#2a3a30'], [1, '#18221c']])
  let out = rect(0, GROUND, WIDTH, HEIGHT - GROUND, murk)
  for (let i = 0; i < 12; i += 1) out += rect(hash(83, i) * 1500, GROUND + 12 + hash(84, i) * 110, 40 + hash(85, i) * 50, 3, '#3e5246', `class="shimmer" style="animation-duration:6s;animation-delay:-${i}s"`)
  ;[260, 520, 600, 940].forEach((x, i) => { out += rect(x, GROUND + 16 + (i % 2) * 20, 36, 8, '#4e7a3a') + rect(x + 26, GROUND + 16 + (i % 2) * 20, 10, 4, '#2a3a30') })
  return out
}

function fireflies(defs: Defs): string {
  let out = ''
  for (let i = 0; i < 10; i += 1) out += `<g class="pulse" style="animation-delay:-${(i * 0.7).toFixed(1)}s">${light(defs, 100 + hash(81, i) * 1400, 420 + hash(82, i) * 360, 12, '#e8f09a', 0.9)}</g>`
  return out
}

export function swamp(still = false): string {
  const defs = new Defs()
  const sky = defs.vertical([[0, '#101614'], [0.6, '#1c2a22'], [1, '#2a3a2e']])
  // The muddy bank the mobs sit on.
  const bank = rect(MOB_LEFT - 60, GROUND - 6, 320, 40, '#3a3226') + rect(MOB_LEFT - 60, GROUND - 10, 320, 6, '#4e6a3a')

  const body =
    rect(0, 0, WIDTH, HEIGHT, sky) +
    light(defs, 1000, 180, 160, '#d8e0c8', 0.15) + rect(976, 156, 48, 48, '#c8d0b8', 'opacity="0.7"') +
    hills(defs, heights(25, 240, 80, 81), '#16201a', '#1c2a20', 81) +
    mangrove(640, 360, 2) + mangrove(1460, 420, 5) +
    hut(defs, 160) +
    mangrove(980, 300, 8) +
    water(defs) + bank + fireflies(defs) +
    mob('slime', MOB_LEFT, GROUND - 6, 6, 0) + mob('frog', MOB_LEFT + 120, GROUND - 6, 6, 0.9)

  return svg('Mangrove Swamp: mangroves with arched roots over murky water, lily pads and fireflies, a witch hut on stilts, a slime and a frog on the bank', defs, body, still)
}
