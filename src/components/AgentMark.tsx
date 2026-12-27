/**
 * [INPUT]: 依赖产品 slug、名称和 agents.css 主题样式
 * [OUTPUT]: AgentMark 品牌文字缩写，产品全名由相邻文本提供
 * [POS]: components 的列表、比较及评测标题共用标记
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import '../styles/agents.css'

const marks: Record<string, [string, string]> = {
  'claude-code': ['CC','orange'], codex: ['Cx','green'], opencode: ['OC','blue'], cursor: ['Cu','slate'],
  antigravity: ['Ag','purple'], 'github-copilot': ['GH','slate'], qoder: ['Q','orange'], pi: ['π','cyan'],
  'pi-desktop': ['πD','blue'], 'cherry-studio': ['Ch','red'], 'claude-science': ['CS','orange'],
  'gemini-cli': ['Ge','blue'], 'grok-build': ['Gb','slate'], 'grok-app': ['Ga','slate'],
  'oh-my-pi': ['Ω','purple'], 'deepseek-harness': ['DS','blue'], 'dsh-desktop': ['DD','blue'],
  'ds-bot': ['DB','cyan'], 'kiro-crew': ['Ki','purple'], 'kimi-code': ['K','blue'], 'minimax-code': ['M','red'],
  'qwen-code': ['Qw','purple'], 'muse-code': ['Mu','blue'], workbuddy: ['W','cyan'], 't3-code': ['T3','purple'],
  vscode: ['VS','blue'], orca: ['Or','cyan'], zed: ['Z','slate'], zcode: ['Zc','blue'], openbot: ['Ob','green'],
  popagent: ['Pa','orange'], alma: ['Al','orange'], cindy: ['Ci','red'], lody: ['Lo','purple'],
}
export function AgentMark({ slug }: { slug: string }) {
  const [mark, accent] = marks[slug] ?? [slug.slice(0,2), 'cyan']
  return <span aria-hidden="true" className={`ag-mark accent-${accent}`}>{mark}</span>
}
