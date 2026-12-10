# codingplan-react - AI 编程套餐、模型与 Agent 对比站
Next.js 16.2.12 + React 19.2.8 + TypeScript 7.0.2 + Tailwind CSS 4.3.3

<directory>
app/ - Next.js App Router、静态页面、Metadata 与爬虫入口（2 路由组: (zh), (en)，63 个站点 URL）
src/ - 共享组件、类型化业务数据和全局样式（3 子目录: components, data, styles）
scripts/ - IndexNow 索引提交、OG 图生成与反抄袭构建注入脚本
public/ - Bing/搜狗验证、llms.txt、OG 图、工具静态页与企业微信二维码
docs/ - 内容更新 SOP、SEO 调研、代码审查与核对记录
</directory>

<config>
package.json - Next.js 依赖、开发、类型检查、生产构建与 IndexNow 命令
package-lock.json - npm 依赖锁文件
next.config.ts - Next.js 严格模式、TypeScript 7 CLI、响应头与旧 URL 301 重定向
next-env.d.ts - Next.js 自动生成的框架与类型化路由声明
postcss.config.mjs - Tailwind CSS 4 PostCSS 编译配置
tsconfig.json - TypeScript 严格编译配置与路径别名
vercel.json - Vercel 构建命令覆盖，执行 npm run build 触发 postbuild 注入
README.md - 开发命令、App Router 架构与内容维护入口
</config>

## 架构现状

- 全站页面采用 Server Components，首页、套餐、模型、Agent 与博客路由在构建期静态生成。
- 业务数据集中存放于 `src/data/`，驱动页面内容、JSON-LD、`/sitemap.xml` 与 `DATA_UPDATED_AT`（当前：`2026-12-10`）。
- 浏览器客户端岛仅限于 ThemeToggle、Analytics 与 ContactPopover。
- 模型路由 `/models/[slug]`（17 款）与智能体路由 `/agents/[slug]`（12 款）通过 `modelsBySlug` / `agentsBySlug` 统一分派。
- 主题由语义色 token 与 `data-theme` 驱动。

## 当前数据快照（2026-12-10 全站官方核实）

- **智谱 GLM（国内/Z.ai）**：连续包月 ¥118/¥538/¥1,078（包季 8 折 ¥94.4 起，包年 7 折 ¥82.6 起；国际 $18/$80/$168 包年 7 折 $12.6 起）；新旗舰 **GLM-5.4**（11/23，Loop Transformer，系数为 5.3 的 2/3 即 1.5× 用量）+ GLM-5.3 + GLM-5.3-Flash（11/24–12/24 限时 5 折），非高峰 5 折，4 类 MCP 内置。
- **MiniMax M Plan（国内/国际）**：四档 **Go / Explore / Build / Scale**（国内 ¥49/¥119/¥469/¥1,299，国际 $22/$55/$132/$200，年付买 10 送 2）；搭载 **MiniMax M4**（12/03，仅扣周额度免 5h 限）与 M3.1 Flash（200+ TPS）；Scale 全模型免 5h 限；MiniMax Code 端内 23:00–09:00 闲时翻倍。
- **Kimi 新会员（国内/国际）**：国内 Go ¥49（不含编程）/ Plus ¥99 / Pro ¥199 / Max ¥699 / Ultra ¥1,399，国际 Plus $19 / Pro $39 / Max $99 / Ultra $199；搭载开源旗舰 **Kimi K3.1 Pro**（Pro 起 1M 与高速版），取消周限额 + 永不过期加油包；旧版 K3 将于 12/18 下线。
- **火山引擎方舟（Coding + Agent 双线）**：Coding Plan 恢复 ¥40/¥200（包季 9.7 折 / 包年 9.5 折）；升级版 **Agent Plan**（Small/Medium/Large/Max ¥40/¥200/¥500/¥1,000，AFP 计量 + 6 大 Harness）享 Small ¥9.9 / Medium ¥49.9 首两月 2.5 折至 2027/3/31；在服模型覆盖 GLM-5.4 / K3.1 Pro（5 折）/ MiniMax M4（Agent Plan）/ DeepSeek-V4.1-Flash（3 折）/ Doubao-Seed-Evolving。
- **阿里云百炼 Token Plan**：11/09 全面降价扩容为四档月度 Credits（Lite ¥39 20K / Essential ¥79 45K / Standard ¥139 80K / Pro 从 ¥499 降至 ¥312 200K）；新客 Lite/Essential 首月 5 折至 2027/1/1；主力 **Qwen4-Max**（11/16 正式版）+ **GLM-5.4**（12/04）+ DeepSeek-V4.1-Flash，夜间 Qwen3.8 4 折 / DeepSeek 5 折；团队版 12/08 增 K3.1 Pro。
- **小米 MiMo Token Plan**：¥39/¥99/¥329/¥659（包年 88 折 ¥408 起，月 Credits 41–820 亿），全档无 5h/周限额，搭载 MIT 开源 **MiMo-V2.6-Pro / Flash**（Pro/Max 限时含 UltraSpeed），夜间 0.8×，新增同价团队版；V2.5 文本已于 10/21 下线。
- **OpenCode Go**：三档 **Go $10**（年付 $9）/ **Go Plus $40**（年付 $36）/ **Go Teams $20/人**；实时 37 款 API 模型（含 GLM-5.4 / MiniMax M4 / K3.1 Pro / Qwen4 Max / DeepSeek V4.1 / Step-5 / Hy4 / MiMo-V2.6）+ 4 款超限免费兜底模型，认证兼容 8+ 主流 Agent。
- **海外前沿平台**：Anthropic **Claude Fable 5.2**（11/09）/ Opus 5.5 / Sonnet 5.5 / Haiku 5.5，10/30 更名 Pro $20 / **Max $100**（+$100 API）/ **Ultra $200**（免 5h 限 + $200 API）；OpenAI **GPT-6.2 Astra & Sol**（11/17），10/29 起 Pro $100/$200/$500 用量翻倍 + 等额月 API Credits；Google **Gemini 4 Neon / Carbon / Hydrogen** 与 **Google Antigravity**（Free / Pro $19.99 / Ultra 5x & 20x）。
- **腾讯云与 DeepSeek**：腾讯云旧 Coding Plan 归档页已同步升级说明指向新版 **TokenHub Token Plan**（通用版 ¥39 起 / Hy 版 ¥28 起，含混元 **Hy4 / Hy4 flash**）；DeepSeek 官方 API 收敛为 `deepseek-flash`（V4.1-Flash-1017）与 `deepseek-v4-pro`，11/18 取消服务端 Search/Fetch 按次收费。
- **模型与 Agent 专页矩阵**：`/models` 共 **17 款**（新增 `glm-5.4`、`minimax-m4`、`kimi-k3.1-pro`、`qwen4-max`、`mimo-v2.6-pro`、`gpt-6.2`、`claude-fable-5.2`、`gemini-4-neon` 8 款新旗舰）；`/agents` 共 **12 款**（新增 `antigravity`、`trae`、`qoder`、`workbuddy`、`github-copilot`、`kilo-code` 6 款，更新 Cursor 切 X Subscription 与 Roo Code 5/15 停服迁移）。

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
