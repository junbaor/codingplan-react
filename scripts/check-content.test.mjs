// Run with: node --experimental-strip-types --test scripts/check-content.test.mjs
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { alternateLanguages } from '../src/data/alternate-languages.ts'

const repo = fileURLToPath(new URL('..', import.meta.url))
const root = mkdtempSync(join(tmpdir(), 'codingplan-seo-'))
const out = join(root, '.next/server/app')
const site = 'https://codingplan.org'
const zh = '/deepseek-hermes'
const en = '/en/deepseek-hermes'
const alt = [['zh-CN', site + zh], ['en', site + en], ['x-default', site + zh]]
const anti = '<!-- 抄我网页，替我挡灾 -->'
const protectedContact = '<!--email_off--><a href="mailto:support@codingplan.org">support@codingplan.org</a><!--/email_off-->'
let paths, date

before(() => {
  for (const dir of ['src', 'scripts', 'app', 'public']) cpSync(join(repo, dir), join(root, dir), { recursive: true })
  cpSync(join(repo, 'next.config.ts'), join(root, 'next.config.ts'))
  paths = [...new Set(['/', '/en', zh, en, '/en/agents/test', '/en/agents/peer', ...JSON.parse(readFileSync(join(root, 'src/data/og-cards.json'))).map((card) => card.path)])]
  date = readFileSync(join(root, 'src/data/site-version.ts'), 'utf8').match(/DATA_UPDATED_AT\s*=\s*'(\d{4}-\d{2}-\d{2})'/)[1]
})
after(() => rmSync(root, { recursive: true, force: true }))

function writePage(path, alternatives = [], body = '', contact = protectedContact) {
  const file = join(out, path === '/' ? 'index.html' : path.slice(1) + '.html')
  mkdirSync(dirname(file), { recursive: true })
  const links = alternatives.map(([lang, href]) => `<link href='${href}' HREFLANG="${lang}" REL="alternate">`).join('')
  writeFileSync(file, `<!DOCTYPE html>${anti}<html><head><link href="${site + path}" rel="canonical">${links}</head><body>${path === '/en' || path.startsWith('/en/') ? contact : ''}${body}</body></html>`)
}
function fixture({ zhAlt = alt, enAlt = alt, zhXml = alt, enXml = alt, extraLink = '', extraLoc = [] } = {}) {
  rmSync(out, { recursive: true, force: true })
  for (const path of paths) writePage(path)
  writePage(zh, zhAlt)
  writePage(en, enAlt)
  writePage('/en/agents/test', [], extraLink)
  const xml = [...paths, ...extraLoc].map((path) => {
    const links = (path === zh ? zhXml : path === en ? enXml : []).map(([lang, href]) =>
      `<xhtml:link href="${href}" hreflang="${lang}" rel="alternate" />`).join('')
    return `<url><loc>${site + path}</loc><lastmod>${date}T00:00:00.000Z</lastmod>${links}</url>`
  }).join('')
  writeFileSync(join(out, 'sitemap.xml.body'), `<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml">${xml}</urlset>`)
}
function run(expected, pattern) {
  const result = spawnSync(process.execPath, ['--experimental-strip-types', join(repo, 'scripts/check-content.ts'), '--postbuild'], { cwd: root, encoding: 'utf8' })
  const output = result.stdout + result.stderr
  assert.equal(result.status, expected, output)
  if (pattern) assert.match(output, pattern)
  return output
}

