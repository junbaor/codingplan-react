/**
 * [INPUT]: 依赖类型化来源链接与页面核验编号
 * [OUTPUT]: SourceLinks，可直达一手资料的编号引用
 * [POS]: components 的评测事实和 FAQ 共用的服务端引用标记
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { SourceLink } from '../types'

export function SourceLinks({ sources }: { sources: SourceLink[] }) {
  return <span className="ag-refs">{sources.map(({ index, label, url }) =>
    <a key={index} data-source={index} href={url} title={label} aria-label={index + '. ' + label}
      rel="noopener noreferrer" target="_blank">[{index}]</a>
  )}</span>
}
