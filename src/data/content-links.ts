/**
 * [INPUT]: 依赖 Locale 领域类型，链接目标为站内 deals/changelog/leaderboard/blogs/agents/models/plans 路由
 * [OUTPUT]: 对外提供 getRelatedLinks 按套餐 slug 与语言返回相关模型、Agent、教程与对比页内链
 * [POS]: data 的内链关系层，被 PlanPage 的相关内容模块消费，形成详情页到模型/Agent/内容矩阵的权重通道
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Locale } from '../types'

export interface RelatedLink {
  kind: string
  title: string
  description?: string
  href: string
}

const zhCommon: Record<string, RelatedLink> = {
  deals: { kind: '优惠', title: 'Coding Plan 邀请码与优惠汇总', description: '2026 年 12 月有效首购、包年与闲时折扣集中更新。', href: '/deals' },
  changelog: { kind: '动态', title: 'Coding Plan 价格与模型变更记录', description: '上新、降价、改版与下线时间线（倒序）。', href: '/changelog' },
  leaderboard: { kind: '榜单', title: 'Coding Plan 性价比排行榜', description: '11 平台最新入门价、额度量纲与旗舰阵容对比。', href: '/leaderboard' },
  whatIs: { kind: '百科', title: 'Coding Plan 是什么？', description: '订阅制 vs 按量 API、四种计费方式与无 5h 限额趋势。', href: '/blogs/what-is-coding-plan' },
  cheapest: { kind: '选型', title: '哪家 Coding Plan 最便宜？', description: '方舟 Agent ¥9.9 / 百炼 ¥19.5 起步价与单位成本排序。', href: '/blogs/cheapest-coding-plan' },
  best: { kind: '选型', title: 'Coding Plan 哪个好？怎么选', description: '按旗舰模型、免 5h 限额与 Agent 生态的场景推荐。', href: '/blogs/best-coding-plan' },
  glmVsKimi: { kind: '对比', title: 'GLM vs Kimi：两家 Coding Plan 怎么选', description: 'GLM-5.4 vs Kimi K3.1 Pro 价格、额度与工具逐项对比。', href: '/blogs/glm-vs-kimi' },
  guideGlm: { kind: '教程', title: 'Claude Code 配置智谱 GLM', description: '环境变量、端点与 GLM-5.4 接入指南。', href: '/blogs/claude-code-with-glm' },
  guideKimi: { kind: '教程', title: 'Claude Code 配置 Kimi Code Plan', description: '新会员 Plus 起接入 K3.1 Pro 完整流程。', href: '/blogs/claude-code-with-kimi' },
  guideVolc: { kind: '教程', title: 'Claude Code 接入火山引擎方舟', description: 'Agent Plan 多模型切换与 Auto 调度教程。', href: '/blogs/claude-code-with-volcengine' },
  agentAntigravity: { kind: '工具', title: 'Google Antigravity 指南', description: 'App/IDE/CLI、Orchestrator 与 /swarm 架构详解。', href: '/agents/antigravity' },
  agentOpenCode: { kind: '工具', title: 'OpenCode 2.0 指南', description: '23 万星开源 Agent 与 Go/Plus/Teams 订阅。', href: '/agents/opencode' },
  agentQoder: { kind: '工具', title: 'Qoder 智能体指南', description: '阿里系客户端，Qwen4-Max 0.4× 低消耗。', href: '/agents/qoder' },
  agentWorkBuddy: { kind: '工具', title: 'WorkBuddy / CodeBuddy 指南', description: '腾讯双端统一积分，原生直连腾讯云 Token Plan。', href: '/agents/workbuddy' },
  planTencentNew: { kind: '新版', title: '腾讯云新版 TokenHub Token Plan', description: '替代旧 Coding Plan 的在售积分制套餐（¥28/¥39 起）。', href: '/plans/tencent-token-plan' },
  planVolcAgent: { kind: '升级版', title: '火山方舟 Agent Plan 详解', description: '首两月 ¥9.9 延至 2027/3/31，含 M4 与 6 大 Harness。', href: '/plans/volcengine-agent' },
  planVolcCoding: { kind: '纯代码', title: '火山方舟 Coding Plan 详解', description: '常规 ¥40/¥200 封顶不超支的纯代码双档。', href: '/plans/volcengine' },
  modelGlm54: { kind: '模型', title: 'GLM-5.4 模型评测', description: 'Loop Transformer 新旗舰，智谱套餐 1.5× 用量。', href: '/models/glm-5.4' },
  modelM4: { kind: '模型', title: 'MiniMax M4 模型评测', description: '2.74T 多项开源第一，M Plan 仅扣周池免 5h 限。', href: '/models/minimax-m4' },
  modelK31: { kind: '模型', title: 'Kimi K3.1 Pro 模型评测', description: 'Terminal-Bench 4.0 65.7% 开源旗舰详解。', href: '/models/kimi-k3.1-pro' },
  modelQwen4: { kind: '模型', title: 'Qwen4-Max 模型评测', description: '2.4T GDN+QSA 旗舰，DeepSWE 75.7 降本 60%。', href: '/models/qwen4-max' },
  modelMimo26: { kind: '模型', title: 'MiMo-V2.6-Pro 模型评测', description: '1.02T MIT 开源全模态，DeepSWE 71.9。', href: '/models/mimo-v2.6-pro' },
  modelGemini4: { kind: '模型', title: 'Gemini 4 Neon & Carbon 评测', description: 'AA Coding Agent #1，Antigravity 默认主力。', href: '/models/gemini-4-neon' },
  modelClaude52: { kind: '模型', title: 'Claude Fable 5.2 & Opus 5.5', description: 'Antigravity Pro/Ultra 同样内置 Claude 5.5。', href: '/models/claude-fable-5.2' },
}

const zhBySlug: Record<string, RelatedLink[]> = {
  zhipu: [zhCommon.modelGlm54, zhCommon.guideGlm, zhCommon.glmVsKimi],
  kimi: [zhCommon.modelK31, zhCommon.guideKimi, zhCommon.glmVsKimi],
  minimax: [zhCommon.modelM4, zhCommon.leaderboard, zhCommon.deals],
  volcengine: [zhCommon.planVolcAgent, zhCommon.guideVolc, zhCommon.deals],
  'volcengine-agent': [zhCommon.planVolcCoding, zhCommon.guideVolc, zhCommon.deals],
  aliyun: [zhCommon.modelQwen4, zhCommon.agentQoder, zhCommon.leaderboard],
  xiaomi: [zhCommon.modelMimo26, zhCommon.cheapest, zhCommon.leaderboard],
  baiyunzhisuan: [zhCommon.whatIs, zhCommon.cheapest, zhCommon.changelog],
  tencentcloud: [zhCommon.planTencentNew, zhCommon.agentWorkBuddy, zhCommon.changelog],
  'tencent-token-plan': [zhCommon.agentWorkBuddy, zhCommon.leaderboard, zhCommon.changelog],
  'opencode-go': [zhCommon.agentOpenCode, zhCommon.modelGlm54, zhCommon.modelM4],
  antigravity: [zhCommon.agentAntigravity, zhCommon.modelGemini4, zhCommon.modelClaude52],
}

const enCommon: Record<string, RelatedLink> = {
  deals: { kind: 'Deals', title: 'AI Coding Plan Deals & Annual Discounts', description: 'Verified Dec 2026 annual discounts, off-peak multipliers & API perks.', href: '/en/deals' },
  leaderboard: { kind: 'Ranking', title: 'AI Coding Plan Value Leaderboard', description: 'Entry cost, quota freedom & flagship model ranking across global plans.', href: '/en/leaderboard' },
  claudeVsGlm: { kind: 'Comparison', title: 'Claude Code vs GLM Coding Plan', description: 'Claude Ultra & Fable 5.2 vs Z.ai GLM-5.4 compared side by side.', href: '/en/blogs/claude-vs-glm' },
  allPlans: { kind: 'Hub', title: 'All International Plans Compared', description: 'Live pricing, models and quotas across 7 platforms.', href: '/en#platforms' },
  modelClaude: { kind: 'Model', title: 'Claude Fable 5.2 & Opus 5.5 Review', description: '49.1% FrontierCode 2.0, Ultra no-5h-cap breakdown.', href: '/en/models/claude-fable-5.2' },
  modelGemini: { kind: 'Model', title: 'Gemini 4 Neon & Carbon Review', description: '#1 AA Coding Agent (58.6) & Antigravity tiers.', href: '/en/models/gemini-4-neon' },
  modelGlm: { kind: 'Model', title: 'GLM-5.4 Model Review', description: 'Loop Transformer flagship with 1.5× Z.ai Credits quota.', href: '/en/models/glm-5.4' },
  modelM4: { kind: 'Model', title: 'MiniMax M4 Model Review', description: '2.74T MoE, weekly-only quota on M Plan.', href: '/en/models/minimax-m4' },
  modelK31: { kind: 'Model', title: 'Kimi K3.1 Pro Model Review', description: 'Open-weights 65.7% Terminal-Bench 4.0 flagship.', href: '/en/models/kimi-k3.1-pro' },
  modelQwen4: { kind: 'Model', title: 'Qwen4-Max Model Review', description: '75.7 DeepSWE v1.1 with 60% lower task cost.', href: '/en/models/qwen4-max' },
  agentClaude: { kind: 'Agent', title: 'Claude Code Guide', description: 'Desktop, Cloud Sessions, Agent Teams & BYOK.', href: '/en/agents/claude-code' },
  agentAntigravity: { kind: 'Agent', title: 'Google Antigravity Guide', description: 'App, IDE, CLI, Orchestrator & /swarm deep dive.', href: '/en/agents/antigravity' },
  agentOpenCode: { kind: 'Agent', title: 'OpenCode 2.0 Guide', description: '230K-star open-source agent & Go/Plus/Teams.', href: '/en/agents/opencode' },
}

const enBySlug: Record<string, RelatedLink[]> = {
  claude: [enCommon.modelClaude, enCommon.agentClaude, enCommon.leaderboard],
  antigravity: [enCommon.agentAntigravity, enCommon.modelGemini, enCommon.leaderboard],
  glm: [enCommon.modelGlm, enCommon.claudeVsGlm, enCommon.deals],
  minimax: [enCommon.modelM4, enCommon.leaderboard, enCommon.deals],
  kimi: [enCommon.modelK31, enCommon.deals, enCommon.leaderboard],
  qwen: [enCommon.modelQwen4, enCommon.deals, enCommon.leaderboard],
  'opencode-go': [enCommon.agentOpenCode, enCommon.deals, enCommon.leaderboard],
}

export function getRelatedLinks(slug: string, locale: Locale): RelatedLink[] {
  return locale === 'en' ? (enBySlug[slug] ?? [enCommon.claudeVsGlm, enCommon.allPlans]) : (zhBySlug[slug] ?? [zhCommon.whatIs, zhCommon.changelog])
}
