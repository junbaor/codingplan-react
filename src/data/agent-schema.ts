/**
 * [INPUT]: 无运行时依赖，双语内容按中文、英文排列
 * [OUTPUT]: AgentReview、Edition、Feature 及每个声明的官方依据编号
 * [POS]: data 的 Agent 内容契约，分别约束版本事实和本地化文案
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
export type Pair = [zh: string, en: string]
export type Group = 'code' | 'manage' | 'office' | 'research'
export type Surface = 'cli' | 'desktop' | 'ide' | 'web' | 'mobile' | 'cloud'
export type Feature =
  | 'free' | 'open' | 'byok' | 'endpoint' | 'local' | 'approval' | 'sandbox'
  | 'mcp' | 'skills' | 'hooks' | 'rules' | 'memory' | 'subagents' | 'parallel' | 'schedule' | 'background'
  | 'repo' | 'edit' | 'shell' | 'test' | 'review' | 'git' | 'worktree' | 'rollback' | 'ci'
  | 'multi' | 'sessions' | 'isolation' | 'remote' | 'share'
  | 'files' | 'browser' | 'knowledge' | 'workflow' | 'search' | 'citations' | 'analysis' | 'export'
export type Support = 'yes' | 'limited' | 'plugin' | 'via' | 'no' | 'unknown' | 'na'
export interface Edition {
  id: string
  label: Pair
  surfaces: Surface[]
  region?: 'cn' | 'global'
  plan?: string | string[]
  aliases?: string[]
  condition?: string
  tier?: Pair
  features: Partial<Record<Feature, Support>>
  // Each published capability has its own evidence. check-agents validates key parity.
  featureRefs: Partial<Record<Feature, number[]>>
  note: Pair
  refs: number[] // 1-based source indices, scoped to this edition
}
export interface AgentReview {
  slug: string
  name: string
  maker: string
  aliases: string[]
  groups: Group[]
  date: string
  headline: Pair // short distinguishing phrase
  summary: Pair
  cost: Pair // short label
  pricing: Pair
  models: Pair
  caveat: Pair
  evidence: Record<'overview' | 'pricing' | 'models' | 'caveat' | 'alternative', number[]>
  editions: Edition[]
  tasks: { title: Pair; body: Pair; refs: number[] }[]
  faqs: { q: Pair; a: Pair; refs: number[] }[]
  alternative: { slug: string; why: Pair }
  sources: [label: string, url: string][]
  plan?: string // verified plan slug in the Chinese catalog
}
