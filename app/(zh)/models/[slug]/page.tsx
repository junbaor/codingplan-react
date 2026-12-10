/**
 * [INPUT]: 依赖 Next.js 静态参数/404 能力、ArticlePage、JsonLd 与 models 的 modelSlugs / getModel 映射
 * [OUTPUT]: 对外提供 /models/[slug] 静态模型评测页（17 个模型）及逐页 Metadata
 * [POS]: app/(zh)/models 的参数化入口，承接「模型名 + 怎么样/价格」长尾查询
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/src/components/ArticlePage'
import { JsonLd } from '@/src/components/JsonLd'
import { buildMetadata } from '@/src/data/metadata'
import { getModel, modelSlugs } from '@/src/data/models'

interface ModelRouteProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return modelSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ModelRouteProps): Promise<Metadata> {
  const page = getModel((await params).slug)
  return page ? buildMetadata(page.seo) : {}
}

export default async function Model({ params }: ModelRouteProps) {
  const page = getModel((await params).slug)
  if (!page) notFound()

  return (
    <>
      <JsonLd data={page.seo.jsonLd} />
      <ArticlePage page={page} />
    </>
  )
}
