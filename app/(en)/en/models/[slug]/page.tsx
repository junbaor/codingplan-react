/**
 * [INPUT]: 依赖 Next.js 静态参数/404 能力、ArticlePage、JsonLd 与 models-en 的 enModelSlugs / getEnModel 映射
 * [OUTPUT]: 对外提供 /en/models/[slug] 英文模型评测静态页（8 款 Q4 旗舰）及逐页 Metadata
 * [POS]: app/(en)/en/models 的参数化入口，承接海外前沿模型搜索流量并与中文页互指 hreflang
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { buildMetadata } from '@/src/data/metadata'
import { enModelSlugs, getEnModel } from '@/src/data/models-en'

interface EnModelRouteProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return enModelSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: EnModelRouteProps): Promise<Metadata> {
  const page = getEnModel((await params).slug)
  return page ? buildMetadata(page.seo) : {}
}

export default async function EnModelPage({ params }: EnModelRouteProps) {
  const page = getEnModel((await params).slug)
  if (!page) notFound()

  return (
    <>
      <JsonLd data={page.seo.jsonLd} />
      <ArticlePage page={page} />
    </>
  )
}
