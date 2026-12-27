/**
 * [INPUT]: 依赖目录摘要、agent-compare 的品牌检索、多套餐筛选与差异函数、AgentMark 和 React 本地状态
 * [OUTPUT]: AgentDirectory，预渲染产品列表与 2 至 4 款逐项比较
 * [POS]: components 的 Agent 集合页交互边界，仅接收当前语言的摘要
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Columns3, Filter, Search, X } from 'lucide-react'
import type { Feature, Group, Surface } from '../data/agent-schema'
import {
  canCompare, costFor, selectEditions, editionPlans, featureNames, featureSections, groups, initialFilters, filterCards, plans, support,
  surfaces, togglePick, unique, valueFor, type Card, type Filters,
} from '../data/agent-compare'
import { AgentMark } from './AgentMark'

type Lang = 0 | 1
const primary: Feature[] = ['free','open','byok','local','mcp','skills','subagents','parallel']
const additional = (Object.keys(featureNames) as Feature[]).filter(k => !primary.includes(k))
const path = (i: Lang, slug: string) => (i ? '/en/agents/' : '/agents/') + slug
const entryNames = (a: Card, i: Lang) => unique(a.editions.flatMap(e => e.surfaces)).sort().map(k => surfaces[k][i]).join(' / ')

type Selection = Record<string, string[]>
function Compare({ products, i, back, scope }: { products: Card[]; i: Lang; back: () => void; scope: Selection }) {
  const [edition, setEdition] = useState<Record<string,string>>(() =>
    Object.fromEntries(products.map(c => {
      const ids = scope[c.slug] ?? []
      const subset = ids.length > 0 && ids.length < c.editions.length
      return [c.slug, subset ? (ids.length === 1 ? ids[0] : '*') : '']
    })),
  )
  const chosen = products.map(c => {
    const pick = edition[c.slug]
    return selectEditions(c, pick === '*' ? scope[c.slug] : [pick])
  })

  const [diff, setDiff] = useState(false)
  const focus = useRef<HTMLButtonElement>(null)
  useEffect(() => { focus.current?.focus({preventScroll:true}) }, [])
  const sections = featureSections(chosen, diff)
  const facts = [
    { title: i ? 'Where it runs' : '使用入口', values: chosen.map(c => entryNames(c, i)) },
    { title: i ? 'Cost or tier' : '费用或档位', values: chosen.map(c => costFor(c, i, !!edition[c.slug])) },
    { title: i ? 'Plan examples' : '已核实套餐示例', values: chosen.map(c => unique(c.editions.flatMap(editionPlans)).sort().map(k => plans[k]).join(' / ') || support.unknown[i]) },
  ]
  const basics = facts.filter(r => !diff || new Set(r.values).size > 1)
  const total = (onlyDiff: boolean) => featureSections(chosen, onlyDiff).reduce((n,s) => n+s.keys.length,0)
  const hidden = diff ? total(false) - total(true) + facts.length - basics.length : 0

  return <div className={`ag-compare ag-count-${chosen.length}`}>
    <div className="ag-row ag-compare-nav">
      <button type="button" className="ag-btn" ref={focus} onClick={back}><ArrowLeft size={16}/>{i ? 'Edit selection' : '返回修改'}</button>
      <h1>{i ? 'Compare agents' : '逐项对比'}</h1>
      <label className="ag-toggle"><input type="checkbox" checked={diff} onChange={e => setDiff(e.target.checked)} />{i ? 'Differences only' : '只看差异'}</label>
    </div>
    <p className="ag-hint">{i ? 'Choose a version label to read its requirements. Unverified means we could not confirm support.' : '点击版本名查看适用条件和出处。「待核实」表示尚未找到充分依据。'}</p>
    {diff && <p className="ag-hint" role="status">{i ? hidden+' identical rows hidden. Client and plan differences are retained.' : '已隐藏 '+hidden+' 项相同指标，保留客户端与套餐条件的差别。'}</p>}
    <div className="ag-matrix" style={{gridTemplateColumns:`minmax(120px, .7fr) repeat(${chosen.length}, minmax(0, 1fr))`}}>
      <div className="ag-line ag-pinned">
        <div className="ag-axis">{i ? 'Product' : '产品'}</div>
        {products.map(a=><div className="ag-col" key={a.slug}>
          <a href={path(i,a.slug)+(edition[a.slug] && edition[a.slug] !== '*' ? '#'+edition[a.slug] : '')}><AgentMark slug={a.slug}/>{a.name}</a>
          {a.editions.length>1 && <select aria-label={a.name+(i?' edition':' 版本')} value={edition[a.slug]} onChange={e=>setEdition({...edition,[a.slug]:e.target.value})}>
            <option value="">{i?'All versions':'全部版本'}</option>
            {scope[a.slug]?.length > 1 && scope[a.slug].length < a.editions.length &&
              <option value="*">{i?'Matching versions':'符合筛选的版本'} ({scope[a.slug].length})</option>}
            {a.editions.map(e=><option key={e.id} value={e.id}>{e.label}</option>)}
          </select>}
        </div>)}
      </div>
      {basics.map(r=><div className="ag-line" key={r.title}><div className="ag-axis">{r.title}</div>{r.values.map((v,j)=><div key={chosen[j].slug}><span className="ag-repeat">{chosen[j].name}</span>{v}</div>)}</div>)}
      {sections.map(s => <section key={s.title[0]}>
        <h2>{s.title[i]}</h2>
        {s.keys.map(key => <div className="ag-line" key={key}>
          <div className="ag-axis">{featureNames[key][i]}</div>
          {chosen.map(c => {
            const valid = c.editions.filter(e=>valueFor(e,key) !== 'unknown')
            return <div key={c.slug}>
              <span className="ag-repeat">{c.name}</span>
              {valid.length ? valid.map(e=><a className="ag-fact" key={e.id} href={path(i,c.slug)+'#feature-'+e.id+'-'+key}>
                <b data-status={valueFor(e,key)}>{support[valueFor(e,key)][i]}</b>
                <span>{e.label}{e.tier && ' · '+e.tier}</span>
              </a>) : <span className="ag-unverified">{support.unknown[i]}</span>}
            </div>
          })}
        </div>)}
      </section>)}
    </div>
    {!sections.length && !basics.length && <p role="status" className="ag-empty">{i ? 'No differences found. Turn off the filter to see all features.' : '当前资料没有显示差异。关闭「只看差异」即可查看全部指标。'}</p>}
  </div>
}

export function AgentDirectory({ items, i }: { items: Card[]; i: Lang }) {
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [more,setMore] = useState(false)
  const [scope,setScope] = useState<Selection>({})
  const [picks,setPicks] = useState<string[]>([])
  const [compare,setCompare] = useState(false)
  const [ready,setReady] = useState(false)
  const start = useRef<HTMLButtonElement>(null)
  const listScroll = useRef(0)
  const update = (patch: Partial<Filters>) => setFilters(current => ({ ...current, ...patch }))
  const chosen = picks.flatMap(slug=>items.filter(c=>c.slug===slug))
  const results = filterCards(items, filters)
  const planKeys = unique(items.flatMap(a=>a.editions.flatMap(editionPlans)))
  const hasFilter = !!(filters.group || filters.query || filters.surface || filters.plan || filters.region || filters.features.length)
  const choose = (slug:string) => {
    // Save the matched editions when picked, even if the next product needs different filters.
    if (!picks.includes(slug)) {
      const hit = results.find(c=>c.slug===slug)
      if (hit) setScope(prev => ({ ...prev, [slug]: hit.editions.map(e=>e.id) }))
    }
    setPicks(prev=>togglePick(prev,slug))
  }
  useEffect(()=>{
    setReady(true)
    const params = new URLSearchParams(location.hash.slice(1))
    const slugs = unique((params.get('compare') ?? '').split(',').filter(s=>items.some(c=>c.slug===s))).slice(0,4)
    if (slugs.length) {
      setPicks(slugs)
      setCompare(canCompare(slugs.length))
    }
  }, [items])
  function returnToList(){
    if (location.hash.startsWith('#compare=')) history.replaceState(history.state,'',location.pathname+location.search)
    setCompare(false)
    requestAnimationFrame(()=>{
      window.scrollTo({ top: listScroll.current, behavior:'instant' })
      start.current?.focus({ preventScroll:true })
    })
  }
  if (compare) return <div className="page-shell ag-directory"><Compare products={chosen} scope={scope} i={i} back={returnToList}/></div>

  const featureButton = (key: Feature) => {
    const active=filters.features.includes(key)
    return <button key={key} type="button" aria-pressed={active} className="ag-chip" onClick={()=>update({features:active?filters.features.filter(f=>f!==key):[...filters.features,key]})}>
      {active && <Check size={14}/>} {featureNames[key][i]}
    </button>
  }
  return <div className="page-shell ag-directory">
    <header className="ag-intro">
      <div>
        <h1>{i ? 'Compare AI agents' : 'AI Agent 对比'}</h1>
        <p>{i ? 'Pick two to four agents to compare features, costs and access.' : '勾选 2 至 4 款，比较功能、费用与使用限制。'}</p>
      </div>
      <label className="ag-search" hidden={!ready}>
        <Search size={18} aria-hidden="true" />
        <input type="search" placeholder={i ? 'Search by name, alias or maker' : '搜索名称、别名或开发者'} aria-label={i ? 'Search agents' : '搜索 Agent'} value={filters.query} onChange={e=>update({query:e.target.value})} />
      </label>
    </header>
    <div hidden={!ready}>
      <div className="ag-tabs" role="group" aria-label={i ? 'Use cases' : '使用场景'}>
        {(['',...Object.keys(groups)] as (Group|'')[]).map(g=><button key={g} type="button" aria-pressed={filters.group===g} onClick={()=>update({group:g})}>
          {g ? groups[g][i] : (i ? 'All' : '全部')} <span>{g ? items.filter(a=>a.groups.includes(g)).length : items.length}</span>
        </button>)}
      </div>
      <div className="ag-controls">
        <select aria-label={i?'Client':'客户端'} value={filters.surface} onChange={e=>update({surface:e.target.value as Surface|''})}>
          <option value="">{i?'All clients':'全部客户端'}</option>
          {Object.entries(surfaces).map(([k,v])=><option value={k} key={k}>{v[i]}</option>)}
        </select>
        {primary.map(featureButton)}
        <button type="button" className="ag-more" aria-expanded={more} onClick={()=>setMore(!more)}>
          <Filter size={14}/>{i?'More filters':'更多筛选'}{!more && (filters.plan || filters.region || filters.features.some(f=>additional.includes(f))) ? ' •' : ''}
        </button>
      </div>
      {more && <div className="ag-controls ag-extra">
        <select aria-label={i?'Plan':'套餐'} value={filters.plan} onChange={e=>update({plan:e.target.value})}>
          <option value="">{i?'All plans':'全部套餐'}</option>
          {planKeys.map(k=><option value={k} key={k}>{plans[k]}</option>)}
        </select>
        <select aria-label={i?'Edition':'地区版本'} value={filters.region} onChange={e=>update({region:e.target.value as Filters['region']})}>
          <option value="">{i?'All regions':'全部地区'}</option>
          <option value="cn">{i?'China edition':'国内版'}</option>
          <option value="global">{i?'Global edition':'国际版'}</option>
        </select>
        {additional.filter(k=>items.some(a=>a.editions.some(e=>e.features[k]==='yes'||e.features[k]==='limited'))).map(featureButton)}
        <p className="ag-hint">{i?'Filters use confirmed access on the same edition, including conditional support. A free client may incur model fees.':'仅匹配同一版本已确认的能力，含有条件支持。免费入口仍可能产生模型费用。'}</p>
      </div>}
    </div>
    <div className="ag-row ag-results">
      <span role="status">{i ? `${results.length} agents` : `共 ${results.length} 款`}</span>
      {hasFilter && <button className="ag-link" type="button" onClick={()=>setFilters(initialFilters)}>{i?'Clear filters':'清空筛选'}</button>}
      <span className="ag-caption">{i ? 'Select a name to read the review' : '点击产品名称查看评测'}</span>
    </div>
    <div className="ag-table">
      <div className="ag-product ag-head" aria-hidden="true">
        <span>{i?'Agent':'产品'}</span><span>{i?'Best for':'适用场景'}</span><span>{i?'Clients':'客户端'}</span><span>{i?'Cost':'费用方式'}</span>
      </div>
      {results.map(c=>{
        const active = picks.includes(c.slug)
        const narrowed = c.editions.length < (items.find(a=>a.slug===c.slug)?.editions.length ?? 0)
        const url = path(i,c.slug)
        return <div className="ag-product" key={c.slug} data-selected={active}>
          <div className="ag-product-name">
            {ready && <label className="ag-check">
              <input type="checkbox" disabled={!active && picks.length>=4} checked={active} onChange={()=>choose(c.slug)} aria-label={(i?'Compare ':'对比 ')+c.name} />
            </label>}
            <a href={url}><AgentMark slug={c.slug}/><span>{c.name}<small>{c.maker}</small></span></a>
          </div>
          <div className="ag-use"><a href={url+'#overview'}>{c.headline}</a></div>
          <div className="ag-access">{narrowed ? c.editions.map(e=><a href={url+'#'+e.id} key={e.id}>{e.label}</a>) : entryNames(c,i)}</div>
          <div className="ag-cost"><a href={url+(narrowed && c.editions.length===1 && c.editions[0].tier ? '#'+c.editions[0].id : '#costs')}>{costFor(c, i, narrowed)}</a></div>
          <a className="ag-arrow" href={url} aria-label={c.name+(i?' review':' 评测')}><ChevronRight size={18}/></a>
        </div>
      })}
      {!results.length && <div className="ag-empty">{i?'No match. Try clearing a filter or using a shorter name.':'未找到匹配的产品，试试减少条件或缩短搜索词。'}</div>}
    </div>
    {chosen.length>0 && <div className="ag-tray">
      <span className="ag-row" role="status"><Columns3 size={18}/>{picks.length}/4 {picks.length===4 && (i?'Limit reached':'已达上限')}</span>
      <div className="ag-selected">
        {chosen.map(c=><button type="button" key={c.slug} aria-label={(i?'Remove ':'移除 ')+c.name} onClick={()=>choose(c.slug)}>{c.name}<X size={14}/></button>)}
      </div>
      <button type="button" ref={start} className="ag-btn ag-action" disabled={!canCompare(picks.length)} onClick={()=>{
        listScroll.current=window.scrollY
        history.replaceState(history.state,'',location.pathname+location.search+'#compare='+picks.join(','))
        setCompare(true)
        window.scrollTo({top:0,behavior:'instant'})
        window.gtag?.('event','agent_compare',{agents:picks.join(','),count:picks.length})
      }}>{picks.length<2 ? (i?'Pick one more':'再选一款') : (i?'Compare':'对比所选')}<ArrowRight size={16}/></button>
    </div>}
  </div>
}
