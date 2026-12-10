/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月官方核实 Agent 定价/特性口径
 * [OUTPUT]: 对外提供 6 款 2026 热门新增 AI 编程智能体专题页数据（Google Antigravity / TRAE / Qoder / WorkBuddy / GitHub Copilot / Kilo Code）
 * [POS]: data 的新增 Agent 意图承接层，由 agents.ts 聚合导出并驱动 /agents/[slug] 与 /sitemap.xml
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

const QODER_REFERRAL_URL = 'https://qoder.cn/referral?referral_code=eoGXJ3J7rC3r1faxoxVeoERBoXnbLCxl'
const WORKBUDDY_INVITE_URL = 'https://www.workbuddy.cn/events/invite?inviteCode=boeaodw2co0'
const TRAE_FISSION_URL = 'https://www.trae.cn/work-fission/VUPSYKYLX55Y?utm_source=copy_link&utm_medium=friends_invite'

export const antigravityTool = defineContentPage({
  slug: 'antigravity',
  accent: 'cyan',
  seo: {
    title: 'Google Antigravity 详解 2026 - 替代 Gemini CLI，Pro $19.99 畅用 Gemini 4 与 Claude 5.5',
    description: 'Google 官方 Agent-First 编程平台 Antigravity 全面解析：App/IDE/CLI/SDK 全形态、Orchestrator 双向编排与 /swarm 多 Agent 隔离开发、绑定 Google AI Free / Pro $19.99 / Ultra $99.99–$199.99，一站使用 Gemini 4 Neon/Carbon/Hydrogen 与 Claude Opus/Sonnet 5.5。',
    canonical: 'https://codingplan.org/agents/antigravity',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '新锐顶流 · Google Antigravity',
    title: 'Google Antigravity',
    highlight: '官方多 Agent 开发平台',
    description: '已于 2026/06 正式接替个人版 Gemini CLI 与 Gemini Code Assist。提供桌面指挥中心 App、独立 IDE、CLI（agy）与 Python SDK，一份 Google AI Pro（$19.99/月）即可同时用上 Gemini 4 Neon/Carbon 与 Claude Opus/Sonnet 5.5。',
    stats: [
      { value: '$0 / $19.99', label: '免费 / Pro 起步' },
      { value: 'Gemini 4 + Claude', label: '双顶级模型池' },
      { value: '/swarm', label: 'Worktree 并行协作' },
    ],
  },
  sections: [
    {
      title: '核心形态与差异化能力',
      cards: [
        { icon: '🧭', title: '全端形态矩阵', description: '覆盖 Antigravity App（多工作区 Agent 指挥中心）、Antigravity IDE（无限 Tab + 内置浏览器）、CLI（agy）、VS Code/JetBrains/Xcode 扩展、Web Remote Control 与 Python SDK。' },
        { icon: '🎼', title: 'Orchestrator 双向协同', description: '单会话内由规划者（默认 Gemini 4 Neon / Carbon / Opus 5.5）与执行者（默认 Hydrogen / Neon / Sonnet 5.5）实时协作，遇阻回交重规划，省 24% 额度并提速 19%。' },
        { icon: '🐝', title: '/swarm 隔离多 Agent', description: 'Coordinator 在独立 Git worktree 拉起并行 Worker 与对抗式 Verifier，通过共享消息板异步协作（空闲零 Token 消耗），附带可视化 Board 回放。' },
        { icon: '🌐', title: '内置浏览器与闭环验证', description: '自带 Chromium 浏览器交互、录屏验收、Artifacts 审阅、`/boost` 深度推理、定时任务 `/schedule` 与 MCP/Skills/Plugins 生态。' },
      ],
    },
    {
      title: '定价档位与模型权限（绑定 Google AI 订阅）',
      description: 'Antigravity 个人版不单独收费，直接包含在 Google One AI 订阅内；企业走 Gemini Enterprise。',
      table: {
        columns: ['订阅档位', '官方月价', '刷新机制', '可用模型与权益'],
        featuredColumn: 1,
        rows: [
          ['Free（个人免费）', '$0/月', '每周刷新', '仅 Gemini 4 Hydrogen + 无限 Tab 补全；支持自带 GEMINI_API_KEY'],
          ['Google AI Pro', '$19.99（年付 $199.99）', '每 5 小时刷新', 'Gemini 4 Neon（默认）/ Carbon / Hydrogen + Orchestrator + Claude Opus/Sonnet 5.5（非试用付费）'],
          ['Google AI Ultra 5x', '$99.99/月', '5× Pro（5h+周）', '全量 Gemini 4 & Claude 5.5 + 20TB 存储 + YouTube 家庭版'],
          ['Google AI Ultra 20x', '$199.99/月', '20× Pro（5h+周）', '原 $249.99 下调 · 最高额度 + 赠 $100/月 Google Cloud 开发者额度'],
          ['Gemini Enterprise', '$30/席起 或 PAYG', '池化 / 按量', '含 Neon/Carbon/Hydrogen/Argon + 管理员开启 Claude 5.5，支持 VPC-SC'],
        ],
        rowLinks: ['/models/gemini-4-neon', '/models/gemini-4-neon', '/models/gemini-4-neon', '/models/gemini-4-neon', '/models/gemini-4-neon'],
      },
    },
    {
      title: 'BYOK 与避坑要点',
      warning: '个人账号仅支持自带 Google AI Studio GEMINI_API_KEY（仅本地对话与 commit），不支持接入国产 Coding Plan 或 OpenAI/Anthropic 兼容端点。',
      highlights: [
        'Pro 免费/促销试用期仅开放 Hydrogen 与低额度，需转为正式付费后才解锁 Neon / Carbon 与 Claude 5.5',
        'Google AI Plus（$4.99/月）在 Antigravity 内待遇等同免费版，想升级编程额度请直接选 Pro（$19.99）',
        '性价比极高亮点：$19.99 一份 Pro 订阅打包 Gemini 4 Neon/Carbon、Claude Opus/Sonnet 5.5、5TB 云盘与 YouTube Premium Lite',
      ],
    },
  ],
  faqs: [
    { question: '原来的 Gemini CLI 去哪了？', answer: 'Google 已于 2026/06/18 正式将个人版 Gemini CLI 与 Gemini Code Assist 过渡升级至 Antigravity CLI（agy）与 Antigravity 全家桶，原订阅自动无缝衔接到新平台。' },
    { question: 'Antigravity 能接入智谱 GLM 或 MiniMax 套餐吗？', answer: '不能。Antigravity 仅支持官方 Google AI / Gemini Enterprise 订阅或个人 GEMINI_API_KEY，不开放第三方 OpenAI/Anthropic 兼容 Base URL；要接国产套餐请用 Claude Code、OpenCode、Cline 或 Kilo Code。' },
  ],
  cta: { title: '前往 Google Antigravity 官网', label: '访问 antigravity.google →', href: 'https://antigravity.google/pricing/' },
  related: [
    { kind: '模型', title: 'Gemini 4 Neon & Carbon 评测', description: 'Antigravity 默认主力与深度旗舰详解。', href: '/models/gemini-4-neon' },
    { kind: '模型', title: 'Claude Fable 5.2 & Opus 5.5', description: 'Antigravity 付费版同样内置 Claude 5.5。', href: '/models/claude-fable-5.2' },
    { kind: '工具', title: 'Claude Code 指南', description: '需要接国产 Coding Plan 看这篇。', href: '/agents/claude-code' },
  ],
})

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

