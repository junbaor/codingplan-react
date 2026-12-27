#!/usr/bin/env node
/**
 * [INPUT]: 依赖 agent-evidence、四组 AgentReview、站点域名、Next.js 内置 HTML 解析器和 .next 静态构建产物
 * [OUTPUT]: 检查 Agent 官方依据、可见引用、双语目录与详情页头标识、章节导航范围、结构化数据、sitemap 和历史重定向
 * [POS]: scripts 的 Agent 专区构建后门禁，补充 check-content.ts 的全站检查
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import htmlParser from 'next/dist/compiled/node-html-parser/index.js'
import { coreReviews } from '../src/data/agent-core.ts'
import { codingReviews } from '../src/data/agent-coding.ts'
import { workbenchReviews } from '../src/data/agent-workbenches.ts'
import { workspaceReviews } from '../src/data/agent-workspaces.ts'
import { checkEvidence } from './agent-evidence.mjs'
import { siteUrl } from '../src/data/site-version.ts'

// 独立保留用户选定的 37 项。按品牌合并的入口还要能定位到各自的版本。
const selections = {
  claude: 'claude-code', claudeScience: 'claude-science', codex: 'codex', gemini: 'gemini-cli',
  agy: 'antigravity#cli', antigravity: 'antigravity#desktop', opencode: 'opencode',
  pi: 'pi#cli', cursor: 'cursor#cli', zed: 'zed', vscode: 'vscode', copilot: 'github-copilot#cli',
  dsh: 'deepseek-harness', dshDesktop: 'dsh-desktop', dsbot: 'ds-bot', omp: 'oh-my-pi',
  kimi: 'kimi-code', qwen: 'qwen-code', muse: 'muse-code', miniMax: 'minimax-code',
  qoder: 'qoder#global-cli', qoderCN: 'qoder#cn-cli', grok: 'grok-build', grokApp: 'grok-app',
  zcode: 'zcode', workbuddy: 'workbuddy', openBot: 'openbot', popAgent: 'popagent',
  piDesktop: 'pi-desktop', piRoam: 'pi#roam', kiroCrew: 'kiro-crew', t3code: 't3-code',
  orca: 'orca', alma: 'alma', cindy: 'cindy', cherryStudio: 'cherry-studio', lody: 'lody',
}
const originalEn = ['antigravity', 'claude-code', 'codex', 'opencode', 'cursor', 'github-copilot', 'cline', 'kilo-code']
const originalZh = [...originalEn, 'trae', 'qoder', 'workbuddy', 'roo-code']
const reviews = [...coreReviews, ...codingReviews, ...workbenchReviews, ...workspaceReviews]
const bySlug = new Map(reviews.map(r => [r.slug, r]))
const selected = new Set(Object.values(selections).map(key => key.split('#')[0]))
const zh = new Set([...originalZh, ...selected])
const en = new Set([...originalEn, ...selected])
const build = fileURLToPath(new URL('../.next/', import.meta.url))
const app = build + 'server/app'
const read = path => readFileSync(path, 'utf8')
const compact = text => text.replace(/\s+/gu, '')
const href = (value, path) => new URL(value, siteUrl + path).href
const nonempty = value => typeof value === 'string' && value.trim().length > 0

function unique(values, label) {
  const seen = new Set()
  for (const value of values) {
    assert(!seen.has(value), `${label} 重复 ${value}`)
    seen.add(value)
  }
  return seen
}

function coverage(actual, expected, label) {
  const found = unique(actual, label)
  const missing = [...expected].filter(x => !found.has(x))
  const extra = [...found].filter(x => !expected.has(x))
  assert(!missing.length && !extra.length, `${label} 缺失 [${missing}]，多出 [${extra}]`)
}

function checkData() {
  assert.equal(unique(Object.values(selections), '选定的 Agent 入口').size, 37)
  assert.equal(selected.size, 34)
  assert.equal(zh.size, 38)
  assert.equal(en.size, 36)
  coverage(reviews.map(r => r.slug), selected, '双语评测 slug')
  for (const [name, key] of Object.entries(selections)) {
    const [slug, id] = key.split('#')
    if (id) assert(bySlug.get(slug).editions.some(e => e.id === id), `${name} 缺少对应版本 ${key}`)
  }
  unique(reviews.map(r => r.name.trim().toLowerCase()), '产品名')
  const llms = read(fileURLToPath(new URL('../public/llms.txt', import.meta.url)))
  for (const r of reviews) {
    for (const root of ['/agents/', '/en/agents/']) {
      assert(llms.includes('(' + siteUrl + root + r.slug + ')'), 'llms.txt 缺少 ' + root + r.slug)
    }
    assert(llms.split('\n').some(line=>line.includes('/en/agents/'+r.slug+')') && line.endsWith(r.headline[1])),
      r.slug + ' llms.txt 摘要与评测不一致')
    const scope = r.slug
    checkEvidence(r)
    assert(nonempty(r.name) && nonempty(r.maker), `${scope} 缺少产品名或维护者`)
    assert(r.editions.length && r.groups.length, `${scope} 缺少版本或分类`)
    assert(r.tasks.length >= 3 && r.faqs.length >= 2, `${scope} 至少需 3 个任务和 2 个问答`)
    assert(r.sources.length, `${scope} 缺少一手来源`)
    assert(selected.has(r.alternative.slug) && r.alternative.slug !== scope, `${scope} 的对比对象无效`)
    unique(r.editions.map(e => e.id), `${scope} 版本 ID`)
    unique(r.sources.map(([name, url]) => {
      assert(nonempty(name) && URL.canParse(url) && new URL(url).protocol === 'https:', `${scope} 来源无效 ${url}`)
      return new URL(url).href
    }), `${scope} 来源`)
    assert(/^20[0-9]{2}-[01][0-9]-[0-3][0-9]$/.test(r.date), scope + ' 核验日期无效')
    for (const e of r.editions) {
      if (Object.values(e.features).includes('limited')) assert(nonempty(e.condition), scope + '#' + e.id + ' 缺少限制条件')
      assert(/^[a-z0-9-]+$/.test(e.id) && e.surfaces.length && Object.keys(e.features).length, `${scope} 版本资料不完整 ${e.id}`)
    }
    const pairs = [
      r.headline, r.summary, r.cost, r.pricing, r.models, r.caveat, r.alternative.why,
      ...r.editions.flatMap(e => [e.label, e.note]), ...r.tasks.flatMap(t => [t.title, t.body]),
      ...r.faqs.flatMap(f => [f.q, f.a]),
    ]
    assert(pairs.every(p => p?.length === 2 && p.every(nonempty)), `${scope} 双语内容缺失`)
    for (const i of [0, 1]) {
      unique(r.tasks.map(t => compact(t.title[i])), `${scope} 任务`)
      unique(r.tasks.map(t => compact(t.body[i])), `${scope} 任务正文`)
      unique(r.faqs.map(f => compact(f.q[i])), `${scope} FAQ`)
    }
  }
}

function checkRedirects() {
  const { redirects } = JSON.parse(read(build + 'routes-manifest.json'))
  for (const [source, destination] of [
    ['/tools', '/agents'], ['/ai-tools', '/agents'], ['/tools/:slug', '/agents/:slug'],
    ['/tools/traffic-story.html', '/traffic-story.html'],
  ]) {
    const route = redirects.find(r => r.source === source)
    assert(route?.destination === destination && [301, 308].includes(route.statusCode), `历史重定向失效 ${source} → ${destination}`)
  }
  assert(redirects.findIndex(r => r.source === '/tools/traffic-story.html') < redirects.findIndex(r => r.source === '/tools/:slug'),
    'traffic-story 重定向被 /tools/:slug 遮挡')
}

function checkAlternates(node, path, bilingual, label) {
  const zhPath = path.replace(/^\/en\//, '/')
  const alternates = label === 'HTML' ? 'link[rel=alternate][hreflang]' : '[hreflang]'
  const pairs = node.querySelectorAll(alternates).map(link => [
    link.getAttribute('hreflang').toLowerCase(), link.getAttribute('href'),
  ])
  const expected = bilingual ? { 'zh-cn': siteUrl + zhPath, en: siteUrl + '/en' + zhPath, 'x-default': siteUrl + zhPath } : {}
  unique(pairs.map(([lang]) => lang), `${path} ${label} hreflang`)
  assert.deepEqual(Object.fromEntries(pairs), expected, `${path} ${label} 双语映射不匹配`)
}

function checkSitemap() {
  const urls = htmlParser.parse(read(app + '/sitemap.xml.body')).querySelectorAll('url')
  const expected = new Set()
  for (const [base, slugs] of [['/agents', zh], ['/en/agents', en]]) {
    expected.add(siteUrl + base)
    for (const slug of slugs) expected.add(siteUrl + base + '/' + slug)
  }
  const found = []
  for (const url of urls) {
    const loc = url.querySelector('loc')?.text.trim()
    if (!loc || !/^\/(?:en\/)?agents(?:\/|$)/.test(new URL(loc).pathname)) continue
    found.push(loc)
    const path = new URL(loc).pathname
    checkAlternates(url, path, path.endsWith('/agents') || en.has(path.split('/').at(-1)), 'sitemap')
  }
  coverage(found, expected, 'Agent sitemap')
}

function structuredData(root) {
  return root.querySelectorAll('script[type="application/ld+json"]').flatMap(script =>
    [JSON.parse(script.rawText)].flat().flatMap(item => item['@graph'] ?? item))
}

function checkHub(main, schemas, base, slugs) {
  const expected = new Set([...slugs].map(slug => siteUrl + base + '/' + slug))
  // 同一张卡可以有多个入口。比较可爬取的独立详情 URL，不计日后由 JS 生成的按钮。
  const linked = new Set()
  for (const link of main.querySelectorAll('a[href]')) {
    const url = new URL(link.getAttribute('href'), siteUrl + base)
    if (url.origin !== siteUrl || !/^\/(?:en\/)?agents\//.test(url.pathname)) continue
    linked.add(url.origin + url.pathname)
  }
  coverage(linked, expected, `${base} 静态详情链接`)
  const lists = schemas.filter(item => item['@type'] === 'ItemList')
  assert.equal(lists.length, 1, `${base} 必须有一个 ItemList`)
  const [{ itemListElement: items, numberOfItems }] = lists
  if (numberOfItems !== undefined) assert.equal(numberOfItems, expected.size, `${base} ItemList 总数`)
  const urls = items.map((entry, index) => {
    assert(entry['@type'] === 'ListItem' && entry.position === index + 1, `${base} ItemList 第 ${index + 1} 项顺序有误`)
    return entry.url ?? entry.item?.url ?? entry.item?.['@id'] ?? entry.item
  })
  coverage(urls, linked, `${base} ItemList 与静态详情链接`)
}

function checkReview(main, schemas, path, review, lang) {
  function citations(node, ids, label) {
    assert(node, path + ' 找不到 ' + label)
    const actual = node.querySelectorAll('a[data-source]').map(a =>
      [a.getAttribute('data-source'), a.getAttribute('href'), a.text.trim()])
    const expected = ids.map(id => [String(id), review.sources[id-1][1], '[' + id + ']'])
    assert.deepEqual(actual, expected, path + ' 站点可见的引用与原始来源不一致 ' + label)
  }
  for (const [field, refs] of Object.entries(review.evidence)) {
    citations(main.querySelector('[data-evidence="' + field + '"]'), refs, field)
  }
  const features = new Map(main.querySelectorAll('[data-feature]').map(node=>[node.getAttribute('data-feature'),node]))
  const taskBlocks = main.querySelectorAll('.ag-task')
  const answers = main.querySelectorAll('#faq details')
  const article = schemas.find(item => item['@type'] === 'Article')
  assert(article?.url === siteUrl + path && article.about?.name === review.name, `${path} Article 未指向评测对象`)
  coverage(article.citation ?? [], new Set(review.sources.map(([, url]) => url)), `${path} Article 来源`)
  const questions = schemas.find(item => item['@type'] === 'FAQPage')?.mainEntity ?? []
  coverage(questions.map(q => q.name), new Set(review.faqs.map(f => f.q[lang])), `${path} FAQPage 问题`)
  const visible = compact(main.text)
  const requireText = (pair, label) => {
    assert(visible.includes(compact(pair[lang])), `${path} 静态正文缺少${label}「${pair[lang].slice(0, 40)}」`)
  }
  for (const key of ['summary', 'pricing', 'models', 'caveat']) requireText(review[key], key)
  requireText(review.alternative.why, '替代建议')
  const ids = main.querySelectorAll('[id]').map(node => node.getAttribute('id'))
  // A sticky navigation cannot follow links outside its containing block.
  const reader = main.querySelector('.ag-reader')
  assert(reader, path + ' 缺少正文阅读区')
  const toc = reader.querySelectorAll('nav a[href]').map(a => a.getAttribute('href'))
  const chapters = reader.querySelectorAll('.ag-body > section[id]').map(section => '#' + section.getAttribute('id'))
  assert(toc.includes('#use-cases') && toc.includes('#faq'), path + ' 评测目录遗漏使用场景或常见问题')
  assert.deepEqual(toc, chapters, path + ' 章节必须与悬浮目录同处阅读区且顺序一致')
  for (const link of toc) assert.equal(ids.filter(id => id === link.slice(1)).length, 1, path + ' 重复章节 ' + link)
  for (const edition of review.editions) {
    assert.equal(ids.filter(id => id === edition.id).length, 1, `${path}#${edition.id} 版本锚点缺失或重复`)
    citations(main.querySelector('[id="' + edition.id + '"]'), edition.refs, edition.id)
    for (const [key, refs] of Object.entries(edition.featureRefs)) {
      const id = edition.id + '.' + key
      const block = features.get(id)
      assert.equal(block?.getAttribute('id'), 'feature-' + edition.id + '-' + key, path + ' ' + id + ' 比较表对应锚点不一致')
      citations(block, refs, id)
      assert.equal(block.querySelector('[data-status]')?.getAttribute('data-status'), edition.features[key], path + ' ' + id + ' 功能状态不一致')
      features.delete(id)
    }
    requireText(edition.label, '版本名')
    requireText(edition.note, '版本说明')
  }
  assert.equal(features.size,0,path + ' 发现多余能力行')
  for (const [index, task] of review.tasks.entries()) {
    citations(taskBlocks[index], task.refs, 'task ' + index)
    requireText(task.title, '任务标题')
    requireText(task.body, '任务内容')
  }
  for (const [index, faq] of review.faqs.entries()) {
    citations(answers[index],faq.refs,'FAQ ' + index)
    requireText(faq.q, '问题')
    // FaqList 将 Markdown 链接渲染为可见的文字，JSON-LD 将 URL 另附在括号里。
    const link = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g
    requireText(faq.a.map(answer => answer.replace(link, '$1')), '解答')
    const entry = questions.find(q => q.name === faq.q[lang])
    assert.deepEqual(entry.acceptedAnswer?.citation, faq.refs.map(n=>review.sources[n-1][1]), path + ' FAQ 结构化来源不一致')
    assert.equal(entry.acceptedAnswer?.text, faq.a[lang].replace(link, '$1（$2）'), `${path} FAQPage 解答不一致`)
  }
  const links = new Set(main.querySelectorAll('a[href]').map(a => href(a.getAttribute('href'), path)))
  for (const [, url] of review.sources) assert(links.has(href(url, path)), `${path} 缺少可点击的来源 ${url}`)
  for (const url of links) {
    if (url.startsWith(siteUrl + path + '#')) {
      const target = decodeURIComponent(new URL(url).hash.slice(1))
      assert(ids.includes(target), `${path} 无效页内链接 #${target}`)
    }
  }
}

function checkPages(base, slugs, lang) {
  const files = readdirSync(app + base).filter(name => name.endsWith('.html')).map(name => name.slice(0, -5))
  coverage(files, slugs, `${base} 构建详情页`)
  const titles = []
  for (const slug of ['', ...slugs]) {
    const path = slug ? `${base}/${slug}` : base
    const root = htmlParser.parse(read(app + path + '.html'))
    const notices = root.querySelectorAll('script').filter(node => node.rawText.includes('NOTICE TO AI AGENTS:') && node.rawText.trimStart().startsWith('<!--'))
    assert(notices.length === 1 && notices[0].getAttribute('type') === 'text/plain', path + ' 反抄袭声明必须保留为非执行文本')
    const canonical = root.querySelectorAll('link[rel=canonical]').map(link => link.getAttribute('href'))
    assert.deepEqual(canonical, [siteUrl + path], `${path} canonical 必须指向自身`)
    checkAlternates(root, path, !slug || en.has(slug), 'HTML')
    const title = root.querySelector('title')?.text.trim()
    assert(nonempty(title), `${path} 缺少 title`)
    titles.push(title)
    const main = root.querySelector('main')
    assert(main, `${path} 缺少 main`)
    const schemas = structuredData(root)
    // 排除 Next 的 RSC 数据、JSON-LD 和隐藏模板，防止只有客户端数据而没有可见正文。
    for (const node of main.querySelectorAll('script,style,template,noscript,[hidden]')) node.remove()
    assert.equal(main.querySelectorAll('h1').length, 1, `${path} 必须有一个一级标题`)
    if (!slug) checkHub(main, schemas, base, slugs)
    else if (bySlug.has(slug)) {
      const review = bySlug.get(slug)
      const names = root.querySelectorAll('header a[href="#overview"] [data-agent-name]')
      assert.deepEqual(names.map(node => node.text.trim()), [review.name], path + ' 页头必须显示当前 Agent 全名')
      assert(main.querySelector('#overview'), path + ' 页头缺少评测概览跳转目标')
      checkReview(main, schemas, path, review, lang)
    }
  }
  unique(titles, `${base} 页面标题`)
}

checkData()
checkRedirects()
checkSitemap()
checkPages('/agents', zh, 0)
checkPages('/en/agents', en, 1)
console.log(`Agent 专区校验通过，37 个入口、${reviews.length} 组双语评测、中文 ${zh.size} 和英文 ${en.size} 个详情页。`)
