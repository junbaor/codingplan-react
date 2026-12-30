/**
 * [INPUT]: 依赖 Node 测试、Next.js 请求与匹配器、根目录 proxy.ts 和模拟 fetch
 * [OUTPUT]: 校验爬虫与页面筛选、后台上报的字段和失败时的请求放行
 * [POS]: scripts 的 PVUV 服务端统计回归测试，随 test:seo 执行
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import assert from 'node:assert/strict'
import { AsyncLocalStorage } from 'node:async_hooks'
import test from 'node:test'

// 独立 Node 测试需要在加载 Next.js 匹配器前补齐服务端运行环境。
globalThis.AsyncLocalStorage ??= AsyncLocalStorage
const { default: testing } = await import('next/experimental/testing/server.js')
const { NextRequest } = await import('next/server.js')
const { config, proxy } = await import('../proxy.ts')

function setup(t, send = async () => new Response()) {
  const env = process.env
  process.env = { ...env, PVUV_SITE: 'test-site', PVUV_INGEST_TOKEN: 'test-only' }
  t.after(() => { process.env = env })
  return t.mock.method(globalThis, 'fetch', send).mock
}

function matches(url, ua = 'GPTBot', headers = {}) {
  return testing.unstable_doesMiddlewareMatch({ config, url, headers: { 'user-agent': ua, ...headers } })
}

function visit(path, { method = 'GET', ua = 'GPTBot', headers = {} } = {}) {
  const request = new NextRequest(new URL(path, 'https://codingplan.org'), {
    method, headers: { 'user-agent': ua, ...headers },
  })
  const tasks = []
  const response = proxy(request, { waitUntil: task => tasks.push(task) })
  assert.equal(response.headers.get('x-middleware-next'), '1')
  assert.equal(response.headers.has('authorization'), false)
  return tasks
}

test('文档中的 16 种爬虫都能通过路由匹配和上报名单，普通浏览器和 RSC 请求跳过 Proxy', async t => {
  const fetch = setup(t)
  const bots = [
    'ChatGPT-User', 'OAI-SearchBot', 'GPTBot', 'Perplexity-User', 'PerplexityBot', 'Claude-User',
    'Claude-SearchBot', 'ClaudeBot', 'bingbot', 'Googlebot', 'Applebot', 'DuckDuckBot',
    'DuckAssistBot', 'YandexBot', 'meta-externalagent', 'BYTESPIDER',
  ]
  for (const bot of bots) {
    const ua = `Mozilla/5.0 (compatible; ${bot}/1.0)`
    assert.ok(matches('/', ua), bot)
    const tasks = visit('/', { ua })
    assert.equal(tasks.length, 1, bot)
    await Promise.all(tasks)
  }
  assert.equal(fetch.callCount(), bots.length)
  assert.equal(matches('/', 'Mozilla/5.0 Chrome/123 Safari/537.36'), false)
  assert.equal(matches('/', 'GPTBot', { rsc: '1' }), false)
})

test('仅发送路径、UA、首选客户端 IP 和时间戳，密钥仅用于 API 授权', async t => {
  const fetch = setup(t)
  const before = Date.now()
  await Promise.all(visit('/en/models/gpt-6.2?private=hidden', {
    method: 'HEAD',
    headers: { 'x-real-ip': '192.0.2.1', 'x-forwarded-for': '192.0.2.2', cookie: 'session=private' },
  }))
  assert.equal(fetch.callCount(), 1)
  const [url, options] = fetch.calls[0].arguments
  assert.equal(url, 'https://api.pvuv.ai/v1/sites/test-site/crawler_hits')
  assert.equal(options.method, 'POST')
  assert.deepEqual(options.headers, { authorization: 'Bearer test-only', 'content-type': 'application/json' })
  assert.ok(options.signal instanceof AbortSignal)
  const body = JSON.parse(options.body)
  const ts = body.hits[0].ts
  assert.ok(ts >= before && ts <= Date.now())
  assert.deepEqual(body, { hits: [{ ua: 'GPTBot', path: '/en/models/gpt-6.2', ip: '192.0.2.1', ts }] })
  await Promise.all(visit('/', { headers: { 'x-forwarded-for': '2001:db8::1, 192.0.2.2' } }))
  assert.equal(JSON.parse(fetch.calls[1].arguments[1].body).hits[0].ip, '2001:db8::1')
})

test('保留双语页面、模型版本号、静态 HTML 与爬虫入口，排除资源和非页面请求', async t => {
  const fetch = setup(t)
  const pages = ['/agents', '/en', '/models/glm-5.4', '/en/models/gpt-6.2', '/models/kimi-k3.1-pro', '/traffic-story.html', '/robots.txt', '/llms.txt', '/sitemap.xml', '/guide.md']
  for (const path of pages) {
    assert.ok(matches(path), path)
    await Promise.all(visit(path))
  }
  assert.deepEqual(fetch.calls.map(call => JSON.parse(call.arguments[1].body).hits[0].path), pages)
  for (const path of ['/api', '/api/data', '/_next/image', '/_internal', '/og/a.png', '/models/glm-5.4.js', '/style.css', '/favicon.ico']) {
    assert.deepEqual(visit(path), [], path)
  }
  for (const params of [{ ua: 'OtherBot' }, { ua: 'Mozilla/5.0' }, { ua: '' }, { method: 'POST' }]) {
    assert.deepEqual(visit('/', params), [])
  }
  assert.equal(fetch.callCount(), pages.length)
})

test('缺少配置时不发请求，上报超时不阻塞页面或抛出未处理异常', async t => {
  let reject
  const fetch = setup(t, () => new Promise((_, fail) => { reject = fail }))
  for (const key of ['PVUV_SITE', 'PVUV_INGEST_TOKEN']) {
    const value = process.env[key]
    delete process.env[key]
    assert.deepEqual(visit('/'), [])
    process.env[key] = value
  }
  assert.equal(fetch.callCount(), 0)
  const tasks = visit('/')
  assert.equal(tasks.length, 1)
  reject(new DOMException('timeout', 'TimeoutError'))
  await Promise.all(tasks)
})
