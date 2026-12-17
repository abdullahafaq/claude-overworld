// Dripstone Caves: a warm stone cave. Pointed dripstone hangs from the ceiling and rises from the floor,
// water drips off the tips into a still pool, copper and iron show in the walls, glow lichen breathes, a
// shaft of daylight falls through a hole above, and two bats flap about while an axolotl waits by the water.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, ceiling, hash, heights, hills, light, rect, specks, svg, terrain } from '../pixels'

/** Pointed dripstone, stepping narrower toward its tip. Hangs down from `top`, or rises up from it. */
function spike(x: number, top: number, len: number, down = true): string {
  const tones = ['#7a6454', '#8c7462', '#6a5646']
  const steps = Math.max(2, Math.floor(len / 26))
  let out = ''
  for (let i = 0; i < steps; i += 1) {
    const w = Math.max(8, 48 - i * Math.floor(40 / steps))
    const y = down ? top + i * 26 : top - (i + 1) * 26
    out += rect(x + (48 - w) / 2, y, w, 26, tones[i % 3]!) + rect(x + (48 - w) / 2, y, 4, 26, '#5a4a3e')
  }
  return out
}

/** A drop of water that forms at a tip, then falls to `to`. Hidden in the still version. */
function drip(x: number, from: number, to: number, delay: number): string {
  const name = `ow-drip-${x}`
  return `<style>.${name}{animation:${name} 3.4s steps(17,end) infinite;animation-delay:-${delay}s}@keyframes ${name}{0%,40%{transform:translateY(0);opacity:0}45%{opacity:1}100%{transform:translateY(${to - from}px);opacity:1}}</style>` +
    rect(x, from, 4, 8, '#a8c8d8', `class="${name}" opacity="0"`)
}

function lichen(defs: Defs): string {
  let out = ''
  ;[[180, 300], [260, 520], [1380, 360], [1300, 600], [700, 240]].forEach(([x, y], i) => {
    out += `<g class="breathe" style="animation-duration:8s;animation-delay:-${(i * 1.7).toFixed(1)}s">${light(defs, x!, y!, 50, '#9ad8a8', 0.22)}` +
      `${rect(x! - 8, y! - 4, 8, 8, '#a6e0b0')}${rect(x! + 4, y! + 6, 6, 6, '#a6e0b0')}${rect(x! - 2, y! + 14, 6, 6, '#86c494')}</g>`
  })
  return out
}

function walls(): string {
  const ore = (x: number, y: number, c: string) => rect(x, y, 10, 10, c) + rect(x + 14, y + 8, 8, 8, c) + rect(x + 4, y + 16, 8, 6, c)
  return rect(0, 0, 120, HEIGHT, '#1a1412') + rect(1480, 0, 120, HEIGHT, '#1a1412') + rect(120, 0, 40, HEIGHT, '#1e1815') + rect(1440, 0, 40, HEIGHT, '#1e1815') +
    ore(40, 420, '#c08a5a') + ore(70, 640, '#c08a5a') + ore(1510, 300, '#c08a5a') + ore(1530, 560, '#cfc2b4') + ore(30, 220, '#cfc2b4')
}

export function dripstone(still = false): string {
  const defs = new Defs()
  const back = defs.vertical([[0, '#151110'], [0.6, '#211a17'], [1, '#2c231f']])
  const shaftFill = defs.horizontal([[0, '#e8d8c0', 0], [0.5, '#e8d8c0', 0.16], [1, '#e8d8c0', 0]])

  let hanging = ''
  ;[200, 330, 470, 560, 690, 850, 960, 1080, 1220, 1340].forEach((x, i) => {
    hanging += spike(x, 90 + Math.floor(hash(30, i) * 4) * 16, 80 + Math.floor(hash(29, i) * 6) * 40)
  })
  let rising = ''
  ;[[150, 180], [210, 100], [330, 70], [830, 120], [1000, 90], [1400, 220], [1470, 130]].forEach(([x, len]) => { rising += spike(x!, GROUND, len!, false) })
  // A full column, where one from above met one from below.
  const column = rect(900, 120, 44, GROUND - 120, '#7a6454') + rect(900, 120, 6, GROUND - 120, '#5a4a3e') + rect(890, GROUND - 60, 64, 60, '#8c7462') + rect(892, 120, 60, 50, '#8c7462')
  let pool = rect(380, GROUND - 4, 440, 30, '#3e6478', 'opacity="0.85"') + rect(380, GROUND - 4, 440, 4, '#8ab4c8', 'opacity="0.7"')
  for (let i = 0; i < 3; i += 1) pool += rect(440 + i * 120, GROUND + 4, 40, 2, '#a8c8d8', `class="shimmer" style="animation-duration:4s;animation-delay:-${i}s"`)
  const shaft = `<g class="breathe" style="animation-duration:12s"><path d="M560 0 L680 0 L860 ${GROUND} L520 ${GROUND}Z" fill="${shaftFill}"/></g>` +
    rect(560, 0, 120, 40, '#0e0b0a') + rect(580, 0, 80, 18, '#c8d8e0', 'opacity="0.5"')
  const dust = `<g opacity="0.6">${specks(14, { x: 560, y: 200, w: 220, h: 500 }, 31, '#e8dcc8', 3, 'rise')}</g>`

  const body =
    rect(0, 0, WIDTH, HEIGHT, back) +
    hills(defs, heights(25, 260, 140, 31), '#2e2420', '#3a2e28', 31) +
    shaft +
    ceiling(heights(25, 80, 70, 33), '#1a1412') +
    walls() + lichen(defs) + column + hanging +
    drip(342, 300, GROUND, 0) + drip(482, 260, GROUND, 1.2) + drip(702, 330, GROUND, 2.3) +
    terrain(defs, { top: '#7a6454', topDark: '#5e4c40', soil: '#3a2e26', specks: ['#43362c', '#30261f', '#4a3c30'] }, 31) +
    pool + rising + dust +
    mob('bat', 1010, 300, 5, 0) + mob('bat', 1240, 220, 4, 1.4) +
    mob('axolotl', MOB_LEFT + 40, GROUND, 6, 0.5)

  return svg('Dripstone Caves: pointed dripstone dripping into a still pool, copper in the walls, glow lichen, a shaft of daylight, two bats and an axolotl', defs, body, still, 0.36)
}
