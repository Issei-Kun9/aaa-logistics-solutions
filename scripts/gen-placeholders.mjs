import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '..', 'img')

const shots = [
  { file: 'hero-flatbed.svg', w: 1920, h: 1080, label: 'HERO — FLATBED HAULING EXCAVATOR · DUSK', hue: '#E8601C', dusk: true, truck: 'flatbed' },
  { file: 'svc-flatbed.svg', w: 1600, h: 900, label: 'SVC-01 — FLATBED TRANSPORT', hue: '#3D5A73', truck: 'flatbed' },
  { file: 'svc-stepdeck.svg', w: 1600, h: 900, label: 'SVC-02 — STEP-DECK HAULING', hue: '#3D5A73', truck: 'stepdeck' },
  { file: 'svc-lowboy.svg', w: 1600, h: 900, label: 'SVC-03 — RGN / LOWBOY', hue: '#3D5A73', truck: 'lowboy' },
  { file: 'svc-permits.svg', w: 1600, h: 900, label: 'SVC-04 — OVERSIZED PERMITTING + ESCORT', hue: '#FFC72C', truck: 'flatbed' },
  { file: 'svc-expedited.svg', w: 1600, h: 900, label: 'SVC-05 — EXPEDITED HEAVY HAUL', hue: '#E8601C', dusk: true, truck: 'flatbed' },
  { file: 'svc-warehouse.svg', w: 1600, h: 900, label: 'SVC-06 — WAREHOUSING / CROSS-DOCK', hue: '#3D5A73', truck: 'dock' },
  { file: 'home-inspection.svg', w: 1600, h: 900, label: 'PRE-TRIP INSPECTION', hue: '#3D5A73', truck: 'cab' },
  { file: 'ind-construction.svg', w: 1600, h: 900, label: 'CONSTRUCTION & HEAVY EQUIPMENT', hue: '#E8601C', truck: 'flatbed' },
  { file: 'ind-energy.svg', w: 1600, h: 900, label: 'ENERGY & WIND — TURBINE BLADE CONVOY', hue: '#FFC72C', truck: 'blade' },
  { file: 'ind-oilgas.svg', w: 1600, h: 900, label: 'OIL & GAS EQUIPMENT', hue: '#3D5A73', truck: 'lowboy' },
  { file: 'ind-manufacturing.svg', w: 1600, h: 900, label: 'MANUFACTURING & STEEL — COILS', hue: '#3D5A73', truck: 'coil' },
  { file: 'ind-agriculture.svg', w: 1600, h: 900, label: 'AGRICULTURE — COMBINE TRANSPORT', hue: '#FFC72C', truck: 'flatbed' },
  { file: 'ind-government.svg', w: 1600, h: 900, label: 'GOVERNMENT & INFRASTRUCTURE — BRIDGE BEAM', hue: '#3D5A73', truck: 'beam' },
  { file: 'fleet-lineup.svg', w: 1920, h: 720, label: 'FLEET LINEUP — YARD · SUNRISE', hue: '#E8601C', dusk: true, truck: 'lineup' },
  { file: 'about-team.svg', w: 1600, h: 900, label: 'ABOUT — TEAM & DRIVERS AT HQ', hue: '#3D5A73', truck: 'group' },
]

