/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月 plans/plans-en 的最新口径
 * [OUTPUT]: 对外提供 /blogs/glm-vs-kimi 与 /en/blogs/claude-vs-glm 双语对比文章数据
 * [POS]: data 的商业调研意图承接页，承接「A vs B / A 和 B 哪个好」类查询
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const glmVsKimi = defineContentPage({
  slug: 'glm-vs-kimi',
  accent: 'blue',
  seo: {
    title: 'GLM vs Kimi Coding Plan 对比 2026 - GLM-5.4（包年 ¥82.6）vs Kimi K3.1 Pro（¥99 起）',
    description: '2026 年 12 月智谱 GLM Coding Plan 与 Kimi Code Plan 正面横评：GLM-5.4（1.5× 套餐用量，包年 ¥82.6 起）vs Kimi K3.1 Pro（Terminal-Bench 4.0 65.7%，Plus ¥99 起无周限额、Pro ¥199 解锁 1M），附人群选型结论。',
    canonical: 'https://codingplan.org/blogs/glm-vs-kimi',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '对比 · GLM-5.4 vs Kimi K3.1 Pro',
    title: '智谱 GLM vs Kimi',
    highlight: '2026 年底怎么选',
    description: '两家在 2026 Q4 均已完成大换代：智谱 11/23 推出 Loop Transformer 旗舰 GLM-5.4 并降系数送 1.5× 用量（包年 ¥82.6 起）；Kimi 切换新五档取消周限额并开源 2.8T 旗舰 K3.1 Pro（Plus ¥99 起含编程）。',
    stats: [
      { value: '¥82.6 vs ¥79', label: '包年折月编程起步' },
      { value: 'GLM-5.4 vs K3.1 Pro', label: 'Q4 新旗舰' },
      { value: '周积分 vs 无周限', label: '核心窗口差异' },
    ],
  },
  sections: [
    {
      title: '核心指标对比（2026 年 12 月核实）',
      description: '点击平台名查看完整档位细则与购买入口。',
      table: {
        columns: ['指标', '智谱 GLM Coding Plan', 'Kimi 新会员（Kimi Code）'],
        featuredColumn: 1,
        rows: [
          ['编程起步月费', 'Lite ¥118（包季 ¥94.4 / 包年 7 折 ¥82.6）', 'Plus ¥99（包年 8 折 ¥79）；Go ¥49 不含编程'],
          ['Q4 旗舰模型', 'GLM-5.4（11/23，Loop Transformer，1.5× 用量）', 'Kimi K3.1 Pro（10/23 开源，Terminal-Bench 4.0 65.7%）'],
          ['1M 上下文门槛', '全档直接开放（建议自动压缩设 512K）', 'K2.8 Preview 全档 1M；K3.1 Pro 需 Pro ¥199 起'],
          ['额度与限额规则', '5h（2K–28K）+ 7 天周积分（10K–140K），无月上限', '取消周限额；5h 滚动频限 + 月度共享池'],
          ['折扣与闲时福利', '非高峰（含周末全天）5 折；5.3-Flash 至 2027/1/31 5 折', '连包年 8 折（Ultra 省 ¥3,360）；无分时段折扣'],
          ['超限兜底方式', '10K/30K/70K 积分加油包（2 个月有效）', '¥25 起加油包，余额永不过期自动兜底'],
          ['配套工具与生态', '4 类内置 MCP + 开源 ZCode + 20+ 工具', 'Kimi Code CLI/Desktop/VS Code + Kimi Claw + 办公会员'],
        ],
        rowLinks: ['/plans/zhipu', '/plans/kimi'],
      },
    },
    {
      title: '按人群的明确结论',
      highlights: [
        '周末/夜间写码多 + 看重 MCP 工具链：选智谱 GLM（包年 7 折 ¥82.6 起 + 非高峰 5 折 + GLM-5.4 1.5× 用量，单位成本极低）',
        '讨厌每周额度封顶、习惯按月弹性分配：选 Kimi 新会员（取消周限额 + 永不过期加油包，月内突击更自由）',
        '重度终端排障 + 想要开源权重可对照：Kimi K3.1 Pro 在 Terminal-Bench 4.0 拿到 65.7% 且幻觉率仅 8.3%',
        '预算想压到最低、同时都想体验：OpenCode Go（$10/月）与火山方舟 Agent Plan（首两月 ¥9.9）两款旗舰同池都有',
      ],
    },
  ],
  faqs: [
    { question: '现在买 Kimi 还要买 ¥49 的 Go 档吗？', answer: '写代码不要买 Go。Kimi 9 月新会员体系明确 Go（¥49/月）不含 Kimi Code，编程必须从 Plus（¥99/月，包年 ¥79/月）起步，要 K3.1 Pro 1M 上下文与高速版需 Pro（¥199/月）。' },
    { question: 'GLM-5.4 和 Kimi K3.1 Pro 谁更适合当日常主力？', answer: '智谱套餐内 GLM-5.4 系数更省且含 4 类内置 MCP，全栈与泛 Coding（多模态/3D/脚本）很全面；Kimi K3.1 Pro 在命令行终端工程与低幻觉上口碑极佳，而且两者都兼容 Claude Code 与 Codex CLI，切配置只需改环境变量。' },
  ],
  related: [
    { kind: '模型', title: 'GLM-5.4 模型评测', description: '智谱 11/23 新旗舰全解。', href: '/models/glm-5.4' },
    { kind: '模型', title: 'Kimi K3.1 Pro 模型评测', description: 'Moonshot 2.8T 开源旗舰全解。', href: '/models/kimi-k3.1-pro' },
    { kind: '详情', title: '智谱 GLM Coding Plan', description: '包年 7 折与非高峰 5 折攻略。', href: '/plans/zhipu' },
    { kind: '详情', title: 'Kimi Code Plan 详解', description: '五档新会员与加油包说明。', href: '/plans/kimi' },
  ],
})

