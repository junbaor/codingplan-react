/**
 * [INPUT]: 依赖 Node assert、评测事实与核准的维护方文档及仓库路径
 * [OUTPUT]: checkEvidence 校验每项引用和发布方边界，供测试与生产构建复用
 * [POS]: scripts 的 Agent 资料门禁，不发起网络请求，原文与结论仍需人工逐项复核
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import assert from 'node:assert/strict'

// Maintainer sites, not a generic allow-list of hosting providers. Provider setup
// guides belong to the client that documents that integration. Alternative product
// documentation is allowed for a comparison but cannot substantiate pricing alone.
const publishers = {
  'claude-code': ['code.claude.com', 'support.claude.com', 'claude.com', 'docs.z.ai'],
  codex: ['developers.openai.com', 'learn.chatgpt.com', 'help.openai.com', 'github.com/openai/codex', 'openai.com', 'opencode.ai'],
  'gemini-cli': ['github.com/google-gemini/gemini-cli', 'geminicli.com', 'antigravity.google'],
  antigravity: ['antigravity.google', 'one.google.com', 'support.google.com'],
  opencode: ['opencode.ai', 'github.com/anomalyco/opencode'],
  cursor: ['docs.grok.com', 'forum.cursor.com/t/cursor-is-now-grok-build/179623', 'cursor.com'],
  'github-copilot': ['docs.github.com', 'github.com/github/copilot-cli', 'github.com/features/copilot'],
  'kimi-code': ['www.kimi.com', 'github.com/MoonshotAI/kimi-code', 'moonshotai.github.io/kimi-code', 'github.com/MoonshotAI/kimi-cli'],
  'qwen-code': ['github.com/QwenLM/qwen-code', 'qwenlm.github.io/qwen-code-docs'],
  'minimax-code': ['github.com/MiniMax-AI/minimax-code', 'platform.minimax.io', 'www.minimax.io', 'www.minimax.cn', 'code.minimax.io', 'code.minimax.cn', 'platform.minimax.cn'],
  qoder: ['docs.qoder.cn', 'docs.qoder.com', 'www.alibabacloud.com/help/en/lingma'],
  pi: ['github.com/earendil-works/pi', 'pi.dev'],
  'muse-code': ['dev.meta.ai'],
  zcode: ['zcode.z.ai', 'github.com/zai-org/ZCode'],
  'cherry-studio': ['www.cherryai.com','cherryai.com','github.com/CherryHQ/cherry-studio'],
  'claude-science': ['support.claude.com','claude.com'],
  workbuddy: ['www.workbuddy.cn'],
  openbot: ['openbot.run','github.com/openbot-hub/openbot'],
  popagent: ['popagent.ai'],
  alma: ['alma.now','github.com/yetone/alma'],
  cindy: ['github.com/makecindy/cindy'],
  lody: ['lody.ai','github.com/LodyAI/Lody'],
  zed: ['zed.dev','github.com/zed-industries/zed'],
  vscode: ['code.visualstudio.com','github.com/microsoft/vscode-docs','github.com/features/copilot','docs.github.com'],
  'pi-desktop': ['github.com/vastsa/PI-Desktop'],
  'deepseek-harness': ['github.com/deepseek-ai/deepseek-harness','deepseek-harness.github.io/deepseek-harness'],
  'dsh-desktop': ['github.com/dataelement/dsh-desktop','github.com/deepseek-ai/deepseek-harness'],
  'ds-bot': ['github.com/Fei-Craft/DS-Bot'],
  'grok-build': ['docs.grok.com'],
  'grok-app': ['github.com/RongleCat/grok-app','docs.grok.com'],
  'kiro-crew': ['kiro.dev','github.com/kirodotdev/KiroCrew'],
  't3-code': ['t3.codes','github.com/pingdotgg/t3code'],
  orca: ['orca.dev','github.com/stablyai/orca'],
  'oh-my-pi': ['github.com/can1357/oh-my-pi'],
}

function belongsTo(url, slug) {
  const path = (url.host + url.pathname).toLowerCase()
  return publishers[slug]?.some(root => path === root.toLowerCase() || path.startsWith(root.toLowerCase() + '/'))
}

export function checkEvidence(review) {
  const { slug, sources, evidence, alternative } = review
  const used = new Set()
  const publishersBySource = sources.map(([label, href]) => {
    const url = new URL(href)
    const own = belongsTo(url, slug)
    const peer = belongsTo(url, alternative.slug)
    assert(label.trim() && url.protocol === 'https:' && !url.username && !url.password &&
      (own || peer), slug + ' 未审核的官方来源 ' + href)
    return { own, peer }
  })
  const check = (refs, location, owner = 'own') => {
    const name = slug + ' ' + location
    assert(Array.isArray(refs) && refs.length, name + ' 缺少官方依据')
    assert.equal(new Set(refs).size, refs.length, name + ' 重复引用')
    for (const id of refs) {
      assert(Number.isInteger(id) && id > 0 && id <= sources.length, name + ' 引用编号越界 ' + id)
      used.add(id)
    }
    assert(refs.some(id => publishersBySource[id-1][owner]), name + ' 缺少对应产品的一手来源')
  }
  for (const field of ['overview','pricing','models','caveat','alternative']) {
    check(evidence?.[field], field, field === 'alternative' ? 'peer' : 'own')
  }
  for (const version of review.editions) {
    check(version.refs, version.id)
    const keys = Object.keys(version.features).sort()
    assert.deepEqual(Object.keys(version.featureRefs ?? {}).sort(), keys, slug + '#' + version.id + ' 功能与出处不匹配')
    for (const key of keys) check(version.featureRefs[key], version.id + '.' + key)
  }
  review.faqs.forEach((f, i) => check(f.refs, 'FAQ ' + (i+1)))
  review.tasks.forEach((t, i) => check(t.refs, 'task ' + (i+1)))
  assert.equal(used.size, sources.length, slug + ' 存在未使用的来源编号 ' +
    sources.map((_,i) => i+1).filter(i=>!used.has(i)).join(', '))
}
