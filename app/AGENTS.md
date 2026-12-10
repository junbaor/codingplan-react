# app/
> L2 | 父级: /AGENTS.md

## 成员清单
(zh)/: zh-CN 根布局（WebSite/Organization JSON-LD 与自托管字体）、中文首页与全部中文静态路由：plans/[slug]（9 平台）、models（hub + 17 款模型 [slug]）、agents（hub + 12 款智能体 [slug]）、blogs（hub + 7 篇对比/教程/问答）、deals/leaderboard/changelog 单页 hub 与 /deepseek-hermes 专题页
(en)/: en 根布局（中国套餐订购提示 banner 与站点级 JSON-LD）、英文首页、6 个英文套餐详情路由、en/blogs（hub + claude-vs-glm）与 en/deepseek-hermes 英文专题页
robots.ts: Next.js MetadataRoute 爬虫策略，输出 `/robots.txt` 并显式放行主流 AI 爬虫
sitemap.ts: Next.js MetadataRoute 站点地图，lastmod 与 DATA_UPDATED_AT 同源，自动遍历各集合 slug 输出 63 个站点 URL

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
