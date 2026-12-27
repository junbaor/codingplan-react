/**
 * [INPUT]: 依赖 content-page 的 defineContentPage 装配器与 agent-catalog、agent-pages、agents-new
 * [OUTPUT]: 对外提供中文 Agent 评测与指南数据、agentSlugs、agentsBySlug 与 getAgent 查询函数
 * [POS]: data 的工具意图承接层与统一聚合入口，承接「智能体名 + 价格/配置/coding plan」查询并导向平台详情
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { ContentPageData } from '../types'
import { traeTool, kiloCodeTool } from './agents-new'
import { reviews } from './agent-catalog'
import { reviewPage } from './agent-pages'
import { defineContentPage } from './content-page'

export const clineTool = defineContentPage({
  slug: 'cline',
  accent: 'orange',
  seo: {
    title: 'Cline 智能体详解 2026 - VS Code/Desktop/Cloud 全端 + ClinePass $9.99 + 国产套餐',
    description: '开源编程智能体 Cline（v4.1.28）最新全解：已进化为 VS Code/JetBrains/CLI/Desktop/Cloud/Kanban 全端平台，集成 Plugins Hub 与 $9.99 ClinePass，零抽成支持 GLM-5.4、MiniMax M4、Kimi K3.1 Pro 与 DeepSeek V4.1。',
    canonical: 'https://codingplan.org/agents/cline',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '全端开源 Agent · Cline v4',
    title: 'Cline',
    highlight: 'IDE / Desktop / Cloud 全栈开源',
    description: '从经典 VS Code 插件全面进化为多端开源平台：覆盖 VS Code & JetBrains（v4.1.28）、无头 CLI、开源 Desktop 桌面端、Cline Cloud 并行沙箱与多 Agent Kanban 看板，零订阅 BYOK 全系国产套餐或选用 $9.99/月 ClinePass。',
    stats: [
      { value: '全端免费', label: 'IDE/CLI/Desktop' },
      { value: '$9.99/月', label: '可选 ClinePass' },
      { value: '10 并行', label: 'Cline Cloud 沙箱' },
    ],
  },
  sections: [
    {
      title: '2026 下半年核心进化',
      cards: [
        { icon: '🖥️', title: 'Cline Desktop & CLI & Cloud', description: '新增面向开源权重模型的 Cline Desktop（支持从 Claude Code & Codex 导入会话、定时任务与语音）；Cline Cloud 支持浏览器内最多 10 个并发任务自动提 PR；Kanban 提供多 Agent 看板。' },
        { icon: '🧩', title: 'Plugins Hub & MCP 大结果缓存', description: '统一自动发现 ~/.agents/plugins/* 规范插件，内置 MCP 自动托管；超大工具输出改为按需缓存分页恢复（cline://cache/...），大幅节省上下文额度。' },
        { icon: '💳', title: 'ClinePass $9.99 与实时模型目录', description: '推出可选低价开源订阅 ClinePass（$9.99/月，2–5× 用量）；Live Catalog 实时收录 Kimi K3.1 Pro、DeepSeek V4.1 Flash（1M）、GLM-5.3/5.4 与 MiniMax M3.1/M4。' },
      ],
    },
    {
      title: '官方列明支持 Cline 的 Coding Plan',
      table: {
        columns: ['平台', '入门价', '接入方式'],
        featuredColumn: 1,
        rows: [
          ['火山引擎方舟 Agent Plan', '¥9.9/月起（首两月）', 'OpenAI / Anthropic 兼容端点'],
          ['阿里云百炼 Token Plan', '¥19.5 首月 / ¥39', '工具清单官方支持（Qwen4-Max + GLM-5.4）'],
          ['小米 MiMo Token Plan', '¥39/月（无 5h 限）', '工具清单官方支持（V2.6 全系）'],
          ['MiniMax M Plan', '¥49/月（M4 免 5h 限）', '工具清单官方支持（M4 + M3.1 Flash）'],
          ['OpenCode Go', '$10/月（年付 $9）', '兼容端点直连 37 款模型'],
          ['智谱 GLM Coding Plan', '¥118/月（包年 ¥82.6）', '工具清单官方支持（GLM-5.4 + MCP）'],
        ],
        rowLinks: ['/plans/volcengine', '/plans/aliyun', '/plans/xiaomi', '/plans/minimax', '/plans/opencode-go', '/plans/zhipu'],
      },
    },
  ],
  faqs: [
    { question: 'Cline 和已停服的 Roo Code 怎么选？', answer: 'Roo Code 已于 2026/05/15 正式停服归档；留在开源插件生态可在持续高频迭代的 Cline（已进化为 IDE+Desktop+Cloud 全端）与承接 Roo 配置的 Kilo Code 之间二选一。' },
    { question: 'Cline Desktop 支持接国产 Coding Plan 吗？', answer: '支持。通过 OpenAI Compatible 或 Anthropic Provider 填入国产套餐端点与 Key，即可在桌面端使用 GLM-5.4、MiniMax M4、Kimi K3.1 Pro 与 DeepSeek V4.1。' },
  ],
  related: [
    { kind: '工具', title: 'Kilo Code 指南', description: '同生态另一大开源 Agent。', href: '/agents/kilo-code' },
    { kind: '工具', title: 'OpenCode 2.0 指南', description: '偏好终端 TUI 看这篇。', href: '/agents/opencode' },
    { kind: '详情', title: '火山引擎方舟详解', description: '低价多模型底座搭配 Cline。', href: '/plans/volcengine' },
  ],
})

export const rooCodeTool = defineContentPage({
  slug: 'roo-code',
  accent: 'slate',
  seo: {
    title: 'Roo Code 已停服归档（2026-05-15）- 迁移至 Kilo Code / Cline 完整指南',
    description: '重要状态更新：Roo Code VS Code 扩展仓库、Roo Code Cloud 与 Router 已于 2026 年 5 月 15 日正式停服归档，原团队转向 Roomote 云端 Agent。本页提供 ~/.roo/ 迁移至 Kilo Code 与 Cline 的无缝替代方案。',
    canonical: 'https://codingplan.org/agents/roo-code',
    locale: 'zh-CN',
    ogType: 'article',
  },
  hero: {
    badge: '已停服归档（2026-05-15）· Roo Code',
    title: 'Roo Code',
    highlight: '已停止维护 · 迁移替代指南',
    description: '官方已于 2026 年 5 月 15 日正式关停 Roo Code 全线产品：VS Code 扩展仓库归档只读、Roo Code Cloud 停服、Router 退还余额，团队转向云端 Agent 产品 Roomote。建议立即迁移至 Kilo Code 或 Cline。',
    stats: [
      { value: '2026-05-15', label: '官方停服日' },
      { value: 'Kilo Code', label: '推荐直接迁移' },
      { value: '~/.kilocode/', label: '配置平滑路径' },
    ],
  },
  sections: [
    {
      title: '官方停服说明与替代方案对比',
      warning: '请勿继续在新环境中安装已归档的 Roo Code 扩展，其不再获得安全更新与 2026 Q4 新模型（GLM-5.4 / MiniMax M4 / K3.1 Pro）适配。',
      table: {
        columns: ['推荐替代工具', '迁移成本', '核心优势'],
        featuredColumn: 0,
        rows: [
          ['Kilo Code（首选继承者）', '极低（~/.roo/ 直迁 ~/.kilocode/）', '原 Roo 社区最大开源分支，核心已基于 OpenCode MIT 重构，支持全端与全系国产套餐'],
          ['Cline（同源鼻祖）', '低', '已进化为 VS Code/JetBrains/CLI/Desktop/Cloud 全端平台，内置 Plugins Hub 与 ClinePass'],
          ['OpenCode 2.0', '中等（终端优先）', '23 万+ Stars 开源顶流，配 Go 订阅 $10 畅用 37 款最新模型'],
        ],
        rowLinks: ['/agents/kilo-code', '/agents/cline', '/agents/opencode'],
      },
    },
    {
      title: '三步无痛迁移至 Kilo Code',
      highlights: [
        '在 VS Code / JetBrains 市场卸载旧版 Roo Code，安装官方开源的 Kilo Code 插件（或安装 Kilo Code CLI）',
        '将原有的自定义模式、Rules 与 MCP 配置从 ~/.roo/ 复制迁移到 ~/.kilocode/ 目录',
        '重新验证既有国产 Coding Plan（Kimi K3.1 Pro / 智谱 GLM-5.4 / 火山方舟 / 百炼 / MiniMax M4）的 API Key 即可无缝开工',
      ],
    },
  ],
  faqs: [
    { question: '为什么 Roo Code 停服了？', answer: '2026 年 5 月 15 日团队发布 Sunset 公告，表态不再认为传统 IDE 插件是编程的未来，遂归档 Roo Code 仓库、关停云服务并退还 Router 余额，全力转向云端产品 Roomote。' },
    { question: '以前在 Roo Code 里配的 Kimi / 智谱套餐怎么办？', answer: '套餐权益完全不受影响。换用 Kilo Code、Cline、Claude Code 或 OpenCode，填入同一个 API Key 与 Base URL 即可继续消耗既有套餐额度。' },
  ],
  related: [
    { kind: '首选替代', title: 'Kilo Code 指南', description: '直接继承 ~/.roo/ 配置的开源方案。', href: '/agents/kilo-code' },
    { kind: '开源替代', title: 'Cline 智能体指南', description: '持续高频迭代的同源全端平台。', href: '/agents/cline' },
    { kind: '集合', title: 'Agent 评测与对比', description: '查看 2026 年底最新智能体全景。', href: '/agents' },
  ],
})

export const agentsBySlug: Record<string, ContentPageData> = {
  ...Object.fromEntries(reviews.map(a => [a.slug, reviewPage(a, 'zh-CN')])),
  cline: clineTool, 'kilo-code': kiloCodeTool, trae: traeTool, 'roo-code': rooCodeTool,
}
export const agentSlugs = Object.keys(agentsBySlug)
export function getAgent(slug: string): ContentPageData | undefined {
  return Object.hasOwn(agentsBySlug, slug) ? agentsBySlug[slug] : undefined
}
