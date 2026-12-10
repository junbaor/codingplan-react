/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器、plan-alternates 的 enAgentAlternates 映射与 2026-12 官方核实数据
 * [OUTPUT]: 对外提供 8 款英文 AI 编程智能体指南页数据、enAgentSlugs、enAgentsBySlug 与 getEnAgent 查询器
 * [POS]: data 的英文 Agent 承接层，驱动 /en/agents/[slug] 与 /sitemap.xml 并与中文 /agents/[slug] 互指 hreflang
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData } from '../types'
import { defineContentPage } from './content-page'
import { enAgentAlternates } from './plan-alternates'

export const enAntigravityAgent = defineContentPage({
  slug: 'antigravity',
  accent: 'cyan',
  seo: {
    title: 'Google Antigravity Guide 2026: Orchestrator, /swarm & Pro $19.99 Pricing',
    description: 'Complete guide to Google Antigravity (replacing Gemini CLI): App, IDE, CLI (agy), Python SDK, bi-directional Orchestrator, Git-worktree /swarm and Google AI Pro ($19.99) access to Gemini 4 + Claude 5.5.',
    canonical: 'https://codingplan.org/en/agents/antigravity',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('antigravity'),
  },
  hero: {
    badge: 'Agent-First Platform · Google Antigravity',
    title: 'Google Antigravity',
    highlight: 'Multi-Agent Development Suite',
    description: 'Google’s official successor to personal Gemini CLI and Code Assist: spans Desktop App, IDE, CLI (agy), IDE extensions and Python SDK, pairing Orchestrator and Git-worktree /swarm with both Gemini 4 and Claude 5.5.',
    stats: [
      { value: '$0 / $19.99', label: 'Free / Pro / mo' },
      { value: 'Gemini 4 + Claude', label: 'Dual flagship pool' },
      { value: '/swarm', label: 'Worktree multi-agent' },
    ],
  },
  sections: [
    {
      title: 'Core architecture & workflows',
      cards: [
        { icon: '🧭', title: 'Full multi-surface suite', description: 'Antigravity App (agent command center), Antigravity IDE (unlimited Tab + built-in browser), CLI (agy), VS Code/JetBrains/Xcode extensions, Remote Control and Python SDK.' },
        { icon: '🎼', title: 'Bi-directional Orchestrator', description: 'Planner (Neon/Carbon/Opus 5.5) and Executor (Hydrogen/Neon/Sonnet 5.5) collaborate inside one session — cutting quota burn 24% and speeding runs 19%.' },
        { icon: '🐝', title: 'Isolated /swarm execution', description: 'Coordinator spawns parallel workers and adversarial verifiers in isolated Git worktrees communicating via an append-only board.' },
      ],
    },
    {
      title: 'Pricing tiers (via Google AI subscriptions)',
      table: {
        columns: ['Tier', 'Price', 'Models & limits'],
        featuredColumn: 1,
        rows: [
          ['Individual Free', '$0/mo', 'Gemini 4 Hydrogen + unlimited Tab (weekly refresh); personal GEMINI_API_KEY BYOK'],
          ['Google AI Pro', '$19.99/mo ($199.99/yr)', '5h refresh · Gemini 4 Neon/Carbon/Hydrogen + Claude Opus/Sonnet 5.5 (paid non-trial) + 5TB'],
          ['Google AI Ultra 5x / 20x', '$99.99 / $199.99', '5× / 20× Pro quotas · separate Gemini & Claude pools · 20x adds $100/mo Cloud credits'],
        ],
        rowLinks: ['/en/plans/antigravity', '/en/plans/antigravity', '/en/plans/antigravity'],
      },
    },
  ],
  faqs: [
    { question: 'Can Antigravity connect to OpenCode Go or Z.ai GLM?', answer: 'No. Individual accounts only support Google subscriptions or a personal Google AI Studio GEMINI_API_KEY, not third-party OpenAI/Anthropic endpoints.' },
    { question: 'What happened to Gemini CLI?', answer: 'Google transitioned personal Gemini CLI and Code Assist users to Antigravity CLI (agy) and the Antigravity platform in June 2026.' },
  ],
  cta: { title: 'Explore Google Antigravity', label: 'Visit antigravity.google →', href: 'https://antigravity.google/pricing/' },
  related: [
    { kind: 'Plan', title: 'Google Antigravity Plans', description: 'Full Free, Pro, Ultra & Enterprise matrix.', href: '/en/plans/antigravity' },
    { kind: 'Model', title: 'Gemini 4 Neon & Carbon', description: '#1 AA Coding Agent benchmark deep dive.', href: '/en/models/gemini-4-neon' },
    { kind: 'Agent', title: 'Claude Code Guide', description: 'Compare with Anthropic’s native agent.', href: '/en/agents/claude-code' },
  ],
})

