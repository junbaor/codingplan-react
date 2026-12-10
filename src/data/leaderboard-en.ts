/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月国际站公开定价与基准口径
 * [OUTPUT]: 对外提供 /en/leaderboard 英文性价比与综合榜单页数据（SSG 全量表格）
 * [POS]: data 的英文榜单意图承接页，与中文 leaderboard.ts 双向 hreflang 对称
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const enLeaderboardPage = defineContentPage({
  slug: 'leaderboard',
  accent: 'slate',
  seo: {
    title: 'AI Coding Plan Leaderboard (Dec 2026) - Price, Quota & Flagship Model Ranking',
    description: 'December 2026 international AI Coding Plan leaderboard comparing Google Antigravity, OpenCode Go ($9/mo), Z.ai GLM-5.4 ($12.6/mo), Kimi K3.1 Pro ($15/mo), Claude Ultra ($200 no 5h cap), MiniMax M4 and Qwen4-Max.',
    canonical: 'https://codingplan.org/en/leaderboard',
    locale: 'en',
    ogType: 'article',
  },
  hero: {
    badge: 'LEADERBOARD · VERIFIED DEC 2026',
    title: 'AI Coding Plan',
    highlight: 'Value Leaderboard',
    description: 'Server-rendered comparison of the leading global AI coding subscriptions — ranking effective monthly entry cost, 5-hour vs weekly cap freedom, Q4 2026 flagship models and harness compatibility.',
    stats: [
      { value: '7+', label: 'Global platforms' },
      { value: '$9/mo', label: 'Lowest paid annual' },
      { value: '37', label: 'Models on OpenCode Go' },
    ],
  },
  sections: [
    {
      title: 'Entry Price & Quota Ranking (Dec 2026 · Low → High)',
      description: 'Annualized effective pricing and standard monthly rates are both shown. Click any provider for full tier breakdowns.',
      table: {
        columns: ['Rank', 'Platform', 'Effective Entry Price', 'Quota & Limit Structure', 'Q4 2026 Flagship Models'],
        featuredColumn: 2,
        rows: [
          ['1', 'Google Antigravity', '$0 Free / $19.99/mo Pro ($16.67 yr)', 'Free weekly · Pro 5h · Ultra 5×/20× (separate Gemini & Claude pools)', 'Gemini 4 Neon / Carbon / Hydrogen + Claude Opus/Sonnet 5.5'],
          ['2', 'Alibaba Qwen Token Plan', '¥19.5 (~$2.7) 1st mo · ¥39 (~$5.4) reg', '20K–200K Credits/month (Pro cut to ¥312) · overnight 0.4×–0.5×', 'Qwen4-Max GA / GLM-5.4 / DeepSeek-V4.1-Flash'],
          ['3', 'OpenCode Go', '$9/mo yearly ($10/mo monthly)', 'Shared pool $15–$400/model + 4 unlimited free fallback models', '37 live models (GLM-5.4 / M4 / K3.1 Pro / Qwen4 Max / Step-5)'],
          ['4', 'Z.ai GLM Coding Plan', '$12.6/mo yearly ($18/mo monthly)', '2K–28K/5h + 10K–140K/wk · 50% off-peak · GLM-5.4 1.5× quota', 'GLM-5.4 (Loop Transformer) / GLM-5.3 / GLM-5.3-Flash'],
          ['5', 'Kimi Code Global', '$15/mo yearly ($19/mo monthly)', '5h rolling + monthly shared pool · no weekly cap · non-expiring top-up', 'Kimi K3.1 Pro (65.7% TB4) / Highspeed / K2.8 Preview'],
          ['6', 'Claude Code (Anthropic)', '$17/mo yearly ($20/mo Pro · $200 Ultra)', 'Pro/Max 5h+wk · Ultra removes 5h cap + $100/$200 monthly API credits', 'Claude Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5'],
          ['7', 'MiniMax M Plan Global', '$18.3/mo yearly ($22/mo Go · $200 Scale)', '1×–11.5× weekly pool · M4 weekly-only (no 5h cap) · Scale all no 5h cap', 'MiniMax M4 (2.74T MoE) / M3.1 Flash (200+ TPS) / H3'],
        ],
        rowLinks: ['/en/plans/antigravity', '/en/plans/qwen', '/en/plans/opencode-go', '/en/plans/glm', '/en/plans/kimi', '/en/plans/claude', '/en/plans/minimax'],
      },
    },
    {
      title: 'December 2026 Category Winners',
      cards: [
        { icon: '🏆', title: 'Best Overall $20 Bundle', description: 'Google Antigravity Pro ($19.99/mo, $16.67 yearly) combines Gemini 4 Neon/Carbon, Claude Opus/Sonnet 5.5, Orchestrator /swarm and 5TB storage.' },
        { icon: '🧩', title: 'Most Models Per Dollar', description: 'OpenCode Go ($10/mo, $9 yearly) unlocks 37 live API models plus 4 unlimited free fallbacks across 8+ certified coding harnesses.' },
        { icon: '🚫', title: 'Best No-5h-Cap Experience', description: 'MiniMax M4 (weekly-only from $22/mo; Scale $200 removes 5h cap on all models) and Claude Ultra ($200/mo on verified accounts).' },
        { icon: '🧠', title: 'Highest Frontier Coding Quality', description: 'Claude Fable 5.2 (49.1% FrontierCode 2.0, 89.3% OSWorld 2.1) alongside Gemini 4 Neon (#1 AA Coding Agent 58.6) and GPT-6.2 Astra.' },
        { icon: '🌙', title: 'Best Off-Peak Multiplier', description: 'Z.ai GLM (50% off Credits all weekend + off-peak, stacked with GLM-5.4 1.5× quota) and MiniMax Code (2× quota 23:00–09:00 UTC+8).' },
        { icon: '🔓', title: 'Best Open-Weights & BYOK Freedom', description: 'Kimi K3.1 Pro (open weights, 65.7% Terminal-Bench 4.0, no weekly cap) and Z.ai GLM — both work cleanly in OpenCode, Cline, Kilo Code and Claude Code.' },
      ],
    },
    {
      title: 'How to Read Quota Claims Without Getting Burned',
      warning: 'Credits, dollar-equivalent pools and rolling 5-hour limits are not interchangeable across vendors. Always check whether your workflow hits burst (5-hour) or sustained (weekly/monthly) limits first.',
      highlights: [
        'Watch OAuth harness restrictions: Anthropic blocks third-party harnesses from reusing Claude subscription OAuth tokens — use official Claude Code clients or API keys',
        'Factor in bundled API credits: Claude Max ($100) / Ultra ($200) and OpenAI Pro ($100/$200/$500) include equal monthly API Platform credits if you already run API workloads',
        'Check context & speed tiers: Kimi K3.1 Pro requires Pro ($39/mo) for 1M context and Highspeed mode; Plus ($19/mo) runs K3.1 Pro at 256K',
        'Cursor pricing caveat: Cursor’s October X Subscription overhaul bills third-party frontier models separately, and BYOK now starts at the $30+ tier',
      ],
    },
  ],
  faqs: [
    { question: 'Which single plan is best for a $20/month budget?', answer: 'If you want both Gemini 4 Neon and Claude 5.5 inside an agent-first IDE/CLI, Google Antigravity Pro ($19.99/mo) is the strongest value. If you live exclusively in official Claude Code CLI, Claude Pro ($20/mo) is the direct fit. For maximum token volume across open harnesses, pair OpenCode Go ($10) with Z.ai GLM Lite ($12.6 yearly).' },
    { question: 'Which coding plans do NOT enforce a 5-hour rolling cap?', answer: 'MiniMax M4 runs weekly-only (no 5h cap) on every M Plan tier and MiniMax Scale ($200) removes the 5h cap on all models. Claude Ultra ($200) also removes the 5h cap for verified accounts while keeping a 10× weekly cap. Conversely, Kimi Global removes the weekly cap while keeping a 5h rolling window.' },
    { question: 'Where does OpenAI Codex / GPT-6.2 fit on this list?', answer: 'OpenAI ChatGPT Plus ($20/mo) includes baseline Codex CLI access, while Pro ($100 / $200 / $500) doubled usage caps on Oct 29 and bundles equal monthly API credits with GPT-6.2 Astra & Sol. See our dedicated GPT-6.2 model review and Codex CLI guide for deep benchmarks.' },
  ],
  related: [
    { kind: 'Deals', title: 'Verified Dec 2026 Discounts & Deals', description: 'Active annual discounts, off-peak multipliers & referral perks.', href: '/en/deals' },
    { kind: 'Models', title: '8 Q4 2026 Flagship Model Reviews', description: 'Fable 5.2, GPT-6.2, Gemini 4 Neon, GLM-5.4, M4 & K3.1 Pro.', href: '/en/models' },
    { kind: 'Agents', title: '8 AI Coding Agent Guides', description: 'Antigravity, Claude Code, Codex, OpenCode, Cursor & Kilo Code.', href: '/en/agents' },
  ],
})
