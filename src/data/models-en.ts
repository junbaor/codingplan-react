/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器、plan-alternates 的 enModelAlternates 映射与 2026-12 官方核实数据
 * [OUTPUT]: 对外提供 8 款英文前沿编程模型评测页数据、enModelSlugs、enModelsBySlug 与 getEnModel 查询器
 * [POS]: data 的英文模型承接层，驱动 /en/models/[slug] 与 /sitemap.xml 并与中文 /models/[slug] 互指 hreflang
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData } from '../types'
import { defineContentPage } from './content-page'
import { enModelAlternates } from './plan-alternates'

export const enClaudeFable52 = defineContentPage({
  slug: 'claude-fable-5.2',
  accent: 'red',
  seo: {
    title: 'Claude Fable 5.2 & Opus 5.5 Review 2026: Benchmarks, Pricing & Ultra Plan',
    description: 'Anthropic Claude Fable 5.2 (Nov 9: 49.1% FrontierCode 2.0, 89.3% OSWorld 2.1, 20% cheaper than 5.1) alongside daily flagship Opus 5.5, Sonnet 5.5 and Haiku 5.5 across Pro, Max ($100) and Ultra ($200, no 5h cap).',
    canonical: 'https://codingplan.org/en/models/claude-fable-5.2',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('claude-fable-5.2'),
  },
  hero: {
    badge: 'Frontier Flagship · Anthropic Claude',
    title: 'Claude Fable 5.2',
    highlight: '& Opus 5.5 Lineup',
    description: 'Anthropic’s Q4 2026 coding stack: Fable 5.2 (Nov 9) leads multi-hour engineering at 49.1% on FrontierCode 2.0 while running 30% faster and 20% cheaper than 5.1; Opus 5.5 and Sonnet 5.5 power everyday coding under Pro, Max and the renamed Ultra ($200, no 5-hour cap).',
    stats: [
      { value: '49.1%', label: 'FrontierCode 2.0' },
      { value: '89.3%', label: 'OSWorld 2.1' },
      { value: '1M / 128K', label: 'Context / output' },
    ],
  },
  sections: [
    {
      title: 'Model family specs & API rates (per MTok)',
      cards: [
        { icon: '🏆', title: 'Fable 5.2 ($8 / $40)', description: 'Cache read $0.20 (Fast 2.5× at $16/$80). FrontierSWE v2 69.9%, Terminal-Bench-Science 74.6%, built for multi-hour orchestration.' },
        { icon: '🧠', title: 'Opus 5.5 ($4 / $20)', description: 'Recommended daily coding flagship: 66.4% Terminal-Bench 4.0, 62.3% FrontierSWE v2, 40% cheaper per task than Opus 5.' },
        { icon: '⚡', title: 'Sonnet 5.5 ($2 / $10)', description: '70.6% Terminal-Bench 4.0 with 30%+ faster output and $0.10 cache reads — ideal for scoped fixes, tests and docs.' },
        { icon: '🌱', title: 'Haiku 5.5 ($0.10 / $0.50)', description: 'First Haiku with effort controls (~75% cheaper than 4.5, ≤100K tier), purpose-built for high-volume subagents and compaction.' },
      ],
    },
    {
      title: 'Where to run Claude Fable 5.2 & 5.5 via subscription',
      table: {
        columns: ['Subscription', 'Monthly price', 'Model access & limits'],
        featuredColumn: 1,
        rows: [
          ['Claude Pro', '$20 ($17 annual)', 'Opus / Sonnet / Haiku 5.5 included; Fable 5.2 via Usage Credits'],
          ['Claude Max (ex-5x)', '$100/mo', '5× Pro + Fable up to 50% of weekly cap + $100/mo API credits'],
          ['Claude Ultra (ex-20x)', '$200/mo', 'No 5-hour cap on verified accounts (10× weekly) + $200/mo API credits'],
          ['Google Antigravity Pro/Ultra', '$19.99–$199.99/mo', 'Paid tiers include Opus 5.5 & Sonnet 5.5 (Thinking) alongside Gemini 4'],
          ['GitHub Copilot Pro+ / Max', '$39 / $100', 'Opus 5.5 & Sonnet 5.5 via AI Credits + built-in Claude Code agent'],
        ],
        rowLinks: ['/en/plans/claude', '/en/plans/claude', '/en/plans/claude', '/en/plans/antigravity', '/en/agents/github-copilot'],
      },
    },
    {
      title: 'Practical takeaways',
      highlights: [
        'Upgrade Claude Code CLI to v2.1.321+ before selecting claude-fable-5-2',
        'Max/Ultra monthly API credits ($100/$200) apply only to the Anthropic API Platform, not Claude Code extra usage',
        'For $20/mo dual-ecosystem access to Opus 5.5 + Gemini 4 Neon, compare Google Antigravity Pro alongside Claude Pro',
      ],
    },
  ],
  faqs: [
    { question: 'Does Claude Pro include Fable 5.2?', answer: 'No — outside its brief launch week, Pro subscribers must enable pay-as-you-go Usage Credits for Fable 5.2. Max and Ultra include Fable up to 50% of the shared weekly limit.' },
    { question: 'Did Anthropic remove the 5-hour cap?', answer: 'Yes for verified Ultra ($200/mo, formerly Max 20x) accounts; Pro and Max retain 5-hour and weekly caps.' },
  ],
  related: [
    { kind: 'Plan', title: 'Claude Code Plan Guide', description: 'Full breakdown of Pro, Max and Ultra.', href: '/en/plans/claude' },
    { kind: 'Agent', title: 'Claude Code Guide', description: 'Agent Teams, Mods, Cloud Sessions and BYOK.', href: '/en/agents/claude-code' },
    { kind: 'Model', title: 'GPT-6.2 Astra & Sol Review', description: 'OpenAI’s rival Q4 coding flagships.', href: '/en/models/gpt-6.2' },
  ],
})

