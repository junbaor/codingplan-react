/**
 * [INPUT]: 依赖 AgentLanguageLink、ThemeToggle、lucide-react、site-version 与页面语言/导航/alternates 配置
 * [OUTPUT]: 提供带可选页面标识的 SiteHeader、SiteFooter、defaultHeaderLinks 与 alternateLanguageOf
 * [POS]: components 的全站导航层，被首页、套餐详情页与内容矩阵页复用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import { ArrowUpRight, Languages } from 'lucide-react'
import type { ReactNode } from 'react'
import { DATA_UPDATED_AT } from '../data/site-version'
import { AgentLanguageLink } from './AgentLanguageLink'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  locale: 'zh-CN' | 'en'
  pageIdentity?: ReactNode
  links?: Array<{ label: string; href: string }>
  language?: { label: string; href: string }
}

/** 根据页面 seo.alternates 自动解析对端语言切换入口（无对端页面时返回 undefined） */
export function alternateLanguageOf(
  locale: 'zh-CN' | 'en',
  alternates?: Array<{ lang: string; href: string }>,
): { label: string; href: string } | undefined {
  if (!alternates) return undefined
  const targetLang = locale === 'en' ? 'zh-CN' : 'en'
  const match = alternates.find((item) => item.lang === targetLang)
  if (!match) return undefined
  const href = match.href.startsWith('http') ? new URL(match.href).pathname : match.href
  return { label: locale === 'en' ? '中文' : 'EN', href }
}

/** 全站统一主导航：桌面四项入口，移动端保留 Agent 专区入口 */
export function defaultHeaderLinks(locale: 'zh-CN' | 'en'): Array<{ label: string; href: string }> {
  return locale === 'en'
    ? [
        { label: 'Agents', href: '/en/agents' },
        { label: 'Models', href: '/en/models' },
        { label: 'Blog', href: '/en/blogs' },
        { label: 'Deals', href: '/en/deals' },
      ]
    : [
        { label: 'Agent', href: '/agents' },
        { label: '模型', href: '/models' },
        { label: '博客', href: '/blogs' },
        { label: '优惠', href: '/deals' },
      ]
}

export function SiteHeader({ locale, links = [], language, pageIdentity }: HeaderProps) {
  const Switch = language?.href.includes('/agents/') ? AgentLanguageLink : 'a'
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-page/85 backdrop-blur-xl">
      <div className="page-shell flex h-16 items-center justify-between gap-1 sm:gap-4">
        <div className="flex min-w-0 flex-col items-start sm:flex-row sm:items-center sm:gap-4">
          <a href={locale === 'en' ? '/en' : '/'} className={`focus-ring font-mono font-bold tracking-tight text-brand-cyan ${pageIdentity ? 'text-xs leading-6 sm:text-base' : 'text-base'}`}>CodingPlan</a>
          {pageIdentity}
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <nav className="flex items-center gap-6" aria-label={locale === 'en' ? 'Primary navigation' : '主导航'}>
            {links.map((link) => <a key={link.href} className={`focus-ring min-h-11 items-center whitespace-nowrap text-sm text-ink-soft transition hover:text-ink ${link.href.endsWith('/agents') ? 'inline-flex' : 'hidden md:inline-flex'}`} href={link.href}>{link.label}</a>)}
          </nav>
          {language && (
            <Switch className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-xl px-2 sm:px-3 text-sm text-ink-soft transition hover:bg-surface hover:text-ink" href={language.href}>
              <Languages className="hidden sm:inline" size={17} aria-hidden="true" /><span>{language.label}</span>
            </Switch>
          )}
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </header>
  )
}

export function SiteFooter({ disclaimer, locale = 'zh-CN', children }: { disclaimer: string; locale?: 'zh-CN' | 'en'; children?: ReactNode }) {
  const kkcodeHref = locale === 'zh-CN' ? 'https://kkcode.app/zh' : 'https://kkcode.app'
  return (
    <footer className="border-t border-border py-10">
      <div className="page-shell text-center">
        <p className="mx-auto max-w-3xl text-sm text-ink-muted">{disclaimer}</p>
        {children}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-ink-soft">
          {locale === 'zh-CN' ? (
            <>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/blogs/what-is-coding-plan">Coding Plan 是什么</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/agents/claude-code">Claude Code 指南</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/leaderboard">性价比榜</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/changelog">变更记录</a>
            </>
          ) : (
            <>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/en/models">Models</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/en/agents">Agents</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/en/leaderboard">Leaderboard</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/en/deals">Deals</a>
              <a className="focus-ring inline-flex min-h-11 items-center hover:text-brand-cyan" href="/en/blogs/claude-vs-glm">Claude vs GLM</a>
            </>
          )}
          <a className="focus-ring inline-flex min-h-11 items-center gap-1 hover:text-brand-cyan" href={kkcodeHref} target="_blank" rel="noopener noreferrer">kkcode.app <ArrowUpRight size={14} /></a>
        </div>
        <p className="mt-3 font-mono text-xs text-ink-muted">
          {locale === 'en' ? 'Data updated on ' : '数据更新于 '}
          <time dateTime={DATA_UPDATED_AT}>{DATA_UPDATED_AT}</time>
          <span aria-hidden="true"> · © 2026 codingplan.org</span>
        </p>
      </div>
    </footer>
  )
}
