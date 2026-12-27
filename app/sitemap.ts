/**
 * [INPUT]: 依赖 Next.js MetadataRoute 类型、中英文 plans/models/agents/blogs/hubs 集合清单与 DATA_UPDATED_AT
 * [OUTPUT]: 对外提供全站 141 个 URL 的 /sitemap.xml（含完整 zh↔en hreflang alternates），lastmod 与全站数据更新日期同源
 * [POS]: app 的站点地图入口，与静态生成路由共用各集合 slug 与专题 hreflang 数据源
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { MetadataRoute } from 'next'
import { agentSlugs, getAgent } from '@/src/data/agents'
import { enAgentSlugs, getEnAgent } from '@/src/data/agents-en'
import { blogSlugs, enBlogSlugs } from '@/src/data/blogs'
import { dealsPage } from '@/src/data/deals'
import { enDealsPage } from '@/src/data/deals-en'
import { agentsHub, blogsHub, enAgentsHub, enBlogsHub, enModelsHub, modelsHub } from '@/src/data/hubs'
import { leaderboardPage } from '@/src/data/leaderboard'
import { enLeaderboardPage } from '@/src/data/leaderboard-en'
import { getModel, modelSlugs } from '@/src/data/models'
import { enModelSlugs, getEnModel } from '@/src/data/models-en'
import { planSlugs, plansBySlug } from '@/src/data/plans'
import { enPlanSlugs, getEnPlan } from '@/src/data/plans-en'
import { DATA_UPDATED_AT, siteUrl } from '@/src/data/site-version'
import { alternateLanguages } from '@/src/data/alternate-languages'
import { dshHermesIntroData } from '@/src/data/topic-deepseek-hermes'
import { dshHermesIntroDataEn } from '@/src/data/topic-deepseek-hermes-en'

const lastModified = new Date(DATA_UPDATED_AT)

function languagesOf(alternates?: Array<{ lang: string; href: string }>) {
  if (!alternates) return undefined
  return { languages: alternateLanguages(alternates, `sitemap ${alternates.map(({ href }) => href).join(', ')}`) }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: { languages: { 'zh-CN': siteUrl, en: `${siteUrl}/en`, 'x-default': siteUrl } },
    },
    {
      url: `${siteUrl}/en`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: { languages: { en: `${siteUrl}/en`, 'zh-CN': siteUrl, 'x-default': siteUrl } },
    },
    ...planSlugs.map((slug) => ({
      url: `${siteUrl}/plans/${slug}`,
      lastModified,
      changeFrequency: slug === 'tencentcloud' ? 'monthly' as const : 'weekly' as const,
      priority: slug === 'tencentcloud' ? 0.5 : slug === 'baiyunzhisuan' ? 0.7 : 0.85,
      alternates: languagesOf(plansBySlug[slug].seo.alternates),
    })),
    ...enPlanSlugs.map((slug) => ({
      url: `${siteUrl}/en/plans/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
      alternates: languagesOf(getEnPlan(slug)?.seo.alternates),
    })),
    {
      url: `${siteUrl}/deals`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languagesOf(dealsPage.seo.alternates),
    },
    {
      url: `${siteUrl}/en/deals`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languagesOf(enDealsPage.seo.alternates),
    },
    {
      url: `${siteUrl}/changelog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blogs`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: languagesOf(blogsHub.seo.alternates),
    },
    ...blogSlugs.map((slug) => ({
      url: `${siteUrl}/blogs/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/leaderboard`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languagesOf(leaderboardPage.seo.alternates),
    },
    {
      url: `${siteUrl}/en/leaderboard`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: languagesOf(enLeaderboardPage.seo.alternates),
    },
    {
      url: `${siteUrl}/agents`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: languagesOf(agentsHub.seo.alternates),
    },
    ...agentSlugs.map((slug) => ({
      url: `${siteUrl}/agents/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
      alternates: languagesOf(getAgent(slug)?.seo.alternates),
    })),
    {
      url: `${siteUrl}/en/agents`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: languagesOf(enAgentsHub.seo.alternates),
    },
    ...enAgentSlugs.map((slug) => ({
      url: `${siteUrl}/en/agents/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
      alternates: languagesOf(getEnAgent(slug)?.seo.alternates),
    })),
    {
      url: `${siteUrl}/models`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: languagesOf(modelsHub.seo.alternates),
    },
    ...modelSlugs.map((slug) => ({
      url: `${siteUrl}/models/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
      alternates: languagesOf(getModel(slug)?.seo.alternates),
    })),
    {
      url: `${siteUrl}/en/models`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: languagesOf(enModelsHub.seo.alternates),
    },
    ...enModelSlugs.map((slug) => ({
      url: `${siteUrl}/en/models/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.75,
      alternates: languagesOf(getEnModel(slug)?.seo.alternates),
    })),
    {
      url: `${siteUrl}/en/blogs`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.7,
      alternates: languagesOf(enBlogsHub.seo.alternates),
    },
    ...enBlogSlugs.map((slug) => ({
      url: `${siteUrl}/en/blogs/${slug}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/deepseek-hermes`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: languagesOf(dshHermesIntroData.seo.alternates),
    },
    {
      url: `${siteUrl}/en/deepseek-hermes`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: languagesOf(dshHermesIntroDataEn.seo.alternates),
    },
  ]
}
