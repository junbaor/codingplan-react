/**
 * [INPUT]: 依赖双语评测的同源章节、浏览器 hash 与语言切换链接属性
 * [OUTPUT]: AgentLanguageLink 保留当前评测版本及功能位置，直达链接在文档就绪后定位
 * [POS]: components 的 Agent 语言切换增强，首份 HTML 保留普通对等语言链接
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
'use client'

import { useEffect, useState, type ComponentProps } from 'react'

export function AgentLanguageLink({ href, ...props }: ComponentProps<'a'>) {
  const [section, setSection] = useState('')
  useEffect(() => {
    const current = () => document.getElementById(window.location.hash.slice(1))
    const remember = () => setSection(current()?.matches('[data-edition],[data-feature]') ? location.hash : '')
    remember()
    const target = current()
    if (target?.matches('[data-edition],[data-feature]') && window.scrollY === 0) {
      target.scrollIntoView({ behavior: 'instant' })
    }
    window.addEventListener('hashchange', remember)
    return () => window.removeEventListener('hashchange', remember)
  }, [href])
  return <a {...props} href={href + section} />
}
