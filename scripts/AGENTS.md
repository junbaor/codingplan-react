# scripts/
> L2 | 父级: /AGENTS.md

## 成员清单
check-content.ts: 全站内容与架构自动化硬门禁，校验推广参数、过期促销、文件行数、GEB L2/L3 同构、0 断链、hreflang 双向对称、sitemap 同源与反抄袭注入
generate-og.ts: 使用 sharp 生成 public/og/default.png（1200x630）默认分享图
indexnow-submit.ts: Node.js IndexNow 提交入口，支持 key 初始化、验证文件生成、sitemap 批量提交与 dry-run
inject-anti-piracy.ts: postbuild 脚本，遍历 .next/server 所有 HTML 文件在 DOCTYPE 后注入"抄我网页，替我挡灾"首行注释

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