export const claudeVsGlm = defineContentPage({
  slug: 'claude-vs-glm',
  accent: 'red',
  seo: {
    title: 'Claude Code vs GLM Coding Plan (Dec 2026) - Ultra & Fable 5.2 vs GLM-5.4',
    description: 'Head-to-head comparison updated Dec 2026: Claude Pro ($20) / Max ($100) / Ultra ($200, no 5h cap) with Fable 5.2 & Opus 5.5 vs Z.ai GLM-5.4 ($18/mo, yearly $12.6, 1.5× quota & 50% off-peak).',
    canonical: 'https://codingplan.org/en/blogs/claude-vs-glm',
    locale: 'en',
    ogType: 'article',
  },
  hero: {
    badge: 'Comparison · Updated Dec 2026',
    title: 'Claude Code vs GLM',
    highlight: 'Coding Plan Compared',
    description: 'Both platforms shipped major Q4 2026 upgrades: Anthropic launched Fable 5.2 and renamed Max 20x to Ultra ($200, removing the 5-hour cap and adding $200/mo API credits), while Z.ai rolled out GLM-5.4 with 1.5× effective usage and 30% annual discounts.',
    stats: [
      { value: '$17 vs $12.6', label: 'Annual entry / mo' },
      { value: 'Fable 5.2 vs GLM-5.4', label: 'Q4 flagships' },
      { value: 'Ultra vs 50% off-peak', label: 'Key advantages' },
    ],
  },
  sections: [
    {
      title: 'Head-to-head (December 2026)',
      description: 'Click either provider for complete tier breakdowns.',
      table: {
        columns: ['Metric', 'Claude Code (Anthropic)', 'GLM Coding Plan (Z.ai)'],
        featuredColumn: 1,
        rows: [
          ['Entry tier', 'Pro $20/mo ($17 annual)', 'Lite $18/mo ($12.6 annual, -30%)'],
          ['Mid & top tiers', 'Max $100 / Ultra $200 (monthly only)', 'Pro $80 ($56 yr) / Max $168 ($117.6 yr)'],
          ['Q4 flagships', 'Fable 5.2 (49.1% FrontierCode 2.0) / Opus 5.5 / Sonnet 5.5', 'GLM-5.4 (Loop Transformer, 1.5× vs 5.3) / GLM-5.3 / 5.3-Flash'],
          ['5-hour cap', 'Removed on verified Ultra accounts (10× weekly)', '2K / 12K / 28K Credits per 5h + 10K / 60K / 140K weekly'],
          ['Extra value perks', 'Max/Ultra include $100/$200 monthly API Platform credits', '50% off-peak Credits (incl. full weekends) + 4 built-in MCP tools'],
          ['Open weights', 'Closed', 'GLM-5.3, GLM-5.3-Flash & ZCode are open source (5.4 planned)'],
          ['Third-party harness policy', 'Subscription OAuth banned outside official Claude clients', 'Open Anthropic/OpenAI endpoints work across 20+ tools'],
        ],
        rowLinks: ['/en/plans/claude', '/en/plans/glm'],
      },
    },
    {
      title: 'Clear recommendations',
      highlights: [
        'Maximum frontier quality & zero 5h interruption: Claude Ultra ($200/mo, especially if you also use the $200/mo API Platform credits)',
        'Best daily value per dollar: GLM Pro annual ($56/mo) or Lite annual ($12.6/mo) paired with off-peak 50% Credits and GLM-5.4',
        'Multi-harness flexibility (OpenCode, Kilo Code, Cline, TRAE): GLM works everywhere via standard API keys, whereas Claude subscription OAuth is restricted to official clients',
        'Hybrid setup: run Claude Code CLI with Anthropic Pro ($20) for peak tasks and swap ANTHROPIC_BASE_URL to GLM-5.4 or OpenCode Go ($10) for heavy off-peak grinding',
      ],
    },
  ],
  faqs: [
    { question: 'Is Claude Max 20x still available?', answer: 'Yes, it was renamed to Claude Ultra ($200/mo) on Oct 30, 2026 — verified accounts no longer have a 5-hour limit and now receive $200/mo in Claude Platform API credits.' },
    { question: 'Can I run GLM-5.4 inside Claude Code?', answer: 'Yes. Z.ai exposes Anthropic-compatible endpoints so you can point Claude Code CLI at GLM-5.4, GLM-5.3 or GLM-5.3-Flash (50% off through Jan 31, 2027).' },
  ],
  related: [
    { kind: 'Plan', title: 'Claude Code Plan Guide', description: 'Pro, Max and Ultra details.', href: '/en/plans/claude' },
    { kind: 'Plan', title: 'GLM Coding Plan Guide', description: 'GLM-5.4 and Credits rules.', href: '/en/plans/glm' },
    { kind: 'Hub', title: 'All International Plans', description: 'Compare all 6 platforms.', href: '/en#platforms' },
  ],
})