export const enClaudeCodeAgent = defineContentPage({
  slug: 'claude-code',
  accent: 'red',
  seo: {
    title: 'Claude Code Guide 2026: Ultra Plan, Agent Teams, Mods & Compatible Plans',
    description: 'Claude Code (v2.1.341+) complete guide: Desktop, Cloud Sessions, Subagents, Agent Teams, TypeScript Mods, local Computer Use, plus official Pro/Max/Ultra and third-party Anthropic-compatible Coding Plans.',
    canonical: 'https://codingplan.org/en/agents/claude-code',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('claude-code'),
  },
  hero: {
    badge: 'CLI / Desktop / Cloud · Claude Code',
    title: 'Claude Code',
    highlight: 'Which Plan & Setup to Pick',
    description: 'Anthropic’s flagship coding agent now spans CLI (v2.1.341+), Desktop, IDE extensions and Cloud Sessions with Agent Teams, Mods and local Computer Use. Run it with Claude Pro/Max/Ultra or point ANTHROPIC_BASE_URL to Z.ai GLM-5.4, MiniMax M4, Kimi K3.1 Pro or OpenCode Go.',
    stats: [
      { value: '$20 / $200', label: 'Pro / Ultra (No 5h)' },
      { value: 'v2.1.341+', label: 'Fable 5.2 ready' },
      { value: '6+ Plans', label: 'Compatible endpoints' },
    ],
  },
  sections: [
    {
      title: 'Compatible coding subscriptions',
      table: {
        columns: ['Plan', 'Entry price', 'Flagship models', 'Quota model'],
        featuredColumn: 1,
        rows: [
          ['Claude Pro / Max / Ultra', '$20 / $100 / $200', 'Fable 5.2, Opus 5.5, Sonnet 5.5', 'Ultra removes 5h cap + $200 API credits'],
          ['OpenCode Go', '$10/mo ($9 yearly)', '37 models (GLM-5.4, M4, K3.1 Pro, Qwen4)', 'Shared pool $15–$400/model + 4 free'],
          ['Z.ai GLM Coding Plan', '$18/mo ($12.6 yearly)', 'GLM-5.4 (1.5×), GLM-5.3, 5.3-Flash', '5h + weekly Credits · 50% off-peak'],
          ['Kimi Code Global', '$19/mo ($15 yearly)', 'Kimi K3.1 Pro, K2.8 Preview', '5h + monthly shared pool (no weekly cap)'],
          ['MiniMax M Plan Global', '$22/mo ($220/yr)', 'MiniMax M4 (no 5h cap), M3.1 Flash', 'Weekly pool (Scale removes all 5h caps)'],
        ],
        rowLinks: ['/en/plans/claude', '/en/plans/opencode-go', '/en/plans/glm', '/en/plans/kimi', '/en/plans/minimax'],
      },
    },
    {
      title: 'Late-2026 platform highlights & policy note',
      warning: 'Anthropic forbids third-party harnesses (OpenCode, OpenClaw, etc.) from reusing Claude subscription OAuth tokens. Running the official Claude Code client against third-party Anthropic-compatible APIs remains supported (excluding official Computer Use / Chrome features).',
      highlights: [
        'Subagents (.claude/agents/) & experimental Agent Teams (multi-session peer messaging via CLI/SDK)',
        'Unified Plugins directory (Nov 30) & TypeScript Mods hooks (Oct 1) for prompt/tool customization',
        'Remote Control from mobile/browser + Continue in cloud seamless handoff',
      ],
    },
  ],
  faqs: [
    { question: 'Which Claude Code version supports Fable 5.2?', answer: 'Upgrade to Claude Code v2.1.321 or newer to select claude-fable-5-2.' },
    { question: 'Can I switch between official Claude and GLM-5.4?', answer: 'Yes — configure ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN in shell profiles or ~/.claude/settings.json, or toggle via ccswitch.' },
  ],
  related: [
    { kind: 'Plan', title: 'Claude Code Plan Guide', description: 'Pro, Max and Ultra details.', href: '/en/plans/claude' },
    { kind: 'Model', title: 'Claude Fable 5.2 Review', description: 'Benchmarks and API pricing.', href: '/en/models/claude-fable-5.2' },
    { kind: 'Comparison', title: 'Claude Code vs GLM', description: 'Cost and quota comparison.', href: '/en/blogs/claude-vs-glm' },
  ],
})