export const enGpt62 = defineContentPage({
  slug: 'gpt-6.2',
  accent: 'green',
  seo: {
    title: 'GPT-6.2 Astra & Sol Review 2026: Codex Benchmarks, Ultrafast 4.5× & Pro Tiers',
    description: 'OpenAI GPT-6.2 Astra ($8/$40) and GPT-6.2 Sol ($2/$10, within 0.5 pts of Astra on FrontierCode 2.0 at 1/5 cost): Ultrafast 4.5× mode and doubled ChatGPT Pro ($100/$200/$500) limits.',
    canonical: 'https://codingplan.org/en/models/gpt-6.2',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('gpt-6.2'),
  },
  hero: {
    badge: 'Frontier Flagship · OpenAI GPT-6.2',
    title: 'GPT-6.2 Astra & Sol',
    highlight: 'Codex Dual-Core Flagships',
    description: 'Released November 17, 2026: GPT-6.2 Astra sets new highs on Agents’ Last Exam and AA-3D at 20% lower cost than GPT-6 Astra, while GPT-6.2 Sol scores within 0.5 points of Astra on FrontierCode 2.0 at roughly one-fifth the task cost.',
    stats: [
      { value: '1.05M', label: 'API context window' },
      { value: '4.5×', label: 'Ultrafast speed' },
      { value: '2×', label: 'Oct 29 Pro boost' },
    ],
  },
  sections: [
    {
      title: 'Lineup & API pricing (≤272K tier, per MTok)',
      cards: [
        { icon: '🌌', title: 'GPT-6.2 Astra ($8 / $40)', description: 'Cache read $0.40. Leads Fable 5.2 by 5.5 pts on Agents’ Last Exam, #1 on AA-3D (1,318 Elo); first public model at AI Self-improvement High.' },
        { icon: '☀️', title: 'GPT-6.2 Sol ($2 / $10)', description: 'Cache read $0.10. Daily Codex workhorse within 0.5 pts of Astra on FrontierCode 2.0 at ~1/5 cost.' },
        { icon: '⚡', title: 'Ultrafast 4.5× mode', description: 'Pro $200 unlocks GPT-6.2 Sol Ultrafast; Pro $500 unlocks both Astra & Sol Ultrafast (6× plan burn, 3× promo Credits until Feb 28, 2027).' },
        { icon: '🌍', title: 'GPT-6.1 Terra & GPT-6 Luna', description: 'Terra ($1/$5) excels at vision/computer use (4.3% hallucination); Luna ($0.10/$0.50) powers high-throughput & Free/Go desktop.' },
      ],
    },
    {
      title: 'ChatGPT & Codex subscription access (after Oct 29 doubling)',
      table: {
        columns: ['Tier', 'Price', 'GPT-6.2 & Ultrafast access', 'Monthly API credits'],
        featuredColumn: 1,
        rows: [
          ['Free / Go', '$0 / $8', 'Desktop GPT-6 Luna only (no GPT-6.2)', '—'],
          ['Plus', '$20/mo', 'Full GPT-6.2 Astra & Sol across CLI/IDE/Cloud (5h + weekly caps)', '—'],
          ['Pro 100', '$100/mo', 'No 5h cap + doubled limits (no Ultrafast)', '$100/mo API credits'],
          ['Pro 200', '$200/mo', 'No 5h cap + GPT-6.2 Sol Ultrafast (reopened Oct 29)', '$200/mo API credits'],
          ['Pro 500', '$500/mo', 'No 5h cap + Astra & Sol Ultrafast + highest pool', '$500/mo API credits'],
        ],
        rowLinks: ['/en/agents/codex', '/en/agents/codex', '/en/agents/codex', '/en/agents/codex', '/en/agents/codex'],
      },
    },
    {
      title: 'Migration & CLI notes',
      highlights: [
        'Codex CLI requires v0.166.0+ to access GPT-6.2 Astra and Sol',
        'Legacy GPT-5.6 Sol and Terra retire from Chat and Codex on Dec 23, 2026',
        'GitHub Copilot Pro+ ($39) and Max ($100) also include GPT-6.2 Astra & Sol inside AI Credits',
      ],
    },
  ],
  faqs: [
    { question: 'Should I default to GPT-6.2 Sol or Astra in Codex?', answer: 'Default to GPT-6.2 Sol: it matches Astra within 0.5 points on FrontierCode 2.0 while burning ~5× less quota. Switch to Astra for deep architecture or scientific reasoning.' },
    { question: 'Can Pro 100 buy Credits to unlock Ultrafast?', answer: 'No. OpenAI restricts Sol Ultrafast to Pro 200+ and Astra Ultrafast to Pro 500.' },
  ],
  related: [
    { kind: 'Agent', title: 'OpenAI Codex Guide', description: 'CLI, Desktop, Auto-review and Responses BYOK.', href: '/en/agents/codex' },
    { kind: 'Model', title: 'Claude Fable 5.2 Review', description: 'Anthropic’s competing Q4 coding flagship.', href: '/en/models/claude-fable-5.2' },
    { kind: 'Model', title: 'Gemini 4 Neon Review', description: 'Google’s #1 AA Coding Agent model.', href: '/en/models/gemini-4-neon' },
  ],
})

