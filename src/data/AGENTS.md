# data/
> L2 | 父级: /src/AGENTS.md

## 成员清单
home.ts: 中文 11 平台与英文 7 平台首页数据、SEO 标题与描述、推广参数与 sponsored 标记、FAQ 与 JSON-LD
alternate-languages.ts: hreflang 语言键唯一性校验与 Metadata/sitemap languages 序列化
metadata.ts: 将 SeoData 转换为 Next.js Metadata，结合 og-map 为高频路由注入专属 1200×630 og:image / twitter 大卡，并提供全站 Metadata/Viewport
og-cards.json: 111 个高频页面专属 OG 社交分享卡片数据清单（路径、主题色、标题、卖点与三联指标），与 generate-og.ts 单源共享
og-map.ts: 读取 og-cards.json 提供 ogImageForPath(pathname) 查询器，未命中时回落 /og/default.png
plans-extra.ts: 3 个独立中文平台详情页数据（Google Antigravity / 腾讯云 Token Plan / 火山方舟 Agent Plan），含推广参数与对比表
plans.ts: 9 个中文平台详情数据并聚合 plans-extra.ts，统一导出 12 个中文 slug、plansBySlug 与 getPlan 查询器
plans-en.ts: 7 个英文平台详情数据（Claude/GLM/MiniMax/Kimi/Qwen/OpenCode Go/Antigravity），共用 PlanPage 模板
models-latest.ts: 8 款 Q4 旗舰中文模型评测页数据（GLM-5.4/MiniMax-M4/Kimi-K3.1-Pro/Qwen4-Max/MiMo-V2.6-Pro/GPT-6.2/Claude-Fable-5.2/Gemini-4-Neon）
models.ts: 9 款中文模型数据并聚合 models-latest.ts，统一导出 17 款中文 modelSlugs、modelsBySlug 与 getModel
models-en.ts: 8 款旗舰英文模型评测页数据（enModelSlugs / enModelsBySlug / getEnModel），与中文同名模型双向 hreflang 对齐
agent-schema.ts: 定义 Agent 双语评测、版本和各项功能、费用、FAQ 等官方资料引用
agent-compare.ts: 双语对比指标，精确匹配品牌、版本别名，支持多套餐过滤与能力比较
agent-catalog.ts: 聚合双语产品目录与旧指南入口，提供产品标识和查询
agent-pages.ts: 将产品资料装配为双语评测、编号出处、结构化数据、相关链接与目录
agent-core.ts: Qoder、Pi、Muse Code 和 ZCode 的双语评测
agent-coding.ts: 编程与终端 Agent 的双语评测、功能和来源
agent-workbenches.ts: 多 Agent 工作台、第三方客户端和执行工具的双语评测
agent-workspaces.ts: 办公、研究和编辑器的双语评测
agents-new.ts: 中文 TRAE 和 Kilo Code 既有指南
agents.ts: 聚合中文评测和保留指南，提供 agentSlugs、agentsBySlug 与 getAgent
agents-en.ts: 聚合英文评测和保留指南，提供 enAgentSlugs、enAgentsBySlug 与 getEnAgent
compares.ts: 双语对比文章数据（glm-vs-kimi / claude-vs-glm），挂载于 /blogs 与 /en/blogs
guides.ts: Claude Code × 国产 Coding Plan 配置教程文章数据（GLM/Kimi/火山方舟，挂载于 /blogs）
questions.ts: 问题型长文数据（是什么/最便宜/哪个好，挂载于 /blogs）
blogs.ts: 博客集合索引（blogSlugs/blogsBySlug 与英文索引），归一管理 /blogs 与 /en/blogs 命名空间
hubs.ts: 双语 Agent 入口与推广链接、6 个集合首页数据（/blogs、/agents、/models、/en/blogs、/en/models、/en/agents）
deals.ts: /deals 中文邀请码与优惠汇总页数据，聚合有效首购/年付/闲时/模型折扣并标注过期促销避坑提醒
deals-en.ts: /en/deals 英文折扣与年付优惠汇总页数据，与中文 deals.ts 双向 hreflang 对称
changelog.ts: /changelog 变更记录页数据，按月倒序记录主流平台与旗舰模型官方价格/能力变更时间线
leaderboard.ts: /leaderboard 中文性价比榜单页数据（11 活跃平台入门价排行 + 分项冠军），服务端直出全量表格
leaderboard-en.ts: /en/leaderboard 英文性价比榜单页数据（国际主流平台入门价/限额/Q4 旗舰横评），与中文 leaderboard.ts 双向 hreflang 对称
content-page.ts: defineContentPage 装配器，统一装配 Article/Breadcrumb/FAQ JSON-LD 并自动推导双语 hub/deals/leaderboard/model/agent 的对称 hreflang
content-links.ts: 中英文详情页→模型/Agent/教程/对比矩阵的相关内链关系（getRelatedLinks 按 slug 与 locale）
plan-alternates.ts: 按 Agent 目录及其他页面映射生成双向语言链接
site-version.ts: DATA_UPDATED_AT（2026-12-27）全站数据更新日期常量与 siteUrl，贯通 JSON-LD/lastmod/页脚时间戳
topic-deepseek-hermes.ts: DeepSeek Hermes 框架中文介绍页数据，由 /deepseek-hermes 路由消费
topic-deepseek-hermes-en.ts: DeepSeek Hermes 框架英文介绍页数据，由 /en/deepseek-hermes 路由消费
seo.ts: 带可选来源的 FAQ 及 WebSite/Organization/Article、WebPage、ItemList、Product/Service（自动区分 USD/CNY 并注入专属 OG 图）、Breadcrumb、FAQ 与内容页 JSON-LD 构造器

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
