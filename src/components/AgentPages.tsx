/**
 * [INPUT]: 依赖 agent-catalog、agent-compare、agent-pages、hubs、ArticlePage、AgentDirectory、AgentMark、SourceLinks 与 FaqList
 * [OUTPUT]: AgentHub 与 AgentArticle 静态页面主体，固定页头标识当前产品，章节导航覆盖正文与 FAQ
 * [POS]: components 的中英文 Agent 页面编排层，列表仅向交互组件提供本地化摘要
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { ArrowUpRight, BookOpen, Check, Columns3, FileText, Info } from 'lucide-react'
import type { ContentPageData } from '../types'
import type { AgentReview, Feature } from '../data/agent-schema'
import { extraGuides, reviewBySlug, reviews } from '../data/agent-catalog'
import { agentOffers } from '../data/hubs'
import { sourceLinks } from '../data/agent-pages'
import { SourceLinks } from './SourceLinks'
import { editionPlans, featureNames, groups, plans, sections, support, surfaces, toCard } from '../data/agent-compare'
import { ArticlePage } from './ArticlePage'
import { AgentDirectory } from './AgentDirectory'
import { AgentMark } from './AgentMark'
import { FaqList } from './FaqList'

export function AgentHub({ page }: { page: ContentPageData }) {
  const i = page.seo.locale === 'en' ? 1 : 0
  const base = i ? '/en/agents' : '/agents'
  return <ArticlePage page={page}>
    <AgentDirectory items={reviews.map(a => toCard(a,i))} i={i}/>
    <aside className="page-shell ag-guides">
      <h2>{i ? 'More guides' : '更多工具指南'}</h2>
      <div className="ag-row">
        {extraGuides.filter(g=>!i || g.en).map(g=>
          <a className="ag-btn" href={base+'/'+g.slug} key={g.slug}>{g.name}{g.slug==='roo-code' && ' · 迁移归档'}<BookOpen size={15}/></a>
        )}
      </div>
      {!i && <details>
        <summary>更多工具速查</summary>
        <p>
          <a className="ag-link" href="https://docs.devin.ai/desktop/changelog">Devin Desktop（原 Windsurf）</a>提供桌面开发环境。
          <a className="ag-link" href="https://docs.factory.ai/cli/getting-started/quickstart">Factory Droid</a> 和
          <a className="ag-link" href="https://commandcode.ai/docs/quickstart">Command Code</a> 提供终端工具。需要通过消息渠道与助手沟通时，可查看
          <a className="ag-link" href="https://hermes-agent.nousresearch.com/">Hermes Agent</a> 的接入说明。
        </p>
      </details>}
      {!i && <div className="ag-row ag-hint">推广链接
        {Object.entries(agentOffers).map(([slug,url])=><a className="ag-link" key={slug} href={url} rel="sponsored noopener noreferrer" target="_blank">{reviewBySlug.get(slug)?.name ?? 'TRAE'} <ArrowUpRight size={13}/></a>)}
      </div>}
    </aside>
  </ArticlePage>
}

function References({ ids, agent }: { ids: number[]; agent: AgentReview }) {
  return <SourceLinks sources={sourceLinks(agent, ids)} />
}

function Review({ agent: a, page }: { agent: AgentReview; page: ContentPageData }) {
  const i = page.seo.locale === 'en' ? 1 : 0
  const base = i ? '/en/agents' : '/agents'
  const alternative = reviewBySlug.get(a.alternative.slug)!
  const jump = [
    ['versions',i?'Versions':'各端差异'], ['capabilities',i?'Features':'功能清单'],
    ['use-cases',i?'Workflows':'使用场景'], ['costs',i?'Models & cost':'模型与费用'],
    ['alternatives',i?'Alternatives':'替代选择'], ['sources',i?'Sources':'资料来源'], ['faq',i?'FAQ':'常见问题'],
  ]
  const aliases = a.aliases.filter(name=>name.toLowerCase()!==a.name.toLowerCase()).slice(0,3)
  const capability = (key: Feature) => a.editions.some(e=> e.features[key] !== undefined)
  return <article className="ag-article page-shell">
    <header className="ag-hero" id="overview">
      <div className="ag-identity"><AgentMark slug={a.slug}/><div>
        <div className="ag-maker">{a.maker} <span> / </span> {a.groups.map(g=>groups[g][i]).join(' · ')}</div>
        <h1>{a.name}{i ? ' review' : ' 评测'}</h1>
      </div></div>
      <p className="ag-summary" data-evidence="overview">{a.summary[i]} <References ids={a.evidence.overview} agent={a}/></p>
      <div className="ag-row">
        <a className="ag-btn ag-action" href={base+'#compare='+a.slug+','+alternative.slug}><Columns3 size={17}/>{i?'Compare with ':'对比 '}{alternative.name}</a>
        <a className="ag-btn" href={a.sources[0][1]} rel="noopener noreferrer" target="_blank">{i?'Official resource':'官方资料'}<ArrowUpRight size={16}/></a>
        <a className="ag-checked" href="#sources"><FileText size={14}/>{i?'Document review':'资料核验'} <time dateTime={a.date}>{a.date}</time></a>
      </div>
    </header>
    <div className="ag-reader">
      <nav aria-label={i?'On this page':'评测目录'}>{jump.map(([id,label])=><a href={'#'+id} key={id}>{label}</a>)}</nav>
      <div className="ag-body">
        <section id="versions">
          <h2>{i?'Which version fits?':'版本与使用条件'}</h2>
          {aliases.length>0 && <p className="ag-hint">{i ? 'Related names and commands · ' : '相关名称与命令 · '}{aliases.join(' / ')}</p>}
          <div className="ag-limit" data-evidence="caveat"><Info size={18}/><p>{a.caveat[i]} <References ids={a.evidence.caveat} agent={a}/></p></div>
          {a.editions.map(e=><div key={e.id} id={e.id} className="ag-version" data-edition="">
            <h3>{e.label[i]} <References ids={e.refs} agent={a}/></h3>
            <small>{[e.region && (e.region==='cn'?(i?'China':'国内版'):(i?'International':'国际版')), e.tier?.[i],e.surfaces.map(s=>surfaces[s][i]).join(' / '), ...editionPlans(e).map(key=>plans[key])].filter(Boolean).join(' · ')}</small>
            <p>{e.note[i]}</p>
          </div>)}
        </section>
        <section id="capabilities">
          <h2>{i?'Feature coverage':'功能清单'}</h2>
          <p className="ag-hint">{i?'Select a version to see its limits or a number to open the original source. Unlisted features remain unverified.':'点击版本查看适用条件，点击编号直达官方原文。未列出的能力待核实。'}</p>
          {sections.filter(s=>s.keys.some(capability)).map(s=><div className="ag-abilities" key={s.title[0]}>
            <h3>{s.title[i]}</h3>
            <dl>{s.keys.filter(capability).map(k=><div key={k}>
              <dt>{featureNames[k][i]}</dt>
              <dd>{a.editions.map(e=>{
                const status=e.features[k]
                if (!status) return null
                const refs = e.featureRefs[k]
                if (!refs?.length) throw new Error(a.slug + '#' + e.id + ' 缺少功能依据 ' + k)
                return <span key={e.id} id={'feature-'+e.id+'-'+k} data-feature={e.id + '.' + k}>
                  <a href={'#'+e.id}>
                    <b data-status={status}>{status==='yes' && <Check size={13}/>}{support[status][i]}</b>{e.label[i]}
                  </a>{' '}
                  <References ids={refs} agent={a}/>
                </span>
              })}</dd>
            </div>)}</dl>
          </div>)}
        </section>
        <section id="use-cases">
          <h2>{i?'Practical workflows':'典型任务怎么做'}</h2>
          {a.tasks.map(t=><div key={t.title[0]} className="ag-task">
            <h3>{t.title[i]} <References ids={t.refs} agent={a}/></h3><p>{t.body[i]}</p>
          </div>)}
        </section>
        <section id="costs">
          <h2>{i?'Model access and costs':'模型接入与费用'}</h2>
          <h3>{a.cost[i]}</h3><p data-evidence="pricing">{a.pricing[i]} <References ids={a.evidence.pricing} agent={a}/></p>
          <h3>{i?'Choosing a provider':'如何选择模型和服务商'}</h3><p data-evidence="models">{a.models[i]} <References ids={a.evidence.models} agent={a}/></p>
          <a className="ag-link" href="#sources">{i?'Check the documentation':'查阅原始资料'}</a>
        </section>
        <section id="alternatives">
          <h2>{i?'When to choose ':'何时考虑 '}{alternative.name}{i?'':'？'}</h2>
          <p data-evidence="alternative">{a.alternative.why[i]} <References ids={a.evidence.alternative} agent={a}/></p>
          <div className="ag-row"><a className="ag-btn" href={base+'#compare='+a.slug+','+alternative.slug}><Columns3 size={16}/>{a.name} vs {alternative.name}</a>
          <a className="ag-link" href={base}>{i?'All agents':'查看全部 Agent'}</a></div>
        </section>
        <section id="sources">
          <h2>{i?'Sources and method':'资料来源与评测方法'}</h2>
          <p className="ag-hint">{i?'Checked on '+a.date+' against official documentation and project repositories. Use cases and recommendations are editorial judgments based on those sources. We have not tested this product hands-on.':'核验于 '+a.date+'。功能和限制来自官方资料。使用场景与选型建议是基于这些资料的编辑判断，尚未上机实测。'}</p>
          <ol>{a.sources.map(([name,url],j)=><li key={url} id={'source-'+(j+1)}>
            <a href={url} rel="noopener noreferrer" target="_blank">
              <span>{j+1}.</span><strong>{name}</strong><small>{new URL(url).hostname}</small><ArrowUpRight size={15}/>
            </a>
          </li>)}</ol>
        </section>
        <section id="faq">
          <h2>{i ? 'Frequently Asked Questions' : '常见问题'}</h2>
          <FaqList faqs={page.faqs} />
        </section>
      </div>
    </div>
  </article>
}

export function AgentArticle({ page }: { page: ContentPageData }) {
  const agent = reviewBySlug.get(page.slug)
  if (!agent) return <ArticlePage page={page} />
  const identity = (
    <a href="#overview" className="ag-current focus-ring" title={page.seo.locale === 'en' ? 'Back to overview' : '返回评测概览'}>
      <AgentMark slug={agent.slug} />
      <span data-agent-name="">{agent.name}</span>
    </a>
  )
  return (
    <ArticlePage page={page} inlineFaq pageIdentity={identity}>
      <Review agent={agent} page={page} />
    </ArticlePage>
  )
}