export const enGemini4Neon = defineContentPage({
  slug: 'gemini-4-neon',
  accent: 'cyan',
  seo: {
    title: 'Gemini 4 Neon, Carbon & Hydrogen Review 2026: #1 AA Coding Agent & Antigravity',
    description: 'Google Gemini 4 periodic-table models: Neon (Nov 18, #1 AA Coding Agent at 58.6), Carbon (deep reasoning flagship) and Hydrogen (1M input / 1M output, free in Antigravity).',
    canonical: 'https://codingplan.org/en/models/gemini-4-neon',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('gemini-4-neon'),
  },
  hero: {
    badge: 'Frontier Family · Google Gemini 4',
    title: 'Gemini 4 Neon',
    highlight: '& Carbon / Hydrogen',
    description: 'Google’s Q4 2026 periodic-table family: Gemini 4 Neon (Nov 18) claims #1 on the Artificial Analysis Coding Agent Index (58.6) as paid Antigravity’s default, teaming with deep-reasoning Carbon and 1M-output Hydrogen.',
    stats: [
      { value: '#1 (58.6)', label: 'AA Coding Agent' },
      { value: '1M / 1M', label: 'Hydrogen in/out' },
      { value: '$19.99/mo', label: 'Antigravity Pro' },
    ],
  },
  sections: [
    {
      title: 'Gemini 4 lineup & API rates (implicit 95% cache ≥4K)',
      cards: [
        { icon: '✨', title: 'Gemini 4 Neon ($3 / $15)', description: 'Sweet-spot daily flagship (Nov 18): #1 AA Coding Agent (58.6), #1 AutomationBench (56.3%), 65.4% CursorBench 4.1, 32% cheaper per task than Carbon.' },
        { icon: '💎', title: 'Gemini 4 Carbon ($4 / $20)', description: 'Deep long-horizon reasoning & security flagship (GA Nov 10): 77.4% Agents’ Last Exam, 96.2% GraphWalks 1M, 0% Gray Swan IPI injection.' },
        { icon: '💧', title: 'Gemini 4 Hydrogen ($1.5 / $7.5)', description: '1M input / 1M output execution engine (Nov 12), 2.5× faster than 3.8 Flash, 57.0% Terminal-Bench 4.1; available free in Antigravity.' },
        { icon: '⏳', title: 'Gemini 4 Argon (Deprecating Dec 15)', description: 'Retires from AI Studio on Dec 15, 2026 and auto-routes to Carbon at the same rate.' },
      ],
    },
    {
      title: 'Subscription access via Google Antigravity',
      table: {
        columns: ['Tier', 'Price', 'Gemini 4 access'],
        featuredColumn: 1,
        rows: [
          ['Antigravity Free', '$0/mo', 'Gemini 4 Hydrogen + unlimited Tab (weekly quota)'],
          ['Google AI Pro', '$19.99/mo ($199.99/yr)', 'Neon (default), Carbon, Hydrogen + Orchestrator + Claude 5.5'],
          ['Google AI Ultra 5x / 20x', '$99.99 / $199.99', '5× / 20× Pro quotas + separate Gemini & Claude pools'],
        ],
        rowLinks: ['/en/plans/antigravity', '/en/plans/antigravity', '/en/plans/antigravity'],
      },
    },
  ],
  faqs: [
    { question: 'Why choose Orchestrator over raw Carbon?', answer: 'Pairing Neon/Carbon as planner with Hydrogen as executor reaches near-Carbon solve rates on Terminal-Bench 4.1 while saving 24% quota and running 19% faster.' },
    { question: 'Does Gemini 4 support explicit context caching?', answer: 'No. Gemini 4 uses automatic implicit caching (95% discount above 4,096 tokens) instead of explicit cachedContents APIs.' },
  ],
  related: [
    { kind: 'Plan', title: 'Google Antigravity Plans', description: 'Free, Pro and Ultra 5x/20x breakdown.', href: '/en/plans/antigravity' },
    { kind: 'Agent', title: 'Google Antigravity Guide', description: 'App, IDE, CLI, Orchestrator and /swarm.', href: '/en/agents/antigravity' },
    { kind: 'Model', title: 'Claude Fable 5.2 Review', description: 'Compare with Anthropic’s Q4 models.', href: '/en/models/claude-fable-5.2' },
  ],
})

