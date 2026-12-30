/**
 * [INPUT]: 依赖 Next.js 请求与后台任务、服务端 PVUV_SITE 和 PVUV_INGEST_TOKEN
 * [OUTPUT]: 对外提供 proxy 和 config，异步上报符合条件的爬虫请求并放行原请求
 * [POS]: 根目录的 Next.js Proxy，覆盖中英文页面与 public 独立页面
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server.js'

// https://api.pvuv.ai/docs/crawler-sync.md
const CRAWLERS = /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|bingbot|googlebot|applebot|duckduckbot|duckassistbot|yandexbot|meta-externalagent|bytespider/i
const ASSET = /\.(?!(?:html?|txt|xml|md)$)[a-z0-9]{1,8}$/i
// /models/glm-5.4 和 /en/models/gpt-6.2 末尾的数字是版本号。
const VERSIONED_MODEL = /^\/(?:en\/)?models\/[^/]*\d\.\d+$/

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const { method, headers, nextUrl: { pathname: path } } = request
  const ua = headers.get('user-agent') ?? ''
  const site = process.env.PVUV_SITE?.trim()
  const token = process.env.PVUV_INGEST_TOKEN?.trim()

  if (site && token && (method === 'GET' || method === 'HEAD') && CRAWLERS.test(ua)
    && path !== '/api' && !path.startsWith('/api/') && !path.startsWith('/_')
    && (!ASSET.test(path) || VERSIONED_MODEL.test(path))) {
    const ip = headers.get('x-real-ip')?.trim() || headers.get('x-forwarded-for')?.split(',')[0].trim() || undefined
    event.waitUntil(
      fetch(`https://api.pvuv.ai/v1/sites/${encodeURIComponent(site)}/crawler_hits`, {
        method: 'POST',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ hits: [{ ua, path, ip, ts: Date.now() }] }),
        signal: AbortSignal.timeout(3000),
      }).catch(() => {}),
    )
  }
  return NextResponse.next()
}

export const config = {
  matcher: [{
    source: '/((?!_next/static|_next/image|favicon\\.ico|og/).*)',
    // 先按 bot、-user、agent、spider 粗筛，让普通浏览器跳过 Proxy。准确名单见 CRAWLERS。
    has: [{ type: 'header', key: 'user-agent', value: '.*([bB][oO][tT]|-[uU][sS][eE][rR]|[aA][gG][eE][nN][tT]|[sS][pP][iI][dD][eE][rR]).*' }],
    missing: [{ type: 'header', key: 'rsc' }],
  }],
}
