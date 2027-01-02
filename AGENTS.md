# codingplan-react - AI 编程套餐、模型与 Agent 对比站
Next.js 16.2.12 + React 19.2.8 + TypeScript 7.0.2 + Tailwind CSS 4.3.3

<directory>
app/ - Next.js App Router、静态页面、Metadata 与爬虫入口（2 路由组: (zh), (en)，141 个站点 URL）
src/ - 共享组件、类型化业务数据和全局样式（3 子目录: components, data, styles）
scripts/ - IndexNow 索引提交、OG 图生成、反抄袭构建注入与全站内容/架构门禁脚本
public/ - Bing/搜狗验证、llms.txt、OG 图、工具静态页与企业微信二维码
docs/ - 内容更新 SOP、SEO 调研、代码审查与核对记录
</directory>

<config>
package.json - Next.js 依赖、开发、类型检查、OG 图生成、内容门禁、SEO 回归测试、生产构建与 IndexNow 命令
package-lock.json - npm 依赖锁文件
next.config.ts - Next.js 严格模式、TypeScript 7 CLI、响应头与旧 URL 301 重定向
proxy.ts - Next.js 服务端按路径和 User-Agent 筛选爬虫请求，后台上报 PVUV.ai
next-env.d.ts - Next.js 自动生成的框架与类型化路由声明
postcss.config.mjs - Tailwind CSS 4 PostCSS 编译配置
tsconfig.json - TypeScript 严格编译配置与路径别名
vercel.json - Vercel 构建命令覆盖，执行 npm run build 触发 postbuild 注入
README.md - 开发命令、App Router 架构与内容维护入口
</config>

## 架构现状

- 全站页面采用 Server Components，首页、套餐、模型、Agent 与博客路由在构建期静态生成。
- 业务数据集中存放于 `src/data/`，驱动页面内容、JSON-LD、`/sitemap.xml` 与 `DATA_UPDATED_AT`（当前：`2026-12-27`）。
- 浏览器交互包括主题、统计、咨询、反抄袭控制台声明、Agent 列表比较与评测章节语言切换。
- 套餐路由覆盖 12 个中文页（`/plans/[slug]`）与 7 个英文页（`/en/plans/[slug]`）；模型路由覆盖 17 款中文页（`/models/[slug]`）与 8 款英文页（`/en/models/[slug]`）；智能体路由覆盖 38 个中文页（`/agents/[slug]`）与 36 个英文页（`/en/agents/[slug]`）。
- 双语对应页面通过 `plan-alternates.ts` 与 `content-page.ts` 自动注入 **57 对**双向 `zh-CN ↔ en` `hreflang`（覆盖首页、套餐、模型、Agent、博客、`/deals` 与 `/leaderboard`），并在 `SiteChrome` 顶部提供同路径中英文切换。
- 社交分享图由 `src/data/og-cards.json` 驱动（Agent 规格由 `scripts/sync-agent-og.mjs` 同步），经 `npm run og` 批量渲染 **111 张** 1200×630 专属 PNG 至 `public/og/`，自动注入 `og:image`、`twitter:image` 与 `Article`/`Product` JSON-LD。
- `npm run build` 串联 `next build` → `inject-anti-piracy.ts` → `check-content.ts --postbuild` → Agent 页面与分享卡检查，自动校验推广参数、过期促销、文件行数、GEB L2/L3 同构、OG 图实存、站内 URL 断链与 `hreflang` 去重、对称及 HTML/sitemap 一致。
- 主题由语义色 token 与 `data-theme` 驱动；高频组件样式在 `global.css` 的 components 层集中定义，减少 HTML/RSC 的重复类名。

## Agent 专区（2026-12-27）

- `/agents` 与 `/en/agents` 对照 34 个双语产品主题，支持按版本筛选、选择 2–4 项和只看差异。另保留中文 4 页与英文 2 页既有指南。目录与详情在无脚本时仍可访问。
- 中英文 Agent 评测以维护方及产品官方资料为依据，功能、资费、限制、任务和 FAQ 皆带逐项引用。`scripts/agent-evidence.mjs` 校验发布方与引用范围，`scripts/check-agents.mjs` 核对静态 HTML 和 JSON-LD。详见 `docs/agent-source-audit-2026-12-27.md`。
- `src/data/agent-catalog.ts` 汇总四组评测，`agent-compare.ts` 负责同版匹配和差异计算，`agent-pages.ts` 生成本地化 SEO 与关联数据。新增主题同步核对 `scripts/check-agents.mjs`、分享图与 `public/llms.txt`。

