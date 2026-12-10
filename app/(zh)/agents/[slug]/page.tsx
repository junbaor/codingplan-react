/**
 * [INPUT]: 依赖 Next.js 静态参数/404 能力、ArticlePage、JsonLd 与 agents 的 agentSlugs / getAgent 映射
 * [OUTPUT]: 对外提供 /agents/[slug] 静态智能体指南页（12 款 AI 编程 Agent）及逐页 Metadata
 * [POS]: app/(zh)/agents 的参数化入口，承接「智能体名 + 价格/配置」查询并导向平台详情
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { agentSlugs, getAgent } from '@/src/data/agents'
import { buildMetadata } from '@/src/data/metadata'

interface ToolRouteProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return agentSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ToolRouteProps): Promise<Metadata> {
  const page = getAgent((await params).slug)
  return page ? buildMetadata(page.seo) : {}
}

export default async function Tool({ params }: ToolRouteProps) {
  const page = getAgent((await params).slug)
  if (!page) notFound()

  return (
    <>
      <JsonLd data={page.seo.jsonLd} />
      <ArticlePage page={page} />
    </>
  )
}
