/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 agents-new 的 6 款新增智能体数据
 * [OUTPUT]: 对外提供全站 12 个 AI 编程智能体页数据、agentSlugs、agentsBySlug 与 getAgent 查询函数
 * [POS]: data 的工具意图承接层与统一聚合入口，承接「智能体名 + 价格/配置/coding plan」查询并导向平台详情
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData } from '../types'
import { newAgentsBySlug } from './agents-new'
import { defineContentPage } from './content-page'

export const claudeCodeTool = defineContentPage({
  slug: 'claude-code',
  accent: 'red',
  seo: {
    title: 'Claude Code 用哪个 Coding Plan？2026 Ultra 订阅、Agent Teams 与国内套餐全解',
    description: 'Claude Code（v2.1.341+）最新全解：官方订阅 Pro $20 / Max $100 / Ultra $200（取消 5h 限额）+ Fable 5.2 / Opus 5.5，支持 Desktop、Cloud Sessions、Agent Teams、Plugins 与 Mods；同时支持 8+ 国内 Coding Plan（GLM-5.4 / MiniMax M4 / K3.1 Pro / Qwen4-Max）兼容端点接入。',
    canonical: 'https://codingplan.org/agents/claude-code',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '终端/桌面/云端 · Claude Code',
    title: 'Claude Code',
    highlight: '用哪个 Coding Plan？',
    description: 'Anthropic 官方编程智能体已演进为 CLI（v2.1.341+）+ Desktop + IDE + Cloud Sessions 全形态，支持 Subagents、Agent Teams、Mods 钩子与本地 Computer Use。既可用官方 Pro/Max/Ultra，也可通过环境变量无缝接入 8+ 国产 Coding Plan。',
    stats: [
      { value: '$20 / $200', label: 'Pro / Ultra（免 5h 限）' },
      { value: '8+', label: '可接国内套餐' },
      { value: 'v2.1.341+', label: '支持 Fable 5.2' },
    ],
  },
  sections: [
    {
      title: '2026 年底新特性与两种用法',
      cards: [
        { icon: '🌍', title: '官方订阅（Pro / Max / Ultra）', description: 'Pro $20（年付 $17）含 Opus/Sonnet/Haiku 5.5（Fable 5.2 需按量 Usage Credits）；Max $100（5× + $100 API）；Ultra $200（已验证免 5h 限 + 10× 周 + $200 API）。' },
        { icon: '🇨🇳', title: '国内 Coding Plan 兼容端点', description: '通过 ~/.claude/settings.json 设置 ANTHROPIC_BASE_URL 与 AUTH_TOKEN，无缝跑 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4-Max、DeepSeek V4.1 与 OpenCode Go。' },
        { icon: '🐝', title: 'Subagents & Agent Teams', description: '支持 .claude/agents/ 独立子代理与实验性 Agent Teams（1 个 Lead 协调多独立会话双向通信）；11/30 起 Skills/Connectors/Plugins 统一归口为 Plugins。' },
        { icon: '☁️', title: 'Desktop / Cloud / Mods / Computer Use', description: '支持桌面端与手机远程控制（Remote Control）、云端续跑（Cloud Sessions）、TypeScript Mods 钩子、无人值守权限策略与本地 Computer Use。' },
      ],
    },
    {
      title: '支持 Claude Code 的国内与国际聚合套餐（2026 年 12 月）',
      description: '数据取自各平台官网最新清单，点击平台名查看完整细则。',
      table: {
        columns: ['平台', '入门价', '核心旗舰模型', '额度口径'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', 'GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）', '20K–500K AFP/月 + 6 大 Harness'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39', 'Qwen4-Max / GLM-5.4 / DS V4.1', '20K–200K Credits/月'],
          ['小米 MiMo Token Plan', '¥39/月（年付 ¥34）', 'MiMo-V2.6-Pro（MIT 开源 1T）', '41–820 亿/月 · 无 5h/周限额'],
          ['MiniMax M Plan', '¥49/月（年付 ¥490）', 'MiniMax M4 / M3.1 Flash', 'M4 免 5h 限 · Scale 全免 5h 限'],
          ['OpenCode Go', '$10/月（年付 $9）', '37 款（GLM-5.4/M4/K3.1 Pro/Qwen4）', '共享池 $15–$400/模型 + 4 免费'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', 'GLM-5.4（1.5× 用量）/ 5.3-Flash', '2K–28K/5h · 10K–140K/周'],
          ['Kimi 新会员（Plus 起）', '¥99/月（年付 ¥79）', 'Kimi K3.1 Pro / K2.8 Preview', '5h 滚动 + 月共享池（无周限额）'],
          ['白云智算（按量 API）', '¥0 月费（领 ¥450 券）', '多厂商聚合 API', '按 token 后付费'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/zhipu', '/plans/kimi', '/plans/baiyunzhisuan'],
      },
    },
    {
      title: '合规与选型提醒',
      warning: 'Anthropic 明确禁止第三方 Harness（如 OpenCode、OpenClaw 等）冒充或复用 Claude 订阅 OAuth 凭证；但使用官方 Claude Code 客户端接国产兼容 API 端点完全合规，只是 Computer Use / Chrome 联动等官方特性在第三方端点下不可用。',
      highlights: [
        '使用官方 Fable 5.2 请先将 Claude Code CLI 升级至 v2.1.321+',
        '低预算跑国产旗舰：火山方舟 Agent Plan Small 首两月 ¥9.9 或百炼 Lite 首月 ¥19.5',
        '免 5 小时限额连续冲刺：官方选 Claude Ultra ($200)，国产选小米 MiMo（¥39 起）或 MiniMax M4（¥49 起）',
      ],
    },
  ],
  faqs: [
    { question: 'Claude Code 接国产套餐稳定吗？支持哪些配置？', answer: '非常成熟。智谱、Kimi、MiniMax、火山方舟、百炼、小米、OpenCode Go 均提供原生 Anthropic Messages 兼容端点，配置 ANTHROPIC_BASE_URL 与 AUTH_TOKEN 后即可正常使用代码编辑、终端执行、MCP 与 Subagents。' },
    { question: 'Claude Code 和 Cowork 是什么关系？', answer: 'Cowork 面向通用办公与桌面任务（2026/12 起 Team 版支持 Chat 与 Cowork 统一体验），Claude Code 聚焦专业软件工程；两者共享底层账号额度、Plugins 与 Skills。' },
  ],
  related: [
    { kind: '模型', title: 'Claude Fable 5.2 & Opus 5.5', description: '最新模型与 Ultra 订阅权益全解。', href: '/models/claude-fable-5.2' },
    { kind: '教程', title: 'Claude Code 配置智谱 GLM', description: '五分钟接入 GLM-5.4 教程。', href: '/blogs/claude-code-with-glm' },
    { kind: '教程', title: 'Claude Code 接入火山方舟', description: '多模型与 Agent Plan 接入指南。', href: '/blogs/claude-code-with-volcengine' },
  ],
})

export const codexTool = defineContentPage({
  slug: 'codex',
  accent: 'green',
  seo: {
    title: 'OpenAI Codex 指南 2026 - GPT-6.2 Astra/Sol、Pro 翻倍与 Responses 自定义接入',
    description: 'OpenAI Codex 全形态解析（CLI v0.166.0+ / Desktop / IDE / Cloud + 免费 Auto-review）：ChatGPT Plus $20 起用 GPT-6.2 Astra & Sol，10/29 起 Pro $100/$200/$500 用量翻倍；附 wire_api="responses" 直连 Kimi / 智谱 / OpenCode Go 实测。',
    canonical: 'https://codingplan.org/agents/codex',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: 'OpenAI 全矩阵 · Codex',
    title: 'OpenAI Codex',
    highlight: 'GPT-6.2 与自定义 Provider 全解',
    description: 'Codex 已形成开源 Rust CLI（13 万+ Stars）+ 全平台 Desktop App（支持实时语音与免费 Auto-review）+ IDE 插件 + Cloud 托管云端任务矩阵。CLI 升至 v0.166.0+ 即可用上 GPT-6.2 Astra & Sol。',
    stats: [
      { value: '$20 / $100+', label: 'Plus / Pro 翻倍' },
      { value: 'GPT-6.2', label: 'Astra & Sol 主力' },
      { value: 'Responses', label: '自定义唯一协议' },
    ],
  },
  sections: [
    {
      title: '官方订阅与兼容 Responses 协议的套餐清单',
      description: 'Codex 已弃用旧 chat/completions，自定义 ~/.codex/config.toml 仅支持 wire_api = "responses" 协议。',
      table: {
        columns: ['平台', '入门价', 'Codex 接入与兼容说明'],
        featuredColumn: 1,
        rows: [
          ['ChatGPT Plus / Pro（官方）', '$20 / $100–$500', '全端支持 GPT-6.2 Astra/Sol；Pro 10/29 翻倍且无 5h 限；Go $8 仅限桌面端 GPT-6 Luna'],
          ['OpenCode Go', '$10/月（年付 $9）', '官方认证直连，/inference/go/openai/v1 自动转换 Responses 协议，畅用 37 款模型'],
          ['Kimi 新会员（Plus 起）', '¥99/月 / $19', '原生支持 Responses 协议直连 K3.1 Pro 与 K2.8 Preview'],
          ['智谱 GLM / Z.ai', '¥118 / $18', '原生支持 Responses 协议直连 GLM-5.4 / 5.3'],
          ['火山方舟 / 百炼 / 小米 / MiniMax', '¥9.9–¥49 起', '官方工具清单含 Codex CLI；仅提供 chat/completions 的接口需经 LiteLLM 等本地桥接'],
        ],
        rowLinks: ['/models/gpt-6.2', '/plans/opencode-go', '/plans/kimi', '/plans/zhipu', '/plans/volcengine'],
      },
    },
    {
      title: 'Codex 核心特性与配置要点',
      cards: [
        { icon: '🖥️', title: 'Desktop + 语音 + Auto-review', description: '覆盖 macOS / Windows / Linux 桌面端，支持多 Agent 并行、ChatGPT Voice 实时语音驱动，以及免费不占额度的独立安全审查器 Auto-review。' },
        { icon: '⚡', title: 'Ultrafast 4.5× 极速权限', description: 'Pro $200 解锁 GPT-6.2 Sol Ultrafast，Pro $500 全解锁 Astra & Sol Ultrafast；Pro 三档均赠等额 $100/$200/$500 月度 API 平台额度。' },
        { icon: '🔧', title: '用户级 config.toml 配置', description: '自定义 Provider 须写入用户级 ~/.codex/config.toml（项目级不生效）并指定 wire_api = "responses"；Desktop 端切自定义源可能覆盖原生模型菜单。' },
      ],
    },
  ],
  faqs: [
    { question: '为什么我把国产 API 填进 Codex CLI 报错？', answer: '大概率是因为协议不匹配：新版 Codex 已弃用 chat/completions，只认 wire_api = "responses"。建议优先选原生支持 Responses 的 OpenCode Go、Kimi、智谱或 DeepSeek 官方接口，或通过 LiteLLM 做本地协议转换。' },
    { question: 'ChatGPT Go ($8/月) 适合跑 Codex 吗？', answer: '仅限轻量尝鲜：Go 档只在桌面端逐步开放 GPT-6 Luna 且额度很小；要完整使用 CLI/IDE/Cloud 与 GPT-6.2 Astra/Sol 至少需要 Plus（$20/月）。' },
  ],
  related: [
    { kind: '模型', title: 'GPT-6.2 Astra & Sol 评测', description: 'Pro 100/200/500 翻倍与 Ultrafast 细则。', href: '/models/gpt-6.2' },
    { kind: '详情', title: 'OpenCode Go 详解', description: '免代理自动转 Responses 协议的多模型订阅。', href: '/plans/opencode-go' },
    { kind: '工具', title: 'GitHub Copilot 指南', description: '付费版已直接内置 Codex 代理。', href: '/agents/github-copilot' },
  ],
})

export const opencodeTool = defineContentPage({
  slug: 'opencode',
  accent: 'slate',
  seo: {
    title: 'OpenCode 2.0 详解 2026 - 23 万星开源 Agent + Go / Plus / Teams 37 款模型',
    description: 'OpenCode 2.0（v2.4.5，23 万+ Stars MIT 开源）全解：CLI/Desktop/Web/Mobile 全形态、新插件/权限/企业策略架构，支持零抽成 BYOK 或订阅 OpenCode Go（$10/$40/$20）畅用 GLM-5.4 / MiniMax M4 / K3.1 Pro 等 37 款模型。',
    canonical: 'https://codingplan.org/agents/opencode',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '开源终端顶流 · OpenCode 2.0',
    title: 'OpenCode 2.0',
    highlight: '23 万星中立编程智能体',
    description: '由 Anomaly 维护的 MIT 开源编程智能体（GitHub 23.1 万+ Stars），已于 2026/09 进化至 2.0 架构（当前 v2.4.5），覆盖 CLI、Desktop、Web 与移动端，零锁定接入任意国产套餐或官方 37 款模型的 OpenCode Go 订阅。',
    stats: [
      { value: '23 万+', label: 'GitHub Stars' },
      { value: '$10 / $40', label: 'Go / Go Plus' },
      { value: '37 款', label: 'Go 实时模型数' },
    ],
  },
  sections: [
    {
      title: 'v2 架构亮点与使用方式',
      cards: [
        { icon: '🏗️', title: 'OpenCode 2.0 全新架构', description: '统一 cli.json 配置、全新插件与 Server API、有序 permissions 权限数组、model#variant 思考变体参数与企业 SSO/SCIM/预算策略；Kilo Code CLI 也已基于其 MIT 内核重构。' },
        { icon: '🚀', title: 'OpenCode Go / Plus / Teams', description: 'Go $10（年付 $9）、Go Plus $40（年付 $36）、Go Teams $20/成员/月，一站覆盖 GLM-5.4、MiniMax M4、K3.1 Pro、Qwen4 Max、DeepSeek V4.1、Step-5 等 37 款模型 + 4 款免费兜底。' },
        { icon: '🔑', title: '中立 BYOK + 订阅接管', description: '零抽成接入全部国产 Coding Plan 与按量 API，并支持接入 ChatGPT Plus/Pro 与 GitHub Copilot 订阅（注：Anthropic 官方订阅 OAuth 已因 ToS 移除）。' },
        { icon: '📱', title: '跨端与移动端续跑', description: '提供原生 macOS/Win/Linux 桌面端、opencode pair Web 配对、官方 Mobile App 及开源社区移动客户端 kkcode.app。' },
      ],
    },
    {
      title: '最适合搭配 OpenCode 的套餐',
      table: {
        columns: ['平台', '入门价', '接入亮点'],
        featuredColumn: 1,
        rows: [
          ['OpenCode Go（官方）', '$10/月（年付 $9）', '/connect 一键开箱，GLM-5.3 月额高达 $200、DS V4.1 达 $100'],
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', '工具清单官方支持，15+ 模型 + DS V4.1 3 折'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39', '工具清单官方支持，Qwen4-Max + GLM-5.4'],
          ['小米 MiMo Token Plan', '¥39/月（无 5h 限）', '工具清单官方支持，MIT 开源 V2.6 全系'],
          ['MiniMax M Plan', '¥49/月', '工具清单官方支持，M4 免 5 小时限额'],
          ['智谱 GLM / Kimi', '¥82.6 / ¥79 包年折月起', '原生兼容端点直连 GLM-5.4 / K3.1 Pro'],
        ],
        rowLinks: ['/plans/opencode-go', '/plans/volcengine', '/plans/aliyun', '/plans/xiaomi', '/plans/minimax', '/plans/zhipu'],
      },
    },
  ],
  faqs: [
    { question: '不买 OpenCode Go 能用 OpenCode 2.0 吗？', answer: '完全可以。OpenCode 2.0 本体 MIT 开源免费，自带 13 款限免模型（仅限 OpenCode 客户端内使用）且可零抽成接入任意国产 Coding Plan 或 API Key。' },
    { question: 'OpenCode 还能直接登录 Claude Pro/Max 订阅吗？', answer: '不能。Anthropic 自 2026/04 起禁止第三方 Harness 复用 Claude 订阅 OAuth，OpenCode 已移除该接入方式，但仍可通过标准 Anthropic API Key 或国产兼容端点使用。' },
  ],
  related: [
    { kind: '详情', title: 'OpenCode Go 三档详解', description: 'Go / Plus / Teams 与 37 款模型配额明细。', href: '/plans/opencode-go' },
    { kind: '工具', title: 'Kilo Code 指南', description: '基于 OpenCode 内核重构的 IDE+CLI 分支。', href: '/agents/kilo-code' },
    { kind: '榜单', title: '性价比排行榜', description: '对比 OpenCode Go 与各国产套餐。', href: '/leaderboard' },
  ],
})

export const cursorTool = defineContentPage({
  slug: 'cursor',
  accent: 'blue',
  seo: {
    title: 'Cursor 新版 X Subscription 定价与 BYOK 限制全解 2026 - 旧 Pro $20 已停售',
    description: 'Cursor 2026/10/12 重大改版核实：并入 The X Subscription（Free / Plus $8 / Premium $30 / Super $100 / Ultra $200），旧 Pro $20 归存量；周额度仅覆 Grok & Composer 2.5，用 Claude/GPT 另按 API 计费，BYOK 需 Premium 起。',
    canonical: 'https://codingplan.org/agents/cursor',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '10/12 重大改版 · Cursor（X Subscription）',
    title: 'Cursor',
    highlight: '新版 X Subscription 避坑与 BYOK 指南',
    description: '2026 年 10 月 12 日 Cursor 正式切换为 The X Subscription（合并 Cursor + Grok + X Premium），旧版 Pro $20 停止新购！最关键的变化：新版周额度仅限 Grok 与自研 Composer 2.5，调用 Claude / GPT / Gemini 从第 1 次起就必须另按 API 扣费。',
    stats: [
      { value: '$8 / $30', label: 'Plus / Premium 月价' },
      { value: 'Composer 2.5', label: '自研 Agent 模型' },
      { value: 'Premium 起', label: '解锁 BYOK & 云代理' },
    ],
  },
  sections: [
    {
      title: 'The X Subscription 个人五档全览（旧 Pro $20 已归 Legacy）',
      warning: '重大计费变化：新版 X Subscription 套餐周池仅覆盖 Grok（4.7/4.6/4.5）与 Composer 2.5；使用 Claude 5.5 / GPT-6.2 / Gemini 4 等第三方模型完全不走套餐额度，从第 1 次请求起即按 API 原价从预付余额另扣！',
      table: {
        columns: ['档位', '月付 / 年付', '周池倍率', '模型、Cloud Agents 与 BYOK 权限'],
        featuredColumn: 1,
        rows: [
          ['Free', '$0', '极有限', '有限体验，不含第三方模型'],
          ['Plus', '$8/月（$80/年）', '1× 基准', '仅限 Grok 与 Composer 2.5（固定 Medium、无 Fast）；不支持 Auto、Cloud Agents、Bugbot 与 BYOK'],
          ['Premium', '$30/月（$300/年）', '4× Plus', '解锁 Cloud Agents & Automations、Bugbot、Origin、BYOK，以及预付余额调用第三方模型'],
          ['Super', '$100/月（$1,000/年）', '15× Plus', '高峰期优先访问 + 全套 Cloud Agents 与 Grok 权益'],
          ['Ultra', '$200/月（$2,000/年）', '50× Plus', '最高周额度 + 新模型/产品最早体验（旧 Pro $20 仅存量保留）'],
        ],
        rowLinks: ['https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing', 'https://cursor.com/en-US/pricing'],
      },
    },
    {
      title: '自研模型 Composer 2.5 与 BYOK 接入国产套餐的真实限制',
      cards: [
        { icon: '🎼', title: 'Composer 2.5 自研主力', description: '基于 Kimi K2.5 持续预训练 + 海量 Cursor 真实会话 RL 打造，主打长程 Agent 性价比（超额参考价 Standard $0.5/$2.5，默认 Fast $3/$15）。' },
        { icon: '☁️', title: 'Cloud Agents 无额外 VM 费', description: '原 Background Agents 更名 Cloud Agents & Automations（Premium $30+ 可用），支持多端与 API 触发，不收额外算力费、仅按模型扣费。' },
        { icon: '🚧', title: 'BYOK 三大限制须知', description: '① Plus $8 禁止 BYOK；② 自定义端点经 Cursor 服务端中转且无固定出口 IP（企业防火墙易 403）；③ Teams/Enterprise 下 BYOK 仍可能被叠加 Cursor Token Rate，且 Cloud Agents 往往扣按需余额。' },
      ],
    },
    {
      title: '想要低成本配国产 Coding Plan？对比替代方案',
      highlights: [
        '如果你已经持有 Cursor Premium ($30+)：可配火山方舟、智谱 GLM、百炼、MiniMax 或 OpenCode Go 的兼容端点作为本地对话池',
        '如果你只是想零抽成把国产套餐塞进 IDE：新版 TRAE（免费版即支持完整 BYOK 且不扣积分）、Qoder（免费 BYOK）、Cline 与 Kilo Code 比 Cursor $30 起步门槛划算得多',
        '如果你想要统一订阅含 Claude 5.5 + Gemini 4：Google Antigravity Pro（$19.99）或 GitHub Copilot Pro+（$39）在第三方旗舰模型上比 Cursor 新版友好得多',
      ],
    },
  ],
  faqs: [
    { question: 'Cursor 还有 $20 的 Pro 套餐吗？', answer: '新用户已无法购买。2026/10/12 起 Cursor 切换为 The X Subscription（Plus $8 / Premium $30 / Super $100 / Ultra $200），老 Pro $20 用户转为 Legacy 存量保留。' },
    { question: '买 Cursor Plus ($8) 能填国产 API Key 吗？', answer: '不能。官方明确 Plus ($8) 禁用 BYOK、Auto 与 Cloud Agents，只能使用内置的 Grok 与 Composer 2.5；要自带 API Key 至少需要 Premium ($30/月)。' },
  ],
  related: [
    { kind: '工具', title: 'TRAE 智能体指南', description: '免费版即享零扣分 BYOK 的 AI IDE 替代。', href: '/agents/trae' },
    { kind: '工具', title: 'Google Antigravity 指南', description: '$19.99 直接包含 Gemini 4 + Claude 5.5。', href: '/agents/antigravity' },
    { kind: '工具', title: 'Kilo Code 指南', description: 'VS Code / JetBrains 开源免费 BYOK 插件。', href: '/agents/kilo-code' },
  ],
})

export const clineTool = defineContentPage({
  slug: 'cline',
  accent: 'orange',
  seo: {
    title: 'Cline 智能体详解 2026 - VS Code/Desktop/Cloud 全端 + ClinePass $9.99 + 国产套餐',
    description: '开源编程智能体 Cline（v4.1.28）最新全解：已进化为 VS Code/JetBrains/CLI/Desktop/Cloud/Kanban 全端平台，集成 Plugins Hub 与 $9.99 ClinePass，零抽成支持 GLM-5.4、MiniMax M4、Kimi K3.1 Pro 与 DeepSeek V4.1。',
    canonical: 'https://codingplan.org/agents/cline',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '全端开源 Agent · Cline v4',
    title: 'Cline',
    highlight: 'IDE / Desktop / Cloud 全栈开源',
    description: '从经典 VS Code 插件全面进化为多端开源平台：覆盖 VS Code & JetBrains（v4.1.28）、无头 CLI、开源 Desktop 桌面端、Cline Cloud 并行沙箱与多 Agent Kanban 看板，零订阅 BYOK 全系国产套餐或选用 $9.99/月 ClinePass。',
    stats: [
      { value: '全端免费', label: 'IDE/CLI/Desktop' },
      { value: '$9.99/月', label: '可选 ClinePass' },
      { value: '10 并行', label: 'Cline Cloud 沙箱' },
    ],
  },
  sections: [
    {
      title: '2026 下半年核心进化',
      cards: [
        { icon: '🖥️', title: 'Cline Desktop & CLI & Cloud', description: '新增面向开源权重模型的 Cline Desktop（支持从 Claude Code & Codex 导入会话、定时任务与语音）；Cline Cloud 支持浏览器内最多 10 个并发任务自动提 PR；Kanban 提供多 Agent 看板。' },
        { icon: '🧩', title: 'Plugins Hub & MCP 大结果缓存', description: '统一自动发现 ~/.agents/plugins/* 规范插件，内置 MCP 自动托管；超大工具输出改为按需缓存分页恢复（cline://cache/...），大幅节省上下文额度。' },
        { icon: '💳', title: 'ClinePass $9.99 与实时模型目录', description: '推出可选低价开源订阅 ClinePass（$9.99/月，2–5× 用量）；Live Catalog 实时收录 Kimi K3.1 Pro、DeepSeek V4.1 Flash（1M）、GLM-5.3/5.4 与 MiniMax M3.1/M4。' },
      ],
    },
    {
      title: '官方列明支持 Cline 的 Coding Plan',
      table: {
        columns: ['平台', '入门价', '接入方式'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', 'OpenAI / Anthropic 兼容端点'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39', '工具清单官方支持（Qwen4-Max + GLM-5.4）'],
          ['小米 MiMo Token Plan', '¥39/月（无 5h 限）', '工具清单官方支持（V2.6 全系）'],
          ['MiniMax M Plan', '¥49/月（M4 免 5h 限）', '工具清单官方支持（M4 + M3.1 Flash）'],
          ['OpenCode Go', '$10/月（年付 $9）', '兼容端点直连 37 款模型'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '工具清单官方支持（GLM-5.4 + MCP）'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/zhipu'],
      },
    },
  ],
  faqs: [
    { question: 'Cline 和已停服的 Roo Code 怎么选？', answer: 'Roo Code 已于 2026/05/15 正式停服归档；留在开源插件生态可在持续高频迭代的 Cline（已进化为 IDE+Desktop+Cloud 全端）与承接 Roo 配置的 Kilo Code 之间二选一。' },
    { question: 'Cline Desktop 支持接国产 Coding Plan 吗？', answer: '支持。通过 OpenAI Compatible 或 Anthropic Provider 填入国产套餐端点与 Key，即可在桌面端使用 GLM-5.4、MiniMax M4、Kimi K3.1 Pro 与 DeepSeek V4.1。' },
  ],
  related: [
    { kind: '工具', title: 'Kilo Code 指南', description: '同生态另一大开源 Agent。', href: '/agents/kilo-code' },
    { kind: '工具', title: 'OpenCode 2.0 指南', description: '偏好终端 TUI 看这篇。', href: '/agents/opencode' },
    { kind: '详情', title: '火山引擎方舟详解', description: '低价多模型底座搭配 Cline。', href: '/plans/volcengine' },
  ],
})

export const rooCodeTool = defineContentPage({
  slug: 'roo-code',
  accent: 'slate',
  seo: {
    title: 'Roo Code 已停服归档（2026-05-15）- 迁移至 Kilo Code / Cline 完整指南',
    description: '重要状态更新：Roo Code VS Code 扩展仓库、Roo Code Cloud 与 Router 已于 2026 年 5 月 15 日正式停服归档，原团队转向 Roomote 云端 Agent。本页提供 ~/.roo/ 迁移至 Kilo Code 与 Cline 的无缝替代方案。',
    canonical: 'https://codingplan.org/agents/roo-code',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '已停服归档（2026-05-15）· Roo Code',
    title: 'Roo Code',
    highlight: '已停止维护 · 迁移替代指南',
    description: '官方已于 2026 年 5 月 15 日正式关停 Roo Code 全线产品：VS Code 扩展仓库归档只读、Roo Code Cloud 停服、Router 退还余额，团队转向云端 Agent 产品 Roomote。建议立即迁移至 Kilo Code 或 Cline。',
    stats: [
      { value: '2026-05-15', label: '官方停服日' },
      { value: 'Kilo Code', label: '推荐直接迁移' },
      { value: '~/.kilocode/', label: '配置平滑路径' },
    ],
  },
  sections: [
    {
      title: '官方停服说明与替代方案对比',
      warning: '请勿继续在新环境中安装已归档的 Roo Code 扩展，其不再获得安全更新与 2026 Q4 新模型（GLM-5.4 / MiniMax M4 / K3.1 Pro）适配。',
      table: {
        columns: ['推荐替代工具', '迁移成本', '核心优势'],
        featuredColumn: 0,
        rows: [
          ['Kilo Code（首选继承者）', '极低（~/.roo/ 直迁 ~/.kilocode/）', '原 Roo 社区最大开源分支，核心已基于 OpenCode MIT 重构，支持全端与全系国产套餐'],
          ['Cline（同源鼻祖）', '低', '已进化为 VS Code/JetBrains/CLI/Desktop/Cloud 全端平台，内置 Plugins Hub 与 ClinePass'],
          ['OpenCode 2.0', '中等（终端优先）', '23 万+ Stars 开源顶流，配 Go 订阅 $10 畅用 37 款最新模型'],
        ],
        rowLinks: ['/agents/kilo-code', '/agents/cline', '/agents/opencode'],
      },
    },
    {
      title: '三步无痛迁移至 Kilo Code',
      highlights: [
        '在 VS Code / JetBrains 市场卸载旧版 Roo Code，安装官方开源的 Kilo Code 插件（或安装 Kilo Code CLI）',
        '将原有的自定义模式、Rules 与 MCP 配置从 ~/.roo/ 复制迁移到 ~/.kilocode/ 目录',
        '重新验证既有国产 Coding Plan（Kimi K3.1 Pro / 智谱 GLM-5.4 / 火山方舟 / 百炼 / MiniMax M4）的 API Key 即可无缝开工',
      ],
    },
  ],
  faqs: [
    { question: '为什么 Roo Code 停服了？', answer: '2026 年 5 月 15 日团队发布 Sunset 公告，表态不再认为传统 IDE 插件是编程的未来，遂归档 Roo Code 仓库、关停云服务并退还 Router 余额，全力转向云端产品 Roomote。' },
    { question: '以前在 Roo Code 里配的 Kimi / 智谱套餐怎么办？', answer: '套餐权益完全不受影响。换用 Kilo Code、Cline、Claude Code 或 OpenCode，填入同一个 API Key 与 Base URL 即可继续消耗既有套餐额度。' },
  ],
  related: [
    { kind: '首选替代', title: 'Kilo Code 指南', description: '直接继承 ~/.roo/ 配置的开源方案。', href: '/agents/kilo-code' },
    { kind: '开源替代', title: 'Cline 智能体指南', description: '持续高频迭代的同源全端平台。', href: '/agents/cline' },
    { kind: '集合', title: '全部 12 款 AI 编程 Agent', description: '查看 2026 年底最新智能体全景。', href: '/agents' },
  ],
})

const coreAgentsBySlug = {
  'claude-code': claudeCodeTool,
  codex: codexTool,
  opencode: opencodeTool,
  cursor: cursorTool,
  cline: clineTool,
  'roo-code': rooCodeTool,
} as const

export const agentsBySlug: Record<string, ContentPageData> = {
  ...coreAgentsBySlug,
  ...newAgentsBySlug,
}

export const agentSlugs = [
  'claude-code',
  'codex',
  'opencode',
  'antigravity',
  'cursor',
  'github-copilot',
  'trae',
  'qoder',
  'workbuddy',
  'cline',
  'kilo-code',
  'roo-code',
] as const

export function getAgent(slug: string): ContentPageData | undefined {
  return agentsBySlug[slug]
}

export {
  antigravityTool,
  traeTool,
  qoderTool,
  workbuddyTool,
  githubCopilotTool,
  kiloCodeTool,
} from './agents-new'
