# CodingPlan Next.js

`codingplan.org` 的现代化重写版本。项目保留原站公开路由和核心内容，将重复 HTML 拆为类型化数据与共享 React 组件，便于后续整体 UI 重构。

## 技术栈

- React 19 + TypeScript 7
- Next.js 16 App Router
- Tailwind CSS 4

页面默认使用 React Server Components。首页和通过 `generateStaticParams` 枚举的套餐详情页在构建时生成静态 HTML，title、meta、正文和 JSON-LD 都直接存在于响应中；客户端 JavaScript 用于主题、统计、咨询弹窗、反抄袭提示、Agent 筛选与比较和版本章节语言切换。该结构也保留了后续接入 ISR、CMS 与服务端 API 的能力。

## 命令

```bash
npm install
npm run dev
npm run typecheck
npm run test:seo
npm run build
npm run start
```

生产部署使用标准 Next.js 构建产物 `.next/`。旧版 `/index.html`、`/en/index.html` 和 `/plans/*.html` 会永久重定向到规范 URL。

## PVUV 爬虫上报

根目录 `proxy.ts` 按 [PVUV 爬虫同步文档](https://api.pvuv.ai/docs/crawler-sync.md) 处理爬虫的 GET 和 HEAD 页面请求，保留中英文模型页末尾的版本号。后台请求只发送 User-Agent、路径、可用的客户端 IP 和时间戳，移除查询参数，超时为 3 秒。原有浏览器统计独立运行。

在 Vercel Production 设置 `PVUV_SITE=mE5WcLFK` 和服务端密钥 `PVUV_INGEST_TOKEN`，重新部署后生效。任一变量缺失时跳过上报。请勿使用 `NEXT_PUBLIC_` 前缀或将令牌写入仓库。`npm run test:seo` 使用模拟接口，不会写入真实统计。

## Agent 评测与对比

中文 `/agents`、英文 `/en/agents` 共用 34 个可比较主题。同一产品的官方多端放在同一页，独立分支和第三方客户端分开评测。其他既有指南保留原网址。详情可用 `/agents/qoder#cn` 定位版本，对比可以从 `/agents#compare=claude-code,codex` 打开。片段不会进入站点地图。

- 在 `src/data/agent-{core,coding,workspaces,workbenches}.ts` 维护事实、双语说明与来源。先核对一手材料，引用按当前产品来源列表从 1 开始计数。日期是资料核验日，实测需另记环境与结果。详见 [34 款 Agent 双语核对记录](docs/agent-source-audit-2026-12-27.md)。
- 每条产品概述、价格、模型、限制、替代建议、版本说明、功能、场景和 FAQ 都要引用对应的官方原文。逐功能维护 `featureRefs`，与 `features` 键一一对应。新发布方或官方仓库先核实归属，再维护 `scripts/agent-evidence.mjs`。检查程序不替代对原文含义的人工核对。
- 同一条版本记录中的功能、套餐、地区和客户端共同生效。遗漏能力表示待核实。存在条件限制时补充 `condition` 标识和两种语言的限制说明。只有明确适用的版本才填写套餐。浏览器只接收本语言比较摘要。
- 新主题同步核对 `agent-catalog.ts`、`AgentMark.tsx`、`scripts/check-agents.mjs`、`scripts/sync-agent-og.mjs` 和 `public/llms.txt`，再运行 `npm run og -- --agents`。全站分享图运行 `npm run og`。
- `npm run test:seo` 覆盖筛选与 SEO 回归。`npm run build` 生成静态内容并验证全站链接、语言映射、目录与详情、引用、旧跳转和 OG 规格。已有产物可运行 `npm run check:build` 复查。

## 内容维护

- 首页平台、套餐摘要和 FAQ：`src/data/home.ts`
- 平台详情内容：`src/data/plans.ts`、`plans-extra.ts` 和 `plans-en.ts`
- JSON-LD 生成规则：`src/data/seo.ts`
- Next.js Metadata 转换：`src/data/metadata.ts`
- 页面视觉组件：`src/components/`
- 主题与设计 token：`src/styles/global.css`
- 从原站迁移的运维文档（分析后端方案、代码审查记录、Gist 推广内容）：`docs/`

更新套餐时优先修改数据文件，不要在组件中复制业务文案。
