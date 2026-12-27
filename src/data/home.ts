/**
 * [INPUT]: 依赖 types 的首页领域类型与 seo 的结构化数据构造函数
 * [OUTPUT]: 对外提供中文 9 平台与英文 6 平台首页最新数据、SEO 基线标题与描述、推广参数与 sponsored 标记、FAQ 与 JSON-LD
 * [POS]: data 的首页唯一数据源，同时驱动可见内容、标题结构与 JSON-LD
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { FaqItem, HomePageData, PlatformSummary } from '../types'
import { buildFaqJsonLd, buildHomeJsonLd } from './seo'

const zhFaqs: FaqItem[] = [
  { question: 'GLM Coding Plan 支持哪些模型？', answer: '智谱 GLM Coding Plan 全档支持 11/23 上线的 Loop Transformer 新旗舰 GLM-5.4（原生多模态，系数仅为 5.3 的 2/3 即 1.5 倍用量）、GLM-5.3 与 GLM-5.3-Flash（至 2027/1/31 限时 5 折等效 2 倍额度）。GLM-5.3 与 5.3-Flash 均保留可选，不会强制替换。' },
  { question: 'GLM Coding Plan 现在的价格是多少？', answer: '智谱 GLM Coding Plan 连续包月价：Lite ¥118/月、Pro ¥538/月、Max ¥1,078/月；连续包季 8 折（¥94.4/¥430.4/¥862.4/月），连续包年 7 折低至 ¥82.6/¥376.6/¥754.6/月。采用 5 小时 + 每周双窗口积分制，非高峰（含周末全天）享 5 折抵扣。' },
  { question: '什么是 Coding Plan？', answer: 'Coding Plan 是面向 AI 编程工具的订阅套餐。订阅后可在 Claude Code、Codex、OpenCode、Cursor、Cline、Kilo Code 等工具中使用旗舰模型，按月/季/年付费并以滚动窗口、周积分或月度 Credits 管理额度。挑选 Coding Plan 时，先确认常用 Agent 工具与月用量，再对比各平台详情页的价格与额度口径。' },
  { question: 'Coding Plan 支持哪些编程 Agent 工具？', answer: '大多数国内 Coding Plan 支持 Claude Code、OpenCode、Cline、Kilo Code、TRAE、Qoder、WorkBuddy、ZCode 与 Codex CLI 等（注意原 Roo Code 已于 2026/5 停服归档，Cursor 10 月切换 X Subscription 后 BYOK 仅限 Premium $30+ 档）。' },
  { question: '5小时限额 / 每周积分 / 无 5h 限额有什么区别？', answer: '不同平台窗口规则差异极大：智谱采用 5h+周双窗积分；MiniMax M Plan 中 M4 仅占周额度无 5h 限，Scale 全模型免 5h 限；Kimi 新套餐取消周限额改为 5h+月共享池；小米 MiMo 全档无 5h 与周限额；Claude Ultra 已验证账号与 ChatGPT Pro 也均取消了 5 小时限额。' },
  { question: '一次提问会消耗多少额度？', answer: '在多步 Agent 工作流中，一次用户指令往往触发探索、检索、编辑、跑测与修复等 5 至 30 次以上模型调用，实际消耗取决于模型思考强度、上下文长度与缓存命中率。' },
  { question: '2026 年底哪个 Coding Plan 性价比最高？', answer: '低价尝鲜首选火山方舟 Agent Plan Small（首两月 ¥9.9，至 2027/3/31，含 GLM-5.4 / K3.1 Pro / M4）或阿里云百炼 Token Plan Lite（新客首月 ¥19.5，常规 ¥39，含 Qwen4-Max）；免 5h 限额选小米 MiMo（¥39 起）；多模型国际通用选 OpenCode Go（$10/月，37 款模型含 GLM-5.4/M4/K3.1 Pro）；重度主力看智谱 GLM 包年（¥82.6 起）或百炼 Pro（¥312/月 200K Credits）。' },
  { question: 'Kimi Code Plan 新版和 K3.1 Pro 有什么变化？', answer: 'Kimi 新会员为 Go ¥49（不含编程）/ Plus ¥99 / Pro ¥199 / Max ¥699 / Ultra ¥1,399，取消周限额并支持永不过期加油包；10/23 发布的开源旗舰 K3.1 Pro 已成为主力（Pro 起解锁 1M 上下文与高速版），旧版 K3 将于 2026/12/18 下线。' },
  { question: '可以退款吗？', answer: '各平台政策不同，大部分已激活订阅不支持退款。建议先用低档月付或首购优惠验证工作流与消耗速度，再考虑包季或包年折扣。' },
  { question: 'Coding Plan 能在手机上用吗？', answer: '可以。除了 Claude Code Cloud Sessions、TRAE/Qoder 移动端与 Antigravity Remote Control 外，开源移动客户端 kkcode.app 支持 iOS 与 Android，填入 OpenCode 或任意兼容 Coding Plan API Key 即可在手机上续写开发会话。' },
]

const zhPlatforms: PlatformSummary[] = [
  {
    id: 'chatgpt', name: 'ChatGPT / Codex', heading: 'ChatGPT · GPT-6.2 Astra / Sol 与 Pro 翻倍', subtitle: 'OpenAI 11/17 发布 GPT-6.2，10/29 起 Pro 三档用量翻倍且赠等额月度 API 额度', accent: 'green',
    models: ['GPT-6.2 Astra', 'GPT-6.2 Sol', 'GPT-6.1 Terra', 'GPT-6 Luna'], entryPrice: '$8/月', quota: 'Plus 5h+周 · Pro 无 5h 限',
    plans: [
      { name: 'Plus', badge: '主力入门', price: '$20', unit: '/月', note: 'Go $8/月仅含桌面端 GPT-6 Luna', details: ['全端 Codex 支持 GPT-6.2 Astra & Sol', '5h + 周窗口，支持买 Credits 续杯', 'CLI 需 v0.166.0+，含免费 Auto-review'], featured: true },
      { name: 'Pro 100 / 200 / 500', badge: '用量翻倍', price: '$100–$500', unit: '/月', note: '各含 $100/$200/$500 月度 API Credits', details: ['无 5 小时限额，10/29 起额度全面翻倍', 'Pro 200 含 GPT-6.2 Sol Ultrafast（4.5×）', 'Pro 500 全含 Astra & Sol Ultrafast'], featured: true },
    ],
    tools: ['Codex CLI', 'Codex Desktop', 'VS Code', 'Codex Cloud'], features: ['GPT-6.2 Astra/Sol', 'Pro 用量翻倍', 'Ultrafast 4.5×'],
    cta: { label: '加企业微信咨询', contact: true },
  },
  {
    id: 'claude', name: 'Claude', heading: 'Claude · Fable 5.2 / Opus 5.5 与 Ultra 订阅', subtitle: 'Anthropic 10/30 将 Max 20x 更名 Ultra（免 5h 限），Max/Ultra 赠 $100/$200 月 API 额度', accent: 'red',
    models: ['Fable 5.2', 'Opus 5.5', 'Sonnet 5.5', 'Haiku 5.5'], entryPrice: '$20/月', quota: 'Max 5× · Ultra 10× 周且免 5h 限',
    plans: [
      { name: 'Pro', price: '$20', unit: '/月', note: '年付折合 $17/月（$200/年）', details: ['含 Claude Code 与 Opus/Sonnet/Haiku 5.5', 'Fable 5.2 需另启按量 Usage Credits', '1M 上下文 + Cloud Sessions / Plugins'], featured: true },
      { name: 'Max / Ultra', badge: '重度畅用', price: '$100 / $200', unit: '/月', note: '原 Max 5x / 20x，赠 $100/$200 API Credits', details: ['Max 5× 用量；Ultra 已验证账号取消 5h 限额', 'Fable 5.2 最高可占周额度 50%', '高流量优先保障与 Agent Teams'], featured: true },
    ],
    tools: ['Claude Code CLI', 'Desktop', 'VS Code', 'JetBrains', 'Cloud'], features: ['Fable 5.2', 'Ultra 免 5h 限', '月赠 API 额度'],
    cta: { label: '加企业微信咨询', contact: true },
  },
  {
    id: 'antigravity', name: 'Google Antigravity', heading: 'Google Antigravity · Pro $19.99 兼得 Gemini 4 与 Claude 5.5', subtitle: 'Google 官方 Agent-First 平台（替代 Gemini CLI），内置 Orchestrator 与 /swarm，Free 档即可用 Gemini 4 Hydrogen', accent: 'cyan',
    models: ['Gemini 4 Neon', 'Gemini 4 Carbon', 'Gemini 4 Hydrogen', 'Claude Opus/Sonnet 5.5'], entryPrice: '$0 / $19.99', quota: 'Free 周刷 · Pro 5h · Ultra 5×/20×',
    plans: [
      { name: 'Individual Free', badge: '免费体验', price: '$0', unit: '/月', details: ['含 Gemini 4 Hydrogen + 无限 Tab 补全', 'App / IDE / CLI（agy）全端可用', '基础额度每周刷新'] },
      { name: 'Google AI Pro', badge: '海外 $20 神价', price: '$19.99', unit: '/月', note: '年付 $199.99 · 含 5TB 云盘', details: ['解锁 Gemini 4 Neon/Carbon + Claude 5.5', '每 5 小时刷新 + Orchestrator 自定义', 'Ultra 5x $99.99 / 20x $199.99'], featured: true },
    ],
    tools: ['Antigravity App', 'IDE', 'CLI (agy)', 'VS Code', 'JetBrains'], features: ['Gemini 4 + Claude', 'Orchestrator', '/swarm 并行'],
    cta: { label: '查看详情', href: 'https://antigravity.google/pricing/', detailHref: '/plans/antigravity' },
  },
  {
    id: 'aliyun', name: '阿里云百炼', heading: '阿里云百炼 Token Plan · Qwen4-Max 上线，Pro 直降 ¥312', subtitle: '11/09 全面扩容为四档月度 Credits（20K–200K），新客首月 ¥19.5 起，新增 Qwen4-Max 与 GLM-5.4', accent: 'orange',
    models: ['Qwen4-Max', 'GLM-5.4', 'DeepSeek-V4.1-Flash', 'Qwen3.8-Max/Flash', 'Wan 3.0'], entryPrice: '¥19.5/月起', quota: '20K–200K Credits/月',
    plans: [
      { name: 'Lite / Essential', badge: '新客首月 5 折', price: '¥39 / ¥79', unit: '/月', note: '新客首月 ¥19.5 / ¥39.5（至 2027/1/1）', details: ['每月 20,000 / 45,000 Credits', '全档支持 Qwen4-Max 与 GLM-5.4', '夜间 Qwen3.8 4 折 · DeepSeek 5 折'] },
      { name: 'Standard', badge: '推荐 · 含 Harness', price: '¥139', unit: '/月', note: '80,000 Credits/月（原 45K）', details: ['3–4 Agent 并发 + 附赠 Harness 权益', '搜索/网页解析/代码解释器独立免费额度', '支持 ¥100 / 20K Credits 用量包'], featured: true },
      { name: 'Pro', badge: '原 ¥499 直降', price: '¥312', unit: '/月', note: '200,000 Credits/月 · 6–8 Agent 并发', details: ['较原 ¥499 直降 ¥187 且扩容', '高配 Harness 权益 + 夜间 4~5 折', '另有团队版（¥150 起含 K3.1 Pro）'] },
    ],
    tools: ['Qoder', 'Qwen Code', 'Claude Code', 'Cursor', 'Cline', 'OpenCode'], features: ['Qwen4-Max', 'Pro 直降 ¥312', '含 GLM-5.4', 'Harness 权益'],
    cta: { label: '查看详情', href: 'https://www.aliyun.com/benefit/scene/codingplan?source=5176.29345612&userCode=j0hv8tuh', detailHref: '/plans/aliyun', sponsored: true },
  },
  {
    id: 'opencode-go', name: 'OpenCode Go', heading: 'OpenCode Go / Plus / Teams · 37 款模型 $10 起', subtitle: '已收录 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4 Max、DeepSeek V4.1、Step-5 与 4 款免费模型', accent: 'slate',
    models: ['GLM-5.4', 'MiniMax M4', 'Kimi K3.1 Pro', 'Qwen4 Max', 'DeepSeek V4.1', 'Step-5'], entryPrice: '$10/月', quota: '共享池 $15–$400/模型 · 4 款免费兜底',
    plans: [
      { name: 'Go', badge: '年付 $9/月', price: '$10', unit: '/月', details: ['37 款模型共享池（GLM-5.3 达 $200）', '5h 20% / 周 50% / 月 100%', '超限仍可无限用 4 款免费模型'], featured: true },
      { name: 'Go Plus', badge: '2×–4× 额度', price: '$40', unit: '/月', note: '年付 $36/月 · Teams $20/人/月', details: ['GLM-5.4 / M4 / Qwen4 Max 提至 $60', 'GLM-5.3 达 $400、DS V4.1 达 $200', '认证兼容 Claude Code / Codex 等 8+ 工具'] },
    ],
    tools: ['OpenCode', 'Claude Code', 'Codex CLI', 'Hermes', 'ZCode', 'Kilo Code'], features: ['37 款模型', 'Go/Plus/Teams', '8+ 工具认证'],
    cta: { label: '查看详情', href: 'https://opencode.ai/go?ref=JBT5KJRCD4', detailHref: '/plans/opencode-go', sponsored: true },
  },
  {
    id: 'zhipu', name: '智谱 GLM', heading: '智谱 GLM Coding Plan · GLM-5.4 上线，包年 ¥82.6 起', subtitle: 'Loop Transformer 新旗舰 GLM-5.4 全档可用（1.5× 用量），GLM-5.3-Flash 至 2027/1/31 5 折，非高峰再 5 折', accent: 'blue',
    models: ['GLM-5.4', 'GLM-5.3', 'GLM-5.3-Flash'], entryPrice: '¥82.6/月起', quota: '2K–28K 积分/5h · 10K–140K/周',
    plans: [
      { name: 'Lite', price: '¥118', unit: '/月', note: '包季 ¥94.4/月 · 包年 7 折 ¥82.6/月', details: ['5h 2,000 · 每周 10,000 积分（无月上限）', 'GLM-5.4 系数降至 5.3 的 2/3（1.5× 用量）', '内置 4 类专属 MCP + 20+ 工具支持'] },
      { name: 'Pro', badge: '推荐', price: '¥538', unit: '/月', note: '包季 ¥430.4/月 · 包年 7 折 ¥376.6/月', details: ['5h 12,000 · 每周 60,000 积分（6× Lite）', '更快生成速度与高峰期保障', '支持另购 10K/30K/70K 积分加油包'], featured: true },
      { name: 'Max', price: '¥1,078', unit: '/月', note: '包季 ¥862.4/月 · 包年 7 折 ¥754.6/月', details: ['5h 28,000 · 每周 140,000 积分（14× Lite）', '首发接入最新旗舰与高峰专属优先', '另有团队版（¥598/¥1,198 每席每月）'] },
    ],
    tools: ['ZCode', 'Claude Code', 'Cursor', 'OpenClaw', 'OpenCode', 'Cline', 'Kilo Code'], features: ['GLM-5.4 1.5×', '4 类 MCP', '包年 7 折', '非高峰 5 折'],
    cta: { label: '查看详情', href: 'https://www.bigmodel.cn/glm-coding?ic=TOFGVCLIVG', detailHref: '/plans/zhipu', sponsored: true },
  },
  {
    id: 'minimax', name: 'MiniMax', heading: 'MiniMax M Plan · M4 上线免 5h 限，新增 Scale 档', subtitle: 'Go / Explore / Build / Scale 四档（年付买 10 送 2），M4 仅扣周额度，MiniMax Code 闲时翻倍', accent: 'orange',
    models: ['MiniMax M4', 'M3.1 Flash', 'H3 视频/图像', '语音模型'], entryPrice: '¥49/月', quota: '1× / 3× / 12× / 33× 周池 · M4 无 5h 限',
    plans: [
      { name: 'Go', price: '¥49', unit: '/月', note: '年付 ¥490/年（买 10 送 2）', details: ['支持 M4（仅周限额）与 M3.1 Flash（200+ TPS）', '含图像与语音模型，不含 H3 视频', 'API Key 接入 Claude Code / Codex / OpenCode'] },
      { name: 'Explore', badge: '日常主力', price: '¥119', unit: '/月', note: '年付 ¥1,190/年 · 3× Go 用量', details: ['解锁 H3 视频与 H3 Image Highspeed', 'MiniMax Code 端内 23:00–09:00 额度翻倍', '支持 1 年有效积分包兜底'], featured: true },
      { name: 'Build / Scale', badge: '重度 · 免 5h 限', price: '¥469 / ¥1,299', unit: '/月', note: '12× / 33× Go 用量 · 年付 10 个月价', details: ['Scale 全模型（含 M3.1 Flash）无 5h 限额', '高峰期优先访问与全模态权益', '订阅与按量 API 余额完全隔离'] },
    ],
    tools: ['MiniMax Code', 'Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Cline'], features: ['MiniMax M4', 'M4 免 5h 限', 'Scale 33×', '闲时翻倍'],
    cta: { label: '查看详情', href: 'https://platform.minimaxi.com/subscribe/token-plan?code=GhZIakShS0&source=link', detailHref: '/plans/minimax', sponsored: true },
  },
  {
    id: 'kimi', name: 'Kimi', heading: 'Kimi 新会员套餐 · K3.1 Pro 开源旗舰，无周限额', subtitle: 'Plus ¥99 起含 Kimi Code 与 K3.1 Pro，Pro ¥199 解锁 1M 上下文与高速版，支持永不过期加油包', accent: 'purple',
    models: ['Kimi K3.1 Pro', 'K3.1 Pro Highspeed', 'K2.8 Preview'], entryPrice: '¥99/月起（编程）', quota: '5h 滚动 + 月共享池 · 取消周限额',
    plans: [
      { name: 'Plus', badge: '编程起步', price: '¥99', unit: '/月', note: '包年 ¥948（¥79/月）· Go ¥49 不含编程', details: ['支持 Kimi Code 与 K3.1 Pro（256K）', 'K2.8 Preview 直接开放 1M 上下文', '取消周限额 · 支持 ¥25 起永不过期加油包'], featured: true },
      { name: 'Pro', badge: '1M + 高速版', price: '¥199', unit: '/月', note: '包年 ¥1,908（¥159/月）· 4× 额度', details: ['解锁 K3.1 Pro 1M 上下文与 Highspeed 高速版', '目标模式与专属 Kimi Claw', '旧版 K3 将于 12/18 下线'] },
      { name: 'Max / Ultra', price: '¥699 / ¥1,399', unit: '/月', note: '14× / 28× 额度 · 包年省至 ¥3,360', details: ['4 个 Agent 并行 · 100 项目 · 50GB 存储', '网页端 1M 超长对话权益', '适配 Kimi Code CLI / Claude Code / Codex'] },
    ],
    tools: ['Kimi Code CLI', 'Kimi Code Desktop', 'VS Code', 'Claude Code', 'Codex CLI', 'OpenCode'], features: ['K3.1 Pro 开源', '取消周限额', '永不过期加油包'],
    cta: { label: '查看详情', href: 'https://www.kimi.com/code', detailHref: '/plans/kimi' },
  },
  {
    id: 'volcengine', name: '火山引擎方舟', heading: '火山引擎方舟 · Agent Plan 首两月 ¥9.9 起，15+ 旗舰模型', subtitle: 'Coding Plan 恢复 ¥40/¥200；升级版 Agent Plan 首两月 2.5 折延至 2027/3/31，含 GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）', accent: 'cyan',
    models: ['GLM-5.4', 'Kimi-K3.1-Pro', 'MiniMax-M4', 'DeepSeek-V4.1-Flash', 'Doubao-Seed-Evolving', 'Auto'], entryPrice: '¥9.9/月起', quota: 'Agent Plan 20K–500K AFP/月',
    plans: [
      { name: 'Agent Small', badge: '首两月 ¥9.9', price: '¥40', unit: '/月', note: '2.5 折至 2027/3/31 · 受邀再 9.5 折至 12/31', details: ['20,000 AFP/月（5h 2K / 周 7K）', '全含 GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）', '含生图/语音 + 5 大 Harness + 可选超额后付费'], featured: true },
      { name: 'Agent Medium', badge: '首两月 ¥49.9', price: '¥200', unit: '/月', note: '5× Small · Coding Plan Lite/Pro ¥40/¥200', details: ['100,000 AFP/月 · 解锁 Computer Use（CUA）', '包季 9.7 折 / 包年 9.5 折', 'Large ¥500 / Max ¥1,000 另含 Seedance 视频'] },
    ],
    tools: ['Claude Code', 'Codex CLI', 'OpenCode', 'TRAE', 'Cursor', 'Cline', 'WorkBuddy'], features: ['15+ 旗舰模型', 'Agent 首购 ¥9.9', 'DS V4.1 3 折', '6 大 Harness'],
    cta: { label: '查看详情', href: 'https://www.volcengine.com/activity/codingplan?ac=MMAP8JTTCAQ2&rc=33BB3T98', detailHref: '/plans/volcengine-agent', sponsored: true },
  },
  {
    id: 'tencent-token-plan', name: '腾讯云 Token Plan', heading: '腾讯云 TokenHub Token Plan · Hy4 专属 ¥28 起 / 通用多模型 ¥39 起', subtitle: '旧版 Coding Plan 官方正式升级版，1 元 = 20 积分，支持混元 Hy4 / GLM-5.4 / MiniMax M4 / DeepSeek V4.1', accent: 'blue',
    models: ['混元 Hy4', 'Hy4 flash', 'GLM-5.4', 'MiniMax M4', 'DeepSeek-V4.1-Flash'], entryPrice: '¥28/月起', quota: '1 元 = 20 积分（560–11,980 分/月）',
    plans: [
      { name: 'Hy 专属版 Lite–Max', badge: '混元专享', price: '¥28–¥468', unit: '/月', details: ['560–9,360 积分/月，专跑混元 Hy4 / Hy4 flash', '可与通用版同时持有并共用 1 个 API Key', '原生预置 WorkBuddy / CodeBuddy 接入'] },
      { name: '通用版 Lite–Max', badge: '多模型聚合', price: '¥39–¥599', unit: '/月', details: ['780–11,980 积分/月，聚合 GLM-5.4 / M4 / DS V4.1', '月度积分用尽即停不转按量扣费', '支持 Claude Code / OpenCode / Cursor'], featured: true },
    ],
    tools: ['WorkBuddy', 'CodeBuddy', 'Claude Code', 'OpenCode', 'Cursor', 'Cline'], features: ['Hy4 正式版', '1 元=20 积分', '双线单 Key'],
    cta: { label: '查看详情', href: 'https://cloud.tencent.com/act/pro/tokenplan', detailHref: '/plans/tencent-token-plan' },
  },
  {
    id: 'xiaomi', name: '小米 MiMo', heading: '小米 MiMo Token Plan · V2.6 开源全模态，全档无 5h 限额', subtitle: 'MiMo-V2.6-Pro（1.02T MIT 开源）+ Pro/Max 限时 UltraSpeed，无 5h/周限额，夜间 0.8×，新增团队版', accent: 'orange',
    models: ['MiMo-V2.6-Pro', 'MiMo-V2.6-Flash', 'V2.6-Pro-UltraSpeed', 'V2.5 ASR/TTS'], entryPrice: '¥34/月起', quota: '41–820 亿 Credits/月 · 无 5h/周限',
    plans: [
      { name: 'Lite / Standard', price: '¥39 / ¥99', unit: '/月', note: '包年 88 折 ¥408 / ¥1,044 · 首购 88 折', details: ['41 亿 / 110 亿 Credits/月，无 5h/周限额', '支持 V2.6-Pro/Flash + 限时免费 TTS', '夜间 00:00–08:00 自动 0.8× 消耗'] },
      { name: 'Pro / Max', badge: '含 UltraSpeed', price: '¥329 / ¥659', unit: '/月', note: '包年 88 折 ¥3,468 / ¥6,948 · 同价团队版', details: ['380 亿 / 820 亿 Credits/月（9.3× / 20×）', '限时解锁 MiMo-V2.6-Pro-UltraSpeed 极速版', '无 5h/周限额，支持 MiMo Claw 加购'], featured: true },
    ],
    tools: ['OpenClaw', 'Codex CLI', 'Claude Code', 'MiMo Code', 'OpenCode', 'Kilo Code', 'Cline'], features: ['无 5h/周限额', 'MIT 开源 1T', '夜间 0.8×', '团队版同价'],
    cta: { label: '查看详情', href: 'https://platform.xiaomimimo.com/token-plan', detailHref: '/plans/xiaomi' },
  },
]

const enFaqs: FaqItem[] = [
  { question: 'What is a Coding Plan?', answer: 'A Coding Plan is a subscription bundling AI coding models and recurring usage quotas for agents such as Claude Code, Codex, OpenCode, Cursor, Cline and Kilo Code instead of unpredictable pay-per-token billing.' },
  { question: 'Which coding agents are supported?', answer: 'Most plans expose OpenAI or Anthropic-compatible endpoints for Claude Code, OpenCode, Cline, Kilo Code, Codex CLI, TRAE, Qoder and ZCode. Note that Roo Code was sunset in May 2026 and Cursor’s new X Subscription restricts BYOK to Premium ($30+).' },
  { question: 'Which plans have no 5-hour rolling cap?', answer: 'Claude Ultra ($200, verified accounts), ChatGPT Pro ($100/$200/$500), MiniMax M Plan Scale (and M4 on all M Plan tiers), and Xiaomi MiMo Token Plan all remove 5-hour limits. Kimi’s new plans remove weekly limits while keeping 5h + monthly pools.' },
  { question: 'What changed in Claude, GLM and MiniMax in late 2026?', answer: 'Anthropic launched Fable 5.2 (Nov 9) and renamed Max 20x to Ultra ($200, no 5h cap, +$200/mo API credits). Zhipu launched GLM-5.4 (Nov 23) with 1.5× effective usage vs 5.3. MiniMax launched M4 (Dec 3) and the Scale tier.' },
  { question: 'Which international plan offers the best value?', answer: 'OpenCode Go ($10/mo, $9 yearly) packs 37 live models including GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4 Max and DeepSeek V4.1 Flash. For dedicated single-vendor depth, Z.ai GLM starts at $12.6/mo yearly, Kimi Plus at $15/mo yearly, and Claude Pro at $17/mo yearly.' },
  { question: 'What is the latest GLM Coding Plan pricing?', answer: 'Z.ai charges Lite $18/mo ($12.6 yearly), Pro $80/mo ($56 yearly), Max $168/mo ($117.6 yearly), with 20% off quarterly and 30% off yearly. Off-peak usage deducts 50% fewer Credits, and GLM-5.3-Flash runs 50% off through Jan 31, 2027.' },
  { question: 'What is new in Kimi Code Plan?', answer: 'International memberships start at Plus $19/mo ($15 yearly) with Kimi Code and open-weights K3.1 Pro included; Pro ($39/mo) unlocks 1M context and Highspeed models. Weekly caps are removed and Extra Usage top-ups never expire.' },
  { question: 'Can I use a Coding Plan on my phone?', answer: 'Yes. Besides Claude Code Cloud Sessions and Antigravity Remote Control, the open-source mobile client kkcode.app (iOS & Android) connects to OpenCode and compatible Coding Plan API keys.' },
]

const enPlatforms: PlatformSummary[] = [
  {
    id: 'claude', name: 'Claude Code', heading: 'Claude Code · Fable 5.2, Opus 5.5 & Ultra', subtitle: 'Max 20x renamed to Ultra ($200, no 5h cap) on Oct 30; Max & Ultra include $100/$200 monthly API credits', accent: 'red',
    models: ['Fable 5.2', 'Opus 5.5', 'Sonnet 5.5', 'Haiku 5.5'], entryPrice: '$20/mo', quota: 'Pro / Max 5× / Ultra 10× (no 5h cap)',
    plans: [
      { name: 'Pro', price: '$20', unit: '/mo', note: '$17/mo annually ($200/yr)', details: ['Includes Claude Code & Cowork', 'Opus 5.5, Sonnet 5.5 & Haiku 5.5', 'Fable 5.2 via Usage Credits'] },
      { name: 'Max', badge: '+$100 API', price: '$100', unit: '/mo', note: 'Formerly Max 5x', details: ['5× Pro usage + Fable up to 50% weekly cap', '$100/mo Claude Platform API credits', 'Peak-hour priority'], featured: true },
      { name: 'Ultra', badge: 'No 5h cap', price: '$200', unit: '/mo', note: 'Formerly Max 20x', details: ['No 5-hour limit on verified accounts', '10× Pro weekly cap + $200/mo API credits', 'Highest priority & Agent Teams'] },
    ], tools: ['Claude Code CLI', 'Desktop', 'VS Code', 'JetBrains', 'Cloud'], features: ['Fable 5.2', 'Ultra no 5h cap', 'Monthly API credits'],
    cta: { label: 'View Claude plans', href: 'https://claude.com/pricing', detailHref: '/en/plans/claude' },
  },
  {
    id: 'antigravity', name: 'Google Antigravity', heading: 'Google Antigravity · Gemini 4 + Claude 5.5 from $19.99/mo', subtitle: 'Google’s official agent-first platform (App / IDE / CLI / SDK) bundled with Google AI Free, Pro & Ultra 5x/20x', accent: 'cyan',
    models: ['Gemini 4 Neon', 'Gemini 4 Carbon', 'Gemini 4 Hydrogen', 'Claude Opus/Sonnet 5.5'], entryPrice: '$0 / $19.99', quota: 'Free weekly · Pro 5h · Ultra 5×/20×',
    plans: [
      { name: 'Free', price: '$0', unit: '/mo', details: ['Gemini 4 Hydrogen + unlimited Tab', 'App, IDE & CLI (agy)', 'Weekly refreshed quota'] },
      { name: 'Google AI Pro', badge: 'Best $20 value', price: '$19.99', unit: '/mo', note: '$199.99/yr · 5TB storage', details: ['Gemini 4 Neon/Carbon + Claude 5.5', '5h refresh + Orchestrator & /swarm'], featured: true },
      { name: 'Ultra 5x / 20x', price: '$99.99 / $199.99', unit: '/mo', note: '20x incl. $100 Cloud/mo', details: ['5× / 20× Pro limits', 'Separate Gemini & Claude pools'] },
    ], tools: ['Antigravity App', 'IDE', 'CLI (agy)', 'VS Code', 'JetBrains'], features: ['Gemini 4 + Claude', 'Orchestrator', '/swarm'],
    cta: { label: 'View Antigravity plans', href: 'https://antigravity.google/pricing/', detailHref: '/en/plans/antigravity' },
  },
  {
    id: 'glm', name: 'GLM Coding Plan', heading: 'GLM Coding Plan · GLM-5.4 (1.5× Quota) from $18/mo', subtitle: 'Z.ai global plans · GLM-5.4 Loop Transformer live on all tiers · 5.3-Flash 50% off through Jan 31, 2027 · Yearly -30%', accent: 'blue',
    models: ['GLM-5.4', 'GLM-5.3', 'GLM-5.3-Flash'], entryPrice: '$12.6/mo', quota: '2K–28K Credits/5h · 10K–140K/wk',
    plans: [
      { name: 'Lite', price: '$18', unit: '/mo', note: 'Yearly $12.6/mo (-30%)', details: ['2,000 Credits/5h · 10,000/week', 'GLM-5.4 gives 1.5× tokens vs 5.3', '4 built-in MCP tools + 20+ tools'] },
      { name: 'Pro', badge: 'Best value', price: '$80', unit: '/mo', note: 'Yearly $56/mo (-30%)', details: ['12,000 Credits/5h · 60,000/week (6×)', '50% off-peak Credits deduction', 'Optional Credits Packs'], featured: true },
      { name: 'Max', price: '$168', unit: '/mo', note: 'Yearly $117.6/mo (-30%)', details: ['28,000 Credits/5h · 140,000/week (14×)', 'First access & peak priority', 'Full MCP suite'] },
    ], tools: ['ZCode', 'Claude Code', 'Cursor', 'OpenClaw', 'OpenCode', 'Cline', 'Kilo Code'], features: ['GLM-5.4 1.5×', '4 MCP tools', 'Yearly -30%', '50% off-peak'],
    cta: { label: 'Subscribe to GLM', href: 'https://z.ai/subscribe?ic=Q2I4GGSKVU', detailHref: '/en/plans/glm', sponsored: true },
  },
  {
    id: 'opencode-go', name: 'OpenCode Go', heading: 'OpenCode Go, Plus & Teams · 37 Live Models', subtitle: 'Go $10/mo ($9 yearly), Plus $40/mo, Teams $20/member · Includes GLM-5.4, MiniMax M4, K3.1 Pro, Qwen4 Max & Step-5', accent: 'slate',
    models: ['GLM-5.4', 'MiniMax M4', 'Kimi K3.1 Pro', 'Qwen4 Max', 'DeepSeek V4.1', 'Step-5'], entryPrice: '$10/mo', quota: 'Shared pool $15–$400/model + 4 free',
    plans: [
      { name: 'Go', badge: '$9/mo yearly', price: '$10', unit: '/mo', details: ['37 live models sharing one pool', 'GLM-5.3 up to $200, DS V4.1 $100', '4 unlimited free fallback models'], featured: true },
      { name: 'Go Plus / Teams', price: '$40 / $20', unit: '/mo', note: 'Plus 2×–4× limits · Teams per seat', details: ['GLM-5.4 / M4 / Qwen4 Max at $60 (Plus)', 'Teams adds +$5/mo per model + billing controls', 'Certified on Claude Code & Codex'] },
    ], tools: ['OpenCode', 'Claude Code', 'Codex CLI', 'Hermes', 'ZCode', 'Kilo Code'], features: ['37 live models', 'Go/Plus/Teams', '8+ harnesses'],
    cta: { label: 'Explore OpenCode Go', href: 'https://opencode.ai/go?ref=JBT5KJRCD4', detailHref: '/en/plans/opencode-go', sponsored: true },
  },
  {
    id: 'minimax', name: 'MiniMax', heading: 'MiniMax M Plan · M4 (No 5h Cap) & Scale Tier', subtitle: 'International Go, Explore, Build & Scale (10-for-12 yearly) · 2× off-peak usage in MiniMax Code', accent: 'orange',
    models: ['MiniMax M4', 'M3.1 Flash', 'H3 Video/Image', 'Speech'], entryPrice: '$22/mo', quota: '1× / 3× / 7.5× / 11.5× · M4 weekly-only',
    plans: [
      { name: 'Go', price: '$22', unit: '/mo', note: '$220/year', details: ['M4 (weekly limit only), M3.1 Flash', 'Image & speech, no video'] },
      { name: 'Explore', badge: 'Popular', price: '$55', unit: '/mo', note: '$550/year · 3× Go', details: ['Unlocks H3 Video & Image Highspeed', '2× off-peak in MiniMax Code'], featured: true },
      { name: 'Build / Scale', price: '$132 / $200', unit: '/mo', note: '7.5× / 11.5× Go', details: ['Scale removes 5h cap on ALL models', 'Peak priority + 1-yr credit packs'] },
    ], tools: ['MiniMax Code', 'Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Cline'], features: ['MiniMax M4', 'No 5h cap on M4', 'Scale $200', 'Off-peak 2×'],
    cta: { label: 'Subscribe to MiniMax', href: 'https://platform.minimax.io/subscribe/token-plan', detailHref: '/en/plans/minimax' },
  },
  {
    id: 'kimi', name: 'Kimi Code', heading: 'Kimi Code · K3.1 Pro Open Flagship from $19/mo', subtitle: 'Global Plus to Ultra with no weekly cap, 1M context on Pro+, and non-expiring Extra Usage', accent: 'purple',
    models: ['Kimi K3.1 Pro', 'K3.1 Pro Highspeed', 'K2.8 Preview'], entryPrice: '$19/mo', quota: '5h rolling + monthly shared pool',
    plans: [
      { name: 'Plus', badge: 'Entry', price: '$19', unit: '/mo', note: '$15/mo yearly', details: ['Kimi Code + K3.1 Pro (256K)', 'K2.8 Preview 1M context'], featured: true },
      { name: 'Pro', badge: '1M + Fast', price: '$39', unit: '/mo', note: '$31/mo yearly · 2× quota', details: ['K3.1 Pro 1M context & Highspeed', 'Goal Mode & Kimi Claw'] },
      { name: 'Max / Ultra', price: '$99 / $199', unit: '/mo', note: '5× / 10× quota', details: ['4 concurrent Agents · 100 projects', 'Non-expiring Extra Usage ($10 min)'] },
    ], tools: ['Kimi Code CLI', 'Desktop', 'VS Code', 'Claude Code', 'Codex CLI', 'OpenCode'], features: ['K3.1 Pro 65.7% TB4', 'No weekly cap', 'Non-expiring top-up'],
    cta: { label: 'Start with Kimi', href: 'https://www.kimi.com/code?track_id=a7532112-efe3-4c65-a4e5-ae441848b1c5', detailHref: '/en/plans/kimi', sponsored: true },
  },
  {
    id: 'qwen', name: 'Qwen Token Plan', heading: 'Qwen Token Plan · Qwen4-Max GA & Pro Cut to ¥312', subtitle: 'Upgraded Nov 9 to 4 monthly Credits tiers (20K–200K/mo), Qwen4-Max, GLM-5.4 & overnight 0.4×–0.5×', accent: 'orange',
    models: ['Qwen4-Max', 'GLM-5.4', 'DeepSeek-V4.1-Flash', 'Qwen3.8-Max', 'Wan 3.0'], entryPrice: '¥19.5/mo', quota: '20K–200K Credits/month',
    plans: [
      { name: 'Lite / Essential', badge: '50% 1st mo', price: '¥39 / ¥79', unit: '/mo', note: 'New user ¥19.5 / ¥39.5', details: ['20K / 45K Credits/month', 'Qwen4-Max & GLM-5.4 included'] },
      { name: 'Standard', badge: 'Recommended', price: '¥139', unit: '/mo', note: '80K Credits/mo', details: ['3–4 concurrent Agents', 'AgentStudio Harness perks included'], featured: true },
      { name: 'Pro', badge: 'Cut from ¥499', price: '¥312', unit: '/mo', note: '200K Credits/mo', details: ['6–8 concurrent Agents', 'Overnight Qwen3.8 0.4× / DS 0.5×'] },
    ], tools: ['Qoder', 'Qwen Code', 'Claude Code', 'Cursor', 'Cline', 'OpenCode'], features: ['Qwen4-Max GA', 'Pro ¥312', 'GLM-5.4 added', 'Harness perks'],
    cta: { label: 'Subscribe to Qwen', href: 'https://www.alibabacloud.com/en/campaign/ai-scene-coding?_p_lc=1', detailHref: '/en/plans/qwen' },
  },
]

function makeHome(locale: 'zh-CN' | 'en', platforms: PlatformSummary[], faqs: FaqItem[]): HomePageData {
  const isEn = locale === 'en'
  const title = isEn
    ? 'AI Coding Plan Comparison 2026 - Claude, GLM, MiniMax & More'
    : 'Coding Plan 对比 2026：ChatGPT/Claude/GLM/Kimi 横评'
  const description = isEn
    ? 'Compare 2026 AI coding plans: Claude Ultra, GLM-5.4, MiniMax M4, Kimi K3.1 Pro, Qwen4-Max and OpenCode Go. Live pricing, limits and agents side by side.'
    : '2026 年 12 月 11 家 AI Coding Plan 横评：Antigravity、方舟 Agent、百炼、腾讯云、智谱 GLM-5.4、MiniMax M4 与 Kimi K3.1 Pro 价格额度对比。'
  const canonical = isEn ? 'https://codingplan.org/en' : 'https://codingplan.org'
  const seo = {
    title, description, canonical, locale,
    alternates: [
      { lang: 'zh-CN', href: 'https://codingplan.org' },
      { lang: 'en', href: 'https://codingplan.org/en' },
      { lang: 'x-default', href: 'https://codingplan.org' },
    ],
    jsonLd: [buildHomeJsonLd(title, description, canonical, locale, platforms), buildFaqJsonLd(faqs)],
  } satisfies HomePageData['seo']

  return {
    locale, seo,
    nav: isEn
      ? { language: '中文', languageHref: '/' }
      : { language: 'EN', languageHref: '/en' },
    hero: isEn
      ? { badge: 'DEC 2026 AI CODING SUBSCRIPTIONS', title: 'AI Coding Plans', highlight: 'Compared Side by Side', description: 'Live December 2026 comparison of 7 international plans, frontier models (Fable 5.2, GPT-6.2, Gemini 4 Neon, GLM-5.4, MiniMax M4, K3.1 Pro, Qwen4-Max) and agent compatibility.', stats: [{ value: '7', label: 'Platforms' }, { value: '$9', label: 'Lowest yearly/mo' }, { value: '16', label: 'EN Model & Agent guides' }] }
      : { badge: '2026 年 12 月最新 AI 编程订阅指南', title: 'AI Coding Plan', highlight: '全面对比', description: '一站核对 11 家平台最新 Coding Plan 价格、2026 Q4 旗舰模型（GLM-5.4 / MiniMax M4 / K3.1 Pro / Qwen4-Max / GPT-6.2 / Fable 5.2 / Gemini 4）、额度口径与 12 款主流编程 Agent 适配。', stats: [{ value: '11', label: '平台横评' }, { value: '¥9.9', label: '方舟 Agent 首购' }, { value: '17+12', label: '模型与 Agent 专页' }] },
    comparison: isEn
      ? { title: 'Quick Comparison', description: 'Current entry points, flagship models and quota structures at a glance.', columns: ['Platform', 'Entry price', 'Models', 'Usage', 'Status'] }
      : { title: '快速对比', description: '先看各款 Coding Plan 的起步价、2026 Q4 旗舰模型和额度口径，再进详情页核对最新限制。', columns: ['平台', '起步价', '核心模型', '额度口径', '状态'] },
    platformsTitle: isEn ? 'Detailed Plans' : '详细方案',
    platformsDescription: isEn ? 'Compare tiers, limits and supported agents verified in December 2026.' : '展开查看每家 Coding Plan 的档位价格、额度口径与支持工具，数据与各平台详情页及模型/Agent 专页保持同源。',
    platforms,
    faqTitle: isEn ? 'Frequently Asked Questions' : '常见问题',
    faqs,
    promotion: isEn
      ? { eyebrow: 'MOBILE OPEN SOURCE CLIENT', title: 'Got your Coding Plan? Code on mobile with kkcode.app', description: 'kkcode.app connects OpenCode and compatible providers on iOS and Android.', features: ['iOS & Android', 'Multiple models', 'OpenCode compatible'], cta: 'Learn more about kkcode.app' }
      : { eyebrow: '移动端开源客户端', title: '选好了 Coding Plan？ 用 kkcode.app 在手机上写代码', description: 'kkcode.app 是 OpenCode 移动客户端，可在 iOS 和 Android 上连接兼容的模型服务。', features: ['iOS / Android', '多模型切换', '兼容 OpenCode'], cta: '了解 kkcode.app' },
    footerDisclaimer: isEn
      ? 'Prices and quotas can change. Verify current details on the provider website. Some links are affiliate links.'
      : '价格和额度可能随时变化，请以各平台官网为准。本站部分链接为推广链接。',
  }
}

export const zhHome = makeHome('zh-CN', zhPlatforms, zhFaqs)
export const enHome = makeHome('en', enPlatforms, enFaqs)
