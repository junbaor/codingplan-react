/**
 * [INPUT]: 依赖 agent-catalog 与 agent-compare、content-page、语言映射和站点 URL
 * [OUTPUT]: 构建两种语言的 Agent 评测页、逐项来源链接、集合元数据与同语种相关入口
 * [POS]: data 的评测内容装配器，保持既有内容页结构与 SEO 管线
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData, Locale, SourceLink } from '../types'
import type { AgentReview } from './agent-schema'
import { extraGuides, reviewBySlug, reviews } from './agent-catalog'
import { groups, plans, unique } from './agent-compare'
import { defineContentPage } from './content-page'
import { zhPlanAlternates } from './plan-alternates'
import { siteUrl } from './site-version'

const relatedModels: Record<string, [string, string]> = {
  'claude-code': ['claude-fable-5.2', 'Claude Fable 5.2'], codex: ['gpt-6.2','GPT-6.2'],
  'kimi-code': ['kimi-k3.1-pro','Kimi K3.1 Pro'], 'minimax-code': ['minimax-m4','MiniMax M4'],
  'qwen-code': ['qwen4-max','Qwen4-Max'], qoder: ['qwen4-max','Qwen4-Max'],
  zcode: ['glm-5.4','GLM-5.4'], antigravity: ['gemini-4-neon','Gemini 4 Neon'],
}
const ecosystems = [
  ['pi','pi-desktop','oh-my-pi'], ['deepseek-harness','dsh-desktop','ds-bot'],
  ['cursor','grok-build','grok-app'], ['gemini-cli','antigravity'], ['github-copilot','vscode'],
  ['claude-code','claude-science'], ['t3-code','orca'],
]

export function sourceLinks(a: AgentReview, ids: number[]): SourceLink[] {
  return ids.map(index => {
    const source = a.sources[index - 1]
    if (!source) throw new Error(a.slug + ' 引用编号越界 ' + index)
    return { index, label: source[0], url: source[1] }
  })
}

export function reviewPage(a: AgentReview, locale: Locale): ContentPageData {
  const en = locale === 'en'
  const i = en ? 1 : 0
  const base = en ? '/en' : ''
  const related: ContentPageData['related'] = []
  const peers = ecosystems.find(s => s.includes(a.slug)) ?? []
  for (const slug of unique([a.alternative.slug, ...peers])) {
    const other = reviewBySlug.get(slug)
    if (!other || slug === a.slug) continue
    related.push({
      kind: slug === a.alternative.slug ? (en ? 'Alternative' : '替代选择') : (en ? 'Related agent' : '相关工具'),
      title: other.name, href: base + '/agents/' + slug,
      description: slug === a.alternative.slug ? a.alternative.why[i] : other.headline[i],
    })
  }
  if (a.plan) {
    const path = zhPlanAlternates(a.plan).find(item => item.lang === locale)
    if (path) related.push({ kind: en ? 'Plan' : '套餐', title: plans[a.plan] ?? a.plan, href: new URL(path.href).pathname })
  }
  const model = relatedModels[a.slug]
  if (model) related.push({ kind: en ? 'Model guide' : '相关模型', title: model[1], href: base + '/models/' + model[0] })
  if (a.slug === 'deepseek-harness') related.push({ kind: en ? 'Guide' : '专题', title: 'DeepSeek Harness & Hermes', href: base + '/deepseek-hermes' })
  if (!en && a.slug === 'claude-code') related.push({kind:'配置教程',title:'Claude Code 接入智谱 GLM',href:'/blogs/claude-code-with-glm'})
  const title = (en ? a.name + ' review' : a.name + ' 评测') + ' | ' + a.headline[i]
  const page = defineContentPage({
    slug: a.slug, accent: 'cyan',
    seo: { locale, canonical: siteUrl + base + '/agents/' + a.slug, title, description: a.summary[i], ogType: 'article' },
    hero: { highlight: '', title: a.name, badge: a.maker, description: a.summary[i] },
    sections: [], faqs: a.faqs.map(f => ({ question: f.q[i], answer: f.a[i], sources: sourceLinks(a, f.refs) })), related,
  })
  const article = page.seo.jsonLd.find(item => item['@type'] === 'Article')
  if (article) {
    article.headline = title
    // A site-wide data refresh is not a new publication of each review.
    delete article.datePublished
    article.dateModified = a.date
    article.citation = a.sources.map(([,url]) => url)
    article.about = { '@type': 'SoftwareApplication', name: a.name, alternateName: a.aliases, applicationCategory: groups[a.groups[0]][i] }
  }
  return page
}

export function directoryPage(locale: Locale): ContentPageData {
  const en = locale === 'en'
  const i = en ? 1 : 0
  const root = en ? '/en/agents' : '/agents'
  const title = en ? 'Compare AI agents' : 'AI Agent 对比'
  const description = en
    ? 'Compare coding agents, desktop workspaces and research tools by platform, cost, model access and features. Choose two to four to see the differences.'
    : '按使用场景、客户端和模型接入方式筛选 AI Agent。勾选 2 至 4 款，逐项查看功能差异、费用和使用限制。'
  const page = defineContentPage({
    slug: en ? 'en-agents' : 'agents', accent: 'cyan',
    seo: {
      locale, canonical: siteUrl + root, ogType: 'website', description,
      title: en ? 'Compare ' + reviews.length + ' AI agents for coding, work and research | CodingPlan' : 'AI Agent 对比与评测 - ' + reviews.length + ' 款编程、办公与科研工具 | CodingPlan',
    },
    hero: { highlight: '', title, description, badge: 'CodingPlan' },
    sections: [], hubTitle: title,
    hubItems: [...reviews.map(r => ({href: root + '/' + r.slug, title:r.name,description:r.headline[i]})),
      ...extraGuides.filter(g => !en || g.en).map(g=>({ href: root + '/' + g.slug, title:g.name, description: '' }))],
    faqs: en ? [
      { question: 'What counts as a match?', answer: 'All selected features must apply to the same edition. Conditional features show a link to the relevant version. Unknown capabilities and third-party extensions do not count as built-in support.' },
      { question: 'Does a free app include model usage?', answer: 'A free client may still require a paid API key or a separate model subscription. Check costs and limits on the product page.' },
      { question: 'How are the reviews verified?', answer: 'We check first-party documentation, pricing pages and maintainer repositories. Reviews link to their sources and show the check date. A documented capability does not imply a hands-on test.' },
    ] : [
      { question: '选中多个条件后，哪些产品会留下？', answer: '必须在同一版本满足所选条件。有限制的能力会标注适用版本。待核实的能力和需要额外扩展的功能不算原生支持。' },
      { question: '免费入口意味着模型调用也免费吗？', answer: '不一定。客户端可以免费下载，模型可能需要另付 API 费用或订阅。进入评测页可查看费用说明和适用条件。' },
      { question: '这些 Agent 的功能是怎么核实的？', answer: '首批评测依据官方文档、定价页和维护者仓库。每页都列出核验日期和原始资料，实际操作验证的结果会单独标注。' },
    ], related: [],
  })
  page.seo.jsonLd = page.seo.jsonLd.filter(item => item['@type'] !== 'Article')
  page.seo.jsonLd.unshift({ '@context':'https://schema.org', '@type':'CollectionPage', name:title, url:page.seo.canonical, description, inLanguage:locale })
  return page
}
