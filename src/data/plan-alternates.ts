/**
 * [INPUT]: 依赖 agent-catalog 产品目录、site-version 的 siteUrl 与双语路由映射表
 * [OUTPUT]: 对外提供 zh↔en 跨语言等效套餐、模型、Agent 与集合页的 hreflang alternates 构造器
 * [POS]: data 的国际化 SEO 映射唯一真相源，供 plans / plans-en / models / agents / hubs / sitemap 统一引用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { reviewSlugs, extraGuides } from './agent-catalog'
import { siteUrl } from './site-version'

/** zh slug → en slug（双向等效），未列出的 slug 无跨语言等效页 */
const zhPlanToEn: Record<string, string> = {
  zhipu: 'glm',
  aliyun: 'qwen',
  minimax: 'minimax',
  kimi: 'kimi',
  'opencode-go': 'opencode-go',
  antigravity: 'antigravity',
}

/** 拥有英文姊妹页的 model slug 清单（双语同 slug） */
export const bilingualModelSlugs = [
  'claude-fable-5.2',
  'gpt-6.2',
  'gemini-4-neon',
  'glm-5.4',
  'minimax-m4',
  'kimi-k3.1-pro',
  'qwen4-max',
  'mimo-v2.6-pro',
] as const

/** 拥有英文姊妹页的 agent slug 清单（双语同 slug） */
export const bilingualAgentSlugs = [...reviewSlugs, ...extraGuides.filter(a => a.en).map(a => a.slug)]

const bilingualModelSet = new Set<string>(bilingualModelSlugs)
const bilingualAgentSet = new Set<string>(bilingualAgentSlugs)

export function zhPlanAlternates(slug: string) {
  const en = zhPlanToEn[slug]
  const entries: Array<{ lang: string; href: string }> = [
    { lang: 'zh-CN', href: `${siteUrl}/plans/${slug}` },
  ]
  if (en) entries.push({ lang: 'en', href: `${siteUrl}/en/plans/${en}` })
  entries.push({ lang: 'x-default', href: en ? `${siteUrl}/plans/${slug}` : siteUrl })
  return entries
}

export function enPlanAlternates(slug: string) {
  const zh = Object.entries(zhPlanToEn).find(([, enSlug]) => enSlug === slug)?.[0]
  const entries: Array<{ lang: string; href: string }> = [
    { lang: 'en', href: `${siteUrl}/en/plans/${slug}` },
  ]
  if (zh) entries.push({ lang: 'zh-CN', href: `${siteUrl}/plans/${zh}` })
  entries.push({ lang: 'x-default', href: zh ? `${siteUrl}/plans/${zh}` : `${siteUrl}/en` })
  return entries
}

/** 构造中英同路径内容页（如 /models 与 /en/models，/models/[slug] 与 /en/models/[slug]）的对称 hreflang */
export function bilingualPathAlternates(zhPath: string, enPath: string) {
  return [
    { lang: 'zh-CN', href: `${siteUrl}${zhPath}` },
    { lang: 'en', href: `${siteUrl}${enPath}` },
    { lang: 'x-default', href: `${siteUrl}${zhPath}` },
  ]
}

export function zhModelAlternates(slug: string) {
  if (!bilingualModelSet.has(slug)) return undefined
  return bilingualPathAlternates(`/models/${slug}`, `/en/models/${slug}`)
}

export function enModelAlternates(slug: string) {
  return bilingualPathAlternates(`/models/${slug}`, `/en/models/${slug}`)
}

export function zhAgentAlternates(slug: string) {
  if (!bilingualAgentSet.has(slug)) return undefined
  return bilingualPathAlternates(`/agents/${slug}`, `/en/agents/${slug}`)
}

export function enAgentAlternates(slug: string) {
  return bilingualPathAlternates(`/agents/${slug}`, `/en/agents/${slug}`)
}
