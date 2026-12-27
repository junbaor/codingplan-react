/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 models-latest 的 8 款 2026 Q4 新旗舰模型数据
 * [OUTPUT]: 对外提供全站 17 个模型评测页数据、modelSlugs、modelsBySlug 与 getModel 查询函数
 * [POS]: data 的模型长尾承接层与统一聚合入口，承接「模型名 + 怎么样/价格/coding plan」查询并导向最新套餐
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData } from '../types'
import { defineContentPage } from './content-page'
import { latestModelsBySlug } from './models-latest'

export const glm53 = defineContentPage({
  slug: 'glm-5.3',
  accent: 'blue',
  seo: {
    title: 'GLM-5.3 模型评测 2026 - 已开源 753B 编程旗舰，OpenCode Go $200 高额度',
    description: '智谱 GLM-5.3 评测：753B 开源纯文本编程旗舰（zai-org/GLM-5.3），Terminal-Bench 3.0 28.3、DeepSWE v1.1 66.9、FrontierSWE 78.1；智谱已发继任者 GLM-5.4，GLM-5.3 在 OpenCode Go 享 $200–$400 超高月额度。',
    canonical: 'https://codingplan.org/models/glm-5.3',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '已开源 · 智谱 GLM-5.3',
    title: 'GLM-5.3',
    highlight: '高额度开源代码主力',
    description: '2026 年 8 月发布并已开源权重的 753B 纯文本编程旗舰。智谱虽已于 11/23 推出更强更省积分的新旗舰 GLM-5.4，但 GLM-5.3 仍在智谱、方舟、百炼保留可用，且在 OpenCode Go 拥有全池最高的 $200/$400 月等效额度。',
    stats: [
      { value: '753B', label: '开源权重（HF）' },
      { value: '78.1', label: 'FrontierSWE' },
      { value: '$200', label: 'OpenCode Go 月额度' },
    ],
  },
  sections: [
    {
      title: '能力速览与定位演变',
      cards: [
        { icon: '🏆', title: '硬核公开基准', description: 'Terminal-Bench 3.0 28.3、Terminal-Bench 2.1 88.2、DeepSWE v1.1 66.9、FrontierSWE 78.1、CyberGym 84.5。' },
        { icon: '🔓', title: '权重已开源', description: '完整权重发布于 HuggingFace（zai-org/GLM-5.3），而新旗舰 GLM-5.4 截至 12 月尚未开源，自托管用户仍首选 5.3 / 5.3-Flash。' },
        { icon: '⚡', title: 'OpenCode Go 额度王', description: '在 OpenCode Go $10/月内提供高达 $200 月等效额度（Go Plus $400），是刷大工程量的极高性价比主力。' },
        { icon: '🔁', title: '与 GLM-5.4 怎么选', description: '智谱自有套餐内优先选 GLM-5.4（原生多模态且积分系数低 1/3）；OpenCode Go 或自部署场景选 GLM-5.3。' },
      ],
    },
    {
      title: '哪些套餐能用 GLM-5.3（2026 年 12 月）',
      table: {
        columns: ['平台', '入门价', 'GLM-5.3 可用性'],
        featuredColumn: 1,
        rows: [
          ['OpenCode Go', '$10/月（年付 $9）', 'Go $200 / Go Plus $400 超高月额度，性价比最高'],
          ['火山引擎方舟', '¥9.9/月起（Agent Small）', 'Coding & Agent Plan 均保留可用（另有新旗舰 GLM-5.4）'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39 常规', '个人版/团队版在售，另有 12/04 新增的 GLM-5.4'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '全档保留不强切，但同套餐内 GLM-5.4 系数更省 1/3'],
        ],
        rowLinks: ['/plans/opencode-go', '/plans/volcengine', '/plans/aliyun', '/plans/zhipu'],
      },
    },
  ],
  faqs: [
    { question: 'GLM-5.4 发布后还需要用 GLM-5.3 吗？', answer: '分渠道：在智谱自家 Coding Plan 里建议直接用 GLM-5.4（更强、多模态且省 1/3 积分）；在 OpenCode Go 里 GLM-5.3 给到 $200/$400 超高月额度（GLM-5.4 为 $15/$60），跑日常重任务反而用 5.3 更耐用。' },
    { question: 'GLM-5.3 开源吗？', answer: '已开源，权重托管于 HuggingFace（zai-org/GLM-5.3）；同系多模态高速版 GLM-5.3-Flash 同样已开源。' },
  ],
  related: [
    { kind: '新旗舰', title: 'GLM-5.4 评测', description: '11/23 发布的新一代 Loop Transformer 旗舰。', href: '/models/glm-5.4' },
    { kind: '详情', title: 'OpenCode Go 详解', description: 'GLM-5.3 享有 $200–$400 超高额度的平台。', href: '/plans/opencode-go' },
    { kind: '详情', title: '智谱 GLM Coding Plan', description: '官方主场套餐详情。', href: '/plans/zhipu' },
  ],
})

export const glm52 = defineContentPage({
  slug: 'glm-5.2',
  accent: 'blue',
  seo: {
    title: 'GLM-5.2 模型评测 2026 - 经典开源旗舰与 GLM-5.4 升级路径',
    description: '智谱 GLM-5.2 现状速查：曾登顶 LMArena 代码榜开源第一，现已被同系 GLM-5.3（开源）与 11/23 发布的 GLM-5.4（Loop Transformer，1.5 倍套餐用量）全面接棒；火山方舟与 OpenCode Go 均已下线 GLM-5.2。',
    canonical: 'https://codingplan.org/models/glm-5.2',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '历史旗舰 · 智谱 GLM-5.2',
    title: 'GLM-5.2',
    highlight: '已由 GLM-5.4 / 5.3 接棒',
    description: '2026 年 6 月发布的里程碑开源旗舰（LMArena 代码榜开源第一）。截至 2026 年 12 月，火山方舟（8/31）与 OpenCode Go（11/19）均已正式退役 GLM-5.2，智谱官网在售目录也已全面升级为 GLM-5.4 / GLM-5.3 / GLM-5.3-Flash。',
    stats: [
      { value: '已接棒', label: '推荐迁 GLM-5.4' },
      { value: 'MIT', label: '开源权重留存' },
      { value: '1M', label: '上下文规格延续' },
    ],
  },
  sections: [
    {
      title: '各平台现状与推荐迁移目标',
      table: {
        columns: ['平台', 'GLM-5.2 当前状态', '推荐替代模型'],
        featuredColumn: 2,
        rows: [
          ['智谱 GLM Coding Plan', '官网目录已移除，仅列 5.4 / 5.3 / 5.3-Flash', 'GLM-5.4（系数低 1/3 + 原生多模态）'],
          ['火山引擎方舟', '已于 2026/08/31 下线停服', 'GLM-5.4（11/25 上线，限时 8 折）'],
          ['OpenCode Go', '已于 2026/11/19 退役', 'GLM-5.3（$200 高额度）或 GLM-5.4'],
          ['阿里云百炼 Token Plan', '仍保留历史兼容选项', 'GLM-5.4（12/04 新增）或 Qwen4-Max'],
        ],
        rowLinks: ['/plans/zhipu', '/plans/volcengine', '/plans/opencode-go', '/plans/aliyun'],
      },
    },
    {
      title: '升级收益说明',
      highlights: [
        '纯文本开源自托管需求：直接升级同基座强化后的开源 GLM-5.3（Terminal-Bench 3.0 由 4.6 跃升至 28.3）',
        '智谱 Coding Plan 用户：直接切 GLM-5.4，同等积分额度可用 Token 增加 50% 且获得原生视觉/视频理解',
        '高频低成本场景：切换已开源的 GLM-5.3-Flash（智谱套餐至 2027/1/31 限时 5 折）',
      ],
    },
  ],
  faqs: [
    { question: '现在还能在 Coding Plan 里用 GLM-5.2 吗？', answer: '绝大多数主流平台已退役 GLM-5.2（火山 8/31、OpenCode Go 11/19 均已下线），建议直接迁移至新一代 GLM-5.4 或开源版 GLM-5.3。' },
  ],
  related: [
    { kind: '新旗舰', title: 'GLM-5.4 评测', description: '最新一代 Loop Transformer 旗舰。', href: '/models/glm-5.4' },
    { kind: '开源', title: 'GLM-5.3 评测', description: '已开源的 753B 继任版本。', href: '/models/glm-5.3' },
    { kind: '详情', title: '智谱 GLM Coding Plan', description: '查看最新三档价格与包年 7 折。', href: '/plans/zhipu' },
  ],
})

export const kimiK3 = defineContentPage({
  slug: 'kimi-k3',
  accent: 'purple',
  seo: {
    title: 'Kimi K3 评测与 2026/12/18 下线提醒 - 全面迁移至 Kimi K3.1 Pro',
    description: 'Moonshot Kimi K3 现状提醒：2.8T 上代旗舰 K3 / K3-256K 将于 2026/12/18 20:00 从 Kimi Code Plan 下线（方舟侧已于 11/25 下线），全面由开源新旗舰 Kimi K3.1 Pro 接棒。',
    canonical: 'https://codingplan.org/models/kimi-k3',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '即将下线（12/18）· Kimi K3',
    title: 'Kimi K3',
    highlight: '12/18 下线 · 请迁 K3.1 Pro',
    description: '2026 年 7 月 17 日发布的 2.8T 参数 1M 上下文里程碑旗舰。Moonshot 已于 10/23 推出全面增强且更便宜的开源继任者 Kimi K3.1 Pro，K3 与 K3-256K 将于 2026 年 12 月 18 日 20:00 从 Kimi Code Plan 正式下线。',
    stats: [
      { value: '12/18', label: 'Kimi Code 下线日' },
      { value: 'K3.1 Pro', label: '官方推荐继任' },
      { value: '2.8T', label: '开源权重留存' },
    ],
  },
  sections: [
    {
      title: '各平台 K3 状态与迁移对照',
      warning: 'Kimi Code Plan 中的 k3 与 k3-256k 将于北京时间 2026 年 12 月 18 日 20:00 停止服务，请尽快将配置文件切换为 k3.1-pro 或 kimi-for-coding。',
      table: {
        columns: ['平台', 'Kimi K3 当前状态', '推荐替代模型'],
        featuredColumn: 2,
        rows: [
          ['Kimi Code Plan', '2026/12/18 20:00 正式下线', 'k3.1-pro（Plus 起 256K，Pro 起 1M）'],
          ['火山引擎方舟', '已于 2026/11/25 14:00 正式下线', 'kimi-k3.1-pro（限时 5 折至 2027/1/31）'],
          ['OpenCode Go', '仍保留（Go $15 / Plus $60）', 'kimi-k3.1-pro（Go $60 / Plus $120，额度 4 倍！）'],
        ],
        rowLinks: ['/plans/kimi', '/plans/volcengine', '/plans/opencode-go'],
      },
    },
    {
      title: '为什么要立刻升级 K3.1 Pro',
      highlights: [
        '幻觉率从 23.4% 骤降至 8.3%，Terminal-Bench 4.0 飙升至 65.7%',
        'API 单价较 K3 直降 1/3，OpenCode Go 内 K3.1 Pro 月额度反而是 K3 的 4 倍（$60 vs $15）',
        'Kimi 新会员已取消旧版 Allegro 档名：新套餐 Plus ¥99 起用 K3.1 Pro，Pro ¥199 起解锁 1M 上下文与 Highspeed 高速版',
      ],
    },
  ],
  faqs: [
    { question: '12/18 后我原来配的 k3 模型 ID 会怎样？', answer: 'Kimi Code Plan 侧 k3 与 k3-256k 将停止服务，请改为 k3.1-pro（仅思考模式）或 kimi-for-coding（K2.8 Preview，全编程档 1M 上下文）。' },
    { question: 'Kimi K3 开源了吗？', answer: '已开源于 HuggingFace（moonshotai/Kimi-K3），继任者 Kimi-K3.1-Pro 同样已开源权重。' },
  ],
  related: [
    { kind: '新旗舰', title: 'Kimi K3.1 Pro 评测', description: '10/23 发布的开源继任旗舰详解。', href: '/models/kimi-k3.1-pro' },
    { kind: '详情', title: 'Kimi Code Plan 详解', description: '最新五档会员与无周限额规则。', href: '/plans/kimi' },
    { kind: '详情', title: '火山引擎方舟详解', description: 'K3.1 Pro 限时 5 折入口。', href: '/plans/volcengine' },
  ],
})

export const minimaxM3 = defineContentPage({
  slug: 'minimax-m3',
  accent: 'orange',
  seo: {
    title: 'MiniMax M3 评测与现状 2026 - 已转入历史 API 永久 5 折，订阅升级 M4',
    description: 'MiniMax M3 现状说明：2026/6/1 发布的开源多模态旗舰已归入按量 API 历史模型（永久 5 折），MiniMax M Plan 现已全面升级为 12/03 发布的 2.74T 新旗舰 MiniMax M4 与开源高速档 M3.1 Flash。',
    canonical: 'https://codingplan.org/models/minimax-m3',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '历史旗舰 · MiniMax M3',
    title: 'MiniMax M3',
    highlight: '已由 M4 / M3.1 Flash 接棒',
    description: '2026 年 6 月发布的 MiniMax 原生多模态 1M 上下文开源旗舰。截至 12 月，M Plan 订阅已全面换代为 2.74T 新旗舰 MiniMax M4 与 200+ TPS 的 M3.1 Flash，M3 转为按量 API 历史模型并永久 5 折。',
    stats: [
      { value: '永久 5 折', label: '按量 API 历史价' },
      { value: 'M4', label: 'M Plan 新旗舰' },
      { value: '已开源', label: 'HF 权重留存' },
    ],
  },
  sections: [
    {
      title: '各平台现状与推荐替代',
      table: {
        columns: ['平台', 'MiniMax M3 当前状态', '推荐替代模型'],
        featuredColumn: 2,
        rows: [
          ['MiniMax M Plan', '不在现行文本模型内', 'MiniMax M4（免 5h 限）或 M3.1 Flash（200+ TPS）'],
          ['MiniMax 按量 API', '归入 Legacy 永久 5 折（¥2.1/¥8.4）', '高速选 M3.1 Flash（¥1/¥4），旗舰选 M4（¥5/¥20）'],
          ['火山引擎方舟', '已于 2026/11/02 14:00 停止服务', 'Agent Plan 内 MiniMax-M4（限时 8 折）'],
          ['OpenCode Go', '仍在服（Go $60 / Plus $180）', 'M4（$15/$60）或 M3.1 Flash（$20/$80）'],
        ],
        rowLinks: ['/plans/minimax', '/plans/minimax', '/plans/volcengine', '/plans/opencode-go'],
      },
    },
  ],
  faqs: [
    { question: 'MiniMax 订阅里还能用 M3 吗？', answer: '新版 M Plan 文本模型已升级为 MiniMax M4 与 M3.1 Flash（两者均显著强于 M3）；如需继续调用 M3，可通过 OpenCode Go 或 MiniMax 按量 API（永久 5 折）。' },
  ],
  related: [
    { kind: '新旗舰', title: 'MiniMax M4 评测', description: '12/03 发布的多项开源第一新旗舰。', href: '/models/minimax-m4' },
    { kind: '详情', title: 'MiniMax M Plan 详解', description: 'Go 至 Scale 四档最新价格与规则。', href: '/plans/minimax' },
    { kind: '详情', title: 'OpenCode Go 详解', description: 'M4 / M3.1 Flash / M3 同池可用。', href: '/plans/opencode-go' },
  ],
})

export const doubaoSeed21Turbo = defineContentPage({
  slug: 'doubao-seed-2.1-turbo',
  accent: 'cyan',
  seo: {
    title: 'Doubao-Seed-2.1-turbo 停服说明与 Doubao-Seed-Evolving / 2.1-Pro 继任全解（2026）',
    description: '字节跳动 Doubao-Seed-2.1-turbo 已于 2026/10/09 从火山方舟下线，官方主力已升级为 11/05 滚动迭代的 Doubao-Seed-Evolving（1M/256K，7 档思考）与 Doubao-Seed-2.1-Pro（0915 版）。',
    canonical: 'https://codingplan.org/models/doubao-seed-2.1-turbo',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '已升级 · 字节豆包 Seed 系列',
    title: 'Doubao-Seed-2.1-turbo',
    highlight: '已下线 · 请用 Evolving / 2.1-Pro',
    description: 'Doubao-Seed-2.1-turbo 已于 2026 年 10 月 9 日从火山引擎方舟正式下线。字节豆包代码与 Agent 主力已全面升级为滚动演进的 Doubao-Seed-Evolving（11/05 最新升级）与 Doubao-Seed-2.1-Pro（0915 版）。',
    stats: [
      { value: '10/09', label: '2.1-turbo 下线' },
      { value: '11/05', label: 'Evolving 最新升级' },
      { value: '¥9.9/月', label: '方舟 Agent 首购起' },
    ],
  },
  sections: [
    {
      title: '豆包当前在服主力型号（2026 年 12 月）',
      cards: [
        { icon: '🌱', title: 'Doubao-Seed-Evolving（11/05 升级）', description: '统一 Model ID 滚动升级，1M 上下文 / 256K 输出，支持 7 档 reasoning_effort（none 至 max）；11/05 版大幅增强多步端到端交付、抗幻觉并降低时延与单次成本。' },
        { icon: '🚀', title: 'Doubao-Seed-2.1-Pro（0915 版）', description: '9/16 更新的旗舰快照：强化跨文件代码仓修复、看图写代码（图像推理降本 30%）与 3D/图文理解，1M 上下文 / 256K 输出。' },
        { icon: '💨', title: 'Doubao-Seed-2.1-Lite / 2.0-Mini', description: '轻量化低延迟替代档，承接高频代码补全与批处理，消耗极低 AFP 额度。' },
      ],
    },
    {
      title: '哪里能用最新豆包 Seed 系列',
      table: {
        columns: ['平台', '入门价', '可用型号'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', 'Evolving / 2.1-Pro / 2.1-Lite / 2.0-Mini + GLM-5.4 / K3.1 Pro / M4'],
          ['火山引擎方舟 Coding Plan', '¥40/月（包年 9.5 折）', 'Evolving / 2.1-Pro / 2.1-Lite + Auto 模式'],
          ['TRAE（国内版）', '¥45/月（首月 ¥39）', '内置 Seed-Evolving / 2.1-Pro-0915，会员享专属补贴'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/volcengine', '/agents/trae'],
      },
    },
  ],
  faqs: [
    { question: 'Doubao-Seed-2.1-turbo 还能继续调用吗？', answer: '不能，已于 2026/10/09 下线停服。追求持续吃到最新豆包能力请改用 doubao-seed-evolving，追求稳定快照改用 doubao-seed-2.1-pro，追求极低消耗改用 doubao-seed-2.1-lite。' },
  ],
  related: [
    { kind: '详情', title: '火山引擎方舟详解', description: 'Coding Plan 与 Agent Plan 双线对比。', href: '/plans/volcengine' },
    { kind: '工具', title: 'TRAE 智能体指南', description: '字节官方 IDE 内置豆包全系与 21 款模型。', href: '/agents/trae' },
    { kind: '教程', title: 'Claude Code 接入火山方舟', description: '配置最新模型 ID 与 Auto 路由。', href: '/blogs/claude-code-with-volcengine' },
  ],
})

export const deepseekV4 = defineContentPage({
  slug: 'deepseek-v4',
  accent: 'slate',
  seo: {
    title: 'DeepSeek V4.1 Flash & V4 Pro 评测 2026 - 1M 原生视觉，方舟 3 折与 API 价格全解',
    description: 'DeepSeek 最新在售模型全解：DeepSeek-V4.1-Flash-1017（10/17 开源，552B MoE，1M + 图像，空闲 ¥0.02/¥1/¥4）与 V4-Pro-0813；11/18 官方取消服务端搜索按次收费，火山方舟限时 3 折、OpenCode Go 月额 $100–$200。',
    canonical: 'https://codingplan.org/models/deepseek-v4',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '开源性价比王 · DeepSeek V4.1 / V4',
    title: 'DeepSeek V4.1 Flash',
    highlight: '& V4 Pro 极致低价底座',
    description: 'DeepSeek 官方 API 已收敛为 deepseek-flash（DeepSeek-V4.1-Flash-1017，552B MoE 开源 + 1M 原生图像理解）与 deepseek-v4-pro（V4-Pro-0813）两款；11/18 取消服务端搜索按次收费，在火山方舟享 3 折抵扣、在 OpenCode Go 享 $100–$200 高额度。',
    stats: [
      { value: '¥0.02', label: 'Flash 空闲缓存命中/M' },
      { value: '1M / 384K', label: '上下文 / 最大输出' },
      { value: '3 折', label: '方舟抵扣至 2027/1/31' },
    ],
  },
  sections: [
    {
      title: '官方在售双模型与最新 API 价格（每百万 Tokens）',
      cards: [
        { icon: '💨', title: 'DeepSeek-V4.1-Flash-1017（deepseek-flash）', description: '10/17 升级并开源（552B MoE，输入 8B / 输出 16B 激活），1M 上下文 + 原生图像理解；空闲缓存命中 ¥0.02 / 未命中 ¥1.00 / 输出 ¥4.00（高峰 2×）。' },
        { icon: '🚀', title: 'DeepSeek-V4-Pro-0813（deepseek-v4-pro）', description: '8/13 正式版保留服役（纯文本 1M / 384K 输出）；空闲缓存命中 ¥0.15 / 未命中 ¥4.50 / 输出 ¥13.50（高峰 2×）。' },
        { icon: '🔍', title: '11/18 服务端搜索取消按次收费', description: '调用模型触发的服务端 Search/Fetch 工具恢复免收次费（仅计上下文 Token）；仅独立调用 Search/Fetch API 按 ¥5 / $0.75 每千次计费。' },
        { icon: '🔌', title: '三协议原生兼容', description: '官方端点同时兼容 OpenAI Chat Completions、Responses API 与 Anthropic API（api.deepseek.com/anthropic），免代理直连主流 Agent。' },
      ],
    },
    {
      title: '哪些套餐 / 渠道跑 DeepSeek 最划算',
      table: {
        columns: ['平台', '入门价', 'DeepSeek V4.1 / V4 可用性与优惠'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟', '¥9.9 首购（Agent）/ ¥40', 'V4.1-Flash 11/25 起享 3 折抵扣至 2027/1/31（之后长期 5 折）'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39 常规', '含 V4.1-Flash-1017 & V4-Pro-0813，每晚 22:00–08:00 享 5 折'],
          ['OpenCode Go', '$10/月（年付 $9）', 'V4.1-Flash 月额 $100/$200（工作日峰时 2×），V4-Pro $15/$60'],
          ['DeepSeek 官方按量 API', '按量无月费', '周末及工作日非高峰全天 5 折，缓存命中低至 ¥0.02/M'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/opencode-go', '/agents/claude-code'],
      },
    },
  ],
  faqs: [
    { question: 'DeepSeek 11–12 月出 V4.2 或 V5 了吗？', answer: '截至 2026 年 12 月 10 日未发布新语言模型，11/13 重点发布了全家桶应用 API（服务端搜索、文件解析、OCR、TTS/ASR），并在 11/18 取消了服务端 Search/Fetch 的按次收费。' },
    { question: 'DeepSeek 官方高峰时段是几点？', answer: '北京时间周一至周五（不含中国法定节假日）09:00–12:00 与 14:00–18:00 为高峰时段，其余全部时间（含周末与节假日全天）自动享 5 折空闲价。' },
  ],
  related: [
    { kind: '详情', title: '火山引擎方舟详解', description: 'V4.1-Flash 限时 3 折入口。', href: '/plans/volcengine' },
    { kind: '详情', title: 'OpenCode Go 详解', description: 'V4.1-Flash 月额 $100–$200。', href: '/plans/opencode-go' },
    { kind: '专题', title: 'DeepSeek Hermes 框架介绍', description: '了解 DeepSeek 官方 Agent 框架。', href: '/deepseek-hermes' },
  ],
})

export const qwen35Plus = defineContentPage({
  slug: 'qwen3.5-plus',
  accent: 'orange',
  seo: {
    title: 'Qwen3.5-Plus 与通义千问世代速查 2026（3.5→3.8→Qwen4-Max）',
    description: '通义千问代码模型演进速查：从 Qwen3.5-Plus 迭代至 Qwen3.8-Max/Flash（百炼夜间 4 折）及 2026/11/16 正式发布的 2.4T 新旗舰 Qwen4-Max（DeepSWE 75.7）；百炼 Token Plan 四档新价 ¥39 起（新客 ¥19.5）。',
    canonical: 'https://codingplan.org/models/qwen3.5-plus',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '世代速查 · 阿里 Qwen3.5 → Qwen4',
    title: 'Qwen3.5-Plus',
    highlight: '通义千问世代演进速查',
    description: 'Qwen3.5-Plus 曾是旧版阿里云 Coding Plan 的主力型号；截至 2026 年 12 月，通义家族已连跨 3.7、3.8 迭代至 11/16 正式发布的旗舰 Qwen4-Max（与 12/04 开源的 Qwen4-35B-A3B），百炼套餐也已全面降价扩容为四档 Token Plan。',
    stats: [
      { value: 'Qwen4-Max', label: '最新 2.4T 旗舰' },
      { value: '4 折', label: 'Qwen3.8 夜间抵扣' },
      { value: '¥19.5', label: '百炼新客首月起' },
    ],
  },
  sections: [
    {
      title: '千问三代主力怎么选（2026 年 12 月）',
      cards: [
        { icon: '🚀', title: 'Qwen4-Max（11/16 正式版）', description: '最新旗舰，2.4T/71B 混合注意力，DeepSWE v1.1 75.7 且单任务成本降 60%，复杂开发首选。' },
        { icon: '🌙', title: 'Qwen3.8-Max / 3.8-Flash', description: '百炼个人版每晚 22:00–08:00 享 Credits 4 折，夜间大批量任务性价比极高。' },
        { icon: '🔓', title: 'Qwen4-35B-A3B（12/04 开源）', description: 'Apache-2.0 开源 1M 视觉多模态小模型（3B 激活），本地部署理想替代。' },
        { icon: '📦', title: 'Qwen3.5-Plus（早期型号）', description: '仅保留于旧版遗留 Coding Plan 文档，新用户建议直接在 Token Plan 使用 Qwen4-Max 或 Qwen3.8-Flash。' },
      ],
    },
    {
      title: '可用套餐入口',
      table: {
        columns: ['平台', '入门价', '说明'],
        featuredColumn: 1,
        rows: [
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39 常规', '四档月度 Credits（20K–200K），全含 Qwen4-Max 与 3.8 系列'],
          ['Qoder（阿里 AI IDE）', '¥59/月（首月 ¥29.9）', '主客户端直选 Qwen4-Max（0.4× 低倍率）'],
        ],
        rowLinks: ['/plans/aliyun', '/agents/qoder'],
      },
    },
  ],
  faqs: [
    { question: '现在还推荐用 Qwen3.5-Plus 吗？', answer: '不推荐作为主力。同样在百炼 Token Plan 内，Qwen4-Max 综合能力强出两代且单任务更省 Token，轻量高速档也有 Qwen3.8-Flash（夜间 4 折）全面替代。' },
  ],
  related: [
    { kind: '新旗舰', title: 'Qwen4-Max 评测', description: '11/16 正式发布的 2.4T 旗舰详解。', href: '/models/qwen4-max' },
    { kind: '详情', title: '阿里云百炼 Token Plan 详解', description: '11/09 四档扩容与 Pro 降价全解。', href: '/plans/aliyun' },
  ],
})

export const kimiK27 = defineContentPage({
  slug: 'kimi-k2.7',
  accent: 'purple',
  seo: {
    title: 'Kimi K2.7 Code 评测与现状 2026 - K2.8 Preview 与 K3.1 Pro 接棒指南',
    description: 'Kimi K2.7 Code 现状速查：方舟（10/28）与 OpenCode Go（12/01）已退役 K2.7 Code，Kimi Code 官网仅保留 K2.7 Code Highspeed（Pro 起 5–6× 速），常规编程已由 K2.8 Preview 与开源旗舰 K3.1 Pro 接棒。',
    canonical: 'https://codingplan.org/models/kimi-k2.7',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '高速留存 · Moonshot Kimi K2.7 Code',
    title: 'Kimi K2.7 Code',
    highlight: '常规已退 · 高速版留存',
    description: '曾陪伴开发者走过 2026 年中期的经典代码模型。截至 12 月，标准版 K2.7 Code 已陆续从火山方舟（10/28）与 OpenCode Go（12/01）退役；Kimi 官方仅在 Pro 及以上档位保留 5–6× 极速形态（kimi-for-coding-highspeed），日常主力请转向 K2.8 Preview 与 K3.1 Pro。',
    stats: [
      { value: '5–6×', label: 'Highspeed 输出速度' },
      { value: '256K', label: 'Highspeed 上下文' },
      { value: 'K3.1 Pro', label: '推荐升级旗舰' },
    ],
  },
  sections: [
    {
      title: '各平台现状速查',
      table: {
        columns: ['平台', 'K2.7 Code 状态', '替代建议'],
        featuredColumn: 2,
        rows: [
          ['Kimi Code Plan', '仅保留 Highspeed 版（Pro ¥199 起，3× 消耗）', '日常切 kimi-for-coding（K2.8 Preview，1M）；旗舰切 k3.1-pro'],
          ['火山引擎方舟', '已于 2026/10/28 停服', 'kimi-k2.8-preview（长期 6 折）或 kimi-k3.1-pro（5 折）'],
          ['OpenCode Go', '已于 2026/12/01 退役', 'kimi-k3.1-pro（Go $60 / Plus $120）'],
        ],
        rowLinks: ['/plans/kimi', '/plans/volcengine', '/plans/opencode-go'],
      },
    },
  ],
  faqs: [
    { question: 'Kimi 免费档还能用 K2.7 跑 Claude Code 吗？', answer: '不能。Kimi 9 月切换新会员体系后，Free 与 Go 档均不含 Kimi Code 编程权益，写代码需从国内 Plus（¥99/月）或国际 Plus（$19/月）起步。' },
  ],
  related: [
    { kind: '新旗舰', title: 'Kimi K3.1 Pro 评测', description: '最新 2.8T 开源编程旗舰。', href: '/models/kimi-k3.1-pro' },
    { kind: '详情', title: 'Kimi Code Plan 详解', description: '五档新会员与 K2.8/K3.1 Pro 规则。', href: '/plans/kimi' },
  ],
})

export const glm5Turbo = defineContentPage({
  slug: 'glm-5-turbo',
  accent: 'green',
  seo: {
    title: 'GLM-5-Turbo 现状与继任者 GLM-5.3-Flash（至 2027/1/31 限时 5 折）评测 2026',
    description: '智谱高速省额档 GLM-5-Turbo 现已全面由开源原生多模态模型 GLM-5.3-Flash 接任：320B/18B、DeepSWE v1.1 63.4，智谱 Coding Plan 于 2026/11/24–2027/1/31 期间提供限时 5 折（等效 2× 额度），叠加非高峰再省一半。',
    canonical: 'https://codingplan.org/models/glm-5-turbo',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '高速省额档 · 继任 GLM-5.3-Flash',
    title: 'GLM-5-Turbo',
    highlight: '已由 GLM-5.3-Flash 接任',
    description: '原 GLM-5-Turbo 高速省额定位已全面由开源原生多模态模型 GLM-5.3-Flash 承接：320B/18B 混合注意力架构、DeepSWE v1.1 63.4，并在 2026/11/24–2027/1/31 期间享智谱 Coding Plan 限时 5 折积分消耗（等效 2 倍额度）。',
    stats: [
      { value: '5 折', label: '5.3-Flash 至 2027/1/31' },
      { value: '63.4', label: 'DeepSWE v1.1' },
      { value: '已开源', label: '320B / 18B 激活' },
    ],
  },
  sections: [
    {
      title: 'GLM-5.3-Flash 可用套餐速查',
      table: {
        columns: ['平台', '入门价', 'GLM-5.3-Flash 可用性与优惠'],
        featuredColumn: 1,
        rows: [
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '全档可用 · 11/24–2027/1/31 限时 5 折 + 非高峰再 5 折'],
          ['OpenCode Go', '$10/月（年付 $9）', 'Go 月额 $60 / Go Plus $180，日常高性价比快档'],
          ['火山引擎方舟', '¥9.9 首购（Agent）/ ¥40', 'Coding & Agent Plan 均在服'],
        ],
        rowLinks: ['/plans/zhipu', '/plans/opencode-go', '/plans/volcengine'],
      },
    },
  ],
  faqs: [
    { question: '现在智谱套餐里该用 GLM-5.3-Flash 还是 GLM-5.4？', answer: '日常高频问答、看图读文档与小改动用 GLM-5.3-Flash（至 2027/1/31 限时 5 折系数 1.15/0.28/4，极省积分）；复杂跨文件重构与长程工程直接切 GLM-5.4（系数 4.6/1.1/16，比 5.3 省 1/3）。' },
  ],
  related: [
    { kind: '新旗舰', title: 'GLM-5.4 评测', description: '智谱 11/23 发布的 Loop Transformer 新旗舰。', href: '/models/glm-5.4' },
    { kind: '详情', title: '智谱 GLM Coding Plan', description: '积分公式与非高峰 5 折攻略。', href: '/plans/zhipu' },
  ],
})

const legacyModelsBySlug = {
  'glm-5.3': glm53,
  'glm-5.2': glm52,
  'kimi-k3': kimiK3,
  'minimax-m3': minimaxM3,
  'doubao-seed-2.1-turbo': doubaoSeed21Turbo,
  'deepseek-v4': deepseekV4,
  'qwen3.5-plus': qwen35Plus,
  'kimi-k2.7': kimiK27,
  'glm-5-turbo': glm5Turbo,
} as const

export const modelsBySlug: Record<string, ContentPageData> = {
  ...latestModelsBySlug,
  ...legacyModelsBySlug,
}

export const modelSlugs = [
  'glm-5.4',
  'minimax-m4',
  'kimi-k3.1-pro',
  'qwen4-max',
  'mimo-v2.6-pro',
  'gpt-6.2',
  'claude-fable-5.2',
  'gemini-4-neon',
  'deepseek-v4',
  'glm-5.3',
  'glm-5.2',
  'kimi-k3',
  'minimax-m3',
  'doubao-seed-2.1-turbo',
  'qwen3.5-plus',
  'kimi-k2.7',
  'glm-5-turbo',
] as const

export function getModel(slug: string): ContentPageData | undefined {
  return modelsBySlug[slug]
}

export {
  glm54,
  minimaxM4,
  kimiK31Pro,
  qwen4Max,
  mimoV26Pro,
  gpt62,
  claudeFable52,
  gemini4Neon,
} from './models-latest'
