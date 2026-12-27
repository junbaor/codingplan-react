/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月各厂商端点/模型口径
 * [OUTPUT]: 对外提供 Claude Code × 国产 Coding Plan 配置教程文章数据（GLM / Kimi / 火山方舟，挂载于 /blogs）
 * [POS]: data 的教程意图承接层，承接「claude code 配置 XX」高流量信息型查询
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const claudeCodeWithGlm = defineContentPage({
  slug: 'claude-code-with-glm',
  accent: 'blue',
  seo: {
    title: 'Claude Code 配置智谱 GLM Coding Plan 教程 2026 - GLM-5.4 / 5.3-Flash 接入指南',
    description: 'Claude Code 接入智谱 GLM Coding Plan 2026 最新教程：配置 Anthropic 兼容端点、切换 11/23 新旗舰 GLM-5.4（1.5× 用量）与限时 5 折 GLM-5.3-Flash、包年 7 折（¥82.6 起）与常见报错排查。',
    canonical: 'https://codingplan.org/blogs/claude-code-with-glm',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '教程 · Claude Code × 智谱 GLM-5.4',
    title: 'Claude Code',
    highlight: '接入 GLM Coding Plan',
    description: '智谱原生提供 Anthropic Messages 兼容端点，只需配置两个环境变量，就能在 Claude Code 里畅用 11/23 新旗舰 GLM-5.4（1.5× 相对 5.3 用量）与 5.3-Flash，并同步享周末与非高峰 5 折积分。',
    stats: [
      { value: '5 分钟', label: '配置耗时' },
      { value: '¥82.6/月起', label: '包年 7 折入门' },
      { value: '1.5×', label: 'GLM-5.4 额度收益' },
    ],
  },
  sections: [
    {
      title: '前置准备',
      highlights: [
        '已安装最新版 Claude Code CLI（建议升级至 v2.1.321+，npm install -g @anthropic-ai/claude-code）',
        '已订阅智谱 GLM Coding Plan（Lite ¥118/月，连包季 ¥94.4 / 连包年 ¥82.6/月）',
        '在智谱开放平台控制台创建专属 API Key，建议按官方建议将自动压缩上下文阈值设在 512K 以内',
      ],
    },
    {
      title: '配置步骤',
      steps: [
        {
          name: '写入环境变量或 ~/.claude/settings.json',
          description: '将 Claude Code 的 Anthropic 网关指向智谱兼容端点（国际版 Z.ai 用户请按 docs.z.ai 替换为对应国际端点）。',
          code: `export ANTHROPIC_BASE_URL="https://open.bigmodel.cn/api/anthropic"
export ANTHROPIC_AUTH_TOKEN="你的智谱 API Key"
export ANTHROPIC_MODEL="glm-5.4"
source ~/.zshrc`,
        },
        {
          name: '启动并按场景切换模型',
          description: '复杂重构与多模态任务直接用 glm-5.4（比 glm-5.3 省 1/3 积分）；日常高频小改动可切 glm-5.3-flash（至 2027/1/31 限时 5 折等效 2× 额度）。',
          code: `cd your-project
claude
/model   # 切换 glm-5.4 / glm-5.3 / glm-5.3-flash`,
        },
        {
          name: '（可选）用 ccswitch 管理多套国产套餐',
          description: '若同时订阅了智谱、火山方舟、百炼或 Kimi，可用社区工具 ccswitch 一键切换配置文件，避免反复修改 shell 环境。',
        },
      ],
    },
    {
      title: '额度与报错排查',
      cards: [
        { icon: '🌙', title: '卡准非高峰 5 折', description: '高峰为周一至周五 14:00–18:00，其余时间含周末全天积分按 50% 抵扣，重度重构放夜间/周末最省。' },
        { icon: '🧠', title: 'GLM-5.4 思考耗时偏长', description: 'GLM-5.4 强制开启深度思考（low/high/max），轻度问答把思考强度调为 low 或直接切 glm-5.3-flash。' },
        { icon: '🔌', title: '401 / 仍走官方端点', description: '核对 ANTHROPIC_BASE_URL 拼写与 ~/.claude/settings.json 是否存在旧配置覆盖，重启终端生效。' },
        { icon: '🔋', title: '周积分提前耗尽', description: '个人版支持在控制台加购 10K/30K/70K 积分加油包（有效期 2 个月，每月限购 3 个）。' },
      ],
    },
  ],
  faqs: [
    { question: '接智谱端点后 Claude Code 的 Computer Use 还能用吗？', answer: '不能。第三方兼容端点支持代码读写、Bash、Subagents 与 MCP 工具，但 Anthropic 专属的 Computer Use 与 Chrome 联动仅限官方通道。' },
    { question: 'GLM-5.4 需要改什么特别参数吗？', answer: '将模型设为 glm-5.4 即可直接生效；官方建议把自动压缩上下文阈值控制在 512,000 token 左右以平衡推理质量与响应速度。' },
  ],
  related: [
    { kind: '模型', title: 'GLM-5.4 模型评测', description: 'Loop Transformer 架构与积分系数详解。', href: '/models/glm-5.4' },
    { kind: '详情', title: '智谱 GLM Coding Plan', description: '三档价格与包年 7 折入口。', href: '/plans/zhipu' },
    { kind: '对比', title: 'GLM vs Kimi 怎么选', description: '两家 Q4 新旗舰横向对比。', href: '/blogs/glm-vs-kimi' },
  ],
})