export const enGlm54 = defineContentPage({
  slug: 'glm-5.4',
  accent: 'blue',
  seo: {
    title: 'GLM-5.4 Review 2026: Zhipu Loop Transformer Flagship with 1.5× Coding Plan Quota',
    description: 'Zhipu AI GLM-5.4 (Nov 23) review: Loop Transformer architecture, 1M native video/image multimodal input, 1.5× effective quota vs GLM-5.3 on Z.ai Coding Plan ($12.6/mo yearly) and OpenCode Go.',
    canonical: 'https://codingplan.org/en/models/glm-5.4',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('glm-5.4'),
  },
  hero: {
    badge: 'Q4 Flagship · Zhipu AI GLM-5.4',
    title: 'GLM-5.4',
    highlight: 'Loop Transformer Flagship',
    description: 'Launched November 23, 2026 on Z.ai Coding Plan (standard API Dec 2): loops 28 middle layers of the 750B base twice to add flagship native multimodal input while slashing Coding Plan Credits burn to two-thirds of GLM-5.3 (1.5× effective tokens).',
    stats: [
      { value: '1.5×', label: 'Quota vs GLM-5.3' },
      { value: '1M', label: 'Native multimodal' },
      { value: '$12.6/mo', label: 'Z.ai yearly entry' },
    ],
  },
  sections: [
    {
      title: 'Key upgrades over GLM-5.3',
      cards: [
        { icon: '🔄', title: 'Loop Transformer efficiency', description: 'Gated recurrent refinement + hybrid KV cache + zero-overhead sparse index reuse reaches up to 200 tok/s off-peak.' },
        { icon: '🎬', title: 'Generalized multimodal coding', description: 'Adds native video, image and file input for video editing scripts, 3D shaders, games and FreeCAD generation.' },
        { icon: '💸', title: 'Lower Credits coefficient', description: '4.6 / 1.1 / 16 vs GLM-5.3’s 6.9 / 1.7 / 24 — stretching every weekly pool by 50% across all tools.' },
        { icon: '⚡', title: 'Paired with 5.3-Flash promo', description: 'Open-weights GLM-5.3-Flash runs at 50% off Credits (2× quota) on Z.ai through Dec 24, 2026.' },
      ],
    },
    {
      title: 'Where to access GLM-5.4',
      table: {
        columns: ['Platform', 'Entry price', 'GLM-5.4 details'],
        featuredColumn: 1,
        rows: [
          ['Z.ai GLM Coding Plan', '$18/mo ($12.6 yearly)', 'All tiers · 1.5× quota vs 5.3 + 50% off-peak + 4 MCP tools'],
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Live on Go ($15 cap) & Go Plus ($60 cap); GLM-5.3 gets $200/$400'],
          ['Alibaba Cloud Token Plan', '¥19.5 1st mo / ¥39', 'Added Dec 4 alongside Qwen4-Max'],
        ],
        rowLinks: ['/en/plans/glm', '/en/plans/opencode-go', '/en/plans/qwen'],
      },
    },
  ],
  faqs: [
    { question: 'Are GLM-5.4 weights open-source yet?', answer: 'Not as of Dec 11, 2026; Zhipu plans to open-source weights after safety hardening. GLM-5.3 and GLM-5.3-Flash are already open on HuggingFace.' },
    { question: 'Does GLM-5.4 auto-replace GLM-5.3?', answer: 'No — GLM-5.4, GLM-5.3 and GLM-5.3-Flash are all selectable side by side on Z.ai.' },
  ],
  related: [
    { kind: 'Plan', title: 'Z.ai GLM Coding Plan', description: 'Lite/Pro/Max Credits & off-peak guide.', href: '/en/plans/glm' },
    { kind: 'Comparison', title: 'Claude Code vs GLM', description: 'Ultra & Fable 5.2 vs GLM-5.4 compared.', href: '/en/blogs/claude-vs-glm' },
    { kind: 'Model', title: 'MiniMax M4 Review', description: 'Compare with MiniMax’s Dec 3 flagship.', href: '/en/models/minimax-m4' },
  ],
})

