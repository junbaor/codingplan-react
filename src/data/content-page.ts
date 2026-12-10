/**
 * [INPUT]: 依赖 types 的 ContentPageData/SeoData、seo 的 buildContentJsonLd 与 plan-alternates 的双语 hreflang 推导器
 * [OUTPUT]: 对外提供 defineContentPage 构造器，为内容页统一装配 JSON-LD 并自动补齐双语对称 hreflang alternates
 * [POS]: data 的内容矩阵装配层，被 models/agents/hubs/deals/changelog/compares/guides/questions 复用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData, SeoData } from '../types'
import { bilingualPathAlternates, enAgentAlternates, enModelAlternates, zhAgentAlternates, zhModelAlternates } from './plan-alternates'
import { buildContentJsonLd } from './seo'

export type ContentInput = Omit<ContentPageData, 'seo'> & { seo: Omit<SeoData, 'jsonLd'> }

function inferAlternates(canonical: string): SeoData['alternates'] {
  const pathname = new URL(canonical).pathname
  if (pathname === '/models' || pathname === '/en/models') return bilingualPathAlternates('/models', '/en/models')
  if (pathname === '/agents' || pathname === '/en/agents') return bilingualPathAlternates('/agents', '/en/agents')
  if (pathname === '/blogs' || pathname === '/en/blogs') return bilingualPathAlternates('/blogs', '/en/blogs')
  if (pathname === '/deals' || pathname === '/en/deals') return bilingualPathAlternates('/deals', '/en/deals')
  if (pathname === '/leaderboard' || pathname === '/en/leaderboard') return bilingualPathAlternates('/leaderboard', '/en/leaderboard')
  if (pathname.startsWith('/models/')) return zhModelAlternates(pathname.slice('/models/'.length))
  if (pathname.startsWith('/en/models/')) return enModelAlternates(pathname.slice('/en/models/'.length))
  if (pathname.startsWith('/agents/')) return zhAgentAlternates(pathname.slice('/agents/'.length))
  if (pathname.startsWith('/en/agents/')) return enAgentAlternates(pathname.slice('/en/agents/'.length))
  return undefined
}

export function defineContentPage(input: ContentInput): ContentPageData {
  const alternates = input.seo.alternates ?? inferAlternates(input.seo.canonical)
  const page = { ...input, seo: { ...input.seo, alternates, jsonLd: [] } } as ContentPageData
  page.seo.jsonLd = buildContentJsonLd(page)
  return page
}
