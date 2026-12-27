/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月全站统一价格/模型口径
 * [OUTPUT]: 对外提供 3 篇问题型长文数据（什么是 Coding Plan / 哪家最便宜 / 哪个好怎么选）
 * [POS]: data 的问题意图承接层，承接「是什么/多少钱/哪个好」类信息型与商业调研型查询
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const whatIsCodingPlan = defineContentPage({
  slug: 'what-is-coding-plan',
  accent: 'green',
  seo: {
    title: 'Coding Plan 是什么？2026 订阅制、Token Plan、Agent Plan 与按量 API 全解',
    description: '2026 年底 AI 编程订阅完全指南：Coding Plan / Token Plan / Agent Plan 三大形态演进、四种计量口径、5 小时限额取消趋势（Claude Ultra / ChatGPT Pro / 小米 MiMo / MiniMax M4）与选购建议。',
    canonical: 'https://codingplan.org/blogs/what-is-coding-plan',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '百科 · 2026 年底最新概念',
    title: 'Coding Plan',
    highlight: '是什么？',
    description: '一句话：Coding Plan 是大模型厂商把「前沿编程模型 + 周期大额配额 + 主流 Agent 接入通道」打包成的固定订阅。到 2026 年底，市场已全面演进为 Coding Plan、Token/M Plan 与全模态 Agent Plan 三大形态。',
    stats: [
      { value: '固定月付', label: '告别账单失控' },
      { value: '12+ Agent', label: '跨工具共享额度' },
      { value: '免 5h 限', label: '2026 Q4 新趋势' },
    ],
  },
  sections: [
    {
      title: '从按量 API 到 2026 年的四大订阅计费模式',
      table: {
        columns: ['模式', '怎么算额度', '代表平台（2026-12）', '适合人群'],
        rows: [
          ['积分 / Credits 制', '固定月/年费换周或月 Credits，不同模型按倍率扣减', '智谱 GLM、阿里云百炼、小米 MiMo、腾讯云 TokenHub', '需要混用旗舰与高速模型、善用夜间/非高峰折扣'],
          ['全模态 Agent Plan', 'AFP 积分覆盖文本+生图/视频+搜索/记忆/沙箱等 Harness', '火山引擎方舟 Agent Plan', '一单跑通编程 + 多模态 + 联网搜索 Agent'],
          ['共享周池 / 月池制', '不公开固定 token，按倍率档位给周或月总池', 'MiniMax M Plan、Kimi 新会员、Claude、ChatGPT', '偏好原厂深度整合与免 5h 限额冲刺'],
          ['美元共享池 / 按量 API', '按模型设定月等效美元上限或纯按量后付费', 'OpenCode Go（37 款模型）、DeepSeek API、白云智算', '多模型横向对比、自动化脚本与低频使用'],
        ],
      },
    },
    {
      title: '2026 Q4 关键进化：「取消 5 小时限额」正在成为核心卖点',
      paragraphs: [
        '早期的 Coding Plan 普遍采用「滚动 5 小时窗口」防止算力挤兑——连续写代码三四个小时撞上 5 小时墙被迫停工，成为全行业最大痛点。',
        '到了 2026 年第四季度，主流厂商纷纷松绑：Anthropic 将 Max 20x 升级为 Claude Ultra（已验证账号取消 5h 限额），OpenAI ChatGPT Pro 三档全部无 5h 限且用量翻倍，国产阵营里小米 MiMo 全档无 5h/周限额，MiniMax M Plan 让新旗舰 M4 仅占周池免 5h 限（Scale 档更是全模型免 5h 限），Kimi 新会员则彻底取消了周限额。',
      ],
    },
    {
      title: '适合谁、不适合谁',
      cards: [
        { icon: '✅', title: '适合：每日高强度 Agent 编程', description: '一次复杂多步 Agent 任务轻松吃掉数十万上下文 Token，订阅制相比按量 API 往往省 70%–90%。' },
        { icon: '✅', title: '适合：想跨工具复用额度', description: '同一 API Key 在 Claude Code、OpenCode 2.0、TRAE、Cline、Kilo Code 间共享，无需每个 IDE 单独买单。' },
        { icon: '❌', title: '不适合：每月仅用几十次的轻度用户', description: '轻度问答或低频代码审查直接用 DeepSeek 按量 API（空闲缓存 ¥0.02/M）、Antigravity 免费版或白云智算 ¥450 券更省。' },
        { icon: '❌', title: '不适合：线上业务生产服务端', description: 'Coding Plan 通常严禁转售或用于高并发商用后端 API，服务端集成请使用标准按量 API。' },
      ],
    },
  ],
  faqs: [
    { question: 'Coding Plan 和 AI IDE 自带订阅（Grok Build 原 Cursor / TRAE / Antigravity）有什么区别？', answer: 'Coding Plan 是纯模型额度订阅，通过 API Key 插到任意兼容工具上；IDE 订阅把软件特权（如 Tab 补全、Cloud Agents、云电脑）与模型额度打包在一起。现在常见组合是「免费开放 BYOK 的工具（OpenCode/TRAE/Qoder/Cline）+ 高性价比 Coding Plan」。' },
    { question: '额度用完了会自动扣信用卡或阿里云余额吗？', answer: '默认绝大多数平台不会（智谱、百炼模型 Credits、MiniMax、火山 Coding Plan 均用完即停）；只有显式开启超额后付费（如方舟 Agent Plan、OpenCode Extra Usage、Kimi 加油包、Claude Usage Credits）时才会续扣。' },
  ],
  related: [
    { kind: '选型', title: '哪家 Coding Plan 最便宜？', description: '2026 年 12 月入门价与单位成本排行。', href: '/blogs/cheapest-coding-plan' },
    { kind: '选型', title: 'Coding Plan 哪个好？怎么选', description: '按旗舰模型与使用场景对号入座。', href: '/blogs/best-coding-plan' },
    { kind: '工具', title: 'Agent 功能对比与评测', description: '选完套餐再挑顺手的智能体。', href: '/agents' },
  ],
})

