// Frozen Peaks: jagged stone mountains capped in snow at a cold blue dawn. Packed ice, powder snow, wind
// blowing snow off the ridges, one goat up on a ledge and another down by you with a snow fox.

import { mob } from '../mobs'
import { Defs, GROUND, HEIGHT, MOB_LEFT, WIDTH, light, rect, specks, svg, terrain } from '../pixels'

/** A stepped mountain centred on `cx`: bare rock below, snow on the upper part, a lit edge on each step. */
function peak(cx: number, base: number, h: number, w: number, rock: string, snow: string): string {
  const steps = Math.floor(h / 24)
  let out = ''
  for (let i = 0; i < steps; i += 1) {
    const ww = Math.round((w * (1 - i / steps)) / 16) * 16
    const x = cx - ww / 2 + (i % 3 === 1 ? 8 : 0)
    const y = base - (i + 1) * 24
    const snowy = i > steps * 0.55
    out += rect(x, y, ww, 24, snowy ? snow : rock) + rect(x, y, 8, 24, snowy ? '#aab6c6' : 'rgba(0,0,0,0.18)')
    if (!snowy && i > steps * 0.35) out += rect(x + ww - 40, y, 40, 8, snow)
  }
  return out
}

function packedIce(x: number, h: number): string {
  return rect(x, GROUND - h, 64, h, '#8ab4d8') + rect(x, GROUND - h, 64, 6, '#c8e0f4') + rect(x + 8, GROUND - h + 12, 8, h - 20, '#b0d0ec') + rect(x + 48, GROUND - h + 20, 6, h - 30, '#6a98c0')
}

/** Snow blown off the ridges in short streaks. At rest they sit faintly in place. */
function gusts(): string {
  let out = '<style>.ow-gust{opacity:.5;animation:ow-gust 7s steps(56,end) infinite}@keyframes ow-gust{0%{transform:translateX(0);opacity:0}15%{opacity:.8}100%{transform:translateX(-360px);opacity:0}}</style>'
  for (let i = 0; i < 5; i += 1) out += `<g class="ow-gust" style="animation-delay:-${(i * 1.4).toFixed(1)}s">${rect(700 + i * 160, 300 + i * 40, 60, 4, '#f4f6fa')}${rect(740 + i * 160, 296 + i * 40, 30, 4, '#f4f6fa')}</g>`
  return out
}

export function peaks(still = false): string {
  const defs = new Defs()
  const sky = defs.vertical([[0, '#1a2438'], [0.5, '#3a4a66'], [0.85, '#8a98b0'], [1, '#c8b8b8']])

  const body =
    rect(0, 0, WIDTH, HEIGHT, sky) +
    specks(30, { x: 0, y: 0, w: WIDTH, h: 220 }, 71, '#e8eef8', 2, 'twinkle') +
    light(defs, 1300, 560, 300, '#f0c8b0', 0.3) +
    peak(300, 760, 420, 560, '#4a5468', '#c8d2e0') + peak(1250, 760, 500, 640, '#424c60', '#d0dae8') +
    peak(780, 820, 560, 620, '#5a6478', '#e6ecf4') +
    rect(820, 600, 110, 18, '#6a7488') + rect(820, 596, 110, 6, '#eef2f8') +
    mob('goat', 850, 596, 4, 0.6) +
    peak(80, GROUND, 260, 340, '#5e6878', '#eef2f8') + peak(1520, GROUND, 300, 360, '#5e6878', '#eef2f8') +
    gusts() +
    terrain(defs, { top: '#f2f5fa', topDark: '#c8d2e0', soil: '#6a7486', specks: ['#76808e', '#5e6878', '#8a94a2'] }, 71) +
    packedIce(480, 70) + packedIce(548, 46) + packedIce(1380, 56) +
    rect(620, GROUND - 10, 200, 10, '#f8fafe') + rect(640, GROUND - 16, 160, 6, '#f8fafe') +
    `<g opacity="0.8">${specks(40, { x: 200, y: 0, w: 1400, h: 140 }, 72, '#ffffff', 4, 'fall')}</g>` +
    mob('goat', MOB_LEFT + 30, GROUND, 6, 0) + mob('snowfox', MOB_LEFT + 150, GROUND, 5, 1.1)

  return svg('Frozen Peaks: jagged snowy mountains at a cold dawn, packed ice and powder snow, wind off the ridges, a goat on a ledge and another below with a snow fox', defs, body, still)
}
