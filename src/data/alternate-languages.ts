/**
 * [INPUT]: 依赖页面的 SEO alternates 数组
 * [OUTPUT]: 验证语言键唯一性，再安全投影为 Next Metadata / sitemap languages 对象
 * [POS]: data 的 SEO 序列化公共门禁
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
export function alternateLanguages(alternates: Array<{ lang: string; href: string }> | undefined, context: string) {
  if (!alternates) return undefined
  const seen = new Set<string>()
  for (const { lang } of alternates) {
    const key = lang.trim().toLowerCase()
    if (seen.has(key)) throw new Error(`[hreflang] ${context} 重复语言: ${lang}`)
    seen.add(key)
  }
  return Object.fromEntries(alternates.map(({ lang, href }) => [lang, href]))
}
