/**
 * [INPUT]: 依赖 types 的详情页领域类型、seo 的结构化数据构造函数与 plan-alternates 的 en 侧 hreflang 映射
 * [OUTPUT]: 对外提供英文站七个平台（Claude/Antigravity/GLM/MiniMax/Kimi/Qwen/OpenCode Go）的最新详情页数据
 * [POS]: data 的英文详情页唯一数据源，与中文 plans 通过相同 PlanPage 模板渲染
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { PlanPageData, SeoData } from '../types'
import { enPlanAlternates } from './plan-alternates'
import { buildPlanJsonLd } from './seo'

type PlanInput = Omit<PlanPageData, 'seo'> & { seo: Omit<SeoData, 'jsonLd'> }

function definePlan(input: PlanInput): PlanPageData {
  const plan = { ...input, seo: { ...input.seo, alternates: input.seo.alternates ?? enPlanAlternates(input.slug), jsonLd: [] } } as PlanPageData
  plan.seo.jsonLd = buildPlanJsonLd(plan)
  return plan
}

const commonTools = ['Claude Code', 'Cursor', 'Cline', 'Kilo Code', 'OpenCode']

const claude = definePlan({
  slug: 'claude', accent: 'red', availability: 'active',
  seo: {
    title: 'Claude Code Pricing 2026: Pro, Max & Ultra Plans with Fable 5.2',
    description: 'Compare Claude Pro ($20), Max ($100) and Ultra ($200, formerly Max 20x) plans: Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5, no 5-hour limit on verified Ultra accounts, plus $100/$200 monthly API credits.',
    canonical: 'https://codingplan.org/en/plans/claude', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'Anthropic · Claude Code',
    title: 'Claude Code',
    highlight: 'Plan Guide',
    description: 'On Oct 30, 2026, Anthropic renamed Max 5x to Max ($100) and Max 20x to Ultra ($200). Verified Ultra accounts have no 5-hour cap, and Max/Ultra include $100/$200 monthly Platform API credits alongside Fable 5.2 and Opus 5.5.',
    stats: [{ value: '$20', label: 'Pro / month' }, { value: '$100', label: 'Max (+$100 API)' }, { value: '$200', label: 'Ultra (No 5h cap)' }, { value: '1M', label: 'Context window' }],
  },
  modelsTitle: 'Current Claude model family',
  modelsDescription: 'All current Claude models support 1M context, 128K max output and adaptive thinking. Fable 5.2 requires Claude Code v2.1.321+.',
  models: [
    { icon: '🏆', name: 'Claude Fable 5.2 (Nov 9)', description: 'Anthropic’s frontier model for multi-hour engineering, research and multi-agent orchestration: 49.1% on FrontierCode 2.0, 69.9% on FrontierSWE v2, 89.3% on OSWorld 2.1; 30% faster and 20% cheaper than 5.1.', badge: 'Frontier · Nov 9' },
    { icon: '🧠', name: 'Claude Opus 5.5 (Sep 22)', description: 'Recommended daily flagship for long-running agentic coding: 66.4% on Terminal-Bench 4.0, 62.3% on FrontierSWE v2, 40% lower task cost than Opus 5.', badge: 'Daily flagship' },
    { icon: '⚡', name: 'Claude Sonnet 5.5 (Sep 28)', description: 'High-speed workhorse scoring 70.6% on Terminal-Bench 4.0 with 30%+ faster output and halved cache reads ($0.10/MTok).', badge: 'Fast & balanced' },
    { icon: '🌱', name: 'Claude Haiku 5.5 (Oct 7)', description: 'First Haiku with effort controls, ~75% cheaper than Haiku 4.5, built for high-volume subagents and context compaction.' },
  ],
  plansTitle: 'Individual plans',
  plansDescription: 'Prices exclude applicable taxes. Max and Ultra monthly API credits apply only to the Claude Developer Platform API, not Claude Code usage overages.',
  purchaseUrl: 'https://claude.com/pricing',
  plans: [
    { name: 'Free', price: '$0', unit: '/mo', features: ['Claude chat on Web/Desktop/Mobile', 'Sonnet 5.5 and Haiku 5.5', 'Claude Code is not included'], audience: 'Occasional chat use' },
    { name: 'Pro', price: '$20', unit: '/mo', discount: '$17/mo annually ($200/yr)', features: ['Includes Claude Code & Cowork', 'Opus 5.5, Sonnet 5.5 and Haiku 5.5 included', 'Fable 5.2/5.1 requires pay-as-you-go Usage Credits', '1× 5-hour and weekly baseline limits'], audience: 'Individual developers', featured: true },
    { name: 'Max (formerly Max 5x)', badge: '+$100/mo API', price: '$100', unit: '/mo', features: ['5× Pro 5-hour and weekly usage', 'Fable 5.2/5.1 included up to 50% of weekly cap', '$100/month Claude Platform API credits', 'Peak-hour priority & early feature access'], audience: 'Daily heavy Claude Code users' },
    { name: 'Ultra (formerly Max 20x)', badge: 'No 5h cap', price: '$200', unit: '/mo', features: ['No 5-hour limit on verified accounts', '10× Pro weekly usage cap (Fable up to 50%)', '$200/month Claude Platform API credits', 'Highest priority & early access'], audience: 'Full-time agentic engineers' },
  ],
  comparison: {
    title: 'Tier comparison',
    columns: ['Feature', 'Pro ($20)', 'Max ($100)', 'Ultra ($200)'],
    featuredColumn: 2,
    rows: [
      ['Annual discount', '$17/mo ($200/yr)', 'Monthly only', 'Monthly only'],
      ['5-hour cap', '1× baseline', '5× Pro', 'Removed (verified accounts)'],
      ['Weekly cap', '1× baseline', '5× Pro', '10× Pro'],
      ['Fable 5.2 / 5.1', 'Usage Credits only', 'Up to 50% of weekly cap', 'Up to 50% of weekly cap'],
      ['Monthly API credits', '—', '$100/mo', '$200/mo'],
    ],
  },
  sections: [{
    title: 'Key policy notes (Dec 2026)',
    highlights: [
      'Max 5x was renamed to Max and Max 20x to Ultra on Oct 30, 2026; existing subscribers migrated automatically at the same price.',
      'Monthly API credits ($100 on Max / $200 on Ultra) can only be spent on the Anthropic API Platform, not on Claude Code extra usage.',
      'Anthropic prohibits third-party harnesses (e.g., OpenCode/OpenClaw) from reusing Claude subscription OAuth tokens — use official Claude Code clients or standard API keys.',
    ],
  }],
  tools: ['Claude Code CLI', 'Claude Desktop', 'VS Code', 'JetBrains', 'Cloud Sessions (Web/Mobile)'],
  faqs: [
    { question: 'What changed when Max 20x became Ultra?', answer: 'Pricing stayed $200/mo, verified accounts no longer hit a 5-hour rolling cap (weekly cap remains 10× Pro), and Ultra now includes $200/month in Claude Platform API credits.' },
    { question: 'Is Fable 5.2 included in Pro?', answer: 'No — outside its short launch week, Pro users must enable pay-as-you-go Usage Credits to run Fable 5.2/5.1. Max and Ultra include Fable up to 50% of the shared weekly quota.' },
    { question: 'Can I use the $100/$200 monthly API credits for Claude Code overages?', answer: 'No. Anthropic specifies that subscription API credits apply strictly to the Claude Developer Platform API, separate from Claude Code Usage Credits.' },
  ],
})

const glm = definePlan({
  slug: 'glm', accent: 'blue', availability: 'active',
  seo: {
    title: 'GLM Coding Plan Pricing 2026: Subscription Cost from $18/mo',
    description: 'Z.ai GLM Coding Plan pricing: Lite $18 / Pro $80 / Max $168 monthly (yearly -30% from $12.6/mo). Now featuring GLM-5.4 (Nov 23 Loop Transformer, 1.5× effective quota vs 5.3) and GLM-5.3-Flash (50% off promo through Jan 31, 2027), plus 50% off-peak credits.',
    canonical: 'https://codingplan.org/en/plans/glm', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'Zhipu AI · Z.ai',
    title: 'GLM Coding',
    highlight: 'Plan Guide',
    description: 'GLM-5.4 (launched Nov 23 with Loop Transformer architecture & native multimodal input) is live on every tier with a lower Credits coefficient — giving 1.5× the token usage of GLM-5.3. Dual 5-hour + weekly Credits windows with 50% off-peak deduction and 30% annual discount.',
    stats: [{ value: '$12.6', label: 'Yearly / month' }, { value: 'GLM-5.4', label: '1.5× vs 5.3' }, { value: '140K', label: 'Max Credits/wk' }, { value: '50%', label: 'Off-peak off' }],
  },
  modelsTitle: 'Models',
  modelsDescription: 'Three active models on all tiers: GLM-5.4, GLM-5.3 and GLM-5.3-Flash. GLM-5.3 and 5.3-Flash remain selectable and are not auto-replaced.',
  models: [
    { icon: '🚀', name: 'GLM-5.4 (Nov 23)', description: 'First Loop Transformer flagship (1M context, native video/image/file multimodal input, generalized coding). Credits coefficient is two-thirds of GLM-5.3, yielding 1.5× more tokens per Credit.', badge: 'New flagship · 1.5× quota' },
    { icon: '🔷', name: 'GLM-5.3', description: 'Open-weights 753B text coding flagship (Terminal-Bench 3.0 28.3, DeepSWE v1.1 66.9, FrontierSWE 78.1), available on all tiers.', badge: 'Open weights' },
    { icon: '⚡', name: 'GLM-5.3-Flash', description: 'Open-weights 320B/18B native multimodal fast model (DeepSWE v1.1 63.4). Runs at 50% Credits discount (2× quota) from Nov 24, 2026 to Jan 31, 2027.', badge: '50% off until Jan 31, 2027' },
  ],
  plansTitle: 'Plans',
  plansDescription: 'Monthly prices with quarterly 20% and yearly 30% discounts. Credits refresh on a 5-hour + 7-day weekly window (no monthly cap); off-peak usage (outside Mon–Fri 14:00–18:00 UTC+8) deducts 50%.',
  purchaseUrl: 'https://z.ai/subscribe?ic=Q2I4GGSKVU',
  plans: [
    { name: 'Lite', price: '$18', unit: '/mo', discount: 'Quarterly $14.4/mo · Yearly $12.6/mo (-30%)', features: ['2,000 Credits/5h · 10,000/week', 'GLM-5.4, GLM-5.3 & GLM-5.3-Flash on all tiers', 'ZCode / Claude Code / 20+ coding tools', '4 built-in MCP tools included'], audience: 'Individual developers and small repos' },
    { name: 'Pro', badge: 'Best value', price: '$80', unit: '/mo', discount: 'Quarterly $64/mo · Yearly $56/mo (-30%)', features: ['12,000 Credits/5h · 60,000/week (6× Lite)', 'Faster generation & peak-hour priority', '4 built-in MCP tools', 'Optional Credits Packs (10K / 30K / 70K)'], audience: 'Daily developers working on medium-large repos', featured: true },
    { name: 'Max', price: '$168', unit: '/mo', discount: 'Quarterly $134.4/mo · Yearly $117.6/mo (-30%)', features: ['28,000 Credits/5h · 140,000/week (14× Lite)', 'First access to new flagship models', 'Peak-hour priority capacity', 'Optional Credits Packs (valid 2 months)'], audience: 'Heavy agentic workflows and teams' },
  ],
  comparison: {
    title: 'Tier comparison',
    columns: ['Feature', 'Lite', 'Pro', 'Max'],
    featuredColumn: 2,
    rows: [
      ['Monthly price', '$18', '$80', '$168'],
      ['Quarterly (-20%)', '$14.4/mo', '$64/mo', '$134.4/mo'],
      ['Yearly (-30%)', '$12.6/mo', '$56/mo', '$117.6/mo'],
      ['Credits / 5h', '2,000', '12,000', '28,000'],
      ['Credits / week', '10,000', '60,000 (6×)', '140,000 (14×)'],
      ['GLM-5.4 / 5.3 / 5.3-Flash', 'All included', 'All included', 'All included'],
      ['Off-peak deduction', '50% off', '50% off', '50% off'],
    ],
  },
  sections: [{
    title: 'Credits, MCP & promos',
    description: 'Peak window is Mon–Fri 14:00–18:00 (UTC+8); all other hours including full weekends deduct 50% fewer Credits.',
    cards: [
      { icon: '⚡', title: 'GLM-5.4 1.5× efficiency', description: 'Lower Credits rate (4.6/1.1/16 vs 6.9/1.7/24 for 5.3) stretches every weekly pool across all tools.' },
      { icon: '🎁', title: 'GLM-5.3-Flash 50% off', description: 'From Nov 24, 2026 to Jan 31, 2027, GLM-5.3-Flash deducts half Credits (2× effective allowance).' },
      { icon: '👁️', title: '4 built-in MCP tools', description: 'Visual understanding (5.3-Flash rate), web search, web reader and Zread repo access (1.2 Credits/call) on every tier.' },
      { icon: '🔓', title: 'Open ecosystem', description: 'GLM-5.3, GLM-5.3-Flash and ZCode (Apache-2.0) are open source; GLM-5.4 weights are planned after safety hardening.' },
    ],
  }],
  tools: ['ZCode', 'Claude Code', 'Cursor', 'OpenClaw', 'OpenCode', ...commonTools, 'AutoClaw'],
  contentOrder: ['models', 'plans', 'comparison', 'tools', 'section:0', 'faq'],
  faqs: [
    { question: 'What is new in GLM-5.4?', answer: 'Launched Nov 23, GLM-5.4 introduces a Loop Transformer architecture with 1M context and native video/image/file multimodal input while cutting its Coding Plan Credits rate to two-thirds of GLM-5.3 (1.5× effective usage).' },
    { question: 'How do Credits refresh?', answer: 'Dual rolling 5-hour (2K/12K/28K) and 7-day weekly (10K/60K/140K) windows with no monthly cap. Off-peak usage deducts 50% fewer Credits.' },
    { question: 'Does ZCode still have an exclusive 1.5× bonus?', answer: 'The old ZCode-only 1.5× promo ended, as GLM-5.4 now delivers 1.5× effective usage across all tools; ZCode remains free and open source with occasional off-peak 5h reset cards.' },
  ],
})

const minimax = definePlan({
  slug: 'minimax', accent: 'orange', availability: 'active',
  seo: {
    title: 'MiniMax M Plan Pricing 2026: Go, Explore, Build & Scale with M4',
    description: 'MiniMax M Plan international tiers: Go $22 / Explore $55 / Build $132 / Scale $200 monthly (yearly 10-for-12). Now featuring MiniMax M4 (Dec 3 flagship, weekly quota only with no 5h cap) and M3.1 Flash, plus 2× off-peak usage in MiniMax Code.',
    canonical: 'https://codingplan.org/en/plans/minimax', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'MiniMax · M Plan',
    title: 'MiniMax',
    highlight: 'M Plan',
    description: 'Four international tiers — Go, Explore, Build and the new Scale ($200/mo) — powered by MiniMax M4 (Dec 3) and open-weights M3.1 Flash. M4 counts only against weekly limits (no 5-hour cap), and Scale removes 5-hour caps on all models.',
    stats: [{ value: '4', label: 'Paid tiers' }, { value: '$22', label: 'Monthly entry' }, { value: 'M4', label: 'No 5h cap' }, { value: '11.5×', label: 'Scale vs Go' }],
  },
  modelsTitle: 'Models',
  modelsDescription: 'M4 and M3.1 Flash replace legacy M2.7/M2.5 (retired) and M3 (now legacy pay-as-you-go API).',
  models: [
    { icon: '🚀', name: 'MiniMax M4 (Dec 3)', description: '2.74T/66B MoE with MSA2 sparse attention and 1M native multimodal context. #1 open-source on FrontierCode-AA 2.0 (33.0), Vibe Code Bench (76.4) and OSWorld v2.1 (80.0). Counts only against weekly quota — no 5-hour limit.', badge: 'Dec 3 flagship · No 5h cap' },
    { icon: '⚡', name: 'MiniMax M3.1 Flash (Oct 19)', description: 'Open-weights ~428B/23B multimodal model running at 200+ TPS (DeepSWE v1.1 73.7%). Subject to 5h + weekly windows on Go/Explore/Build and weekly-only on Scale.', badge: 'Open weights · 200+ TPS' },
    { icon: '🎬', name: 'H3 Video, Image & Speech', description: 'H3 Image and speech are included on all paid tiers; H3 Video and H3 Image Highspeed unlock from Explore upward (weekly quota only).' },
  ],
  plansTitle: 'International plans',
  plansDescription: 'Monthly or yearly billing (no quarterly; annual billing charges 10 months for 12). The Oct launch 50% promo has ended; MiniMax Code now offers daily 2× off-peak usage (23:00–09:00 UTC+8).',
  purchaseUrl: 'https://www.minimax.io/m-plan',
  plans: [
    { name: 'Go', price: '$22', unit: '/mo', discount: '$220/year ($18.3/mo)', features: ['1× baseline weekly pool', 'M4 (no 5h cap), M3.1 Flash, H3 Image & Speech', 'API key for Claude Code / Codex / OpenCode', 'No H3 video'], audience: 'Light coding & trying M4' },
    { name: 'Explore', badge: 'Popular', price: '$55', unit: '/mo', discount: '$550/year ($45.8/mo)', features: ['3× Go usage', 'Unlocks H3 Video & H3 Image Highspeed', 'MiniMax Code + third-party API access', 'M4 / image / video exempt from 5h cap'], audience: 'Everyday coding & multimodal', featured: true },
    { name: 'Build', price: '$132', unit: '/mo', discount: '$1,320/year ($110/mo)', features: ['7.5× Go usage', 'Full multimodal suite + peak priority', 'Early access to new features', 'Optional 1-year credit packs ($5–$100)'], audience: 'Heavy daily developers' },
    { name: 'Scale', badge: 'New · No 5h cap', price: '$200', unit: '/mo', discount: '$2,000/year ($166.7/mo)', features: ['11.5× Go usage', 'No 5-hour limit on ANY model (weekly pool only)', 'Highest peak priority & full multimodal', 'Built for continuous multi-agent coding'], audience: 'Power users & parallel agents' },
  ],
  sections: [{
    title: 'Quota rules & off-peak bonus',
    highlights: [
      'No monthly cap: M Plan enforces rolling 5-hour and 7-day weekly windows. M4, image and video only consume weekly quota; Scale removes 5-hour limits for all models.',
      'Off-peak 2× bonus: every night 23:00–09:00 (UTC+8), language model usage inside MiniMax Code deducts at 0.5× automatically.',
      'Subscription keys never draw from your pay-as-you-go API balance; optional Credit Packs ($5 / $25 / $100) stay valid for one year.',
    ],
  }],
  tools: ['MiniMax Code', 'Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Cline', 'Kilo Code'],
  faqs: [
    { question: 'Does MiniMax M4 hit a 5-hour limit?', answer: 'No. On Go, Explore and Build, M4 (along with image and video models) only counts against the shared 7-day weekly pool. Scale removes 5-hour limits across all models including M3.1 Flash.' },
    { question: 'Is the 50% first-month discount still active?', answer: 'No, the October launch discount has ended. Active perks now include 10-for-12 annual billing and automatic 2× off-peak usage (23:00–09:00 UTC+8) inside MiniMax Code.' },
    { question: 'What is the difference between China and international M Plan?', answer: 'China tiers cost ¥49 / ¥119 / ¥469 / ¥1,299 per month with 1× / 3× / 12× / 33× scaling; international tiers cost $22 / $55 / $132 / $200 with 1× / 3× / 7.5× / 11.5× scaling.' },
  ],
})

const kimi = definePlan({
  slug: 'kimi', accent: 'purple', availability: 'active',
  seo: {
    title: 'Kimi Code Plan 2026: K3.1 Pro, Global USD Pricing & Membership Limits',
    description: 'Kimi membership tiers for Kimi Code: international Plus $19 / Pro $39 / Max $99 / Ultra $199 (yearly -20%) and China ¥99–¥1,399. Powered by open-weights Kimi K3.1 Pro (65.7% Terminal-Bench 4.0), no weekly cap, and non-expiring Extra Usage.',
    canonical: 'https://codingplan.org/en/plans/kimi', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'Moonshot AI · Kimi Code',
    title: 'Kimi Code',
    highlight: 'Plan Guide',
    description: 'Global memberships start at $19/mo (Plus) with Kimi Code included on every paid international tier. Powered by open-weights Kimi K3.1 Pro (Oct 23); new plans drop weekly limits in favor of a 5-hour rolling window + shared monthly pool.',
    stats: [{ value: '$19', label: 'Global Plus / mo' }, { value: 'K3.1 Pro', label: '65.7% TB 4.0' }, { value: '1M', label: 'Pro+ context' }, { value: 'No wk cap', label: '5h + Monthly' }],
  },
  modelsTitle: 'Models',
  modelsDescription: 'K3.1 Pro is the current flagship; legacy k3 and k3-256k will sunset from Kimi Code Plan on Dec 18, 2026 (20:00 UTC+8).',
  models: [
    { icon: '🌟', name: 'Kimi K3.1 Pro (k3.1-pro)', description: 'Open-weights 2.8T/104B multimodal flagship (Oct 23): 65.7% Terminal-Bench 4.0, 61.2% Kimi Code Bench 3.0 Long-horizon, 8.3% hallucination rate. Thinking-only; Plus gets 256K, Pro+ unlocks 1M context.', badge: 'Open weights flagship' },
    { icon: '⚡', name: 'K3.1 Pro Highspeed / K2.7 Code Highspeed', description: '2–3× faster K3.1 Pro (~2× quota) and 5–6× faster K2.7 Code (~3× quota). Both unlock on Pro and above.', badge: 'Pro+ tiers' },
    { icon: '💻', name: 'Kimi K2.8 Preview (kimi-for-coding)', description: 'Fast coding workhorse with 1M context available on every Kimi Code tier (Plus and up); serves as default fallback for non-thinking requests.' },
  ],
  plansTitle: 'International membership plans (kimi.ai)',
  plansDescription: 'Annual billing saves ~20%. Mainland China plans add a ¥49 Go tier (without Kimi Code) and charge ¥99 / ¥199 / ¥699 / ¥1,399 for Plus / Pro / Max / Ultra.',
  purchaseUrl: 'https://www.kimi.com/code?track_id=a7532112-efe3-4c65-a4e5-ae441848b1c5',
  plans: [
    { name: 'Plus', badge: 'Coding entry', price: '$19', unit: '/mo', discount: '$180/year ($15/mo)', features: ['Includes Kimi Code & K3.1 Pro (256K)', 'K2.8 Preview with 1M context', '5-hour rolling cap + monthly shared pool (no weekly cap)', 'Extra Usage top-ups from $10 (never expire)'], audience: 'Everyday developers', featured: true },
    { name: 'Pro', badge: '1M + Highspeed', price: '$39', unit: '/mo', discount: '$372/year ($31/mo)', features: ['2× Plus Agent quota', 'Unlocks K3.1 Pro 1M context', 'Unlocks K3.1 Pro Highspeed & K2.7 Highspeed', 'Goal Mode & dedicated Kimi Claw'], audience: 'Developers needing 1M context & speed' },
    { name: 'Max', price: '$99', unit: '/mo', discount: '$948/year ($79/mo)', features: ['5× Plus Agent quota', '1M extra-long web chats', '4 concurrent Agent tasks · 100 projects · 50GB', 'Full Kimi Code + Highspeed models'], audience: 'Frequent heavy coding' },
    { name: 'Ultra', price: '$199', unit: '/mo', discount: '$1,908/year ($159/mo, save $480)', features: ['10× Plus Agent quota', 'Largest monthly shared pool', '4 concurrent Agent tasks · 100 projects · 50GB', 'Seamless Extra Usage overflow'], audience: 'Full-time multi-agent workflows' },
  ],
  sections: [{
    title: 'Limits, Extra Usage & K3 sunset',
    highlights: [
      'New plans remove weekly caps: only a rolling 5-hour Kimi Code frequency limit and a monthly shared pool (across Web/App/Code/Claw) apply.',
      'Extra Usage wallet ($10 min top-up, $2,000 max balance) never expires and seamlessly covers 5h or monthly overages at near-API rates.',
      'Legacy k3 and k3-256k retire from Kimi Code Plan on Dec 18, 2026; legacy subscribers (Andante/Moderato/Allegretto/Allegro) may stay on their old pricing or upgrade optionally.',
      'Note: the legacy MoonshotAI/kimi-cli repo was archived on Sep 23 and replaced by Kimi Code CLI / Desktop / VS Code.',
    ],
  }],
  tools: ['Kimi Code CLI', 'Kimi Code Desktop', 'Kimi Code for VS Code', 'Claude Code', 'Codex CLI', 'OpenCode'],
  faqs: [
    { question: 'Which international tier includes Kimi Code?', answer: 'Every paid international tier (Plus $19/mo and up) includes Kimi Code. In China, the ¥49 Go tier excludes Kimi Code and coding begins at Plus (¥99/mo).' },
    { question: 'How do I unlock 1M context on K3.1 Pro?', answer: 'Upgrade to Pro ($39/mo global or ¥199/mo China) or higher; Plus limits K3.1 Pro to 256K, while K2.8 Preview offers 1M on all coding tiers.' },
    { question: 'Do Extra Usage top-ups expire?', answer: 'No. Extra Usage credit balances never expire and carry across billing cycles.' },
  ],
})

const qwen = definePlan({
  slug: 'qwen', accent: 'orange', availability: 'active',
  seo: {
    title: 'Alibaba Coding Plan 2026: Qwen Token Plan & Qwen4-Max from ¥39/mo',
    description: 'Alibaba Cloud Bailian Token Plan upgraded Nov 9 to 4 monthly Credits tiers: Lite ¥39 (¥19.5 first month), Essential ¥79, Standard ¥139, and Pro ¥312 (cut from ¥499) with 20K–200K Credits/mo, Qwen4-Max GA, GLM-5.4 and night discounts.',
    canonical: 'https://codingplan.org/en/plans/qwen', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'Alibaba Cloud · Qwen Token Plan',
    title: 'Qwen Token',
    highlight: 'Plan Guide',
    description: 'Upgraded on Nov 9, 2026 to four monthly Credits tiers (Lite ¥39 / Essential ¥79 / Standard ¥139 / Pro ¥312 — Pro cut by ¥187 and boosted to 200K Credits/mo). Features Qwen4-Max GA (Nov 16, 75.7 DeepSWE v1.1), GLM-5.4 (Dec 4) and DeepSeek V4.1 Flash.',
    stats: [{ value: '¥19.5', label: 'New user 1st mo' }, { value: 'Qwen4-Max', label: '2.4T flagship' }, { value: '200K', label: 'Pro Credits/mo' }, { value: '40–50%', label: 'Night rates' }],
  },
  modelsTitle: 'Models',
  modelsDescription: 'Multimodal models share one monthly Credits pool; Team seats added Kimi K3.1 Pro on Dec 8.',
  models: [
    { icon: '🚀', name: 'Qwen4-Max (GA Nov 16)', description: '2.4T total / 71B active GDN+QSA hybrid architecture with 1M native multimodal context. Scores 75.7 on DeepSWE v1.1 and cuts per-task cost ~60% vs Qwen3.8-Max. Preview retired Nov 25 with auto-routing.', badge: 'GA Nov 16' },
    { icon: '🔷', name: 'GLM-5.4 & GLM-5.3 (Dec 4)', description: 'Zhipu’s newest GLM-5.4 flagship joined Bailian Token Plan on Dec 4 alongside GLM-5.3.', badge: 'Added Dec 4' },
    { icon: '🐋', name: 'DeepSeek-V4.1-Flash & V4-Pro-0813', description: 'Includes 1M-context V4.1-Flash-1017 and V4-Pro-0813, with 50% night Credits discount (22:00–08:00 UTC+8).', badge: 'Night 50% off' },
    { icon: '💨', name: 'Qwen3.8-Max / 3.8-Flash & Multimodal', description: 'Qwen3.8 series enjoys 60% off (0.4× Credits) overnight on personal plans; Wan 3.0, Qwen-Image 3.0 Pro, Audio 3.0 and HappyWan share the pool.', badge: 'Night 0.4×' },
  ],
  plansTitle: 'Personal plans (Beijing region)',
  plansDescription: 'First-month 50% promo for new Lite (¥19.5) and Essential (¥39.5) users runs through Jan 1, 2027. Standard and Pro include free AgentStudio Harness quotas plus 12% off overages.',
  purchaseUrl: 'https://www.alibabacloud.com/en/campaign/ai-scene-coding?_p_lc=1',
  plans: [
    { name: 'Lite', badge: '¥19.5 first mo', price: '¥39', unit: '/mo', discount: 'New user 50% off until Jan 1, 2027', features: ['20,000 Credits/month (up from 11.5K)', '1–2 concurrent Agents', 'Qwen4-Max, GLM-5.4, DeepSeek V4.1 & multimodal', 'Night discounts on Qwen3.8 (0.4×) & DeepSeek (0.5×)'], audience: 'Light coding & trying Qwen4-Max' },
    { name: 'Essential', badge: '¥39.5 first mo', price: '¥79', unit: '/mo', discount: 'New user 50% off until Jan 1, 2027', features: ['45,000 Credits/month', '2–3 concurrent Agents', 'All Lite models & night discounts', 'Optional ¥100 / 20K top-up packs'], audience: 'Regular personal coding' },
    { name: 'Standard', badge: 'Recommended', price: '$19 / ¥139', unit: '/mo', discount: '80,000 Credits/month (up from 45K)', features: ['80,000 Credits/month', '3–4 concurrent Agents', 'Includes AgentStudio Harness perks + 12% off overages', 'Search, web parsing & code interpreter included'], audience: 'Full-time developers', featured: true },
    { name: 'Pro', badge: 'Cut ¥499→¥312', price: '¥312', unit: '/mo', discount: 'Reduced by ¥187 on Nov 9', features: ['200,000 Credits/month (up from 180K)', '6–8 concurrent Agents', '5× Harness free quotas vs Standard', 'Built for heavy multi-Agent workflows'], audience: 'Heavy engineering & parallel agents' },
  ],
  comparison: {
    title: 'Tier comparison',
    columns: ['Tier', 'Monthly', 'New 1st mo', 'Credits/mo', 'Agents', 'Harness'],
    featuredColumn: 3,
    rows: [
      ['Lite', '¥39', '¥19.5', '20,000', '1–2', 'No'],
      ['Essential', '¥79', '¥39.5', '45,000', '2–3', 'No'],
      ['Standard', '¥139', '—', '80,000', '3–4', 'Included'],
      ['Pro', '¥312', '—', '200,000', '6–8', '5× Included'],
      ['Team seats', '¥150/550/1,298', '—', '25K/100K/250K', 'Admin', 'No training + K3.1 Pro'],
    ],
  },
  sections: [{
    title: 'Quota & privacy notes',
    warning: 'Model Credits hard-stop at 429 with no surprise pay-as-you-go charges (top-up packs ¥100 / 20K available). Personal plan data may be used for service improvement; choose Team seats for zero-training commitments.',
    cards: [
      { icon: '🌙', title: 'Overnight 0.4×–0.5× rates', description: 'Between 22:00 and 08:00 UTC+8, Qwen3.8 deducts 0.4× and DeepSeek 0.5× on personal plans (Qwen4-Max is standard rate).' },
      { icon: '🔑', title: 'Dedicated sk-sp- Key', description: 'Token Plan requires its dedicated sk-sp- key; Standard/Pro Harness tools use your general Bailian key.' },
      { icon: '📦', title: 'Legacy Coding Plan retired', description: 'Old request-based Coding Plan Lite is discontinued; Pro is legacy-only with older models. New users should subscribe to Token Plan.' },
    ],
  }],
  tools: ['Qoder', 'Qwen Code', 'Claude Code', 'Cursor', 'Cline', 'Kilo Code', 'OpenCode', 'Codex CLI'],
  contentOrder: ['models', 'plans', 'comparison', 'section:0', 'faq'],
  faqs: [
    { question: 'What changed on Nov 9, 2026?', answer: 'Alibaba Cloud expanded Token Plan to 4 personal tiers (adding Essential ¥79), boosted Credits across all tiers (Lite 20K, Standard 80K, Pro 200K), and cut Pro from ¥499 to ¥312/month.' },
    { question: 'Is Qwen4-Max eligible for overnight discounts?', answer: 'No. Overnight discounts (22:00–08:00 UTC+8) currently apply to Qwen3.8-Max/Flash (0.4×) and DeepSeek V4/V4.1 models (0.5×).' },
    { question: 'Are inputs used for training?', answer: 'Personal plan usage may be used to improve services; Team seats (¥150 / ¥550 / ¥1,298 per seat/mo) guarantee no model training and also include Kimi K3.1 Pro.' },
  ],
})

const opencodeGo = definePlan({
  slug: 'opencode-go', accent: 'slate', availability: 'active',
  seo: {
    title: 'OpenCode Go, Go Plus & Go Teams Pricing 2026: 30+ Models from $10/mo',
    description: 'Compare OpenCode Go ($10/mo, $9/mo yearly), Go Plus ($40/mo) and Go Teams ($20/member/mo): 37 live API models including GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4 Max, Step-5 and DeepSeek V4.1 Flash, plus 4 free fallback models.',
    canonical: 'https://codingplan.org/en/plans/opencode-go', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'OpenCode · Go / Plus / Teams',
    title: 'OpenCode',
    highlight: 'Go Plans',
    description: 'Multi-model subscriptions from the 230K-star open-source coding agent: Go ($10/mo), Go Plus ($40/mo) and Go Teams ($20/member/mo). Access 37 live models — including GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4 Max and DeepSeek V4.1 Flash — across OpenCode, Claude Code, Codex and more.',
    stats: [{ value: '$9', label: 'Go annual / mo' }, { value: '37', label: 'Live API models' }, { value: '3 tiers', label: 'Go / Plus / Teams' }, { value: '4 free', label: 'Fallback models' }],
  },
  modelsTitle: 'Live model lineup (Dec 2026)',
  modelsDescription: 'All paid models share one 100% usage pool based on per-model monthly dollar caps; 4 free models remain unlimited even after hitting limits.',
  models: [
    { icon: '🏆', name: 'New Q4 Flagships', description: 'GLM-5.4 ($15/$60), MiniMax M4 ($15/$60), Kimi K3.1 Pro ($60/$120), Qwen4 Max ($15/$60), Step-5 ($60/$180 promo), MiMo-V2.6-Pro ($15/$60), Tencent Hy4 ($60/$240).', badge: 'Dec 2026 lineup' },
    { icon: '⚡', name: 'High-volume workhorses', description: 'GLM-5.3 ($200 Go / $400 Plus), DeepSeek V4.1 Flash 1017 ($100/$200, 2× weekday peak), Hy4 flash ($100/$200), LongCat-2.5 ($60/$240), GLM-5.3-Flash & MiMo-V2.6-Flash.', badge: 'High quota' },
    { icon: '🌍', name: 'US & Contributor models', description: 'Grok 4.7, Claude Haiku 5.5, GPT-6 Luna, Gemini 4 Argon ($15/$60 each), plus Meta Muse Spark 1.3 Contributor ($60/$120, opt-in training).' },
    { icon: '🎁', name: '4 Free unlimited fallbacks', description: 'Muse Ember 1.1 Free (added Dec 9, no training), SubQ Savant 1.4 Free (4M context, no training), Beam Contributor and Iceman Contributor Free.', badge: 'Unlimited' },
  ],
  plansTitle: 'Plans',
  plansDescription: 'Go and Go Plus offer 3/6/12-month prepay discounts up to 10% off. Go Teams (launched Oct 28) adds $5/mo per model over Go for every member.',
  purchaseUrl: 'https://opencode.ai/go?ref=JBT5KJRCD4',
  plans: [
    { name: 'Go', badge: 'Best entry', price: '$10', unit: '/mo', discount: 'Yearly $108 ($9/mo, -10%)', features: ['37 live models sharing one usage pool', 'Per-model monthly caps from $15 up to $200 (GLM-5.3)', '5h 20% / Weekly 50% / Monthly 100% limits', '4 free fallback models + optional Extra Usage'], audience: 'Individual developers', featured: true },
    { name: 'Go Plus', badge: '2×–4× limits', price: '$40', unit: '/mo', discount: 'Yearly $432 ($36/mo, -10%)', features: ['Same full model catalog with 2×–4× higher limits', 'GLM-5.4 / M4 / Qwen4 Max at $60, GLM-5.3 at $400', 'Works in OpenCode, Claude Code, Codex & 5+ harnesses', 'Optional Console Extra Usage overflow'], audience: 'Heavy individual developers' },
    { name: 'Go Teams', badge: 'New · Teams', price: '$20', unit: '/member/mo', discount: 'Monthly only · starts from 1 member', features: ['Every model monthly cap +$5 higher than Go per seat', 'Consolidated billing & per-member spend limits', 'Workspace privacy & regional routing controls', 'Extra Usage enabled by default (toggleable)'], audience: 'Engineering teams' },
  ],
  sections: [{
    title: 'How limits & harnesses work',
    highlights: [
      'Shared pool math: spending $1.50 on a $15-cap model uses 10% of your total pool, the same as spending $6 on a $60-cap model.',
      'Rolling windows: 5-hour window = 20% of monthly cap; weekly window = 50% (resets Monday 00:00 UTC); monthly resets on billing date.',
      'Officially verified across OpenCode, Claude Code, Codex (Responses API auto-translated), Hermes, ZCode, Pi, OpenClaw, Kilo Code CLI and MiMo Code.',
    ],
  }],
  tools: ['OpenCode', 'Claude Code', 'Codex CLI', 'Hermes Agent', 'ZCode', 'OpenClaw', 'Kilo Code CLI', 'MiMo Code'],
  finalCta: { title: 'Subscribe to OpenCode Go', label: 'Go to opencode.ai/go →', href: 'https://opencode.ai/go?ref=JBT5KJRCD4' },
  faqs: [
    { question: 'Does OpenCode Go include GLM-5.4, MiniMax M4 and Qwen4 Max?', answer: 'Yes. All three Q4 2026 flagships are live alongside Kimi K3.1 Pro, Step-5, DeepSeek V4.1 Flash, MiMo-V2.6 and Hy4.' },
    { question: 'What is the difference between Go Plus and Go Teams?', answer: 'Go Plus ($40/mo) scales single-user limits 2×–4× higher; Go Teams ($20/member/mo) gives each seat Go + $5/mo per model with centralized billing, member caps and privacy policies.' },
    { question: 'Can I use OpenCode Go inside Claude Code or Codex?', answer: 'Yes. OpenCode Go provides Anthropic and OpenAI Responses-compatible endpoints certified for Claude Code, Codex CLI and 6+ other harnesses.' },
  ],
})

const antigravity = definePlan({
  slug: 'antigravity', accent: 'cyan', availability: 'active',
  seo: {
    title: 'Google Antigravity Pricing 2026: Free, Pro $19.99 & Ultra 5x/20x Plans',
    description: 'Google Antigravity plans & model access: Free ($0, Gemini 4 Hydrogen), Google AI Pro ($19.99/mo, Gemini 4 Neon/Carbon + Claude Opus/Sonnet 5.5 + 5TB), Ultra 5x ($99.99) and Ultra 20x ($199.99).',
    canonical: 'https://codingplan.org/en/plans/antigravity', locale: 'en', ogType: 'article',
  },
  hero: {
    badge: 'Google · Antigravity',
    title: 'Google Antigravity',
    highlight: 'Plan Guide',
    description: 'Google’s official agent-first development platform (replacing personal Gemini CLI & Code Assist). Bundled directly into Google AI subscriptions — one $19.99 Pro plan unlocks both Gemini 4 Neon/Carbon and Claude Opus/Sonnet 5.5.',
    stats: [{ value: '$0 / $19.99', label: 'Free / Pro / mo' }, { value: 'Gemini 4 + Claude', label: 'Dual frontier pool' }, { value: '5x / 20x', label: 'Ultra multipliers' }, { value: '5h reset', label: 'Paid refresh window' }],
  },
  modelsTitle: 'Included frontier models & orchestration',
  modelsDescription: 'Combines Google’s Gemini 4 periodic-table lineup with Anthropic Claude 5.5 thinking models plus native Orchestrator & /swarm workflows.',
  models: [
    { icon: '✨', name: 'Gemini 4 Neon (Paid default)', description: 'Launched Nov 18: #1 on AA Coding Agent Index (58.6), #1 on AutomationBench (56.3%), 65.4% CursorBench 4.1. Default model in paid Antigravity (up to 512K context; 1M via API).', badge: 'AA Coding Agent #1' },
    { icon: '💎', name: 'Gemini 4 Carbon', description: 'Deep long-horizon reasoning flagship (GA Nov 10): 77.4% Agents’ Last Exam, 96.2% GraphWalks 1M, 0% Gray Swan IPI injection rate.', badge: 'Deep reasoning' },
    { icon: '💧', name: 'Gemini 4 Hydrogen', description: 'High-speed 1M-input / 1M-output execution engine (Nov 12), 2.5× faster than 3.8 Flash; included in Individual Free.', badge: 'Free tier included' },
    { icon: '🧠', name: 'Claude Opus 5.5 & Sonnet 5.5 (Thinking)', description: 'Available to non-trial paid Pro, Ultra and enabled Enterprise accounts on a separate quota pool from Gemini models.', badge: 'Paid Pro+ included' },
    { icon: '🎼', name: 'Orchestrator & /swarm', description: 'Bi-directional Planner + Executor saves 24% quota at Carbon-level accuracy; /swarm runs parallel Git worktree workers with adversarial verification.', badge: 'Multi-agent native' },
  ],
  plansTitle: 'Individual & Enterprise plans',
  plansDescription: 'Note: Google AI Plus ($4.99/mo) provides the same Antigravity allowance as Free. Promotional Pro trials remain restricted to Hydrogen until converted to paid Pro.',
  purchaseUrl: 'https://antigravity.google/pricing/',
  plans: [
    { name: 'Individual Free', badge: 'Free entry', price: '$0', unit: '/mo', features: ['App, IDE, CLI (agy) & IDE extensions', 'Gemini 4 Hydrogen + unlimited Tab autocomplete', 'Weekly refreshed baseline Agent quota', 'Optional Gemini key for local use, separately billed'], audience: 'Trying Antigravity & light coding' },
    { name: 'Google AI Pro', badge: 'Best $20 value', price: '$19.99', unit: '/mo', discount: '$199.99/year ($16.67/mo) · 5TB storage + YouTube Lite', features: ['5-hour quota refresh with higher weekly cap', 'Gemini 4 Neon, Carbon & Hydrogen unlocked', 'Claude Opus 5.5 & Sonnet 5.5 (paid non-trial)', 'Custom Orchestrator, /boost, /teamwork & Remote Control'], audience: 'Developers wanting Gemini 4 + Claude 5.5 in one plan', featured: true, recommended: true },
    { name: 'Google AI Ultra 5x', badge: '5× Pro', price: '$99.99', unit: '/mo', discount: 'Includes 20TB storage + YouTube Premium Family', features: ['5× Pro 5-hour and weekly quotas', 'Separate pools for Gemini and Claude models', 'AI Credit Overages toggleable', 'Full multi-agent /swarm & Remote Agents'], audience: 'Full-time agentic engineers' },
    { name: 'Google AI Ultra 20x', badge: '20× Pro', price: '$199.99', unit: '/mo', discount: 'Cut from $249.99 · 30TB + $100/mo Cloud credits', features: ['20× Pro highest quota tier', '$100/mo Google Cloud developer credits included', 'Pilot third-party agent access', 'Enterprise option: $30/seat or $0-seat PAYG'], audience: 'Heavy parallel multi-agent power users' },
  ],
  comparison: {
    title: 'Tier comparison',
    columns: ['Feature', 'Free ($0)', 'Pro ($19.99)', 'Ultra 5x ($99.99)', 'Ultra 20x ($199.99)'],
    featuredColumn: 2,
    rows: [
      ['Refresh cadence', 'Weekly', 'Every 5h + weekly cap', 'Every 5h (5× Pro)', 'Every 5h (20× Pro)'],
      ['Gemini 4 Neon / Carbon', 'No', 'Yes', 'Yes', 'Yes'],
      ['Claude Opus / Sonnet 5.5', 'No', 'Paid non-trial', 'Yes (separate pool)', 'Yes (separate pool)'],
      ['Custom Orchestrator', 'Fixed', 'Yes', 'Yes', 'Yes'],
      ['Extra Google perks', '—', '5TB + YT Lite', '20TB + YT Family', '30TB + $100 Cloud/mo'],
    ],
  },
  sections: [{
    title: 'Key policies & limits',
    highlights: [
      'Personal accounts can use a Gemini API key for local desktop conversations. Antigravity CLI (agy) also accepts a Gemini-compatible endpoint. Key-based usage is billed by the corresponding provider.',
      'Google Workspace accounts cannot attach personal Pro/Ultra subscriptions and should use Gemini Enterprise ($30/seat or $0-seat PAYG).',
      'Gemini 4 Argon retires from AI Studio on Dec 15, 2026 (auto-routing to Carbon) and is already Enterprise-only in Antigravity.',
    ],
  }],
  tools: ['Antigravity App', 'Antigravity IDE', 'Antigravity CLI (agy)', 'VS Code', 'JetBrains', 'Xcode', 'Zed', 'Python SDK'],
  faqs: [
    { question: 'Can I use a custom API endpoint in Antigravity CLI?', answer: 'Yes, if it implements the Gemini protocol. Set modelProvider to gemini, supply GEMINI_API_KEY and set GOOGLE_GEMINI_BASE_URL to the endpoint. An OpenAI-only or Anthropic-only service requires a different integration. See [Google’s CLI authentication guide](https://antigravity.google/docs/install/?tab=cli).' },
    { question: 'Does Google AI Plus ($4.99) upgrade Antigravity limits?', answer: 'No. Google’s documentation states Google AI Plus receives the same Antigravity tier as Individual Free (Hydrogen only, weekly refresh). Choose Google AI Pro ($19.99/mo) to unlock Neon, Carbon and Claude 5.5.' },
    { question: 'Why don’t I see Claude 5.5 on my Pro trial?', answer: 'Promotional or free Google AI Pro trials are limited to Hydrogen and lower caps; converting to paid Pro immediately unlocks Neon, Carbon and Claude Opus/Sonnet 5.5.' },
  ],
})

export const enPlansBySlug: Record<string, PlanPageData> = {
  claude,
  antigravity,
  glm,
  minimax,
  kimi,
  qwen,
  'opencode-go': opencodeGo,
}

export const enPlanSlugs = Object.keys(enPlansBySlug)

export function getEnPlan(slug: string) {
  return enPlansBySlug[slug]
}
