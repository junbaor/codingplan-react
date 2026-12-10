# data/
> L2 | 父级: /src/AGENTS.md

## 成员清单
home.ts: 中文 9 平台与英文 6 平台首页数据（2026-12 最新旗舰与价格）、SEO 标题与描述、推广参数与 sponsored 标记、FAQ 与 JSON-LD
metadata.ts: 将 SeoData 转换为 Next.js Metadata（含 og:image 大卡与 twitter summary_large_image），并提供全站 Metadata/Viewport
plans.ts: 九个中文平台详情数据、推广参数、套餐、模型、区块、FAQ、slug 与 getPlan 查询器（definePlan 注入 zh 侧 hreflang）
plans-en.ts: 六个英文平台详情数据（Claude/GLM/MiniMax/Kimi/Qwen/OpenCode Go），共用 PlanPage 模板（definePlan 注入 en 侧 hreflang）
models-latest.ts: 8 款 2026 Q4 最新旗舰模型评测页数据（GLM-5.4/MiniMax-M4/Kimi-K3.1-Pro/Qwen4-Max/MiMo-V2.6-Pro/GPT-6.2/Claude-Fable-5.2/Gemini-4-Neon）
models.ts: 9 款既有模型刷新数据并聚合 models-latest.ts，统一导出 17 款 modelSlugs、modelsBySlug 与 getModel
agents-new.ts: 6 款新增 AI 编程智能体专题页数据（Google Antigravity/TRAE/Qoder/WorkBuddy/GitHub Copilot/Kilo Code）
agents.ts: 6 款既有智能体刷新数据（含 Cursor X Subscription 改版与 Roo Code 停服迁移）并聚合 agents-new.ts，统一导出 12 款 agentSlugs、agentsBySlug 与 getAgent
compares.ts: 双语对比文章数据（glm-vs-kimi / claude-vs-glm），挂载于 /blogs 与 /en/blogs
guides.ts: Claude Code × 国产 Coding Plan 配置教程文章数据（GLM/Kimi/火山方舟，挂载于 /blogs）
questions.ts: 问题型长文数据（是什么/最便宜/哪个好，挂载于 /blogs）
blogs.ts: 博客集合索引（blogSlugs/blogsBySlug 与英文索引），归一管理 /blogs 命名空间
hubs.ts: 4 个集合首页数据（/blogs、/agents 12 款详情+8 款新锐速查+国产工具直链、/models 17 款模型、/en/blogs）
deals.ts: /deals 邀请码与优惠汇总页数据，聚合 2026-12 有效首购/年付/闲时/模型折扣并提示过期促销
changelog.ts: /changelog 变更记录页数据，按月倒序覆盖 2026 年 12 月至 2 月官方事件时间线
leaderboard.ts: /leaderboard 性价比榜单页数据（九平台入门价排行 + 分项冠军），服务端直出全量表格
content-page.ts: defineContentPage 装配器，为内容页统一装配 Article/Breadcrumb/FAQ JSON-LD
content-links.ts: 详情页→模型/Agent/教程/对比矩阵的相关内链关系（getRelatedLinks 按 slug 与 locale）
plan-alternates.ts: zh↔en 跨语言等效套餐 slug 映射与 hreflang alternates 构造器
site-version.ts: DATA_UPDATED_AT（2026-12-10）全站数据更新日期常量与 siteUrl，贯通 JSON-LD/lastmod/页脚时间戳
topic-deepseek-hermes.ts: DeepSeek Hermes 框架中文介绍页数据，由 /deepseek-hermes 路由消费
topic-deepseek-hermes-en.ts: DeepSeek Hermes 框架英文介绍页数据，由 /en/deepseek-hermes 路由消费
seo.ts: WebSite/Organization/Article、WebPage、ItemList、Product/Service、Breadcrumb、FAQ 与内容页 JSON-LD 构造器

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