export const cheapestCodingPlan = defineContentPage({
  slug: 'cheapest-coding-plan',
  accent: 'orange',
  seo: {
    title: '哪家 Coding Plan 最便宜？2026 年 12 月入门价排行 - 方舟 ¥9.9 / 百炼 ¥19.5 / 小米 ¥34',
    description: '2026 年 12 月最新 Coding Plan 低价排行：火山方舟 Agent Plan 首两月 ¥9.9、阿里云百炼新客首月 ¥19.5、小米 MiMo 包年 ¥34/月（无 5h 限）、MiniMax M4 年付 ¥40.8/月、OpenCode Go 年付 $9/月含 37 款模型。',
    canonical: 'https://codingplan.org/blogs/cheapest-coding-plan',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '选型 · 2026 年 12 月低价排行',
    title: '哪家 Coding Plan',
    highlight: '现在最便宜？',
    description: '2026 年底首购价、年付价与常规价差异极大，还有一批 10–11 月的老活动已经过期。本页按 12 月实测最新价格重排入门门槛，并拆解长期最省钱的组合策略。',
    stats: [
      { value: '¥9.9', label: '方舟 Agent 首两月' },
      { value: '¥19.5', label: '百炼新客首月' },
      { value: '¥34/月', label: '小米包年免 5h 限' },
    ],
  },
  sections: [
    {
      title: '2026 年 12 月入门价排行（实测有效）',
      description: '点击平台名核对完整档位与购买入口。',
      table: {
        columns: ['平台', '当前最低价', '常规月价', '省钱核心说明'],
        featuredColumn: 1,
        rows: [
          ['Google Antigravity / TRAE 免费', '$0 / ¥0', '$0 / ¥0', 'Antigravity 免费用 Gemini 4 Hydrogen；Qoder 国内版 IDE 的基础版 BYOK 限时开放，模型服务另计费'],
          ['火山引擎方舟 Agent Plan', '¥9.9/月（首两月）', '¥40/月', '2.5 折至 2027/3/31，12/31 前受邀再 9.5 折，DS V4.1 3 折'],
          ['阿里云百炼 Token Plan', '¥19.5/月（新客首月）', '¥39/月', '5 折至 2027/1/1（20K Credits），含 Qwen4-Max + GLM-5.4'],
          ['腾讯云 TokenHub Hy 版', '¥28/月', '¥28/月', '专注混元 Hy4 / Hy4 flash；通用多模型版 ¥39/月起'],
          ['小米 MiMo Token Plan', '¥34/月（包年 ¥408）', '¥39/月', '首购/包年均 88 折，全档无 5h/周限额 + 夜间 0.8×'],
          ['MiniMax M Plan', '¥40.8/月（年付 ¥490）', '¥49/月', '年付买 10 送 2；M4 仅扣周额度 + 端内 23:00–09:00 翻倍'],
          ['OpenCode Go', '$9/月（年付 $108）', '$10/月', '37 款模型共享池（GLM-5.3 达 $200）+ 4 款超限免费模型'],
          ['Kimi 新会员（编程档）', '¥79/月（Plus 包年）', '¥99/月', 'Go ¥49 不含编程！Plus 起用 K3.1 Pro 且无周限额'],
          ['智谱 GLM Coding Plan', '¥82.6/月（包年 7 折）', '¥118/月', '包季 ¥94.4/月；GLM-5.4 系数省 1/3 + 非高峰再 5 折'],
        ],
        rowLinks: ['/agents/antigravity', '/plans/volcengine', '/plans/aliyun', '/plans/tencentcloud', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/kimi', '/plans/zhipu'],
      },
    },
    {
      title: '长期单位成本最省的 4 套组合',
      highlights: [
        '纯白嫖 / 零月费党：Google Antigravity 免费版（Gemini 4 Hydrogen）+ OpenCode 2.0 免费模型 + DeepSeek 按量空闲档（缓存命中 ¥0.02/M）',
        '月预算 ¥50 内王者：火山方舟 Agent Plan Small（首两月 ¥9.9，常规 ¥40，用 3 折 DS V4.1 + 5 折 K3.1 Pro）或 小米 MiMo Lite（¥39 无 5h 限）',
        '月预算 ¥70–¥100 国际通吃：OpenCode Go（年付 $9/月）一池囊括 GLM-5.4/5.3($200)、MiniMax M4、K3.1 Pro、Qwen4 Max、Step-5 与 4 款免费模型',
        '重度全天候省钱组合：百炼 Pro（11/09 直降至 ¥312 含 200K Credits）或 智谱 GLM 包年 7 折配合周末/夜间 5 折非高峰跑大任务',
      ],
    },
  ],
  faqs: [
    { question: '以前 Kimi ¥39 和火山 Coding Plan ¥9.9 怎么变了？', answer: '两处重要变化：① Kimi 新会员 Go（¥49/年付 ¥39）不再包含 Kimi Code，编程必须 Plus（¥99/年付 ¥79）起；② 火山 Coding Plan 2.5 折已于 11/8 结束，但升级版「方舟 Agent Plan」的 Small ¥9.9 / Medium ¥49.9 首两月活动延至 2027/3/31，权益反而更强。' },
    { question: 'MiniMax 的首月五折还有吗？', answer: '已于 2026 年 10 月结束，现为 Go ¥49 / Explore ¥119 / Build ¥469 / Scale ¥1,299（年付买 10 送 2），并在 MiniMax Code 端内提供每晚 23:00–09:00 闲时额度翻倍。' },
  ],
  related: [
    { kind: '优惠', title: '12 月最新优惠汇总', description: '直达全部当前有效首购与年付入口。', href: '/deals' },
    { kind: '选型', title: 'Coding Plan 哪个好？怎么选', description: '不差钱/按场景的最佳推荐。', href: '/blogs/best-coding-plan' },
    { kind: '榜单', title: '性价比排行榜', description: '九平台全量对比表。', href: '/leaderboard' },
  ],
})

export const bestCodingPlan = defineContentPage({
  slug: 'best-coding-plan',
  accent: 'purple',
  seo: {
    title: 'Coding Plan 哪个好？2026 年 12 月按场景终极推荐（模型/免 5h 限/海外/重度）',
    description: '2026 年 12 月 Coding Plan 场景化选型指南：海外天花板选 Claude Ultra / ChatGPT Pro / Antigravity Pro；国产顶尖旗舰选 MiniMax M4 / 智谱 GLM-5.4 / Kimi K3.1 Pro / 百炼 Qwen4-Max；多模型性价比选 OpenCode Go 与火山方舟 Agent Plan。',
    canonical: 'https://codingplan.org/blogs/best-coding-plan',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '选型 · 2026 年 12 月场景推荐',
    title: 'Coding Plan',
    highlight: '哪个好？怎么选',
    description: '经过 2026 Q4 模型大换代与取消 5h 限额潮，选套餐的标准已经彻底改写。下面按 8 个真实开发场景给出直接答案，每条结论均可跳转对应模型与套餐页核对依据。',
    stats: [
      { value: '8 大场景', label: '直接对号入座' },
      { value: '17+38', label: '模型与 Agent 支撑' },
      { value: '2026-12', label: '最新核实口径' },
    ],
  },
  sections: [
    {
      title: '2026 年 12 月场景速查推荐表',
      description: '先看结论，点击推荐项直达详情页。',
      table: {
        columns: ['你的核心诉求', '首选推荐', '为什么选它（12 月最新依据）'],
        featuredColumn: 1,
        rows: [
          ['海外最强编程上限（不差钱）', 'Claude Ultra ($200) 或 ChatGPT Pro ($200+)', 'Ultra 已取消 5h 限且含 Fable 5.2 + $200 API；Pro 翻倍含 GPT-6.2 Sol Ultrafast + $200 API'],
          ['海外 $20 档最高性价比', 'Google Antigravity Pro ($19.99)', '一份订阅兼得 Gemini 4 Neon（AA Agent #1）/ Carbon + Claude Opus/Sonnet 5.5 + 5TB 云盘'],
          ['国产开源最强 + 免 5h 限额', 'MiniMax M Plan（¥49 起）', '12/03 旗舰 M4 斩获 27/30 项开源第一且仅扣周池无 5h 限，端内每晚 23:00–09:00 额度翻倍'],
          ['国产全栈主力 + MCP + 非高峰', '智谱 GLM Pro（包年 ¥376.6/月）', 'GLM-5.4 系数省 1/3（1.5× 用量）+ 非高峰 5 折 + 4 类内置 MCP + 5.3-Flash 至 2027/1/31 5 折'],
          ['终端工程与无周限额', 'Kimi Pro（¥199/月）', '开源旗舰 K3.1 Pro（Terminal-Bench 4.0 65.7%）解锁 1M 与高速版，取消周限额 + 永不过期加油包'],
          ['多模型聚合 + 最低试水门槛', '火山方舟 Agent Plan（首两月 ¥9.9）', '一单涵括 GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）+ 6 大 Harness，2.5 折至 2027/3/31'],
          ['国际多模型一池通吃', 'OpenCode Go（$10/月，Plus $40）', '37 款实时模型（GLM-5.3 达 $200 额度）+ 4 款免费兜底，官方认证 8+ 主流 Agent'],
          ['国产重度高并发降价红利', '阿里云百炼 Pro（¥312/月）', '11/09 从 ¥499 直降 ¥187 且扩容至 200K Credits/月，含 Qwen4-Max + GLM-5.4 + 高配 Harness'],
        ],
        rowLinks: ['/en/plans/claude', '/agents/antigravity', '/plans/minimax', '/plans/zhipu', '/plans/kimi', '/plans/volcengine', '/plans/opencode-go', '/plans/aliyun'],
      },
    },
    {
      title: '按日均编程强度配档建议',
      cards: [
        { icon: '🌱', title: '轻度（<1h/天）', description: 'Antigravity 免费版 / 火山 Agent Small（首两月 ¥9.9）/ 百炼 Lite（首月 ¥19.5）/ 小米 MiMo Lite（¥39）。' },
        { icon: '🌿', title: '中度（1–3h/天）', description: 'MiniMax Explore（¥119）/ Kimi Plus（¥99）/ 百炼 Standard（¥139）/ OpenCode Go（$10）。' },
        { icon: '🌳', title: '重度（全职主力）', description: '百炼 Pro（¥312）/ 智谱 Pro 包年（¥376.6）/ MiniMax Build（¥469）/ OpenCode Go Plus（$40）。' },
        { icon: '🏔️', title: '极端重度多 Agent', description: 'Claude Ultra（$200 免 5h 限）/ ChatGPT Pro 200–500 / MiniMax Scale（¥1,299 全模型免 5h 限）/ 智谱 Max。' },
      ],
    },
  ],
  faqs: [
    { question: 'Cursor 更名为 Grok Build 后，第三方模型怎么收费？', answer: '按 [官方更名公告](https://grok.com/news/cursor-is-now-grok-build)，Cursor 已成为 Grok Build 桌面应用。新个人套餐的周额度用于 Grok 和 Composer。Premium（$30/月）及以上可用预付余额调用第三方模型，也可为支持的聊天模型自带密钥。旧套餐用户需按 [现行与旧版价目表](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing) 对照自己的档位。' },
    { question: '如果只买一个国产套餐，2026 年 12 月闭眼选哪家？', answer: '预算 ¥50 内选火山方舟 Agent Plan Small 或 MiniMax Go（体验 M4）；预算 ¥100–¥350 主力干活在阿里云百炼 Pro（¥312 含 Qwen4-Max+GLM-5.4）、MiniMax Explore/Build 与智谱包年之间按是否在意 5 小时限额做最终决定。' },
  ],
  related: [
    { kind: '模型', title: '17 款编程大模型评测集合', description: '先看模型实力再定承载套餐。', href: '/models' },
    { kind: '工具', title: 'Agent 功能对比与评测', description: '为你的套餐挑最顺手的客户端。', href: '/agents' },
    { kind: '榜单', title: 'Coding Plan 性价比排行榜', description: '九平台完整指标表。', href: '/leaderboard' },
  ],
})
