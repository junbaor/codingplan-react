/**
 * [INPUT]: 依赖 Locale 领域类型，链接目标为站内 deals/changelog/leaderboard/blogs/agents/models 路由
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
  leaderboard: { kind: '榜单', title: 'Coding Plan 性价比排行榜', description: '九平台 12 月最新入门价、额度量纲与旗舰阵容对比。', href: '/leaderboard' },
  whatIs: { kind: '百科', title: 'Coding Plan 是什么？', description: '订阅制 vs 按量 API、四种计费方式与无 5h 限额趋势。', href: '/blogs/what-is-coding-plan' },
  cheapest: { kind: '选型', title: '哪家 Coding Plan 最便宜？', description: '方舟 Agent ¥9.9 / 百炼 ¥19.5 起步价与单位成本排序。', href: '/blogs/cheapest-coding-plan' },
  best: { kind: '选型', title: 'Coding Plan 哪个好？怎么选', description: '按旗舰模型、免 5h 限额与 Agent 生态的场景推荐。', href: '/blogs/best-coding-plan' },
  glmVsKimi: { kind: '对比', title: 'GLM vs Kimi：两家 Coding Plan 怎么选', description: 'GLM-5.4 vs Kimi K3.1 Pro 价格、额度与工具逐项对比。', href: '/blogs/glm-vs-kimi' },
  guideGlm: { kind: '教程', title: 'Claude Code 配置智谱 GLM', description: '环境变量、端点与 GLM-5.4 接入指南。', href: '/blogs/claude-code-with-glm' },
  guideKimi: { kind: '教程', title: 'Claude Code 配置 Kimi Code Plan', description: '新会员 Plus 起接入 K3.1 Pro 完整流程。', href: '/blogs/claude-code-with-kimi' },
  guideVolc: { kind: '教程', title: 'Claude Code 接入火山引擎方舟', description: 'Agent Plan 多模型切换与 Auto 调度教程。', href: '/blogs/claude-code-with-volcengine' },
  agentClaudeCode: { kind: '工具', title: 'Claude Code 智能体指南', description: 'Ultra 订阅与 8+ 国内套餐兼容接入。', href: '/agents/claude-code' },
  agentOpenCode: { kind: '工具', title: 'OpenCode 2.0 指南', description: '23 万星开源 Agent 与 Go/Plus/Teams 订阅。', href: '/agents/opencode' },
  agentQoder: { kind: '工具', title: 'Qoder 智能体指南', description: '阿里系客户端，Qwen4-Max 0.4× 低消耗。', href: '/agents/qoder' },
  agentWorkBuddy: { kind: '工具', title: 'WorkBuddy / CodeBuddy 指南', description: '腾讯双端统一积分，原生直连腾讯云 Token Plan。', href: '/agents/workbuddy' },
  modelGlm54: { kind: '模型', title: 'GLM-5.4 模型评测', description: 'Loop Transformer 新旗舰，智谱套餐 1.5× 用量。', href: '/models/glm-5.4' },
  modelM4: { kind: '模型', title: 'MiniMax M4 模型评测', description: '2.74T 多项开源第一，M Plan 仅扣周池免 5h 限。', href: '/models/minimax-m4' },
  modelK31: { kind: '模型', title: 'Kimi K3.1 Pro 模型评测', description: 'Terminal-Bench 4.0 65.7% 开源旗舰详解。', href: '/models/kimi-k3.1-pro' },
  modelQwen4: { kind: '模型', title: 'Qwen4-Max 模型评测', description: '2.4T GDN+QSA 旗舰，DeepSWE 75.7 降本 60%。', href: '/models/qwen4-max' },
  modelMimo26: { kind: '模型', title: 'MiMo-V2.6-Pro 模型评测', description: '1.02T MIT 开源全模态，DeepSWE 71.9。', href: '/models/mimo-v2.6-pro' },
}

const zhBySlug: Record<string, RelatedLink[]> = {
  zhipu: [zhCommon.modelGlm54, zhCommon.guideGlm, zhCommon.glmVsKimi],
  kimi: [zhCommon.modelK31, zhCommon.guideKimi, zhCommon.glmVsKimi],
  minimax: [zhCommon.modelM4, zhCommon.leaderboard, zhCommon.deals],
  volcengine: [zhCommon.guideVolc, zhCommon.deals, zhCommon.cheapest],
  aliyun: [zhCommon.modelQwen4, zhCommon.agentQoder, zhCommon.leaderboard],
  xiaomi: [zhCommon.modelMimo26, zhCommon.cheapest, zhCommon.leaderboard],
  baiyunzhisuan: [zhCommon.whatIs, zhCommon.cheapest, zhCommon.changelog],
  tencentcloud: [zhCommon.agentWorkBuddy, zhCommon.changelog, zhCommon.leaderboard],
  'opencode-go': [zhCommon.agentOpenCode, zhCommon.modelGlm54, zhCommon.modelM4],
}

const enClaudeVsGlm: RelatedLink = { kind: 'Comparison', title: 'Claude Code vs GLM Coding Plan', description: 'Claude Ultra & Fable 5.2 vs Z.ai GLM-5.4 compared side by side.', href: '/en/blogs/claude-vs-glm' }
const enAllPlans: RelatedLink = { kind: 'Hub', title: 'All AI Coding Plans Compared', description: 'Live Dec 2026 pricing, models and quotas in one table.', href: '/en#platforms' }

const enBySlug: Record<string, RelatedLink[]> = {
  claude: [enClaudeVsGlm, enAllPlans],
  glm: [enClaudeVsGlm, enAllPlans],
  minimax: [enClaudeVsGlm, enAllPlans],
  kimi: [enClaudeVsGlm, enAllPlans],
  qwen: [enClaudeVsGlm, enAllPlans],
  'opencode-go': [enClaudeVsGlm, enAllPlans],
}

export function getRelatedLinks(slug: string, locale: Locale): RelatedLink[] {
  return locale === 'en' ? (enBySlug[slug] ?? [enClaudeVsGlm, enAllPlans]) : (zhBySlug[slug] ?? [zhCommon.whatIs, zhCommon.changelog])
}