export const qoderTool = defineContentPage({
  slug: 'qoder',
  accent: 'orange',
  seo: {
    title: 'Qoder 智能体与价格详解 2026 - 专家团模式、Qwen4-Max 0.4× 低消耗与 BYOK',
    description: '阿里巴巴 Qoder（原通义灵码整合升级）全解：原 Quest 视窗已于 10/15 下线迁至独立 Qoder 桌面端 + Experts Mode；国内 ¥59/¥169/¥559、国际新增 $10 Lite，直选 Qwen4-Max 仅 0.4× Credits 且免费版即支持 BYOK。',
    canonical: 'https://codingplan.org/agents/qoder',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '阿里全场景智能体 · Qoder',
    title: 'Qoder',
    highlight: '桌面端 + IDE + Experts 专家团',
    description: '阿里巴巴将通义灵码整合演进为覆盖编程与办公的 Qoder 全家桶（桌面端 / IDE / JetBrains / CLI / Cloud Agents / QoderWake 共享 Credits）。原 Quest 视窗已下线并全面升级为独立桌面客户端与 Experts Mode 并行专家团。',
    stats: [
      { value: '¥29.9', label: '国内 Pro 12 月首购' },
      { value: '0.4×', label: 'Qwen4-Max 消耗倍率' },
      { value: 'Free BYOK', label: '免费版支持自带 Key' },
    ],
  },
  sections: [
    {
      title: '国内版（qoder.cn）与国际版（qoder.com）定价',
      description: '全端共享同一 Credits 池；体验版/Free 含 2 周 Pro 试用（300 Credits）及国内每日可领 100 Credits。',
      table: {
        columns: ['版本与档位', '常规月价', '12 月活动 / 年付', '每月 Credits'],
        featuredColumn: 1,
        rows: [
          ['国内 Pro', '¥59/月', '12 月首购 ¥29.9 · 年付 ¥637.2', '2,000 Credits/月'],
          ['国内 Pro+', '¥169/月', '12 月首购 Credits 翻倍 · 年付 ¥1,825.2', '6,000 Credits/月'],
          ['国内 Ultra', '¥559/月', '年付 ¥6,037.2（另设 Teams ¥99/席）', '20,000 Credits/月'],
          ['国际 Lite（新增）', '$10/月', '12 月首月 $4.9（精选模型）', '1,000 Credits/月'],
          ['国际 Pro / Pro+ / Ultra', '$20 / $60 / $200', 'Pro 首月 $9.9 · Pro+ 首购翻倍', '2,000 / 6,000 / 20,000 Credits'],
        ],
        rowLinks: [QODER_REFERRAL_URL, QODER_REFERRAL_URL, QODER_REFERRAL_URL, 'https://docs.qoder.com/account/pricing', 'https://docs.qoder.com/account/pricing'],
      },
    },
    {
      title: '模型支持与最新架构变化',
      cards: [
        { icon: '👥', title: 'Experts Mode 专家团', description: '原 IDE 内 Quest 视窗已于 2026/10/15 下线，长程任务全面迁至独立 Qoder 桌面端，配合 Experts Mode 多 Agent 并行协作与 Repo Wiki。' },
        { icon: '🚀', title: 'Qwen4-Max 与全明星模型', description: '支持 Auto(~0.3×) / Efficient(付费限时 0.0×) 路由，直选 Qwen4-Max 仅 0.4×（国际版限时 0.08×），同步收录 GLM-5.3、K3.1 Pro、DeepSeek-V4.1、MiniMax-M4 与 Step-5。' },
        { icon: '🔑', title: 'Free 版即开放 BYOK', description: '在桌面端 Settings → Models → Custom 或 CLI `/model → Custom` 即可填入自有百炼 Token Plan 或第三方 API Key 用于本地任务与自动化。' },
        { icon: '📱', title: '全端同步与 QoderWake', description: '支持 Mobile & Web 远程控制本地任务、Cloud Agents 云端执行与 QoderWake AI 员工常驻自动化。' },
      ],
    },
  ],
  faqs: [
    { question: 'Qoder 的 Quest 模式怎么不见了？', answer: '官方已于 2026/10/15 23:59 下线旧版 IDE 内的 Quest 视窗，所有长程异步任务与专家团协作已统一升级迁移至独立 Qoder 桌面客户端。' },
    { question: 'Qoder 和阿里云百炼 Token Plan 怎么配合？', answer: 'Qoder 自身积分主打低倍率 Qwen4-Max 与多模型直选；如果你已经买了百炼 Token Plan（20K–200K Credits/月），也可以在 Qoder 免费版里直接通过 BYOK 接入百炼专属 Key。' },
  ],
  cta: { title: '免费下载体验 Qoder', label: '前往 Qoder 官网领取推荐权益 →', href: QODER_REFERRAL_URL },
  related: [
    { kind: '模型', title: 'Qwen4-Max 评测', description: 'Qoder 内 0.4× 低倍率旗舰详解。', href: '/models/qwen4-max' },
    { kind: '详情', title: '阿里云百炼 Token Plan', description: '同生态大额 Credits 套餐。', href: '/plans/aliyun' },
    { kind: '工具', title: 'TRAE 智能体指南', description: '字节系 AI IDE 对比。', href: '/agents/trae' },
  ],
})

