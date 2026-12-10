/**
 * [INPUT]: 依赖 Next.js 静态参数/404 能力、ArticlePage、JsonLd 与 agents-en 的 enAgentSlugs / getEnAgent 映射
 * [OUTPUT]: 对外提供 /en/agents/[slug] 英文智能体指南静态页（8 款主流 Agent）及逐页 Metadata
 * [POS]: app/(en)/en/agents 的参数化入口，承接海外编程智能体查询并与中文页互指 hreflang
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { enAgentSlugs, getEnAgent } from '@/src/data/agents-en'
import { buildMetadata } from '@/src/data/metadata'

interface EnAgentRouteProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return enAgentSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: EnAgentRouteProps): Promise<Metadata> {
  const page = getEnAgent((await params).slug)
  return page ? buildMetadata(page.seo) : {}
}

export default async function EnAgentPage({ params }: EnAgentRouteProps) {
  const page = getEnAgent((await params).slug)
  if (!page) notFound()

  return (
    <>
      <JsonLd data={page.seo.jsonLd} />
      <ArticlePage page={page} />
    </>
  )
}