export const enMinimaxM4 = defineContentPage({
  slug: 'minimax-m4',
  accent: 'orange',
  seo: {
    title: 'MiniMax M4 Review 2026: 2.74T MoE #1 Open-Source & No 5-Hour Cap on M Plan',
    description: 'MiniMax M4 (Dec 3) review: 2.74T/66B MoE winning 27/30 open-source benchmarks (FrontierCode 2.0 33.0, Vibe Code Bench 76.4, OSWorld 80.0) with weekly-only M Plan limits (no 5h cap).',
    canonical: 'https://codingplan.org/en/models/minimax-m4',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('minimax-m4'),
  },
  hero: {
    badge: 'Q4 Flagship · MiniMax M4',
    title: 'MiniMax M4',
    highlight: '2.74T Open-Tier Leader',
    description: 'Released December 3, 2026: a 2.74T/66B MoE with MSA2 sparse attention and open-source MFlashKV engine winning 27 of 30 open-source benchmarks. Uniquely, MiniMax M Plan exempts M4 from 5-hour rolling caps across every tier.',
    stats: [
      { value: '27 / 30', label: '#1 open-source evals' },
      { value: 'No 5h cap', label: 'M Plan weekly-only' },
      { value: '$22/mo', label: 'Global Go entry' },
    ],
  },
  sections: [
    {
      title: 'Benchmark highlights & architecture',
      cards: [
        { icon: '🏆', title: 'Coding & Agent SOTA (open tier)', description: 'FrontierCode-AA 2.0 33.0, SWE-Marathon v1.2 44.0, Vibe Code Bench 76.4, OSWorld v2.1 80.0, Vals Index 61.7, Agent Arena 1194.' },
        { icon: '⚡', title: 'MSA2 + open MFlashKV', description: '4× smaller KV cache, 4.48× prefill and 8× decode speedup; MFlashKV open-sourced Dec 7, M4 weights planned after safety eval.' },
        { icon: '💨', title: 'M3.1 Flash speed partner', description: 'Open-weights M3.1 Flash (~428B/23B, 200+ TPS, 73.7% DeepSWE v1.1) handles rapid iterations inside M Plan.' },
      ],
    },
    {
      title: 'Where to run MiniMax M4',
      table: {
        columns: ['Platform', 'Entry price', 'M4 rules'],
        featuredColumn: 1,
        rows: [
          ['MiniMax M Plan (Global)', '$22/mo ($220/yr)', 'Go to Scale ($200) — M4 counts only against weekly cap; 2× off-peak in MiniMax Code'],
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Live since Dec 3 ($15 Go / $60 Go Plus cap)'],
          ['MiniMax Pay-as-you-go API', '$0.80 / $3.10 per MTok', 'Cache read $0.05/MTok; mandatory thinking mode'],
        ],
        rowLinks: ['/en/plans/minimax', '/en/plans/opencode-go', '/en/plans/minimax'],
      },
    },
  ],
  faqs: [
    { question: 'Does MiniMax M4 have a 5-hour limit on M Plan?', answer: 'No. On Go, Explore and Build, M4 only consumes the 7-day weekly pool. The new Scale tier ($200/mo) removes 5-hour limits for all models.' },
    { question: 'How does M4 compare with Kimi K3.1 Pro?', answer: 'Both score 47 on Artificial Analysis Index: M4 leads FrontierCode 2.0, Vibe Code Bench and OSWorld 2.1, while K3.1 Pro leads Terminal-Bench 4.0 (68.2 vs 56.6).' },
  ],
  related: [
    { kind: 'Plan', title: 'MiniMax M Plan Guide', description: 'Go, Explore, Build & Scale breakdown.', href: '/en/plans/minimax' },
    { kind: 'Model', title: 'Kimi K3.1 Pro Review', description: 'Compare with Moonshot’s 2.8T open flagship.', href: '/en/models/kimi-k3.1-pro' },
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Use M4 alongside 36 other models.', href: '/en/plans/opencode-go' },
  ],
})

