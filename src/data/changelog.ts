/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与全站官方核实事件时间线
 * [OUTPUT]: 对外提供 /changelog 变更记录页数据（按 2026 年 12 月至 2 月倒序）
 * [POS]: data 的时效意图承接页，承接「涨价/降价/上新/下线/改版」类资讯查询并导向详情页
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const changelogPage = defineContentPage({
  slug: 'changelog',
  accent: 'cyan',
  seo: {
    title: 'Coding Plan 变更记录 2026 - GLM-5.4 / MiniMax M4 / Qwen4-Max / GPT-6.2 / Fable 5.2 时间线',
    description: '2026 年 AI Coding Plan 与前沿模型/Agent 变更时间线（更新至 12 月 27 日）：MiniMax M4 与 Scale 档、GLM-5.4 与 1.5× 系数、Qwen4-Max 与百炼 Pro 降价 ¥312、GPT-6.2、Claude Fable 5.2 & Ultra 更名、Gemini 4 Neon、Cursor X Subscription、Kimi K3.1 Pro 与 K3 下线倒计时。',
    canonical: 'https://codingplan.org/changelog',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '变更记录 · 更新至 2026-12-27',
    title: 'Coding Plan',
    highlight: '2026 全年变更记录',
    description: '全面追踪主流大模型厂商、Coding Plan 套餐与 AI 编程 Agent 的发布、调价、改版与下线公告，按时间倒序排列，所有日期均核自官方公告。',
    stats: [
      { value: '2026-12', label: '最新追踪月份' },
      { value: '11+34', label: '追踪平台与 Agent' },
      { value: '倒序', label: '最新在前' },
    ],
  },
  sections: [
    {
      title: '2026 年 12 月',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['12-27', 'Agent 评测核验', '逐项补齐 34 个主题的中英文官方出处，修订套餐资格、终端与桌面能力、地区限制及客户端授权。'],
          ['12-27', 'Agent 专区', '新增双语 Agent 对比，覆盖 34 个评测主题，支持筛选版本和查看 2 至 4 款工具的功能差异。'],
          ['12-27', '智谱 / Z.ai', '国内与国际 Coding Plan 的 GLM-5.3-Flash 额度 5 折活动截止日更新至 2027 年 1 月 31 日。'],
          ['12-10', '预警提醒', '近期即将下线清单：Gemini 4 Argon（12/15 自动路由至 Carbon）、Kimi Code Plan 旧版 k3 / k3-256k（12/18 20:00 下线）、OpenAI Chat/Codex 旧版 GPT-5.6 Sol/Terra（12/23 退役）。'],
          ['12-09', 'OpenCode Go', '实时模型扩至 37 款（新增免费不训练模型 Muse Ember 1.1 Free）；Go / Go Plus / Go Teams 已完整收录 GLM-5.4、MiniMax M4、Kimi K3.1 Pro、Qwen4 Max、Step-5、Hy4 与 DeepSeek V4.1 Flash。'],
          ['12-08', '阿里云百炼', 'Token Plan 团队版新增支持 Kimi K3.1 Pro；个人版与团队版新增多模态模型 HappyWan。'],
          ['12-04', '阿里云百炼', '通义开源 Qwen4-35B-A3B（Apache-2.0，3B 激活 + 1M 视觉上下文）；百炼 Token Plan 同日新增接入智谱 GLM-5.4。'],
          ['12-03', 'MiniMax', '发布 2.74T/66B 新旗舰 MiniMax M4（FrontierCode 2.0 / Vibe Code Bench / OSWorld 开源第一），M Plan 同步新增 Scale 档（国内 ¥1,299 / 国际 $200，全模型无 5h 限额；M4 在全档仅扣周额度）；MiniMax Code 上线每晚 23:00–09:00 闲时额度翻倍。'],
          ['12-02', '智谱 GLM', 'GLM-5.4 开放标准 API；Coding Plan 内 GLM-5.3-Flash 限时 5 折活动持续至 12/24（等效 2× 额度）。'],
          ['12-01', 'OpenCode Go / Step', '阶跃星辰 Step-5 正式版上线 OpenCode Go（限时提额至 $60/$180）；Kimi K2.7 Code 从 OpenCode Go 退役。'],
        ],
      },
    },
    {
      title: '2026 年 11 月',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['11-25', '火山引擎方舟', 'Coding & Agent Plan 同步上线 GLM-5.4（8 折至 2027/1/31），DeepSeek-V4.1-Flash 抵扣升级至 3 折（至 2027/1/31）；同日方舟侧 Kimi K3 正式下线停服。'],
          ['11-25', '阿里云百炼', 'qwen4-max-preview 正式下线并自动路由至正式版 qwen4-max（预览期低至 0.8 折优惠结束）。'],
          ['11-23', '智谱 GLM', '发布首款 Loop Transformer 旗舰 GLM-5.4 并率先上线 GLM Coding Plan / ZCode（原生多模态、1M 上下文）；套餐积分系数降至 GLM-5.3 的 2/3，全工具立获 1.5× 用量。'],
          ['11-18', 'Google', '发布 Gemini 4 Neon（$3/$15，AA Coding Agent #1 58.6）并成为 Antigravity 付费版默认主力；Orchestrator 同步升级支持 Neon。'],
          ['11-18', 'DeepSeek', '北京时间 12:00 起取消服务端 Search / Fetch 工具的按次收费（11/01 曾短暂执行），恢复仅计模型上下文 Token；仅独立调用 Search/Fetch API 按 ¥5 / $0.75 每千次计费。'],
          ['11-18', 'MiniMax', '旧版 MiniMax M2.7 与 M2.5 按量 API 正式下线；M3 归入历史模型并永久 5 折。'],
          ['11-17', 'OpenAI', '发布 GPT-6.2 Astra（$8/$40，Agents\' Last Exam 新高）与 GPT-6.2 Sol（$2/$10，1/5 成本距 Astra 仅 0.5 分）；Codex CLI v0.166.0+ 全端支持，Pro 200 含 Sol Ultrafast，Pro 500 含双 Ultrafast。'],
          ['11-16', '阿里云 / 腾讯云', '阿里正式发布 Qwen4-Max（2.4T/71B GDN+QSA，DeepSWE v1.1 75.7，单任务降本 60%）；腾讯云同日发布混元 Hy4 flash（224B/12B，1M 多模态，11/04 已发 Hy4 正式版）。'],
          ['11-12', 'Google', '发布 Gemini 4 Hydrogen（1M 输入 / 1M 输出高速普惠引擎，$1.5/$7.5，Antigravity 免费版可用）并推出 Antigravity Orchestrator 双向编排；11/10 Gemini 4 Carbon 全面开放并预览 /swarm。'],
          ['11-09', 'Anthropic', '发布前沿旗舰 Claude Fable 5.2（$8/$40，FrontierCode 2.0 49.1%、OSWorld 2.1 89.3%，较 5.1 提速 30%、降价 20%），需 Claude Code v2.1.321+。'],
          ['11-09', '阿里云百炼', 'Token Plan 个人版全面降价扩容为四档：Lite ¥39（20K）/ 新增 Essential ¥79（45K）/ Standard ¥139（80K）/ Pro 从 ¥499 直降至 ¥312（200K）；新客 Lite/Essential 首月 5 折延至 2027/1/1。'],
          ['11-08', '火山引擎方舟', 'Coding Plan 首两月 2.5 折普惠活动正式结束，恢复 ¥40/¥200 常规价；升级版 Agent Plan 首两月 2.5 折（Small ¥9.9 / Medium ¥49.9）持续有效至 2027/3/31。此前 11/02 方舟侧 MiniMax M3 下线。'],
        ],
      },
    },
    {
      title: '2026 年 10 月',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['10-30', 'Anthropic', 'Claude Max 5x ($100) 正式更名为 Max，Max 20x ($200) 更名为 Ultra；已验证 Ultra 账号取消 5 小时滚动限额（周限额 10× Pro），Max / Ultra 分别含 $100 / $200 月度 API Platform 额度。'],
          ['10-29', 'OpenAI', 'ChatGPT Pro $100 / $200 / $500 用量翻倍公告：取消原 Pro 200 缩容计划并重新开放新购，Pro 100/500 额度翻倍（Plus 不变），Pro 三档赠等额月度 API Credits。'],
          ['10-28', 'OpenCode / 火山', 'OpenCode 新增 Go Teams（$20/成员/月，每模型月额比 Go 高 $5）；火山方舟侧 Kimi K2.7 Code 正式下线停服。'],
          ['10-26', 'OpenAI', '发布 GPT-6.1 Terra（$1/$5，高速视觉与精准 Computer Use，幻觉率 4.3%）。'],
          ['10-23', 'Kimi', '发布并开源 2.8T/104B 旗舰 Kimi K3.1 Pro（Terminal-Bench 4.0 65.7%，幻觉率 8.3%，API 降价 1/3）及 Highspeed 版；次日火山方舟接入并推 5 折抵扣。'],
          ['10-21', '小米 MiMo', 'MiMo-V2.5 与 V2.5-Pro 文本模型正式下线，全面切换至 MIT 开源的 V2.6 系列（ASR/TTS 保留）。'],
          ['10-19', 'MiniMax', '发布并随后开源 MiniMax M3.1 Flash（~428B/23B，200+ TPS，DeepSWE v1.1 73.7%）；原 Token Plan 全面升级为 M Plan。'],
          ['10-17', 'DeepSeek', '升级并开源 DeepSeek-V4.1-Flash-1017（552B MoE，1M + 图像）。'],
          ['10-15', 'Qoder', '旧版 IDE 内 Quest 视窗正式下线，长程任务全面迁移至独立 Qoder 桌面客户端与 Experts Mode。'],
          ['10-12', 'Cursor', '正式切换 The X Subscription（Plus $8 / Premium $30 / Super $100 / Ultra $200，旧 Pro $20 归存量）；周额度仅限 Grok & Composer 2.5，第三方模型从第 1 次起另按 API 计费。'],
          ['10-07', 'Anthropic', '发布 Claude Haiku 5.5（降本 75%、首个支持 Effort 调节的 Haiku），同日为 Max/Ultra 新增月度 API Credits。'],
        ],
      },
    },
    {
      title: '2026 年 9 月',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['09-28', 'Anthropic', '发布 Claude Sonnet 5.5（Terminal-Bench 4.0 70.6%，提速 30%+）；此前 09-22 发布 Opus 5.5、09-15 发布 Fable 5.1。'],
          ['09-24', 'Kimi', '新会员体系正式上线（Free / Go ¥49 / Plus ¥99 / Pro ¥199 / Max ¥699，后增 Ultra ¥1,399）：取消每周额度限制、Plus 起含 Kimi Code、新增加油包；原 kimi-cli 于 09-23 归档迁至 Kimi Code。'],
          ['09-22', '小米 MiMo', 'MIT 开源 MiMo-V2.6-Pro（1.02T，DeepSWE v1.1 71.9）与 V2.6-Flash，新增团队版，明确全档无 5h/周限额。'],
          ['09-22', 'OpenAI', '发布 GPT-6 Sol 与 GPT-6 Luna（API 较 5.6 降价 50%），09-29 发布 GPT-6.1 Sol 并新增 Pro $500 档。'],
          ['09-20', '智谱 GLM', 'ZCode 桌面与 CLI 工作台以 Apache-2.0 协议正式开源。'],
          ['09-11', 'OpenCode', '发布 OpenCode 2.0 大版本重构架构（统一 cli.json、新插件与权限系统）。'],
          ['09-10', 'DeepSeek', '首发 DeepSeek-V4.1-Flash（1M 上下文 + 图像理解），官方 API 收敛为 deepseek-flash 与 deepseek-v4-pro。'],
        ],
      },
    },
    {
      title: '2026 年 7–8 月',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['08-31', '腾讯云 / 火山', '腾讯云 Token Plan 个人版切换积分制（1 元 = 20 积分，8/28 已开源混元 Hy4 preview）；火山方舟 GLM-5.2 下线。'],
          ['08-26', '智谱 / 阿里', '智谱上线开源原生多模态 GLM-5.3-Flash；百炼发布 Qwen3.8-Flash；8/28 智谱开源 GLM-5.3 旗舰权重。'],
          ['08-24', 'OpenCode Go', '官方取消 Go 首月 $5 优惠（统一 $10/月），模型数持续扩容。'],
          ['08-20', 'MiniMax', 'Music 全系列停止云端服务（转开源发布）；8/03 已开源 H3。'],
          ['08-14', '智谱 GLM', 'GLM-5.3 发布并上线 Coding Plan 全量用户（Terminal-Bench 3.0 开源第一 28.3）。'],
          ['07-30', '智谱 GLM', 'GLM Coding Plan 改版为透明 5h+每周双窗口积分制（Lite ¥118 / Pro ¥538 / Max ¥1,078，包年 7 折）。'],
          ['07-20', '阿里云百炼', '发布 Credits 制 Token Plan 个人版与团队版，原按次 Coding Plan 退居旧版。'],
          ['07-17', 'Kimi', 'Kimi K3（2.8T 参数、1M 上下文）正式上线。'],
        ],
      },
    },
    {
      title: '2026 年 2–6 月（年度转折点归档）',
      table: {
        columns: ['日期', '平台', '事件'],
        rows: [
          ['06-18', 'Google', 'Google Antigravity 正式接替个人版 Gemini CLI 与 Gemini Code Assist。'],
          ['06-13', '智谱 GLM', 'GLM-5.2 全量开放，登顶 LMArena 代码榜开源第一。'],
          ['06-08', '火山引擎方舟', '上线 Coding Plan 与 Agent Plan 首两月 2.5 折普惠活动（¥9.9 起）。'],
          ['06-02', 'Windsurf → Devin', 'Cognition 将 Windsurf 正式更名为 Devin Desktop，与 Devin Cloud/CLI 共享订阅额度。'],
          ['05-31', 'MiniMax / 小米', 'MiniMax 发布 M3 全模态旗舰；5/26 小米 MiMo 全档 Credits 升级 5–8 倍。'],
          ['05-15', 'Roo Code', '官方宣布全线停服归档（扩展仓库只读、Cloud/Router 关停），原团队转向 Roomote，社区迁向 Kilo Code / Cline。'],
          ['04-22', '腾讯云', '旧版按次计费 Coding Plan 下线，后续全面演进为 TokenHub 积分制 Token Plan。'],
        ],
      },
    },
  ],
  faqs: [
    { question: '这份变更记录的核实标准是什么？', answer: '全部日期、价格与模型上下线均核自各平台官方文档、Release Notes 或开源仓库公告，未验证的传闻不入库。页脚「数据更新于」即最近一次全站核查日期。' },
    { question: '2026 年底还有哪些即将生效的变化要提前准备？', answer: '三个紧迫节点：12/15 Google 弃用 Gemini 4 Argon（自动切 Carbon）；12/18 Kimi Code Plan 下线 k3 / k3-256k（请切 k3.1-pro）；12/23 OpenAI 退役 GPT-5.6 Sol/Terra（请切 GPT-6.2 Sol）。' },
  ],
  related: [
    { kind: '优惠', title: '12 月最新优惠汇总', description: '过滤掉过期促销的真实有效折扣。', href: '/deals' },
    { kind: '模型', title: '17 款模型评测集合', description: '查看最新 Q4 旗舰模型的详细评测。', href: '/models' },
    { kind: '工具', title: 'Agent 功能对比与评测', description: 'Cursor 改版、Roo 停服与新锐 Agent 全解。', href: '/agents' },
  ],
})
