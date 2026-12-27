/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器及既有 TRAE 推荐入口
 * [OUTPUT]: 对外提供 TRAE 和 Kilo Code 中文指南
 * [POS]: data 的既有 Agent 指南，由 agents.ts 聚合导出并驱动 /agents/[slug] 与 /sitemap.xml
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

const TRAE_FISSION_URL = 'https://www.trae.cn/work-fission/VUPSYKYLX55Y?utm_source=copy_link&utm_medium=friends_invite'

export const traeTool = defineContentPage({
  slug: 'trae',
  accent: 'cyan',
  seo: {
    title: 'TRAE 智能体与定价全解 2026 - TraeCode/Work 融合，首月 ¥39 + 21 款模型 + 免费 BYOK',
    description: '字节跳动全新 TRAE 详解：TraeCode 与 TraeWork 融合为 Agent/IDE 双模式 + SOLO 端到端交付；国内 Lite 首月 ¥39（常规 ¥45）内置 GLM-5.4 / K3.1 Pro / Qwen4-Max 等 21 款模型，且支持自带 Coding Plan API 不扣积分。',
    canonical: 'https://codingplan.org/agents/trae',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '国产一体化 IDE · 字节跳动 TRAE',
    title: 'TRAE',
    highlight: 'Agent + IDE 双模式融合',
    description: '字节跳动已将原 TraeCode 与 TraeWork 正式融合为统一入口的新版 TRAE：内置 SOLO 自主交付、CUE 补全与 21 款国产最新旗舰模型（Day-0 追新 GLM-5.4 / Qwen4-Max / K3.1 Pro），更难得的是完整支持自定义 API / Coding Plan 且调用不扣 TRAE 积分！',
    stats: [
      { value: '¥39', label: '国内 Lite 首月' },
      { value: '21 款', label: '国内内置模型' },
      { value: '0 扣分', label: 'BYOK 不耗积分' },
    ],
  },
  sections: [
    {
      title: '国内版（trae.cn）与国际版（trae.ai）最新定价',
      description: '国内版采用 31 天统一积分周期（免费版注册赠 1,500 + 月赠 500 + 日签 100 积分）；国际版已取消早期 $3 Lite 档。',
      table: {
        columns: ['版本与档位', '连续包月 / 首月', '年付价', '额度与云端并发'],
        featuredColumn: 1,
        rows: [
          ['国内 免费版', '¥0', '—', '注册赠 1,500 + 月 500 + 每日签到 100 积分；可免费 BYOK'],
          ['国内 Lite', '¥45/月（首月 ¥39）', '¥490/年', '2,000 积分/月 · 2 个云端并行任务'],
          ['国内 Pro', '¥89/月（首月 ¥69）', '¥990/年', '4,000 积分/月 · 10 个云端并行任务'],
          ['国内 Pro+ / Ultra', '¥219 / ¥629 月', '¥2,390 / ¥6,990', '12,000 / 40,000 积分/月 · 10 / 20 云端并发 + 新模型优先'],
          ['国际 Pro / Pro+ / Ultra', '$20 / $60 / $200 月', '—', '$20 / $60 / $200 月用量 + 无限补全 + 10–20 云并发'],
        ],
        rowLinks: [TRAE_FISSION_URL, TRAE_FISSION_URL, TRAE_FISSION_URL, TRAE_FISSION_URL, 'https://www.trae.ai/pricing'],
      },
    },
    {
      title: '核心亮点与 Coding Plan 搭配玩法',
      cards: [
        { icon: '🚀', title: 'SOLO + 双模式无缝切换', description: '桌面客户端内一键切换 Agent 模式与 IDE 模式，内置 Plan / Spec / Goal 工作流、Skills / Hooks / 智能体审查与 Web/移动端同步。' },
        { icon: '🧩', title: '21 款模型 Day-0 追新', description: '国内版已内置 Seed-Evolving / 2.1-Pro、GLM-5.4/5.3、Qwen4-Max、Kimi-K3.1-Pro、DeepSeek-V4.1-Flash、MiniMax-M3.1-Flash、MiMo-V2.6 与 Step-5。' },
        { icon: '🔑', title: '完整 BYOK 不扣积分', description: '设置中预置主流 Coding Plan / Agent Plan 服务商入口，并支持完全自定义 OpenAI / Anthropic 端点与思考强度，用自有套餐额度不消耗 TRAE 积分。' },
        { icon: '💸', title: '会员专属模型补贴', description: '国内付费会员享 Seed-2.1-Turbo / Seed-Code 2.5 折与 GLM-5.3 / DeepSeek 专属补贴，增购积分 ¥50 / 1,000。' },
      ],
    },
  ],
  faqs: [
    { question: 'TRAE 免费版可以接自己的火山方舟或智谱套餐吗？', answer: '可以！TRAE 原生支持自定义模型与主流 Coding Plan 预设，且走自带 API Key 时完全不消耗 TRAE 平台积分，白嫖 IDE 体验加自有大额套餐非常香。' },
    { question: 'TraeWork 去哪了？', answer: '字节已将 TraeWork 与 TraeCode 正式合二为一为新版 TRAE，支持迁移旧数据并在同一客户端内按需切换 Agent 模式与 IDE 编程模式。' },
  ],
  cta: { title: '免费下载体验新版 TRAE', label: '前往 TRAE 官网领取邀请福利 →', href: TRAE_FISSION_URL },
  related: [
    { kind: '详情', title: '火山引擎方舟详解', description: '与 TRAE 同属字节生态，Agent Plan 首购 ¥9.9。', href: '/plans/volcengine' },
    { kind: '工具', title: 'Qoder 指南', description: '阿里系全场景 AI IDE 对比。', href: '/agents/qoder' },
    { kind: '工具', title: 'WorkBuddy / CodeBuddy', description: '腾讯系 AI 编程与办公智能体对比。', href: '/agents/workbuddy' },
  ],
})