export const enKimiK31Pro = defineContentPage({
  slug: 'kimi-k3.1-pro',
  accent: 'purple',
  seo: {
    title: 'Kimi K3.1 Pro Review 2026: Open-Weights 2.8T Flagship (65.7% Terminal-Bench 4.0)',
    description: 'Moonshot Kimi K3.1 Pro (Oct 23) open-weights review: 2.8T/104B multimodal flagship scoring 65.7% on Terminal-Bench 4.0 with 8.3% hallucination; Kimi Plus $19/mo & OpenCode Go $60 cap.',
    canonical: 'https://codingplan.org/en/models/kimi-k3.1-pro',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('kimi-k3.1-pro'),
  },
  hero: {
    badge: 'Open Weights · Moonshot Kimi K3.1 Pro',
    title: 'Kimi K3.1 Pro',
    highlight: 'Terminal & Long-Horizon Specialist',
    description: 'Released October 23, 2026 with open weights on HuggingFace (moonshotai/Kimi-K3.1-Pro): cuts hallucination from 23.4% down to 8.3%, reaches 65.7% on Terminal-Bench 4.0, and replaces legacy K3 (sunsetting Dec 18).',
    stats: [
      { value: '65.7%', label: 'Terminal-Bench 4.0' },
      { value: '8.3%', label: 'Hallucination rate' },
      { value: '$19/mo', label: 'Kimi Plus global' },
    ],
  },
  sections: [
    {
      title: 'Where to access Kimi K3.1 Pro',
      table: {
        columns: ['Platform', 'Entry price', 'K3.1 Pro access'],
        featuredColumn: 1,
        rows: [
          ['OpenCode Go', '$10/mo ($9 yearly)', 'High $60 Go / $120 Go Plus monthly cap — top value'],
          ['Kimi Code Global (kimi.ai)', '$19/mo ($15 yearly)', 'Plus 256K; Pro ($39) unlocks 1M context & Highspeed (2–3×)'],
          ['Kimi API Platform', '$2 / $10 per MTok', 'Cache read $0.20 (1/3 cheaper than K3); thinking-only'],
        ],
        rowLinks: ['/en/plans/opencode-go', '/en/plans/kimi', '/en/plans/kimi'],
      },
    },
    {
      title: 'Important sunset & config notes',
      warning: 'Legacy k3 and k3-256k sunset from Kimi Code Plan on Dec 18, 2026 (20:00 UTC+8). K3.1 Pro is thinking-only and returns HTTP 400 if thinking is explicitly disabled.',
      highlights: [
        'Pro ($39/mo global) unlocks both 1M context and k3.1-pro-highspeed (2–3× faster)',
        'No weekly limits on new Kimi plans — 5h rolling window + monthly pool + non-expiring Extra Usage ($10 min)',
      ],
    },
  ],
  faqs: [
    { question: 'Is Kimi K3.1 Pro open-source?', answer: 'Yes — full weights are available on HuggingFace under moonshotai/Kimi-K3.1-Pro.' },
    { question: 'Why is OpenCode Go so popular for K3.1 Pro?', answer: 'OpenCode Go assigns a generous $60/mo cap to K3.1 Pro inside a $10/mo plan (4× higher than legacy K3’s $15 cap).' },
  ],
  related: [
    { kind: 'Plan', title: 'Kimi Code Plan Guide', description: 'Global USD tiers, 1M context and Extra Usage.', href: '/en/plans/kimi' },
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Run K3.1 Pro with 36 other models.', href: '/en/plans/opencode-go' },
    { kind: 'Model', title: 'MiniMax M4 Review', description: 'Head-to-head open-tier rival.', href: '/en/models/minimax-m4' },
  ],
})

