/**
 * [INPUT]: 依赖 content-page 的 defineContentPage、models 的 17 款模型清单与英文模型/Agent 集合口径
 * [OUTPUT]: 对外提供 6 个集合首页数据：/blogs、/agents、/models（zh）与 /en/blogs、/en/agents、/en/models（en）
 * [POS]: data 的集合层，保证每个中英文二级路径都有 200 的列表页作为面包屑父级与权重汇聚点
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'
import { modelSlugs } from './models'

const QODER_REFERRAL_URL = 'https://qoder.cn/referral?referral_code=eoGXJ3J7rC3r1faxoxVeoERBoXnbLCxl'
const WORKBUDDY_INVITE_URL = 'https://www.workbuddy.cn/events/invite?inviteCode=boeaodw2co0'
const TRAE_FISSION_URL = 'https://www.trae.cn/work-fission/VUPSYKYLX55Y?utm_source=copy_link&utm_medium=friends_invite'

const modelNameBySlug: Record<(typeof modelSlugs)[number], { name: string; vendor: string; desc?: string }> = {
  'glm-5.4': { name: 'GLM-5.4', vendor: '智谱 · 11/23 新旗舰' },
  'minimax-m4': { name: 'MiniMax M4', vendor: 'MiniMax · 12/03 新旗舰' },
  'kimi-k3.1-pro': { name: 'Kimi K3.1 Pro', vendor: 'Moonshot · 开源旗舰' },
  'qwen4-max': { name: 'Qwen4-Max', vendor: '阿里 · 11/16 新旗舰' },
  'mimo-v2.6-pro': { name: 'MiMo-V2.6-Pro', vendor: '小米 · MIT 1T 开源' },
  'gpt-6.2': { name: 'GPT-6.2 Astra & Sol', vendor: 'OpenAI · 11/17 新旗舰' },
  'claude-fable-5.2': { name: 'Claude Fable 5.2 & Opus 5.5', vendor: 'Anthropic · 前沿旗舰' },
  'gemini-4-neon': { name: 'Gemini 4 Neon & Carbon', vendor: 'Google · AA Agent #1' },
  'deepseek-v4': { name: 'DeepSeek V4.1 Flash / V4 Pro', vendor: 'DeepSeek · 开源低价王' },
  'glm-5.3': { name: 'GLM-5.3', vendor: '智谱 · 已开源 753B' },
  'glm-5.2': { name: 'GLM-5.2', vendor: '智谱 · 历史旗舰' },
  'kimi-k3': { name: 'Kimi K3（12/18 下线）', vendor: 'Moonshot · 迁移 K3.1' },
  'minimax-m3': { name: 'MiniMax M3', vendor: 'MiniMax · 历史 API 5 折' },
  'doubao-seed-2.1-turbo': { name: 'Doubao-Seed-Evolving / 2.1', vendor: '字节 · 豆包 Seed 系列' },
  'qwen3.5-plus': { name: 'Qwen3.5 → Qwen4 演进', vendor: '阿里 · 世代速查' },
  'kimi-k2.7': { name: 'Kimi K2.7 Code', vendor: 'Moonshot · 高速留存' },
  'glm-5-turbo': { name: 'GLM-5-Turbo / 5.3-Flash', vendor: '智谱 · 限时 5 折快档' },
}

export const blogsHub = defineContentPage({
  slug: 'blogs',
  accent: 'green',
  seo: {
    title: 'Coding Plan 博客 - 2026 对比 / 配置教程 / 选型指南全目录',
    description: 'CodingPlan.org 博客：GLM-5.4 vs Kimi K3.1 Pro 对比、Claude Code 配置国产套餐教程（智谱/Kimi/火山方舟 Agent Plan）、哪家最便宜、哪个好怎么选、Coding Plan 概念详解，持续按 2026 年 12 月最新口径同步。',
    canonical: 'https://codingplan.org/blogs',
    locale: 'zh-CN',
    ogType: 'website',
  },
  hero: {
    badge: '博客 · 2026 年 12 月同步',
    title: 'Coding Plan',
    highlight: '博客',
    description: '对比、教程与选型指南，与 9 家平台详情页、12 款 Agent 页、17 款模型评测页保持同源。',
  },
  hubTitle: '全部文章',
  hubLayout: 'list',
  hubItems: [
    { href: '/blogs/what-is-coding-plan', kind: '百科', title: 'Coding Plan 是什么？', description: '从 Token API 到订阅制的概念、四种计费方式与无 5 小时限额趋势解读' },
    { href: '/blogs/cheapest-coding-plan', kind: '选型', title: '哪家 Coding Plan 最便宜？', description: '2026 年 12 月入门价排行与单位额度成本分析，方舟 Agent ¥9.9 / 百炼 ¥19.5 起' },
    { href: '/blogs/best-coding-plan', kind: '选型', title: 'Coding Plan 哪个好？怎么选', description: '按模型质量（GLM-5.4/M4/K3.1 Pro/Qwen4-Max）、免 5h 限额与工具生态的场景推荐' },
    { href: '/blogs/glm-vs-kimi', kind: '对比', title: 'GLM vs Kimi：两家 Coding Plan 怎么选', description: 'GLM-5.4（包年 ¥82.6 起）vs Kimi K3.1 Pro（Plus ¥99 起无周限额）逐项对比' },
    { href: '/blogs/claude-code-with-glm', kind: '教程', title: 'Claude Code 配置智谱 GLM Coding Plan', description: '环境变量、Anthropic 兼容端点与 GLM-5.4 / 5.3-Flash 模型切换实战' },
    { href: '/blogs/claude-code-with-kimi', kind: '教程', title: 'Claude Code 配置 Kimi Code Plan', description: 'Kimi 新会员 Plus 起接入 K3.1 Pro / K2.8 Preview 完整教程' },
    { href: '/blogs/claude-code-with-volcengine', kind: '教程', title: 'Claude Code 接入火山引擎方舟 Coding / Agent Plan', description: '方舟多模型切换（GLM-5.4/K3.1 Pro/M4/DS V4.1）与 Auto 调度教程' },
  ],
  sections: [],
  faqs: [
    { question: '文章和详情页是什么关系？', answer: '详情页（套餐、Agent、模型）是结构化的实体数据，文章是围绕它们的深度内容：对比、教程与选型结论。两者互链且数据同源。' },
    { question: '文章多久更新？', answer: '价格、模型或 Agent 政策变动后同步刷新对应文章与详情页；页脚「数据更新于」即最近核实日期。' },
  ],
  related: [
    { kind: '榜单', title: '性价比排行榜', description: '九平台 2026 年 12 月入门价与量纲速查。', href: '/leaderboard' },
    { kind: '优惠', title: '邀请码与优惠汇总', description: '当前有效的首购、包年与闲时折扣集中页。', href: '/deals' },
    { kind: '集合', title: '全部套餐', description: '九个平台的结构化详情。', href: '/#platforms' },
  ],
})

export const agentsHub = defineContentPage({
  slug: 'agents',
  accent: 'orange',
  seo: {
    title: 'AI 编程 Agent 指南 2026 - Claude Code / Codex / Antigravity / Cursor / TRAE 等 12 款详解',
    description: '2026 年 12 月最全 AI 编程智能体集合页：12 款主流 Agent 独立指南（Claude Code、Codex、OpenCode 2.0、Google Antigravity、Cursor X Subscription、GitHub Copilot、TRAE、Qoder、WorkBuddy、Cline、Kilo Code、Roo Code 停服迁移）与 8 款新锐 Agent 生态速查。',
    canonical: 'https://codingplan.org/agents',
    locale: 'zh-CN',
    ogType: 'website',
  },
  hero: {
    badge: 'Agent 集合 · 12 款详解 + 8 款新锐速查',
    title: 'AI 编程 Agent',
    highlight: '怎么选 · 怎么配套餐',
    description: '2026 年底 AI 编程工具大洗牌：Antigravity 接替 Gemini CLI、Cursor 切至 X Subscription、Roo Code 停服由 Kilo Code 承接、TRAE/Qoder/WorkBuddy 全线融合升级。点击任意卡片查看最新定价、模型权限与 Coding Plan 接入方案。',
    stats: [
      { value: '12 款', label: '独立深度指南' },
      { value: '20 款', label: '全景生态覆盖' },
      { value: 'BYOK', label: '开源与国产接入' },
    ],
  },
  hubTitle: '12 款主流 AI 编程智能体详解',
  hubLayout: 'cards-lg',
  hubItems: [
    { href: '/agents/claude-code', kind: 'CLI / 桌面 / 云端', title: 'Claude Code', description: 'v2.1.341+ 支持 Agent Teams / Mods；Pro/Max/Ultra 官方或接 8+ 国产套餐', mark: 'CC', color: '#D97757' },
    { href: '/agents/codex', kind: 'OpenAI 全矩阵', title: 'OpenAI Codex', description: 'CLI / Desktop / Cloud + 免费 Auto-review，支持 GPT-6.2 & Responses 接入', mark: 'CD', color: '#10A37F' },
    { href: '/agents/opencode', kind: '23 万星开源顶流', title: 'OpenCode 2.0', description: 'MIT 开源全端中立 Agent，官方 Go 订阅 $10 畅用 37 款最新模型', mark: 'OC', color: '#06B6D4' },
    { href: '/agents/antigravity', kind: 'Google 官方新锐', title: 'Google Antigravity', description: '替代 Gemini CLI；Orchestrator + /swarm，Pro $19.99 含 Gemini 4 + Claude 5.5', mark: 'AG', color: '#2563EB' },
    { href: '/agents/cursor', kind: '10/12 重大改版', title: 'Cursor', description: '已切 X Subscription（$8–$200）；周池仅含 Grok/Composer 2.5，BYOK 需 $30+', mark: 'CU', color: '#111827' },
    { href: '/agents/github-copilot', kind: 'AI Credits 新体系', title: 'GitHub Copilot', description: 'Pro $10 至 Max $100；内置 Claude Code & Codex 代理 + CLI 免登录 BYOK', mark: 'GH', color: '#1F2937' },
    { href: '/agents/trae', kind: '字节一体化 IDE', title: 'TRAE', description: 'TraeCode+Work 融合，国内首月 ¥39 含 21 款模型 + 免费 BYOK 不扣积分', mark: 'TR', color: '#0EA5E9' },
    { href: '/agents/qoder', kind: '阿里全场景客户端', title: 'Qoder', description: 'Quest 已迁桌面端 + Experts 专家团；Qwen4-Max 0.4× 低消耗 + 免费 BYOK', mark: 'QD', color: '#F97316' },
    { href: '/agents/workbuddy', kind: '腾讯双端共享', title: 'WorkBuddy / CodeBuddy', description: '编程+办公统一积分（¥70 起），内置混元 Hy4/GLM-5.4/M4 + 腾讯云直连', mark: 'WB', color: '#3B82F6' },
    { href: '/agents/cline', kind: '全端开源 Agent', title: 'Cline v4', description: 'IDE/CLI/Desktop/Cloud/Kanban 全端覆盖 + $9.99 ClinePass + 零抽成 BYOK', mark: 'CL', color: '#F59E0B' },
    { href: '/agents/kilo-code', kind: 'Roo Code 继承者', title: 'Kilo Code', description: '基于 OpenCode MIT 重构，~/.roo/ 无缝迁移，全端零订阅接入国产套餐', mark: 'KC', color: '#7C3AED' },
    { href: '/agents/roo-code', kind: '2026/5 已停服归档', title: 'Roo Code（已归档）', description: '2026-05-15 官方已停服转向 Roomote；点击查看平滑迁移 Kilo Code / Cline 指南', mark: 'RC', color: '#64748B' },
  ],
  sections: [
    {
      title: '自带免费额度的国产一体化工具（直达官网）',
      description: '下载注册即带免费体验额度，同时也支持自带 Coding Plan API Key；点击直达官方入口。',
      table: {
        columns: ['工具', '厂商', '2026 年底最新形态与起步价', '直达入口'],
        featuredColumn: 3,
        rows: [
          ['Qoder', '阿里巴巴', '桌面端 + IDE + Experts 专家团（体验版 + Pro 首购 ¥29.9）', '官网下载'],
          ['TRAE', '字节跳动', 'Agent + IDE 双模式融合 + 21 款模型（免费赠积分 / Lite 首月 ¥39）', '官网下载'],
          ['WorkBuddy / CodeBuddy', '腾讯', '编程+办公共享积分 + 云电脑（体验版 500 积分 / 标准 ¥70）', '官网下载'],
        ],
        rowLinks: [QODER_REFERRAL_URL, TRAE_FISSION_URL, WORKBUDDY_INVITE_URL],
      },
    },
    {
      title: '更多 2026 下半年高热 Agent 与原厂 CLI 生态速查',
      description: '涵盖更名产品、大模型原厂开源 CLI 与海外极客新锐。',
      table: {
        columns: ['Agent', '定位与最新动态（2026-12）', '价格 / 接入方式'],
        featuredColumn: 1,
        rows: [
          ['Devin Desktop（原 Windsurf）', '2026/06/02 Windsurf 正式更名，与 Devin Cloud/CLI 共享额度，含 SWE-2 与多旗舰', 'Free / Pro $20 / Max $200'],
          ['Kimi Code（原 Kimi CLI）', 'kimi-cli 9/23 归档，全面迁至 Kimi Code CLI/Desktop/VS Code，搭载 K3.1 Pro', '绑定 Kimi 会员（Plus ¥99 / $19 起）+ 自定义 Provider'],
          ['MiniMax Code（mcode）', 'MIT 开源 CLI + 桌面端 + Bunny Coordinator 编排，每晚 23:00–09:00 端内额度翻倍', 'Free 体验 / M Plan ¥49 起 + 全兼容 BYOK'],
          ['ZCode（智谱 / Z.ai）', '9/20 已 Apache-2.0 开源；桌面端 + CLI 支持微信/飞书远程管控长程任务', '工具免费，绑定 GLM 套餐或 OpenCode Go'],
          ['AWS Kiro', 'AWS 规格驱动（Spec-driven）IDE + CLI + Kiro Crew 多 Worker 编排', 'Free / Pro $20 / Pro+ $40 / Pro Max $100 / Power $200'],
          ['Factory Droid', '硅谷热门终端/SDLC Agent，11 月新增 $0 Free BYOK 档支持复用既有订阅', 'Free BYOK / Pro $20 / Plus $100 / Max $200'],
          ['Command Code（cmd）', '主打开源模型超低折扣聚合 CLI，兼容 OpenAI/Anthropic 客户端', 'Go $1 / GOAT $10 / Pro $20 / Max $100–$200'],
          ['Hermes Agent（Nous）', '12/09 推 v1.0 canary 与桌面端，自进化持久记忆 + 多聊天软件网关', '开源免费，原生内置 Z.ai / Kimi / MiniMax / OpenCode Go'],
        ],
      },
    },
    {
      title: '按工作流快速选型',
      cards: [
        { icon: '⌨️', title: '终端 / 多 Agent 极客', description: 'Claude Code、OpenCode 2.0、Codex CLI、Google Antigravity CLI（agy）——轻量、可脚本化、适合并行 worktree。' },
        { icon: '🪟', title: '一体化 AI IDE', description: '海外选 Google Antigravity（$19.99 含 Gemini 4+Claude 5.5）或 Devin Desktop；国内零扣分 BYOK 首选 TRAE / Qoder。' },
        { icon: '🔓', title: '零锁定开源插件', description: 'Cline v4（全端含 Desktop/Cloud）与 Kilo Code（Roo Code 最佳继任者），零抽成配任意国产 Coding Plan。' },
      ],
    },
  ],
  faqs: [
    { question: 'Roo Code 还能继续用吗？', answer: '官方已于 2026/05/15 停服并归档只读（团队转向 Roomote）。建议立即迁移至 Kilo Code（可直接复制 ~/.roo/ 到 ~/.kilocode/）或 Cline v4。' },
    { question: 'Cursor 改版 X Subscription 后还能接国产套餐吗？', answer: '门槛变高了：Plus ($8) 禁用 BYOK；至少需要 Premium ($30/月) 才能填自定义端点，且经 Cursor 服务端中转。想低成本接国产套餐，建议改用免费开放 BYOK 的 TRAE、Qoder、OpenCode 2.0、Cline 或 Kilo Code。' },
    { question: '一个 Coding Plan 能同时配给多个 Agent 吗？', answer: '可以。同一套餐 API Key 在 Claude Code、OpenCode、TRAE、Cline、Kilo Code 等工具间共享配额，不会重复收费。' },
  ],
  related: [
    { kind: '模型', title: '17 款编程大模型评测集合', description: '为你的 Agent 挑选最合适的 2026 Q4 旗舰模型。', href: '/models' },
    { kind: '集合', title: '全部 11 家 Coding Plan 对比', description: '回到首页查看各平台最新价格与额度。', href: '/#platforms' },
    { kind: '教程', title: 'Claude Code 配置教程合集', description: '智谱 GLM / Kimi / 火山方舟接入实操。', href: '/blogs/claude-code-with-glm' },
  ],
})

export const modelsHub = defineContentPage({
  slug: 'models',
  accent: 'purple',
  seo: {
    title: '编程大模型评测集合 2026 - GLM-5.4 / MiniMax M4 / Kimi K3.1 Pro / Qwen4-Max / GPT-6.2 等 17 款',
    description: '2026 年 12 月编程大模型全图谱：覆盖 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4-Max、MiMo-V2.6-Pro、GPT-6.2 Astra/Sol、Claude Fable 5.2/Opus 5.5、Gemini 4 Neon/Carbon、DeepSeek V4.1 等 17 款模型能力评测、可用套餐与避坑迁移指南。',
    canonical: 'https://codingplan.org/models',
    locale: 'zh-CN',
    ogType: 'website',
  },
  hero: {
    badge: '模型集合 · 17 款（含 8 款 Q4 新旗舰）',
    title: '编程大模型',
    highlight: '2026 全景评测集合',
    description: '2026 年第四季度迎来了密集换代潮：国产五大旗舰（GLM-5.4 / MiniMax M4 / Kimi K3.1 Pro / Qwen4-Max / MiMo-V2.6-Pro）全面逼近前沿，海外三强（Claude Fable 5.2 / GPT-6.2 / Gemini 4 Neon）集体刷新长程工程上限。点击模型卡片直查基准与最省订阅路径。',
    stats: [
      { value: '17 款', label: '收录模型专页' },
      { value: '8 款', label: '2026 Q4 新旗舰' },
      { value: '1M', label: '主流上下文标配' },
    ],
  },
  hubTitle: '全部 17 款模型评测（最新旗舰在前）',
  hubItems: modelSlugs.map((slug) => ({
    href: `/models/${slug}`,
    kind: modelNameBySlug[slug].vendor,
    title: modelNameBySlug[slug].name,
  })),
  sections: [
    {
      title: '2026 年 12 月按维度选模型',
      cards: [
        { icon: '👑', title: '海外绝对上限', description: 'Claude Fable 5.2（FrontierCode 2.0 49.1%）、GPT-6.2 Astra/Sol（Sol 1/5 成本逼近 Astra）、Gemini 4 Neon（AA Coding Agent #1）。' },
        { icon: '🏆', title: '国产顶尖旗舰', description: 'MiniMax M4（27/30 项开源第一，M Plan 无 5h 限）、Kimi K3.1 Pro（Terminal-Bench 4.0 65.7% 开源）、GLM-5.4（Loop Transformer 1.5× 套餐用量）、Qwen4-Max（DeepSWE 75.7 降本 60%）。' },
        { icon: '🔓', title: '开源自托管与低价底座', description: 'MiMo-V2.6-Pro（MIT 1T 全模态）、DeepSeek-V4.1-Flash-1017（552B 1M 图像，方舟 3 折）、Qwen4-35B-A3B（Apache-2.0）、M3.1 Flash（200+ TPS）。' },
        { icon: '⚠️', title: '2026 Q4 下线/迁移预警', description: 'Kimi K3 将于 12/18 下线（迁 K3.1 Pro）；Gemini 4 Argon 12/15 弃用（迁 Carbon）；GPT-5.6 Sol 12/23 退役（迁 GPT-6.2）；Doubao-2.1-turbo / GLM-5.2 / MiMo-V2.5 / MiniMax M2.7 均已退役。' },
      ],
    },
    {
      title: '模型与套餐的黄金组合',
      paragraphs: [
        '同一款 2026 Q4 旗舰往往已进驻多个订阅平台，但额度口径天差地别：例如 Kimi K3.1 Pro 在 Kimi Plus 限制 256K，但在火山方舟限时 5 折、在 OpenCode Go 给到 $60 月等效额度；GLM-5.4 在智谱自家套餐比 5.3 省 1/3 积分，而在 OpenCode Go 里反而是 GLM-5.3 给到 $200 超高月额。',
        '选型路径：先点进上方对应模型页看清能力定位与下线状态，再横向比较「哪个平台跑它最省且不撞 5 小时墙」，最后配合合适的 Agent 工具一步到位。',
      ],
    },
  ],
  faqs: [
    { question: '国产开源/准开源编程模型现在谁最强？', answer: '2026 年 12 月呈四强并立：MiniMax M4（FrontierCode 2.0 & Vibe Code Bench & OSWorld 开源第一）、Kimi K3.1 Pro（Terminal-Bench 4.0 65.7% 开源领先）、GLM-5.4（原生多模态泛 Coding + 1.5× 套餐用量）与 Qwen4-Max（DeepSWE v1.1 75.7 闭源高能效），另有 MIT 开源 1T 的 MiMo-V2.6-Pro 表现亮眼。' },
    { question: '海外三大旗舰怎么选？', answer: '极难多小时重构与 OS 操作看 Claude Fable 5.2 / Opus 5.5；复杂推理、科学工程与低成本高质主力看 GPT-6.2 Sol / Astra；追求最高 Agent 综合性价比（$19.99 兼得双强）看 Google Antigravity + Gemini 4 Neon。' },
  ],
  related: [
    { kind: '工具', title: '12 款 AI 编程 Agent 指南', description: '好模型需要配好用的智能体外壳。', href: '/agents' },
    { kind: '榜单', title: '性价比排行榜', description: '11 平台 12 月最新入门价与量纲排行。', href: '/leaderboard' },
    { kind: '动态', title: '变更记录时间线', description: '追踪模型发布、降价与下线公告。', href: '/changelog' },
  ],
})

export const enBlogsHub = defineContentPage({
  slug: 'en-blogs',
  accent: 'red',
  seo: {
    title: 'Coding Plan Blog - 2026 Comparisons, Guides & Buying Advice',
    description: 'All CodingPlan.org English blog posts: Claude Code Ultra & Fable 5.2 vs GLM-5.4 comparison, pricing breakdowns and buying advice for 2026 AI coding plans.',
    canonical: 'https://codingplan.org/en/blogs',
    locale: 'en',
    ogType: 'website',
  },
  hero: {
    badge: 'Blog · Updated Dec 2026',
    title: 'Coding Plan',
    highlight: 'Blog',
    description: 'Comparisons and buying guides backed by live December 2026 provider pricing and model data.',
  },
  hubTitle: 'All articles',
  hubLayout: 'list',
  hubItems: [
    { href: '/en/blogs/claude-vs-glm', kind: 'Comparison', title: 'Claude Code vs GLM Coding Plan (Dec 2026)', description: 'Claude Pro/Max/Ultra & Fable 5.2 vs Z.ai GLM-5.4 (1.5× quota) compared side by side' },
  ],
  sections: [],
  faqs: [
    { question: 'Where can I compare all 7 international platforms?', answer: 'Visit the English homepage comparison table or the AI Coding Plan Leaderboard (/en/leaderboard) for Claude Code, Google Antigravity, GLM, OpenCode Go, MiniMax M Plan, Kimi Code and Qwen Token Plan.' },
  ],
  related: [
    { kind: 'Ranking', title: 'AI Coding Plan Leaderboard', description: 'Seven global platforms ranked by cost & quota.', href: '/en/leaderboard' },
    { kind: 'Deals', title: 'Verified Dec 2026 Deals', description: 'Annual discounts, off-peak multipliers & API perks.', href: '/en/deals' },
    { kind: 'Hub', title: 'Frontier Coding Models (EN)', description: '8 Q4 2026 model reviews & benchmarks.', href: '/en/models' },
  ],
})

export const enModelsHub = defineContentPage({
  slug: 'en-models',
  accent: 'purple',
  seo: {
    title: 'Frontier AI Coding Models 2026 - Fable 5.2, GPT-6.2, Gemini 4 Neon, GLM-5.4 & More',
    description: 'Compare 8 flagship Q4 2026 coding models side by side: Claude Fable 5.2, GPT-6.2 Astra/Sol, Gemini 4 Neon/Carbon, GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4-Max and MiMo-V2.6-Pro.',
    canonical: 'https://codingplan.org/en/models',
    locale: 'en',
    ogType: 'website',
  },
  hero: {
    badge: 'Models Hub · 8 Q4 2026 Flagships',
    title: 'AI Coding Models',
    highlight: 'Benchmarks & Best Plans',
    description: 'Every major Q4 2026 coding flagship in one place: compare benchmarks, API rates, open-weights status and the cheapest coding subscriptions to run each model.',
    stats: [
      { value: '8', label: 'Q4 2026 flagships' },
      { value: '1M', label: 'Standard context' },
      { value: '7 Plans', label: 'Global subscriptions' },
    ],
  },
  hubTitle: 'All English Model Reviews',
  hubItems: [
    { href: '/en/models/claude-fable-5.2', kind: 'Anthropic · Nov 9', title: 'Claude Fable 5.2 & Opus 5.5', description: '49.1% FrontierCode 2.0, 89.3% OSWorld 2.1, Pro/Max/Ultra' },
    { href: '/en/models/gpt-6.2', kind: 'OpenAI · Nov 17', title: 'GPT-6.2 Astra & Sol', description: 'Sol within 0.5 pts of Astra at 1/5 cost, 4.5× Ultrafast' },
    { href: '/en/models/gemini-4-neon', kind: 'Google · Nov 18', title: 'Gemini 4 Neon & Carbon', description: '#1 AA Coding Agent (58.6) & 1M-output Hydrogen' },
    { href: '/en/models/glm-5.4', kind: 'Zhipu · Nov 23', title: 'GLM-5.4', description: 'Loop Transformer multimodal flagship with 1.5× Z.ai quota' },
    { href: '/en/models/minimax-m4', kind: 'MiniMax · Dec 3', title: 'MiniMax M4', description: '2.74T MoE #1 open-source on 27/30 evals, no 5h cap on M Plan' },
    { href: '/en/models/kimi-k3.1-pro', kind: 'Moonshot · Open', title: 'Kimi K3.1 Pro', description: '65.7% Terminal-Bench 4.0, 8.3% hallucination, $60 cap on Go' },
    { href: '/en/models/qwen4-max', kind: 'Alibaba · Nov 16', title: 'Qwen4-Max', description: '75.7 DeepSWE v1.1 with 60% lower task cost + open 35B-A3B' },
    { href: '/en/models/mimo-v2.6-pro', kind: 'Xiaomi · MIT 1T', title: 'MiMo-V2.6-Pro', description: 'MIT open-source omnibimodal 1.02T MoE, 71.9 DeepSWE v1.1' },
  ],
  sections: [
    {
      title: 'Quick pick by category',
      cards: [
        { icon: '👑', title: 'Frontier ceiling', description: 'Claude Fable 5.2 / Opus 5.5, GPT-6.2 Astra/Sol and Gemini 4 Neon/Carbon.' },
        { icon: '🔓', title: 'Open-weights & value leaders', description: 'MiniMax M4, Kimi K3.1 Pro, MiMo-V2.6-Pro (MIT) and GLM-5.4 (1.5× quota).' },
        { icon: '💸', title: 'Cheapest multi-model access', description: 'OpenCode Go ($10/mo, $9 yearly) packs GLM-5.4, MiniMax M4, K3.1 Pro, Qwen4 Max and MiMo-V2.6 in one pool.' },
        { icon: '✨', title: 'Best $20 dual-ecosystem plan', description: 'Google Antigravity Pro ($19.99/mo) bundles Gemini 4 Neon/Carbon with Claude Opus/Sonnet 5.5.' },
      ],
    },
  ],
  faqs: [
    { question: 'Which model ranks #1 for coding agents in December 2026?', answer: 'Gemini 4 Neon leads the Artificial Analysis Coding Agent Index (58.6), Claude Fable 5.2 leads FrontierCode 2.0 (49.1%), and GPT-6.2 Astra leads Agents’ Last Exam. In the open-source tier, MiniMax M4 and Kimi K3.1 Pro sit at the top.' },
  ],
  related: [
    { kind: 'Ranking', title: 'AI Coding Plan Leaderboard', description: 'See which plan runs each model cheapest.', href: '/en/leaderboard' },
    { kind: 'Deals', title: 'Verified Dec 2026 Deals', description: 'Active annual discounts & off-peak multipliers.', href: '/en/deals' },
    { kind: 'Hub', title: 'AI Coding Agents (EN)', description: 'Pick the best harness for these models.', href: '/en/agents' },
  ],
})

export const enAgentsHub = defineContentPage({
  slug: 'en-agents',
  accent: 'orange',
  seo: {
    title: 'AI Coding Agents Guide 2026 - Antigravity, Claude Code, Codex, Cursor, OpenCode & Kilo',
    description: 'Compare 8 leading AI coding agents in December 2026: Google Antigravity, Claude Code, OpenAI Codex, OpenCode 2.0, Cursor (X Subscription), GitHub Copilot, Cline v4 and Kilo Code.',
    canonical: 'https://codingplan.org/en/agents',
    locale: 'en',
    ogType: 'website',
  },
  hero: {
    badge: 'Agents Hub · 8 Major Harnesses',
    title: 'AI Coding Agents',
    highlight: 'Pricing, Models & BYOK Rules',
    description: 'Late 2026 reshaped the coding agent landscape: Google Antigravity replaced Gemini CLI, Cursor switched to The X Subscription, Roo Code sunset in favor of Kilo Code, and GitHub Copilot moved to AI Credits.',
    stats: [
      { value: '8', label: 'Agent deep dives' },
      { value: 'BYOK', label: 'Open-source & CLI' },
      { value: 'Dec 2026', label: 'Verified policies' },
    ],
  },
  hubTitle: 'All English AI Coding Agent Guides',
  hubLayout: 'cards-lg',
  hubItems: [
    { href: '/en/agents/antigravity', kind: 'Google Agent-First', title: 'Google Antigravity', description: 'Replaces Gemini CLI · Orchestrator & /swarm, Pro $19.99 includes Gemini 4 + Claude 5.5', mark: 'AG', color: '#2563EB' },
    { href: '/en/agents/claude-code', kind: 'Anthropic Official', title: 'Claude Code', description: 'v2.1.341+ Desktop, Cloud Sessions, Agent Teams & Mods · Pro/Max/Ultra or BYOK', mark: 'CC', color: '#D97757' },
    { href: '/en/agents/codex', kind: 'OpenAI Official', title: 'OpenAI Codex', description: 'Rust CLI, Desktop, Cloud & Auto-review · GPT-6.2 & wire_api="responses" BYOK', mark: 'CD', color: '#10A37F' },
    { href: '/en/agents/opencode', kind: '230K-Star MIT', title: 'OpenCode 2.0', description: 'Vendor-neutral open-source agent + OpenCode Go ($10/mo) for 37 live models', mark: 'OC', color: '#06B6D4' },
    { href: '/en/agents/cursor', kind: 'Oct 12 X Subscription', title: 'Cursor', description: 'Plus $8 to Ultra $200 · Weekly pool covers Grok/Composer 2.5 only; BYOK requires $30+', mark: 'CU', color: '#111827' },
    { href: '/en/agents/github-copilot', kind: 'GitHub AI Credits', title: 'GitHub Copilot', description: 'Pro $10 to Max $100 · Built-in Claude Code & Codex agents + login-free CLI BYOK', mark: 'GH', color: '#1F2937' },
    { href: '/en/agents/cline', kind: 'Full-Stack OSS', title: 'Cline v4', description: 'IDE, CLI, Desktop, Cloud (10 parallel PRs), Kanban & optional $9.99 ClinePass', mark: 'CL', color: '#F59E0B' },
    { href: '/en/agents/kilo-code', kind: 'Roo Code Successor', title: 'Kilo Code', description: 'Rebuilt on OpenCode MIT with direct ~/.roo/ migration & zero-markup BYOK', mark: 'KC', color: '#7C3AED' },
  ],
  sections: [
    {
      title: 'How to pick your agent stack',
      cards: [
        { icon: '⌨️', title: 'Terminal & multi-agent', description: 'Claude Code, OpenCode 2.0, Codex CLI and Antigravity CLI (agy).' },
        { icon: '🪟', title: 'All-in-one IDE', description: 'Google Antigravity ($19.99 Gemini 4 + Claude 5.5) or GitHub Copilot Pro+ ($39).' },
        { icon: '🔓', title: 'Zero-markup BYOK', description: 'OpenCode 2.0, Cline v4 and Kilo Code connect to Z.ai GLM, MiniMax, Kimi or OpenCode Go with zero markup.' },
      ],
    },
  ],
  faqs: [
    { question: 'Why is Cursor no longer the default BYOK IDE?', answer: 'Under Cursor’s Oct 12 X Subscription, Plus ($8) blocks BYOK and third-party models bill API rates from prompt #1; Premium ($30+) is required for BYOK. OpenCode, Cline and Kilo Code offer zero-markup BYOK for free.' },
  ],
  related: [
    { kind: 'Ranking', title: 'AI Coding Plan Leaderboard', description: 'Rank global plans by entry price & limits.', href: '/en/leaderboard' },
    { kind: 'Deals', title: 'Verified Dec 2026 Deals', description: 'Save on Z.ai GLM, OpenCode Go, Kimi & more.', href: '/en/deals' },
    { kind: 'Hub', title: 'Frontier Coding Models (EN)', description: 'Compare the 8 Q4 2026 flagships.', href: '/en/models' },
  ],
})
