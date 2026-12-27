/**
 * [INPUT]: 依赖四组纯数据评测及 AgentReview 版本定义
 * [OUTPUT]: reviews、reviewBySlug、reviewSlugs 及按语言划分的其他指南入口
 * [POS]: data 中不依赖路由和 SEO 的产品目录，供语言映射、列表和详情共用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { codingReviews } from './agent-coding'
import { coreReviews } from './agent-core'
import { workspaceReviews } from './agent-workspaces'
import { workbenchReviews } from './agent-workbenches'

const start = ['claude-code', 'codex', 'opencode', 'cursor', 'antigravity', 'github-copilot', 'qoder', 'pi', 'cherry-studio']
function rank(slug: string) {
  const i = start.indexOf(slug)
  return i < 0 ? start.length : i
}
export const reviews = [...codingReviews, ...coreReviews, ...workspaceReviews, ...workbenchReviews]
  .sort((a,b) => rank(a.slug) - rank(b.slug) || a.name.localeCompare(b.name, 'en'))
export const reviewBySlug = new Map(reviews.map(r => [r.slug, r]))
export const reviewSlugs = reviews.map(r => r.slug)
export const extraGuides = [
  { slug: 'cline', name: 'Cline', en: true },
  { slug: 'kilo-code', name: 'Kilo Code', en: true },
  { slug: 'trae', name: 'TRAE', en: false },
  { slug: 'roo-code', name: 'Roo Code', en: false },
]
