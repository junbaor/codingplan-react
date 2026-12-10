/**
 * [INPUT]: 依赖同目录 og-cards.json 高频页面 OG 卡片单一真相源
 * [OUTPUT]: 对外提供 ogImageForPath(pathname) 路由→专属 OG 图路径查询器与默认回落图常量
 * [POS]: data 的社交分享图路由映射层，供 metadata.ts 与 seo.ts 消费，与 scripts/generate-og.ts 同源
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import ogCards from './og-cards.json'

export const DEFAULT_OG_IMAGE = '/og/default.png'

const ogByPath = new Map<string, string>(
  ogCards.map((card) => [card.path, `/og/${card.file}`]),
)

/** 按站点 pathname 返回专属 OG 图路径（未配置专属图时回落 /og/default.png） */
export function ogImageForPath(pathname: string): string {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  return ogByPath.get(normalized) ?? DEFAULT_OG_IMAGE
}
