/**
 * [INPUT]: 依赖 agent-schema 的产品、能力及版本类型
 * [OUTPUT]: 目录投影、双语指标字典、按产品及版本别名和套餐筛选、对比行生成
 * [POS]: data 中供服务端与浏览器共用的纯函数，不依赖评测正文
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { AgentReview, Edition, Feature, Group, Pair, Support, Surface } from './agent-schema'

export const groups: Record<Group, Pair> = {
  code: ['编程开发', 'Coding'], manage: ['多 Agent 管理', 'Agent management'],
  office: ['办公与知识', 'Productivity'], research: ['科研与分析', 'Research'],
}
export const surfaces: Record<Surface, Pair> = {
  cli: ['CLI', 'CLI'], ide: ['IDE', 'IDE'], desktop: ['桌面端', 'Desktop'],
  web: ['网页', 'Web'], mobile: ['移动端', 'Mobile'], cloud: ['云端', 'Cloud'],
}
export const support: Record<Support, Pair> = {
  yes: ['支持', 'Supported'], limited: ['有条件', 'Conditional'], plugin: ['需扩展', 'Extension'],
  via: ['依赖其他工具', 'Via another tool'], no: ['不支持', 'Unsupported'],
  unknown: ['待核实', 'Unverified'], na: ['不适用', 'N/A'],
}
export const featureNames: Record<Feature, Pair> = {
  free: ['免费入口', 'Free access'], open: ['开源', 'Open source'], byok: ['自带密钥', 'BYOK'],
  endpoint: ['自定义端点', 'Custom endpoint'], local: ['本地模型', 'Local models'],
  approval: ['操作审批', 'Approvals'], sandbox: ['沙箱', 'Sandbox'],
  mcp: ['MCP', 'MCP'], skills: ['Skills', 'Skills'], hooks: ['Hooks', 'Hooks'],
  rules: ['项目规则', 'Project rules'], memory: ['长期记忆', 'Memory'], subagents: ['子 Agent', 'Subagents'],
  parallel: ['并行任务', 'Parallel tasks'], schedule: ['定时任务', 'Scheduling'], background: ['后台执行', 'Background work'],
  repo: ['仓库检索', 'Repository search'], edit: ['修改文件', 'File edits'], shell: ['执行命令', 'Shell'],
  test: ['运行测试', 'Test execution'], review: ['变更审查', 'Change review'], git: ['Git 操作', 'Git operations'],
  worktree: ['Git 工作树', 'Git worktrees'], rollback: ['撤销改动', 'Rollback'], ci: ['持续集成', 'CI'],
  multi: ['多种执行器', 'Multiple agents'], sessions: ['会话管理', 'Sessions'], isolation: ['任务隔离', 'Task isolation'],
  remote: ['远程操作', 'Remote access'], share: ['协作共享', 'Sharing'], files: ['文档处理', 'Documents'],
  browser: ['浏览器操作', 'Browser tools'], knowledge: ['知识库', 'Knowledge base'], workflow: ['工作流', 'Workflows'],
  search: ['联网检索', 'Web search'], citations: ['引用溯源', 'Citations'], analysis: ['数据分析', 'Data analysis'], export: ['导出结果', 'Export'],
}
export const sections: { title: Pair; group?: Group; keys: Feature[] }[] = [
  { title: ['接入与权限', 'Access and permissions'], keys: ['free','open','byok','endpoint','local','approval','sandbox'] },
  { title: ['Agent 能力', 'Agent capabilities'], keys: ['mcp','skills','hooks','rules','memory','subagents','parallel','schedule','background'] },
  { title: groups.code, group: 'code', keys: ['repo','edit','shell','test','review','git','worktree','rollback','ci'] },
  { title: groups.manage, group: 'manage', keys: ['multi','sessions','isolation','remote','share'] },
  { title: groups.office, group: 'office', keys: ['files','browser','knowledge','workflow'] },
  { title: groups.research, group: 'research', keys: ['search','citations','analysis','export'] },
]
export const plans: Record<string, string> = {
  zhipu: 'GLM Coding Plan', aliyun: 'Bailian Token Plan', kimi: 'Kimi', minimax: 'MiniMax M Plan',
  'opencode-go': 'OpenCode Go', 'tencent-token-plan': 'Tencent Token Plan', antigravity: 'Google AI',
}

type Version = Pick<Edition, 'id' | 'region' | 'features' | 'surfaces' | 'plan' | 'aliases'> & {
  label: string
  tier?: string
  condition?: string
}
export type Card = Pick<AgentReview, 'slug' | 'name' | 'maker' | 'aliases' | 'groups'> & {
  headline: string
  cost: string
  editions: Version[]
}
export interface Filters {
  query: string
  group: Group | ''
  surface: Surface | ''
  region: 'cn' | 'global' | ''
  features: Feature[]
  plan: string
}
export const initialFilters: Filters = { query: '', group: '', surface: '', region: '', features: [], plan: '' }

export function toCard(a: AgentReview, lang: 0 | 1): Card {
  return {
    slug: a.slug, name: a.name, maker: a.maker, aliases: a.aliases, groups: a.groups,
    headline: a.headline[lang], cost: a.cost[lang],
    editions: a.editions.map(e => ({
      id: e.id, aliases: e.aliases, label: e.label[lang], tier: e.tier?.[lang], surfaces: e.surfaces, features: e.features,
      region: e.region, plan: e.plan, condition: e.condition,
    })),
  }
}
const normalize = (s: string) => s.toLowerCase().replace(/[\s._-]/g, '')
export const unique = <T,>(values: T[]) => Array.from(new Set(values))
export const editionPlans = (e: Pick<Edition, 'plan'>): string[] => e.plan ? [e.plan].flat() : []

export function matchingEditions(card: Card, filters: Filters): Version[] {
  const { query, group, surface, region, features, plan } = filters
  if (group && !card.groups.includes(group)) return []
  const term = normalize(query)
  const contains = (value: string) => normalize(value).includes(term)
  const whole = [card.name, card.slug, card.maker].some(contains)
  const scoped = card.editions.filter(e => [e.label, ...(e.aliases ?? []), card.name + e.id, ...e.surfaces.map(s => card.name + s)].some(contains))
  const candidates = whole || (!scoped.length && card.aliases.some(contains)) ? card.editions : scoped
  return candidates.filter(e =>
    (!surface || e.surfaces.includes(surface)) &&
    (!region || e.region === region) &&
    (!plan || editionPlans(e).includes(plan)) &&
    features.every(k => {
      const value = e.features[k]
      return value === 'yes' || (k !== 'free' && k !== 'open' && value === 'limited')
    }),
  )
}

export function filterCards(items: Card[], filters: Filters) {
  // PI-Desktop is a separate product. A generated "Pi + desktop" match would imply an official edition.
  const term = normalize(filters.query)
  const exact = term && items.find(c => [c.name, c.slug].some(v => normalize(v) === term))
  return (exact ? [exact] : items).flatMap(c => {
    const editions = matchingEditions(c, filters)
    return editions.length ? [{ ...c, editions }] : []
  })
}

export function selectEditions(card: Card, ids: string[]): Card {
  const editions = card.editions.filter(v => ids.includes(v.id))
  if (!editions.length || editions.length === card.editions.length) return card
  return { ...card, editions }
}

// Tier requirements apply to the selected versions. A general starting price cannot stand in for these.
export function costFor(card: Card, lang: 0 | 1, narrowed: boolean) {
  if (!narrowed) return card.cost
  const tiers = unique(card.editions.map(e => e.tier).filter((t): t is string => !!t))
  if (tiers.length) return tiers.join(' / ')
  if (card.editions.every(e => e.features.free === 'no')) return lang ? 'Paid access required' : '需要付费权限'
  return (lang ? 'Product pricing · ' : '产品整体 · ') + card.cost
}

export function togglePick(picks: string[], slug: string) {
  if (picks.includes(slug)) return picks.filter(v => v !== slug)
  return picks.length < 4 ? [...picks, slug] : picks
}
export function canCompare(count: number) { return count >= 2 && count <= 4 }

export function valueFor(e: Version, key: Feature): Support {
  return e.features[key] ?? 'unknown'
}

// Compare facts independently of display order, translated labels and evidence URLs.
export function featureSignature(card: Card, key: Feature) {
  const facts = card.editions.flatMap(e => {
    const value = valueFor(e, key)
    if (value === 'unknown') return []
    return e.surfaces.map(s => JSON.stringify([s, e.region, e.tier, value, value === 'limited' ? e.condition : null]))
  })
  return unique(facts).sort().join('|')
}

export function featureSections(cards: Card[], differences: boolean) {
  return sections.map(section => {
    const common = !section.group || cards.every(c => c.groups.includes(section.group!))
    const keys = section.keys.filter(key => {
      const signatures = cards.map(c => featureSignature(c, key))
      return signatures.some(Boolean) && (!differences || new Set(signatures).size > 1)
    })
    return { ...section, keys, common }
  }).filter(s => s.keys.length).sort((a, b) => Number(b.common) - Number(a.common))
}
