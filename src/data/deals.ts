/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 2026 年 12 月官方核实优惠口径
 * [OUTPUT]: 对外提供 /deals 邀请码与优惠汇总页数据
 * [POS]: data 的交易意图承接页，聚合各平台当前真实有效的首购、包年、闲时与模型折扣入口
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const dealsPage = defineContentPage({
  slug: 'deals',
  accent: 'green',
  seo: {
    title: 'Coding Plan 优惠与邀请码汇总 2026 年 12 月 - 方舟 Agent ¥9.9 / 百炼 ¥19.5 / 智谱 7 折',
    description: '2026 年 12 月真实有效 AI Coding Plan 优惠汇总：火山方舟 Agent Plan 首两月 2.5 折 ¥9.9 起（至 2027/3/31，叠加邀请 9.5 折至 12/31）、阿里云百炼首月 5 折 ¥19.5 起（至 2027/1/1）、智谱包年 7 折 ¥82.6 起 + 5.3-Flash 5 折至 2027/1/31、MiniMax Code 闲时翻倍、小米首购/包年 88 折。',
    canonical: 'https://codingplan.org/deals',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '2026 年 12 月实测有效优惠',
    title: 'Coding Plan 优惠',
    highlight: '与邀请折扣汇总',
    description: '已彻底清除已过期的 10–11 月历史促销，本页仅保留截至 2026 年 12 月 10 日仍有效的首购折扣、年付优惠、闲时半价与模型抵扣活动；所有入口直达官网。',
    stats: [
      { value: '¥9.9', label: '方舟 Agent 首两月' },
      { value: '¥19.5', label: '百炼新客首月' },
      { value: '7 折', label: '智谱连续包年' },
      { value: '0.5×', label: 'MiniMax 端内闲时' },
    ],
  },
  sections: [
    {
      title: '2026 年 12 月当前有效优惠总览',
      description: '按折后起步价从低到高排列，点击平台名查看完整细则与购买入口。',
      table: {
        columns: ['平台', '当前有效优惠（2026-12 核实）', '折后起步价', '截止 / 规则说明'],
        featuredColumn: 2,
        rows: [
          ['火山引擎方舟 Agent Plan', 'Small/Medium 首两月 2.5 折（¥9.9 / ¥49.9）+ 邀请再 9.5 折；DS V4.1 享 3 折抵扣', '¥9.9/月起', '2.5 折至 2027/3/31；邀请至 12/31'],
          ['阿里云百炼 Token Plan', '新客首月 5 折（Lite ¥19.5 / Essential ¥39.5）；Pro 直降 ¥312；夜间 4~5 折', '¥19.5/月（首月）', '首月 5 折至 2027/1/1 00:00'],
          ['小米 MiMo Token Plan', '个人首购 88 折 / 连续包年 88 折（¥408/年）+ 夜间 00:00–08:00 0.8× + 邀友返利', '¥34/月（包年）', '全档无 5h/周限额，TTS 限时免费'],
          ['MiniMax M Plan', '年付买 10 送 2（¥490/年起）+ MiniMax Code 端内每日 23:00–09:00 额度翻倍', '¥40.8/月（年付）', '原 10 月首月五折已结束，闲时翻倍生效中'],
          ['OpenCode Go', '3/6/12 个月预付最高 9 折（年付 $108 折 $9/月）+ 4 款超限免费模型', '$9/月（年付）', '常态化多模型高性价比（原首月 $5 已取消）'],
          ['Kimi 新会员', '连续包年 8 折（Plus ¥948 折 ¥79/月，Ultra 年省 ¥3,360）；加油包永不过期', '¥79/月（编程年付）', 'Go ¥39/月不含 Kimi Code，Plus 起含编程'],
          ['智谱 GLM Coding Plan', '连包季 8 折 / 连包年 7 折（¥82.6 起）+ 非高峰 5 折 + 5.3-Flash 5 折至 2027/1/31', '¥82.6/月（包年）', 'GLM-5.4 系数降至 5.3 的 2/3（1.5× 用量）'],
          ['白云智算（按量 API）', '通过推荐链接注册实名领 ¥150 + 首调审核后领 ¥300 代金券', '¥0 月费（领 ¥450 券）', '按量后付费，适合低频与脚本兜底'],
        ],
        rowLinks: ['/plans/volcengine-agent', '/plans/aliyun', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/kimi', '/plans/zhipu', '/plans/baiyunzhisuan'],
      },
    },
    {
      title: '12 月省钱组合策略',
      headingLevel: 3,
      highlights: [
        '低成本试水王：火山方舟 Agent Plan Small 首两月 ¥9.9（叠加邀请 9.5 折），一单摸遍 GLM-5.4 / K3.1 Pro / MiniMax M4 / DS V4.1（3 折）',
        '12 月新客捡漏：阿里云百炼 Lite 首月 ¥19.5（20K Credits）或 Essential ¥39.5（45K），直接跑 Qwen4-Max + GLM-5.4',
        '夜猫子极限省钱：MiniMax Code 23:00–09:00 闲时 0.5× + 智谱周末全天/夜间非高峰 0.5× + 百炼 22:00–08:00 Qwen3.8 4 折 / DeepSeek 5 折',
        'Qoder 国内版 IDE 的基础版自带密钥功能限时开放，Repo Wiki 单独消耗 Credits。TRAE 国内 Lite 首月 ¥39。',
      ],
    },
    {
      title: '已过期促销避坑提醒（请勿再按旧攻略下单）',
      warning: '以下旧活动截至 2026 年 12 月 10 日均已结束，若你在旧文章里看到请以本页最新状态为准。',
      highlights: [
        '火山引擎「Coding Plan」首两月 2.5 折已于 2026/11/08 结束（请改买「Agent Plan」享同款 2.5 折至 2027/3/31）',
        'MiniMax 10 月上线期首月五折及 8 月受邀 9 折均已结束，现主推年付买 10 送 2 与端内闲时翻倍',
        'OpenCode Go 首月 $5 与「邀请双方各得 $5」已下线，现统一 Go $10/月（年付 $9）',
        '阿里云百炼 Qwen4-Max-Preview 限时 0.8 折预览已于 11/25 下线并转正为标准费率 Qwen4-Max',
        '智谱 ZCode 独占 1.5× 活动已结束，现由全工具通用的 GLM-5.4 降系数（1.5×）替代',
      ],
    },
  ],
  faqs: [
    { question: '现在最便宜且能用上 2026 Q4 最新旗舰的入口是哪个？', answer: '火山引擎方舟 Agent Plan Small 首两月仅 ¥9.9/月（至 2027/3/31，12/31 前受邀再享 9.5 折），可直接调用 GLM-5.4、Kimi K3.1 Pro、MiniMax M4 与 3 折抵扣的 DeepSeek-V4.1-Flash；其次是阿里云百炼 Lite 新客首月 ¥19.5（至 2027/1/1）。' },
    { question: '本站的购买链接和官网直达有价格区别吗？', answer: '没有加价，均直达对应平台官网；部分链接附带官方推广/邀请参数（可触发受邀 9.5 折或代金券福利，或为本站提供小额返利支持维护）。' },
    { question: '年付和月付怎么选？', answer: '各平台已激活订阅通常不支持退款，且 2026 年模型与价格迭代极快（例如百炼 Pro 11 月刚从 ¥499 降至 ¥312）。建议先用首月低价档测清消耗节奏，确认主力平台后再锁包年折扣。' },
  ],
  cta: { title: '从当前最划算的首购入口开始', label: '查看火山引擎方舟 Agent Plan ¥9.9 首购 →', href: 'https://www.volcengine.com/activity/codingplan?ac=MMAP8JTTCAQ2&rc=33BB3T98' },
  related: [
    { kind: '选型', title: '哪家 Coding Plan 最便宜？', description: '2026 年 12 月入门价与单位成本完整拆解。', href: '/blogs/cheapest-coding-plan' },
    { kind: '榜单', title: 'Coding Plan 性价比排行榜', description: '11 平台全量指标横向对比。', href: '/leaderboard' },
    { kind: '动态', title: '价格与模型变更记录', description: '按时间倒序追踪涨跌价与促销起止。', href: '/changelog' },
  ],
})