## 套餐与模型数据快照（2026-12-11，GLM-5.3-Flash 活动期限于 12 月 27 日复核）

- **智谱 GLM（国内/Z.ai）**：连续包月 ¥118/¥538/¥1,078（包季 8 折 ¥94.4 起，包年 7 折 ¥82.6 起；国际 $18/$80/$168 包年 7 折 $12.6 起）；主力 **GLM-5.4**（Loop Transformer，系数 1.5× 用量）+ GLM-5.3 + GLM-5.3-Flash（至 2027/1/31 限时 5 折），非高峰 5 折，内置 4 类 MCP。
- **MiniMax M Plan（国内/国际）**：四档 **Go / Explore / Build / Scale**（国内 ¥49/¥119/¥469/¥1,299，国际 $22/$55/$132/$200，年付买 10 送 2）；搭载 **MiniMax M4**（仅扣周额度免 5h 限）与 M3.1 Flash（200+ TPS）；Scale 全模型免 5h 限；MiniMax Code 端内 23:00–09:00 闲时翻倍。
- **Kimi 新会员（国内/国际）**：国内 Go ¥49（不含编程）/ Plus ¥99 / Pro ¥199 / Max ¥699 / Ultra ¥1,399，国际 Plus $19 / Pro $39 / Max $99 / Ultra $199；搭载开源旗舰 **Kimi K3.1 Pro**（Pro 起 1M 与高速版），无周限额 + 永不过期加油包。
- **火山引擎方舟（Coding + Agent 独立双页）**：`/plans/volcengine`（Coding Plan ¥40/¥200，包季 9.7 折 / 包年 9.5 折）与 `/plans/volcengine-agent`（Agent Plan Small/Medium/Large/Max ¥40/¥200/¥500/¥1,000，AFP 计量 + 6 大 Harness，Small ¥9.9 / Medium ¥49.9 首两月 2.5 折至 2027/3/31）；覆盖 GLM-5.4 / K3.1 Pro（5 折）/ MiniMax M4 / DeepSeek-V4.1-Flash（3 折）/ Doubao-Seed-Evolving。
- **阿里云百炼 Token Plan**：四档月度 Credits（Lite ¥39 20K / Essential ¥79 45K / Standard ¥139 80K / Pro ¥312 200K）；新客 Lite/Essential 首月 5 折至 2027/1/1；主力 **Qwen4-Max** + **GLM-5.4** + DeepSeek-V4.1-Flash，夜间 Qwen3.8 4 折 / DeepSeek 5 折；团队版含 K3.1 Pro。
- **小米 MiMo Token Plan**：¥39/¥99/¥329/¥659（包年 88 折 ¥408 起，月 Credits 41–820 亿），全档无 5h/周限额，搭载 MIT 开源 **MiMo-V2.6-Pro / Flash**（Pro/Max 限时含 UltraSpeed），夜间 0.8×，含同价团队版。
- **腾讯云 Token Plan（独立页）**：`/plans/tencent-token-plan`（通用版 ¥39/¥99/¥299 起，Hy 版 ¥28 起，含混元 **Hy4 / Hy4 flash** + GLM-5.4 / K3.1 Pro / MiniMax M4 / DeepSeek-V4.1-Flash）；旧 `/plans/tencentcloud` 保留归档说明并指向新页。
- **OpenCode Go**：三档 **Go $10**（年付 $9）/ **Go Plus $40**（年付 $36）/ **Go Teams $20/人**；实时 37 款 API 模型 + 4 款超限免费兜底模型，认证兼容 8+ 主流 Agent。
- **Google Antigravity（中英独立双页）**：`/plans/antigravity` 与 `/en/plans/antigravity`（Free / AI Pro $19.99 / AI Ultra 5x & 20x，内置 Gemini 4 Neon/Carbon + Claude Fable 5.2 + GPT-6.2，无感 Agent Manager 工作流）。
- **其他海外前沿平台**：Anthropic **Claude Fable 5.2** / Opus 5.5 / Sonnet 5.5（Pro $20 / Max $100 +$100 API / Ultra $200 免 5h 限 +$200 API）；OpenAI **GPT-6.2 Astra & Sol**（Pro $100/$200/$500 用量翻倍 + 等额月 API Credits）；DeepSeek API 收敛为 `deepseek-flash` 与 `deepseek-v4-pro` 且服务端 Search/Fetch 免费。
- **双语模型与 Agent 专页矩阵**：中文模型 17 款，英文模型 8 款。Agent 详情中文 38 页、英文 36 页，其中 36 对互有语言切换。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
