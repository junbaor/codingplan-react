/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月官方核实模型/套餐口径
 * [OUTPUT]: 对外提供 8 款 2026 Q4 最新旗舰模型专题页数据（GLM-5.4/MiniMax-M4/Kimi-K3.1-Pro/Qwen4-Max/MiMo-V2.6-Pro/GPT-6.2/Claude-Fable-5.2/Gemini-4-Neon）
 * [POS]: data 的最新前沿模型承接层，由 models.ts 聚合导出并驱动 /models/[slug] 与 /sitemap.xml
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const glm54 = defineContentPage({
  slug: 'glm-5.4',
  accent: 'blue',
  seo: {
    title: 'GLM-5.4 模型评测 2026 - Loop Transformer 新旗舰，智谱套餐 1.5 倍用量全解',
    description: '智谱 GLM-5.4 深度评测：2026/11/23 发布的首款 Loop Transformer 旗舰，1M 上下文 + 原生视频/图像多模态输入；智谱 Coding Plan 内系数降至 5.3 的 2/3（1.5 倍用量），火山方舟 8 折、百炼与 OpenCode Go 均已上线。',
    canonical: 'https://codingplan.org/models/glm-5.4',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '新旗舰 · 智谱 GLM-5.4',
    title: 'GLM-5.4',
    highlight: 'Loop Transformer 泛编程旗舰',
    description: '2026 年 11 月 23 日率先上线 GLM Coding Plan（12/02 开放标准 API）：复用 750B GLM-5 基座中间 28 层循环执行 2 轮，补齐旗舰级原生视频/图像多模态输入，同时把套餐内积分消耗系数降至 GLM-5.3 的 2/3，全工具立获 1.5 倍用量。',
    stats: [
      { value: '1.5×', label: '相对 5.3 套餐用量' },
      { value: '1M', label: '原生多模态上下文' },
      { value: '¥82.6/月', label: '智谱包年起步价' },
    ],
  },
  sections: [
    {
      title: '核心架构与能力升级',
      cards: [
        { icon: '🔄', title: 'Loop Transformer 架构', description: '750B 基座中间 28 层循环计算 2 轮，配合混合 KV Cache 与稀疏索引零开销复用，官方称达 2T–3T 级智能，闲时输出最高 200 tokens/s。' },
        { icon: '🎬', title: '原生多模态 + 泛 Coding', description: '补齐 GLM-5.3 缺失的旗舰级视频/图像/文件输入能力，覆盖代码剪辑视频、完整游戏、FreeCAD 机械设计与 3D 着色器。' },
        { icon: '💸', title: '降系数送 1.5× 用量', description: 'Coding Plan 积分系数为 Input 4.6 / Cached 1.1 / Output 16（5.3 为 6.9/1.7/24），同周积分可用 Token 直接放大 1.5 倍。' },
        { icon: '📊', title: '评测与实测边界', description: 'Terminal-Bench 4.1 第三方实测（Claude Code, max）解出率 44.2%；强制开启深度思考（low/high/max），官方提示长任务偶现过长思考循环。' },
      ],
    },
    {
      title: '哪些套餐能用 GLM-5.4（2026 年 12 月核实）',
      description: '已全面覆盖智谱自有订阅、三大云厂商及 OpenCode Go，点击平台名查看完整细则。',
      table: {
        columns: ['平台', '入门价', 'GLM-5.4 可用性与优惠'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', '11/25 上线 · 限时 8 折抵扣系数至 2027/1/31'],
          ['阿里云百炼 Token Plan', '¥19.5/月起（新客首月）', '12/04 正式接入 · 20K–200K Credits/月共享池'],
          ['OpenCode Go', '$10/月（年付 $9）', '已收录 · Go 月等效 $15 / Go Plus $60'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '主场全档可用 · 1.5× 相对 5.3 用量 + 非高峰 5 折'],
          ['Z.ai 国际版', '$18/月（包年 $12.6）', '全档同步上线 · 4 类 MCP 内置'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/opencode-go', '/plans/zhipu', '/en/plans/glm'],
      },
    },
    {
      title: '选档与避坑建议',
      highlights: [
        '智谱用户无需犹豫：GLM-5.4 比 GLM-5.3 更强、多模态且省 1/3 积分，建议直接设为默认主力（Coding Plan 建议自动压缩窗口设 512K）',
        '日常高频轻量任务可切 GLM-5.3-Flash（2026/11/24–2027/1/31 期间限时 5 折等效 2× 额度）',
        '想低成本尝鲜 GLM-5.4：火山方舟 Agent Plan Small 首两月 ¥9.9 且享 8 折抵扣，或百炼 Lite 首月 ¥19.5',
        '权重开源进度：截至 2026/12/10 尚未开源，官方计划完成安全加固后负责任地开源',
      ],
    },
  ],
  faqs: [
    { question: 'GLM-5.4 和 GLM-5.3 相比哪个更省额度？', answer: 'GLM-5.4 更省。智谱将 GLM-5.4 的积分抵扣系数降至 GLM-5.3 的 2/3（4.6/1.1/16 vs 6.9/1.7/24），相同 5 小时与每周积分下可用 Token 提升约 50%。' },
    { question: 'GLM-5.4 开源了吗？', answer: '截至 2026 年 12 月 10 日尚未开源权重，官方表示正在进行安全加固并在完成后择机开源；需要开源权重可继续使用已开源的 GLM-5.3 或 GLM-5.3-Flash。' },
    { question: 'GLM-5.4 可以关闭深度思考吗？', answer: '不支持关闭，但支持在 low / high / max 三档之间调节思考强度（默认 max）；简单问答建议调至 low 避免不必要的长思考耗时。' },
  ],
  related: [
    { kind: '详情', title: '智谱 GLM Coding Plan 详解', description: 'GLM-5.4 主场套餐与包年 7 折攻略。', href: '/plans/zhipu' },
    { kind: '模型', title: 'MiniMax M4 评测', description: '同期 12 月发布的 2.74T 旗舰对比。', href: '/models/minimax-m4' },
    { kind: '模型', title: 'Kimi K3.1 Pro 评测', description: 'Terminal-Bench 4.0 65.7% 开源旗舰。', href: '/models/kimi-k3.1-pro' },
  ],
})

export const minimaxM4 = defineContentPage({
  slug: 'minimax-m4',
  accent: 'orange',
  seo: {
    title: 'MiniMax M4 模型评测 2026 - 2.74T 旗舰多项开源第一，M Plan 免 5h 限额',
    description: 'MiniMax M4 评测：2026/12/03 发布的 2.74T/66B 原生多模态旗舰，FrontierCode-AA 2.0（33.0）、Vibe Code Bench（76.4）、OSWorld v2.1（80.0）多项开源第一；M Plan ¥49 起可用且仅受周限额、无 5 小时限制。',
    canonical: 'https://codingplan.org/models/minimax-m4',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '新旗舰 · MiniMax M4',
    title: 'MiniMax M4',
    highlight: '2.74T 开源榜单霸主',
    description: '2026 年 12 月 3 日发布的 MiniMax 旗舰：2.74T 总参 / 66B 激活 MoE，68 层全 MSA2 稀疏注意力 + 开源 MFlashKV 引擎，官方技术报告 30 项评测拿下 27 项开源第一；M Plan 内更是独享「仅扣周额度、无 5 小时限额」规则。',
    stats: [
      { value: '27/30', label: '基准开源第一' },
      { value: '无 5h 限', label: 'M Plan 专属规则' },
      { value: '¥49/月', label: 'Go 档起可用' },
    ],
  },
  sections: [
    {
      title: '能力与基准亮点',
      cards: [
        { icon: '🏆', title: '多项硬核编程榜开源第一', description: 'FrontierCode-AA 2.0 达 33.0、SWE-Marathon v1.2 44.0、Vibe Code Bench 76.4、Agent Arena 1194、Vals Index 61.7，全面登顶开源梯队。' },
        { icon: '🖥️', title: 'OSWorld v2.1 达 80.0', description: '1M 原生图文视频多模态加持，GUI 桌面操作与复杂端到端 Agent 表现比肩海外顶级闭源模型。' },
        { icon: '⚡', title: 'MSA2 + MFlashKV 高速省显存', description: '单 Token KV Cache 减少 4×，预填充提速 4.48×、解码提速 8×；配套卸载引擎 MFlashKV 已于 12/07 开源，M4 权重计划安全评估后开源。' },
        { icon: '💨', title: 'M3.1 Flash 高速搭档', description: '10/19 发布并开源的 M3.1 Flash（200+ TPS，DeepSWE v1.1 73.7%）继续在 M Plan 内作为日常极速互补模型。' },
      ],
    },
    {
      title: '哪些套餐能用 MiniMax M4',
      description: 'M Plan 主场外，火山方舟 Agent Plan、OpenCode Go 与腾讯云 TokenHub 均已火速上线。',
      table: {
        columns: ['平台', '入门价', 'MiniMax M4 可用性与规则'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', '全四档可用 · 限时 8 折 AFP 抵扣（Coding Plan 不含）'],
          ['MiniMax M Plan（国内）', '¥49/月（年付 ¥490）', 'Go 至 Scale 全档可用 · 仅扣周池无 5h 限额 + 端内闲时翻倍'],
          ['OpenCode Go', '$10/月（年付 $9）', '12/03 同步上线 · Go 月等效 $15 / Plus $60'],
          ['MiniMax M Plan（国际）', '$22/月（年付 $220）', 'Go / Explore / Build / Scale 四档，M4 免 5h 限额'],
          ['MiniMax 按量 API', '¥5 / ¥20 每百万（国内）', '缓存读 ¥0.30/M；国际 $0.80 / $3.10 / $0.05'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/minimax', '/plans/opencode-go', '/en/plans/minimax', '/plans/minimax'],
      },
    },
    {
      title: '实操建议',
      highlights: [
        '连续数小时冲刺复杂重构首选 M Plan + MiniMax M4：不受 5 小时滚动墙打断，仅扣周共享池',
        '每晚 23:00–09:00 在开源客户端 MiniMax Code 内调用 M4 与 M3.1 Flash 自动享 0.5× 闲时翻倍',
        'M4 强制开启深度思考（low/medium/high/xhigh/max，默认 max），禁用思考会报 400，轻量任务建议设为 low 或切 M3.1 Flash',
        '重度全模型无 5h 限制用户可看 12 月新增的 M Plan Scale 档（国内 ¥1,299 / 33× Go；国际 $200 / 11.5× Go）',
      ],
    },
  ],
  faqs: [
    { question: 'MiniMax M4 权重开源了吗？', answer: '截至 2026 年 12 月 10 日权重尚未放上 HuggingFace，官方称将在完成安全评估后于未来几周内开源；MFlashKV 推理引擎与 M3.1 Flash 权重均已开源。' },
    { question: 'MiniMax M4 和 Kimi K3.1 Pro 谁更强？', answer: '两者同属 2026 Q4 国产顶尖开源梯队（AA Index 同为 47）：M4 在 FrontierCode 2.0、Vibe Code Bench、OSWorld 2.1 领先，K3.1 Pro 在 Terminal-Bench 4.0（68.2 vs 56.6）表现更强，建议按终端 CLI 还是前端/全栈多模态场景选择。' },
    { question: 'MiniMax M3 和 M2.7 还能在 M Plan 里用吗？', answer: 'M2.7 与 M2.5 已于 11/18 正式下线，M3 归入按量 API 历史模型（永久 5 折）；M Plan 内全面切换为 M4 与 M3.1 Flash。' },
  ],
  related: [
    { kind: '详情', title: 'MiniMax M Plan 详解', description: 'Go 至 Scale 四档与闲时翻倍规则。', href: '/plans/minimax' },
    { kind: '模型', title: 'Kimi K3.1 Pro 评测', description: '终端基准强劲的 2.8T 开源对手。', href: '/models/kimi-k3.1-pro' },
    { kind: '模型', title: 'GLM-5.4 评测', description: '同期发布的 Loop Transformer 旗舰。', href: '/models/glm-5.4' },
  ],
})

export const kimiK31Pro = defineContentPage({
  slug: 'kimi-k3.1-pro',
  accent: 'purple',
  seo: {
    title: 'Kimi K3.1 Pro 模型评测 2026 - 2.8T 开源旗舰 Terminal-Bench 4.0 65.7%',
    description: 'Moonshot Kimi K3.1 Pro 评测：2026/10/23 发布并开源（2.8T/104B），Terminal-Bench 4.0 达 65.7% 超越 GPT-6 Astra，幻觉率降至 8.3%；Kimi Plus ¥99 起可用、Pro ¥199 解锁 1M 与高速版，方舟 5 折、OpenCode Go $60 额度。',
    canonical: 'https://codingplan.org/models/kimi-k3.1-pro',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '开源旗舰 · Moonshot Kimi K3.1 Pro',
    title: 'Kimi K3.1 Pro',
    highlight: '终端与长程工程开源尖兵',
    description: '2026 年 10 月 23 日发布并已开源权重（moonshotai/Kimi-K3.1-Pro）：基于 2.8T K3 大规模联合 RL 后训练，Terminal-Bench 4.0 达 65.7%、幻觉率从 23.4% 骤降至 8.3%，正式接替将于 12/18 下线的 Kimi K3。',
    stats: [
      { value: '65.7%', label: 'Terminal-Bench 4.0' },
      { value: '1M', label: 'Pro 起解锁上下文' },
      { value: '8.3%', label: '幻觉率大幅降低' },
    ],
  },
  sections: [
    {
      title: '能力与亮点',
      cards: [
        { icon: '💻', title: '终端与长程 Agent 领跑', description: 'Terminal-Bench 4.0 65.7% 超越 GPT-6 Astra（58.2%），Kimi Code Bench 3.0 Long-horizon 提升至 61.2%，适合复杂命令行排障与多步重构。' },
        { icon: '📐', title: '多模态与 3D/办公全能', description: '原生图文视频输入；BenchCAD 92.7%（驱动 Kimi 3D Make）、OfficeQA Pro v2 64.4 SOTA、Frontier Finance 58.6。' },
        { icon: '⚡', title: 'Highspeed 极速版', description: '同步提供 k3.1-pro-highspeed，同质量下输出提速 2–3 倍（额度消耗约 2×），Kimi Pro 档起即可调用。' },
        { icon: '🔓', title: '开源权重 + API 降价 1/3', description: '权重已开源于 HuggingFace，官方 API 降至 $2/$10/$0.20（较 K3 降价 1/3），迅速被火山方舟、OpenCode Go、百炼团队版等主流套餐接入。' },
      ],
    },
    {
      title: '哪些套餐能用 Kimi K3.1 Pro',
      table: {
        columns: ['平台', '入门价', 'K3.1 Pro 可用性与优惠'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', '全四档可用 · 限时 5 折抵扣至 2027/1/31，Auto 夜间优先路由'],
          ['OpenCode Go', '$10/月（年付 $9）', 'Go 月等效 $60 / Go Plus $120 / Teams $65，性价比极高'],
          ['Kimi 新会员（国内）', '¥99/月（Plus，年付 ¥79）', 'Plus 限 256K；Pro ¥199 起解锁 1M 上下文与 Highspeed'],
          ['Kimi 国际版（kimi.ai）', '$19/月（Plus，年付 $15）', '全付费档含 Kimi Code；Pro $39 起解锁 1M 与高速版'],
          ['阿里云百炼团队版', '¥150/席/月起', '12/08 团队版新增接入，数据不用于训练'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/opencode-go', '/plans/kimi', '/en/plans/kimi', '/plans/aliyun'],
      },
    },
    {
      title: '使用注意与迁移提醒',
      warning: '旧版 Kimi K3 与 K3-256K 将于 2026/12/18 20:00（UTC+8）从 Kimi Code Plan 正式下线（方舟侧已于 11/25 下线），请将配置中的模型 ID 切换为 k3.1-pro。',
      highlights: [
        'K3.1 Pro 仅支持思考模式（low/high/max，默认 high），客户端强制关闭思考会返回 HTTP 400',
        '预算敏感选 OpenCode Go（$10 享 $60 月额度）或火山方舟（5 折抵扣至 2027/1/31）；要原厂 1M + Highspeed 选 Kimi Pro（¥199/月）',
        '原 kimi-cli 已于 9/23 归档，官方终端工具请升级至 Kimi Code CLI / Desktop / VS Code 插件',
      ],
    },
  ],
  faqs: [
    { question: 'Kimi Plus 档能用 K3.1 Pro 的 1M 上下文吗？', answer: '不能。在 Kimi Code 中，Plus 档调用 k3.1-pro 限制在 256K 上下文（超限报 403），需要 Pro（国内 ¥199 / 国际 $39）及以上解锁 1M；若在 Plus 档需要 1M，可切换 kimi-for-coding（K2.8 Preview）。' },
    { question: 'K3.1 Pro 比 K3 提升了多少？', answer: '除 Terminal-Bench 4.0 跃升至 65.7% 外，最大的工程体感改进是幻觉率从 23.4% 降至 8.3% 且 API 单价降低 1/3，在长程代码仓定位与修复中稳定得多。' },
  ],
  related: [
    { kind: '详情', title: 'Kimi Code Plan 详解', description: '五档价格、加油包与取消周限额说明。', href: '/plans/kimi' },
    { kind: '模型', title: 'MiniMax M4 评测', description: '同梯队 2.74T 多模态旗舰对比。', href: '/models/minimax-m4' },
    { kind: '模型', title: 'Kimi K3 评测（12/18 下线）', description: '查看旧代 K3 下线迁移路径。', href: '/models/kimi-k3' },
  ],
})

export const qwen4Max = defineContentPage({
  slug: 'qwen4-max',
  accent: 'orange',
  seo: {
    title: 'Qwen4-Max 模型评测 2026 - 2.4T GDN+QSA 新旗舰，DeepSWE 75.7 降本 60%',
    description: '阿里通义千问 Qwen4-Max 评测：2026/11/16 正式发布（2.4T/71B 激活），1M 原生多模态上下文，DeepSWE v1.1 达 75.7、单任务成本较 Qwen3.8-Max 降 60%；百炼 Token Plan 新客首月 ¥19.5 起可用，另有开源 Qwen4-35B-A3B。',
    canonical: 'https://codingplan.org/models/qwen4-max',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '新旗舰 · 阿里 Qwen4-Max',
    title: 'Qwen4-Max',
    highlight: '通义 4 代高能效旗舰',
    description: '2026 年 11 月 16 日正式发布的通义 4 代闭源旗舰（原 Preview 已于 11/25 转正）：2.4T 总参仅激活 71B，采用 GDN + QSA 混合注意力与 4 分支 Gated Residual 架构，在 DeepSWE v1.1 拿下 75.7 分的同时把单任务成本砍掉约 60%。',
    stats: [
      { value: '75.7', label: 'DeepSWE v1.1' },
      { value: '-60%', label: '较 3.8-Max 单任务成本' },
      { value: '¥19.5/月', label: '百炼新客首月起' },
    ],
  },
  sections: [
    {
      title: '架构创新与性能亮点',
      cards: [
        { icon: '🧬', title: 'GDN + QSA 混合注意力', description: '2.4T 参数 + 328B N-gram Embedding，每 Token 仅激活 71B；原生 1M 上下文，思考模式支持 262K 输出与 low/high/xhigh/关闭四档调节。' },
        { icon: '🏆', title: 'DeepSWE v1.1 达 75.7', description: '官方公布对比中超越 Opus 5.5（74.2）与 Kimi K3.1（75.5）；Work360 721 行业评测由 47.74 跃升至 52.69，CodeArena 1750 Elo。' },
        { icon: '💰', title: '思考 Token 大瘦身', description: 'Terminal-Bench 4.0（48.5）下 Token 消耗降 48%–49%，High 模式整体成本由 $4.43 降至 $1.67；国内按量刊例价输入 ¥10 / 输出 ¥30 每百万。' },
        { icon: '🔓', title: 'Qwen4-35B-A3B 开源', description: '12/04 阿里以 Apache-2.0 开源同架构小钢炮 Qwen4-35B-A3B（35B/3B 激活 + 1M 原生视觉上下文），适合本地与端侧部署。' },
      ],
    },
    {
      title: '哪些套餐能用 Qwen4-Max',
      table: {
        columns: ['平台', '入门价', 'Qwen4-Max 可用性'],
        featuredColumn: 1,
        rows: [
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39 常规', '主场全四档可用（20K–200K Credits/月）；注意暂不参加夜间 4 折'],
          ['OpenCode Go', '$10/月（年付 $9）', '11/16 当日上线 · Go 月等效 $15 / Go Plus $60'],
          ['Qoder（国内 / 国际）', '¥59/月（首月 ¥29.9）/ $10 起', '主客户端直选 0.4× Credits 消耗（国际版限时 2 折 0.08×）'],
          ['TRAE（国内版）', '¥45/月（首月 ¥39）', '已内置于 21 款模型池，支持按积分直选'],
        ],
        rowLinks: ['/plans/aliyun', '/plans/opencode-go', '/agents/qoder', '/agents/trae'],
      },
    },
    {
      title: '搭配策略',
      highlights: [
        '百炼 Token Plan 内最佳实践：白天重任务用 Qwen4-Max（不参与夜间折但本身省 60% Token），夜间 22:00–08:00 跑批切 Qwen3.8-Max（4 折）或 DeepSeek V4.1（5 折）',
        '重度多 Agent 用户直接看 11/09 大降价后的百炼 Pro（¥312/月享 200,000 Credits + 6–8 并发 + 高配 Harness）',
        '用 Qoder 生态开发时，内置 0.4× 低倍率直连 Qwen4-Max 体验非常丝滑',
      ],
    },
  ],
  faqs: [
    { question: 'Qwen4-Max-Preview 还能调用吗？', answer: 'Preview 已于 2026/11/25 10:00 下线且预览期低至 0.8 折的促销结束；原 ID 请求会自动路由至正式版 qwen4-max 并按标准倍率计费。' },
    { question: 'Qwen4-Max 开源了吗？', answer: 'Qwen4-Max 旗舰目前为闭源模型，但同采用 GDN+QSA 混合架构的 Qwen4-35B-A3B 已于 12/04 以 Apache-2.0 协议开源。' },
  ],
  related: [
    { kind: '详情', title: '阿里云百炼 Token Plan 详解', description: '四档新价与 Pro 直降 ¥312 全解。', href: '/plans/aliyun' },
    { kind: '工具', title: 'Qoder 智能体指南', description: '阿里系内置 Qwen4-Max 的主力客户端。', href: '/agents/qoder' },
    { kind: '模型', title: 'Qwen3.5-Plus 世代回顾', description: '从 Qwen3.5 到 Qwen4 的演进速查。', href: '/models/qwen3.5-plus' },
  ],
})

export const mimoV26Pro = defineContentPage({
  slug: 'mimo-v2.6-pro',
  accent: 'orange',
  seo: {
    title: '小米 MiMo-V2.6-Pro 评测 2026 - 1.02T MIT 开源全模态，DeepSWE 71.9',
    description: '小米 MiMo-V2.6-Pro 评测：2026/9/22 MIT 开源（1.02T/42B），1M 原生全模态（图文音视），DeepSWE v1.1 71.9、Terminal Bench 2.1 89.9；小米 MiMo Token Plan ¥39/月无 5 小时/周限额，Pro/Max 限时开放 UltraSpeed。',
    canonical: 'https://codingplan.org/models/mimo-v2.6-pro',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: 'MIT 开源旗舰 · 小米 MiMo-V2.6-Pro',
    title: 'MiMo-V2.6-Pro',
    highlight: '1T MIT 开源全模态黑马',
    description: '2026 年 9 月 22 日小米以 MIT 协议开源的 1.02T 全模态稀疏 MoE 旗舰（同步开源 7K+ RL 任务环境与训练框架）：DeepSWE v1.1 达 71.9、Terminal Bench 2.1 达 89.9，配合 MiMo Token Plan 独有的「无 5 小时/周限额」成为长程冲刺利器。',
    stats: [
      { value: '71.9', label: 'DeepSWE v1.1' },
      { value: '89.9', label: 'Terminal Bench 2.1' },
      { value: 'MIT', label: '全栈开源协议' },
    ],
  },
  sections: [
    {
      title: '系列型号与核心指标',
      cards: [
        { icon: '🔥', title: 'MiMo-V2.6-Pro（1.02T/42B）', description: '原生文本/图像/视频/音频全模态 + 1M 上下文 + 5 层 MTP 推测解码；AutomationBench 53.1、OSWorld-Verified 82.0、CyberGym 94.0。' },
        { icon: '🚀', title: 'MiMo-V2.6-Pro-UltraSpeed', description: '基于同 1T 检查点打造的极速推理档（大幅提速交互响应），目前向小米 Token Plan Pro 与 Max 档限时开放。' },
        { icon: '💨', title: 'MiMo-V2.6-Flash（309B/15B）', description: '同日 MIT 开源的轻量高速全模态版本，DeepSWE v1.1 67.9、Terminal Bench 2.1 87.6、CyberGym 95.1，极省 Credits。' },
        { icon: '🔓', title: '真·开放生态', description: '不仅开源 Pro/Flash-RL 权重，还公开了 RL 直播、技术报告、7K+ RL 环境与训练框架；旧版 V2.5/V2.5-Pro 已于 10/21 退役。' },
      ],
    },
    {
      title: '哪些套餐能用 MiMo-V2.6 系列',
      table: {
        columns: ['平台', '入门价', 'MiMo-V2.6 可用性'],
        featuredColumn: 1,
        rows: [
          ['小米 MiMo Token Plan', '¥39/月（年付 ¥34/月）', '全档无 5h/周限额 · Pro/Max 限时含 UltraSpeed · 夜间 0.8×'],
          ['OpenCode Go', '$10/月（年付 $9）', 'V2.6-Pro（$15/$60）与 V2.6-Flash（$60/$120）双收录'],
          ['TRAE / WorkBuddy', '¥45 / ¥70 月起', '均已内置 MiMo-V2.6-Pro / Flash 供直选'],
        ],
        rowLinks: ['/plans/xiaomi', '/plans/opencode-go', '/agents/trae'],
      },
    },
    {
      title: '适用场景',
      highlights: [
        '讨厌 5 小时窗口限流：小米 MiMo Token Plan 全档无 5h 与周上限，非常适合周末或项目冲刺集中跑满',
        '夜间批处理任务：北京时间 00:00–08:00 自动按 0.8× 抵扣，V2.6-Flash 配合夜间折扣单价极低',
        '企业私有化微调：MIT 许可无商用顾虑，附带 7K+ RL 环境可直接二开',
      ],
    },
  ],
  faqs: [
    { question: 'MiMo-V2.5 还能用吗？', answer: 'MiMo-V2.5 与 V2.5-Pro 文本模型已于 2026/10/21 10:00 正式退役下线，请切换至 V2.6-Pro 或 V2.6-Flash；语音 mimo-v2.5-asr 与限时免费的 TTS 仍正常服役。' },
    { question: '怎么才能用到 UltraSpeed 极速版？', answer: '在小米 MiMo Token Plan 中订阅 Pro（¥329/月）或 Max（¥659/月）档位即可在限时活动期内使用 MiMo-V2.6-Pro-UltraSpeed。' },
  ],
  related: [
    { kind: '详情', title: '小米 MiMo Token Plan 详解', description: '个人版/团队版价格与无 5h 限额说明。', href: '/plans/xiaomi' },
    { kind: '详情', title: 'OpenCode Go 详解', description: '低价多模型池内调用 MiMo-V2.6。', href: '/plans/opencode-go' },
    { kind: '榜单', title: 'Coding Plan 性价比排行榜', description: '横向对比小米与各平台入门成本。', href: '/leaderboard' },
  ],
})

export const gpt62 = defineContentPage({
  slug: 'gpt-6.2',
  accent: 'green',
  seo: {
    title: 'GPT-6.2 Astra & Sol 模型评测 2026 - Codex 编程旗舰与 Pro 翻倍额度全解',
    description: 'OpenAI GPT-6.2 Astra 与 GPT-6.2 Sol 深度评测（2026/11/17 发布）：Agents\' Last Exam 新高、Sol 以 1/5 成本逼近 Astra 仅差 0.5 分，Ultrafast 达 4.5× 速；附 ChatGPT Plus/Pro $100/$200/$500（10/29 额度翻倍）全权限表。',
    canonical: 'https://codingplan.org/models/gpt-6.2',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '前沿旗舰 · OpenAI GPT-6.2',
    title: 'GPT-6.2 Astra & Sol',
    highlight: 'Codex 编程与推理双核',
    description: '2026 年 11 月 17 日发布的 OpenAI 最新一代旗舰：Astra 刷新 Agents\' Last Exam 与科学/3D 榜首且较 6.0 降价 20%；Sol 仅用约 1/5 任务成本就在 FrontierCode 2.0 咬住 Astra 仅差 0.5 分，全面成为 Codex 与 ChatGPT Work 日常主力。',
    stats: [
      { value: '1.05M', label: 'API 上下文窗口' },
      { value: '4.5×', label: 'Ultrafast 提速' },
      { value: '$20/月', label: 'Plus 起全端可用' },
    ],
  },
  sections: [
    {
      title: 'GPT-6.2 家族分工与 API 标价',
      cards: [
        { icon: '🌌', title: 'GPT-6.2 Astra（$8 / $40）', description: '最高旗舰（缓存读 $0.40）：Agents\' Last Exam 领先 Fable 5.2 5.5 分、AA-3D 第一（1,318 Elo）、首个达 AI Self-improvement High 的公开模型。' },
        { icon: '☀️', title: 'GPT-6.2 Sol（$2 / $10）', description: '规模化编码与 Agent 主力（缓存读 $0.10）：FrontierCode 2.0 距 Astra 仅 0.5 分、成本仅约 1/5，较 6.1 Sol 在 GDPval v2 再涨 5.3 分。' },
        { icon: '⚡', title: 'Ultrafast 4.5× 极速模式', description: '速度达同模型标准模式最高 4.5 倍：Pro $200 含 Sol Ultrafast，Pro $500 含 Astra & Sol 双 Ultrafast（套餐 6× 扣减 / 促销 Credits 3× 至 2027/2/28）。' },
        { icon: '🌍', title: 'Terra & Luna 互补档', description: 'GPT-6.1 Terra（10/26，$1/$5）主打高速视觉与 Computer Use（4.3% 低幻觉）；GPT-6 Luna（$0.10/$0.50）面向极速高吞吐与 Go/Free 桌面端。' },
      ],
    },
    {
      title: 'ChatGPT / Codex 各档位权限速查（10/29 Pro 翻倍后）',
      description: '2026/10/29 起 Pro $100/$200/$500 用量全面翻倍并重新开放 Pro $200 新购，且各赠送等额月度 API 平台额度。',
      table: {
        columns: ['订阅档位', '月付价', 'Codex 可用 6.2 模型', '限额与 Ultrafast / API 权益'],
        featuredColumn: 1,
        rows: [
          ['Free / Go', '$0 / $8', '仅桌面端 GPT-6 Luna', '有限额度，无 GPT-6.2 与 Ultrafast'],
          ['Plus', '$20/月', 'GPT-6.2 Astra & Sol 全端', '5h + 周窗口（5h 约 17–180 条 Sol），可买 Credits 续杯'],
          ['Pro 100', '$100/月', '全系 GPT-6.2 / 6.1 / 6', '无 5h 限额 + 用量翻倍 + $100/月 API Credits（无 Ultrafast）'],
          ['Pro 200', '$200/月', '全系 + 6.2 Sol Ultrafast', '无 5h 限额 + $200/月 API Credits（不含 Astra Ultrafast）'],
          ['Pro 500', '$500/月', '全系 + Astra & Sol Ultrafast', '无 5h 限额 + 最高翻倍池 + $500/月 API Credits'],
        ],
        rowLinks: ['/agents/codex', '/agents/codex', '/agents/codex', '/agents/codex', '/agents/codex'],
      },
    },
    {
      title: '使用提醒',
      highlights: [
        '本地 Codex CLI 需升级至 v0.166.0 及以上方可选择 GPT-6.2 Astra / Sol',
        '旧版 GPT-5.6 Sol 与 Terra 计划于 2026/12/23 从 Chat 与 Work/Codex 退役，建议全面切至 GPT-6.2 Sol',
        'Pro 赠送的 $100/$200/$500 月度 API Credits 需订阅满 7 天申领，仅限 OpenAI API Platform 使用，不可抵扣 Codex 订阅超额',
        '除官方订阅外，GitHub Copilot（Pro+ / Max）也已内置 GPT-6.2 Astra & Sol',
      ],
    },
  ],
  faqs: [
    { question: '日常写代码用 GPT-6.2 Sol 还是 Astra？', answer: '90% 的工程开发直接用 GPT-6.2 Sol 即可：它在 FrontierCode 2.0 仅落后 Astra 0.5 分，消耗额度却只有约 1/5；遇到超复杂架构设计、硬核算法或疑难排障再切 Astra。' },
    { question: 'Pro 100 能加钱用 Ultrafast 吗？', answer: '不能。官方明确 Pro 100 即使另购 Credits 也无法解锁 Ultrafast；需要 Sol Ultrafast 至少订 Pro 200，需要 Astra Ultrafast 需订 Pro 500。' },
  ],
  related: [
    { kind: '工具', title: 'OpenAI Codex 指南', description: 'CLI / Desktop / Cloud 配置与自定义 Provider。', href: '/agents/codex' },
    { kind: '模型', title: 'Claude Fable 5.2 & Opus 5.5', description: '与 Anthropic 前沿家族正面对比。', href: '/models/claude-fable-5.2' },
    { kind: '模型', title: 'Gemini 4 Neon & Carbon', description: 'Google 新一代编程模型对比。', href: '/models/gemini-4-neon' },
  ],
})

export const claudeFable52 = defineContentPage({
  slug: 'claude-fable-5.2',
  accent: 'red',
  seo: {
    title: 'Claude Fable 5.2 & Opus 5.5 评测 2026 - FrontierCode 2.0 榜首与 Ultra 订阅',
    description: 'Anthropic Claude Fable 5.2（11/09 发布，FrontierCode 2.0 49.1%、FrontierSWE v2 69.9%）与日常旗舰 Opus 5.5 / Sonnet 5.5 / Haiku 5.5 全解，附 10/30 更名后的 Pro / Max / Ultra（取消 5h 限额）权益表。',
    canonical: 'https://codingplan.org/models/claude-fable-5.2',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '前沿旗舰 · Anthropic Claude 5.2 / 5.5',
    title: 'Claude Fable 5.2',
    highlight: '& Opus 5.5 编程全家桶',
    description: 'Anthropic 2026 Q4 完整王牌阵容：11/09 发布的 Fable 5.2 以 FrontierCode 2.0 49.1% 与 OSWorld 2.1 89.3% 登顶多小时硬核工程；Opus 5.5 与 Sonnet 5.5 全面提速降本，配合 10/30 更名的 Ultra 订阅（已验证账号取消 5h 限额）。',
    stats: [
      { value: '49.1%', label: 'FrontierCode 2.0' },
      { value: '89.3%', label: 'OSWorld 2.1' },
      { value: '1M / 128K', label: '全系上下文/输出' },
    ],
  },
  sections: [
    {
      title: '四档模型规格与 API 定价（每百万 Token）',
      cards: [
        { icon: '🏆', title: 'Fable 5.2（$8 / $40 · 11/09）', description: '极难工程与多 Agent 编排总控（缓存读 $0.20，较 5.1 提速 30%、降价 20%）：FrontierSWE v2 69.9%、Terminal-Bench-Science 74.6%，Fast Mode 2.5×。' },
        { icon: '🧠', title: 'Opus 5.5（$4 / $20 · 09/22）', description: '官方推荐日常主力旗舰（缓存读 $0.20）：综合表现追平 Fable 5.1 而单任务成本较 Opus 5 低 40%，Terminal-Bench 4.0 66.4%、FrontierSWE v2 62.3%。' },
        { icon: '⚡', title: 'Sonnet 5.5（$2 / $10 · 09/28）', description: '高性价比主力（缓存读 $0.10）：Terminal-Bench 4.0 达 70.6%、输出提速 30%+，适合边界清晰的修 Bug、重构与文档产出。' },
        { icon: '🌱', title: 'Haiku 5.5（$0.10 / $0.50 · 10/07）', description: '首个支持 Effort 调节的 Haiku（≤100K 价），较 4.5 降本约 75%，Terminal-Bench 4.0 39.2%，专为高频 Subagents 与上下文压缩打造。' },
      ],
    },
    {
      title: '订阅与第三方平台可用性（2026 年 12 月）',
      table: {
        columns: ['平台 / 档位', '月付价', 'Fable 5.2 & 5.5 可用规则'],
        featuredColumn: 1,
        rows: [
          ['Claude Pro', '$20/月（年付 $17）', '含 Opus / Sonnet / Haiku 5.5；Fable 5.2 需按量 Usage Credits'],
          ['Claude Max（原 5x）', '$100/月', '5× Pro；Fable 最高占周额度 50% + 赠 $100/月 API Credits'],
          ['Claude Ultra（原 20x）', '$200/月', '已验证账号取消 5h 限额（周 10× Pro）+ 赠 $200/月 API Credits'],
          ['Google Antigravity Pro/Ultra', '$19.99 起', '付费版内置 Claude Opus 5.5 & Sonnet 5.5 (Thinking)'],
          ['GitHub Copilot Pro+/Max', '$39 / $100', 'AI Credits 池可选 Opus 5.5 / Sonnet 5.5，内置 Claude Code 代理'],
        ],
        rowLinks: ['/en/plans/claude', '/en/plans/claude', '/en/plans/claude', '/agents/antigravity', '/agents/github-copilot'],
      },
    },
    {
      title: '实战与避坑要点',
      highlights: [
        '在 Claude Code 中使用 Fable 5.2 需先将 CLI 升级至 v2.1.321 及以上版本',
        'Max / Ultra 赠送的 $100 / $200 月度 API Credits 仅可用于 Anthropic API Platform，不可充作 Claude Code 超额 Usage Credits',
        '预算受限但想保留 Claude Code 工作流，可在终端配置国产 GLM-5.4 / MiniMax M4 / Kimi K3.1 Pro 兼容端点；注意 Anthropic 禁止第三方 Harness 复用官方 OAuth 订阅凭证',
      ],
    },
  ],
  faqs: [
    { question: 'Claude Max 20x 去哪了？', answer: '2026/10/30 起官方将 Max 5x 更名为 Max（$100），将 Max 20x 更名为 Ultra（$200），价格不变，且已验证的 Ultra 账号直接取消 5 小时滚动限额（周限额 10× Pro）。' },
    { question: 'Pro 订阅值得为了 Fable 5.2 升 Max 吗？', answer: '日常编码 Opus 5.5 与 Sonnet 5.5 已足够强，Pro 偶尔跑 Fable 5.2 用按量 Usage Credits 更划算；若每天稳定跑数小时重度 Agent 且能消化 $100 API Credits，升 Max/Ultra 回本更快。' },
  ],
  related: [
    { kind: '详情', title: 'Claude Code 英文套餐详解', description: 'Pro / Max / Ultra 全权益对照。', href: '/en/plans/claude' },
    { kind: '工具', title: 'Claude Code 指南', description: 'v2.1.341+ 新特性与国产套餐接入。', href: '/agents/claude-code' },
    { kind: '模型', title: 'GPT-6.2 Astra & Sol', description: 'OpenAI 同代旗舰正面对比。', href: '/models/gpt-6.2' },
  ],
})

export const gemini4Neon = defineContentPage({
  slug: 'gemini-4-neon',
  accent: 'cyan',
  seo: {
    title: 'Gemini 4 Neon & Carbon 评测 2026 - AA 编程 Agent 第一，Antigravity 主力',
    description: 'Google Gemini 4 元素周期表家族评测：Neon（11/18，AA Coding Agent #1 58.6）、Carbon（11/10，深度推理旗舰）、Hydrogen（11/12，1M 输入/1M 输出免费可用）；附 Google Antigravity Free / Pro $19.99 / Ultra 权限全解。',
    canonical: 'https://codingplan.org/models/gemini-4-neon',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '前沿家族 · Google Gemini 4',
    title: 'Gemini 4 Neon',
    highlight: '& Carbon / Hydrogen 家族',
    description: 'Google 2026 Q4 密集推出的「元素周期表」编程模型矩阵：11/18 发布的 Gemini 4 Neon 登顶 Artificial Analysis Coding Agent 榜首（58.6）并成为 Antigravity 默认主力，与深度旗舰 Carbon、1M 输出高速引擎 Hydrogen 协同编排。',
    stats: [
      { value: '#1', label: 'AA Coding Agent（58.6）' },
      { value: '1M / 1M', label: 'Hydrogen 输入/输出' },
      { value: '$19.99', label: 'Antigravity Pro 月价' },
    ],
  },
  sections: [
    {
      title: 'Gemini 4 四款型号定位与 API 标价',
      cards: [
        { icon: '✨', title: 'Gemini 4 Neon（$3 / $15 · 11/18）', description: '高阶主力甜点（Antigravity 默认，最高 512K；API 1M）：AA Coding Agent #1（58.6）、AutomationBench #1（56.3%）、CursorBench 4.1 65.4%、Terminal-Bench 4.1 65.2%，High 档成本比 Carbon 低 32%。' },
        { icon: '💎', title: 'Gemini 4 Carbon（$4 / $20 · 11/10）', description: '最强超长程深度推理与安全旗舰：GraphWalks 1M 96.2%、Agents\' Last Exam 77.4%、Gray Swan IPI 首次 0% 注入成功率，适合复杂架构规划与 /swarm 协调者。' },
        { icon: '💧', title: 'Gemini 4 Hydrogen（$1.5 / $7.5 · 11/12）', description: '高速普惠引擎，支持 1M 输入与最高 1M 输出，任务速度较 3.8 Flash 快 2.5×，Terminal-Bench 4.1 57.0%，Antigravity 免费个人版即可使用。' },
        { icon: '⏳', title: 'Gemini 4 Argon（12/15 弃用）', description: '初代 Gemini 4 模型将于 2026/12/15 离开 AI Studio 并自动按同费率路由至 Carbon；Antigravity 个人订阅已下线 Argon。' },
      ],
    },
    {
      title: '如何用订阅套餐跑 Gemini 4',
      table: {
        columns: ['订阅 / 渠道', '价格', '可用 Gemini 4 型号与权益'],
        featuredColumn: 1,
        rows: [
          ['Google Antigravity 免费版', '$0/月', '含 Gemini 4 Hydrogen + 无限 Tab 补全（每周刷新基础额度）'],
          ['Google AI Pro（含 Antigravity）', '$19.99/月（年付 $199.99）', '含 Neon（默认）/ Carbon / Hydrogen + Orchestrator + Claude 5.5，5h 刷新'],
          ['Google AI Ultra 5x / 20x', '$99.99 / $199.99 月', '5× / 20× Pro 额度 + 全量 Gemini 4 & Claude 5.5 + 20x 赠 $100 Cloud 额度'],
          ['Gemini Developer API', '$1.5–$4 / M 输入', '全系仅支持隐式缓存（≥4K 自动 95% 折扣），不再支持显式缓存'],
        ],
        rowLinks: ['/agents/antigravity', '/agents/antigravity', '/agents/antigravity', '/agents/antigravity'],
      },
    },
    {
      title: 'Orchestrator 黄金组合',
      highlights: [
        '在 Antigravity 中开启 Orchestrator：规划者用 Gemini 4 Neon / Carbon、执行者用 Gemini 4 Hydrogen，Terminal-Bench 4.1 逼近 Carbon 成功率的同时省 24% 额度并提速 19%',
        '注意：普通 Google AI Pro 免费/促销试用期内仅开放 Hydrogen 等受限模型，取消试用转正式付费后即解锁 Neon / Carbon 与 Claude 5.5',
        '若在自建框架调用 Gemini 4 API，请利用 ≥4,096 token 自动触发的隐式缓存（95% 折扣）降本，无需再维护显式 cachedContents',
      ],
    },
  ],
  faqs: [
    { question: 'Gemini 4 Neon 和 Carbon 该怎么选？', answer: '日常编码直接用 Neon（AA Coding Agent #1、省 32% 成本）；遇到跨仓库大型重构、安全审计或深度科研级长程任务再切 Carbon，或直接交给 Antigravity 的 Orchestrator 自动协同。' },
    { question: '免费能用 Gemini 4 吗？', answer: '可以。Google Antigravity 免费个人版提供每周刷新的 Gemini 4 Hydrogen（1M 输入/输出）与无限 Tab 补全，零门槛体验 Gemini 4 能力。' },
  ],
  related: [
    { kind: '工具', title: 'Google Antigravity 指南', description: 'App / IDE / CLI / Orchestrator / Swarm 全解。', href: '/agents/antigravity' },
    { kind: '模型', title: 'Claude Fable 5.2 & Opus 5.5', description: 'Antigravity 付费版同样内置 Claude 5.5。', href: '/models/claude-fable-5.2' },
    { kind: '模型', title: 'GPT-6.2 Astra & Sol', description: '海外三大前沿模型横向参考。', href: '/models/gpt-6.2' },
  ],
})

export const latestModelsBySlug = {
  'glm-5.4': glm54,
  'minimax-m4': minimaxM4,
  'kimi-k3.1-pro': kimiK31Pro,
  'qwen4-max': qwen4Max,
  'mimo-v2.6-pro': mimoV26Pro,
  'gpt-6.2': gpt62,
  'claude-fable-5.2': claudeFable52,
  'gemini-4-neon': gemini4Neon,
} as const
