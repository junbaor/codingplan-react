/**
 * [INPUT]: 依赖 AgentHub、JsonLd 与 agentsHub 集合页数据
 * [OUTPUT]: 对外提供静态生成的 /agents 智能体集合列表页及完整 Metadata
 * [POS]: app/(zh)/agents 的集合根，与 [slug] 智能体页构成「hub + 详情」标准结构
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { Metadata } from 'next'
import { AgentHub } from '@/src/components/AgentPages'
import { JsonLd } from '@/src/components/JsonLd'
import { buildMetadata } from '@/src/data/metadata'
import { agentsHub } from '@/src/data/hubs'

export const metadata: Metadata = buildMetadata(agentsHub.seo)

export default function ToolsHub() {
  return (
    <>
      <JsonLd data={agentsHub.seo.jsonLd} />
      <AgentHub page={agentsHub} />
    </>
  )
}
