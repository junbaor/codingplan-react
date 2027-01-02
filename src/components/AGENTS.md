# components/
> L2 | 父级: /src/AGENTS.md

共享导航、FAQ、首页、套餐与内容模板使用 `global.css` 的紧凑组件类，减少静态 HTML/RSC 的重复样式数据。

## 成员清单
SourceLinks.tsx: 渲染可直达一手原文的编号引用，供 Agent 评测和 FAQ 共用
AgentDirectory.tsx: 中英文 Agent 精确产品检索、版本与多套餐筛选、勾选与差异比较交互，首屏预渲染全部可比较产品
AgentPages.tsx: 用 ArticlePage 组装目录与品牌详情，固定页头显示产品全名并可返回概览，同一阅读区容纳悬浮导航、逐项官方依据与 FAQ
AgentLanguageLink.tsx: 中英文详情切换时保留版本和功能锚点
AgentMark.tsx: 品牌缩写和系列色标记，载入 Agent 专区样式
Analytics.tsx: Next.js 客户端岛，保持原站 GA4 事件名、参数 Key、CTA 选择器与平台域名映射
AntiPiracy.tsx: 客户端岛，浏览器控制台醒目输出"抄我网页，替我挡灾"反抄袭声明
AntiPiracyComment.tsx: 服务端组件，在中英文根布局 head 以不可执行的 text/plain 数据块输出反抄袭与 AI Agent 警示 HTML 注释
ArticlePage.tsx: 支持 pageIdentity 页头标识、Agent 正文插槽和 inlineFaq 的内容矩阵共享模板（中英文 models/agents/blogs/deals/leaderboard/changelog），渲染面包屑、hero、多态内容块、FAQ、相关链接与对等语言切换入口
ContactPopover.tsx: 客户端岛，桌面 hover 悬浮、移动端点击切换，显示企业微信二维码面板
FaqList.tsx: 带可选官方出处的原生 details/summary FAQ 渲染（问题为 h3，answer 支持 [text](url) 链接语法渲染为可点击外链），与 JSON-LD 共用数据
HomePage.tsx: 服务端首页编排，保持原站中英文 H 标题顺序、对比表整行锚点跳转、Coding Plan 详情内链锚文本（zh/en）、推广外链 sponsored rel、推广事件与 ContactPopover 挂载（中文导航含优惠入口）
JsonLd.tsx: 安全序列化 Schema.org 数据的服务端结构化数据组件
PlanPage.tsx: 中英文共享详情模板，为相应工具提供同语言评测链接，按数据顺序恢复原站 H 层级、locale 文案、强烈推荐标记、详情 CTA 统计选择器、可见面包屑、双语切换入口与相关内容内链
DshHermesIntroPage.tsx: DeepSeek Hermes 框架介绍页中英文共享编排器（按 seo.locale 切换导航/文案/插件库外链语言版本，zh→zh/plugin、en→/plugins，含语言切换入口）
SiteChrome.tsx: 全站 Header/Footer、可选 pageIdentity 页头标识、Agent 章节语言切换、中英文对称四项导航与移动端 Agent 入口（含 Deals）与页脚 hub/榜单入口、数据更新日期（<time>），以及基于 alternates 推导同路径双语切换的 alternateLanguageOf 辅助器
SiteScripts.tsx: 主题、GA4 与 Clarity 的 Next.js Script 调度，以及中英文根布局 head 共用的 PVUV 延迟加载脚本
ThemeToggle.tsx: auto/dark/light 三态主题控制与持久化

[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
