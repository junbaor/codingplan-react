# app/
> L2 | 父级: /AGENTS.md

## 成员清单
(zh)/: zh-CN 根布局与全部中文静态路由：首页、plans/[slug]（12 平台）、models（hub + 17 款模型）、agents（hub + 12 款智能体）、blogs（hub + 7 篇）、deals/leaderboard/changelog 与 /deepseek-hermes
(en)/: en 根布局（公开客服邮箱局部 Cloudflare 免重写）与全部英文静态路由：英文首页、en/plans/[slug]（7 平台）、en/models（hub + 8 款模型）、en/agents（hub + 8 款智能体）、en/deals、en/leaderboard、en/blogs（hub + claude-vs-glm）与 en/deepseek-hermes
robots.ts: Next.js MetadataRoute 爬虫策略，输出 `/robots.txt` 并显式放行主流 AI 爬虫
sitemap.ts: Next.js MetadataRoute 站点地图，lastmod 与 DATA_UPDATED_AT 同源，输出 87 个站点 URL 及 29 对双向 alternates.languages（与专题页面共用语言映射）

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
