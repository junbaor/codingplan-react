/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 plans/home 的 2026 年 12 月公开价格口径
 * [OUTPUT]: 对外提供 /leaderboard 性价比榜单页数据（SSG 全量表格）
 * [POS]: data 的榜单意图承接页，服务端直出九平台最新入门价、额度量纲与旗舰阵容排行
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { defineContentPage } from './content-page'

export const leaderboardPage = defineContentPage({
  slug: 'leaderboard',
  accent: 'slate',
  seo: {
    title: 'Coding Plan 性价比排行榜 2026 年 12 月 - 11 平台入门价 / 额度 / Q4 新旗舰对比',
    description: '2026 年 12 月 AI Coding Plan 性价比榜：入门最低火山方舟 Agent Plan 首购 ¥9.9、百炼新客 ¥19.5、小米 MiMo 无 5h 限 ¥39（包年 ¥34）、MiniMax M4 ¥49、OpenCode Go $10 含 37 款模型、智谱 GLM-5.4 包年 ¥82.6。',
    canonical: 'https://codingplan.org/leaderboard',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '榜单 · 2026 年 12 月实测更新',
    title: 'Coding Plan',
    highlight: '性价比排行榜',
    description: '一张服务端直出全量表看清 11 个平台的 2026 年 12 月最新起步价、核心 Q4 旗舰模型、5 小时限额差异与分项冠军，数据与各平台详情页 100% 同源。',
    stats: [
      { value: '11', label: '追踪平台全量' },
      { value: '¥9.9', label: '当前最低首购' },
      { value: '37 款', label: 'OpenCode Go 最多模型' },
    ],
  },
  sections: [
    {
      title: '入门价排行（2026 年 12 月 · 低→高）',
      description: '首购活动价与常规价同步标注，点击平台名直达最新详情页。',
      table: {
        columns: ['排名', '平台', '当前最低入门价', '额度口径与限额特征', '核心 Q4 旗舰模型'],
        featuredColumn: 2,
        rows: [
          ['1', '火山引擎方舟 Agent Plan', '¥9.9/月起（Small 首两月；常规 ¥40）', '20K–500K AFP/月 + 6 大 Harness', 'GLM-5.4 / K3.1 Pro / M4 / DS V4.1（3 折）'],
          ['2', '阿里云百炼 Token Plan', '¥19.5/月（新客首月；常规 ¥39）', '20K–200K Credits/月（Pro 直降 ¥312）', 'Qwen4-Max / GLM-5.4 / DS V4.1-Flash'],
          ['3', '腾讯云 TokenHub Token Plan', '¥28/月（Hy 版）/ ¥39/月（通用版）', '1 元 = 20 积分（560–11,980 分/月）', '混元 Hy4 / Hy4 flash / GLM-5.4 / M4'],
          ['4', '小米 MiMo Token Plan', '¥34/月（包年 ¥408；月付 ¥39）', '41–820 亿 Credits/月 · 全档无 5h/周限', 'MiMo-V2.6-Pro（MIT 1T）/ Flash / UltraSpeed'],
          ['5', 'MiniMax M Plan', '¥40.8/月（年付 ¥490；月付 ¥49）', '1×–33× 周池 · M4 & Scale 免 5h 限', 'MiniMax M4 / M3.1 Flash / H3'],
          ['6', 'OpenCode Go', '$9/月（年付 $108；月付 $10）', '共享池 $15–$400/模型 + 4 免费模型', '37 款（GLM-5.4/M4/K3.1 Pro/Qwen4/Step-5）'],
          ['7', 'Kimi 新会员', '¥79/月（Plus 包年；月付 ¥99 起编程）', '5h 滚动 + 月共享池 · 取消周限额', 'Kimi K3.1 Pro / Highspeed / K2.8 Preview'],
          ['8', '智谱 GLM Coding Plan', '¥82.6/月（包年 7 折；月付 ¥118）', '10K–140K 积分/周 + 非高峰 5 折', 'GLM-5.4（1.5× 用量）/ 5.3 / 5.3-Flash'],
          ['9', 'Google Antigravity', '$0 免费 / $19.99/月（Pro 年付 $16.67）', 'Free 周刷 · Pro 5h · Ultra 5×/20×', 'Gemini 4 Neon/Carbon/Hydrogen + Claude 5.5'],
          ['10', '白云智算（按量 API）', '¥0 月费（注册+首调领 ¥450 券）', '按 token 后付费，无月租', '多厂商开源/闭源 API 聚合'],
          ['11', '火山方舟 Coding Plan（纯代码）', '¥40/月起（包年 9.5 折 ¥456）', '5h / 周 / 月三窗调用封顶不超支', 'GLM-5.4 / K3.1 Pro / DS V4.1 / Doubao'],
        ],
        rowLinks: ['/plans/volcengine-agent', '/plans/aliyun', '/plans/tencent-token-plan', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/kimi', '/plans/zhipu', '/plans/antigravity', '/plans/baiyunzhisuan', '/plans/volcengine'],
      },
    },
    {
      title: '2026 年 12 月分项冠军',
      cards: [
        { icon: '💰', title: '最低入门体验价', description: '火山方舟 Agent Plan Small 首两月 ¥9.9（至 2027/3/31）与阿里云百炼 Lite 新客首月 ¥19.5（至 2027/1/1）。' },
        { icon: '🚫', title: '最爽无 5h 限额体验', description: '小米 MiMo（¥39 起全档免 5h/周限）、MiniMax M4（¥49 起仅扣周池，Scale 全模型免 5h 限）；海外看 Claude Ultra / ChatGPT Pro。' },
        { icon: '🧩', title: '最多模型聚合', description: 'OpenCode Go（37 款实时模型含 4 款免费兜底，GLM-5.3 达 $200 额度）与火山方舟 Agent Plan（15+ 模型 + 6 大 Harness）。' },
        { icon: '📉', title: 'Q4 最大诚意降价扩容', description: '阿里云百炼 11/09 全面扩容并把 Pro 从 ¥499 直降到 ¥312（200K Credits/月），同日上线 Qwen4-Max 后又补齐 GLM-5.4。' },
        { icon: '🏆', title: '国产顶尖单模主场', description: 'MiniMax M4（27/30 项基准开源第一）、Kimi K3.1 Pro（Terminal-Bench 4.0 65.7%）、智谱 GLM-5.4（1.5× 套餐用量 + 4 类 MCP）。' },
        { icon: '🌍', title: '海外双强性价比黑马', description: 'Google Antigravity Pro（$19.99 打包 Gemini 4 Neon/Carbon + Claude Opus/Sonnet 5.5 + 5TB 存储）。' },
      ],
    },
    {
      title: '榜单阅读避坑指南',
      warning: '各平台积分、AFP、Token 与美元等效池不可直接横向换算；务必结合自己是否会被「5 小时滚动限额」卡脖子来选档。',
      highlights: [
        '首购价不等于续费价：方舟 Agent Small 第三个月恢复 ¥40、百炼 Lite 次月恢复 ¥39',
        '注意编程起步档位：Kimi 国内 Go ¥49 不含 Kimi Code，必须从 Plus ¥99 起步',
        '善用非高峰/闲时折扣：智谱周末与非高峰 5 折、MiniMax Code 端内 23:00–09:00 翻倍、百炼 22:00–08:00 4~5 折、小米 00:00–08:00 0.8×',
        '海外 IDE 注意新变化：Cursor 10 月切 X Subscription 后第三方模型需另付费，BYOK 需 $30+ 起步',
      ],
    },
  ],
  faqs: [
    { question: '为什么智谱 GLM 的包年折月价变成 ¥82.6 了？', answer: '核实官方公式后，智谱连续包月 ¥118，连续包季 8 折折合 ¥94.4/月，连续包年 7 折实为 ¥82.6/月（Pro ¥376.6 / Max ¥754.6）；此前本站把包季 8 折误标成了包年价，本轮已全面勘误。' },
    { question: '腾讯云新版 Token Plan 值得看吗？', answer: '值得。旧版 Coding Plan 4 月下架后，腾讯云在 TokenHub 上推出了按 1 元 = 20 积分计费的通用 Token Plan（¥39 起含 GLM-5.4/M4/DS V4.1）与 Hy 版（¥28 起跑混元 Hy4），详见腾讯云页面最新对比表。' },
  ],
  related: [
    { kind: '优惠', title: '12 月邀请码与优惠汇总', description: '榜单低价对应的官方直达入口。', href: '/deals' },
    { kind: '模型', title: '17 款模型评测集合', description: '深入对比 GLM-5.4 / M4 / K3.1 Pro / Qwen4-Max。', href: '/models' },
    { kind: '工具', title: '12 款 AI 编程 Agent 指南', description: '看看你的工具最配哪家套餐。', href: '/agents' },
  ],
})