export const kiloCodeTool = defineContentPage({
  slug: 'kilo-code',
  accent: 'purple',
  seo: {
    title: 'Kilo Code 指南 2026 - Roo Code 停服后最佳开源继承者，基于 OpenCode 重构',
    description: 'Kilo Code 编程智能体全解：承接 2026/05 Roo Code 停服归档后的最大开源分支，现核心已基于 OpenCode MIT 重构，支持 ~/.roo/ 无缝迁移，覆盖 VS Code/JetBrains/CLI/Cloud，全系国产 Coding Plan 零订阅 BYOK。',
    canonical: 'https://codingplan.org/agents/kilo-code',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '开源新王 · Roo Code 继承者',
    title: 'Kilo Code',
    highlight: '开源全端 BYOK 继承者',
    description: '原 Roo Code 已于 2026 年 5 月 15 日正式停服归档；Kilo Code 作为最大开源继承者，不仅完美兼容 ~/.roo/ 配置一键迁移，更已将核心架构基于 OpenCode（MIT）重构，覆盖 VS Code、JetBrains、CLI 与 Cloud 全端，零抽成支持全部国产 Coding Plan。',
    stats: [
      { value: 'MIT 开源', label: '零工具订阅费' },
      { value: '4 端覆盖', label: 'VS Code/JB/CLI/Cloud' },
      { value: '全兼容', label: '支持全部国产套餐' },
    ],
  },
  sections: [
    {
      title: '支持的国产与国际 Coding Plan（官方认证清单）',
      table: {
        columns: ['平台', '入门价', '接入方式'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', '工具清单官方支持，Anthropic/OpenAI 兼容'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39', '工具清单官方支持（Qwen4-Max + GLM-5.4）'],
          ['OpenCode Go', '$10/月（年付 $9）', '官方认证支持 Kilo Code CLI（同源 OpenCode 内核）'],
          ['小米 MiMo Token Plan', '¥39/月（无 5h 限）', '工具清单官方支持（V2.6-Pro/Flash）'],
          ['MiniMax M Plan', '¥49/月（M4 免 5h 限）', '兼容端点直连 M4 / M3.1 Flash'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '工具清单官方支持（GLM-5.4 + 4 类 MCP）'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/opencode-go', '/plans/xiaomi', '/plans/minimax', '/plans/zhipu'],
      },
    },
    {
      title: '从 Roo Code 迁移与核心特性',
      highlights: [
        'Roo Code 无缝迁移：直接将本地 ~/.roo/ 规则、模式与 MCP 配置复制至 ~/.kilocode/ 即可延续既有工作流',
        '内核升级：Kilo Code CLI 已基于 OpenCode MIT 代码库重构，同时保留 VS Code 与 JetBrains 原生图形插件体验',
        '多种付费自由选：完全自带 Coding Plan / API Key 零抽成（BYOK），或可选官方 Kilo Gateway（模型原价代理）与 Kilo Pass（$19–$199/月）',
      ],
    },
  ],
  faqs: [
    { question: 'Kilo Code 和 Cline、OpenCode 怎么选？', answer: '重度 VS Code / JetBrains 且习惯 Roo Code 多模式工作流选 Kilo Code；偏好极简终端 TUI 选 OpenCode；看重独立开源桌面端与 ClinePass（$9.99）选 Cline。三者都支持零抽成接入国产 Coding Plan。' },
    { question: 'Kilo Code 收费吗？', answer: '开源工具本体完全免费且支持 BYOK 自带任何国产套餐；仅在使用官方托管的 Kilo Gateway 或 Kilo Pass 套餐时才需向 Kilo 付费。' },
  ],
  related: [
    { kind: '归档', title: 'Roo Code 停服迁移说明', description: '查看 Roo Code 2026/5/15 停服详情。', href: '/agents/roo-code' },
    { kind: '工具', title: 'OpenCode 2.0 指南', description: '同源 MIT 内核终端 Agent 与 Go 订阅。', href: '/agents/opencode' },
    { kind: '工具', title: 'Cline 智能体指南', description: '另一大 VS Code / Desktop 开源 Agent。', href: '/agents/cline' },
  ],
})
