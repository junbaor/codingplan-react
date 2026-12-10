/**
 * [INPUT]: 依赖 ArticlePage、JsonLd、metadata 与 hubs 的 enModelsHub
 * [OUTPUT]: 对外提供 /en/models 英文模型集合页及静态 Metadata
 * [POS]: app/(en)/en/models 的集合根入口，与中文 /models 互为 hreflang 姊妹页
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { enModelsHub } from '@/src/data/hubs'
import { buildMetadata } from '@/src/data/metadata'

export const metadata: Metadata = buildMetadata(enModelsHub.seo)

export default function EnModelsHubPage() {
  return (
    <>
      <JsonLd data={enModelsHub.seo.jsonLd} />
      <ArticlePage page={enModelsHub} />
    </>
  )
}
