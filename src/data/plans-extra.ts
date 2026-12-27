/**
 * [INPUT]: 依赖 types 的详情页领域类型、seo 的结构化数据构造函数与 plan-alternates 的 zh 侧 hreflang 映射
 * [OUTPUT]: 对外提供 3 个新增中文一级平台详情页数据（Google Antigravity / 腾讯云 TokenHub Token Plan / 火山方舟 Agent Plan）
 * [POS]: data 的扩展中文平台详情数据源，由 plans.ts 聚合导出并驱动 /plans/[slug] 静态路由
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { PlanPageData, SeoData } from '../types'
import { zhPlanAlternates } from './plan-alternates'
import { buildPlanJsonLd } from './seo'

type PlanInput = Omit<PlanPageData, 'seo'> & { seo: Omit<SeoData, 'jsonLd'> }

function definePlan(input: PlanInput): PlanPageData {
  const plan = { ...input, seo: { ...input.seo, alternates: input.seo.alternates ?? zhPlanAlternates(input.slug), jsonLd: [] } } as PlanPageData
  plan.seo.jsonLd = buildPlanJsonLd(plan)
  return plan
}

export const antigravityPlan = definePlan({
  slug: 'antigravity', accent: 'cyan', availability: 'active',
  seo: {
    title: 'Google Antigravity 套餐多少钱？Free / Pro $19.99 / Ultra 畅用 Gemini 4 与 Claude 5.5（2026）',
    description: 'Google Antigravity 订阅价格与权益全解：绑定 Google AI 订阅，免费版含 Gemini 4 Hydrogen；Pro $19.99/月（年付 $199.99）打包 Gemini 4 Neon/Carbon、Claude Opus/Sonnet 5.5 与 5TB 云盘；Ultra 分 5x ($99.99) 与 20x ($199.99)。',
    canonical: 'https://codingplan.org/plans/antigravity', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: 'Google · Antigravity 订阅指南',
    title: 'Google Antigravity',
    highlight: 'Coding Plan',
    description: 'Google 官方 Agent-First 编程平台已于 2026/06 全面接替个人版 Gemini CLI 与 Code Assist。个人订阅直接包含在 Google One AI 套餐内，一份 Pro（$19.99/月）即可同时使用 Gemini 4 全家桶与 Claude Opus/Sonnet 5.5。',
    stats: [{ value: '$0 / $19.99', label: '免费 / Pro 月价' }, { value: 'Gemini 4 + Claude', label: '双前沿模型池' }, { value: '5x / 20x', label: 'Ultra 两档倍率' }, { value: '5h 刷新', label: '付费版窗口' }],
  },
  modelsTitle: '内含双厂前沿模型阵容',
  modelsDescription: 'Google 亲儿子 Gemini 4「元素周期表」家族与合作旗舰 Claude 5.5 系列一站打包，支持 Orchestrator 双向协同与 /swarm 隔离并行。',
  models: [
    { icon: '✨', name: 'Gemini 4 Neon（付费默认）', description: '2026/11/18 发布：AA Coding Agent 榜首（58.6）、AutomationBench #1（56.3%）、CursorBench 4.1 65.4%；Antigravity 付费版新对话默认主力，最高 512K 上下文（API 1M）。', badge: 'AA Agent #1' },
    { icon: '💎', name: 'Gemini 4 Carbon', description: '11/10 全面开放的超长程深度推理旗舰：Agents\' Last Exam 77.4%、GraphWalks 1M 96.2%、Gray Swan 0% 注入成功率，适合复杂架构规划与 /swarm 协调者。', badge: '深度推理旗舰' },
    { icon: '💧', name: 'Gemini 4 Hydrogen', description: '11/12 发布的高速普惠执行引擎，1M 输入 / 1M 输出，速度较 3.8 Flash 快 2.5×，Antigravity 免费个人版即可使用。', badge: '免费版可用' },
    { icon: '🧠', name: 'Claude Opus 5.5 / Sonnet 5.5 (Thinking)', description: '非试用正式付费的 Pro、Ultra 个人账号与开启授权的企业版可直接选用 Anthropic 双旗舰思考版，且与 Gemini 额度分池计算。', badge: 'Pro+ 内置' },
    { icon: '🎼', name: 'Orchestrator 双向编排', description: '规划者（默认 Neon，可选 Carbon / Opus 5.5）与执行者（默认 Hydrogen，可选 Neon / Sonnet 5.5）双向动态协作，省 24% 额度并提速 19%。', badge: 'Pro+ 可自定义' },
  ],
  plansTitle: '个人与企业订阅档位（美元）',
  plansDescription: 'Antigravity 个人版随 Google AI 订阅自动解锁；Google AI Plus ($4.99/月) 在 Antigravity 内待遇等同免费版，升级编程额度请直接选 Pro ($19.99)。',
  purchaseUrl: 'https://antigravity.google/pricing/',
  plans: [
    { name: 'Individual Free', badge: '零门槛免费', price: '$0', unit: '/月', features: ['Antigravity App / IDE / CLI / 扩展全端可用', '仅含 Gemini 4 Hydrogen + 无限 Tab 补全', '基础 Agent 额度每周刷新', '本地可自带 Gemini 密钥，API 费用另计'], audience: '学生、尝鲜用户与轻度辅助开发' },
    { name: 'Google AI Pro', badge: '海外 $20 档神价', price: '$19.99', unit: '/月', discount: '年付 $199.99/年（折 $16.67/月）· 含 5TB 存储 + YouTube Lite', features: ['高额度每 5 小时刷新（附更高周上限）', '解锁 Gemini 4 Neon / Carbon / Hydrogen 全系', '正式付费解锁 Claude Opus 5.5 & Sonnet 5.5', '解锁 Orchestrator 自定义、/boost、/teamwork、Remote Control'], audience: '追求最高性价比兼得 Gemini 4 + Claude 5.5 的开发者', featured: true, recommended: true },
    { name: 'Google AI Ultra 5x', badge: '5× Pro 额度', price: '$99.99', unit: '/月', discount: '含 20TB 存储 + YouTube Premium 家庭版', features: ['5× Pro 额度（5h 刷新 + 更高周上限）', 'Gemini 与 Claude 额度独立分池计算', '全量 6 项模型与 Orchestrator 自定义', '支持开启 AI Credit Overages 超额兜底'], audience: '全职高强度工程开发与重度 /swarm 用户' },
    { name: 'Google AI Ultra 20x', badge: '20× 最高配', price: '$199.99', unit: '/月', discount: '由原 $249.99 降价 · 含 30TB + $100/月 Google Cloud 额度', features: ['20× Pro 最高额度（5h 刷新 + 最高周上限）', '每月附赠 $100 Google Cloud 开发者额度', '第三方 Agent 试点接入资格', '另设企业 Gemini Enterprise（$30/席起或 $0 席位按量）'], audience: '全天候并行多 Agent 与重度架构团队' },
  ],
  comparison: {
    title: 'Google Antigravity 个人各档横向对比',
    description: '注意：Google AI Pro 的免费/促销试用期仅开放 Hydrogen 与低额度，需转为正式付费方能解锁 Neon / Carbon 与 Claude 5.5。',
    columns: ['项目', 'Free ($0)', 'Pro ($19.99)', 'Ultra 5x ($99.99)', 'Ultra 20x ($199.99)'],
    featuredColumn: 2,
    rows: [
      ['刷新周期', '每周刷新', '每 5 小时 + 周上限', '每 5 小时（5× Pro）', '每 5 小时（20× Pro）'],
      ['Gemini 4 Neon / Carbon', '不含', '全含', '全含', '全含'],
      ['Claude Opus / Sonnet 5.5', '不含', '正式付费包含', '包含（独立分池）', '包含（独立分池）'],
      ['Orchestrator & /swarm', '基础', '完整自定义', '完整自定义', '完整自定义'],
      ['附加云盘 / 云额度', '—', '5TB + YT Lite', '20TB + YT 家庭', '30TB + $100 Cloud/月'],
    ],
  },
  sections: [{
    title: '关键限制与使用避坑',
    warning: '桌面端个人账号可给本地对话配置 Gemini API Key。Antigravity CLI（agy）另支持 Gemini 兼容端点，密钥模式的模型用量按对应服务计费。工作账号请先核对组织授权。',
    cards: [
      { icon: '⚠️', title: '警惕 Pro 试用期限制', description: '免费或促销试用中的 Pro 账号不会立刻开放 Claude 5.5 与全额 Neon/Carbon，取消试用转正式付费即刻解锁。' },
      { icon: '🐝', title: 'Worktree 并行 /swarm', description: 'Coordinator 在独立 Git worktree 中协调多 Worker 与对抗式 Verifier，空闲零 Token 消耗。' },
      { icon: '🏢', title: '企业版按量零席位费', description: 'Gemini Enterprise 支持 Standard/Plus（$30/席起）或 $0 席位费 Pay-as-you-go，支持 VPC-SC 与美欧数据驻留。' },
      { icon: '📱', title: '全端形态与远程操控', description: '支持 App、IDE、CLI（agy）、VS Code/JetBrains/Xcode 扩展、Web Remote Control 与 Python SDK。' },
    ],
  }],
  tools: ['Antigravity App', 'Antigravity IDE', 'Antigravity CLI (agy)', 'VS Code', 'JetBrains', 'Xcode', 'Zed', 'Python SDK'],
  faqs: [
    { question: 'Google AI Plus ($4.99) 能提升 Antigravity 额度吗？', answer: '不能。官方文档明确 Google AI Plus 在 Antigravity 内与免费个人版待遇相同（仅 Hydrogen、每周刷新），升级编程额度请直接选择 Google AI Pro（$19.99/月）。' },
    { question: 'Antigravity 和 Cursor 更名后的 Grok Build 怎么选？', answer: '需要 Gemini 模型和 Google AI 订阅权益，可先比较 Antigravity 的额度。需要原 Cursor 编辑器和 Tab 工作流，则查看 [Grok Build 套餐](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing)。新个人套餐从 Premium 起可选第三方模型，费用与自有模型周额度分开计算。' },
    { question: 'Antigravity CLI 能接入智谱 GLM 或火山方舟吗？', answer: '先核对具体套餐是否提供兼容 Gemini 的接口。按 [Google 的 CLI 认证指南](https://antigravity.google/docs/install/?tab=cli) 将 modelProvider 设为 gemini，配置 GEMINI_API_KEY，并用 GOOGLE_GEMINI_BASE_URL 指定地址。仅提供 OpenAI 或 Anthropic 协议的端点无法直接套用这套配置。' },
  ],
})

export const tencentTokenPlan = definePlan({
  slug: 'tencent-token-plan', accent: 'blue', availability: 'active',
  seo: {
    title: '腾讯云 Token Plan 多少钱？TokenHub 通用版 ¥39 / Hy 混元版 ¥28 价格全解（2026）',
    description: '腾讯云新版 TokenHub Token Plan 详解（替代旧版下架 Coding Plan）：统一积分制 1 元 = 20 积分，通用版 Lite ¥39 至 Max ¥599 聚合混元 Hy4、GLM-5.4、MiniMax M4、DeepSeek V4.1；Hy 专属版 ¥28/月起专跑混元 Hy4/Hy4 flash。',
    canonical: 'https://codingplan.org/plans/tencent-token-plan', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '腾讯云 · TokenHub Token Plan',
    title: '腾讯云 TokenHub',
    highlight: 'Token Plan',
    description: '旧版按次计费 Coding Plan 退场后的官方正式升级版！自 2026/08/31 起全面推行透明积分制（1 元 = 20 积分），拆分为「通用多模型版（¥39 起）」与「混元 Hy 专属版（¥28 起）」两条在售产品线，同一账号可同时持有并共用一个 API Key。',
    stats: [{ value: '¥28 / ¥39', label: 'Hy 版 / 通用版起' }, { value: '1 元 = 20 分', label: '透明积分口径' }, { value: 'Hy4 + GLM-5.4', label: '主力旗舰阵容' }, { value: '双线并行', label: '同 Key 自动路由' }],
  },
  modelsTitle: '最新在服模型矩阵',
  modelsDescription: '支持自研混元 Hy4 双档与多家 2026 Q4 国产顶尖模型；具体实时积分系数以 TokenHub 控制台为准。',
  models: [
    { icon: '☁️', name: '腾讯混元 Hy4（11/04 正式版）', description: '770B 总参 / 49B 激活，1M 上下文，正式版首次补齐原生视觉理解与 Computer Use 能力；WorkBuddy 评测通过率达 96.15%，猜测错误率降至 5.6%。', badge: '11/04 正式版' },
    { icon: '💨', name: '腾讯混元 Hy4 flash（11/16 发布）', description: '224B 总参 / 12B 激活，原生多模态 1M 上下文；相比 Hy4 平均任务耗时减 70%、成本约 1/15，日常高频补全极省积分。', badge: '11/16 高速版' },
    { icon: '🧩', name: '第三方旗舰聚合（通用版专属）', description: '通用 Token Plan 聚合 Auto（tc-code-latest）、GLM-5.4 / 5.3、MiniMax-M4（12/03 上架）、DeepSeek-V4.1-Flash 原厂直供、DeepSeek-V4-Pro 与 MiMo-V2.6-Flash。', badge: '通用版多模型' },
  ],
  plansTitle: '个人版四档价格（通用版 vs Hy 专属版）',
  plansDescription: '全档严格按 1 元 = 20 积分折算，月度积分到期清零、用尽即停不自动转按量扣费；支持升配补差。国际站同步提供 $7–$103 美元档位。',
  purchaseUrl: 'https://cloud.tencent.com/act/pro/tokenplan',
  plans: [
    { name: 'Lite（体验）', badge: 'Hy ¥28 / 通用 ¥39', price: '¥39', unit: '/月（通用）', discount: 'Hy 专属版仅 ¥28/月（560 积分）', features: ['通用版 780 积分/月（约 70 轮问答）', '通用版全含 Hy4 / GLM-5.4 / M4 / DS V4.1', 'Hy 版专享混元 Hy4 与 Hy4 flash', '兼容 WorkBuddy / Claude Code / OpenCode'], audience: '低成本尝鲜混元 Hy4 或多模型体验' },
    { name: 'Standard（基础）', badge: '日常推荐', price: '¥99', unit: '/月（通用）', discount: 'Hy 专属版 ¥78/月（1,560 积分）', features: ['通用版 1,980 积分/月（约 200 轮问答）', '1 个通用版 + 1 个 Hy 版可叠加持有', '共用同一 API Key 按 Model ID 自动扣减', '原生预置 WorkBuddy / CodeBuddy 一键接入'], audience: '轻中度日常编程与腾讯生态开发者', featured: true },
    { name: 'Pro（进阶）', badge: '高频主力', price: '¥299', unit: '/月（通用）', discount: 'Hy 专属版 ¥238/月（4,760 积分）', features: ['通用版 5,980 积分/月', '适合每日高频 Agent 与多文件重构', '支持 Auto（tc-code-latest）智能路由', '耗尽即止，零意外超支风险'], audience: '每日高频编程与全栈 Agent 开发者' },
    { name: 'Max（专业）', badge: '重度生产力', price: '¥599', unit: '/月（通用）', discount: 'Hy 专属版 ¥468/月（9,360 积分）', features: ['通用版 11,980 积分/月', '支持最高强度多 Agent 并发任务', '另提供企业轻享（¥100 起）与专业（¥500 起）', '数据托管于腾讯云规范体系'], audience: '重度生产力用户与企业开发团队' },
  ],
  comparison: {
    title: '通用 Token Plan vs Hy Token Plan 逐档对照',
    description: '单次消耗公式：(未命中缓存输入×输入系数 + 输出×输出系数 + 缓存命中×缓存系数) / 1,000,000。',
    columns: ['档位', '通用版月价', '通用版月积分', 'Hy 版月价', 'Hy 版月积分'],
    featuredColumn: 1,
    rows: [
      ['Lite', '¥39/月', '780 积分', '¥28/月', '560 积分'],
      ['Standard', '¥99/月', '1,980 积分', '¥78/月', '1,560 积分'],
      ['Pro', '¥299/月', '5,980 积分', '¥238/月', '4,760 积分'],
      ['Max', '¥599/月', '11,980 积分', '¥468/月', '9,360 积分'],
    ],
  },
  sections: [{
    title: '使用规则与 WorkBuddy 生态联动',
    cards: [
      { icon: '🔑', title: '单 Key 双套餐自动匹配', description: '同一主账号最多同时持 1 个通用版 + 1 个 Hy 版，仅需生成 1 个 API Key，调用混元自动走 Hy 版、调用 GLM/M4/DS 自动走通用版。' },
      { icon: '🤝', title: 'WorkBuddy / CodeBuddy 预设', description: '腾讯自家 WorkBuddy 与 CodeBuddy 桌面端内置了腾讯云 Token Plan 一键配置入口，免手填复杂 URL。' },
      { icon: '🏢', title: '企业版多 Key 管理', description: '个人版限 1 个 API Key；团队如需多 Key 管控与独立账单，可选企业轻享（¥100/月起）或企业专业（¥500/月起）。' },
      { icon: '📦', title: '与旧版 Coding Plan 关系', description: '原按次 Coding Plan 已于 2026/04 下架归档（详见 /plans/tencentcloud），旧混元与知识引擎平台也已于 9/30 迁入 TokenHub。' },
    ],
  }],
  tools: ['WorkBuddy', 'CodeBuddy', 'Claude Code', 'OpenCode', 'Cursor', 'Cline', 'Kilo Code', 'Codex CLI', 'OpenClaw'],
  faqs: [
    { question: '腾讯云 Token Plan 和原来的 Coding Plan 是一回事吗？', answer: '官方定位「Token Plan 是 Coding Plan 的全新升级」：从已停售的按请求次数计费升级为 1 元 = 20 积分的透明积分制，同时上线混元 Hy4 与 GLM-5.4/MiniMax-M4 等最新模型。' },
    { question: '我可以同时买一个通用版和一个 Hy 版吗？', answer: '可以！每个主账号最多同时持有 1 个通用 Token Plan 和 1 个 Hy Token Plan，且共用同一 API Key，系统会根据调用的 Model ID 自动匹配扣对应套餐积分。' },
    { question: '积分用不完可以结转到下个月吗？', answer: '不能，月度未用完积分到期清零；用完后会立即停止服务，不会自动扣除腾讯云账户按量余额。' },
  ],
})

export const volcengineAgentPlan = definePlan({
  slug: 'volcengine-agent', accent: 'cyan', availability: 'active',
  seo: {
    title: '火山引擎方舟 Agent Plan 多少钱？首两月 ¥9.9 享 AFP 积分、MiniMax M4 与 6 大 Harness（2026）',
    description: '火山引擎方舟 Agent Plan 独立全解：Small ¥40（首两月 ¥9.9）/ Medium ¥200（首两月 ¥49.9）/ Large ¥500 / Max ¥1,000，2.5 折延至 2027/3/31 + 受邀 9.5 折至 12/31；独享 MiniMax M4、生图视频与 6 大 Harness 套件。',
    canonical: 'https://codingplan.org/plans/volcengine-agent', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '火山引擎 · 方舟 Agent Plan（2.5 折延至 2027/3/31）',
    title: '火山方舟',
    highlight: 'Agent Plan',
    description: '方舟 Coding Plan 的全面升级版！当旧 Coding Plan 首购优惠于 11/08 结束后，Agent Plan 将 Small ¥9.9 / Medium ¥49.9 首两月 2.5 折延长至 2027 年 3 月 31 日，并一次性补齐 MiniMax-M4、生图/生视频、6 大 Harness 套件与可选超额后付费。',
    stats: [{ value: '¥9.9', label: 'Small 首两月' }, { value: '¥49.9', label: 'Medium 首两月' }, { value: '6 大 Harness', label: '搜索/记忆/沙箱' }, { value: '20K–500K', label: '月度 AFP 额度' }],
  },
  modelsTitle: '全模态模型池 + 6 大 Harness 套件',
  modelsDescription: '全部四档均可调用 15 款文本旗舰（含 MiniMax M4、GLM-5.4、K3.1 Pro、DeepSeek V4.1 3 折），并整合火山全栈 Agent 基础设施。',
  models: [
    { icon: '🔥', name: 'MiniMax-M4（Agent Plan 专属）', description: '方舟 Coding Plan 不含 M4，Agent Plan 全四档开放且享限时 8 折 AFP 抵扣（系数 1.6，原 2.0）。', badge: '限时 8 折' },
    { icon: '🔷', name: 'GLM-5.4 & Kimi-K3.1-Pro', description: 'GLM-5.4 限时 8 折（系数 3.6）、Kimi-K3.1-Pro 限时 5 折（系数 3.5），均有效至 2027/1/31；K2.8-Preview 长期 6 折。', badge: '5–8 折抵扣' },
    { icon: '🐋', name: 'DeepSeek-V4.1-Flash（3 折超值）', description: '11/25 起抵扣系数砍至 3 折（0.75，原 2.5）持续至 2027/1/31（之后长期 5 折），Economy 版长期 5 折，批量跑任务极省 AFP。', badge: '3 折抵扣' },
    { icon: '🌱', name: 'Doubao-Seed-Evolving / 2.1-Pro & Auto', description: '11/05 升级的 Evolving、2.1-Pro 与 Auto（夜间大幅提升 K3.1 Pro 路由），加上 Seedream 5.5 生图、Seedance 2.5 视频（Large/Max）与语音模型。' },
    { icon: '🧰', name: '6 大 Harness 基础设施', description: '全四档标配专业数据集、豆包搜索（每月 500 次免费，超额 5 AFP/次）、OpenViking Agent 记忆、Supabase 开发底座与 Agent 进化；Medium 起解锁 Computer Use（CUA）。', badge: 'Agent Plan 独享' },
  ],
  plansTitle: '个人版四档 AFP 套餐（另设 2× 额度企业 Team 版）',
  plansDescription: 'Small 与 Medium 首两月 2.5 折持续至 2027/3/31，2026/12/31 前受邀新客首单可叠加 9.5 折；常规连续包季 9.7 折、连续包年 9.5 折。',
  purchaseUrl: 'https://www.volcengine.com/activity/codingplan?ac=MMAP8JTTCAQ2&rc=33BB3T98',
  plans: [
    { name: 'Small', badge: '首两月 ¥9.9', price: '¥40', unit: '/月', discount: '首两月 2.5 折 ¥9.9（至 2027/3/31）· 受邀再 9.5 折（至 12/31）', features: ['5h 2,000 / 周 7,000 / 月 20,000 AFP', '视觉/语音/Harness 日额度 10,000 AFP', '全含 GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）', '含 5 大 Harness（豆包搜索月免 500 次），不含 CUA 与视频'], audience: '最低门槛一站式体验 2026 Q4 国产全明星模型', featured: true, recommended: true },
    { name: 'Medium', badge: '首两月 ¥49.9 · 含 CUA', price: '¥200', unit: '/月', discount: '首两月 2.5 折 ¥49.9（5× Small）· 包年 ¥2,280', features: ['5h 10,000 / 周 35,000 / 月 100,000 AFP', '视觉/语音/Harness 日额度 50,000 AFP', '解锁 Computer Use Agent（CUA）', '支持按需开启超额后付费防长任务中断'], audience: '主力全栈开发与多 Agent 高频工程师' },
    { name: 'Large', badge: '解锁视频生成', price: '¥500', unit: '/月', discount: '包季 ¥1,455（9.7 折）· 包年 ¥5,700（9.5 折）', features: ['5h 25,000 / 周 87,500 / 月 250,000 AFP', '解锁 Seedance 2.0 / 2.5 视频生成模型', '全套 6 大 Harness + CUA', '视觉/语音/Harness 日额度 125,000 AFP'], audience: '重度多模态 Agent 开发者与创作者' },
    { name: 'Max', badge: '旗舰满配', price: '¥1,000', unit: '/月', discount: '包季 ¥2,910 · 包年 ¥11,400（企业 Team 版为 2× AFP）', features: ['5h 50,000 / 周 175,000 / 月 500,000 AFP', '全量文本 + 生图 + 生视频 + 语音 + 6 大 Harness', '视觉/语音/Harness 日额度 250,000 AFP', '企业 Team Small ¥120 至 Team Max ¥3,000/席/月'], audience: '极端重度全天候自动化与专业团队' },
  ],
  comparison: {
    title: '方舟 Agent Plan 四档 AFP 与权限速查',
    description: '文本模型消耗公式：(输入 token × 输入系数 + 输出 token × 输出系数) / 10,000；多模态与 Harness 无 5h/周限制，仅受日额与月额约束。',
    columns: ['档位', '月付 / 首两月', '5h / 周 / 月 AFP', 'CUA 电脑操作', 'Seedance 视频'],
    featuredColumn: 1,
    rows: [
      ['Small', '¥40 / ¥9.9', '2K / 7K / 20K', '不含', '不含'],
      ['Medium', '¥200 / ¥49.9', '10K / 35K / 100K', '包含', '不含'],
      ['Large', '¥500', '25K / 87.5K / 250K', '包含', '包含'],
      ['Max', '¥1,000', '50K / 175K / 500K', '包含', '包含'],
    ],
  },
  sections: [{
    title: 'AFP 规则、超额后付费与端点隔离提醒',
    warning: 'Agent Plan 与旧 Coding Plan 使用各自独立的专属 Base URL 与 API Key；开启超额后付费覆盖大多数文本/向量/语音模型，但 Auto、minimax-m4、glm-5.3、kimi-k2.8-preview、生图视频与 CUA 不在后付费范围内。',
    highlights: [
      '全部四档均支持 Kimi-K3.1-Pro 与 K2.8-Preview（原 Small 不支持的旧版 K3 已于 11/25 全线退役）',
      '18+ 主流 Agent 原生兼容：Claude Code、Codex CLI、OpenCode、TRAE、WorkBuddy、ZCode、Hermes Agent、Cline、Kilo Code',
      '需要固定封顶零超额或纯代码场景可对照查看 /plans/volcengine（方舟 Coding Plan）',
    ],
  }],
  tools: ['Claude Code', 'Codex CLI', 'OpenCode', 'OpenClaw', 'Hermes Agent', 'TRAE', 'WorkBuddy', 'ZCode', 'Cursor', 'Cline', 'Kilo Code'],
  faqs: [
    { question: '同样是 ¥40 和 ¥200，为什么现在推荐买 Agent Plan 而不是 Coding Plan？', answer: '因为旧 Coding Plan 的首两月 2.5 折活动已于 2026/11/8 结束，而升级版 Agent Plan 不仅把 Small ¥9.9 / Medium ¥49.9 优惠延续到 2027/3/31，还多出 MiniMax-M4、生图/语音、6 大 Harness（含每月 500 次免费豆包搜索）和可选超额后付费。' },
    { question: 'Small 档能用 Kimi K3.1 Pro 和 GLM-5.4 吗？', answer: '都能！官方权益表确认 GLM-5.4（8 折）、Kimi-K3.1-Pro（5 折）、MiniMax-M4（8 折）与 DeepSeek-V4.1-Flash（3 折）均向 Small 至 Max 全四档开放。' },
    { question: 'AFP 积分在多模态和 Harness 上也有 5 小时限制吗？', answer: '没有。生图、生视频、语音与 6 大 Harness 不受 5 小时与周限额约束，仅受日额度（月额度的一半）与月总额度控制。' },
  ],
})

export const extraPlansBySlug: Record<string, PlanPageData> = {
  antigravity: antigravityPlan,
  'tencent-token-plan': tencentTokenPlan,
  'volcengine-agent': volcengineAgentPlan,
}
