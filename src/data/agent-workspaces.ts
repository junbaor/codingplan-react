/**
 * [INPUT]: 依赖 agent-schema 的 AgentReview 契约与各产品官方说明、定价和代码仓库
 * [OUTPUT]: workspaceReviews，桌面工作台、编辑器与科研工具的中英文评测及分端证据
 * [POS]: data 的 Agent 评测分组，供双语列表、比较与详情页复用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { AgentReview } from './agent-schema'

export const workspaceReviews: AgentReview[] = [
  {
    slug: 'cherry-studio', name: 'Cherry Studio', maker: 'CherryHQ', aliases: ['CherryStudio', 'Cherry Studio Work'],
    groups: ['office', 'research'], date: '2026-12-27',
    headline: ['让 Agent 查指定资料库，按固定格式交付文件', 'Turn a selected knowledge base into a repeatable document workflow'],
    summary: [
      'Cherry Studio 适合经常从产品手册、表格和会议材料整理报告的人。把资料库、写作规范和输出目录分别交给工作区 Agent，就可以逐次更换输入文件，保留检索范围和交付格式。',
      'Cherry Studio suits people who repeatedly build reports from manuals, spreadsheets and meeting notes. Bind reference material and a writing guide to a Work agent, then change the input files each time without rebuilding the workflow.',
    ],
    cost: ['个人版免费，可自带模型', 'Free personal workspace · BYOK'],
    pricing: ['免费版可配置自己的密钥或本地模型，云服务商按用量收费。Cherry Flash 另售模型额度，多个内含模型共享额度。', 'The free app accepts your keys or local models. Cloud providers bill separately. The optional Cherry Flash plan shares one allowance across its included models.'],
    models: ['桌面端可接 OpenAI、Anthropic、Gemini、自定义兼容服务，或通过 Ollama、LM Studio 使用本地模型。执行任务时需确认模型支持工具调用。', 'Desktop supports OpenAI, Anthropic, Gemini, compatible services and local models via Ollama or LM Studio. Check tool calling support before assigning an action.'],
    caveat: ['普通聊天助手保存角色设定。需要读写目录、拆分任务或定时执行时，进入「工作」并检查工具权限。', 'Chat assistants save role presets. Open Work and check permissions for directory access, delegated tasks or scheduled runs.'],
    editions: [
      {
        id: 'desktop', label: ['桌面端 · 工作区', 'Desktop · Work'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', approval: 'yes', mcp: 'yes', skills: 'yes', memory: 'yes', subagents: 'yes', schedule: 'yes', background: 'yes', edit: 'yes', shell: 'yes', sessions: 'yes', files: 'yes', browser: 'yes', knowledge: 'yes', workflow: 'yes', search: 'yes', export: 'yes' },
        note: ['支持 Windows、macOS 和 Linux。知识库需要显式绑定，外部 MCP 服务须先启动。可先用计划模式审阅步骤，再逐项批准写入。', 'Available on Windows, macOS and Linux. Attach each knowledge base and start the relevant MCP server. Plan mode lets you inspect the steps before allowing writes.'], refs: [1, 2, 3, 4],
      },
      {
        id: 'mobile', label: ['移动端 · 标准模式', 'Mobile · Standard mode'], condition: 'standard-mode-tool-model', surfaces: ['mobile'],
        features: { files: 'limited', mcp: 'limited', skills: 'limited', approval: 'limited' },
        note: ['iOS 和 Android 端需选标准模式及支持工具的文本模型。精简模式保留文字与图片理解，停用应用工具、技能和插件。', 'On iOS and Android, select Standard with a tool-capable text model. Minimal keeps text and image understanding but disables app tools, skills and plugins.'], refs: [3, 5],
      },
    ],
    tasks: [
      { title: ['用新旧两版手册核对差异', 'Compare two revisions of a manual'], body: ['为两版手册各建一个知识库，只绑定这两个库。要求 Agent 按条款列出变更、原文位置和仍待确认的内容，减少旧版资料混进结论的机会。', 'Create a knowledge base for each revision and attach only those two. Ask for a change list with the section in each edition and a separate list of unresolved differences.'], refs: [2, 3] },
      { title: ['把零散附件整理成周报', 'Build a weekly report from attachments'], body: ['把表格和会议记录放入工作目录，使用文件转 Markdown 工具提取内容，把周报栏目和缺失值处理方式保存成技能。先抽查数字，再让 Agent 写出新文件。', 'Put spreadsheets and minutes in a working folder. Extract their text with File to Markdown and save the required headings and missing-value rules as a skill. Check a sample of the figures before writing a fresh report.'], refs: [1, 2] },
      { title: ['把定时整理与对外发送分开', 'Separate scheduled preparation from delivery'], body: ['先手动运行一次，检查右侧面板里的子任务和生成文件。确认结果后再设定时任务，单独决定是否接入消息渠道或授予外部写入权限。', 'Run once by hand and inspect subtasks and generated files in the side panel. Schedule future runs after reviewing the result. Decide separately whether to connect a messaging channel or allow external writes.'], refs: [1, 2] },
    ],
    faqs: [
      { q: ['为什么建好知识库后 Agent 仍然查不到？', 'Why can’t my agent find an existing knowledge base?'], a: ['检查该 Agent 的知识库绑定。没有选择任何库时，知识检索工具不会加载，选择多个库时检索范围限于所选资料。', 'Check the agent’s bindings. Knowledge tools load only after you select a base, and retrieval stays within the selected bases.'] },
      { q: ['扫描版 PDF 能直接转成可检索文字吗？', 'Can File to Markdown read a scanned PDF?'], a: ['文件转 Markdown 不含扫描件 OCR。先用文字识别或文档处理功能生成可读文本，再交给 Agent 提取和核对。', 'File to Markdown does not run OCR on scans. Extract text through OCR or document processing before asking the agent to compare the contents.'] },
    ],
    alternative: { slug: 'workbuddy', why: ['若主要交付物在腾讯文档和办公协作工具中，优先比较 WorkBuddy 的连接器与文件交付方式。', 'If your team works in Tencent Docs, compare WorkBuddy’s connectors and how it delivers files into that workflow.'] },
    sources: [
      ['Cherry Studio · Work / Agents', 'https://www.cherryai.com/docs/en/advanced-basic/agent/'],
      ['Cherry Studio · Tools, knowledge bases, skills and MCP', 'https://www.cherryai.com/docs/en/advanced-basic/agent-workspace/tools-knowledge-skills-mcp/'],
      ['CherryHQ · Desktop application', 'https://github.com/CherryHQ/cherry-studio'],
      ['Cherry Studio · Pricing', 'https://cherryai.com/subscription'],
      ['Cherry Studio Mobile · Agents and tools', 'https://cherryai.com/docs/en/mobile/agents-and-tools/'],
    ],
  },
  {
    slug: 'claude-science', name: 'Claude Science', maker: 'Anthropic', aliases: ['Claude for Science', 'Claude Science Plugin'],
    groups: ['research'], date: '2026-12-27',
    headline: ['从文献查询追到论文图表的生成代码', 'Trace a research figure back to its analysis code'],
    summary: [
      'Claude Science 把科学数据库查询、代码执行和制图放进 Claude 的研究任务中。对需要反复修订论文图表的人，最有用的是拿到图的同时能复查生成它的代码，还能把分析交给团队继续处理。',
      'Claude Science connects literature searches, analysis code and figures within Claude. A researcher revising a paper can inspect the code behind a chart and, on an eligible team plan, hand the analysis to a colleague.',
    ],
    cost: ['随 Claude 付费计划开放', 'Included in eligible paid plans'],
    pricing: ['测试版随 Pro、Max、Ultra、Team 和 Enterprise 分批开放。组织用户需由所有者启用，连接自有计算资源还要检查管理员设置。', 'Beta access is rolling out to Pro, Max, Ultra, Team and Enterprise. An organization owner must enable it, and admins may need to allow external compute connections.'],
    models: ['Science 插件沿用订阅内的 Claude 模型。代码可在本地、托管环境或自有集群运行。自定义模型端点和第三方编程套餐的接入能力待核实。', 'The Science plugin uses the Claude models in your plan. Code can run locally, in a hosted environment or on your cluster. Support for custom model endpoints and third-party coding plans is unverified.'],
    caveat: ['独立应用已进入迁移期。个人及 Team 的旧入口于 2026 年 12 月 16 日结束服务，Enterprise 的过渡期到 2027 年 1 月 8 日。历史项目需手动迁移。', 'Standalone access ended on December 16, 2026 for individual and Team plans. The Enterprise transition runs until January 8, 2027. Existing projects require manual migration.'],
    editions: [
      {
        id: 'plugin', label: ['Claude Science 插件', 'Claude Science plugin'], condition: 'organization-approval', surfaces: ['web', 'desktop'], tier: ['付费计划 · 测试版', 'Paid plans · Beta'],
        features: { free: 'no', files: 'yes', search: 'yes', citations: 'yes', skills: 'yes', workflow: 'yes', analysis: 'yes', remote: 'limited', background: 'yes', share: 'limited' },
        note: ['网页和 Claude 桌面应用均可添加。Team 和 Enterprise 支持与同事共享工作，计算集群连接需授权。', 'Available in Claude on the web and desktop. Sharing with colleagues is documented for Team and Enterprise. Cluster connections are subject to permissions.'], refs: [1, 2, 3, 4],
      },
      {
        id: 'mobile', label: ['Claude 移动端 · 查看进度', 'Claude mobile · Progress checks'], condition: 'monitor-only', surfaces: ['mobile'],
        features: { remote: 'limited' },
        note: ['完成设置后可在手机上查看长任务进度。移动端独立配置集群和完整制图能力待核实。', 'After setup, check long analyses on a phone. Full cluster setup and figure creation on mobile remain unverified.'], refs: [2],
      },
    ],
    tasks: [
      { title: ['为研究综述收集出处', 'Build a reading list for a review'], body: ['围绕同一研究问题查询科学数据库，把候选文献、研究对象和结论列在一起。后台审阅可标记缺乏依据的说法，准备引用前仍要回到原论文检查适用条件。', 'Search scientific databases around one research question. Group papers by scope and finding. The background reviewer can flag unsupported claims. Check the original text for context before citing a result.'], refs: [1, 4] },
      { title: ['复核一张准备投稿的图', 'Audit a chart before submission'], body: ['用同一份观测数据生成两个时段的对照图。打开生成代码核对时间范围、缺失值处理和坐标单位，修订时保留每次计算依据。', 'Plot observations for two time windows. Inspect the attached code for date filters, missing values and axis units. Keep the calculation record with each revision so a reviewer can retrace it.'], refs: [1, 2] },
      { title: ['跟踪长时间运行的分析', 'Follow a long analysis away from the lab'], body: ['在有权限的计算集群上运行分析，外出时从手机查看进度。交接给同事前一并说明使用的数据版本、远端资源和仍需复核的结果。', 'Run a long analysis on an authorized cluster and check progress on a phone. Include the dataset version, compute target and outstanding checks when sharing the work with a colleague.'], refs: [2] },
    ],
    faqs: [
      { q: ['Claude Science 现在从哪里打开？', 'Where do I open Claude Science now?'], a: ['使用符合条件的账号进入 claude.ai/science，按提示添加插件。团队成员看不到入口时，先确认组织已开放此功能。', 'Open claude.ai/science with an eligible account and add the plugin. If the entry is missing on a team account, check that the owner has enabled it.'] },
      { q: ['旧应用里的项目会自动出现在 Claude 中吗？', 'Will older projects appear in Claude automatically?'], a: ['旧资料保留在原电脑或服务器上。回到原设备，按官方迁移向导选择要复制的项目、对话和文件，之前连接的集群需重新设置。', 'Previous work remains on the original computer or server. Use the migration guide there to select projects, chats and files to copy. Reconnect any clusters separately.'] },
    ],
    alternative: { slug: 'cherry-studio', why: ['如果主要工作是查已有 PDF、整理内部资料，且希望自主选择本地模型，可比较 Cherry Studio 的知识库。', 'For an existing collection of PDFs and internal notes, compare Cherry Studio’s knowledge bases and local model options.'] },
    sources: [
      ['Anthropic · Get started with Claude Science', 'https://support.claude.com/en/articles/16563838-get-started-with-claude-science'],
      ['Anthropic · Sharing, analysis and migration', 'https://claude.com/resources/articles/claude-science-easier-to-use-and-share'],
      ['Anthropic · Claude Science access changes', 'https://claude.com/changelog/claude-science-moving-into-claude'],
      ['Anthropic · Claude Science features and provenance', 'https://claude.com/product/claude-science'],
    ],
  },
  {
    slug: 'workbuddy', name: 'WorkBuddy', maker: 'Tencent', aliases: ['腾讯 WorkBuddy', 'WorkBuddy 国内版', 'WorkBuddy China'],
    groups: ['office', 'code'], date: '2026-12-27', plan: 'tencent-token-plan',
    headline: ['把项目资料、表格分析和交付文档放在同一个工作台', 'Build deliverables from project files and spreadsheets in one workspace'],
    summary: [
      '腾讯 WorkBuddy 国内版适合拿到一批办公文件就要交付结果的人。授权本地目录后，可以并行处理表格和文档，结合项目资料库起草报告，也能切到代码开发场景读项目或制作应用。',
      'Tencent’s mainland China edition of WorkBuddy suits teams that start with a folder of files and need a finished deliverable. It can process spreadsheets and documents in parallel, consult a project library and open a coding task for a small app.',
    ],
    cost: ['体验版免费，连续包月 ¥70 起', 'Free tier · Auto-renewal from ¥70/mo'],
    pricing: ['国内个人体验版每月 500 基础积分。标准版单月 ¥99、连续包月 ¥70、连续包年 ¥672。WorkBuddy 与 WorkBuddy Code 同账号共享积分，限时加赠额度另计。', 'The free personal tier in China includes 500 base credits a month. Standard costs ¥99 for a single month, ¥70 on monthly renewal or ¥672 on annual renewal. WorkBuddy and WorkBuddy Code share credits on the same account. Promotional credits vary.'],
    models: ['可选内置模型或自定义 API。已有腾讯云 Token Plan 时按个人通用版或 Hy 版等实际套餐配置密钥，也可选择本机 Ollama。', 'Choose a built-in model or custom API. For Tencent Cloud Token Plan, match the provider preset to the actual plan, such as Personal General or Hy. A local Ollama server is another option.'],
    caveat: ['这里核对的是国内 WorkBuddy。办公任务可用的模型、积分和自动任务数量随档位变化，单独的 Code 客户端和海外版需分别核对。', 'This review covers WorkBuddy in mainland China. Model choice, credits and automation limits vary by tier. Check the separate Code client and international editions independently.'],
    editions: [
      {
        id: 'cn-desktop', label: ['国内个人版 · 桌面工作台', 'China · Personal desktop'], condition: 'tier-limits-single-repo', surfaces: ['desktop'], region: 'cn', plan: 'tencent-token-plan',
        features: { free: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', mcp: 'yes', skills: 'yes', parallel: 'yes', schedule: 'limited', files: 'yes', knowledge: 'yes', analysis: 'yes', export: 'yes', repo: 'yes', edit: 'yes', share: 'limited', git: 'yes', worktree: 'limited', isolation: 'limited', shell: 'yes', background: 'yes' },
        note: ['本地文件须授权目录，项目成员数和自动任务数受套餐限制。独立工作树只适用于单个 Git 仓库，创建任务时需手动开启。', 'Authorize the relevant folder. Project membership and scheduled task counts depend on the plan. Worktree isolation is opt-in at task creation and requires a single Git repository.'], refs: [1, 2, 3, 4, 5, 6],
      },
    ],
    tasks: [
      { title: ['从多份表格整理部门月报', 'Build a monthly report from multiple sheets'], body: ['给工作台一个只含本月数据的目录，先检查列名、日期和缺失项，再生成汇总表与演示文稿。用原表抽查合计值，防止多张表重复统计同一笔记录。', 'Point WorkBuddy at a folder for one month. Check headers, dates and gaps before requesting a summary sheet and slides. Reconcile totals against the originals to catch records repeated across exports.'], refs: [1, 2] },
      { title: ['让不同任务使用同一套项目资料', 'Keep parallel tasks aligned on project material'], body: ['将产品规范和会议纪要放进资料库，让一个任务整理客户问答，另一个检查待办事项。用相同的版本日期核对两份产出，重复的交付规范可以保存为技能。', 'Keep specifications and minutes in the project library. Have one task prepare customer questions and another extract actions. Check both against the same revision date and capture recurring delivery rules in a skill.'], refs: [1, 2] },
      { title: ['用已有 Token Plan 做内部小工具', 'Build a small internal tool with an existing Token Plan'], body: ['在模型设置中选与套餐一致的提供商，再进入代码开发场景读取项目。若模型能对话却不能改文件，先检查工具调用能力标记和工作目录授权。', 'Match the provider preset to your plan, then open the project in the coding scenario. If a model replies but cannot edit, check its tool-calling capability and the folder grant first.'], refs: [1, 3] },
      { title: ['隔离两个开发方案', 'Keep two implementations apart'], body: ['给每个新任务选定起始分支，打开「本次使用 Worktree」再发送。两个任务会使用不同目录。普通办公文件夹没有 Git 仓库时，界面不会出现这个开关。', 'Select a starting branch and enable Worktree before sending each task. The changes land in separate folders. A plain office folder without a Git repository does not offer this switch.'], refs: [5] },
    ],
    faqs: [
      { q: ['WorkBuddy 标准版 ¥70 和 ¥99 有什么区别？', 'Why does Standard show both ¥70 and ¥99?'], a: ['¥70 是连续包月价格，¥99 是只购买一个月。比较长期成本时还要把限时赠送积分与每月基础积分分开。', '¥70 is the monthly recurring price. A single month costs ¥99. Separate temporary credit bonuses from the recurring base allowance when budgeting.'] },
      { q: ['接入本地 Ollama 也要填密钥吗？', 'Does local Ollama require an API key?'], a: ['官方说明指向本机的模型可不填 API Key。第三方在线模型需要按服务商要求补全接口地址和凭据。', 'WorkBuddy documents an exception for local services such as Ollama. For a hosted model, enter the endpoint and credentials required by its provider.'] },
    ],
    alternative: { slug: 'cherry-studio', why: ['常在多种模型间对照同一份文档、希望分别管理知识库和技能时，可比较 Cherry Studio。', 'Compare Cherry Studio if you regularly check the same document across several models or need separate controls for knowledge sources and skills.'] },
    sources: [
      ['Tencent · WorkBuddy Overview', 'https://www.workbuddy.cn/docs/workbuddy/Overview'],
      ['Tencent · WorkBuddy Product Guide', 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Product-Guide'],
      ['Tencent · WorkBuddy Model Settings', 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model'],
      ['Tencent · WorkBuddy China Pricing', 'https://www.workbuddy.cn/docs/workbuddy/Pricing'],
      ['Tencent · Git and parallel tasks', 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task'],
      ['Tencent · WorkBuddy terminal and background commands', 'https://www.workbuddy.cn/docs/workbuddy/Changelog-5.4.0'],
    ],
  },
  {
    slug: 'openbot', name: 'OpenBot', maker: 'OpenBot Hub', aliases: ['openbot.run', 'openbot-hub/openbot', 'nightly-labs/openbot'], groups: ['manage', 'office'], date: '2026-12-27',
    headline: ['把任务分给多个 Agent，交接时保留工作目录', 'Delegate work across agents and keep the workspace intact'],
    summary: ['OpenBot 适合把一项长期工作拆给不同角色。每个 Agent 保留自己的指令、文件和会话，成员可以在共享频道指定负责人，模型额度用完后还能换服务商继续。', 'OpenBot gives each agent its own instructions, files and conversation. A shared channel lets a team name the owner of a task and pass work between specialists. Switching providers preserves the agent’s workspace.'],
    cost: ['非商业用途免费', 'Free for noncommercial use'],
    pricing: ['个人非商业使用可免费运行，模型由原订阅或 API 付费。代码采用 PolyForm Noncommercial 1.0.0 许可，商业用途须单独取得授权。托管服务另行洽谈。', 'Noncommercial use is free with your own subscriptions or API billing. The source uses PolyForm Noncommercial 1.0.0. Commercial use requires a separate license and managed hosting has separate terms.'],
    models: ['可以接 Codex、Claude Code、OpenCode 等现有工具，也能添加 ACP Agent、兼容 OpenAI 的接口、Ollama 或 LM Studio。', 'Connect existing tools such as Codex, Claude Code or OpenCode. Custom ACP agents, OpenAI-compatible APIs, Ollama and LM Studio are additional options.'],
    caveat: ['工作流里的人工确认只约束指定步骤。Agent 仍可能直接写文件、运行命令或操作浏览器。首次使用宜指定单独的工作目录并保留原件。', 'Workflow approval applies to the chosen step. Agents can still write files, run commands and operate the browser without asking each time. Start in a dedicated folder and retain the originals.'],
    editions: [
      { id: 'desktop', label: ['个人桌面端', 'Personal desktop'], condition: 'workflow-steps-noncommercial', surfaces: ['desktop'], tier: ['非商业用途', 'Noncommercial use'], features: { free: 'yes', open: 'limited', byok: 'yes', endpoint: 'yes', local: 'yes', approval: 'limited', mcp: 'limited', multi: 'yes', sessions: 'yes', share: 'yes', files: 'yes', edit: 'yes', shell: 'yes', browser: 'yes', schedule: 'yes', workflow: 'yes' }, note: ['支持 macOS、Windows 和 Linux。源码可查阅，商用受限。可作为 MCP 服务端对接其他应用。外部模型和插件按各自设置联网。', 'Runs on macOS, Windows and Linux. The source is available under a noncommercial license. An optional MCP server connects other apps. Model providers and plugins can use the network.'], refs: [1, 2] },
      { id: 'mobile', label: ['手机连接电脑', 'Mobile companion'], surfaces: ['mobile'], features: { remote: 'yes', sessions: 'yes' }, note: ['iOS 和 Android 可连接运行 OpenBot 的电脑，创建或调整 Agent，并跟进会话。任务文件保留在运行端。', 'Use iOS or Android to connect to a host, create or update agents and follow conversations. Work files remain on the host.'], refs: [1, 2] },
    ],
    tasks: [
      { title: ['分工整理一份研究简报', 'Coordinate a research brief'], body: ['在共享频道指定简报负责人，分派资料整理和图表制作，交付时要求每个角色附上文件与待确认项。遇到人员调整可以直接重新分派，保留讨论记录。', 'Name one owner in a shared channel. Delegate source collection and charts separately, with a file and open questions due from each role. Reassign a task without losing the discussion.'], refs: [1, 2] },
      { title: ['把周报审批放在发布之前', 'Require sign-off before publishing'], body: ['把每周触发、采集数据、起草和确认串成工作流。先检查汇总文件，再决定是否发布，避免把生成草稿等同于允许发送。', 'Connect a weekly trigger, data collection and drafting steps. Put approval immediately before delivery so a completed draft still waits for a human decision.'], refs: [1] },
      { title: ['额度耗尽后继续同一项任务', 'Resume after a quota limit'], body: ['设置备用模型并在切换记录出现后检查当前服务商。工作目录和会话会保留，仍需确认新模型能否使用原任务所需工具。', 'Configure a fallback and check the switch notice when a provider hits its limit. Files and conversation carry over. Recheck whether the replacement model can use the tools the job needs.'], refs: [1] },
    ],
    faqs: [
      { q: ['源码公开就可以给公司免费用吗？', 'Can my company use the published code for free?'], a: ['官方免费范围是非商业使用。商业使用要另取许可，即便运行在自己的电脑上也应先核对许可范围。', 'The free license covers noncommercial use. Commercial use requires a separate license even when you run the software on your own computer.'] },
      { q: ['会话保存在本机，是否代表完全离线？', 'Does local storage mean offline operation?'], a: ['会话和工作文件由主机保管。选择云模型会向服务商发出请求，联网插件和浏览器也会访问外部服务。', 'The host retains conversation and workspace data. Cloud models receive requests, and plugins and browser sessions can also contact external services.'] },
    ],
    alternative: { slug: 'cindy', why: ['任务以代码变更为主，且需要独立 Git 工作树和持续跟进合并请求时，可比较 Cindy。', 'Compare Cindy when isolated Git worktrees and follow-up on pull requests matter more than shared channel workflows.'] },
    sources: [['OpenBot · Features and license', 'https://openbot.run/'], ['OpenBot Hub · Application and integrations', 'https://github.com/openbot-hub/openbot']],
  },
  {
    slug: 'popagent', name: 'PopAgent', maker: 'Tutu Studio', aliases: ['PopAgent for Mac', 'Pop Agent', 'popagent.ai'], groups: ['manage', 'office'], date: '2026-12-27',
    headline: ['在 Mac 上随手提问，也能并行跟进多个代码任务', 'A pop-up Mac assistant with parallel coding sessions'],
    summary: ['PopAgent 把常驻屏幕角落的提问窗口、联网搜索和外部编程工具放到一起。偶尔查资料时可用内置 Agent，已有 Claude Code 或 Codex 配置时能直接选择对应工具，在原账号下继续工作。', 'PopAgent puts a small assistant within reach of any Mac app. Use its built-in agent for web research or switch to an installed coding tool such as Claude Code or Codex with its existing account.'],
    cost: ['免费单并发，可买断', 'One active session free'],
    pricing: ['七天试用后仍能免费使用，一次运行一个会话。付费授权允许多会话并行，按可用 Mac 数量分档，含一年功能更新，后续更新可选。模型调用费用另计。', 'After the seven-day trial, one active session remains free. A one-time license unlocks concurrent sessions, with tiers based on Mac count. A year of feature updates is included and renewals are optional. Inference costs extra.'],
    models: ['内置 Agent 可配置 API Key、Ollama 或支持的账号登录。外部 Claude Code、Codex、Pi 等各自读取账号与模型配置，也可添加自定义 ACP 工具。', 'Use a key, Ollama or a supported account with the built-in agent. External tools such as Claude Code, Codex and Pi use their own accounts and model settings. Custom ACP agents are supported.'],
    caveat: ['主应用面向 macOS 15 及以上版本。免费版能保留多个历史会话，同时执行多项任务需要试用期或付费许可。', 'The main app requires macOS 15 or later. Free users can retain many conversations. Running several at once requires the trial or a paid license.'],
    editions: [
      { id: 'mac-free', label: ['Mac 免费版', 'Mac Free'], surfaces: ['desktop'], tier: ['免费', 'Free'], features: { free: 'yes', parallel: 'no', sessions: 'yes', search: 'yes', byok: 'yes', local: 'yes', multi: 'yes' }, note: ['同一时刻只运行一个会话。搜索和会话历史可继续使用，云模型依原账号计费。', 'Run one session at a time. Search and stored conversations stay available. Your provider continues to bill for model use.'], refs: [1, 2] },
      { id: 'mac-license', label: ['Mac 买断版', 'Licensed Mac app'], condition: 'paid-or-trial', surfaces: ['desktop'], tier: ['买断或试用', 'License or trial'], features: { parallel: 'yes', sessions: 'yes', multi: 'yes', local: 'yes', byok: 'yes', mcp: 'yes', skills: 'yes', search: 'yes', schedule: 'yes', worktree: 'yes', git: 'yes', isolation: 'limited' }, note: ['多个运行中的会话可分别使用 Git 工作树，隔离范围是代码目录。接入外部工具时沿用其登录状态。', 'Concurrent sessions can use separate Git worktrees to isolate code changes. External tools keep their own sign-ins.'], refs: [1, 2] },
    ],
    tasks: [
      { title: ['在阅读文档时随手核对资料', 'Check a reference while reading'], body: ['从屏幕角落唤起内置 Agent，指定要核对的术语与文档版本，使用内置联网搜索查找原始出处。遇到过时的说明，回到发布页确认适用版本。', 'Open the corner panel, specify the term and document version, then use built-in search to locate a primary reference. Check the release page when an older answer conflicts with current docs.'], refs: [1] },
      { title: ['同时试两种实现', 'Try two implementations side by side'], body: ['为两个会话分配不同的 Git 工作树，给出相同验收条件，比较两份变更再选用。先确认并发授权，以免第二项任务只能等第一项完成。', 'Give two sessions distinct Git worktrees and the same acceptance criteria. Compare their changes before choosing one. Check concurrency access first to avoid waiting for the first task to finish.'], refs: [1, 2] },
      { title: ['把重复检索设为定时任务', 'Schedule a recurring lookup'], body: ['先手动验证检索提示词和输出格式，再建立自动任务。下次检查结果时，对照检索日期和来源链接，区分新变化与旧内容重复出现。', 'Verify the search prompt and output format manually before scheduling it. Compare dates and source links on the next run to distinguish new developments from repeat results.'], refs: [1] },
    ],
    faqs: [
      { q: ['买断 PopAgent 会送模型额度吗？', 'Does a license include model credits?'], a: ['授权用于客户端功能和更新。模型由原有订阅、服务商 API 或本地运行环境提供。', 'The purchase covers client features and updates. Your subscription, API provider or local runtime supplies the model.'] },
      { q: ['试用结束会丢失已建的会话吗？', 'Do trial conversations disappear?'], a: ['会话会保留，试用结束后免费版限制同时运行的数量。', 'The conversations remain available. The free tier limits how many can run at once.'] },
    ],
    alternative: { slug: 'alma', why: ['有 Windows 或 Linux 电脑也要接管终端会话时，可比较 Alma 的 herdr 连接能力。', 'Consider Alma’s herdr integration when you also need to follow agents on Windows or Linux.'] },
    sources: [['Tutu Studio · PopAgent for Mac', 'https://popagent.ai/'], ['PopAgent · Licensing and trial', 'https://popagent.ai/pricing/']],
  },
  {
    slug: 'alma', name: 'Alma', maker: 'yetone', aliases: ['Alma AI', 'Alma herdr GUI', 'alma.now'], groups: ['manage', 'office'], date: '2026-12-27',
    headline: ['把等待你确认的终端任务排到前面', 'Bring the terminal tasks that need your input to the top'],
    summary: ['Alma 把日常 AI 对话和 herdr 中运行的编程任务放在同一客户端里。你可以在桌面检查变更，也可以让手机只在任务完成或需要回复时提醒你。', 'Alma combines everyday AI chats with a graphical view of coding agents running in herdr. Inspect file changes on the desktop and use phone alerts to catch a finished task or a question that is blocking progress.'],
    cost: ['客户端免费，模型另计', 'Free client · Model costs vary'],
    pricing: ['官方提供免费的桌面和手机应用。内置对话使用配置的模型服务，编程工具沿用各自的登录和用量限制。', 'The desktop and mobile clients are free. Native chats use your configured provider. Coding tools keep their own sign-in requirements and usage limits.'],
    models: ['内置聊天支持 OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter 和兼容接口。通过 herdr 接管的 Claude Code、Codex、Pi 等会话由对应工具运行。', 'Chat supports OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter and compatible endpoints. In herdr, Claude Code, Codex and Pi continue running their own sessions.'],
    caveat: ['herdr 中的编程进程能在关闭 Alma 后继续，但电脑休眠仍会中断工作。内置聊天的定时任务需要 Alma 保持运行，或改用常开的 Alma Server。', 'Coding processes in herdr can outlive the Alma window but still depend on an awake host. Native chat schedules require a running Alma instance or an always-on Alma Server.'],
    editions: [
      { id: 'chat', label: ['桌面端 · 内置聊天', 'Desktop · Native chat'], condition: 'online-scheduler', surfaces: ['desktop'], features: { free: 'yes', byok: 'yes', endpoint: 'yes', memory: 'yes', skills: 'yes', mcp: 'yes', search: 'yes', browser: 'yes', schedule: 'limited', sessions: 'yes' }, note: ['跨会话记忆可以查看、修改或删除。开启定时搜索前需先配置模型服务，并确认主机在线。', 'Inspect, edit or remove saved memories. Set up a provider and keep the host online for scheduled searches.'], refs: [1, 2, 3] },
      { id: 'herdr', label: ['桌面端 · herdr 工作区', 'Desktop · herdr workspace'], condition: 'new-chats-worktree-opt-in', surfaces: ['desktop'], features: { free: 'yes', multi: 'yes', sessions: 'yes', parallel: 'yes', worktree: 'limited', isolation: 'limited', repo: 'yes', edit: 'via', test: 'via', shell: 'yes', review: 'yes', git: 'yes', background: 'via', remote: 'yes' }, note: ['在 Git 项目中开启新对话独立工作树，后续会话才会自动分目录。实际改码和测试由选中的编程工具完成。', 'Enable separate worktrees for new chats in a Git project. The selected coding tool carries out edits and tests.'], refs: [1, 2] },
      { id: 'mobile', label: ['手机端 · 配对模式', 'Mobile · Paired mode'], surfaces: ['mobile'], features: { free: 'yes', remote: 'yes', approval: 'yes', sessions: 'yes', shell: 'via' }, note: ['iPhone 通过 TestFlight、Android 通过 APK 体验。与电脑配对后可接收通知、批准命令、回复问题或查看远程屏幕。', 'The iPhone TestFlight and Android APK builds pair with a computer for notifications, command approvals, replies and remote screen access.'], refs: [1, 2] },
    ],
    tasks: [
      { title: ['找出卡在确认步骤的任务', 'Find a blocked task'], body: ['多个终端都在工作时，先看侧栏里等待回复的会话。展开并读完执行步骤再答复。遇到需要完整上下文的交互，直接切回终端。', 'Check the waiting sessions in the sidebar before reading other output. Expand the recent steps and answer in chat, or open the live terminal when you need its full context.'], refs: [1, 2] },
      { title: ['让两个工具并行改同一仓库', 'Run two tools against one repository'], body: ['先开启独立工作树，再建两个会话分别处理代码与文档。完成后在 Changes 中逐个审阅实际差异，决定哪些变更值得合并。', 'Turn on per-chat worktrees before starting a code task and a documentation task. Inspect the two sets of changes independently and decide which revisions to merge.'], refs: [2] },
      { title: ['自动追踪项目依赖的新版本', 'Track dependency releases on a schedule'], body: ['在内置聊天中先验证一次检索范围和来源链接。满意后安排工作日定时执行，在定时任务页检查下次运行时间，避免依赖已经离线的电脑。', 'Test the search scope and source links in a native chat. Schedule the report for weekdays and check the next run time against the availability of the host.'], refs: [1, 2] },
    ],
    faqs: [
      { q: ['只使用 Alma 聊天也要安装 herdr 吗？', 'Do ordinary chats require herdr?'], a: ['日常对话和定时检索可以直接配置模型服务。需要管理编程进程时再设置 Herdr Core 和对应客户端。', 'A configured provider is enough for chats and scheduled searches. Set up Herdr Core and a coding client for terminal agents.'] },
      { q: ['手机收到问题后能直接答复吗？', 'Can I answer a prompt from my phone?'], a: ['配对后可以选择选项或向终端输入内容。运行任务的电脑需要保持唤醒，合上笔记本盖子仍可能让它休眠。', 'After pairing, choose a response or type in the terminal. Keep the host awake, since closing a laptop lid can still put it to sleep.'] },
    ],
    alternative: { slug: 'lody', why: ['如需把进行中的会话和代码工作树一起交给同事，比较 Lody 的团队交接。', 'Compare Lody when a colleague needs to take over a live session and its working tree.'] },
    sources: [['Alma · Desktop and mobile', 'https://alma.now/'], ['Alma · Coding and scheduled task examples', 'https://alma.now/docs/guide/examples'], ['Alma · Provider setup', 'https://alma.now/docs/guide/quick-start']],
  },
  {
    slug: 'cindy', name: 'Cindy', maker: 'makecindy', aliases: ['Cindy AI', 'Cindy China', 'cindy.app', 'cindy.cn'], groups: ['manage', 'code'], date: '2026-12-27',
    headline: ['在同一任务中交接 Claude Code、Codex 和 Pi', 'Hand an active task between Claude Code, Codex and Pi'],
    summary: ['Cindy 适合希望用不同编程工具分别规划、开发和复核的人。可以中途切换执行工具，让多个执行者分工，再由独立角色检查结果，并在提交合并请求后持续跟进反馈。', 'Cindy lets a lead agent divide a change across workers and ask a separate reviewer to inspect it. You can switch coding engines mid-task and keep following the work after a pull request opens.'],
    cost: ['开源客户端免费', 'Free open-source client'],
    pricing: ['客户端采用 Apache-2.0 许可。可沿用已有订阅，使用自有 API、本地模型，或选购 Cindy 的模型服务。服务商限额仍适用。', 'The Apache-2.0 client is free. Reuse a subscription, bring API keys, run a local model or pay for Cindy’s model service. Provider quotas still apply.'],
    models: ['内置 Claude Code、Codex 和 Pi，也能为不同角色分别选模型。自托管服务要填写实际端点和模型 ID，安装到系统里的命令行版本可能与内置版本不同。', 'Cindy bundles Claude Code, Codex and Pi. Assign models per role or connect a self-hosted endpoint with its model ID. Bundled runtimes can differ from the versions in your shell.'],
    caveat: ['本地执行者默认共用主任务的工作目录。同时改同一个仓库时，应先给各执行者分配 Git 工作树，再开始写代码。', 'Local workers share the lead task’s folder by default. Give each its own Git worktree before starting simultaneous edits to the same repository.'],
    editions: [
      { id: 'desktop', label: ['国际版 · 桌面工作区', 'Global · Desktop workspace'], condition: 'worker-worktree-opt-in', surfaces: ['desktop'], region: 'global', features: { free: 'yes', open: 'yes', byok: 'yes', local: 'yes', endpoint: 'yes', multi: 'yes', sessions: 'yes', memory: 'yes', skills: 'yes', mcp: 'via', subagents: 'yes', parallel: 'yes', repo: 'yes', edit: 'via', git: 'yes', worktree: 'limited', isolation: 'limited', review: 'yes', ci: 'yes', background: 'yes', schedule: 'yes', browser: 'yes', remote: 'yes' }, note: ['执行器切换通过交接说明传递上下文。导入旧会话生成副本，Codex 只导入对话。环境变量中的自定义中转地址需单独导入或配置。', 'Switching engines passes a handoff. Imported sessions are separate copies, with only the conversation carried over for Codex. Import or configure custom endpoints separately.'], refs: [1, 2] },
      { id: 'global-mobile', label: ['国际版 · 手机', 'Global · Mobile'], surfaces: ['mobile'], region: 'global', features: { free: 'yes', open: 'yes', remote: 'yes', sessions: 'yes', files: 'yes' }, note: ['与同一国际版账号下的电脑配对。接续任务需要允许设备控制，操作整个桌面还需额外授权。', 'Pair with a computer on the same Global account. Continuing tasks needs device control, while full remote desktop requires separate permission.'], refs: [1, 3] },
      { id: 'cn', label: ['中国版 · 设备互联', 'China · Device pairing'], condition: 'matching-region-and-account', surfaces: ['desktop', 'mobile'], region: 'cn', features: { remote: 'limited', sessions: 'limited' }, note: ['中国版与国际版的账号和数据分开。两端需安装同一地区版本并使用同一账号。中国版独立模型目录和价格待核实。', 'China and Global have separate accounts and data. Install the matching edition on both devices and sign in with the same account. China-specific model access and pricing remain unverified.'], refs: [1, 3] },
    ],
    tasks: [
      { title: ['把未完成的重构交给另一款工具', 'Hand off an unfinished refactor'], body: ['切换执行工具前先记录已改文件和剩余测试。新工具接手后检查交接说明是否覆盖这些内容，尤其要确认临时文件和未完成命令的状态。', 'Record the touched files and pending tests before switching engines. Check the handoff against that list, especially temporary files and commands that may still be in flight.'], refs: [1] },
      { title: ['为并行开发安排独立复核', 'Give parallel work an independent review'], body: ['让主任务划分改动边界，按执行者创建工作树，再指定另一个角色审阅。重点检查接口两侧的约定是否一致，避免单项测试通过后仍无法合并。', 'Have the lead divide the change, create separate worktrees and appoint a reviewer. Ask that reviewer to check the contract between modules even when each worker reports passing tests.'], refs: [1] },
      { title: ['提交后跟踪构建失败和评审意见', 'Follow failed checks and review comments'], body: ['在 GitHub 或 GitLab 上创建合并请求后开启跟进。将失败检查、评审意见和冲突分开处理，合并前再查看最终差异与检查结果。', 'Enable follow-up on a GitHub or GitLab change request. Treat failed checks, review comments and conflicts separately, then inspect the final patch and check results before merging.'], refs: [1] },
    ],
    faqs: [
      { q: ['为什么系统里能用的模型在 Cindy 中看不到？', 'Why is a working terminal model missing in Cindy?'], a: ['先确认已启用对应模型，且当前执行器支持它。只在终端环境变量里设置的中转服务，需要在供应商设置里单独导入。', 'Verify that the model is enabled and supported by the selected engine. Import providers that were configured only through shell environment variables.'] },
      { q: ['手机找不到电脑时先查什么？', 'Why can’t the phone find my computer?'], a: ['先核对地区版本和登录账号，再检查电脑是否在线、Cindy 是否运行以及同账号设备控制是否开启。', 'Check the edition and account first, then verify that the host is awake, Cindy is running and same-account device control is enabled.'] },
    ],
    alternative: { slug: 'lody', why: ['如果更重视团队成员直接接管正在运行的会话和工作树，可比较 Lody。', 'Compare Lody when another team member needs to take over a live conversation and its worktree.'] },
    sources: [['Cindy · FAQ and runtime behavior', 'https://www.cindy.app/docs/en/reference/faq/'], ['Cindy · Model providers', 'https://www.cindy.app/docs/en/models/overview/'], ['Cindy · Mobile pairing', 'https://www.cindy.app/docs/en/devices/mobile/']],
  },
  {
    slug: 'lody', name: 'Lody', maker: 'LodyAI', aliases: ['Lody AI', 'Lody MCP', 'lody.ai'], groups: ['manage', 'code'], date: '2026-12-27',
    headline: ['把运行中的编程会话和工作树一起交给同事', 'Hand a teammate a live coding session with its worktree'],
    summary: ['Lody 适合在多台电脑上并行开发、需要同事中途接手的团队。它保留底层工具的登录方式，把工作树、逐轮差异、拉取请求和手机审批放在同一套会话中。', 'Lody suits teams that run agents on several machines and sometimes hand off unfinished work. Each session connects its worktree with round-by-round diffs, pull requests and mobile approvals while retaining the underlying tool’s sign-in.'],
    cost: ['免费版，Plus 每席 $10/月', 'Free · Plus $10/seat monthly'],
    pricing: ['免费版支持两个工作区，每个工作区最多 200 个会话，团队最多三人。Plus 月付每席 $10，年付折合每席每月 $8。模型由原服务商计费。', 'Free includes two workspaces, up to 200 sessions per workspace and up to three members. Plus is $10 per seat monthly or $8 per month billed annually. Model costs stay with your provider.'],
    models: ['可以沿用 Claude Code、Codex、OpenCode、Kimi 等工具的账号或密钥，也能接入自定义 ACP Agent。项目指令文件和技能由对应工具读取。', 'Bring supported accounts and keys for Claude Code, Codex, OpenCode or Kimi, or connect a custom ACP agent. Each runtime handles its project instructions and skills.'],
    caveat: ['从 GitHub 或 GitLab 启动的会话默认创建独立分支和工作树。直接打开本地项目时需手动启用工作树，避免两个任务同时改同一份文件。', 'GitHub and GitLab sessions get separate branches and worktrees automatically. Enable worktrees for local projects before running concurrent edits against the same files.'],
    editions: [
      { id: 'desktop', label: ['桌面工作区', 'Desktop workspace'], condition: 'manual-for-local-projects', surfaces: ['desktop'], features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'limited', approval: 'yes', mcp: 'yes', skills: 'via', rules: 'via', parallel: 'yes', schedule: 'yes', repo: 'yes', edit: 'via', shell: 'yes', review: 'yes', git: 'yes', worktree: 'limited', ci: 'yes', multi: 'yes', sessions: 'yes', isolation: 'limited', remote: 'yes', share: 'yes', files: 'yes' }, note: ['执行工具在本机或连接的主机上运行。可导入已有 CLI 会话。自定义端点和项目配置按具体执行工具核对。', 'Agents run on your computer or a connected host. Import existing CLI sessions and check endpoint support and project configuration for each runtime.'], refs: [1, 2, 3, 4] },
      { id: 'mobile', label: ['移动端 · 审阅与授权', 'Mobile · Review and approval'], surfaces: ['mobile'], features: { free: 'yes', open: 'yes', review: 'yes', approval: 'yes', remote: 'yes', sessions: 'yes', files: 'yes' }, note: ['免费版包含 iOS 和 Android 上的差异查看、审批、预览标注和附件。实际执行仍需对应主机运行。', 'Free includes iOS and Android diff review, approvals, preview annotations and attachments. The execution host must remain available.'], refs: [1, 2, 3, 4] },
    ],
    tasks: [
      { title: ['从本地命令行迁入未完成的工作', 'Resume unfinished CLI work'], body: ['从原仓库打开 Lody，导入会话历史。核对当前目录、分支和最近一轮变更，再决定是否要另建工作树尝试新的改法。', 'Open Lody in the original repository and import the session history. Confirm the folder, branch and latest diff before deciding whether to try an alternative in a separate worktree.'], refs: [2] },
      { title: ['让同事复核正在运行的任务', 'Bring a teammate into an active change'], body: ['把会话连同工作树交给同事，对方可以查看逐轮差异并针对具体行评论。需要正式评审记录时，再把意见同步到 GitHub Review。', 'Hand off the session and worktree together. Your teammate can inspect each round and comment on a line, then sync those comments to GitHub Review for a durable record.'], refs: [2, 3] },
      { title: ['在手机上决定是否继续执行', 'Decide whether a task should continue from a phone'], body: ['收到请求后先看关联会话和变更差异。若问题涉及界面，打开响应式预览并标注要修改的位置，再决定是否允许下一步操作。', 'Check the relevant session and its diff when a request arrives. For a UI issue, annotate the responsive preview to show the exact change before approving the next action.'], refs: [1, 3] },
    ],
    faqs: [
      { q: ['Lody 的付费席位包含 Claude 或 Codex 额度吗？', 'Does a Lody seat include Claude or Codex usage?'], a: ['席位费用覆盖协作工作区。模型请求仍由你的工具账号或密钥结算。', 'Seats cover collaboration in the workspace. The account or key used by your agent pays for inference.'] },
      { q: ['两项任务能共用工作树吗？', 'Can two tasks share a worktree?'], a: ['可以，适合让另一人或工具查看现有改动。若两项任务都要写文件，优先分开工作树并在合并时检查冲突。', 'Yes, which is useful for reviewing existing changes. For two writers, use separate worktrees and inspect conflicts at integration.'] },
    ],
    alternative: { slug: 'cindy', why: ['如果工作更多由主 Agent 自动分派给执行者和审阅者，可比较 Cindy 的角色分工。', 'Compare Cindy when a lead agent should assign work to separate workers and a reviewer.'] },
    sources: [['Lody · Workspace and mobile', 'https://lody.ai/'], ['Lody · Moving from Codex or Claude Code', 'https://lody.ai/docs/from-codex-claude-code/'], ['Lody · Pricing and limits', 'https://lody.ai/price/'], ['LodyAI · Source and license', 'https://github.com/LodyAI/Lody']],
  },
  {
    slug: 'zed', name: 'Zed', maker: 'Zed Industries', aliases: ['Zed Agent', 'Zed Agent Panel', 'Zed Editor'], groups: ['code', 'manage'], date: '2026-12-27', plan: 'opencode-go',
    headline: ['用工具配置区分只读问答与实际改码', 'Choose what the editor agent can read, change and run'],
    summary: ['Zed 适合希望在编辑器中控制 Agent 操作范围的开发者。可以先让内置 Agent 只读追踪调用关系，再切换到可编辑模式，最后集中检查跨文件改动。同一面板还可以打开外部编程工具。', 'Zed lets developers start with a read-only investigation, enable edits when ready and inspect a multi-file patch in one place. The same Agent Panel can also host independent coding agents.'],
    cost: ['个人版免费，Pro $10/月', 'Personal free · Pro $10/mo'],
    pricing: ['个人版可用自己的 API Key 和外部 Agent，服务商费用另计。Pro 每月 $10，含 $5 托管模型用量，超出后按量结算。', 'Personal supports your own keys and external agents with separate provider billing. Pro costs $10 a month and includes $5 of hosted usage. Additional usage is metered.'],
    models: ['Zed Agent 可使用托管服务、OpenAI 或 Anthropic 兼容端点，也可连接 Ollama、LM Studio 和 llama.cpp。外部 Claude Agent 或 Codex 需要单独登录。', 'Zed Agent works with hosted models, OpenAI- or Anthropic-compatible endpoints, Ollama, LM Studio and llama.cpp. External Claude Agent and Codex sessions authenticate separately.'],
    caveat: ['配置档决定能选哪些工具，权限规则决定每次调用要不要确认。内置 Agent 的这些设置不会自动替代外部工具的原生配置。', 'Profiles determine the tools on offer. Permission rules govern confirmation for each call. External agents retain their native configuration.'],
    editions: [
      { id: 'native', label: ['编辑器 · Zed Agent', 'Editor · Zed Agent'], condition: 'zed-pro-hosted-search', surfaces: ['ide'], plan: 'opencode-go', features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', approval: 'yes', mcp: 'yes', skills: 'yes', subagents: 'yes', parallel: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', test: 'via', review: 'yes', rollback: 'limited', sessions: 'yes', files: 'yes', search: 'limited' }, note: ['Write 配置允许改文件和执行命令。OpenCode Go 需有效订阅与 API Key。内置联网搜索需要 Pro 并选择 Zed 服务，其他接入方式可通过 MCP 添加搜索。', 'Write enables file edits and commands. OpenCode Go requires an active plan and API key. Built-in web search requires Pro with the Zed provider. Other setups can add search through MCP.'], refs: [1, 2, 3, 4, 5, 6, 8] },
      { id: 'acp', label: ['编辑器 · 外部 Agent', 'Editor · External agents'], surfaces: ['ide'], features: { free: 'yes', multi: 'yes', sessions: 'yes', byok: 'via', edit: 'via', shell: 'via', mcp: 'via' }, note: ['通过 ACP 安装外部工具，账号、模型和工具权限分别配置。运行中插入即时指令的 Steer 功能只适用于内置 Agent。', 'Install agents through ACP and configure accounts, models and permissions per runtime. Steer, which interrupts a running turn with a new instruction, is specific to Zed Agent.'], refs: [1, 2, 7] },
    ],
    tasks: [
      { title: ['只读追踪跨文件调用', 'Trace a call without editing'], body: ['选择 Ask，要求列出一个函数从入口到写入数据的调用位置。若只想讨论一段已提供的代码，切到 Minimal 可关闭项目工具。', 'Use Ask to trace a function from its entry point to its write path. For a discussion of a pasted snippet alone, Minimal removes project tools.'], refs: [3, 4] },
      { title: ['逐块决定是否接受重构', 'Review a refactor one hunk at a time'], body: ['切换到 Write 后限定改动范围，让 Agent 运行相关测试。打开 Review Changes，在同一个视图中检查多个文件，保留必要改动并拒绝无关格式调整。', 'Switch to Write, narrow the change and request a focused test run. Open Review Changes to inspect several files together, retaining the fix while rejecting unrelated formatting edits.'], refs: [1, 3, 4] },
      { title: ['比较本地模型与外部执行工具', 'Compare local inference with an external agent'], body: ['在内置 Agent 中配置本地模型，用相同的只读问题另开外部 Agent 会话。对照引用的文件和工具调用，确认两条路径的认证方式和计费归属。', 'Connect a local model to Zed Agent and pose the same read-only question in an external thread. Compare the files and tool calls each used, then verify which account is billed.'], refs: [5, 6, 7] },
    ],
    faqs: [
      { q: ['在 Zed 填过 OpenAI Key，为什么 Codex 还要登录？', 'Why does Codex request sign-in after I configured an OpenAI key?'], a: ['编辑器中的密钥用于 Zed 自己的模型功能。外部 Codex 线程有独立的身份认证和计费入口。', 'The editor key powers Zed’s own model features. An external Codex thread has a separate login and billing path.'] },
      { q: ['Zed 能直接用 OpenCode Go 吗？', 'Can I use OpenCode Go directly in Zed?'], a: ['在 Zed 的 OpenCode 设置里填入对应的 API Key，模型列表会按实际权限显示。OpenCode 免费模型需从外部 OpenCode Agent 使用。', 'Add an OpenCode API key in Zed’s provider settings to list eligible models. Free OpenCode models require the external OpenCode agent.'] },
    ],
    alternative: { slug: 'vscode', why: ['已有 VS Code 调试配置和测试任务，希望直接在这些工具旁边审阅修改时，可比较 VS Code Chat。', 'Compare VS Code Chat if you already maintain debugger configurations and test tasks in VS Code.'] },
    sources: [
      ['Zed · Agent Panel', 'https://zed.dev/docs/ai/agent-panel'], ['Zed · Pricing', 'https://zed.dev/pricing'],
      ['Zed · Agent profiles', 'https://zed.dev/docs/ai/agent-profiles'], ['Zed · Tools', 'https://zed.dev/docs/ai/tools'],
      ['Zed · API access', 'https://zed.dev/docs/ai/use-api-access'], ['Zed · Local models', 'https://zed.dev/docs/ai/use-a-local-model'],
      ['Zed · External agents', 'https://zed.dev/docs/ai/external-agents'], ['Zed Industries · Editor source', 'https://github.com/zed-industries/zed'],
    ],
  },
  {
    slug: 'vscode', name: 'VS Code Chat', maker: 'Microsoft', aliases: ['Visual Studio Code Chat', 'VS Code', 'VSCode', 'VS Code Agent Mode'], groups: ['code'], date: '2026-12-27',
    headline: ['在编辑器里规划改动、跑测试，再逐块审阅', 'Plan a change, run tests and inspect each edit in the editor'],
    summary: ['VS Code Chat 适合已有调试和测试环境、希望边看代码边推进任务的开发者。在聊天视图里可以引用当前选区，先审阅计划，再让 Agent 改文件和跑检查。能用哪些模型和撤销操作，取决于会话选用的执行器。', 'VS Code Chat keeps an agent beside your debugger and tests. Attach a selection, review a plan and ask for a focused fix with checks. Available models and undo controls depend on which agent runs the session.'],
    cost: ['Copilot Free 或自备模型', 'Copilot Free or own model'],
    pricing: ['GitHub Copilot Free 提供受限的 Agent 使用入口。选择自己的 API Key 时，调用费用由模型服务商结算。Claude 和 Codex 会话另看对应账号权益。', 'GitHub Copilot Free includes limited agent use. With your own API key, the provider bills for model calls. Claude and Codex sessions follow their own account terms.'],
    models: ['语言模型设置可添加 Chat Completions、Responses 或 Messages 兼容接口，也能配置本地模型。Copilot 执行器的自带密钥功能仍为实验选项，组织策略可关闭。', 'Add services supporting Chat Completions, Responses or Messages, or use a local model. BYOK for the Copilot harness is experimental and can be disabled by organization policy.'],
    caveat: ['添加聊天模型不会自动解锁行内补全或语义搜索。微软已弃用旧 Local 执行器，计划在 2027 年 2 月移除，依赖旧教程的用户应核对当前会话类型。', 'Adding a chat model does not unlock inline completions or semantic search. Microsoft plans to remove the deprecated Local harness in February 2027. Check the current harness before following an older guide.'],
    editions: [
      { id: 'copilot', label: ['聊天视图 · Copilot 执行器', 'Chat view · Copilot harness'], condition: 'experimental-byok', surfaces: ['ide'], features: { free: 'yes', byok: 'limited', endpoint: 'limited', local: 'limited', approval: 'yes', mcp: 'yes', rules: 'yes', skills: 'yes', subagents: 'yes', sessions: 'yes', background: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', test: 'yes', review: 'yes', rollback: 'limited', files: 'yes' }, note: ['使用自带密钥需启用实验设置。远程 Agent 主机直连仅接收可访问的公网 HTTPS 模型地址，本机 Ollama 适用于本地会话。', 'BYOK requires an experimental setting. Direct connections from remote agent hosts receive only reachable public HTTPS model endpoints. Use a localhost Ollama instance in a local session.'], refs: [1, 2, 3, 4, 5, 6] },
      { id: 'other', label: ['聊天视图 · Claude 或 Codex', 'Chat view · Claude or Codex'], surfaces: ['ide'], features: { multi: 'yes', sessions: 'yes', review: 'yes', repo: 'via', edit: 'via', byok: 'via' }, note: ['这两种执行器有各自的认证和工具配置。检查已保存文件的差异时，评审入口与 Copilot 待处理改动列表有别。', 'These harnesses have their own authentication and tools. Review saved diffs in the editor. The pending-edits list belongs to the Copilot workflow.'], refs: [1, 2, 4] },
      { id: 'legacy-local', label: ['旧 Local 执行器 · 迁移期', 'Legacy Local harness · Transition'], condition: 'legacy-local-sessions', surfaces: ['ide'], features: { byok: 'yes', endpoint: 'yes', local: 'yes', rollback: 'limited', review: 'yes' }, note: ['仍使用旧 Local 会话时，自带模型支持免 GitHub 登录。计划迁往 Copilot 执行器时需重新检查账号、模型可用性和策略。', 'Legacy Local sessions support BYOK without GitHub sign-in. Recheck account, provider and policy requirements when moving to the Copilot harness.'], refs: [2, 4] },
    ],
    tasks: [
      { title: ['变更多个模块前先确定影响范围', 'Map a cross-module change'], body: ['用 /plan 让 Agent 找到相关模块并列出待确认的依赖。可以把某个接口的调用链单独交给子 Agent 调查，只将路径和结论带回主对话。', 'Use /plan to identify affected modules and unresolved dependencies. Ask a subagent to trace one interface and return just the relevant paths and findings to the main conversation.'], refs: [5, 7] },
      { title: ['对着失败测试定位回归', 'Investigate a failing test'], body: ['用 # 选择失败用例和相关实现，写明需要复跑的检查。展开工具记录核对实际命令和结果，发现目标目录有误时跳过该调用，再说明正确范围。', 'Attach the failing test and implementation with the # picker. Specify which checks to rerun. Inspect tool inputs and output, skipping a call and correcting its scope if it targets the wrong folder.'], refs: [1, 3] },
      { title: ['去掉补丁夹带的无关修改', 'Remove unrelated edits from a patch'], body: ['在 Copilot 待处理列表里逐块保留或撤销编辑，再用源代码管理视图核对脚本、终端命令或 MCP 工具写入的其他文件。最后复跑相关测试。', 'Keep or undo individual Copilot edits, then check Source Control for additional files touched by scripts, terminal commands or MCP tools. Repeat the relevant tests after trimming the patch.'], refs: [3, 4] },
    ],
    faqs: [
      { q: ['换了聊天模型，为什么行内补全还是原来的？', 'Why did changing my chat model leave completions unchanged?'], a: ['自带密钥主要影响聊天和部分辅助任务。行内补全、语义搜索等功能仍要单独核对 GitHub 账号和服务支持。', 'BYOK covers chat and some utility tasks. Inline suggestions and semantic search have separate GitHub account and service requirements.'] },
      { q: ['点 Keep 会自动提交 Git 吗？', 'Does Keep create a Git commit?'], a: ['不会。待审阅的改动已写入磁盘，Keep 只是结束相应的待审状态。暂存和提交需要另外操作。', 'No. Pending edits are already on disk. Keep clears the review state, leaving staging and committing as separate actions.'] },
    ],
    alternative: { slug: 'github-copilot', why: ['若要比较订阅档位、GitHub 上的任务分派和终端能力，继续看 GitHub Copilot 的产品评测。', 'For subscription choices, GitHub task delegation and terminal features, see the GitHub Copilot review.'] },
    sources: [
      ['Microsoft · Build with AI in VS Code', 'https://code.visualstudio.com/docs/agents/overview'],
      ['Microsoft · Model providers and BYOK', 'https://code.visualstudio.com/docs/agent-customization/model-providers'],
      ['Microsoft · Tools and approvals', 'https://code.visualstudio.com/docs/agents/run/tools'],
      ['Microsoft · Reviewing and reverting changes', 'https://code.visualstudio.com/docs/agents/run/review-code-edits'],
      ['Microsoft · Subagents', 'https://code.visualstudio.com/docs/agents/run/subagents'],
      ['GitHub · Copilot plans', 'https://github.com/features/copilot/plans'],
      ['Microsoft · Planning in VS Code', 'https://code.visualstudio.com/docs/agents/run/planning'],
    ],
  },
]
