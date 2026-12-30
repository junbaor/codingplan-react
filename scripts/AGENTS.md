# scripts/
> L2 | 父级: /AGENTS.md

## 成员清单
agent-evidence.mjs: 核查产品维护方、官方仓库路径、逐字段出处及版本能力引用完整性
check-agents.mjs: 核对 37 项覆盖、双语正文与逐项引用、FAQ 结构化来源、评测页头产品名与概览入口、悬浮目录章节范围、版本锚点、列表与重定向
sync-agent-og.mjs: 按评测数据同步 Agent 双语分享图规格
check-content.ts: 全站内容与架构自动化硬门禁，校验推广参数、中英过期促销、文件行数、GEB L2/L3 同构、OG 图实存、站内 URL 断链、英文客服邮箱免边缘重写、hreflang 去重/双向对称/HTML-sitemap 一致、sitemap 同源与反抄袭注入
check-content.test.mjs: Node 内置测试运行器，验证 SEO 门禁及语言映射序列化回归
agent-compare.test.mjs: Agent 版本筛选、选择上限、差异、双语摘要与引用边界回归
pvuv-crawler.test.mjs: PVUV 爬虫匹配、页面范围、上报字段和异常放行回归
generate-og.ts: 读取 src/data/og-cards.json 使用 sharp 批量生成 111 张 1200x630 高频页面专属 OG 图至 public/og/
indexnow-submit.ts: Node.js IndexNow 提交入口，支持 key 初始化、验证文件生成、sitemap 批量提交与 dry-run
inject-anti-piracy.ts: postbuild 脚本，遍历 .next/server 所有 HTML 文件在 DOCTYPE 后注入"抄我网页，替我挡灾"首行注释

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
