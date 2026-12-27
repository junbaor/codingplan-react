/**
 * [INPUT]: 依赖 Node 测试、agent-compare、agent-evidence、双语样本与多端资料
 * [OUTPUT]: 校验检索、版本条件、官网来源、逐项引用和双语目录投影
 * [POS]: scripts 的 Agent 交互回归测试，随 test:seo 执行
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { coreReviews } from '../src/data/agent-core.ts'
import { checkEvidence } from './agent-evidence.mjs'
import { workbenchReviews } from '../src/data/agent-workbenches.ts'
import { filterCards, costFor, selectEditions, canCompare, featureNames, featureSections, featureSignature, initialFilters, matchingEditions, sections, toCard, togglePick } from '../src/data/agent-compare.ts'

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

test('官方引用检查拒绝错误维护方、跨产品错引和无依据的问答及功能', () => {
  const pi = coreReviews.find(r => r.slug === 'pi')
  assert.doesNotThrow(() => checkEvidence(pi))
  for (const change of [
    a => { a.sources[0][1] = 'https://github.com/another-repo/pi' },
    a => { a.sources[0][1] = 'https://pi.dev.invalid/page' },
    a => { a.evidence.pricing = a.evidence.alternative },
    a => { a.faqs[0].refs = [] },
    a => { a.faqs[0].refs = [0] },
    a => { a.editions[0].featureRefs.mcp = [999] },
    a => { delete a.editions[0].featureRefs.skills },
    a => { delete a.editions[0].features.mcp },
    a => { a.tasks[0].refs = [1, 1] },
    a => { a.sources.push(['Unused', 'https://pi.dev/unused']) },
  ]) {
    const invalid = structuredClone(pi)
    change(invalid)
    assert.throws(() => checkEvidence(invalid),assert.AssertionError)
  }
})

test('产品名优先于拼接词，CLI 启动网页不代表 CLI 有该网页功能', () => {
  for (const lang of [0,1]) {
    const cards = [...coreReviews,...workbenchReviews].map(a=>toCard(a,lang))
    const search = query => filterCards(cards,{...initialFilters,query})
    assert.deepEqual(search('Pi Desktop').map(a=>a.slug),['pi-desktop'])
    assert.deepEqual(search('Pi').map(a=>a.slug),['pi'])
    assert.deepEqual(search('通义灵码')[0].editions.map(e=>e.region),['cn','cn'])
    const dsh = cards.find(c=>c.slug==='deepseek-harness')
    assert.deepEqual(match({query:'DSH CLI'},dsh),['cli'])
    assert.deepEqual(match({query:'dsh web'},dsh),['web'])
    assert.deepEqual(match({surface:'cli',features:['mcp']},dsh),[])
    for(const plan of ['kimi','minimax','zhipu','opencode-go']) {
      assert.deepEqual(match({plan}, cards.find(c=>c.slug==='oh-my-pi')),['cli'])
    }
  }
})