export const claudeCodeWithKimi = defineContentPage({
  slug: 'claude-code-with-kimi',
  accent: 'purple',
  seo: {
    title: 'Claude Code 配置 Kimi Code Plan 教程 2026 - 新会员 Plus 起接入 K3.1 Pro',
    description: 'Claude Code 接入 Kimi Code Plan 2026 年 12 月最新教程：新会员 Plus（¥99/月，Go 不含编程）起配置 Moonshot Anthropic 兼容端点、调用开源旗舰 K3.1 Pro 与 K2.8 Preview、应对 12/18 K3 下线。',
    canonical: 'https://codingplan.org/blogs/claude-code-with-kimi',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '教程 · Claude Code × Kimi K3.1 Pro',
    title: 'Claude Code',
    highlight: '接入 Kimi Code Plan',
    description: 'Moonshot 提供原生 Anthropic 兼容端点，Kimi 新会员 Plus（国内 ¥99 / 国际 $19）及以上即可在 Claude Code 中直连开源旗舰 K3.1 Pro（Terminal-Bench 4.0 65.7%）与 1M 上下文 K2.8 Preview，取消周限额。',
    stats: [
      { value: 'Plus 起', label: '国内 ¥99 / 国际 $19' },
      { value: 'K3.1 Pro', label: '2.8T 开源旗舰' },
      { value: '无周限', label: '5h + 月共享池' },
    ],
  },
  sections: [
    {
      title: '前置准备（务必核对新会员档位）',
      warning: '重要避坑：国内新套餐 Free 与 Go（¥49）均不包含 Kimi Code 权益，必须订阅 Plus（¥99/月，包年 ¥79/月）及以上；另外旧版 k3 / k3-256k 将于 2026/12/18 20:00 下线，请直接配置 k3.1-pro。',
      highlights: [
        '已安装 Claude Code CLI（npm install -g @anthropic-ai/claude-code）',
        '已在 kimi.com/code 开通 Plus / Pro / Max / Ultra（老用户 Andante 及以上保留原权益）',
        '在 Kimi Code 控制台生成专用 API Key',
      ],
    },
    {
      title: '配置步骤',
      steps: [
        {
          name: '配置环境变量指向 Kimi Anthropic 兼容端点',
          description: '按 Kimi Code 官方文档设置 Base URL、Token 与默认模型（请以 kimi.com/code/docs 最新端点地址为准）。',
          code: `export ANTHROPIC_BASE_URL="https://api.kimi.com/coding/"
export ANTHROPIC_AUTH_TOKEN="你的 Kimi Code API Key"
export ANTHROPIC_MODEL="k3.1-pro"
source ~/.zshrc`,
        },
        {
          name: '按档位选对模型 ID',
          description: 'Plus 档调用 k3.1-pro 限制 256K 上下文，若需要 1M 上下文可切 kimi-for-coding（K2.8 Preview）或升级 Pro（¥199）解锁 k3.1-pro 1M 与 k3.1-pro-highspeed。',
          code: `cd your-project
claude
/model   # k3.1-pro / k3.1-pro-highspeed(Pro+) / kimi-for-coding`,
        },
        {
          name: '按需开启永不过期加油包',
          description: '新会员取消周限额但仍受 5h 滚动与月池约束；在会员中心充值 ¥25 起（国际 $10 起）的加油包后，超限时自动按近似 API 价无感兜底且余额永不过期。',
        },
      ],
    },
    {
      title: '常见报错排查',
      cards: [
        { icon: '🚫', title: 'HTTP 400（思考模式报错）', description: 'k3.1-pro 仅支持思考模式，若客户端显式传关闭思考参数会报 400，需开启思考或改用 kimi-for-coding。' },
        { icon: '📏', title: 'HTTP 403（超上下文）', description: 'Plus 档调用 k3.1-pro 上限为 256K，超出报 403；清理会话或升级 Pro 档解锁 1M。' },
        { icon: '🔑', title: '无权访问 Kimi Code', description: '确认已购买 Plus 及以上档位（国内 Go ¥49 不含 Kimi Code）并使用 Kimi Code 专属 Key。' },
      ],
    },
  ],
  faqs: [
    { question: '为什么老教程写 Kimi 免费档能跑 Claude Code，现在不行了？', answer: 'Kimi 在 2026 年 9 月上线新会员体系后拆分了权益：Free 与 Go（¥49）不再包含 Kimi Code，编程需从国内 Plus（¥99）或国际 Plus（$19）起步；仅旧套餐老用户保留原规则。' },
    { question: 'Kimi 官方自己的命令行工具叫什么？', answer: '原 kimi-cli 仓库已于 2026/09/23 归档，现已统一升级为 Kimi Code（包含 CLI、Desktop 桌面端与 VS Code 插件）。' },
  ],
  related: [
    { kind: '模型', title: 'Kimi K3.1 Pro 评测', description: '2.8T 开源旗舰与 12/18 K3 下线迁移。', href: '/models/kimi-k3.1-pro' },
    { kind: '详情', title: 'Kimi Code Plan 详解', description: '五档价格与加油包规则。', href: '/plans/kimi' },
    { kind: '教程', title: 'Claude Code 接入火山方舟', description: '通过方舟 5 折体验 K3.1 Pro。', href: '/blogs/claude-code-with-volcengine' },
  ],
})

