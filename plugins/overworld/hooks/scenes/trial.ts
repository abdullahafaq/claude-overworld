// Trial Chambers: a buried hall of tuff brick and copper. Copper bulbs glow on the pillars, one wall is fresh
// copper and the other has gone green, a trial spawner flickers in its cage, a vault waits with its keyhole
// lit, wind charges drift up, and a breeze spins over the floor beside a bogged.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, hash, light, rect, specks, svg } from '../pixels'

function tuffWall(): string {
  let out = rect(0, 0, WIDTH, GROUND, '#4e504a')
  for (let r = 0, y = 0; y < GROUND; r += 1, y += 24) {
    out += rect(0, y, WIDTH, 2, '#3e403a')
    for (let x = (r % 2) * 32; x < WIDTH; x += 64) out += rect(x, y, 2, 24, '#3e403a')
  }
  return out + rect(0, 0, WIDTH, 120, '#2e302c') + rect(0, 120, WIDTH, 10, '#6a5240')
}

/** A wall of cut copper on a 32px grid, optionally with patches of green patina. */
function copperPanel(x: number, y: number, w: number, h: number, base: string, line: string, patina = ''): string {
  let out = rect(x, y, w, h, base)
  for (let xx = x; xx < x + w; xx += 32) out += rect(xx, y, 2, h, line)
  for (let yy = y; yy < y + h; yy += 32) out += rect(x, yy, w, 2, line)
  if (patina) for (let i = 0; i < 18; i += 1) out += rect(x + Math.floor(hash(x, i) * (w / 8)) * 8, y + Math.floor(hash(i, x) * (h / 8)) * 8, 16, 8, patina)
  return out + rect(x, y + h + 10, w, 24, '#2a2c28')
}

function bulb(defs: Defs, x: number, y: number, delay: number): string {
  return rect(x, y, 28, 28, '#8a5236') + rect(x + 4, y + 4, 20, 20, '#3a2a22') +
    `<g class="breathe" style="animation-duration:5s;animation-delay:-${delay}s">${light(defs, x + 14, y + 14, 90, '#ffbe78', 0.3)}${rect(x + 8, y + 8, 12, 12, '#ffd8a0')}</g>`
}

function pillar(x: number): string {
  return rect(x, 180, 72, GROUND - 180, '#5e605a') + rect(x - 8, 180, 88, 20, '#6c6e68') + rect(x - 8, GROUND - 24, 88, 24, '#6c6e68') + rect(x + 10, 220, 6, GROUND - 260, '#4e504a')
}

function archway(defs: Defs): string {
  return rect(560, 300, 420, GROUND - 300, '#141513') + rect(520, 260, 500, 40, '#5a5c56') + rect(540, 300, 20, GROUND - 300, '#5a5c56') + rect(980, 300, 20, GROUND - 300, '#5a5c56') +
    rect(600, 340, 340, GROUND - 340, '#1c1e1b') + light(defs, 770, 600, 260, '#6a7a8a', 0.12)
}

/** The trial spawner: a dark cage with a flame breathing inside it. */
function spawner(defs: Defs, x: number): string {
  let bars = rect(x, GROUND - 96, 96, 10, '#5a5c58') + rect(x, GROUND - 10, 96, 10, '#5a5c58')
  for (let i = 0; i < 4; i += 1) bars += rect(x + 8 + i * 24, GROUND - 88, 8, 80, '#4a4c48')
  return rect(x, GROUND - 96, 96, 96, '#1e201e') +
    `<g class="pulse" style="animation-duration:3s">${light(defs, x + 48, GROUND - 48, 110, '#ff9a4a', 0.35)}${rect(x + 32, GROUND - 64, 32, 40, '#ffa24a')}${rect(x + 40, GROUND - 76, 16, 16, '#ffd27a')}</g>` +
    bars
}

/** The vault, its keyhole lit up and waiting for a key. */
function vault(defs: Defs, x: number): string {
  return rect(x, GROUND - 80, 80, 80, '#3a3c38') + rect(x + 6, GROUND - 74, 68, 68, '#4a4c48') + rect(x, GROUND - 80, 80, 8, '#6a6c66') +
    `<g class="breathe" style="animation-duration:6s">${light(defs, x + 40, GROUND - 40, 50, '#8ad0ff', 0.3)}${rect(x + 32, GROUND - 54, 16, 24, '#a8dcff')}</g>` + rect(x + 36, GROUND - 46, 8, 8, '#2a3a4a')
}

function windCharges(): string {
  let out = ''
  for (let i = 0; i < 6; i += 1) {
    const x = 760 + hash(41, i) * 600
    const y = 560 + hash(42, i) * 220
    out += `<g class="rise" style="animation-duration:9s;animation-delay:-${(i * 1.5).toFixed(1)}s">${rect(x, y, 14, 4, '#d8e4ff')}${rect(x + 10, y - 6, 4, 8, '#d8e4ff')}${rect(x - 4, y + 4, 8, 4, '#b8ccf0')}</g>`
  }
  return out
}

function floor(): string {
  let out = rect(0, GROUND, WIDTH, HEIGHT - GROUND, '#3c3e3a')
  for (let x = 0; x < WIDTH; x += 48) for (let y = GROUND; y < HEIGHT; y += 48) if (((x + y) / 48) % 2 === 0) out += rect(x, y, 48, 48, '#454742')
  return out + rect(0, GROUND, WIDTH, 8, '#6a5240') + rect(0, GROUND + 8, WIDTH, 4, '#2a2c28')
}

export function trial(still = false): string {
  const defs = new Defs()

  const body =
    tuffWall() +
    copperPanel(120, 200, 300, 260, '#8a5a40', '#6e4632') +
    copperPanel(1160, 200, 300, 260, '#5a8a7a', '#467060', '#6a9a88') +
    archway(defs) + pillar(440) + pillar(1060) +
    bulb(defs, 462, 260, 0) + bulb(defs, 1082, 260, 2.2) + bulb(defs, 250, 140, 1.1) + bulb(defs, 1300, 140, 3.3) +
    floor() + spawner(defs, 220) + vault(defs, 1320) +
    windCharges() +
    `<g opacity="0.5">${specks(16, { x: 100, y: 200, w: 1400, h: 600 }, 43, '#c8ccc0', 3, 'rise')}</g>` +
    mob('breeze', MOB_LEFT + 10, GROUND - 40, 6, 0) + mob('bogged', MOB_LEFT + 130, GROUND, 6, 1.2)

  return svg('Trial Chambers: a buried hall of tuff and copper, glowing copper bulbs, a trial spawner and a vault, a breeze spinning beside a bogged', defs, body, still, 0.34)
}