test('真实 URL 解析：根相对、目录相对、同源绝对、外网协议相对、query/hash、public 文件、有效旧路由', () => {
  fixture({ extraLink: [
    '<a href="/en/agents/peer?x=1&amp;y=2#part">valid</a>',
    "<a href='peer'>valid</a>",
    '<a href="../agents/peer">valid</a>',
    '<a href="https://codingplan.org/en/agents/peer">valid</a>',
    '<a href="//codingplan.org/en/agents/peer/">valid</a>',
    '<a href="//example.org/missing">external</a>',
    '<a href="https://codingplan.org.example.org/missing">external</a>',
    '<a href="mailto:help@example.com">mail</a>',
    '<a href="tel:123">phone</a>',
    '<a href="#part">fragment</a>',
    '<a href="?view=detail">query</a>',
    '<a href="/wework_qr.jpg">public asset</a>',
    '<a href="/tools/traffic-story.html">public page</a>',
    '<a href="/tools/claude-code">redirect to real agent</a>',
    '<a href="/plans">fixed redirect</a>',
    '<a href="/plans/zhipu.html">suffix redirect</a>',
    '<script>const markup = \'<a href="/fake-in-script">\'</script>',
    '<!-- <a href="/fake-in-comment"> -->',
    '<span data-href="/fake-data-attr">not a link</span>',
  ].join('') })
  run(0)
})
test('同源绝对、协议相对及目录相对断链全部失败，且不能被 tools 前缀豁免', () => {
  fixture({ extraLink: '<a href="https://codingplan.org/missing-abs">x</a><a href="//codingplan.org/missing-proto">x</a><a href="missing-relative?x=1#part">x</a><a href="/tools/missing-tool">x</a><a href="/og/missing.png">x</a>' })
  const output = run(1, /\[broken-link\]/)
  for (const path of ['missing-abs', 'missing-proto', 'missing-relative', 'missing-tool', 'missing.png']) assert.match(output, new RegExp(path))
})
test('sitemap 中幽灵路由不能充当断链白名单', () => {
  fixture({ extraLoc: ['/ghost'], extraLink: '<a href="/ghost">x</a>' })
  const output = run(1, /\[sitemap\].*ghost/)
  assert.match(output, /\[broken-link\].*ghost/)
})
test('HTML 同语言不同目标、大小写变化、相同目标重复均失败', () => {
  fixture({ enAlt: [['en', site + zh], ...alt, ['EN', site + en], ['zh-CN', site + zh], ['X-DEFAULT', site + en]] })
  const output = run(1, /重复 hreflang="en"/)
  assert.match(output, /重复 hreflang="zh-cn"/)
  assert.match(output, /重复 hreflang="x-default"/)
})
test('XML 中重复语言失败', () => {
  fixture({ enXml: [...alt, ['X-DEFAULT', site + en]] })
  run(1, /sitemap.*重复 hreflang="x-default"/)
})
test('复现 DeepSeek Hermes：英文 HTML x-default 与 sitemap 不一致', () => {
  fixture({ enAlt: [...alt.slice(0, 2), ['x-default', site + en]] })
  run(1, /hreflang="x-default" HTML\/sitemap 不一致/)
})
test('即使 HTML 与各自 sitemap 对齐，双语组 x-default 仍必须一致', () => {
  const conflict = [...alt.slice(0, 2), ['x-default', site + en]]
  fixture({ enAlt: conflict, enXml: conflict })
  run(1, /x-default 不一致/)
})
test('x-default 不能充当 zh-CN 的实际回链', () => {
  const oneWay = [['en', site + en], ['x-default', site + zh]]
  fixture({ enAlt: oneWay, enXml: oneWay })
  run(1, /hreflang 不对称/)
})
test('x-default 指向不存在路径失败（不要求 x-default 回链）', () => {
  const bad = [...alt.slice(0, 2), ['x-default', site + '/missing-default']]
  fixture({ enAlt: bad, enXml: bad, zhAlt: bad, zhXml: bad })
  run(1, /\[hreflang\].*指向不存在路径.*missing-default/)
})
test('两种渠道一致的正常双语映射通过（x-default 与 zh-CN 共享目标合法）', () => {
  fixture()
  run(0)
})
test('源码数组在 Object.fromEntries 前拒绝重复语言', () => {
  assert.deepEqual(alternateLanguages(alt.map(([lang, href]) => ({ lang, href })), 'test'), Object.fromEntries(alt))
  assert.equal(alternateLanguages(undefined, 'test'), undefined)
  assert.throws(() => alternateLanguages([{ lang: 'en', href: site + en }, { lang: 'EN', href: site + zh }], 'test'), /重复语言/)
  assert.throws(() => alternateLanguages([{ lang: 'en', href: site + en }, { lang: 'en', href: site + en }], 'test'), /重复语言/)
})


test('英文公共客服邮箱必须保留局部 email_off 标记', () => {
  fixture()
  writePage('/en/agents/test', [], '', '<a href="mailto:support@codingplan.org">support@codingplan.org</a>')
  run(1, /\[contact-link\].*email_off/)
})