export const enCodexAgent = defineContentPage({
  slug: 'codex',
  accent: 'green',
  seo: {
    title: 'OpenAI Codex Guide 2026: GPT-6.2, Doubled Pro Limits & Responses API BYOK',
    description: 'OpenAI Codex CLI (v0.166.0+), Desktop App, IDE & Cloud guide: GPT-6.2 Astra/Sol, free Auto-review, doubled ChatGPT Pro ($100/$200/$500) quotas and custom wire_api="responses" providers.',
    canonical: 'https://codingplan.org/en/agents/codex',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('codex'),
  },
  hero: {
    badge: 'OpenAI Suite · Codex',
    title: 'OpenAI Codex',
    highlight: 'GPT-6.2 & Custom Providers',
    description: 'OpenAI’s Rust-powered open-source CLI (130K+ stars) plus cross-platform Desktop App (voice + free Auto-review), IDE extension and Codex Cloud. Upgrade CLI to v0.166.0+ for GPT-6.2 Astra & Sol.',
    stats: [
      { value: '$20 / $100+', label: 'Plus / Pro doubled' },
      { value: 'GPT-6.2', label: 'Astra & Sol ready' },
      { value: 'Responses', label: 'Required BYOK API' },
    ],
  },
  sections: [
    {
      title: 'Official plans & Responses-compatible providers',
      table: {
        columns: ['Provider', 'Entry price', 'Codex compatibility'],
        featuredColumn: 1,
        rows: [
          ['ChatGPT Plus / Pro', '$20 / $100–$500', 'Full GPT-6.2 Astra/Sol; Pro doubled Oct 29 with no 5h cap + monthly API credits'],
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Certified /inference/go/openai/v1 endpoint auto-translates Responses API'],
          ['Z.ai GLM / Kimi API', '$18 / $19', 'Native wire_api = "responses" support in ~/.codex/config.toml'],
        ],
        rowLinks: ['/en/models/gpt-6.2', '/en/plans/opencode-go', '/en/plans/glm'],
      },
    },
    {
      title: 'Custom BYOK tip',
      highlights: [
        'Codex retired legacy chat/completions — custom providers in user-level ~/.codex/config.toml must use wire_api = "responses"',
        'Endpoints supporting only chat/completions require a local protocol bridge such as LiteLLM',
      ],
    },
  ],
  faqs: [
    { question: 'Does ChatGPT Go ($8) include GPT-6.2 in Codex?', answer: 'No — Free and Go only receive limited desktop GPT-6 Luna access. Plus ($20/mo) or higher is required for GPT-6.2 Astra and Sol.' },
  ],
  related: [
    { kind: 'Model', title: 'GPT-6.2 Astra & Sol Review', description: 'Ultrafast tiers and Pro doubling details.', href: '/en/models/gpt-6.2' },
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Zero-proxy Responses endpoint for Codex.', href: '/en/plans/opencode-go' },
  ],
})

export const enOpenCodeAgent = defineContentPage({
  slug: 'opencode',
  accent: 'slate',
  seo: {
    title: 'OpenCode 2.0 Guide 2026: 230K-Star Open-Source Agent & Go / Plus / Teams',
    description: 'OpenCode 2.0 (v2.4.5, MIT, 230K+ GitHub stars) guide: CLI, Desktop, Web, Mobile, unified cli.json & permissions, plus OpenCode Go ($10/$40/$20) covering 37 live models.',
    canonical: 'https://codingplan.org/en/agents/opencode',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('opencode'),
  },
  hero: {
    badge: '230K+ Stars MIT · OpenCode 2.0',
    title: 'OpenCode 2.0',
    highlight: 'Vendor-Neutral Coding Agent',
    description: 'The leading MIT open-source terminal and desktop agent (v2.4.5). Bring any API key, connect ChatGPT/Copilot subscriptions, or pair with OpenCode Go ($10/mo) for 37 live models including GLM-5.4, MiniMax M4, Kimi K3.1 Pro and Qwen4 Max.',
    stats: [
      { value: '231K+', label: 'GitHub stars' },
      { value: '$10 / $40', label: 'Go / Go Plus' },
      { value: '37', label: 'Live Go models' },
    ],
  },
  sections: [
    {
      title: 'OpenCode 2.0 architecture & Go tiers',
      cards: [
        { icon: '🏗️', title: 'OpenCode 2.0 overhaul', description: 'Unified cli.json, ordered permissions rules, model#variant flags, enterprise SSO/SCIM policies and new plugin/server APIs.' },
        { icon: '🚀', title: 'Go / Go Plus / Go Teams', description: '$10 ($9 yearly), $40 ($36 yearly) and $20/member/mo Teams — certified across 8+ harnesses including Claude Code and Codex.' },
        { icon: '🎁', title: '13 Free Console models', description: 'Built-in time-limited free models (inside OpenCode client) plus 4 unlimited Go fallback models when caps are reached.' },
      ],
    },
  ],
  faqs: [
    { question: 'Can OpenCode still log into a Claude Pro/Max subscription?', answer: 'No. Anthropic’s ToS prohibited third-party OAuth reuse and OpenCode removed subscription login, though standard Anthropic API keys and compatible coding plans work normally.' },
  ],
  related: [
    { kind: 'Plan', title: 'OpenCode Go Plan Guide', description: 'Per-model monthly caps from $15 to $400.', href: '/en/plans/opencode-go' },
    { kind: 'Agent', title: 'Kilo Code Guide', description: 'IDE+CLI agent rebuilt on OpenCode MIT.', href: '/en/agents/kilo-code' },
  ],
})

