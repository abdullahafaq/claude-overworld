// Village: a village at night under a full moon. Plank houses on cobblestone with warm windows, the bell
// swinging on its post, a well, a wheat field moving in the wind, torches along the path, and the iron
// golem keeping watch beside a villager.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, heights, hills, light, rect, specks, svg, terrain } from '../pixels'

function house(defs: Defs, x: number, w: number, h: number, delay: number): string {
  let out = rect(x, GROUND - 40, w, 40, '#6a6a66')
  for (let i = 0; i < w; i += 20) out += rect(x + i, GROUND - 40 + ((i / 20) % 2) * 20, 18, 18, '#7a7a74')
  out += rect(x, GROUND - h, w, h - 40, '#a8804e')
  for (let y = GROUND - h; y < GROUND - 40; y += 16) out += rect(x, y, w, 2, '#8a6a3e')
  out += rect(x, GROUND - h, 12, h, '#6a4a2e') + rect(x + w - 12, GROUND - h, 12, h, '#6a4a2e')
  for (let i = 0; i < 4; i += 1) out += rect(x - 16 + i * 16, GROUND - h - 18 - i * 18, w + 32 - i * 32, 18, '#5a3e28')
  out += rect(x + w / 2 - 16, GROUND - 64, 32, 64, '#4a3220')
  out += `<g class="breathe" style="animation-duration:9s;animation-delay:-${delay}s">${light(defs, x + 34, GROUND - h + 40, 60, '#ffc878', 0.35)}${rect(x + 20, GROUND - h + 26, 28, 28, '#ffd898')}</g>` +
    rect(x + 32, GROUND - h + 26, 4, 28, '#6a4a2e')
  return out
}

function torch(defs: Defs, x: number, delay: number): string {
  return rect(x, GROUND - 60, 8, 60, '#6a4a2e') + rect(x - 2, GROUND - 66, 12, 8, '#3a2a1e') +
    `<g class="pulse" style="animation-delay:-${delay}s">${light(defs, x + 4, GROUND - 74, 46, '#ffb860', 0.55)}${rect(x, GROUND - 80, 8, 12, '#ffcc70')}</g>`
}

function bell(): string {
  return rect(760, GROUND - 160, 10, 160, '#5a3e28') + rect(860, GROUND - 160, 10, 160, '#5a3e28') + rect(750, GROUND - 170, 130, 14, '#6a4a2e') +
    `<g class="sway" style="animation-duration:5s">${rect(812, GROUND - 156, 6, 12, '#3a2a1e')}${rect(796, GROUND - 144, 38, 30, '#d8b048')}${rect(790, GROUND - 118, 50, 8, '#b89030')}</g>`
}

function well(): string {
  return rect(620, GROUND - 50, 90, 50, '#6a6a66') + rect(620, GROUND - 50, 90, 8, '#8a8a84') + rect(632, GROUND - 42, 66, 10, '#3a5a8a') +
    rect(624, GROUND - 120, 8, 70, '#6a4a2e') + rect(698, GROUND - 120, 8, 70, '#6a4a2e') + rect(614, GROUND - 130, 102, 14, '#5a3e28')
}

function wheat(): string {
  let out = rect(1290, GROUND - 6, 280, 6, '#4a3420') + rect(1280, GROUND - 10, 8, 10, '#6a4a2e') + rect(1572, GROUND - 10, 8, 10, '#6a4a2e')
  for (let x = 1300; x < 1560; x += 16) out += `<g class="sway" style="animation-duration:6s;animation-delay:-${(x / 16) % 5}s">${rect(x, GROUND - 34, 4, 30, '#a8a04a')}${rect(x - 2, GROUND - 44, 8, 12, '#d8c060')}</g>`
  return out
}

export function village(still = false): string {
  const defs = new Defs()
  const sky = defs.vertical([[0, '#0c1020'], [0.6, '#182038'], [1, '#283050']])

  const body =
    rect(0, 0, WIDTH, HEIGHT, sky) +
    specks(70, { x: 0, y: 0, w: WIDTH, h: 460 }, 91, '#e8ecff', 3, 'twinkle') +
    light(defs, 1240, 150, 140, '#f0f0e0', 0.25) + rect(1212, 122, 56, 56, '#eeeee0') + rect(1226, 136, 10, 10, '#d4d4c4') +
    hills(defs, heights(25, 220, 90, 91), '#141a2a', '#1c2436', 91) +
    house(defs, 120, 200, 210, 0) + house(defs, 380, 150, 170, 3) + house(defs, 960, 180, 230, 5) +
    well() + bell() + wheat() +
    torch(defs, 340, 0) + torch(defs, 590, 1.1) + torch(defs, 920, 2.2) + torch(defs, 1220, 0.6) +
    terrain(defs, { top: '#4a7a3a', topDark: '#3a5e2e', soil: '#4a3420', specks: ['#3e2c1a', '#56402a', '#46321e'], tufts: '#5a8a46' }, 91) +
    rect(560, GROUND, 360, 12, '#8a7a5a') + rect(560, GROUND + 12, 360, 4, '#6a5a40') +
    mob('golem', MOB_LEFT - 10, GROUND, 6, 0) + mob('villager', MOB_LEFT + 110, GROUND, 6, 1.2)

  return svg('Village: a village at night, lit windows, a swinging bell, a well, a wheat field and torches, an iron golem on watch beside a villager', defs, body, still)
}