export const enQwen4Max = defineContentPage({
  slug: 'qwen4-max',
  accent: 'orange',
  seo: {
    title: 'Qwen4-Max Review 2026: 2.4T GDN+QSA Flagship, 75.7 DeepSWE & 60% Lower Cost',
    description: 'Alibaba Qwen4-Max (GA Nov 16) review: 2.4T/71B hybrid attention, 1M native multimodal, 75.7 DeepSWE v1.1 at 60% lower task cost than Qwen3.8-Max, plus open-source Qwen4-35B-A3B.',
    canonical: 'https://codingplan.org/en/models/qwen4-max',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('qwen4-max'),
  },
  hero: {
    badge: 'Q4 Flagship · Alibaba Qwen4-Max',
    title: 'Qwen4-Max',
    highlight: 'High-Efficiency 2.4T Flagship',
    description: 'Generally available November 16, 2026: activates just 71B of 2.4T parameters using GDN + QSA hybrid attention to reach 75.7 on DeepSWE v1.1 while cutting per-task cost by ~60% versus Qwen3.8-Max.',
    stats: [
      { value: '75.7', label: 'DeepSWE v1.1' },
      { value: '-60%', label: 'Lower task cost' },
      { value: '1M', label: 'Native multimodal' },
    ],
  },
  sections: [
    {
      title: 'Where to access Qwen4-Max',
      table: {
        columns: ['Platform', 'Entry price', 'Availability'],
        featuredColumn: 1,
        rows: [
          ['Alibaba Cloud Qwen Token Plan', '¥19.5 1st mo / ¥39', '4 tiers (20K–200K Credits/mo); Pro cut from ¥499 to ¥312'],
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Live since Nov 16 ($15 Go / $60 Go Plus cap)'],
          ['Alibaba API (Global)', '~$1.50 / $4.50 per MTok', 'China Beijing ¥10 / ¥30; Apache-2.0 Qwen4-35B-A3B open-sourced Dec 4'],
        ],
        rowLinks: ['/en/plans/qwen', '/en/plans/opencode-go', '/en/plans/qwen'],
      },
    },
  ],
  faqs: [
    { question: 'Is Qwen4-Max open-source?', answer: 'Qwen4-Max is proprietary, while the sibling Qwen4-35B-A3B (3B active, 1M vision context, same GDN+QSA architecture) was open-sourced under Apache-2.0 on Dec 4, 2026.' },
    { question: 'Does Qwen4-Max get Alibaba’s overnight 60% discount?', answer: 'No — overnight personal discounts (22:00–08:00 UTC+8) apply to Qwen3.8 (0.4×) and DeepSeek V4/V4.1 (0.5×), while Qwen4-Max runs at standard Credits rates.' },
  ],
  related: [
    { kind: 'Plan', title: 'Qwen Token Plan Guide', description: '4 upgraded tiers & Pro price cut.', href: '/en/plans/qwen' },
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Use Qwen4-Max without an Alibaba Cloud account.', href: '/en/plans/opencode-go' },
  ],
})

