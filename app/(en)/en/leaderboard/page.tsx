/**
 * [INPUT]: 依赖 ArticlePage、JsonLd、buildMetadata 与 enLeaderboardPage 数据
 * [OUTPUT]: 对外提供静态生成的 /en/leaderboard 英文性价比榜单页
 * [POS]: app/(en) 的榜单意图入口，与 /leaderboard 双向 hreflang 对称
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { enLeaderboardPage } from '@/src/data/leaderboard-en'
import { buildMetadata } from '@/src/data/metadata'

export const metadata: Metadata = buildMetadata(enLeaderboardPage.seo)

export default function EnLeaderboard() {
  return (
    <>
      <JsonLd data={enLeaderboardPage.seo.jsonLd} />
      <ArticlePage page={enLeaderboardPage} />
    </>
  )
}
