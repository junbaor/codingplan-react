#!/usr/bin/env node
/**
 * [INPUT]: 依赖 node:fs/promises 与 node:path，读取 src/data、app、scripts、src/components 源码及 .next/server/app 构建产物
 * [OUTPUT]: 对外提供全站内容与架构硬门禁（推广参数、中英过期促销、单文件≤800行、GEB L2/L3 同构、OG 图实存、站内 URL 解析与断链、英文客服邮箱免边缘重写、hreflang 去重/双向对称/HTML-sitemap 一致、sitemap 同源与反抄袭注入）
 * [POS]: scripts 的自动化形式化校验门禁，被 npm run check 与 npm run build 强制调用，违规时非零退出阻断发布
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { access, readdir, readFile, stat } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

const ROOT = process.cwd()
const POSTBUILD = process.argv.includes('--postbuild')
const MAX_LINES = 800
const GEB_MARKER = '[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md'
const ANTI_PIRACY_COMMENT = '<!-- 抄我网页，替我挡灾 -->'
const SITE_URL = 'https://codingplan.org'

const REQUIRED_AFFILIATES: Array<{ name: string; token: string; file: string }> = [
  { name: '智谱国内推广码', token: 'ic=TOFGVCLIVG', file: 'src/data/plans.ts' },
  { name: '智谱国际推广码', token: 'ic=Q2I4GGSKVU', file: 'src/data/plans-en.ts' },
  { name: '英文优惠页智谱推广码', token: 'ic=Q2I4GGSKVU', file: 'src/data/deals-en.ts' },
  { name: '阿里云百炼推广码', token: 'userCode=j0hv8tuh', file: 'src/data/plans.ts' },
  { name: 'OpenCode Go 推广码', token: 'ref=JBT5KJRCD4', file: 'src/data/plans.ts' },
  { name: 'MiniMax 推广码', token: 'code=GhZIakShS0', file: 'src/data/plans.ts' },
  { name: '火山方舟 Coding 推广码', token: 'ac=MMAP8JTTCAQ2&rc=33BB3T98', file: 'src/data/plans.ts' },
  { name: '火山方舟 Agent 推广码', token: 'ac=MMAP8JTTCAQ2&rc=33BB3T98', file: 'src/data/plans-extra.ts' },
  { name: 'Kimi 国际追踪码', token: 'track_id=a7532112-efe3-4c65-a4e5-ae441848b1c5', file: 'src/data/plans-en.ts' },
  { name: '白云智算推荐码', token: 'referralCode=KctW2lcraE', file: 'src/data/plans.ts' },
  { name: 'Qoder 推荐码', token: 'eoGXJ3J7rC3r1faxoxVeoERBoXnbLCxl', file: 'src/data/hubs.ts' },
  { name: 'WorkBuddy 邀请码', token: 'boeaodw2co0', file: 'src/data/hubs.ts' },
  { name: 'TRAE 邀请码', token: 'VUPSYKYLX55Y', file: 'src/data/hubs.ts' },
]

const BANNED_STALE_TERMS = ['早鸟', '24 款', '32 款', '10 月 31']

const errors: string[] = []
const notes: string[] = []

function fail(scope: string, message: string): void {
  errors.push(`[${scope}] ${message}`)
}

async function exists(target: string): Promise<boolean> {
  try {
    await access(target)
    return true
  } catch {
    return false
  }
}

async function walk(dir: string, predicate: (name: string) => boolean): Promise<string[]> {
  if (!(await exists(dir))) return []
  const entries = await readdir(dir, { withFileTypes: true })
  const results: string[] = []
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...(await walk(full, predicate)))
    } else if (predicate(entry.name)) {
      results.push(full)
    }
  }
  return results
}

async function checkSourceGates(): Promise<string> {
  // 1. DATA_UPDATED_AT 格式检查
  const versionText = await readFile(join(ROOT, 'src/data/site-version.ts'), 'utf8')
  const dateMatch = versionText.match(/DATA_UPDATED_AT\s*=\s*'(\d{4}-\d{2}-\d{2})'/)
  if (!dateMatch) {
    fail('site-version', '未找到合法 YYYY-MM-DD 格式的 DATA_UPDATED_AT')
    return '1970-01-01'
  }
  const updatedAt = dateMatch[1]
  notes.push(`DATA_UPDATED_AT = ${updatedAt}`)

  // 2. 推广与邀请参数完整性断言
  for (const item of REQUIRED_AFFILIATES) {
    const text = await readFile(join(ROOT, item.file), 'utf8')
    if (!text.includes(item.token)) {
      fail('affiliate', `${item.name}（${item.token}）在 ${item.file} 中缺失`)
    }
  }
  notes.push(`推广/邀请参数校验 ${REQUIRED_AFFILIATES.length}/${REQUIRED_AFFILIATES.length}`)

  // 3. 单文件 ≤ 800 行 & GEB L3 文件头完整性
  const codeDirs = ['src/data', 'src/components', 'app', 'scripts']
  let checkedFiles = 0
  for (const dir of codeDirs) {
    const files = await walk(join(ROOT, dir), (name) => name.endsWith('.ts') || name.endsWith('.tsx'))
    for (const file of files) {
      checkedFiles++
      const rel = relative(ROOT, file)
      const content = await readFile(file, 'utf8')
      const lineCount = content.split('\n').length
      if (lineCount > MAX_LINES) {
        fail('line-limit', `${rel} 行数 ${lineCount} 超过 ${MAX_LINES} 行上限`)
      }
      if (!content.includes(GEB_MARKER)) {
        fail('geb-l3', `${rel} 缺少 GEB L3 固定标记「${GEB_MARKER}」`)
      }
    }
  }
  notes.push(`源码规模与 GEB L3 校验 ${checkedFiles} 个文件`)

  // 3.5 GEB L2 成员清单同构与幽灵条目校验（扁平代码目录）
  const flatL2Dirs = ['src/data', 'src/components', 'scripts']
  let checkedL2 = 0
  for (const dir of flatL2Dirs) {
    const absDir = join(ROOT, dir)
    const entries = await readdir(absDir, { withFileTypes: true })
    const actualFiles = new Set(
      entries
        .filter((e) => e.isFile() && /\.(?:ts|tsx|json)$/.test(e.name))
        .map((e) => e.name),
    )
    const l2Doc = await readFile(join(absDir, 'AGENTS.md'), 'utf8')
    const listedFiles = new Set(
      [...l2Doc.matchAll(/^([A-Za-z0-9_.-]+\.(?:ts|tsx|json)):/gm)].map((m) => m[1]),
    )
    for (const fileName of actualFiles) {
      if (!listedFiles.has(fileName)) {
        fail('geb-l2', `${dir}/AGENTS.md 遗漏现存文件「${fileName}」`)
      }
    }
    for (const listed of listedFiles) {
      if (!actualFiles.has(listed)) {
        fail('geb-l2', `${dir}/AGENTS.md 存在幽灵条目「${listed}」（目录中已不存在）`)
      }
    }
    checkedL2 += actualFiles.size
  }
  notes.push(`GEB L2 成员同构校验 ${flatL2Dirs.length} 模块 / ${checkedL2} 文件`)

  // 4. 历史过时词扫描（src/data）
  const dataFiles = await walk(join(ROOT, 'src/data'), (name) => name.endsWith('.ts'))
  for (const file of dataFiles) {
    const rel = relative(ROOT, file)
    const content = await readFile(file, 'utf8')
    for (const term of BANNED_STALE_TERMS) {
      if (content.includes(term)) {
        fail('stale-term', `${rel} 包含已清理的过时表述「${term}」`)
      }
    }
  }

  // 5. 中英文 deals 有效优惠区过期日期检查
  const refDate = new Date(`${updatedAt}T00:00:00Z`)
  const dealChecks: Array<{ file: string; splitMarker: string; regex: RegExp }> = [
    { file: 'src/data/deals.ts', splitMarker: '已过期促销避坑提醒', regex: /至\s*(202\d)[/-](\d{1,2})[/-](\d{1,2})/g },
    { file: 'src/data/deals-en.ts', splitMarker: 'Expired Promos to Avoid', regex: /(?:through|ends|until)\s+(202\d)[/-](\d{1,2})[/-](\d{1,2})/gi },
  ]
  for (const check of dealChecks) {
    const text = await readFile(join(ROOT, check.file), 'utf8')
    const activePart = text.split(check.splitMarker)[0] ?? text
    for (const match of activePart.matchAll(check.regex)) {
      const [, y, m, d] = match
      const iso = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
      if (new Date(`${iso}T00:00:00Z`) < refDate) {
        fail('expired-deal', `${check.file} 有效优惠区包含已过期日期「${match[0]}」（早于 ${updatedAt}）`)
      }
    }
  }

  // 6. 专属 OG 图清单与产物实存校验
  const ogCards = JSON.parse(await readFile(join(ROOT, 'src/data/og-cards.json'), 'utf8')) as Array<{ path: string; file: string }>
  const seenOgPaths = new Set<string>()
  for (const card of ogCards) {
    if (seenOgPaths.has(card.path)) {
      fail('og', `src/data/og-cards.json 存在重复路由「${card.path}」`)
    }
    seenOgPaths.add(card.path)
    const imgPath = join(ROOT, 'public/og', card.file)
    if (!(await exists(imgPath))) {
      fail('og', `缺少 OG 图产物 public/og/${card.file}（请运行 npm run og）`)
    } else {
      const info = await stat(imgPath)
      if (info.size < 1024) {
        fail('og', `public/og/${card.file} 文件异常过小（${info.size} bytes）`)
      }
    }
  }
  notes.push(`专属 OG 图产物校验 ${ogCards.length} 张`)

  return updatedAt
}

// Next 生成的 HTML/XML 标签：支持属性顺序、大小写、单双引号；忽略注释与 RSC script 文本。
function attributes(tag: string): Map<string, string> {
  const attrs = new Map<string, string>()
  for (const m of tag.replace(/^<[^\s/>]+/, '').matchAll(/([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    attrs.set(m[1].toLowerCase(), (m[2] ?? m[3] ?? m[4]).replace(/&(?:amp|#38|#x26);/gi, '&'))
  }
  return attrs
}

function normalizedPath(path: string): string {
  return path.replace(/\/+$/, '') || '/'
}

function addAlternate(map: Map<string, string>, lang: string, href: string, source: string, base: string): void {
  const key = lang.trim().toLowerCase()
  const url = new URL(href, base).href
  if (map.has(key)) {
    fail('hreflang', `${source} 重复 hreflang="${key}": ${map.get(key)} 与 ${url}`)
    return
  }
  map.set(key, url)
}

// 只处理 next.config.ts 当前使用的固定路径和单个 :slug 模板（包括 .html 后缀）。
function redirectTarget(path: string, redirects: Array<{ source: string; destination: string }>): string | undefined {
  for (const { source, destination } of redirects) {
    if (source === path) return destination
    if (!source.includes(':slug')) continue
    const [prefix, suffix] = source.split(':slug')
    if (!path.startsWith(prefix) || !path.endsWith(suffix)) continue
    const slug = path.slice(prefix.length, suffix ? -suffix.length : undefined)
    if (slug && !slug.includes('/')) return destination.replace(':slug', slug)
  }
  return undefined
}

async function checkPostbuildGates(updatedAt: string): Promise<void> {
  const appOutDir = join(ROOT, '.next/server/app')
  const sitemapPath = join(appOutDir, 'sitemap.xml.body')
  if (!(await exists(sitemapPath))) {
    if (POSTBUILD) {
      fail('postbuild', `未找到 ${relative(ROOT, sitemapPath)}，请先执行 next build`)
    } else {
      notes.push('未检测到 .next 构建产物，已跳过 HTML/sitemap 产物门禁（运行 npm run check:build 执行全量检验）')
    }
    return
  }

  // 1. Sitemap 同源性校验
  const sitemapXml = await readFile(sitemapPath, 'utf8')
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  const lastmods = new Set([...sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].trim()))
  if (locs.length === 0) {
    fail('sitemap', 'sitemap.xml 中未解析到任何 <loc>')
  }
  const expectedLastmod = `${updatedAt}T00:00:00.000Z`
  if (lastmods.size !== 1 || !lastmods.has(expectedLastmod)) {
    fail('sitemap', `sitemap.xml lastmod（${[...lastmods].join(', ')}）与 DATA_UPDATED_AT（${expectedLastmod}）不一致`)
  }

  const origin = new URL(SITE_URL).origin
  const htmlFiles = (await walk(appOutDir, (name) => name.endsWith('.html')))
    .filter((file) => !relative(appOutDir, file).split(sep).some((part) => part.startsWith('_')))
  const pagePaths = new Set(htmlFiles.map((file) => {
    const rel = relative(appOutDir, file).split(sep).join('/')
    return rel === 'index.html' ? '/' : `/${rel.slice(0, -5)}`
  }))
  const validPaths = new Set<string>([...pagePaths, '/robots.txt', '/sitemap.xml'])
  const publicDir = join(ROOT, 'public')
  for (const file of await walk(publicDir, () => true)) {
    validPaths.add(`/${relative(publicDir, file).split(sep).join('/')}`)
  }

  // Sitemap 声明不能自己证明路由存在：以静态 HTML 实际产物为准。
  const sitemapAlternates = new Map<string, Map<string, string>>()
  for (const entry of sitemapXml.matchAll(/<url(?:\s[^>]*)?>([\s\S]*?)<\/url>/g)) {
    const loc = entry[1].match(/<loc>([^<]+)<\/loc>/)?.[1].trim()
    if (!loc) continue
    const url = new URL(loc)
    if (url.origin !== origin || !pagePaths.has(normalizedPath(url.pathname))) {
      fail('sitemap', `<loc> 非本站已生成页面: ${loc}`)
    }
    if (sitemapAlternates.has(url.href)) fail('sitemap', `重复 <loc>: ${loc}`)
    const altMap = new Map<string, string>()
    for (const match of entry[1].matchAll(/<xhtml:link\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
      const attrs = attributes(match[0])
      const lang = attrs.get('hreflang')
      const href = attrs.get('href')
      if (attrs.get('rel')?.toLowerCase() === 'alternate' && lang && href) {
        addAlternate(altMap, lang, href, `sitemap ${loc}`, url.href)
      }
    }
    sitemapAlternates.set(url.href, altMap)
  }

  const nextConfigText = await readFile(join(ROOT, 'next.config.ts'), 'utf8')
  const redirects = [...nextConfigText.matchAll(/source:\s*'([^']+)'\s*,\s*destination:\s*'([^']+)'/g)]
    .map((m) => ({ source: m[1], destination: m[2] }))
  function validLink(url: URL): boolean {
    const seen = new Set<string>()
    while (url.origin === origin) {
      const path = normalizedPath(url.pathname)
      if (validPaths.has(path) || path.startsWith('/_next/')) return true
      if (seen.has(path)) return false
      seen.add(path)
      const target = redirectTarget(path, redirects)
      if (!target) return false
      url = new URL(target, SITE_URL)
    }
    return true // 外站及外站重定向不在离线门禁的可达性范围内。
  }

  // 1.5 验证 og-cards.json 路由无幽灵条目
  const ogCards = JSON.parse(await readFile(join(ROOT, 'src/data/og-cards.json'), 'utf8')) as Array<{ path: string; file: string }>
  for (const card of ogCards) {
    if (!validPaths.has(card.path)) {
      fail('og', `src/data/og-cards.json 指向不存在路由「${card.path}」`)
    }
  }

  // 2. 全站 HTML 0 断链 + 反抄袭注入 + og:image 实存 + canonical/hreflang 对称性校验
  const pageAlternates = new Map<string, Map<string, string>>()
  const ogCheckedFiles = new Set<string>()
  let verifiedHtml = 0
  let customOgPages = 0

  for (const file of htmlFiles) {
    const rel = relative(appOutDir, file)
    verifiedHtml++
    const html = await readFile(file, 'utf8')

    // 反抄袭注释检查
    if (!html.includes(ANTI_PIRACY_COMMENT)) {
      fail('anti-piracy', `${rel} 缺少反抄袭注入注释`)
    }

    // og:image / twitter:image 实存检查
    let hasCustomOg = false
    for (const metaMatch of html.matchAll(/<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]*>/gi)) {
      const contentUrl = metaMatch[0].match(/content="([^"]+)"/i)?.[1]
      if (!contentUrl?.startsWith(`${SITE_URL}/og/`)) continue
      const ogFile = contentUrl.slice(`${SITE_URL}/og/`.length)
      if (ogFile !== 'default.png') hasCustomOg = true
      if (!ogCheckedFiles.has(ogFile)) {
        ogCheckedFiles.add(ogFile)
        if (!(await exists(join(ROOT, 'public/og', ogFile)))) {
          fail('og', `${rel} 引用的社交分享图不存在: /og/${ogFile}`)
        }
      }
    }
    if (hasCustomOg) customOgPages++

    // 以实际页面 URL 为相对链接解析基准，避免把外站 // 链接误认为站内。
    const route = rel === 'index.html' ? '/' : `/${rel.split(sep).join('/').slice(0, -5)}`
    const pageUrl = new URL(route, SITE_URL).href
    // 英文根布局的公开客服 mailto 必须位于 Cloudflare email_off 注释内，
    // 否则 CDN 会把它改写成爬虫直接请求时返回 404 的 email-protection URL。
    if (route === '/en' || route.startsWith('/en/')) {
      const blocks = [...html.matchAll(/<!--email_off-->([\s\S]*?)<!--\/email_off-->/g)]
      if (!blocks.some((m) => /<a\b[^>]*\bhref=["']mailto:support@codingplan\.org["'][^>]*>/i.test(m[1]))) {
        fail('contact-link', `${rel} 缺少 email_off 包裹的公开客服邮箱链接`)
      }
    }
    const markup = html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    const tags = [...markup.matchAll(/<(?:a|area|link)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)]
      .map((m) => ({ tag: m[0], attrs: attributes(m[0]) }))
    const altMap = new Map<string, string>()
    const canonicalUrls: string[] = []
    for (const { tag, attrs } of tags) {
      const raw = attrs.get('href')
      if (!raw) continue
      let url: URL
      try {
        url = new URL(raw, pageUrl)
      } catch {
        fail('broken-link', `${rel} 无法解析链接: ${raw}`)
        continue
      }
      if (url.origin === origin && !validLink(url)) {
        fail('broken-link', `${rel} 存在无效站内链接: ${raw} → ${url.href}`)
      }
      if (!/^<link\b/i.test(tag)) continue
      const rels = attrs.get('rel')?.toLowerCase().split(/\s+/) ?? []
      if (rels.includes('canonical')) canonicalUrls.push(url.href)
      const lang = attrs.get('hreflang')
      if (rels.includes('alternate') && lang) addAlternate(altMap, lang, raw, rel, pageUrl)
    }

    // 同一语言重复声明在写入 Map 前就要失败（包含 x-default）。
    if (canonicalUrls.length > 1) fail('hreflang', `${rel} 存在多个 canonical`)
    const canonicalUrl = canonicalUrls[0]
    if (altMap.size && !canonicalUrl) fail('hreflang', `${rel} 有 hreflang 但缺少 canonical`)
    if (canonicalUrl) {
      if (pageAlternates.has(canonicalUrl)) fail('hreflang', `重复 canonical: ${canonicalUrl}`)
      pageAlternates.set(canonicalUrl, altMap)
    }
  }

  // 在 HTML/sitemap 之间比较每个语言键；同样的映射出现于两种渠道是正常的。
  for (const [url, sitemapMap] of sitemapAlternates) {
    const htmlMap = pageAlternates.get(url) ?? new Map<string, string>()
    for (const lang of new Set([...sitemapMap.keys(), ...htmlMap.keys()])) {
      if (sitemapMap.get(lang) !== htmlMap.get(lang)) {
        fail('hreflang', `${url} hreflang="${lang}" HTML/sitemap 不一致: ${htmlMap.get(lang) ?? '缺失'} vs ${sitemapMap.get(lang) ?? '缺失'}`)
      }
    }
  }

  // 3. 验证每一对 zh-CN ↔ en hreflang 均存在目标页且双向互指
  let symmetricPairs = 0
  for (const [pageUrl, altMap] of pageAlternates.entries()) {
    for (const [lang, targetUrl] of altMap.entries()) {
      const target = new URL(targetUrl)
      if (target.origin !== origin) continue
      const targetPath = normalizedPath(target.pathname)
      if (!pagePaths.has(targetPath)) {
        fail('hreflang', `${pageUrl} 的 hreflang="${lang}" 指向不存在路径: ${targetUrl}`)
        continue
      }
      if (lang === 'x-default') continue
      if (targetUrl !== pageUrl) {
        const peerMap = pageAlternates.get(targetUrl)
        if (!peerMap) {
          fail('hreflang', `${pageUrl} 指向 ${targetUrl}，但对端页面缺少 alternate 声明`)
        } else {
          const backLinks = [...peerMap].filter(([key]) => key !== 'x-default').map(([, href]) => href)
          if (peerMap.get(lang) !== targetUrl || !backLinks.includes(pageUrl)) {
            fail('hreflang', `${pageUrl} 与 ${targetUrl} hreflang 不对称（对端未回指）`)
          } else {
            if (peerMap.get('x-default') !== altMap.get('x-default')) {
              fail('hreflang', `${pageUrl} 与 ${targetUrl} x-default 不一致`)
            }
            symmetricPairs++
          }
        }
      }
    }
  }

  notes.push(`Sitemap 校验 ${locs.length} URL（lastmod=${[...lastmods].join(', ') || 'none'}）`)
  notes.push(`产物 HTML 0 断链与反抄袭校验 ${verifiedHtml} 页（专属 OG 图覆盖 ${customOgPages + 1}/${verifiedHtml} 页）`)
  notes.push(`双语 hreflang 双向对称校验 ${Math.floor(symmetricPairs / 2)} 对`)
}

async function main(): Promise<void> {
  const updatedAt = await checkSourceGates()
  await checkPostbuildGates(updatedAt)

  for (const note of notes) {
    console.log(`[check-content] ✓ ${note}`)
  }

  if (errors.length > 0) {
    console.error(`\n[check-content] ✗ 发现 ${errors.length} 项门禁违规：`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log('[check-content] ✓ 全部内容与架构硬门禁通过')
}

main().catch((err: unknown) => {
  console.error('[check-content] 执行异常:', err)
  process.exit(1)
})