export const workbuddyTool = defineContentPage({
  slug: 'workbuddy',
  accent: 'blue',
  seo: {
    title: 'WorkBuddy / CodeBuddy 详解 2026 - 腾讯双端统一积分，内置 Hy4 / GLM-5.4 / M4',
    description: '腾讯 Buddy AI 生态全解：CodeBuddy（AI IDE/插件/CLI）与 WorkBuddy（全场景办公/零代码开发智能体）共享订阅与积分，连续包月 ¥70 起，内置混元 Hy4、GLM-5.4、MiniMax M4 等 16 款模型并原生预置腾讯云 Token Plan。',
    canonical: 'https://codingplan.org/agents/workbuddy',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '腾讯 Buddy AI 生态 · 双端共享',
    title: 'WorkBuddy & CodeBuddy',
    highlight: '编程 + 办公统一智能体',
    description: '腾讯云打造的双线矩阵，同一账号、同一套订阅与积分完全打通：CodeBuddy 专注 IDE/插件/CLI 专业编码，WorkBuddy 覆盖全场景桌面+移动+小程序开发与云电脑，内置混元 Hy4 与 GLM-5.4/M4/K3.1 Pro 等 16 款模型。',
    stats: [
      { value: '¥70/月', label: '标准版连续包月' },
      { value: '16 款', label: '内置模型（含 Hy4）' },
      { value: '双端互通', label: 'Code + Work 共享' },
    ],
  },
  sections: [
    {
      title: 'Buddy AI 四档个人订阅（CodeBuddy / WorkBuddy 通用）',
      description: '免费体验版含 500 积分/月与限免期无限补全；付费连续包月 7 折、连续包年 5.6 折并含限时加赠积分。',
      table: {
        columns: ['档位', '连续包月（7 折）', '连续包年（5.6 折）', '每月总积分（含加赠）', '自动任务数'],
        featuredColumn: 1,
        rows: [
          ['体验版', '¥0', '—', '500 积分/月', '基础'],
          ['标准版', '¥70/月（单月 ¥99）', '¥672/年', '4,000 积分（基础 2K + 赠 2K）', '15 个'],
          ['高级版', '¥140/月（单月 ¥199）', '¥1,344/年', '9,000 积分（基础 4K + 赠 5K）', '30 个'],
          ['旗舰版', '¥700/月（单月 ¥999）', '¥6,720/年', '50,000 积分（基础 20K + 赠 30K）', '99 个'],
        ],
        rowLinks: [WORKBUDDY_INVITE_URL, WORKBUDDY_INVITE_URL, WORKBUDDY_INVITE_URL, WORKBUDDY_INVITE_URL],
      },
    },
    {
      title: '模型生态、云电脑与自带套餐接入',
      cards: [
        { icon: '☁️', title: '16 款前沿模型（Hy4 0.29×）', description: '内置混元 Hy4（仅 0.29× 计费）与 Hy4 flash（Hy3 已于 11/16 下架），同步汇聚 GLM-5.4、MiniMax-M4、Kimi-K3.1-Pro、DeepSeek-V4.1-Flash、Step-5 与 MiMo-V2.6-Pro。' },
        { icon: '🖥️', title: 'WorkBuddy 云电脑与生态联动', description: '覆盖 Windows / macOS / 统信 UOS / 银河麒麟，内置云电脑、Git Worktree 并行开发、小程序/网站一键发布与腾讯文档/ima 知识库联动。' },
        { icon: '🔑', title: '可视化本地 BYOK + 腾讯云直连', description: '桌面端直接 GUI 配置 OpenAI / Anthropic / Gemini / 本地 Ollama（密钥仅存本地），且原生预置腾讯云 TokenHub 通用/Hy Token Plan 一键接入。' },
      ],
    },
  ],
  faqs: [
    { question: '买一个会员可以同时用 CodeBuddy 和 WorkBuddy 吗？', answer: '可以。两个产品共享同一账号体系、月度积分池与模型权限，程序员写码用 CodeBuddy、办公/零代码建站用 WorkBuddy 无需重复付费。' },
    { question: '支持接入腾讯云新版 Token Plan 吗？', answer: '原生支持。客户端内直接内置腾讯云 TokenHub（通用版 ¥39 起 / Hy 版 ¥28 起）一键配置入口，也支持手动填入其他厂商的兼容 API Key。' },
  ],
  cta: { title: '免费体验 WorkBuddy / CodeBuddy', label: '前往官网领取邀请体验 →', href: WORKBUDDY_INVITE_URL },
  related: [
    { kind: '详情', title: '腾讯云 TokenHub 升级说明', description: '新版通用 / Hy Token Plan 积分速查。', href: '/plans/tencentcloud' },
    { kind: '工具', title: 'TRAE 智能体指南', description: '字节系 IDE+办公双模产品对比。', href: '/agents/trae' },
    { kind: '工具', title: 'Qoder 指南', description: '阿里系全场景客户端对比。', href: '/agents/qoder' },
  ],
})