export const enCursorAgent = defineContentPage({
  slug: 'cursor',
  accent: 'blue',
  seo: {
    title: 'Cursor Pricing & X Subscription 2026: Plus $8 to Ultra $200, Composer 2.5 & BYOK Limits',
    description: 'Cursor switched to The X Subscription on Oct 12, 2026 (Plus $8 / Premium $30 / Super $100 / Ultra $200; legacy Pro $20 retired). Weekly pools cover only Grok & Composer 2.5 — Claude/GPT bill via prepaid API from request #1.',
    canonical: 'https://codingplan.org/en/agents/cursor',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('cursor'),
  },
  hero: {
    badge: 'Oct 12 Overhaul · The X Subscription',
    title: 'Cursor',
    highlight: 'X Subscription & BYOK Reality',
    description: 'On October 12, 2026, Cursor merged into The X Subscription (Cursor + Grok + X Premium) and retired the $20 Pro tier for new signups. Crucially, weekly plan pools now cover only Grok and Composer 2.5 — third-party models like Claude and GPT charge API rates from the very first prompt.',
    stats: [
      { value: '$8 / $30', label: 'Plus / Premium' },
      { value: 'Composer 2.5', label: 'First-party model' },
      { value: 'Premium+', label: 'BYOK & Cloud Agents' },
    ],
  },
  sections: [
    {
      title: 'The X Subscription tiers (legacy $20 Pro discontinued for new users)',
      warning: 'Weekly subscription allowances cover ONLY first-party models (Grok 4.7/4.6/4.5 & Composer 2.5). Using Claude 5.5, GPT-6.2 or Gemini 4 draws from prepaid API balance immediately; Plus ($8) disables BYOK and Cloud Agents.',
      table: {
        columns: ['Tier', 'Monthly / Yearly', 'Pool scale', 'Key features & limits'],
        featuredColumn: 1,
        rows: [
          ['Free', '$0', 'Limited', 'Basic trials; no third-party models'],
          ['Plus', '$8 ($80/yr)', '1× base', 'Grok & Composer 2.5 (medium, no Fast) only; NO Auto, Cloud Agents, Bugbot or BYOK'],
          ['Premium', '$30 ($300/yr)', '4× Plus', 'Unlocks Cloud Agents & Automations, Bugbot, Origin, BYOK & prepaid third-party APIs'],
          ['Super', '$100 ($1,000/yr)', '15× Plus', 'Peak priority + full Cloud Agents & Grok perks'],
          ['Ultra', '$200 ($2,000/yr)', '50× Plus', 'Highest weekly pool + earliest model access'],
        ],
        rowLinks: ['https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing'],
      },
    },
    {
      title: 'BYOK caveats & stronger alternatives',
      highlights: [
        'BYOK requires Premium ($30+), routes through Cursor servers without static egress IPs, and Teams/Enterprise can still add Cursor Token Rates',
        'Want Gemini 4 + Claude 5.5 under one ~$20 subscription? Compare Google Antigravity Pro ($19.99)',
        'Want zero-markup BYOK inside VS Code/JetBrains/CLI? Compare OpenCode 2.0, Cline v4 and Kilo Code',
      ],
    },
  ],
  faqs: [
    { question: 'Can I still buy Cursor Pro for $20/month?', answer: 'No — Pro ($20), Pro+ and old Ultra moved to Legacy status on Oct 12, 2026. Existing subscribers stay grandfathered unless they switch.' },
    { question: 'Do Cloud Agents charge VM fees?', answer: 'No separate VM surcharge; Cloud Agents bill only model usage (weekly pool for Grok/Composer, prepaid balance for third-party models).' },
  ],
  related: [
    { kind: 'Agent', title: 'Google Antigravity Guide', description: 'Included Gemini 4 + Claude 5.5 at $19.99.', href: '/en/agents/antigravity' },
    { kind: 'Agent', title: 'GitHub Copilot Guide', description: 'AI Credits with built-in Claude Code & Codex.', href: '/en/agents/github-copilot' },
    { kind: 'Agent', title: 'Kilo Code Guide', description: 'Zero-markup open-source IDE agent.', href: '/en/agents/kilo-code' },
  ],
})

