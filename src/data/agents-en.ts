/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器、plan-alternates 的 enAgentAlternates 映射与 agent-catalog、agent-pages
 * [OUTPUT]: 对外提供 英文 Agent 评测与指南数据、enAgentSlugs、enAgentsBySlug 与 getEnAgent 查询器
 * [POS]: data 的英文 Agent 承接层，驱动 /en/agents/[slug] 与 /sitemap.xml 并与中文 /agents/[slug] 互指 hreflang
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { reviews } from './agent-catalog'
import { reviewPage } from './agent-pages'
import type { ContentPageData } from '../types'
import { defineContentPage } from './content-page'
import { enAgentAlternates } from './plan-alternates'

export const enClineAgent = defineContentPage({
  slug: 'cline',
  accent: 'orange',
  seo: {
    title: 'Cline v4 Guide 2026: IDE, Desktop, Cloud Sandboxes & $9.99 ClinePass',
    description: 'Open-source Cline v4.1.28 across VS Code, JetBrains, CLI, Desktop, Cline Cloud (10 parallel PR tasks) and Kanban, with Plugins Hub, $9.99 ClinePass and full BYOK support.',
    canonical: 'https://codingplan.org/en/agents/cline',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('cline'),
  },
  hero: {
    badge: 'Full-Stack Open Source · Cline v4',
    title: 'Cline v4',
    highlight: 'IDE, Desktop & Cloud Agent',
    description: 'Evolved from a VS Code extension into a full open-source platform: IDE plugins (v4.1.28), headless CLI, Cline Desktop, Cline Cloud (10 concurrent PR sandboxes), Kanban board, Plugins Hub and optional $9.99/mo ClinePass.',
    stats: [
      { value: 'Open Source', label: 'Zero BYOK fee' },
      { value: '$9.99/mo', label: 'Optional ClinePass' },
      { value: '10× Parallel', label: 'Cline Cloud tasks' },
    ],
  },
  sections: [
    {
      title: 'Top BYOK coding plans for Cline',
      table: {
        columns: ['Plan', 'Entry price', 'Why it pairs well'],
        featuredColumn: 1,
        rows: [
          ['OpenCode Go', '$10/mo ($9 yearly)', '37 live models (GLM-5.4, MiniMax M4, K3.1 Pro, DeepSeek V4.1)'],
          ['Z.ai GLM Coding Plan', '$18/mo ($12.6 yearly)', 'GLM-5.4 1.5× quota + 50% off-peak Credits'],
          ['MiniMax M Plan Global', '$22/mo', 'MiniMax M4 exempt from 5-hour cap'],
          ['Kimi Code Global', '$19/mo', 'Open-weights K3.1 Pro with no weekly cap'],
        ],
        rowLinks: ['/en/plans/opencode-go', '/en/plans/glm', '/en/plans/minimax', '/en/plans/kimi'],
      },
    },
  ],
  faqs: [
    { question: 'How does Cline differ from Kilo Code?', answer: 'Cline maintains its own full-stack IDE + Desktop + Cloud + ClinePass platform; Kilo Code succeeded the sunset Roo Code project and rebuilt its CLI on OpenCode MIT.' },
  ],
  related: [
    { kind: 'Agent', title: 'Kilo Code Guide', description: 'Leading open-source Roo Code successor.', href: '/en/agents/kilo-code' },
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Best multi-model BYOK companion.', href: '/en/plans/opencode-go' },
  ],
})

export const enKiloCodeAgent = defineContentPage({
  slug: 'kilo-code',
  accent: 'purple',
  seo: {
    title: 'Kilo Code Guide 2026: Open-Source Roo Code Successor Rebuilt on OpenCode',
    description: 'Kilo Code guide: leading open-source successor after Roo Code’s May 2026 sunset, rebuilt on OpenCode MIT with direct ~/.roo/ migration across VS Code, JetBrains, CLI and Cloud.',
    canonical: 'https://codingplan.org/en/agents/kilo-code',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('kilo-code'),
  },
  hero: {
    badge: 'Open-Source Successor · Kilo Code',
    title: 'Kilo Code',
    highlight: 'Roo Code Successor on OpenCode',
    description: 'After Roo Code officially sunset and archived its repositories on May 15, 2026, Kilo Code became the premier open-source migration path — rebuilding its core on OpenCode (MIT) with seamless ~/.roo/ → ~/.kilocode/ migration and zero-markup BYOK.',
    stats: [
      { value: 'MIT Core', label: 'Rebuilt on OpenCode' },
      { value: '4 Surfaces', label: 'VS Code/JB/CLI/Cloud' },
      { value: '~/.kilocode/', label: 'Direct Roo migration' },
    ],
  },
  sections: [
    {
      title: 'Recommended coding plans for Kilo Code',
      table: {
        columns: ['Plan', 'Entry price', 'Integration'],
        featuredColumn: 1,
        rows: [
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Officially certified for Kilo Code CLI (shared MIT core)'],
          ['Z.ai GLM Coding Plan', '$18/mo ($12.6 yearly)', 'Native Anthropic/OpenAI endpoints for GLM-5.4'],
          ['MiniMax M Plan Global', '$22/mo', 'M4 (no 5h cap) & M3.1 Flash'],
          ['Kimi Code Global', '$19/mo', 'K3.1 Pro & K2.8 Preview'],
        ],
        rowLinks: ['/en/plans/opencode-go', '/en/plans/glm', '/en/plans/minimax', '/en/plans/kimi'],
      },
    },
  ],
  faqs: [
    { question: 'Is Kilo Code free to use with my own coding plan?', answer: 'Yes — Kilo Code is free and open-source with zero BYOK markup; optional Kilo Gateway and Kilo Pass ($19–$199/mo) are strictly opt-in.' },
  ],
  related: [
    { kind: 'Agent', title: 'OpenCode 2.0 Guide', description: 'Shared MIT architecture and Go subscription.', href: '/en/agents/opencode' },
    { kind: 'Agent', title: 'Cline v4 Guide', description: 'Alternative open-source IDE & Desktop agent.', href: '/en/agents/cline' },
  ],
})

export const enAgentsBySlug: Record<string, ContentPageData> = {
  ...Object.fromEntries(reviews.map(a => [a.slug, reviewPage(a, 'en')])),
  cline: enClineAgent, 'kilo-code': enKiloCodeAgent,
}
export const enAgentSlugs = Object.keys(enAgentsBySlug)
export function getEnAgent(slug: string): ContentPageData | undefined {
  return Object.hasOwn(enAgentsBySlug, slug) ? enAgentsBySlug[slug] : undefined
}