export const claudeCodeWithVolcengine = defineContentPage({
  slug: 'claude-code-with-volcengine',
  accent: 'cyan',
  seo: {
    title: 'Claude Code 接入火山引擎方舟教程 2026 - Agent Plan ¥9.9 首购 + GLM-5.4 / K3.1 Pro / DS V4.1',
    description: 'Claude Code 接入火山引擎方舟 Coding / Agent Plan 2026 年 12 月最新教程：Anthropic 兼容端点配置、一键切换 GLM-5.4 / Kimi-K3.1-Pro（5 折）/ MiniMax-M4 / DeepSeek-V4.1-Flash（3 折）与 Auto 调度。',
    canonical: 'https://codingplan.org/blogs/claude-code-with-volcengine',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '教程 · Claude Code × 火山方舟',
    title: 'Claude Code',
    highlight: '接入方舟 Agent / Coding Plan',
    description: '一份方舟套餐畅切 15+ 款 2026 Q4 最新旗舰（GLM-5.4、Kimi-K3.1-Pro、MiniMax-M4、DeepSeek-V4.1-Flash、Doubao-Seed-Evolving）与 Auto 智能调度，Agent Plan Small 首两月仅 ¥9.9（至 2027/3/31）。',
    stats: [
      { value: '¥9.9', label: 'Agent Small 首两月' },
      { value: '15+', label: '最新在服模型' },
      { value: '3 折', label: 'DS V4.1 抵扣' },
    ],
  },
  sections: [
    {
      title: '前置准备（注意 Coding Plan 与 Agent Plan 端点独立）',
      highlights: [
        '新用户强烈推荐选「方舟 Agent Plan」：Small 首两月 ¥9.9 / Medium ¥49.9（至 2027/3/31），还多出 MiniMax-M4、6 大 Harness 与可选超额后付费（旧 Coding Plan 2.5 折已于 11/8 结束）',
        'Coding Plan 与 Agent Plan 使用各自独立的专属 Base URL 与 API Key，切勿混填',
        '购买即开通全模型权限，无需手动创建推理接入点',
      ],
    },
    {
      title: '配置步骤',
      steps: [
        {
          name: '配置环境变量指向方舟 Anthropic 兼容端点',
          description: '以方舟控制台对应套餐页（Coding Plan 或 Agent Plan）显示的专属 Anthropic Base URL 与 API Key 为准。',
          code: `export ANTHROPIC_BASE_URL="你的方舟套餐专属 Anthropic Base URL"
export ANTHROPIC_AUTH_TOKEN="你的方舟套餐专属 API Key"
export ANTHROPIC_MODEL="ark-code-latest"   # Auto 模式，或指定具体模型
source ~/.zshrc`,
        },
        {
          name: '利用 12 月折扣模型把 AFP 额度用到极致',
          description: '跑大量读写与测试选 deepseek-v4.1-flash（11/25 起享 3 折抵扣至 2027/1/31）；复杂攻坚选 kimi-k3.1-pro（5 折）、glm-5.4（8 折）或 Agent Plan 内的 minimax-m4（8 折）；懒人直接用 ark-code-latest（Auto，夜间优先路由 K3.1 Pro）。',
          code: `cd your-project
claude
/model   # 切换 ark-code-latest / glm-5.4 / kimi-k3.1-pro / deepseek-v4.1-flash / minimax-m4`,
        },
      ],
    },
    {
      title: '常见报错排查（12 月模型下线坑）',
      cards: [
        { icon: '⚠️', title: '旧模型 ID 报不可用', description: 'GLM-5.2、Doubao-2.1-turbo、Kimi-K2.7-Code、MiniMax-M3 与 Kimi-K3 均已停服下线，请更换为 glm-5.4 / kimi-k3.1-pro / minimax-m4 / doubao-seed-evolving。' },
        { icon: '🔑', title: 'Base URL 与套餐不匹配', description: 'Coding Plan 与 Agent Plan 各自拥有独立网关地址，填错会提示无权限或走按量计费。' },
        { icon: '🚦', title: '撞上 5h 窗口限额', description: 'Agent Plan 支持按需开启「超额后付费」防长任务中断（注意 Auto/M4/GLM-5.3/K2.8 不在后付费白名单内）。' },
      ],
    },
  ],
  faqs: [
    { question: '为什么之前配的 kimi-k3 或 minimax-m3 突然报错了？', answer: '火山方舟已先后于 10/28、11/02、11/25 下线停服了 kimi-k2.7-code、minimax-m3 与 kimi-k3，请将模型 ID 升级为 kimi-k3.1-pro、glm-5.4 或 Agent Plan 内的 minimax-m4。' },
    { question: 'Coding Plan 和 Agent Plan 都能用这套教程吗？', answer: '可以，配置方式完全一致，只需要从对应产品控制台复制各自的专属 Base URL 和 API Key 即可。' },
  ],
  related: [
    { kind: '详情', title: '火山引擎方舟双线详解', description: 'Coding Plan vs Agent Plan 完整对比。', href: '/plans/volcengine' },
    { kind: '优惠', title: '12 月优惠汇总', description: 'Agent Plan 2.5 折与受邀 9.5 折入口。', href: '/deals' },
    { kind: '模型', title: 'DeepSeek V4.1 Flash 评测', description: '方舟 3 折超省额度底座模型。', href: '/models/deepseek-v4' },
  ],
})