export const enGithubCopilotAgent = defineContentPage({
  slug: 'github-copilot',
  accent: 'slate',
  seo: {
    title: 'GitHub Copilot Guide 2026: AI Credits, Max $100, Built-in Agents & CLI BYOK',
    description: 'GitHub Copilot shifted to AI Credits (Pro $10 / Pro+ $39 / Max $100 with $200 allowance), embedding Claude Code, Codex and Cloud Agent plus login-free CLI BYOK.',
    canonical: 'https://codingplan.org/en/agents/github-copilot',
    locale: 'en',
    ogType: 'article',
    alternates: enAgentAlternates('github-copilot'),
  },
  hero: {
    badge: 'GitHub Ecosystem · AI Credits',
    title: 'GitHub Copilot',
    highlight: 'Built-in Multi-Agent & CLI BYOK',
    description: 'Rebuilt around AI Credits with a new Max $100 tier ($200 allowance): paid tiers embed Claude Code, Codex and Copilot Cloud Agent natively into PR workflows, while Copilot CLI supports zero-login BYOK via COPILOT_PROVIDER_BASE_URL.',
    stats: [
      { value: '$10–$100', label: 'Pro / Pro+ / Max' },
      { value: '2× Credits', label: 'Max $100 → $200' },
      { value: 'CLI BYOK', label: 'No login required' },
    ],
  },
  sections: [
    {
      title: 'AI Credits personal plans',
      table: {
        columns: ['Tier', 'Price', 'AI Credits included', 'Models & agents'],
        featuredColumn: 1,
        rows: [
          ['Free', '$0/mo', 'Baseline free tier', 'Basic IDE completion + BYOK in Copilot CLI'],
          ['Pro', '$10/mo', '$15 allowance', 'Copilot Fusion routing + built-in Claude Code, Codex & Cloud Agent'],
          ['Pro+', '$39/mo', '$70 allowance', 'Full frontier models incl. Opus 5.5 & GPT-6.2 Astra/Sol'],
          ['Max (New)', '$100/mo', '$200 allowance', 'Heavy daily engineering & parallel Cloud Agent PR runs'],
        ],
        rowLinks: ['https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans'],
      },
    },
  ],
  faqs: [
    { question: 'Can Copilot CLI connect to Z.ai GLM or OpenCode Go?', answer: 'Yes — set COPILOT_PROVIDER_BASE_URL and your API key to run Copilot CLI in BYOK mode even without logging into GitHub.' },
  ],
  cta: { title: 'View GitHub Copilot Plans', label: 'Visit github.com/features/copilot/plans →', href: 'https://github.com/features/copilot/plans' },
  related: [
    { kind: 'Agent', title: 'Claude Code Guide', description: 'Native Anthropic agent comparison.', href: '/en/agents/claude-code' },
    { kind: 'Agent', title: 'OpenAI Codex Guide', description: 'Native OpenAI agent comparison.', href: '/en/agents/codex' },
  ],
})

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
  antigravity: enAntigravityAgent,
  'claude-code': enClaudeCodeAgent,
  codex: enCodexAgent,
  opencode: enOpenCodeAgent,
  cursor: enCursorAgent,
  'github-copilot': enGithubCopilotAgent,
  cline: enClineAgent,
  'kilo-code': enKiloCodeAgent,
}

export const enAgentSlugs = [
  'antigravity',
  'claude-code',
  'codex',
  'opencode',
  'cursor',
  'github-copilot',
  'cline',
  'kilo-code',
] as const

export function getEnAgent(slug: string): ContentPageData | undefined {
  return enAgentsBySlug[slug]
}
