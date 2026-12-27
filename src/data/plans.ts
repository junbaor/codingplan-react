/**
 * [INPUT]: 依赖 types 的详情页领域类型、seo 的结构化数据构造函数、plan-alternates 的 zh 侧 hreflang 映射与 plans-extra 扩展平台数据
 * [OUTPUT]: 对外提供十二个中文平台详情数据、推广参数、套餐、模型、区块、FAQ、slug 与查询函数
 * [POS]: data 的中文详情页唯一聚合数据源，统一驱动十二个 /plans/[slug] 静态路由
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { PlanPageData, SeoData } from '../types'
import { zhPlanAlternates } from './plan-alternates'
import { extraPlansBySlug } from './plans-extra'
import { buildPlanJsonLd } from './seo'

type PlanInput = Omit<PlanPageData, 'seo'> & { seo: Omit<SeoData, 'jsonLd'> }

function definePlan(input: PlanInput): PlanPageData {
  const plan = { ...input, seo: { ...input.seo, alternates: input.seo.alternates ?? zhPlanAlternates(input.slug), jsonLd: [] } } as PlanPageData
  plan.seo.jsonLd = buildPlanJsonLd(plan)
  return plan
}

const commonTools = ['Claude Code', 'Cursor', 'Cline', 'Kilo Code', 'OpenCode']

const zhipu = definePlan({
  slug: 'zhipu', accent: 'blue', availability: 'active',
  seo: {
    title: 'GLM Coding Plan 多少钱？智谱 GLM-5.4 三档价格与非高峰 5 折攻略（2026）',
    description: '智谱 GLM Coding Plan 多少钱？Lite ¥118 / Pro ¥538 / Max ¥1,078 连续包月，包季 8 折（¥94.4 起）、包年 7 折低至 ¥82.6/月；新旗舰 GLM-5.4 系数降至 5.3 的 2/3（1.5 倍用量），GLM-5.3-Flash 至 2027/1/31 限时 5 折，非高峰再享 5 折抵扣。',
    canonical: 'https://codingplan.org/plans/zhipu', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '智谱 AI · GLM Coding Plan',
    title: '智谱 GLM',
    highlight: 'Coding Plan',
    description: 'Loop Transformer 新旗舰 GLM-5.4（11/23 上线）与 GLM-5.3 / GLM-5.3-Flash 全档可用；GLM-5.4 积分抵扣系数为 5.3 的 2/3（同额度可用 1.5 倍 Token）。套餐采用 5 小时 + 每周双窗口积分制，非高峰时段 5 折抵扣，连包季 8 折、包年 7 折。',
    stats: [{ value: '3', label: '个人档位' }, { value: '¥82.6', label: '包年折月起' }, { value: '140K', label: 'Max 每周积分' }, { value: '5 折', label: '非高峰抵扣' }],
  },
  modelsTitle: '模型介绍',
  modelsDescription: '官方 Coding Plan 当前在售三款模型（GLM-5.4 / GLM-5.3 / GLM-5.3-Flash）；GLM-5.3 与 5.3-Flash 均保留可用，不会强制切换。',
  models: [
    { icon: '🚀', name: 'GLM-5.4', description: '2026/11/23 率先上线 Coding Plan（12/02 开放标准 API）：首款 Loop Transformer 旗舰，1M 上下文（建议自动压缩设 512K），原生视频/图像/文件多模态输入，覆盖泛 Coding 场景；积分抵扣系数仅为 GLM-5.3 的 2/3（同周额度可用 1.5× Token），强制开启深度思考。', badge: '11/23 新旗舰 · 1.5× 用量' },
    { icon: '🔷', name: 'GLM-5.3', description: '2026 年 8 月发布的 753B 纯文本编程旗舰（已开源 zai-org/GLM-5.3），Terminal-Bench 3.0 28.3、DeepSWE v1.1 66.9、FrontierSWE 78.1，全档继续保留可用。', badge: '已开源' },
    { icon: '⚡', name: 'GLM-5.3-Flash', description: '320B/18B 原生多模态高速模型（已开源），DeepSWE v1.1 63.4；2026/11/24 至 2027/1/31 期间积分消耗限时 5 折（等效 2× 额度），日常高频与视觉 MCP 主力。', badge: '至 2027/1/31 限时 5 折' },
  ],
  plansTitle: '套餐详情',
  plansDescription: '连续包月 ¥118 / ¥538 / ¥1,078，连包季 8 折（¥94.4 / ¥430.4 / ¥862.4/月），连包年 7 折（¥82.6 / ¥376.6 / ¥754.6/月）；无月度上限，仅受 5 小时 + 7 天周双窗口约束。',
  purchaseUrl: 'https://www.bigmodel.cn/glm-coding?ic=TOFGVCLIVG',
  plans: [
    { name: 'Lite', badge: '轻量级', price: '¥118', unit: '/月', discount: '连包季 8 折 ¥94.4/月 · 连包年 7 折 ¥82.6/月', features: ['5h 2,000 积分 · 每周 10,000 积分', 'GLM-5.4 / 5.3 / 5.3-Flash 全档可用', 'GLM-5.4 周估算约 0.72–1.46 亿 Token（95% 缓存）', '内置 4 类专属 MCP + GLM in Excel（Beta）'], audience: '个人开发者、中小型 Repo 日常迭代' },
    { name: 'Pro', badge: '推荐', price: '¥538', unit: '/月', discount: '连包季 8 折 ¥430.4/月 · 连包年 7 折 ¥376.6/月', features: ['5h 12,000 积分 · 每周 60,000 积分（6× Lite）', 'GLM-5.4 周估算约 4.4–8.7 亿 Token', '更快生成速度与高峰期保障', '支持另购加油包（10K / 30K / 70K 积分）'], audience: '中大型 Repo 主力开发与高频 Agent 用户', featured: true },
    { name: 'Max', badge: '重度畅用', price: '¥1,078', unit: '/月', discount: '连包季 8 折 ¥862.4/月 · 连包年 7 折 ¥754.6/月', features: ['5h 28,000 积分 · 每周 140,000 积分（14× Lite）', 'GLM-5.4 周估算约 10.1–20.3 亿 Token', '新旗舰首发接入与高峰专属资源优先', '另有团队版（标准 ¥598 / 高级 ¥1,198 每席每月，2 席起）'], audience: '全天候重度 Agent 开发者与研发团队' },
  ],
  comparison: {
    title: '套餐横向对比',
    description: '个人版按 5 小时 + 每周双窗口积分刷新，无独立月上限；团队版支持超额按量 9 折。',
    columns: ['功能', 'Lite', 'Pro', 'Max'],
    featuredColumn: 2,
    rows: [
      ['连续包月价', '¥118/月', '¥538/月', '¥1,078/月'],
      ['连续包季 8 折折月', '¥94.4/月', '¥430.4/月', '¥862.4/月'],
      ['连续包年 7 折折月', '¥82.6/月', '¥376.6/月', '¥754.6/月'],
      ['5 小时积分', '2,000', '12,000', '28,000'],
      ['每周积分', '10,000', '60,000（6× Lite）', '140,000（14× Lite）'],
      ['GLM-5.4 / 5.3 / 5.3-Flash', '全支持', '全支持', '全支持'],
      ['非高峰抵扣', '5 折', '5 折', '5 折'],
    ],
  },
  sections: [{
    title: '积分规则与特色权益',
    description: '积分公式：(Input×系数 + Cached×系数 + Output×系数) / 10,000；高峰为周一至周五 14:00–18:00（UTC+8），其余时段含周末全天均享 5 折抵扣。',
    cards: [
      { icon: '⚡', title: 'GLM-5.4 降系数提量', description: 'GLM-5.4 系数 4.6/1.1/16 仅为 GLM-5.3（6.9/1.7/24）的 2/3，全工具均可直接获得 1.5× 用量。' },
      { icon: '🌙', title: '非高峰 5 折 + 5.3-Flash 活动', description: '工作日非高峰与周末全天按 50% 扣积分；GLM-5.3-Flash 至 2027/1/31 享限时 5 折（等效 2× 额度）。' },
      { icon: '👁️', title: '4 类 MCP 全档内置', description: '视觉理解（按 5.3-Flash 计费）、联网搜索、网页读取、开源仓库 Zread（后三项 1.2 积分/次）全档可用。' },
      { icon: '🔋', title: '加油包与 ZCode 开源', description: '个人版可购 10K/30K/70K 积分加油包（2 个月有效、月限 3 个）；ZCode 已开源（原 1.5× 工具独占活动已结束）。' },
    ],
  }],
  tools: ['ZCode', 'Claude Code', 'Cursor', 'OpenClaw', 'OpenCode', ...commonTools, 'AutoClaw', 'TRAE'],
  faqs: [
    { question: 'GLM Coding Plan 包季和包年实际每月多少钱？', answer: '连续包月为 Lite ¥118 / Pro ¥538 / Max ¥1,078；连续包季 8 折折合 ¥94.4 / ¥430.4 / ¥862.4 每月；连续包年 7 折折合 ¥82.6 / ¥376.6 / ¥754.6 每月。' },
    { question: 'GLM-5.4 相比 GLM-5.3 值得立刻切换吗？', answer: '值得。GLM-5.4（11/23 上线）不仅采用 Loop Transformer 架构补齐了原生多模态能力，而且在 Coding Plan 内的积分抵扣系数降至 GLM-5.3 的 2/3，同样周积分可多跑约 50% 用量。' },
    { question: 'GLM-5.4 权重开源了吗？', answer: '截至 2026 年 12 月 10 日尚未开源权重，官方表示完成安全加固后计划负责任地开源；GLM-5.3 与 GLM-5.3-Flash 权重均已在 HuggingFace 开源。' },
    { question: '积分用完了怎么办？', answer: '仅受 5 小时滚动窗口和 7 天周窗口约束（无月度上限），到点自动刷新；个人版也可在控制台购买 10K / 30K / 70K 积分加油包（有效期 2 个月，每月限购 3 个）。' },
    { question: '2026/7/30 前的老套餐用户受影响吗？', answer: '不受影响。2026/7/30 前订阅的 V1/V2 老套餐保留原价与既有规则；新订阅均按积分制三档执行。' },
  ],
})

const minimax = definePlan({
  slug: 'minimax', accent: 'orange', availability: 'active',
  seo: {
    title: 'MiniMax M Plan 多少钱？M4 旗舰与四档价格额度全解（2026）',
    description: 'MiniMax M Plan 全面升级为四档：Go ¥49 / Explore ¥119 / Build ¥469 / Scale ¥1,299（年付买 10 送 2），支持 12/03 新旗舰 MiniMax M4 与 M3.1 Flash；M4 仅占周额度不受 5 小时限额，Scale 全模型无 5 小时限额，MiniMax Code 闲时 23:00-09:00 额度翻倍。',
    canonical: 'https://codingplan.org/plans/minimax', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: 'MiniMax · M Plan',
    title: 'MiniMax',
    highlight: 'M Plan',
    description: 'MiniMax 原 Token Plan 已全面升级为 M Plan 四档体系（Go / Explore / Build / Scale），全档支持 12/03 发布的 2.74T 新旗舰 MiniMax M4 与开源高速档 M3.1 Flash。M4 仅消耗周额度不受 5 小时限额，Scale 档全模型无 5 小时限额。',
    stats: [{ value: '4 档', label: 'Go 至 Scale' }, { value: '¥49', label: '月付起' }, { value: '33×', label: 'Scale 相对 Go' }, { value: '无 5h 限', label: 'M4 / Scale' }],
  },
  modelsTitle: '模型与能力',
  modelsDescription: 'M Plan 聚焦新一代 M4 与 M3.1 Flash 双文本旗舰 + H3 图像/视频与语音多模态；旧 M2.7/M2.5 已下线，M3 归入按量历史模型。',
  models: [
    { icon: '🚀', name: 'MiniMax M4', description: '2026/12/03 发布的新一代旗舰（2.74T 总参 / 66B 激活，MSA2 稀疏注意力 + 1M 原生多模态），FrontierCode-AA 2.0（33.0）、SWE-Marathon v1.2（44.0）、Vibe Code Bench（76.4）与 OSWorld v2.1（80.0）等多项开源第一；M Plan 内仅受周额度限制，不受 5 小时窗口限制。', badge: '12/03 新旗舰 · 无 5h 限额' },
    { icon: '⚡', name: 'MiniMax M3.1 Flash', description: '2026/10/19 发布并已开源（~428B/23B，1M 原生多模态），日常输出 200+ TPS，DeepSWE v1.1 73.7%、AutomationBench 62.8；Go/Explore/Build 受 5h + 周双窗口，Scale 无 5h 限制。', badge: '已开源 · 200+ TPS' },
    { icon: '🎬', name: 'H3 视频 / 图像与语音多模态', description: '全档支持 H3 Image 与语音模型；Explore / Build / Scale 额外解锁 H3 视频与 H3 Image Highspeed，同样仅消耗周额度不受 5h 限制。' },
  ],
  plansTitle: '国内 M Plan 四档价格',
  plansDescription: '仅支持月付或年付（无季付），年付统一买 10 送 2；此前上线期首月五折活动已结束，现推出 MiniMax Code 端内每日 23:00–09:00 闲时额度翻倍。',
  purchaseUrl: 'https://platform.minimaxi.com/subscribe/token-plan?code=GhZIakShS0&source=link',
  plans: [
    { name: 'Go', badge: '轻量入门', price: '¥49', unit: '/月', discount: '年付 ¥490/年（折 ¥40.8/月）', features: ['1× 基准周额度池', '支持 M4（无 5h 限）、M3.1 Flash、H3 图像、语音', '支持 API Key 接入 Claude Code / Codex / OpenCode', '不含 H3 视频与 H3 Image Highspeed'], audience: '个人轻度开发与低门槛体验 M4' },
    { name: 'Explore', badge: '日常主力', price: '¥119', unit: '/月', discount: '年付 ¥1,190/年（折 ¥99.2/月）', features: ['3× Go 周额度', '解锁 H3 视频模型与 H3 Image Highspeed', 'MiniMax Code（开源 CLI/桌面）与第三方 API 接入', 'M4 / 图像 / 视频不受 5 小时窗口限制'], audience: '日常开发与多模态内容创作者', featured: true },
    { name: 'Build', badge: '高频开发', price: '¥469', unit: '/月', discount: '年付 ¥4,690/年（折 ¥390.8/月）', features: ['12× Go 周额度', '全模态完整权益（M4 + M3.1 Flash + H3）', '高峰期优先访问与新功能抢先体验', '支持另购 1 年有效积分包兜底'], audience: '高频 Agent 编码与专业工程用户' },
    { name: 'Scale', badge: '12 月新增 · 全模型无 5h 限', price: '¥1,299', unit: '/月', discount: '年付 ¥12,990/年（折 ¥1,082.5/月，以控制台实付为准）', features: ['33× Go 超大周额度', '全模型（含 M3.1 Flash 与语音）彻底取消 5 小时限额', '最高峰优先级与全模态能力', '适合全天候多 Agent 并行工作流'], audience: '极端重度个人开发者与高频自动化工作流' },
  ],
  comparison: {
    title: '国内四档横向对比',
    description: 'M Plan 无月度上限，仅设 5 小时 + 7 天周窗口（从首次使用起算）；Scale 档全模型免 5 小时限额。',
    columns: ['项目', 'Go', 'Explore', 'Build', 'Scale'],
    featuredColumn: 2,
    rows: [
      ['月付价格', '¥49/月', '¥119/月', '¥469/月', '¥1,299/月'],
      ['年付价格（买 10 送 2）', '¥490/年', '¥1,190/年', '¥4,690/年', '¥12,990/年'],
      ['用量倍数（相对 Go）', '1×', '3×', '12×', '33×'],
      ['MiniMax M4 限额', '仅周额度', '仅周额度', '仅周额度', '仅周额度'],
      ['M3.1 Flash 限额', '5h + 周', '5h + 周', '5h + 周', '仅周额度（无 5h 限）'],
      ['H3 视频生成', '不含', '包含', '包含', '包含'],
    ],
  },
  sections: [{
    title: '额度规则、闲时翻倍与老套餐说明',
    description: 'MiniMax Code 另提供 Free 免费版（受限 M3.1 Flash，不含 M4 与第三方 API Key）。',
    cards: [
      { icon: '🌙', title: '闲时额度翻倍（12 月有效）', description: '每日 23:00–次日 09:00（UTC+8）在 MiniMax Code 端内调用 M4 / M3.1 Flash 按 0.5× 扣减，自动生效。' },
      { icon: '⏱️', title: 'M4 专属免 5h 限额', description: '在 Go / Explore / Build 档使用 M4、图片和视频仅扣周共享池；Scale 档则全模型取消 5 小时限额。' },
      { icon: '🔋', title: '1 年有效积分包', description: '订阅 Key 与按量 API 余额完全隔离，不会自动扣余额；可独立购买 1 年有效的积分包在超限后自动兜底。' },
      { icon: '📌', title: '旧 Token Plan 保价', description: '旧 Token Plan 已停售，开启自动续费的老用户保留原价和既有规则，也可按剩余价值升级至 M Plan。' },
    ],
  }],
  tools: ['MiniMax Code', 'Claude Code', 'Codex', 'Cursor', 'OpenCode', 'Cline', 'Kilo Code'],
  faqs: [
    { question: 'MiniMax M4 在 M Plan 里怎么扣额度？', answer: 'M4 与图片、视频模型仅消耗周共享额度池，不受 5 小时滚动限额约束；M3.1 Flash 与语音在 Go/Explore/Build 受 5h+周双窗控制，升级 Scale 后全模型均无 5 小时限额。' },
    { question: '之前宣传的首月五折还有吗？', answer: '上线期的首月五折活动已于 2026 年 10 月结束，目前恢复常规月付/年付价；12 月新上线了 MiniMax Code 端内每晚 23:00–09:00 闲时额度翻倍（0.5× 抵扣）。' },
    { question: '国内版和国际版 M Plan 有什么区别？', answer: '国际版为 Go $22 / Explore $55 / Build $132 / Scale $200（年付同样买 10 送 2），用量相对 Go 为 1× / 3× / 7.5× / 11.5×，而国内版 Build 达 12×、Scale 达 33×。' },
    { question: '额度用完会自动扣按量 API 余额吗？', answer: '不会。订阅 Key 只消耗 M Plan 套餐额度与另购的积分包，与按量 API 账户余额相互独立。' },
  ],
})

const kimi = definePlan({
  slug: 'kimi', accent: 'purple', availability: 'active',
  seo: {
    title: 'Kimi Coding Plan 多少钱？K3.1 Pro 与新五档会员价格全解（2026）',
    description: 'Kimi 新会员体系五档全解：Go ¥49（不含编程）/ Plus ¥99 / Pro ¥199 / Max ¥699 / Ultra ¥1,399（年付 8 折省至 ¥3,360），Plus 起可用 Kimi Code 与开源新旗舰 K3.1 Pro（Terminal-Bench 4.0 65.7%），Pro 起解锁 1M 上下文与高速版，取消周限额并支持永不过期加油包。',
    canonical: 'https://codingplan.org/plans/kimi', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: 'Moonshot AI · Kimi Code',
    title: 'Kimi',
    highlight: 'Code Plan',
    description: 'Kimi 新会员体系已全面切换为 Go / Plus / Pro / Max / Ultra 五档（Plus 起含 Kimi Code），搭载 10/23 发布并开源的 2.8T 旗舰 Kimi K3.1 Pro。新套餐取消周限额，仅保留 5 小时滚动频限与月度共享池，并支持永不过期加油包兜底。',
    stats: [{ value: '¥99', label: '编程起步价/月' }, { value: 'K3.1 Pro', label: '2.8T 开源旗舰' }, { value: '1M', label: 'Pro 起解锁' }, { value: '无周限', label: '5h + 月共享池' }],
  },
  modelsTitle: '模型介绍',
  modelsDescription: 'K3.1 Pro 已全面接棒成为主力旗舰；旧版 k3 与 k3-256k 将于 2026/12/18 20:00（UTC+8）从 Kimi Code Plan 下线，建议尽快迁移。',
  models: [
    { icon: '🌟', name: 'Kimi K3.1 Pro（k3.1-pro）', description: '2026/10/23 发布并开源（2.8T 总参 / 104B 激活，原生图文视频多模态）：Terminal-Bench 4.0 达 65.7%（超 GPT-6 Astra 58.2%）、Kimi Code Bench 3.0 长程 61.2%、幻觉率降至 8.3%。仅支持思考模式；Plus 起可用（256K），Pro 起解锁 1M 上下文。', badge: '10/23 开源旗舰' },
    { icon: '⚡', name: 'K3.1 Pro Highspeed / K2.7 Code Highspeed', description: 'K3.1 Pro Highspeed 同质量提速 2–3×（消耗约 2×）；K2.7 Code Highspeed（256K）提速 5–6×（消耗约 3×）。两款高速模型均需 Pro（老 Allegretto）及以上档位解锁。', badge: 'Pro 起解锁' },
    { icon: '💻', name: 'Kimi K2.8 Preview（kimi-for-coding）', description: '9/11 上线的编程专用主力，性能接近 K3 且思考效率大增；所有含 Kimi Code 档位（Plus 起）均直接开放 1M 上下文，沿用 kimi-for-coding ID 零配置生效。' },
    { icon: '⏳', name: 'Kimi K3 / K3-256K（12/18 下线）', description: '上一代旗舰，官方公告将于 2026 年 12 月 18 日 20:00（UTC+8）正式从 Kimi Code Plan 下线，请迁移至 k3.1-pro 或 kimi-for-coding。', badge: '即将下线' },
  ],
  plansTitle: '国内新会员套餐',
  plansDescription: '连续包月与连续包年（8 折）价格如下；Go 档不含 Kimi Code，编程需从 Plus（¥99/月，年付 ¥79/月）起步。原 kimi-cli 已归档并升级为 Kimi Code CLI / Desktop / VS Code。',
  purchaseUrl: 'https://www.kimi.com/code',
  plans: [
    { name: 'Go', badge: '不含编程', price: '¥49', unit: '/月', discount: '连续包年 ¥468（折 ¥39/月）', features: ['不含 Kimi Code 编程权益', '1 个 Agent 任务并行', '网页/办公/PPT/研究会员功能', '20 个项目 · 20GB 存储'], audience: '纯对话办公与非编程轻量用户' },
    { name: 'Plus', badge: '编程入门推荐', price: '¥99', unit: '/月', discount: '连续包年 ¥948（折 ¥79/月）', features: ['2× 基准额度 · 含 Kimi Code', '可用 K3.1 Pro（256K）与 K2.8 Preview（1M）', '取消周限额，5h 滚动频限 + 月度共享池', '2 个 Agent 任务并行 · 支持加油包'], audience: '日常 AI 编程开发者入门主力', featured: true },
    { name: 'Pro', badge: '1M + 高速版', price: '¥199', unit: '/月', discount: '连续包年 ¥1,908（折 ¥159/月）', features: ['4× 基准额度 · 解锁 K3.1 Pro 1M 上下文', '解锁 K3.1 Pro Highspeed 与 K2.7 Highspeed', '目标模式与专属 Kimi Claw', '2 个 Agent 任务并行'], audience: '需要百万上下文与高速出码的进阶开发者' },
    { name: 'Max', badge: '高频主力', price: '¥699', unit: '/月', discount: '连续包年 ¥6,708（折 ¥559/月）', features: ['14× 基准额度', '网页超长 1M 对话权益', '4 个 Agent 任务并行 · 100 项目 · 50GB 存储', '完整 Kimi Code + 高速模型'], audience: '高频重度工程开发与多任务并行' },
    { name: 'Ultra', badge: '旗舰重度', price: '¥1,399', unit: '/月', discount: '连续包年 ¥13,428（折 ¥1,119/月，年省 ¥3,360）', features: ['28× 基准额度', '全档最高月度共享池', '4 个 Agent 任务并行 · 100 项目 · 50GB 存储', '配合加油包应对超大规模任务'], audience: '全天候重度 Agent 工程与多项目团队' },
  ],
  comparison: {
    title: '国内五档横向对比',
    description: '国际版（kimi.ai）不设 Go 档，四档为 Plus $19 / Pro $39 / Max $99 / Ultra $199 每月。',
    columns: ['项目', 'Go', 'Plus', 'Pro', 'Max', 'Ultra'],
    featuredColumn: 2,
    rows: [
      ['连续包月', '¥49', '¥99', '¥199', '¥699', '¥1,399'],
      ['包年折月', '¥39', '¥79', '¥159', '¥559', '¥1,119'],
      ['Kimi Code', '不含', '包含', '包含', '包含', '包含'],
      ['K3.1 Pro 上下文', '—', '256K', '1M', '1M', '1M'],
      ['Highspeed 高速版', '—', '不含', '包含', '包含', '包含'],
      ['Agent 额度倍数', '基准', '2×', '4×', '14×', '28×'],
    ],
  },
  sections: [{
    title: '新旧套餐、加油包与避坑要点',
    cards: [
      { icon: '🗓️', title: '取消周限额', description: '新套餐仅受 Kimi Code 滚动 5 小时频限与月度共享池约束（网页/App/Code/Claw 共用月池），不再卡每周配额。' },
      { icon: '🔋', title: '永不过期加油包', description: '付费会员可充值加油包（国内 ¥25 起、余额上限 ¥10,000），触发 5h 或月限额时自动按 API 近似价兜底且余额永不过期。' },
      { icon: '⚠️', title: 'K3 下线倒计时', description: 'k3 与 k3-256k 将于 2026/12/18 20:00 下线；K3.1 Pro 仅支持思考模式，客户端关闭思考参数将报 HTTP 400。' },
      { icon: '📌', title: '老套餐保权不强迁', description: '旧 Andante / Moderato / Allegretto / Allegro 已停新购，老用户可保留原价与周限额规则继续续费，也可折算升级。' },
    ],
  }],
  tools: ['Kimi Code CLI', 'Kimi Code Desktop', 'Kimi Code for VS Code', 'Claude Code', 'Codex CLI', 'OpenCode'],
  faqs: [
    { question: '国内 Go 档（¥49）能用 Kimi Code 吗？', answer: '不能。国内新套餐中 Go 不包含 Kimi Code 编程权益，写代码需订阅 Plus（¥99/月，包年 ¥79/月）及以上档位；旧套餐 Andante 老用户保留既有权限。' },
    { question: 'K3.1 Pro 和 K3 有什么区别？', answer: 'K3.1 Pro（10/23 发布并开源）基于 K3 大规模联合 RL 训练，Terminal-Bench 4.0 达 65.7%，幻觉率从 23.4% 降至 8.3%，且将于 12/18 全面取代即将下线的 K3。' },
    { question: '怎样才能用到 1M 上下文？', answer: 'Kimi Code 中，K2.8 Preview（kimi-for-coding）全含编程档位（Plus 起）均开放 1M；K3.1 Pro 的 1M 上下文与 Highspeed 高速版从 Pro（¥199/月）起解锁；网页端 1M 超长对话需 Max 起。' },
    { question: 'Kimi CLI 怎么找不到了？', answer: '原 MoonshotAI/kimi-cli 仓库已于 2026/9/23 归档停更，官方已全面升级并整合为 Kimi Code（支持 CLI、桌面端与 VS Code 插件）。' },
  ],
})

const volcengine = definePlan({
  slug: 'volcengine', accent: 'cyan', availability: 'active',
  seo: {
    title: '火山引擎 Coding Plan 多少钱？方舟 Coding / Agent Plan 价格与模型全解（2026）',
    description: '火山引擎方舟双产品线全解：Coding Plan 2.5 折已于 11/8 结束恢复 Lite ¥40 / Pro ¥200（包年 9.5 折）；升级版 Agent Plan 首两月 2.5 折（Small ¥9.9 / Medium ¥49.9）持续至 2027/3/31，叠加邀请 9.5 折！覆盖 GLM-5.4、Kimi K3.1 Pro、MiniMax M4、DeepSeek V4.1 Flash（3 折）与 Doubao-Seed-Evolving。',
    canonical: 'https://codingplan.org/plans/volcengine', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '火山引擎 · 方舟 Coding / Agent Plan',
    title: '火山引擎方舟',
    highlight: 'Coding & Agent Plan',
    description: '国内模型最丰富的双线编程/智能体订阅：Coding Plan 专注代码（Lite ¥40 / Pro ¥200，包年 9.5 折）；全新升级版 Agent Plan 覆盖全模态 + 6 大 Harness 套件且 Small ¥9.9 / Medium ¥49.9 首两月 2.5 折活动延至 2027 年 3 月 31 日！',
    stats: [{ value: '15+', label: '在服模型' }, { value: '¥9.9', label: 'Agent Small 首购' }, { value: '¥40', label: 'Coding Lite 常规' }, { value: '3 折', label: 'DS V4.1 抵扣' }],
  },
  modelsTitle: '最新在服模型阵容',
  modelsDescription: '模型池已于 10–12 月大换血：上线 GLM-5.4（11/25）、Kimi-K3.1-Pro（10/24）、MiniMax-M4（Agent Plan）与 DeepSeek-V4.1-Flash；旧版 K2.7-Code、MiniMax-M3、Kimi-K3、Doubao-2.1-turbo 与 GLM-5.2 均已下线停服。',
  models: [
    { icon: '🌱', name: 'Doubao-Seed-Evolving / 2.1-Pro', description: 'Doubao-Seed-Evolving 于 11/05 再次滚动升级（1M 上下文 / 256K 输出，7 档思考强度），强化多步端到端交付与抗幻觉；2.1-Pro（0915 版）强化跨文件修复与多模态 Coding。', badge: '11/05 升级' },
    { icon: '🔷', name: 'GLM-5.4 / GLM-5.3 系列', description: '11/25 接入智谱新旗舰 GLM-5.4（至 2027/1/31 享 8 折抵扣系数），与 GLM-5.3 / 5.3-Flash 同池可用。', badge: '11/25 新上线 · 8 折' },
    { icon: '🌙', name: 'Kimi-K3.1-Pro / K2.8-Preview', description: '10/24 上线 Kimi-K3.1-Pro（至 2027/1/31 享 5 折抵扣，Auto 夜间 00:00–08:00 路由大幅提升），K2.8-Preview 长期 6 折；旧版 K3 已于 11/25 下线。', badge: '5 折至 2027/1/31' },
    { icon: '🐋', name: 'DeepSeek-V4.1-Flash / V4-Pro', description: 'DeepSeek-V4.1-Flash 11/25 起升级为 3 折超低抵扣至 2027/1/31（之后长期 5 折），Economy 版长期 5 折，另有 V4-Pro 旗舰可选。', badge: '3 折超省额度' },
    { icon: '🔥', name: 'MiniMax-M4（Agent Plan 专属）', description: 'Agent Plan 个人版全四档接入 MiniMax-M4（限时 8 折系数 1.6），并额外包含 Seedream 5.5 生图、Seedance 2.5 视频（Large/Max）与语音模型。', badge: 'Agent Plan 独享' },
    { icon: '✨', name: 'Auto 模式（ark-code-latest）', description: '按任务难度自动调度模型（优惠至 2027/3/31），夜间自动提高 Kimi-K3.1-Pro 路由比例。' },
  ],
  plansTitle: '双产品线套餐详情',
  plansDescription: 'Coding Plan 首两月 2.5 折活动已于 2026/11/8 结束，现按常规价及包季 9.7 折 / 包年 9.5 折发售；需要首两月 ¥9.9/¥49.9 优惠或全模态 + MiniMax M4 + Harness 套件，推荐直接选升级版 Agent Plan（2.5 折延至 2027/3/31，受邀首单再享 9.5 折至 12/31）。',
  purchaseUrl: 'https://www.volcengine.com/activity/codingplan?ac=MMAP8JTTCAQ2&rc=33BB3T98',
  plans: [
    { name: 'Agent Small', badge: '首两月 ¥9.9（2.5 折）', price: '¥40', unit: '/月', discount: '首两月 ¥9.9（至 2027/3/31）· 受邀再 9.5 折（至 12/31）· 包年 ¥456', features: ['AFP 额度：5h 2,000 / 周 7,000 / 月 20,000', '支持 GLM-5.4 / K3.1 Pro / MiniMax M4 / DS V4.1 / Doubao', '含生图/语音 + 5 大 Harness（豆包搜索月免 500 次等）', '支持可选超额后付费，不中断长任务'], audience: '低成本尝鲜多模型与 Agent 工作流的首选入口', featured: true },
    { name: 'Agent Medium', badge: '首两月 ¥49.9（2.5 折）', price: '¥200', unit: '/月', discount: '首两月 ¥49.9（至 2027/3/31）· 包年 ¥2,280（5× Small）', features: ['AFP 额度：5h 10,000 / 周 35,000 / 月 100,000', '解锁 Computer Use Agent（CUA）', 'Small 全部模型与 Harness 权益', '支持可选超额后付费'], audience: '主力全栈开发与多 Agent 高频使用' },
    { name: 'Coding Lite / Pro', badge: '纯代码常规档', price: '¥40 / ¥200', unit: '/月', discount: '包季 9.7 折（¥116.4 / ¥582）· 包年 9.5 折（¥456 / ¥2,280）', features: ['Lite 约 1,200 次/5h（月 1.8 万次）；Pro 为 5 倍', '覆盖 Doubao / GLM-5.4 / K3.1 Pro / DS V4.1 + Auto', '耗尽即停不扣余额（不含 MiniMax M4 与 Harness）', '原 2.5 折首两月活动已于 2026/11/8 结束'], audience: '纯代码编写且偏好固定封顶不超支的用户' },
    { name: 'Agent Large / Max', badge: '重度 + 视频生成', price: '¥500 / ¥1,000', unit: '/月', discount: '包季 9.7 折 · 包年 9.5 折（另有企业 Team 版 2× AFP）', features: ['月额度 250,000 / 500,000 AFP', '独享 Seedance 2.0/2.5 视频生成模型', '全套 6 大 Harness + CUA + 高配并发', '18+ 主流 Agent 工具兼容'], audience: '重度多模态 Agent 团队与专业创作者' },
  ],
  comparison: {
    title: '方舟 Coding Plan vs Agent Plan 核心区别',
    description: '两者使用独立的 Base URL 与 API Key，可按需选择。',
    columns: ['维度', '方舟 Coding Plan', '方舟 Agent Plan'],
    featuredColumn: 2,
    rows: [
      ['档位与月价', 'Lite ¥40 / Pro ¥200', 'Small ¥40 / Medium ¥200 / Large ¥500 / Max ¥1,000'],
      ['首两月 2.5 折活动', '已于 2026/11/8 结束', '进行中至 2027/3/31（¥9.9 / ¥49.9）'],
      ['邀请 9.5 折活动', '已于 2026/11/19 结束', '进行中至 2026/12/31（Small/Medium）'],
      ['计量单位', '5h / 周 / 月调用窗口', '精细 AFP 积分（5h / 周 / 月 + 多模态日额）'],
      ['MiniMax M4 与多模态', '不含 M4、生图、生视频', '全含 M4 / 生图 / 语音；Large+ 含视频'],
      ['6 大 Harness 套件', '不含', '全含（搜索/记忆/Supabase/数据集/进化；Medium+ CUA）'],
      ['超额后付费', '不支持（用完即停）', '支持按需开启'],
    ],
  },
  sections: [{
    title: '2026 年底模型折扣与下线速查',
    warning: 'Coding Plan 的 2.5 折活动已于 11/8 结束，现要享 ¥9.9 / ¥49.9 首两月优惠请认准方舟 Agent Plan（至 2027/3/31）。',
    highlights: [
      'DeepSeek-V4.1-Flash：11/25 起享 3 折超低抵扣至 2027/1/31（之后长期 5 折），批量跑任务极省额度',
      'Kimi-K3.1-Pro 5 折、GLM-5.4 8 折（均至 2027/1/31）；Agent Plan 中 MiniMax-M4 限时 8 折',
      '已下线停服模型：GLM-5.2（08/31）、Doubao-2.1-turbo（10/09）、Kimi-K2.7-Code（10/28）、MiniMax-M3（11/02）、Kimi-K3（11/25）',
      '另提供企业版 Agent Plan（Team Small ¥120 至 Team Max ¥3,000/席/月，AFP 为个人版 2 倍）',
    ],
  }],
  tools: ['Claude Code', 'Codex CLI', 'OpenCode', 'OpenClaw', 'TRAE', 'Cursor', 'Cline', 'Kilo Code', 'WorkBuddy', 'ZCode', 'Hermes Agent'],
  faqs: [
    { question: '火山方舟 ¥9.9 首购活动还在吗？', answer: '分产品线：旧 Coding Plan 的首两月 2.5 折已于 2026/11/8 正式结束；升级版「方舟 Agent Plan」的 Small ¥9.9 / Medium ¥49.9 首两月 2.5 折活动仍在持续，有效期至 2027 年 3 月 31 日，且 12/31 前受邀新客首单可叠加 9.5 折。' },
    { question: 'Coding Plan 和 Agent Plan 选哪个？', answer: '同为 ¥40 / ¥200 起步，目前几乎都推荐直接选 Agent Plan：不仅享首两月 2.5 折优惠，还多出 MiniMax-M4、生图/语音、6 大 Harness 套件（含每月 500 次免费豆包搜索）以及可选超额后付费。' },
    { question: '原来在方舟用的 Kimi K3、MiniMax M3 还能用吗？', answer: '不能。方舟侧 Kimi K2.7 Code（10/28）、MiniMax M3（11/02）与 Kimi K3（11/25）均已停服下线，请迁移至 Kimi-K3.1-Pro、GLM-5.4 或 Agent Plan 内的 MiniMax-M4。' },
    { question: '方舟支持哪些模型抵扣折扣？', answer: '当前 DeepSeek-V4.1-Flash 3 折（至 2027/1/31）、Kimi-K3.1-Pro 5 折、GLM-5.4 8 折、Kimi-K2.8-Preview 长期 6 折，Auto 模式在 00:00–08:00 夜间会大幅提升 Kimi-K3.1-Pro 路由比例。' },
  ],
})

const aliyun = definePlan({
  slug: 'aliyun', accent: 'orange', availability: 'active',
  seo: {
    title: '阿里云 Qwen Coding Plan 多少钱？百炼 Token Plan 四档与 Qwen4-Max（2026）',
    description: '阿里云 Coding Plan 全面升级为百炼 Token Plan 四档：Lite ¥39（新客首月 ¥19.5）/ Essential ¥79（首月 ¥39.5）/ Standard ¥139 / Pro ¥312（原 ¥499 大降价），11/09 全档月 Credits 扩容至 20K–200K，已上线 Qwen4-Max 正式版与 GLM-5.4，夜间 Qwen3.8 4 折、DeepSeek 5 折。',
    canonical: 'https://codingplan.org/plans/aliyun', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '阿里云百炼 · Token Plan',
    title: '阿里云百炼',
    highlight: 'Token Plan',
    description: '11/09 全面升级降价扩容为四档月度 Credits 体系（Lite ¥39 / Essential ¥79 / Standard ¥139 / Pro ¥312），Pro 较原 ¥499 直降 ¥187 且扩容至 200,000 Credits/月！已上线 11/16 正式版旗舰 Qwen4-Max（DeepSWE v1.1 75.7）与 12/04 新增的 GLM-5.4。',
    stats: [{ value: '¥19.5', label: '新客首月起' }, { value: 'Qwen4-Max', label: '2.4T 新旗舰' }, { value: '200K', label: 'Pro 月 Credits' }, { value: '4–5 折', label: '夜间抵扣' }],
  },
  modelsTitle: '模型阵容',
  modelsDescription: '个人版聚合千问 4/3.8、万相、DeepSeek V4.1、智谱 GLM-5.4 等多模态模型共享月度 Credits；团队版 12/08 额外新增 Kimi K3.1 Pro。',
  models: [
    { icon: '🚀', name: 'Qwen4-Max（11/16 正式版）', description: '2.4T 总参 / 71B 激活，GDN+QSA 混合注意力架构，1M 原生图文视频多模态；DeepSWE v1.1 达 75.7、Work360 52.69，单任务成本较 Qwen3.8-Max 降约 60%；Preview 已于 11/25 下线自动转正。', badge: '11/16 新旗舰' },
    { icon: '🔷', name: 'GLM-5.4 / GLM-5.3 系列', description: '12/04 正式接入智谱新旗舰 GLM-5.4，与 GLM-5.3 / 5.2 / 5.1 共享百炼 Credits。', badge: '12/04 新增' },
    { icon: '🐋', name: 'DeepSeek-V4.1-Flash / V4-Pro-0813', description: '包含 DeepSeek-V4.1-Flash-1017（1M + 图像）与 V4-Pro-0813，每晚 22:00–08:00 享 Credits 5 折。', badge: '夜间 5 折' },
    { icon: '💨', name: 'Qwen3.8-Max / Qwen3.8-Flash', description: '上一代千问主力与高速档，个人版每晚 22:00–08:00 享 Credits 4 折超值抵扣（注：Qwen4-Max 暂不参与夜间折扣）。', badge: '夜间 4 折' },
    { icon: '🎨', name: 'Wan 3.0 / Qwen-Image / Audio / HappyWan', description: '万相 3.0 视频、Qwen-Image 3.0 Pro、Audio 3.0 TTS/ASR 与 12/08 新增的 HappyWan，全模态共用 Credits 池。' },
    { icon: '🌙', name: 'Kimi K3.1 Pro（团队版 12/08 新增）', description: '团队版专属扩展池含 Kimi K3.1 Pro、K2.7 Code 与 MiniMax 模型，数据承诺不用于训练。', badge: '团队版专属' },
  ],
  plansTitle: '个人版四档套餐（华北 2 北京）',
  plansDescription: '2026/11/09 起全档扩容且 Pro 降至 ¥312/月；新客首月 5 折（Lite ¥19.5 / Essential ¥39.5）持续至 2027/1/1 00:00。Standard 与 Pro 免费附赠 Harness 权益（超额 88 折）。',
  purchaseUrl: 'https://www.aliyun.com/benefit/scene/codingplan?source=5176.29345612&userCode=j0hv8tuh',
  plans: [
    { name: 'Lite', badge: '新客首月 ¥19.5', price: '¥39', unit: '/月', discount: '新客首月 5 折 ¥19.5（至 2027/1/1）· 年付参考 ¥420', features: ['20,000 Credits/月（原 11,500）', '1–2 个 Agent 并发', '支持 Qwen4-Max / GLM-5.4 / DS V4.1 全模态', '夜间 Qwen3.8 4 折 · DeepSeek 5 折'], audience: '个人轻度开发与低门槛尝鲜 Qwen4-Max' },
    { name: 'Essential', badge: '新客首月 ¥39.5', price: '¥79', unit: '/月', discount: '新客首月 5 折 ¥39.5（至 2027/1/1）· 年付参考 ¥860', features: ['45,000 Credits/月（原 25,500）', '2–3 个 Agent 并发', 'Lite 全部模型与夜间折扣', '支持另购 ¥100 / 20,000 Credits 用量包'], audience: '中轻度日常编程开发者' },
    { name: 'Standard', badge: '推荐 · 含 Harness', price: '¥139', unit: '/月', discount: '季付参考 ¥396 · 年付参考 ¥1,510', features: ['80,000 Credits/月（原 45,000）', '3–4 个 Agent 并发', '附赠 AgentStudio Harness 免费额度 + 超额 88 折', '联网搜索 / 网页解析 / 代码解释器独立计量'], audience: '全职开发者日常主力档位', featured: true },
    { name: 'Pro', badge: '大降价 ¥499→¥312', price: '¥312', unit: '/月', discount: '原价 ¥499 直降 ¥187 · 年付参考 ¥3,550', features: ['200,000 Credits/月（原 180,000）', '6–8 个 Agent 并发', '高配 Harness 权益（搜索/解析/解释器 5× Standard）', '适合重度多 Agent 并行工作流'], audience: '重度工程师与多 Agent 并发任务' },
  ],
  comparison: {
    title: '个人版四档与团队版对比',
    description: '模型 Credits 耗尽后直接 429 阻断、不自动转按量扣费；可增购 ¥100 / 20,000 Credits 用量包（最多同时持 5 个，30 天有效）。',
    columns: ['档位', '月付价', '新客首月', '每月 Credits', 'Agent 并发', 'Harness 权益'],
    featuredColumn: 3,
    rows: [
      ['Lite（个人）', '¥39', '¥19.5', '20,000', '1–2', '无'],
      ['Essential（个人）', '¥79', '¥39.5', '45,000', '2–3', '无'],
      ['Standard（个人）', '¥139', '—', '80,000', '3–4', '附赠 + 超额 88 折'],
      ['Pro（个人）', '¥312', '—', '200,000', '6–8', '高配 + 超额 88 折'],
      ['团队标准/高级/尊享', '¥150/550/1,298/席', '—', '25K/100K/250K', '企业管理', '数据不训练 + K3.1 Pro'],
    ],
  },
  sections: [{
    title: '额度、Harness 与数据隐私规则',
    warning: '注意：88 折超额后付费仅适用于 Standard/Pro 附赠的 Harness 工具（通用 Key），模型 Credits 耗尽后不会自动转按量付费；个人版数据会用于服务改进，企业敏感代码请选团队版。',
    cards: [
      { icon: '🔑', title: '专属 API Key', description: 'Token Plan 使用 sk-sp- 专属 Key 与端点；Harness 权益则通过百炼通用 Key（sk-）调用，不占 Credits。' },
      { icon: '🌙', title: '夜间 4~5 折', description: '每晚 22:00–08:00（UTC+8）个人版调用 Qwen3.8 系列享 4 折、DeepSeek 系列享 5 折；Qwen4-Max 暂不参与。' },
      { icon: '🧰', title: 'Harness 免费额度', description: 'Standard/Pro 附赠每月联网搜索（100/500 次）、网页解析（1K/5K 次）、代码解释器（100/500 次）与生图语音免费额度。' },
      { icon: '📦', title: '旧版 Coding Plan 现状', description: '旧版按次计费 Lite 已全面停售停续；旧 Pro 归入遗留文档仅含 Qwen3.7 等老模型，新用户请直接订阅 Token Plan。' },
    ],
  }],
  tools: ['Qoder', 'Qwen Code', 'Claude Code', 'Cursor', 'Cline', 'Kilo Code', 'OpenCode', 'Codex CLI'],
  contentOrder: ['models', 'plans', 'section:0', 'comparison', 'faq'],
  faqs: [
    { question: '百炼 Token Plan 11 月改版后划算了多少？', answer: '非常显著：11/09 起 Lite 额度从 11,500 涨到 20,000、Standard 从 45,000 涨到 80,000，新增 ¥79 Essential 档，Pro 更是从 ¥499 直降到 ¥312 且额度升至 200,000 Credits/月，同时上线 Qwen4-Max 与 GLM-5.4。' },
    { question: 'Qwen4-Max 享受夜间 4 折吗？', answer: '不享受。目前个人版每晚 22:00–08:00 仅 Qwen3.8-Max / Qwen3.8-Flash 享 4 折、DeepSeek V4/V4.1 系列享 5 折，Qwen4-Max 按标准 Credits 倍率抵扣。' },
    { question: '个人版和团队版的数据隐私有什么区别？', answer: '官方文档注明个人版输入输出会用于服务改进；团队版（标准 ¥150 / 高级 ¥550 / 尊享 ¥1,298 每席每月）承诺数据不用于模型训练，且 12/08 起额外开放 Kimi K3.1 Pro。' },
    { question: 'Credits 用完会自动扣阿里云账户余额吗？', answer: '模型 Credits 不会，耗尽直接返回 429 阻断（需另购 ¥100/20K 用量包）；只有 Standard/Pro 附赠的 Harness 工具在用完免费额度后才按目录价 88 折后付费。' },
  ],
})

const tencentcloud = definePlan({
  slug: 'tencentcloud', accent: 'blue', availability: 'archived',
  seo: {
    title: '腾讯云 Coding Plan [已下线] 与新版 TokenHub Token Plan 升级说明（2026）',
    description: '腾讯云旧版按次计费 Coding Plan（Lite ¥40 / Pro ¥200）已于 2026-04 下线归档，官方已升级为 TokenHub 积分制 Token Plan（通用版 ¥39/¥99/¥299/¥599，Hy 版 ¥28 起），支持 11/04 发布的混元 Hy4 与 GLM-5.4 / MiniMax-M4 / DeepSeek-V4.1-Flash。',
    canonical: 'https://codingplan.org/plans/tencentcloud', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '旧版已下线 · 已升级 TokenHub Token Plan',
    title: '腾讯云',
    highlight: 'Coding Plan（归档）',
    description: '原按次计费的腾讯云 Coding Plan 已于 2026 年 4 月下旬下线归档；腾讯云现已统一迁移至大模型服务平台 TokenHub，推出积分制「通用 Token Plan（¥39 起）」与「Hy Token Plan（¥28 起）」，搭载混元 Hy4 与多家旗舰模型。',
    stats: [{ value: '2026-04', label: '旧版下线' }, { value: '¥28 起', label: '新版 Hy 版' }, { value: '¥39 起', label: '新版通用版' }, { value: 'Hy4', label: '混元新旗舰' }],
  },
  modelsTitle: '新版 TokenHub 主力模型 vs 旧版归档模型',
  modelsDescription: '以下前两项为腾讯云新版 Token Plan 当前主力模型；旧 Coding Plan 历史列表仅作归档参考。',
  models: [
    { icon: '🚀', name: '混元 Hy4 / Hy4 flash（新版 Token Plan）', description: 'Hy4 正式版（11/04 发布，770B/49B，1M 原生视觉 + Computer Use，WorkBuddy 通过率 96.15%）与 Hy4 flash（11/16，224B/12B，耗时降 70%）；Hy 专属版与通用版均可调用。', badge: '新版在售' },
    { icon: '🧩', name: '第三方旗舰聚合（新版通用 Token Plan）', description: '通用 Token Plan 聚合 GLM-5.4 / 5.3、MiniMax-M4（12/03 上架）、DeepSeek-V4.1-Flash / V4-Pro、MiMo-V2.6-Flash 与 Auto 路由。', badge: '新版在售' },
    { icon: '📦', name: '旧 Coding Plan 历史模型（已停售）', description: '原归档型号含 Tencent HY 2.0 Instruct、GLM-5、Kimi-K2.5 与 MiniMax-M2.5，现已全部退役。', badge: '历史归档' },
  ],
  plansTitle: '旧版 Coding Plan 归档（已下架）',
  plansDescription: '旧按次套餐均已下架不提供购买；需要腾讯云当前在售订阅请参考下方新版 TokenHub Token Plan 对比表。',
  plans: [
    { name: '旧 Lite（已下架）', badge: '历史归档', price: '¥40', unit: '/月', discount: '历史首月 ¥7.9 · 次月 ¥20', features: ['1,200 次/5h · 9,000 次/周 · 18,000 次/月', '2026-04 已下线停售'], audience: '历史归档对照', disabled: true },
    { name: '旧 Pro（已下架）', badge: '历史归档', price: '¥200', unit: '/月', discount: '历史首月 ¥39.9 · 次月 ¥100', features: ['6,000 次/5h · 45,000 次/周 · 90,000 次/月', '2026-04 已下线停售'], audience: '历史归档对照', disabled: true },
  ],
  comparison: {
    title: '腾讯云新版 TokenHub Token Plan 个人版速查（1 元 = 20 积分）',
    description: '同一主账号最多同时持 1 个通用版 + 1 个 Hy 版，共用同一 API Key 自动匹配模型扣减；月度积分到期清零、用尽即停不转按量。',
    columns: ['档位', '通用版月价（积分）', 'Hy 专属版月价（积分）', '适用场景'],
    featuredColumn: 1,
    rows: [
      ['Lite（体验）', '¥39（780 积分）', '¥28（560 积分）', '首次体验与轻度问答'],
      ['Standard（基础）', '¥99（1,980 积分）', '¥78（1,560 积分）', '轻度日常编码'],
      ['Pro（进阶）', '¥299（5,980 积分）', '¥238（4,760 积分）', '每日高频开发 / Agent'],
      ['Max（专业）', '¥599（11,980 积分）', '¥468（9,360 积分）', '重度多 Agent 生产力'],
    ],
  },
  sections: [{
    title: '迁移与新版接入说明',
    headingLevel: 3,
    warning: '旧版 Coding Plan 与旧混元大模型平台均已全面停服下线，新购请直接前往腾讯云 TokenHub 控制台核对实时积分表。',
    highlights: [
      '腾讯云官方明确「Token Plan 是 Coding Plan 的全新升级」，自 2026/8/31 起统一采用积分制（1 元 = 20 积分）',
      '通用 Token Plan 与 Hy Token Plan 均兼容 WorkBuddy / CodeBuddy（原生预置入口）、Claude Code、OpenCode、Cursor、Cline 与 Codex CLI',
      '企业另提供轻享套餐（¥100/月起）与专业套餐（¥500/月起）',
    ],
  }],
  tools: ['WorkBuddy', 'CodeBuddy', 'Claude Code', 'OpenCode', 'Cursor', 'Cline', 'Kilo Code', 'Codex CLI'],
  toolsTitle: '新版 Token Plan 兼容工具',
  contentOrder: ['models', 'comparison', 'section:0', 'plans', 'tools', 'faq'],
  faqs: [
    { question: '腾讯云 Coding Plan 还能买吗？', answer: '不能，旧版按次计费 Coding Plan 已于 2026 年 4 月下旬下线；腾讯云现已推出升级版 TokenHub Token Plan（通用版 ¥39 起、Hy 版 ¥28 起），功能与模型阵容全面超越旧版。' },
    { question: '新版通用 Token Plan 和 Hy Token Plan 区别是什么？', answer: 'Hy 版专注腾讯自研混元 Hy4 与 Hy4 flash，起步价更低（¥28/月）；通用版额外聚合 GLM-5.4、MiniMax-M4、DeepSeek-V4.1-Flash、MiMo-V2.6-Flash 等第三方旗舰，两者可同时持有并共用同一个 API Key。' },
    { question: 'WorkBuddy / CodeBuddy 可以直接用腾讯云 Token Plan 吗？', answer: '可以，WorkBuddy 与 CodeBuddy 客户端内置了腾讯云 Token Plan 一键接入预设，也可单独购买 Buddy 体系会员积分。' },
  ],
})

const xiaomi = definePlan({
  slug: 'xiaomi', accent: 'orange', availability: 'active',
  seo: {
    title: '小米 MiMo Token Plan 详解 2026 - MiMo-V2.6 全模态，¥39/月无 5h 限额',
    description: '小米 MiMo Token Plan 全解：个人版 ¥39 / ¥99 / ¥329 / ¥659（首购/年付 88 折 ¥408 起）与团队版全档无 5 小时/周限额，搭载 MIT 开源的 MiMo-V2.6-Pro（1.02T，DeepSWE v1.1 71.9）与 V2.6-Flash，Pro/Max 限时开放 UltraSpeed，夜间 0.8× 消耗。',
    canonical: 'https://codingplan.org/plans/xiaomi', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '小米 · MiMo Token Plan',
    title: '小米 MiMo',
    highlight: 'Token Plan',
    description: '全档明确「无 5 小时限额、无周限额」的稀缺月度/年度 Credits 订阅！全面升级 MIT 开源全模态旗舰 MiMo-V2.6-Pro（1.02T，DeepSWE v1.1 71.9）与 V2.6-Flash，Pro/Max 限时开放极速版 UltraSpeed，夜间 00:00–08:00 享 0.8× 消耗。',
    stats: [{ value: '无 5h/周限', label: '核心优势' }, { value: '¥34', label: '包年折月起' }, { value: '1.02T', label: 'V2.6-Pro 开源' }, { value: '0.8×', label: '夜间抵扣' }],
  },
  modelsTitle: '模型介绍',
  modelsDescription: '旧版 MiMo-V2.5 与 V2.5-Pro 已于 2026/10/21 正式退役下线；当前文本主力为 MIT 开源的 V2.6 系列，语音 ASR 与 TTS 仍在服役。',
  models: [
    { icon: '🔥', name: 'MiMo-V2.6-Pro（MIT 开源）', description: '2026/9/22 发布的 1.02T 总参 / 42B 激活稀疏 MoE，原生文本/图像/视频/音频全模态 + 1M 上下文；DeepSWE v1.1 71.9、Terminal Bench 2.1 89.9、OSWorld-Verified 82.0。', badge: 'MIT 开源旗舰' },
    { icon: '⚡', name: 'MiMo-V2.6-Pro-UltraSpeed', description: '同 1T 检查点构建的极速推理版，适合强实时交互编码；目前向 Token Plan Pro 与 Max 档位限时开放。', badge: 'Pro/Max 限时开放' },
    { icon: '💨', name: 'MiMo-V2.6-Flash（MIT 开源）', description: '309B 总参 / 15B 激活全模态高速档（1M 上下文），DeepSWE v1.1 67.9、Terminal Bench 2.1 87.6，日常高性价比出码主力。' },
    { icon: '🔊', name: 'MiMo-V2.5-ASR / TTS 系列', description: 'V2.5 语音识别与语音合成（含音色克隆/设计）持续服役，其中 TTS 系列限时免费不扣 Credits。', badge: 'TTS 限时免费' },
  ],
  plansTitle: '个人版与团队版套餐',
  plansDescription: '个人版月付首购 88 折、连续包年 88 折（最新官方取整价 ¥408 / ¥1,044 / ¥3,468 / ¥6,948）；另提供按席位团队版（Standard / Pro / Max 同价，按月重置不结转）。',
  purchaseUrl: 'https://platform.xiaomimimo.com/token-plan',
  plans: [
    { name: 'Lite', badge: '尝鲜入门', price: '¥39', unit: '/月', discount: '首购 88 折 ¥34.32 · 连续包年 ¥408（折 ¥34/月）', features: ['41 亿 Credits/月（492 亿/年）', '无 5 小时限额 · 无周限额', '支持 MiMo-V2.6-Pro / Flash / ASR / 免费 TTS', '夜间 00:00–08:00 享 0.8× 消耗'], audience: '轻度个人开发者与尝鲜用户', ctaLabel: '立即订阅 Lite →' },
    { name: 'Standard', badge: '日常主力', price: '¥99', unit: '/月', discount: '首购 ¥87.12 · 包年 ¥1,044（折 ¥87/月）· 有团队版', features: ['110 亿 Credits/月（1,320 亿/年，2.7× Lite）', '无 5 小时限额 · 无周限额', '支持 V2.6 全系 + 全工具兼容', '国际价 $16/月（年付 $168.96）'], audience: '日常中等频率开发与团队标准席位', ctaLabel: '立即订阅 Standard →' },
    { name: 'Pro', badge: '推荐 · 含 UltraSpeed', price: '¥329', unit: '/月', discount: '首购 ¥289.52 · 包年 ¥3,468（折 ¥289/月）· 有团队版', features: ['380 亿 Credits/月（4,560 亿/年，9.3× Lite）', '限时解锁 MiMo-V2.6-Pro-UltraSpeed 极速版', '无 5 小时限额 · 无周限额', '国际价 $50/月（年付 $528）'], audience: '高频专业开发与需要低延迟交互的工程师', ctaLabel: '立即订阅 Pro →', featured: true },
    { name: 'Max', badge: '重度 / 团队', price: '¥659', unit: '/月', discount: '首购 ¥579.92 · 包年 ¥6,948（折 ¥579/月）· 有团队版', features: ['820 亿 Credits/月（9,840 亿/年，20× Lite）', '限时解锁 MiMo-V2.6-Pro-UltraSpeed 极速版', '无 5 小时限额 · 无周限额', '国际价 $100/月（年付 $1,056）'], audience: '极端重度个人与研发团队', ctaLabel: '立即订阅 Max →' },
  ],
  comparison: {
    title: '个人版四档速查（无 5h/周限额）',
    description: '团队版仅设 Standard / Pro / Max 三档（不享首购 88 折，年付仍享 88 折，席位额度按月重置不结转）。',
    columns: ['档位', '人民币月付', '年付 88 折', '月 Credits', 'UltraSpeed'],
    featuredColumn: 3,
    rows: [
      ['Lite', '¥39（$6）', '¥408（¥34/月）', '41 亿', '不含'],
      ['Standard', '¥99（$16）', '¥1,044（¥87/月）', '110 亿', '不含'],
      ['Pro', '¥329（$50）', '¥3,468（¥289/月）', '380 亿', '限时包含'],
      ['Max', '¥659（$100）', '¥6,948（¥579/月）', '820 亿', '限时包含'],
    ],
  },
  sections: [{
    title: '核心亮点与规则提醒',
    cards: [
      { icon: '🚀', title: '无 5 小时 / 周限额', description: '不用担心密集冲刺写代码时撞 5 小时墙，在周期总 Credits 内自由节奏使用。' },
      { icon: '🌙', title: '夜间 0.8× 抵扣', description: '北京时间 00:00–08:00 自动按 0.8 倍 Credits 扣减，夜猫子开发更省额度。' },
      { icon: '🦞', title: 'MiMo Claw 服务', description: '支持叠加 MiMo Claw（首次 ¥14.9/月、限时 ¥19.9/月或 ¥233.8/年；最新落地页标注 Include MiMo Claw，以结算页为准）。' },
      { icon: '🤝', title: '邀请返利与开源生态', description: '邀好友首单享返利（首单返 10%，年费会员翻倍）；V2.6-Pro/Flash 权重、技术报告与 7K+ RL 环境均以 MIT 开源。' },
    ],
    warning: 'MiMo-V2.5 与 V2.5-Pro 已于 2026/10/21 正式下线停服，请使用 mimo-v2.6-pro 或 mimo-v2.6-flash；ASR 与 TTS 仍正常可用。',
  }],
  tools: ['OpenClaw', 'Codex CLI', 'Claude Code', 'MiMo Code', 'OpenCode', 'Kilo Code', 'Cline', 'Cherry Studio', 'Qwen Code'],
  faqs: [
    { question: '小米 MiMo Token Plan 真的没有 5 小时和周限额吗？', answer: '是的。官方明确标注全档无 5 小时限额、无周限额（No weekly cap · No 5-hour cap），非常适合集中冲刺型开发节奏。' },
    { question: 'V2.5 系列下线后还能用哪些模型？', answer: '文本模型已全面升级为 MIT 开源的 MiMo-V2.6-Pro（1.02T）与 MiMo-V2.6-Flash（309B），Pro/Max 档限时开放 UltraSpeed 极速版；语音 mimo-v2.5-asr 与限时免费的 TTS 仍在服役。' },
    { question: '团队版和个人版有什么不同？', answer: '团队版提供 Standard / Pro / Max 三档（与个人版同价，年付同享 88 折但不享首购 88 折），支持统一管理多席位，无论月付或年付，席位额度均按月重置、当月未用完不结转。' },
    { question: '夜间 0.8× 折扣怎么触发？', answer: '北京时间每日 00:00 至 08:00（UTC 16:00–24:00）期间发起的调用自动按 0.8 倍消耗 Credits，无需手动开关。' },
  ],
})

const baiyunzhisuan = definePlan({
  slug: 'baiyunzhisuan', accent: 'cyan', availability: 'active',
  seo: {
    title: '白云智算 API 详解 - MiniMax/GLM/DeepSeek/Kimi/Qwen 注册送450元代金券',
    description: '白云智算按量 API 详解：注册实名领 ¥150、完成首调再领 ¥300 代金券（合计 ¥450）的步骤，MiniMax / GLM / DeepSeek / Kimi / Qwen 多模型按 token 计费规则与 OpenAI 兼容接口接入 Claude Code，以及与 AI 编程订阅套餐的差异。',
    canonical: 'https://codingplan.org/plans/baiyunzhisuan', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: '白云智算 · 按量 API',
    title: '白云智算',
    highlight: '大模型 API',
    description: '按 token 用量付费，无固定月费门槛；通过推荐链接注册并完成实名与首调，最高领取 ¥450 代金券，适合低频使用、自动化脚本或作为订阅套餐超额兜底。',
    stats: [{ value: '¥450', label: '最高代金券' }, { value: '0', label: '固定月费' }, { value: '5+', label: '模型系列' }, { value: 'OpenAI', label: '兼容 API' }],
  },
  modelsTitle: '支持的模型系列',
  modelsDescription: '多厂商开源与闭源模型按量聚合调用，具体最新在售型号与单价以白山/白云控制台实时列表为准。',
  models: [
    { icon: '🔥', name: 'MiniMax 系列', description: 'MiniMax 模型按量 API。' },
    { icon: '🔷', name: '智谱 GLM 系列', description: '智谱 GLM 编程与推理模型 API。' },
    { icon: '🐋', name: 'DeepSeek 系列', description: 'DeepSeek V4 / Flash / Pro 按量 API。' },
    { icon: '🌙', name: 'Kimi 系列', description: 'Moonshot Kimi 系列模型 API。' },
    { icon: '☁️', name: 'Qwen（千问）系列', description: '通义千问代码与通用模型 API。' },
  ],
  plansTitle: '注册福利',
  plansDescription: '这是按量 API 新客代金券福利，不是月度固定订阅套餐。',
  plans: [
    { name: '实名认证', badge: '即时到账', price: '¥150', unit: '代金券', features: ['通过推荐链接注册', '完成实名认证', '通常即时到账'], audience: '首次注册用户' },
    { name: '首次 API 调用', badge: '约3个工作日', price: '¥300', unit: '代金券', features: ['完成首次 API 调用', '进入审核流程', '约 3 个工作日到账'], audience: '完成首调的新用户', featured: true },
  ],
  sections: [
    { title: '如何领取', highlights: ['通过带 referralCode 的推荐链接注册', '完成实名认证领取 ¥150', '创建 API Key 并完成首次调用，审核后领取 ¥300'] },
    { title: '按量计费的优势', headingLevel: 3, cardHeadings: false, cards: [{ icon: '🪙', title: '无固定月费', description: '代金券用完后按实际 token 用量收费，无闲置浪费。' }, { icon: '🔀', title: '多模型切换', description: '一个兼容接口接入多个厂商模型系列。' }, { icon: '🧩', title: 'OpenAI 兼容', description: '可直接配置到 Claude Code、OpenCode、Cursor 与 Cline。' }] },
    { title: '与订阅套餐的区别', warning: '低频或自动化脚本场景按量付费更灵活；全天候高频交互编码时，订阅制 Coding Plan 往往更便宜。', cards: [{ title: '白云智算（按量 API）', description: '按实际 token 付费，适合脚本、CI/CD 与套餐兜底。' }, { title: '订阅套餐（智谱/MiniMax/方舟等）', description: '固定月费换取大额周期配额，适合重度交互写码。' }] },
  ],
  tools: ['Claude Code', 'OpenCode', 'Cursor', 'Cline', 'Kilo Code', 'OpenAI 兼容客户端'],
  contentOrder: ['plans', 'section:0', 'models', 'section:1', 'section:2', 'faq', 'final-cta'],
  finalCta: { title: '立即领取 ¥450 代金券', label: '立即注册领取', href: 'https://ai.baishan.com/auth/login?referralCode=KctW2lcraE' },
  faqs: [
    { question: '¥150 代金券何时到账？', answer: '完成实名认证后通常即时到账，具体以活动页实时规则为准。' },
    { question: '¥300 代金券何时到账？', answer: '完成首次 API 调用后进入审核，通常约 3 个工作日到账。' },
    { question: '必须通过推荐链接注册吗？', answer: '是。直接访问官网注册可能无法获得页面所述推荐福利。' },
    { question: '代金券用完后如何收费？', answer: '按模型实际 token 用量计费，没有强制月费。' },
  ],
})

const opencodeGo = definePlan({
  slug: 'opencode-go', accent: 'slate', availability: 'active',
  seo: {
    title: 'OpenCode Go / Plus / Teams 详解 2026 - $10 起畅用 30+ 开源与前沿模型',
    description: 'OpenCode Go 三档全解：Go $10/月（年付 $9）、Go Plus $40/月（年付 $36）、Go Teams $20/成员/月；实时覆盖 37 款模型（含 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4 Max、DeepSeek V4.1 Flash、MiMo-V2.6、Step-5、Hy4、Grok 4.7）与 4 款免费兜底模型，原生兼容 Claude Code / Codex 等 8+ 工具。',
    canonical: 'https://codingplan.org/plans/opencode-go', locale: 'zh-CN', ogType: 'article',
  },
  hero: {
    badge: 'OpenCode · Go / Plus / Teams',
    title: 'OpenCode',
    highlight: 'Go 订阅体系',
    description: '开源顶流终端 Agent（23 万+ Stars）推出的三档多模型订阅：Go $10 / Go Plus $40 / Go Teams $20 每人每月。API 实时聚合 37 款模型（含 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4 Max、DeepSeek V4.1 Flash、Step-5 等），同时认证支持 Claude Code、Codex 等 8 款主流 Agent！',
    stats: [{ value: '$9', label: 'Go 年付折月' }, { value: '37 款', label: 'API 实时模型' }, { value: '3 档', label: 'Go / Plus / Teams' }, { value: '4 款', label: '超限免费模型' }],
  },
  modelsTitle: '实时模型阵容（31 款对话 + 决策/嵌入）',
  modelsDescription: '所有计费模型共享同一总额度池，不同模型对应不同月等效美元上限（Go 档 $15–$200，Plus 档最高 $400）；超限后仍可继续使用 4 款免费无限量模型。',
  models: [
    { icon: '🏆', name: '最新国产旗舰全收录', description: 'GLM-5.4（$15/$60）、MiniMax M4（$15/$60）、Kimi K3.1 Pro（$60/$120）、Qwen4 Max（$15/$60）、Step-5（限时提额 $60/$180）、MiMo-V2.6-Pro（$15/$60）、腾讯 Hy4（$60/$240）。', badge: '12 月全上新' },
    { icon: '⚡', name: '超高额度高频主力', description: 'GLM-5.3（Go $200 / Plus $400 超高池！）、DeepSeek V4.1 Flash 1017（$100/$200，工作日峰时 2×）、Hy4 flash（$100/$200）、LongCat-2.5（$60/$240）、GLM-5.3-Flash / MiMo-V2.6-Flash（$60 起）。', badge: '超高性价比' },
    { icon: '🌍', name: '海外精选与轻量高速档', description: 'Grok 4.7（$15/$60）、Claude Haiku 5.5（$15/$60）、GPT-6 Luna（$15/$60）、Gemini 4 Argon（$15/$60）、Meta Muse Spark 1.3 Contributor（$60/$120，需开启训练许可）。' },
    { icon: '🎁', name: '4 款免费兜底模型', description: '超限后仍可无限调用 Muse Ember 1.1 Free（12/09 上线，不训练）、SubQ Savant 1.4 Free（4M 上下文，不训练）、Beam Contributor 与 Iceman Contributor Free（后两款允许训练）。', badge: '超限可用' },
  ],
  plansTitle: '三档订阅方案',
  plansDescription: 'Go 与 Go Plus 支持 3/6/12 个月预付最高 9 折；10/28 新增的 Go Teams 面向团队，所有模型月额度统一比 Go 高 $5/月并支持独立预算与权限管控。',
  purchaseUrl: 'https://opencode.ai/go?ref=JBT5KJRCD4',
  plans: [
    { name: 'Go', badge: '个人高性价比', price: '$10', unit: '/月', discount: '3 月 $28.5 · 6 月 $55.5 · 年付 $108（折 $9/月）', features: ['37 款全量模型共享总额度池', '单模型月等效额度 $15–$200（GLM-5.3 达 $200、DS V4.1 $100）', '5h 20% / 周 50% / 月 100% 滚动刷新', '超限可用 4 款免费模型或开 Extra Usage'], audience: '个人开发者与多模型轮换党', featured: true },
    { name: 'Go Plus', badge: '重度 2×–4×', price: '$40', unit: '/月', discount: '3 月 $114 · 6 月 $222 · 年付 $432（折 $36/月）', features: ['同模型列表，各模型额度提升至 Go 的 2×–4×', 'GLM-5.4 / M4 / Qwen4 Max 升至 $60，GLM-5.3 达 $400', '5h 20% / 周 50% / 月 100%', '兼容 Claude Code / Codex 等 8 款主流 Agent'], audience: '全天候高频编码的个人重度用户' },
    { name: 'Go Teams', badge: '10/28 新增 · 团队', price: '$20', unit: '/成员/月', discount: '仅月付 · 1 人起订（按成员独立额度）', features: ['每位成员所有模型月额度统一比 Go 高 $5/月', '统一账单 + 按成员设置消费上限', '支持隐私与数据地区政策管控（ZDR 策略）', '默认开启 Extra Usage 保障任务不中断'], audience: '需要集中账单与合规管控的研发团队' },
  ],
  comparison: {
    title: '代表模型月等效额度对比（美元）',
    description: '所有计费模型共享同一 100% 总额度池（例：在 $15 上限模型花 $1.5 = 消耗 10% 总额度）；5h 窗口占 20%，周窗口占 50%（周一 00:00 UTC 重置）。',
    columns: ['模型', 'Go ($10/月)', 'Go Plus ($40/月)', 'Go Teams ($20/人)'],
    featuredColumn: 1,
    rows: [
      ['GLM-5.4 / MiniMax M4 / Qwen4 Max', '$15', '$60', '$20'],
      ['Kimi K3.1 Pro / GLM-5.3-Flash', '$60', '$120 / $180', '$65'],
      ['DeepSeek V4.1 Flash / Hy4 flash', '$100', '$200', '$105'],
      ['GLM-5.3', '$200', '$400', '$205'],
      ['4 款 Free 免费模型', '不限额', '不限额', '不限额'],
    ],
  },
  sections: [{
    title: '额度算法、隐私与跨工具接入要点',
    cards: [
      { icon: '📊', title: '共享百分比池', description: '并非每个模型独立给额度，而是按各自月等效美元上限折算总池百分比；高额度模型（GLM-5.3/DS V4.1）更耐用。' },
      { icon: '🔌', title: '8+ Agent 官方认证', description: '不仅限于 OpenCode，官方明确认证兼容 Claude Code、Codex（自动转 Responses 协议）、Hermes、ZCode、Pi、OpenClaw、Kilo Code CLI、MiMo Code。' },
      { icon: '🔒', title: '隐私与地区开关', description: 'DeepSeek / LongCat 需在设置中开启 Global 区域；Contributor 折扣/免费模型默认关闭，需显式授权数据训练方可用。' },
      { icon: '💳', title: 'Extra Usage 无加价兜底', description: '超限后开启 Extra Usage 可无缝转扣 OpenCode Console 预付余额（模型原价仅收通道费），或切 4 款免费模型零成本续跑。' },
    ],
  }],
  tools: ['OpenCode', 'Claude Code', 'Codex CLI', 'Hermes Agent', 'ZCode', 'OpenClaw', 'Kilo Code CLI', 'MiMo Code'],
  finalCta: { title: '立即订阅 OpenCode Go', label: '前往 opencode.ai/go →', href: 'https://opencode.ai/go?ref=JBT5KJRCD4' },
  faqs: [
    { question: 'OpenCode Go 能用 GLM-5.4、MiniMax M4 和 Qwen4 Max 吗？', answer: '都能。截至 2026 年 12 月 10 日，OpenCode Go 实时目录已收录 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4 Max、DeepSeek V4.1 Flash、Step-5、Hy4、MiMo-V2.6 等 37 款模型。' },
    { question: '为什么说不是所有模型都是 $60 额度？', answer: 'OpenCode Go 按每个模型分别设定月等效美元上限（如 GLM-5.4 为 $15、K3.1 Pro 为 $60、DS V4.1 Flash 为 $100、GLM-5.3 高达 $200），且所有计费模型共享同一个 100% 额度池。' },
    { question: 'Go Plus 和 Go Teams 怎么选？', answer: '个人高频选 Go Plus（$40/月，各模型额度提升 2×–4×，年付 $36/月）；需要公司统一账单、按人控预算和隐私地区合规选 Go Teams（$20/成员/月，每模型月额比 Go 高 $5）。' },
    { question: 'Go 订阅能直接接 Codex CLI 吗？', answer: '可以。OpenCode Go 提供 /inference/go/openai/v1 端点并自动兼容 Codex CLI 所需的 Responses 协议，无需自己搭代理。' },
  ],
})

export const plansBySlug: Record<string, PlanPageData> = {
  zhipu,
  minimax,
  kimi,
  volcengine,
  aliyun,
  tencentcloud,
  xiaomi,
  baiyunzhisuan,
  'opencode-go': opencodeGo,
  ...extraPlansBySlug,
}

export const planSlugs = Object.keys(plansBySlug)

export function getPlan(slug: string) {
  return plansBySlug[slug]
}
