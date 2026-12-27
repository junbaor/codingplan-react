/**
 * [INPUT]: 依赖 Node 内置测试、agent-compare 纯函数与 agent-core 版本资料
 * [OUTPUT]: 校验筛选、比较、版本约束及双语目录投影
 * [POS]: scripts 的 Agent 交互回归测试，随 test:seo 执行
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { coreReviews } from '../src/data/agent-core.ts'
import { costFor, selectEditions, canCompare, featureNames, featureSections, featureSignature, initialFilters, matchingEditions, sections, toCard, togglePick } from '../src/data/agent-compare.ts'

const versions = [
  { id: 'shell', surfaces: ['cli'], region: 'cn', features: { free: 'yes', byok: 'yes', mcp: 'plugin' } },
  { id: 'ide', surfaces: ['ide'], region: 'global', tier: 'Pro', features: { free: 'no', byok: 'yes', mcp: 'yes' } },
].map(v => ({ label: v.id, ...v }))
const card = { name: 'Example', slug: 'example', aliases: [], maker: 'Example', groups: ['code'], editions: versions }
const match = (f, row = card) => matchingEditions(row, { ...initialFilters, ...f }).map(e => e.id)
test('组合筛选不能跨客户端、套餐或地区拼接，扩展不能冒充原生支持', () => {
  assert.deepEqual(match({ features: ['free','byok'] }), ['shell'])
  assert.deepEqual(match({ features: ['free','byok'], surface: 'ide' }), [])
  assert.deepEqual(match({ features: ['mcp'], region:'cn' }), [])
  assert.deepEqual(match({ features: ['mcp','byok'] }), ['ide'])
  assert.deepEqual(match({ features: ['local'] }), [])
})
test('中文和英文按版本别名定位，目录不下发评测正文', () => {
  for (const lang of [0,1]) {
    const qoder = toCard(coreReviews.find(r => r.slug === 'qoder'),lang)
    assert.equal('tasks' in qoder, false)
    assert.deepEqual(match({ query:'Qoder CN', surface:'ide' }, qoder), ['cn'])
    assert.deepEqual(match({ query:'Qoder CN', region:'global' }, qoder), [])
    assert.deepEqual(match({ plan:'aliyun', surface:'cli' }, qoder), [])
    const pi = toCard(coreReviews.find(r => r.slug === 'pi'),lang)
    assert.deepEqual(match({query:'pi-roam'},pi), ['roam'])
  }
})
test('相同能力忽略文案和顺序，保留地区、付费档位、依赖和未知值的区别', () => {
  const edited = { ...card, editions: versions.map(v => ({ ...v, label:'foo' })).reverse() }
  assert.equal(featureSignature(card,'byok'),featureSignature(edited,'byok'))
  assert.equal(featureSections([card,edited],true).length,0)
  for (const change of [{ region:'cn' }, { tier:'Ultra' }, { features: { byok:'via' } }, { features:{} }]) {
    const other = { ...card, editions:[versions[0], { ...versions[1], ...change }] }
    assert.notEqual(featureSignature(card,'byok'),featureSignature(other,'byok'))
  }
  assert.notEqual(featureSignature(card,'free'),featureSignature({ ...card, editions:[versions[0]] },'free'))
  assert.deepEqual(sections.flatMap(s=>s.keys).sort(), Object.keys(featureNames).sort())
})
test('保留多个命中版本，付费门槛优先于品牌起价', () => {
  const qoder = toCard(coreReviews.find(r=>r.slug==='qoder'),0)
  const matched = match({ query:'Qoder CN' },qoder)
  assert.deepEqual(matched,['cn','cn-cli'])
  const selected = selectEditions(qoder, matched)
  assert.deepEqual(selected.editions.map(e=>e.id),matched)
  assert(!selected.editions.some(e=>e.region==='global'))
  assert.equal(selectEditions(qoder,[]),qoder)
  assert.equal(costFor(selectEditions({ ...card, cost:'Free' },['ide']),1,true),'Pro')
})
test('选择 2 至 4 项，达到上限时仍可替换任意项', () => {
  assert.deepEqual([0,1,2,3,4,5].map(canCompare),[false,false,true,true,true,false])
  const four = ['a','b','c','d']
  assert.deepEqual(togglePick(four,'e'),four)
  assert.deepEqual(togglePick(togglePick(four,'a'),'e'),['b','c','d','e'])
})
