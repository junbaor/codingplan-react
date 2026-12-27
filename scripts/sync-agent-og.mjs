#!/usr/bin/env node
/**
 * [INPUT]: 依赖四组 AgentReview、双语能力名称和 src/data/og-cards.json
 * [OUTPUT]: 同步或以 --check 只读检查 Agent 目录与评测页的双语 OG 规格，保留其他页面的手工规格
 * [POS]: scripts 的 OG 数据同步入口，在 generate-og.ts 渲染前执行
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { readFile, writeFile } from 'node:fs/promises'
import { codingReviews } from '../src/data/agent-coding.ts'
import { coreReviews } from '../src/data/agent-core.ts'
import { workbenchReviews } from '../src/data/agent-workbenches.ts'
import { workspaceReviews } from '../src/data/agent-workspaces.ts'
import { featureNames } from '../src/data/agent-compare.ts'

// 只挑选卡片主色和展示重点。名称、双语描述、替代产品及数字从评测数据读取。
const focus = {
  'claude-code': ['orange', 'rules', 'subagents'],
  codex: ['green', 'worktree', 'review'],
  'gemini-cli': ['blue', 'sandbox', 'approval'],
  antigravity: ['purple', 'parallel', 'browser'],
  opencode: ['blue', 'local', 'mcp'],
  cursor: ['slate', 'review', 'worktree'],
  'github-copilot': ['slate', 'byok', 'ci'],
  'kimi-code': ['blue', 'subagents', 'background'],
  'qwen-code': ['purple', 'local', 'worktree'],
  'minimax-code': ['red', 'review', 'ci'],
  qoder: ['orange', 'repo', 'knowledge'],
  pi: ['cyan', 'local', 'skills'],
  'muse-code': ['blue', 'shell', 'ci'],
  zcode: ['blue', 'browser', 'review'],
  'cherry-studio': ['red', 'knowledge', 'workflow'],
  'claude-science': ['orange', 'citations', 'analysis'],
  workbuddy: ['cyan', 'files', 'analysis'],
  openbot: ['green', 'workflow', 'schedule'],
  popagent: ['orange', 'sessions', 'search'],
  alma: ['orange', 'remote', 'approval'],
  cindy: ['red', 'subagents', 'review'],
  lody: ['purple', 'remote', 'share'],
  zed: ['slate', 'approval', 'review'],
  vscode: ['blue', 'edit', 'test'],
  'pi-desktop': ['blue', 'parallel', 'sessions'],
  'deepseek-harness': ['blue', 'endpoint', 'skills'],
  'dsh-desktop': ['blue', 'files', 'export'],
  'ds-bot': ['cyan', 'multi', 'memory'],
  'grok-build': ['slate', 'hooks', 'shell'],
  'grok-app': ['slate', 'schedule', 'review'],
  'kiro-crew': ['purple', 'memory', 'schedule'],
  't3-code': ['purple', 'multi', 'worktree'],
  orca: ['cyan', 'worktree', 'review'],
  'oh-my-pi': ['purple', 'parallel', 'shell'],
}

const reviews = [...codingReviews, ...coreReviews, ...workbenchReviews, ...workspaceReviews]
  .sort((a, b) => a.slug.localeCompare(b.slug, 'en'))
const names = new Map(reviews.map(r => [r.slug, r.name]))
if (!reviews.length || names.size !== reviews.length) throw Error('Agent 列表为空或 slug 重复')

function directory(en) {
  return {
    path: en ? '/en/agents' : '/agents',
    file: en ? 'agents-en.png' : 'agents.png',
    accent: 'cyan',
    badge: en ? 'AGENT DIRECTORY' : 'AGENT 选型指南',
    title: en ? 'Compare AI agents' : 'AI Agent 对比',
    highlight: en ? 'See what differs' : '按任务挑选，逐项看差异',
    subtitle: en ? 'Filter by platform, model access and tools, then compare two to four agents.' : '从编程开发到办公和科研，按客户端、模型接入方式与功能筛选',
    stats: [
      { value: en ? String(reviews.length) : reviews.length + ' 款', label: en ? 'Agent reviews' : 'Agent 双语评测' },
      { value: en ? '2–4' : '2–4 款', label: en ? 'Agents side by side' : '工具并排比较' },
      { value: 'BYOK', label: en ? 'Check key support' : '核对自带密钥条件' },
    ],
  }
}

function reviewCard(review, en) {
  const [accent, ...features] = focus[review.slug] ?? []
  const peer = names.get(review.alternative.slug)
  if (!accent || !peer) throw Error(`${review.slug} 缺少 OG 展示重点或对比产品`)
  if (!review.editions.some(e => features.every(k => e.features[k] === 'yes'))) {
    throw Error(`${review.slug} 的 OG 展示能力需在同一版本得到确认`)
  }
  const i = en ? 1 : 0
  return {
    path: (en ? '/en/agents/' : '/agents/') + review.slug,
    file: (en ? 'agent-en-' : 'agent-') + review.slug + '.png',
    accent,
    badge: (en ? 'AGENT REVIEW · ' : 'AGENT 评测 · ') + review.maker,
    title: review.name,
    highlight: features.map(k => featureNames[k][i]).join(' · '),
    subtitle: review.headline[i],
    stats: [
      { value: en ? String(review.tasks.length) : review.tasks.length + ' 个', label: en ? 'Usage scenarios' : '典型使用场景' },
      { value: en ? String(review.sources.length) : review.sources.length + ' 条', label: en ? 'First-party sources' : '一手资料来源' },
      { value: peer, label: en ? 'Compare with' : '可对比的产品' },
    ],
  }
}

const file = new URL('../src/data/og-cards.json', import.meta.url)
const previous = await readFile(file, 'utf8')
const cards = JSON.parse(previous).filter(c => !/^\/(?:en\/)?agents(?:\/|$)/.test(c.path))
for (const en of [false, true]) cards.push(directory(en), ...reviews.map(r => reviewCard(r, en)))

// 沿用原文件每个指标一行的格式，保留 JSON 的转义规则。
const next = JSON.stringify(cards, null, 2).replace(
  /      \{\n        "value": (.+),\n        "label": (.+)\n      \}/g,
  '      { "value": $1, "label": $2 }',
) + '\n'
if (next !== previous) {
  if (process.argv.includes('--check')) throw Error('Agent 分享图规格过期，请执行 npm run og -- --agents')
  await writeFile(file, next)
}
console.log(`[sync-agent-og] ${reviews.length} 款评测和目录，共 ${2 * (reviews.length + 1)} 张 Agent 卡片`)