function truckSVG(type, x = 300, y = 560, scale = 1, color = '#1B1E22', accent = '#E8601C') {
  const s = scale
  const g = []
  const parts = []
  switch (type) {
    case 'cab': {
      parts.push(
        `<rect x="${x}" y="${y}" width="180" height="120" rx="4"/>`,
        `<path d="M${x + 40} ${y} h140 l40 40 v80 h-40 v-80 h-140 z"/>`,
        `<circle cx="${x + 100}" cy="${y + 140}" r="34"/>`,
        `<circle cx="${x + 100}" cy="${y + 140}" r="16" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'flatbed': {
      const tx = x + 200, ty = y + 30
      parts.push(
        `<path d="M${x} ${ty + 40} h180 v-40 h120 v40 h${tx - x - 300}"/>`,
        `<rect x="${tx}" y="${ty}" width="340" height="52"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 90}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 90}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 260}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 260}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'stepdeck': {
      const ty = y + 20
      parts.push(
        `<path d="M${x} ${ty + 20} h160 v-20 h120 v20 h80 v20 h400 v-40 h-600 z"/>`,
        `<rect x="${x + 480}" y="${ty - 30}" width="300" height="44"/>`,
        `<circle cx="${x + 60}" cy="${ty + 42}" r="30"/>`,
        `<circle cx="${x + 60}" cy="${ty + 42}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${x + 500}" cy="${ty + 42}" r="30"/>`,
        `<circle cx="${x + 500}" cy="${ty + 42}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${x + 740}" cy="${ty + 42}" r="30"/>`,
        `<circle cx="${x + 740}" cy="${ty + 42}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'lowboy': {
      const ty = y + 10
      parts.push(
        `<path d="M${x} ${ty + 30} h180 v-40 h60 v30 h420 v20 h-80 v-20 h-40 v40 h-80 z"/>`,
        `<rect x="${x + 470}" y="${ty - 60}" width="280" height="46"/>`,
        `<circle cx="${x + 90}" cy="${ty + 52}" r="34"/>`,
        `<circle cx="${x + 90}" cy="${ty + 52}" r="15" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${x + 420}" cy="${ty + 52}" r="34"/>`,
        `<circle cx="${x + 420}" cy="${ty + 52}" r="15" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${x + 680}" cy="${ty + 52}" r="34"/>`,
        `<circle cx="${x + 680}" cy="${ty + 52}" r="15" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'blade': {
      const tx = x + 200, ty = y + 20
      parts.push(
        `<path d="M${x} ${ty + 40} h180 v-40 h120 v40 h${tx - x - 300}"/>`,
        `<path d="M${tx + 10} ${ty} q200 90 440 110 l-60 26 q-220 -20 -390 -96 z" opacity="0.9"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 150}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 150}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 360}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 360}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'coil': {
      const tx = x + 200, ty = y + 30
      parts.push(
        `<path d="M${x} ${ty + 40} h180 v-40 h120 v40 h${tx - x - 300}"/>`,
        `<circle cx="${tx + 160}" cy="${ty}" r="46" stroke="${accent}" stroke-width="6" fill="none"/>`,
        `<circle cx="${tx + 160}" cy="${ty}" r="26" stroke="#B9C2CB" stroke-width="6" fill="none"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 110}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 110}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 300}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 300}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'beam': {
      const tx = x + 200, ty = y + 30
      parts.push(
        `<path d="M${x} ${ty + 40} h180 v-40 h120 v40 h${tx - x - 300}"/>`,
        `<rect x="${tx}" y="${ty}" width="340" height="42"/>`,
        `<rect x="${tx}" y="${ty + 42}" width="340" height="10" fill="${accent}" opacity="0.6"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${x + 70}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 110}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 110}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
        `<circle cx="${tx + 300}" cy="${ty + 62}" r="30"/>`,
        `<circle cx="${tx + 300}" cy="${ty + 62}" r="13" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'dock': {
      parts.push(
        `<rect x="${x - 120}" y="${y - 40}" width="200" height="200" stroke="#454C52" stroke-width="3" fill="none"/>`,
        `<rect x="${x - 60}" y="${y + 40}" width="80" height="120"/>`,
        `<rect x="${x + 60}" y="${y + 10}" width="300" height="40"/>`,
        `<circle cx="${x + 250}" cy="${y + 74}" r="16" stroke="${accent}" stroke-width="3" fill="none"/>`,
      )
      break
    }
    case 'lineup': {
      for (let i = 0; i < 5; i++) {
        const px = x + i * 220
        parts.push(
          `<rect x="${px}" y="${y - 10}" width="140" height="80" rx="3"/>`,
          `<path d="M${px + 10} ${y - 10} h110 l26 26 v54 h-26 v-54 h-110 z"/>`,
          `<circle cx="${px + 40}" cy="${y + 90}" r="24"/>`,
          `<circle cx="${px + 40}" cy="${y + 90}" r="10" stroke="${accent}" stroke-width="2" fill="none"/>`,
          `<circle cx="${px + 110}" cy="${y + 90}" r="24"/>`,
          `<circle cx="${px + 110}" cy="${y + 90}" r="10" stroke="${accent}" stroke-width="2" fill="none"/>`,
        )
      }
      break
    }
    case 'group': {
      const people = [
        [x, y + 40], [x + 90, y - 20], [x + 180, y + 50], [x + 280, y - 10], [x + 380, y + 40],
      ]
      for (const [px, py] of people) {
        parts.push(`<circle cx="${px}" cy="${py - 34}" r="20"/>`)
        parts.push(`<rect x="${px - 24}" y="${py - 8}" width="48" height="70" rx="4"/>`)
      }
      parts.push(`<rect x="${x + 130}" y="${y + 110}" width="240" height="46" rx="3"/>`)
      break
    }
  }
  g.push(`<g fill="${color}" stroke="${color}" stroke-width="3">${parts.join('')}</g>`)
  return g.join('')
}

function scanTexture() {
  let out = ''
  for (let i = 0; i < 26; i++) out += `<rect x="0" y="${i * 42}" width="1920" height="1.5" fill="#FFFFFF" opacity="0.028"/>`
  return out
}

function build(s) {
  const { w, h } = s
  const gradient = s.dusk
    ? `x1="0" y1="0" x2="0" y2="1"`
    : `x1="0" y1="0" x2="1" y2="1"`
  const stops = s.dusk
    ? `<stop offset="0" stop-color="#101317"/><stop offset="0.55" stop-color="#1B2329"/><stop offset="1" stop-color="#332016"/>`
    : `<stop offset="0" stop-color="#14171A"/><stop offset="1" stop-color="#20262C"/>`
  const wheelY = s.truck === 'lineup' ? 430 : s.truck === 'group' ? 520 : 660
  const wheelX = s.truck === 'dock' || s.truck === 'group' ? 700 : 640
  const glow = `<radialGradient id="glow" cx="0.75" cy="0.3" r="0.7"><stop offset="0" stop-color="${s.hue}" stop-opacity="0.20"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" ${gradient}>${stops}</linearGradient>
    ${glow}
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  ${scanTexture()}
  <line x1="0" y1="${h - 2}" x2="${w}" y2="${h - 2}" stroke="#000" stroke-width="6" opacity="0.55"/>
  <line x1="0" y1="${h - 26}" x2="${w}" y2="${h - 26}" stroke="#E8601C" stroke-width="2" opacity="0.35"/>
  ${s.truck !== 'none' ? truckSVG(s.truck, wheelX, wheelY, 1, '#171B1F', s.hue) : ''}
  <g fill="${s.hue}">
    <rect x="48" y="${h - 128}" width="10" height="72"/>
  </g>
  <text x="78" y="${h - 78}" font-family="monospace" font-size="34" font-weight="700" fill="#F0F0EE">${s.label}</text>
  <text x="78" y="${h - 40}" font-family="monospace" font-size="22" fill="${s.hue}" letter-spacing="2">IMG PLACEHOLDER · REPLACE WITH STOCK SHOT</text>
  <text x="${w - 420}" y="70" font-family="monospace" font-size="20" fill="#8A9299" letter-spacing="3">AAA-LOGISTICS / ${s.file}</text>
</svg>
`
}

mkdirSync(OUT, { recursive: true })
for (const s of shots) writeFileSync(join(OUT, s.file), build(s))
console.log(`wrote ${shots.length} placeholders -> ${OUT}`)
