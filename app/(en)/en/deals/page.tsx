/**
 * [INPUT]: 依赖 ArticlePage、JsonLd、buildMetadata 与 enDealsPage 数据
 * [OUTPUT]: 对外提供静态生成的 /en/deals 英文折扣与优惠汇总页
 * [POS]: app/(en) 的高转化交易意图入口，与 /deals 双向 hreflang 对称
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { enDealsPage } from '@/src/data/deals-en'
import { buildMetadata } from '@/src/data/metadata'

export const metadata: Metadata = buildMetadata(enDealsPage.seo)

export default function EnDeals() {
  return (
    <>
      <JsonLd data={enDealsPage.seo.jsonLd} />
      <ArticlePage page={enDealsPage} />
    </>
  )
}
