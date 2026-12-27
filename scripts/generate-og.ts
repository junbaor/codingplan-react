#!/usr/bin/env node
/**
 * [INPUT]: 依赖 sharp 与 src/data/og-cards.json 单一真相源，读取 DATA_UPDATED_AT
 * [OUTPUT]: 全量或按 --agents、PNG 文件名生成 1200x630 分享图至 public/og/
 * [POS]: scripts 的社交分享图生成器，通过 npm run og 执行，产物受 check-content.ts 门禁校验
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

type Accent = 'cyan' | 'green' | 'blue' | 'orange' | 'purple' | 'red' | 'slate'

interface OgCardSpec {
  path: string
  file: string
  accent: Accent
  badge: string
  title: string
  highlight: string
  subtitle: string
  stats: Array<{ value: string; label: string }>
}

const W = 1200
const H = 630

const PALETTES: Record<Accent, { from: string; to: string; glow1: string; glow2: string; badgeBorder: string }> = {
  cyan: { from: '#22d3ee', to: '#34d399', glow1: '#22d3ee', glow2: '#34d399', badgeBorder: '#164e63' },
  green: { from: '#34d399', to: '#22d3ee', glow1: '#10b981', glow2: '#22d3ee', badgeBorder: '#065f46' },
  blue: { from: '#60a5fa', to: '#22d3ee', glow1: '#3b82f6', glow2: '#06b6d4', badgeBorder: '#1e3a8a' },
  orange: { from: '#fb923c', to: '#facc15', glow1: '#f97316', glow2: '#eab308', badgeBorder: '#7c2d12' },
  purple: { from: '#c084fc', to: '#60a5fa', glow1: '#a855f7', glow2: '#3b82f6', badgeBorder: '#581c87' },
  red: { from: '#f87171', to: '#fb923c', glow1: '#ef4444', glow2: '#f97316', badgeBorder: '#7f1d1d' },
  slate: { from: '#94a3b8', to: '#38bdf8', glow1: '#64748b', glow2: '#38bdf8', badgeBorder: '#334155' },
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

/** 估算中英文视觉加权宽度（CJK 计 2，ASCII 计 1） */
function visualWidth(text: string): number {
  let width = 0
  for (const ch of text) {
    width += ch.charCodeAt(0) > 0x2e7f ? 2 : 1
  }
  return width
}

function pickFontSize(text: string, maxPx: number, midPx: number, minPx: number, midAt: number, minAt: number): number {
  const w = visualWidth(text)
  if (w > minAt) return minPx
  if (w > midAt) return midPx
  return maxPx
}

function renderCardSvg(card: OgCardSpec, updatedMonth: string): string {
  const palette = PALETTES[card.accent]
  const badgeWidth = Math.min(680, Math.max(220, Math.round(visualWidth(card.badge) * 14.5 + 56)))
  const titleSize = pickFontSize(card.title, 76, 66, 56, 17, 23)
  const highlightSize = Math.min(pickFontSize(card.highlight, 70, 60, 50, 18, 25), Math.floor(1680 / visualWidth(card.highlight)))
  const subtitleSize = pickFontSize(card.subtitle, 26, 23, 21, 52, 66)

  const cardsMarkup = card.stats.slice(0, 3).map((stat, index) => {
    const x = 76 + index * 358
    const valueSize = Math.min(pickFontSize(stat.value, 36, 31, 26, 10, 14), Math.floor(430 / visualWidth(stat.value)))
    const labelSize = pickFontSize(stat.label, 20, 18, 16, 18, 24)
    const valueFill = index === 0 ? palette.from : '#f8fafc'
    return `
    <g>
      <rect x="${x}" y="430" width="332" height="132" rx="18" fill="#0f172a" fill-opacity="0.92" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="${x}" y="454" width="4" height="84" rx="2" fill="${index === 0 ? palette.from : '#334155'}"/>
      <text x="${x + 28}" y="492" font-family="SF Mono, Menlo, Courier New, PingFang SC, sans-serif" font-size="${valueSize}" font-weight="800" fill="${valueFill}">${escapeXml(stat.value)}</text>
      <text x="${x + 28}" y="534" font-family="PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="${labelSize}" font-weight="500" fill="#94a3b8">${escapeXml(stat.label)}</text>
    </g>`
  }).join('')

  return `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#06080d"/>
      <stop offset="100%" stop-color="#0b1220"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${palette.from}"/>
      <stop offset="100%" stop-color="${palette.to}"/>
    </linearGradient>
    <radialGradient id="glowTop" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${palette.glow1}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${palette.glow1}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowBottom" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${palette.glow2}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${palette.glow2}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#1e293b" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" opacity="0.28"/>
  <circle cx="1040" cy="110" r="340" fill="url(#glowTop)"/>
  <circle cx="150" cy="570" r="290" fill="url(#glowBottom)"/>
  <rect x="0" y="0" width="${W}" height="6" fill="url(#accent)"/>

  <rect x="76" y="58" width="${badgeWidth}" height="44" rx="22" fill="#0f172a" fill-opacity="0.9" stroke="${palette.badgeBorder}" stroke-width="1.5"/>
  <text x="104" y="87" font-family="SF Mono, Menlo, Courier New, PingFang SC, sans-serif" font-size="19" font-weight="700" fill="${palette.from}" letter-spacing="2">${escapeXml(card.badge)}</text>

  <text x="1124" y="87" text-anchor="end" font-family="SF Mono, Menlo, Courier New, monospace" font-size="22" font-weight="700" fill="#64748b">codingplan.org · ${escapeXml(updatedMonth)}</text>

  <text x="76" y="216" font-family="PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="${titleSize}" font-weight="900" fill="#f8fafc">${escapeXml(card.title)}</text>
  <text x="76" y="298" font-family="PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="${highlightSize}" font-weight="900" fill="url(#accent)">${escapeXml(card.highlight)}</text>
  <text x="76" y="366" font-family="PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="${subtitleSize}" font-weight="500" fill="#94a3b8">${escapeXml(card.subtitle)}</text>

  ${cardsMarkup}
</svg>`
}

async function main(): Promise<void> {
  const root = process.cwd()
  const versionText = await readFile(join(root, 'src/data/site-version.ts'), 'utf8')
  const updatedMonth = versionText.match(/DATA_UPDATED_AT\s*=\s*'(\d{4}-\d{2})/)?.[1] ?? '2026-12'
  const allCards = JSON.parse(await readFile(join(root, 'src/data/og-cards.json'), 'utf8')) as OgCardSpec[]
  const targets = new Set(process.argv.slice(2))
  for (const target of targets) {
    if (target !== '--agents' && !allCards.some(c => c.file === target)) throw Error(`未知 OG 文件 ${target}`)
  }
  const cards = allCards.filter(c => !targets.size || targets.has(c.file)
    || (targets.has('--agents') && /^\/(?:en\/)?agents(?:\/|$)/.test(c.path)))

  const outDir = join(root, 'public/og')
  await mkdir(outDir, { recursive: true })

  await Promise.all(
    cards.map(async (card) => {
      const svg = renderCardSvg(card, updatedMonth)
      const dest = join(outDir, card.file)
      await sharp(Buffer.from(svg))
        .png({ compressionLevel: 9, palette: true, quality: 92 })
        .toFile(dest)
    }),
  )

  console.log(`[generate-og] ✓ 已批量生成 ${cards.length} 张 1200x630 专属 OG 图 → public/og/`)
}

main().catch((err: unknown) => {
  console.error('[generate-og] 生成失败:', err)
  process.exit(1)
})
