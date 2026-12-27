/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月国际站官方核实优惠口径
 * [OUTPUT]: 对外提供 /en/deals 英文折扣与邀请优惠汇总页数据
 * [POS]: data 的英文高转化交易意图承接页，与中文 deals.ts 双向 hreflang 对称
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const enDealsPage = defineContentPage({
  slug: 'deals',
  accent: 'green',
  seo: {
    title: 'AI Coding Plan Deals & Discounts (Dec 2026) - OpenCode $9, GLM $12.6 & Claude API Credits',
    description: 'Verified December 2026 AI coding subscription deals: OpenCode Go $9/mo yearly (37 models), Z.ai GLM-5.4 30% off yearly ($12.6/mo) + 50% off-peak & 5.3-Flash 50% off until Jan 31, 2027, Kimi 20% off yearly ($15/mo), Antigravity Free/Pro $16.67 yearly, MiniMax 10-for-12 yearly, and Claude Max/Ultra API credits.',
    canonical: 'https://codingplan.org/en/deals',
    locale: 'en',
    ogType: 'article',
  },
  hero: {
    badge: 'VERIFIED DEALS · DECEMBER 2026',
    title: 'AI Coding Plan Deals',
    highlight: '& Annual Discounts',
    description: 'Expired Oct–Nov promos have been stripped out. Only active December 2026 annual discounts, off-peak multipliers, bundled API credits and direct referral perks remain — all verified against official billing pages.',
    stats: [
      { value: '$9/mo', label: 'OpenCode Go yearly' },
      { value: '-30%', label: 'Z.ai GLM annual' },
      { value: '2×', label: 'Off-peak multipliers' },
      { value: '+$200', label: 'Claude Ultra API perk' },
    ],
  },
  sections: [
    {
      title: 'Active December 2026 Discounts & Perks',
      description: 'Sorted from lowest effective monthly cost to highest. Click any platform name for complete tier rules and official sign-up links.',
      table: {
        columns: ['Platform', 'Active Offer (Verified Dec 2026)', 'Effective Entry', 'Terms & Expiration'],
        featuredColumn: 2,
        rows: [
          ['Google Antigravity', 'Free weekly tier ($0) + Google AI Pro yearly $199.99/yr (-17%) with 5TB storage; Ultra 20x bundles $100/mo Cloud credits', '$0 / $16.67/mo', 'Ongoing official Google AI bundle'],
          ['Alibaba Qwen Token Plan', 'New-user 50% off first month (Lite ¥19.5 / Essential ¥39.5); Pro cut to ¥312; overnight 0.4×–0.5×', '¥19.5 (~$2.7) 1st mo', '50% new-user promo ends 2027-01-01'],
          ['OpenCode Go', 'Prepay 3/6/12 months for up to 10% off ($108/yr = $9/mo) + 4 unlimited free fallback models across 37 live APIs', '$9/mo (yearly)', 'Ongoing prepay discount (old $5 1st mo ended)'],
          ['Z.ai GLM Coding Plan', '30% off annual ($12.6/$56/$117.6/mo) + 20% off quarterly + 50% off-peak Credits + GLM-5.3-Flash 50% off', '$12.6/mo (yearly)', 'GLM-5.3-Flash 50% off through 2027-01-31; GLM-5.4 gives 1.5× quota'],
          ['Kimi Code Global', '20% off annual billing (Plus $15/mo, Pro $31/mo, Max $79/mo, Ultra $159/mo) + non-expiring Extra Usage top-ups', '$15/mo (yearly)', 'No weekly cap; Pro+ unlocks K3.1 Pro 1M & Highspeed'],
          ['Claude Code (Anthropic)', 'Pro annual $200/yr ($17/mo, save $40); Max $100 & Ultra $200 bundle $100/$200 monthly Platform API credits', '$17/mo (Pro yearly)', 'API credits apply to Claude Developer Platform only'],
          ['MiniMax M Plan Global', 'Pay 10 months get 12 on annual plans (Go $220/yr = $18.3/mo) + 2× off-peak quota inside MiniMax Code (23:00–09:00 UTC+8)', '$18.3/mo (yearly)', 'M4 uses weekly cap only (no 5h cap); Scale removes 5h cap on all models'],
        ],
        rowLinks: ['/en/plans/antigravity', '/en/plans/qwen', '/en/plans/opencode-go', '/en/plans/glm', '/en/plans/kimi', '/en/plans/claude', '/en/plans/minimax'],
      },
    },
    {
      title: 'Best Saving Combinations for Dec 2026',
      headingLevel: 3,
      highlights: [
        'Best $9–$13 daily budget stack: OpenCode Go annual ($9/mo, 37 models) or Z.ai GLM Lite annual ($12.6/mo, GLM-5.4 1.5× quota + 50% off-peak weekends)',
        'Best ~$20 all-in-one stack: Google Antigravity Pro ($16.67/mo yearly) bundles Gemini 4 Neon/Carbon, Claude Opus/Sonnet 5.5 and 5TB cloud storage in one plan',
        'Heavy API + CLI double dip: If you already spend $100–$200/mo on Anthropic or OpenAI Platform APIs, Claude Max/Ultra and ChatGPT Pro ($100/$200/$500) effectively rebate 100% of the subscription in monthly API credits',
        'Zero-downtime hybrid setup: Pair Claude Pro ($20) or Antigravity Pro ($19.99) for frontier reviews with Z.ai GLM or MiniMax M4 (no 5h cap) for marathon refactoring',
      ],
    },
    {
      title: 'Expired Promos to Avoid',
      warning: 'These widely shared discounts have already ended as of December 2026 — ignore outdated referral threads quoting them.',
      highlights: [
        'OpenCode Go "$5 first month" and "$5 mutual referral bonus" have been retired; Go is now $10/mo ($9/mo yearly)',
        'MiniMax October launch 50% first-month discount and August 10% invite coupon have ended; annual 10-for-12 and 2× off-peak are the active perks',
        'Z.ai ZCode-exclusive 1.5× promotion ended and was superseded globally by GLM-5.4’s permanent 2/3 Credits coefficient across all harnesses',
        'Alibaba Cloud Qwen4-Max-Preview 80%-off preview pricing ended Nov 25 when Qwen4-Max reached GA standard rates',
      ],
    },
  ],
  faqs: [
    { question: 'What is the cheapest multi-model coding plan right now?', answer: 'OpenCode Go at $10/mo ($9/mo billed annually) includes 37 live models (GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4 Max, DeepSeek V4.1, Step-5) plus 4 unlimited free fallback models. If you want a free tier first, Google Antigravity Free includes Gemini 4 Hydrogen and unlimited Tab completion.' },
    { question: 'Do referral links on CodingPlan.org cost extra?', answer: 'Never. Every link points directly to the provider’s official checkout page at the exact official price. Some links carry affiliate parameters (such as Z.ai, OpenCode Go and Kimi Global) that help fund ongoing benchmark and pricing tracking.' },
    { question: 'Should I lock in an annual plan immediately?', answer: 'Most providers do not refund activated subscriptions, and Q4 2026 saw major price cuts and tier restructures (Claude Max→Ultra, Alibaba Pro cut from ¥499 to ¥312). Test one monthly cycle to verify 5-hour/weekly quota burn before committing to annual billing.' },
  ],
  cta: { title: 'Lock in the lowest multi-model or 30%-off annual deal', label: 'Explore Z.ai GLM Coding Plan (-30% Annual) →', href: 'https://z.ai/subscribe?ic=Q2I4GGSKVU' },
  related: [
    { kind: 'Ranking', title: 'AI Coding Plan Leaderboard (Dec 2026)', description: 'Full side-by-side price, quota and flagship ranking.', href: '/en/leaderboard' },
    { kind: 'Comparison', title: 'Claude Code vs GLM Coding Plan', description: 'Ultra & Fable 5.2 vs Z.ai GLM-5.4 head to head.', href: '/en/blogs/claude-vs-glm' },
    { kind: 'Models', title: '8 Flagship Coding Models Reviewed', description: 'Fable 5.2, GPT-6.2, Gemini 4 Neon, GLM-5.4 & M4.', href: '/en/models' },
  ],
})
