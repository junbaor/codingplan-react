/**
 * [INPUT]: 依赖 ArticlePage、JsonLd、metadata 与 hubs 的 enAgentsHub
 * [OUTPUT]: 对外提供 /en/agents 英文智能体集合页及静态 Metadata
 * [POS]: app/(en)/en/agents 的集合根入口，与中文 /agents 互为 hreflang 姊妹页
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { enAgentsHub } from '@/src/data/hubs'
import { buildMetadata } from '@/src/data/metadata'

export const metadata: Metadata = buildMetadata(enAgentsHub.seo)

export default function EnAgentsHubPage() {
  return (
    <>
      <JsonLd data={enAgentsHub.seo.jsonLd} />
      <ArticlePage page={enAgentsHub} />
    </>
  )
}