export const enMimoV26Pro = defineContentPage({
  slug: 'mimo-v2.6-pro',
  accent: 'orange',
  seo: {
    title: 'Xiaomi MiMo-V2.6-Pro Review 2026: 1.02T MIT Open-Source & 71.9 DeepSWE v1.1',
    description: 'Xiaomi MiMo-V2.6-Pro review: MIT open-source 1.02T/42B omnibimodal MoE (71.9 DeepSWE v1.1, 89.9 Terminal Bench 2.1) with MiMo-V2.6-Flash and zero 5-hour caps on MiMo Token Plan.',
    canonical: 'https://codingplan.org/en/models/mimo-v2.6-pro',
    locale: 'en',
    ogType: 'article',
    alternates: enModelAlternates('mimo-v2.6-pro'),
  },
  hero: {
    badge: 'MIT Open Source · Xiaomi MiMo-V2.6-Pro',
    title: 'MiMo-V2.6-Pro',
    highlight: '1T MIT Omnibimodal Dark Horse',
    description: 'Open-sourced under MIT by Xiaomi alongside 7K+ RL environments: 1.02T total / 42B active MoE supporting native text, image, video and audio at 1M context, hitting 71.9 DeepSWE v1.1 and 89.9 Terminal Bench 2.1.',
    stats: [
      { value: '71.9', label: 'DeepSWE v1.1' },
      { value: '89.9', label: 'Terminal Bench 2.1' },
      { value: 'MIT', label: 'Full open license' },
    ],
  },
  sections: [
    {
      title: 'Where to access MiMo-V2.6-Pro & Flash',
      table: {
        columns: ['Platform', 'Entry price', 'Details'],
        featuredColumn: 1,
        rows: [
          ['Xiaomi MiMo Token Plan', '$6/mo (¥39) · yearly -12%', 'No 5-hour or weekly caps; Pro/Max include UltraSpeed; 0.8× overnight'],
          ['OpenCode Go', '$10/mo ($9 yearly)', 'Both MiMo-V2.6-Pro ($15/$60) & V2.6-Flash ($60/$120) included'],
        ],
        rowLinks: ['/plans/xiaomi', '/en/plans/opencode-go'],
      },
    },
  ],
  faqs: [
    { question: 'Is MiMo-V2.5 still available?', answer: 'MiMo-V2.5 and V2.5-Pro text models were retired on Oct 21, 2026; V2.6-Pro and V2.6-Flash are the active replacements (ASR/TTS remain active).' },
  ],
  related: [
    { kind: 'Plan', title: 'OpenCode Go Guide', description: 'Run MiMo-V2.6 with 36 other models.', href: '/en/plans/opencode-go' },
    { kind: 'Model', title: 'Kimi K3.1 Pro Review', description: 'Compare MIT MiMo with Kimi’s open flagship.', href: '/en/models/kimi-k3.1-pro' },
  ],
})

export const enModelsBySlug: Record<string, ContentPageData> = {
  'claude-fable-5.2': enClaudeFable52,
  'gpt-6.2': enGpt62,
  'gemini-4-neon': enGemini4Neon,
  'glm-5.4': enGlm54,
  'minimax-m4': enMinimaxM4,
  'kimi-k3.1-pro': enKimiK31Pro,
  'qwen4-max': enQwen4Max,
  'mimo-v2.6-pro': enMimoV26Pro,
}

export const enModelSlugs = [
  'claude-fable-5.2',
  'gpt-6.2',
  'gemini-4-neon',
  'glm-5.4',
  'minimax-m4',
  'kimi-k3.1-pro',
  'qwen4-max',
  'mimo-v2.6-pro',
] as const

export function getEnModel(slug: string): ContentPageData | undefined {
  return enModelsBySlug[slug]
}