export const githubCopilotTool = defineContentPage({
  slug: 'github-copilot',
  accent: 'slate',
  seo: {
    title: 'GitHub Copilot 2026 新定价与 CLI BYOK 全解 - AI Credits 与 Max $100',
    description: 'GitHub Copilot 全面切换 AI Credits 计费并新增 Max $100/月（$200 额度）：付费版直接内置 Claude Code 与 Codex 第三方代理、GPT-6.2 & Opus 5.5 与 Cloud Agent，Copilot CLI 支持零登录 BYOK。',
    canonical: 'https://codingplan.org/agents/github-copilot',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '全球最大生态 · GitHub Copilot',
    title: 'GitHub Copilot',
    highlight: 'AI Credits + 内置多代理',
    description: '2026 年底的 GitHub Copilot 已不再只是代码补全插件：全面切至 AI Credits 计费并上线 Max $100 档，付费版直接内置 Claude Code、Codex 与 Cloud Agent，而 Copilot CLI 更是开放了无需 GitHub 登录即可使用的 BYOK 能力！',
    stats: [
      { value: '$10 / $39 / $100', label: 'Pro / Pro+ / Max' },
      { value: '2× 额度', label: 'Max $100 含 $200' },
      { value: 'CLI BYOK', label: '支持自带端点' },
    ],
  },
  sections: [
    {
      title: 'AI Credits 最新个人订阅四档',
      table: {
        columns: ['档位', '月付价', '内含 AI Credits', '核心模型与代理能力'],
        featuredColumn: 1,
        rows: [
          ['Free', '$0/月', '基础免费额度', '基础补全与对话；Copilot CLI 可配 BYOK 脱离订阅使用'],
          ['Pro', '$10/月', '$15 等效额度', 'IDE 补全 + Copilot Fusion 路由 + 内置 Claude Code & Codex 代理 + Cloud Agent'],
          ['Pro+', '$39/月', '$70 等效额度', '全量前沿模型（含 Opus 5.5、GPT-6.2 Astra/Sol）与更高 Cloud Agent 配额'],
          ['Max（新增）', '$100/月', '$200 等效额度（2×）', '面向全天候重度开发与多仓库异步 Cloud Agent 流水线'],
        ],
        rowLinks: ['https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans', 'https://github.com/features/copilot/plans'],
      },
    },
    {
      title: '三大杀手级演进',
      cards: [
        { icon: '🤝', title: '一份订阅内置三大代理', description: 'Copilot 付费版可直接调起 Claude Code、OpenAI Codex 与 Copilot Cloud Agent，在 GitHub PR / Issue 工作流中原生派单修 Bug。' },
        { icon: '🔀', title: 'Copilot Fusion 智能路由', description: '同时聚合 GPT-6.2 Astra/Sol、Claude Opus/Sonnet 5.5 等顶级闭源模型，按任务复杂度动态切换控制 AI Credits 消耗。' },
        { icon: '⌨️', title: 'Copilot CLI 支持免登录 BYOK', description: '通过设置 COPILOT_PROVIDER_BASE_URL 与自有 API Key，即可在终端用 Copilot CLI 直连兼容端点或国产 Coding Plan，甚至无需登录 GitHub 账号。' },
      ],
    },
  ],
  faqs: [
    { question: 'GitHub Copilot Pro ($10) 值得买吗？', answer: '非常划算：$10/月不仅包含 $15 AI Credits 与 IDE 补全，还能直接接入 GitHub PR 生态与内置代理；重度用 Opus 5.5 / GPT-6.2 建议上 Pro+ ($39 含 $70) 或 Max ($100 含 $200)。' },
    { question: 'Copilot CLI 能接国产 Coding Plan 吗？', answer: '可以，通过 COPILOT_PROVIDER_BASE_URL 环境变量配置 OpenAI/Anthropic 兼容端点与 API Key 即可 BYOK 运行。' },
  ],
  cta: { title: '查看 GitHub Copilot 官方套餐', label: '前往 github.com/features/copilot/plans →', href: 'https://github.com/features/copilot/plans' },
  related: [
    { kind: '工具', title: 'Claude Code 指南', description: '原生 Claude Code 生态详解。', href: '/agents/claude-code' },
    { kind: '工具', title: 'OpenAI Codex 指南', description: '原生 Codex 与 GPT-6.2 详解。', href: '/agents/codex' },
    { kind: '工具', title: 'Cursor 新订阅避坑', description: '对比 Cursor X Subscription 与 Copilot。', href: '/agents/cursor' },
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

export const newAgentsBySlug = {
  antigravity: antigravityTool,
  trae: traeTool,
  qoder: qoderTool,
  workbuddy: workbuddyTool,
  'github-copilot': githubCopilotTool,
  'kilo-code': kiloCodeTool,
} as const
