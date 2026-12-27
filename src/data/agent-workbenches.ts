/**
 * [INPUT]: 依赖 agent-schema 的 AgentReview 类型及各产品官方指南、仓库与计费说明
 * [OUTPUT]: workbenchReviews，提供 10 个 Agent 主题的双语评测、版本能力和一手来源
 * [POS]: data 的开发与多 Agent 工作台资料，供 Agent 专区列表、比较与详情共用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { AgentReview } from './agent-schema'

export const workbenchReviews: AgentReview[] = [
  {
    slug: 'pi-desktop', name: 'PI-Desktop', maker: 'vastsa', aliases: ['PI Desktop', 'PI-Desktop by vastsa'], groups: ['code', 'manage'], date: '2026-12-27',
    headline: ['把 Pi 的并行任务留在可回看的桌面会话里', 'Revisit parallel Pi tasks in a desktop workspace'],
    summary: ['PI-Desktop 是 vastsa 基于 Pi 开发的第三方桌面工作台。它把项目、会话、模型和工具审批放在一起，适合需要分头排查、逐个检查执行记录的开发者。', 'PI-Desktop is a third-party workspace built by vastsa on the Pi engine. It keeps projects, model choices and tool approvals together so developers can follow each investigation back to its original session.'],
    cost: ['开源客户端', 'Open-source client'],
    pricing: ['客户端采用 LGPL v3，无需注册 PI-Desktop 账号。远程推理由所选服务商计费，使用本地模型需要自己的算力。', 'The LGPL v3 client requires no PI-Desktop account. Remote inference follows your provider’s rates. Local models use your hardware.'],
    models: ['可接 OpenAI、Anthropic、兼容接口、自定义网关、Ollama 或 LM Studio。每个会话可以单独选模型，也可以中途切换。', 'Choose OpenAI, Anthropic, a compatible gateway, Ollama or LM Studio per session. You can change models mid-session.'],
    caveat: ['会话记录留在本机，但远程模型仍会收到请求上下文。导入其他客户端的历史记录也不代表接管了原客户端的执行环境。', 'Session history stays on the machine. A remote provider still receives request context. Importing a transcript does not transfer the original agent runtime.'],
    editions: [
      {
        id: 'desktop', label: ['桌面工作台', 'Desktop workspace'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', approval: 'yes', mcp: 'plugin', skills: 'yes', subagents: 'yes', parallel: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', test: 'yes', review: 'yes', sessions: 'yes', files: 'yes' },
        note: ['支持 macOS、Windows 和 Linux。每个子任务可以保留独立上下文。写文件或执行命令时，桌面权限策略决定直接放行、询问还是拒绝。', 'Runs on macOS, Windows and Linux. Tasks can have separate contexts. Desktop policies allow, prompt for or deny privileged actions such as edits and commands.'], refs: [1, 2],
      },
      {
        id: 'lan', condition: 'paired-device-agent-approvals', label: ['局域网 WebUI', 'LAN WebUI'], surfaces: ['web', 'mobile'],
        features: { sessions: 'yes', remote: 'yes', approval: 'limited', edit: 'via', shell: 'via' },
        note: ['需要桌面端保持运行并配对浏览器。普通 Agent 会话可按设备授权审批部分操作，Plan 和 Goal 仍需桌面端审批。', 'Keep the desktop app running and pair a browser. Device settings govern approvals for interactive Agent sessions. Plan and Goal approvals stay on the desktop.'], refs: [3],
      },
    ],
    tasks: [
      {
        title: ['重构前先审范围', 'Review a refactor before edits'],
        body: ['准备替换一套接口时，先让 Plan 列出调用点、兼容风险和要补的测试。确认范围后再用 Agent 改文件、执行命令，核对测试结果和修改清单。', 'Before replacing an API, use Plan to identify callers, compatibility risks and missing tests. Once you agree on scope, have Agent edit files and run commands, then check the results against the plan.'], refs: [1],
      },
      {
        title: ['为长任务保留独立记录', 'Give long tasks their own transcripts'],
        body: ['只想定位一个失败断言时，用子 Agent 调查后带回结论。前后端需要同步改造时，分给两个 Worker Session，分别查看完整过程，第二天可以直接接着做。', 'Delegate a single failing assertion to a subagent and get the finding back. For a frontend and backend migration, open separate Worker Sessions. Inspect their full transcripts and resume either one the next day.'], refs: [1],
      },
      {
        title: ['离开电脑后处理审批', 'Handle approvals away from the desk'],
        body: ['在配对手机上发起一次测试任务。需要确认时，可允许本次命令或拒绝请求。遇到计划审批则回电脑查看完整方案，避免把手机当作具备所有权限的第二台主机。', 'Start a test run from a paired phone. When prompted, allow that command once or deny it. Return to the host for plan approval, where you can inspect the full proposal.'], refs: [3],
      },
    ],
    faqs: [
      { q: ['PI-Desktop 和 Pi Roam 是同一个产品吗？', 'Is PI-Desktop the same product as Pi Roam?'], a: ['两者由不同团队维护。vastsa 在 Pi 引擎之上开发了 PI-Desktop。Pi Roam 是 Earendil 推出的平台，可邀请多位用户通过浏览器访问同一台 Pi 服务器。', 'They have different maintainers. The PI-Desktop project by vastsa uses the Pi engine. Earendil’s Pi Roam lets you invite others to a shared Pi server through a browser.'] },
      { q: ['换到 PI-Desktop 后，原来的会话还能看吗？', 'Can I bring my existing chats into PI-Desktop?'], a: ['可以导入本机的 Claude Code、Codex、OpenCode 和 Pi 会话。迁移前先挑一段含工具调用的历史，核对需要保留的内容。', 'It can import local Claude Code, Codex, OpenCode and Pi sessions. Try a thread with tool calls first and check that the details you need are present.'] },
    ],
    alternative: { slug: 'pi', why: ['偏爱终端交互，或需要 Pi Roam 的多人协作时，比较 Pi 官方提供的两种工作方式。', 'Compare the official Pi options for terminal work or multi-user collaboration through Pi Roam.'] },
    sources: [
      ['PI-Desktop · vastsa', 'https://github.com/vastsa/PI-Desktop'],
      ['PI-Desktop · Plugins', 'https://github.com/vastsa/PI-Desktop/blob/main/docs/plugin-development.md'],
      ['PI-Desktop · LAN WebUI', 'https://github.com/vastsa/PI-Desktop#continue-from-your-phone'],
      ['Pi Roam · Earendil', 'https://pi.dev/roam'],
    ],
  },
  {
    slug: 'deepseek-harness', name: 'DeepSeek Harness', maker: 'DeepSeek AI', aliases: ['DSH', 'dsh web', 'DeepSeek Harness Desktop'], groups: ['code', 'manage'], date: '2026-12-27',
    headline: ['把工作目录、模型路由和插件组合成自己的 Agent', 'Compose an agent from folders, model routes and plugins'],
    summary: ['DeepSeek Harness 是 DeepSeek 开源的 Agent 运行框架。你可以在本机启动 Web 工作区，选定一个或多个目录，让 Agent 读写项目、运行命令、委派任务。适合需要控制工具和模型来源的开发者。', 'DeepSeek Harness is a plugin-based runtime from DeepSeek AI. Start a local web workspace, select one or more folders and let an agent edit files, run commands and delegate tasks. It suits developers who want to control both the tools and the model route.'],
    cost: ['MIT 开源', 'MIT licensed'],
    pricing: ['框架以 MIT 协议开源。使用商业模型时按对应账号或 API 计费。主会话以外，自动生成标题和审查也可能触发模型请求。', 'The runtime is available under the MIT license. Commercial models use the selected account or API. Automatic titles and reviews can generate additional requests.'],
    models: ['可填 DeepSeek API Key，或选内置的 Anthropic、OpenAI、Kimi、GLM 等提供方。自建接口要分别指定地址、模型和协议，支持 Chat Completions、Responses、Anthropic Messages 和 Gemini API。', 'Use a DeepSeek key, a preset such as Anthropic, OpenAI, Kimi or GLM, or a self-hosted endpoint. Custom routes require a model ID and one protocol per provider, chosen from Chat Completions, Responses, Anthropic Messages or Gemini API.'],
    caveat: ['当前处于开发者预览期，升级可能破坏兼容性。使用本地模型的团队还应检查辅助模型与会话日志上传选项，确认标题、审查等任务的实际去向。', 'Developer preview releases can break compatibility. Even with a local main model, check auxiliary model routing and session log settings to see where title and review requests go.'],
    editions: [
      {
        id: 'web', condition: 'compatible-local-api-and-mcp-setup', label: ['本地 Web 工作区', 'Local web workspace'], surfaces: ['web', 'cli'],
        features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'limited', approval: 'yes', mcp: 'limited', skills: 'yes', subagents: 'yes', repo: 'yes', files: 'yes', edit: 'yes', shell: 'yes', sessions: 'yes', git: 'yes' },
        note: ['启动 dsh web 后先选工作区。本地模型需要兼容的 API。接入外部 MCP 时，先准备好服务并配置 stdio 命令或 HTTP 地址。也可向其他客户端提供电脑操作工具。', 'Select a workspace after launching dsh web. Local models need a compatible API. Bring an MCP server and configure its stdio command or HTTP endpoint. DSH can also expose desktop tools to other clients.'], refs: [1, 2, 3, 4, 5, 9],
      },
      {
        id: 'desktop', label: ['DeepSeek 官方桌面端', 'DeepSeek desktop app'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', sessions: 'yes', files: 'yes' },
        note: ['上游桌面应用使用独立的 desktop 配置。安装插件时先确认生效的配置名称，Web 端与第三方客户端的设置不能直接照搬。', 'The upstream app owns its desktop profile. Check the active profile before adding plugins. Web and third-party clients can use different settings.'], refs: [6, 7],
      },
    ],
    tasks: [
      {
        title: ['一起修改前后端目录', 'Coordinate frontend and backend folders'],
        body: ['把 API 服务和对应客户端添加到同一个工作区，将主要开发目录设为主目录。启用工作区写入后，Agent 可以跨目录更新接口和调用方。文件树和 Git 面板只显示当前工作目录，验收时需分别检查两边。', 'Add the API service and its client to a workspace and choose the main folder. Workspace-write mode lets the agent update both sides of the contract. Check each directory separately because the file tree and Git panel only show the working folder.'], refs: [2],
      },
      {
        title: ['用一套网关接两种协议', 'Use two protocols behind one gateway'],
        body: ['若公司网关同时提供 Responses 与 Messages，分别建立两个提供方并指定模型。用同一个小任务检查读文件和工具调用。界面检测到密钥变量，只说明变量存在，连接是否成功仍需发起请求。', 'Register two providers if your gateway serves both Responses and Messages. Run a small file-reading task on each to check tool calls. Credential detection only finds a variable. A request verifies the route.'], refs: [3],
      },
      {
        title: ['让排查会话把发现交给修复会话', 'Hand findings to a separate repair session'],
        body: ['Web 配置可以启用跨会话消息。让排查方发送复现条件和相关文件，修复方在自己的会话继续。送达回执只说明消息被接收，仍要查看修复和验证结果。该功能默认关闭。', 'Enable cross-session messaging in a web profile. Send reproduction steps and affected paths from the investigation to a repair session. A delivery receipt confirms acceptance, so check the actual fix and test results separately. Messaging starts disabled.'], refs: [8],
      },
    ],
    faqs: [
      { q: ['为什么启动网页后不能发消息？', 'Why is the composer disabled after startup?'], a: ['第一次启动需要选择工作区。再到模型设置确认有效的提供方和模型，启动目录本身不会自动成为已选工作区。', 'Select a workspace on first launch and confirm a working provider and model. Starting the server in a directory does not select it for you.'] },
      { q: ['DSH 能只用本地模型吗？', 'Can I keep inference local in DSH?'], a: ['可接入本地兼容服务。若要求所有推理都留在本机，还需逐项核对辅助任务、日志设置和已启用插件的网络行为。', 'You can connect a compatible local service. For an entirely local setup, also inspect auxiliary tasks, logging settings and any network access by enabled plugins.'] },
    ],
    alternative: { slug: 'dsh-desktop', why: ['需要现成的 Office 模板和桌面故障恢复入口时，可以比较 Dataelem 的独立客户端。', 'Consider Dataelem’s independent client for built-in Office templates and desktop recovery tools.'] },
    sources: [
      ['DeepSeek AI · DeepSeek Harness', 'https://github.com/deepseek-ai/deepseek-harness'],
      ['DSH · Web UI', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/index.md'],
      ['DSH · Model configuration', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/providers.md'],
      ['DSH · Computer use MCP', 'https://deepseek-harness.github.io/deepseek-harness/en/guide/computer-use-mcp'],
      ['DSH · Skills', 'https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/skills'],
      ['DeepSeek Harness Desktop', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/apps/desktop/README.md'],
      ['DSH · CLI profiles', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/apps/cli/README.md'],
      ['DSH · Session messages', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/session-control.md'],
      ['DSH · External MCP servers', 'https://deepseek-harness.github.io/deepseek-harness/en/guide/mcp-memory.html'],
    ],
  },
  {
    slug: 'dsh-desktop', name: 'DSH Desktop', maker: 'Dataelem', aliases: ['DSH Desktop by Dataelem', 'dataelement/dsh-desktop', 'DSH 客户端'], groups: ['office'], date: '2026-12-27',
    headline: ['在本机按现有模板制作可编辑的 Office 文件', 'Turn existing templates into editable Office files'],
    summary: ['Dataelem 的 DSH Desktop 是基于 DeepSeek Harness 的社区桌面应用。它打包了文档处理环境，能把常用模板、业务操作页面和 Agent 会话放在一起，适合反复制作周报、分析表和汇报材料。', 'DSH Desktop by Dataelem is a community app built on DeepSeek Harness. It bundles document tools, reusable templates and workflow screens with agent sessions for recurring reports, spreadsheets and presentations.'],
    cost: ['MIT 开源版', 'MIT community edition'],
    pricing: ['社区版采用 MIT 协议，自行承担所选模型的使用费。企业版另有 BISHENG 客户端与管理服务端，部署和服务费用需单独确认。', 'The MIT community edition uses your own model budget. The enterprise offering pairs a BISHENG client with a management server. Confirm deployment and service costs separately.'],
    models: ['沿用 Harness 的模型接入能力，桌面端提供模型搜索、图片输入和推理参数设置。要读取截图，所选模型和接口都需支持图像。', 'The client builds on Harness model connections and adds model search, image input settings and reasoning controls. Screenshot tasks need a vision-capable model and endpoint.'],
    caveat: ['这里评的是 dataelement 仓库的客户端。项目列出的发行包支持 macOS 和 Windows x64，Windows ARM64 与 Linux 未列为支持平台。不要把其他同名客户端的安装包混用。', 'This review covers the dataelement repository. Its distribution table lists macOS and Windows x64, with Windows ARM64 and Linux unsupported. Check the publisher when downloading a similarly named app.'],
    editions: [
      {
        id: 'community', label: ['Dataelem 社区版', 'Dataelem community app'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', byok: 'via', approval: 'yes', skills: 'yes', sessions: 'yes', files: 'yes', shell: 'via', workflow: 'yes', analysis: 'yes', export: 'yes' },
        note: ['桌面版附带 Python 和 Office 依赖。文件与命令按权限策略执行。工作台应用可从市场安装或本地导入，部分更改需重启后加载。', 'Python and Office dependencies ship with the app. File operations and commands follow permission controls. Marketplace and locally imported workbench apps can require a restart.'], refs: [1, 2, 3, 4],
      },
      {
        id: 'phone', label: ['手机配对', 'Paired phone'], surfaces: ['mobile', 'web'],
        features: { remote: 'yes', sessions: 'via' },
        note: ['手机通过局域网或可选的公网隧道续接桌面会话。桌面端断开连接后，本次手机会话随即失效。', 'A paired phone reaches the desktop session over the LAN or an optional internet tunnel. Disconnecting at the desktop ends phone access.'], refs: [1],
      },
    ],
    tasks: [
      {
        title: ['沿用单位的周报样式', 'Preserve the house style in a weekly report'],
        body: ['选 Word 模板并提供本周材料，生成 DOCX 后检查标题层级、表格分页和日期。如果需要继续汇报，可把确认过的数字交给 PPT 模式，输出仍可逐页修改。', 'Choose a Word template and supply this week’s notes. Check headings, table breaks and dates in the generated DOCX. Pass verified numbers to presentation mode for a slide deck that remains editable.'], refs: [1, 2],
      },
      {
        title: ['按样表复用分析方法', 'Reuse an example workbook'],
        body: ['用上期 Excel 案例工作簿说明列名、汇总关系和图表样式，再交给 Agent 本期数据。打开新工作簿后先抽查合计与缺失值，确认图表引用的是本期范围。', 'Use last month’s workbook to show column names, totals and chart layout. Supply the new data and inspect the output for missing values, correct totals and chart ranges that cover the new rows.'], refs: [1],
      },
      {
        title: ['插件导致白屏时恢复工作', 'Recover from a plugin that breaks startup'],
        body: ['以安全模式重启，暂时屏蔽第三方插件，保留会话和模型配置。先停用可疑插件再正常启动，从而判断故障来源，减少重置整个工作区的代价。', 'Restart in safe mode to suspend third-party plugins while retaining sessions and model settings. Disable the suspected plugin and start normally to isolate the cause before resetting the workspace.'], refs: [1],
      },
    ],
    faqs: [
      { q: ['这是 DeepSeek 官方桌面版吗？', 'Is this the official DeepSeek desktop app?'], a: ['这是 Dataelem 团队维护的独立社区项目。需要上游发布的应用时，请确认仓库归属为 deepseek-ai。', 'Dataelem maintains this independent community project. Look for the deepseek-ai organization if you need the upstream app.'] },
      { q: ['能把自己的 Agent 预设分享给同事吗？', 'Can I share an agent preset with colleagues?'], a: ['可通过 .dshpreset 包导入导出。安装方应核对冲突、引用的技能与来源信任提示，再决定是否启用。', 'Export a .dshpreset package. Recipients should review conflicts, referenced skills and trust prompts before activating the preset.'] },
    ],
    alternative: { slug: 'deepseek-harness', why: ['需要自行搭建 Web 工作区或调整底层插件加载顺序时，直接看上游 Harness。', 'Use the upstream Harness for a self-hosted web workspace or direct control over plugin profiles.'] },
    sources: [
      ['DSH Desktop · Dataelem', 'https://github.com/dataelement/dsh-desktop'],
      ['Dataelem · English guide', 'https://github.com/dataelement/dsh-desktop/blob/main/README.en.md'],
      ['DSH Desktop · Presets', 'https://github.com/dataelement/dsh-desktop/blob/main/docs/preset-packages.md'],
      ['DSH · Model providers', 'https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/providers.md'],
    ],
  },
  {
    slug: 'ds-bot', name: 'DS Bot', maker: 'Fei-Craft', aliases: ['DS-Bot', 'DSBot', 'Fei2411/DS-Bot'], groups: ['manage', 'office'], date: '2026-12-27',
    headline: ['让一组长期工作的 Bot 共用任务清单', 'Give persistent bots a shared task board'],
    summary: ['DS Bot 将 DeepSeek Harness 组织成长期协作的 Bot 团队。每个 Bot 保留自己的对话、记忆和工作目录，群聊再共享任务与进展。适合持续搜集资料、整理汇报和分配后续行动。', 'DS Bot organizes DeepSeek Harness into a team of persistent bots. Each bot keeps its own history, memory and working folder. Groups share tasks and progress, useful for recurring research, reporting and follow-up work.'],
    cost: ['Apache 2.0 开源', 'Apache 2.0'],
    pricing: ['软件以 Apache 2.0 开源。直接使用模型时由相应服务计费，连接本地编程工具时沿用其账号和额度。可选 OCR、听写等服务另用自己的 DeepSeek API Key。', 'The software is Apache 2.0 licensed. Model calls follow provider rates and connected coding tools use their own accounts. Optional OCR and dictation services use a separate DeepSeek API key.'],
    models: ['桌面版可配置提供方，在系统支持安全存储时也可登录 ChatGPT 或 SpaceXSI 订阅。插件模式沿用宿主 DSH 的模型。本地工具型 Bot 使用相应 CLI 的模型和工具。', 'Configure a provider in the desktop app or use a ChatGPT or SpaceXSI plan where OS credential storage is available. The plugin inherits DSH models. Local-agent bots use their own CLI model and tools.'],
    caveat: ['本地 CLI 类型的 Bot 不继承团队共享的连接器和能力包。切换普通模型与本地工具时会开启新的对话分段。私密 Bot 无法加入群聊，也不能担任主 Bot。', 'Local CLI bots do not inherit team connectors or capability packs. Switching between model and local-agent modes starts a new conversation segment. Private bots cannot join groups or serve as Main Bot.'],
    editions: [
      {
        id: 'app', label: ['独立桌面应用', 'Standalone desktop app'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', byok: 'yes', approval: 'yes', mcp: 'yes', skills: 'yes', memory: 'yes', parallel: 'yes', schedule: 'yes', background: 'yes', multi: 'yes', remote: 'yes', workflow: 'yes', files: 'yes', browser: 'yes', search: 'yes', export: 'yes', shell: 'yes' },
        note: ['应用内置固定版本的 DSH。浏览器登录与验证码交给用户处理。手机或即时通讯工具需要已配对且正在运行的主机。', 'The app bundles a pinned DSH version. Browser sign-ins and CAPTCHAs return control to you. Mobile and messaging access require a connected, running host.'], refs: [1, 2],
      },
      {
        id: 'plugin', condition: 'desktop-browser-and-office-runtime', label: ['DSH 插件', 'DSH plugin'], surfaces: ['web', 'desktop'],
        features: { free: 'yes', open: 'yes', byok: 'via', multi: 'yes', memory: 'yes', schedule: 'yes', parallel: 'yes', files: 'yes', browser: 'limited', export: 'limited' },
        note: ['DSH Web 可以检查和编辑已有 Office 文件，但没有内嵌浏览器面板。从头创建文档和渲染页面需要桌面环境。桌面插件可借助外部 Chromium 操作网页。', 'DSH Web can inspect and edit existing Office files but lacks the embedded browser panel. New documents and page rendering need a desktop environment. The desktop plugin can drive an external Chromium browser.'], refs: [1, 2],
      },
    ],
    tasks: [
      {
        title: ['每天收集资料，每周汇总', 'Gather daily, publish weekly'],
        body: ['安排资料 Bot 定时跟踪一组来源，编辑 Bot 在群聊中按周整理。让它们把引用、待查事项和交付状态写进群组，避免关键依据只留在各自的私聊里。', 'Schedule a research bot to follow selected sources and have an editor compile a weekly digest. Keep references, unresolved questions and status updates in the group so the editor can see the evidence.'], refs: [1],
      },
      {
        title: ['把修复和复核分给不同工具', 'Separate implementation from review'],
        body: ['将已登录的 Codex 和 Claude Code 分别设为本地 Bot。在群聊里分配修复与复核任务，指定不同目录或先后顺序，最后让管理员对照约定的验收条件收集证据。', 'Connect signed-in Codex and Claude Code as separate local bots. Assign the fix and review to different folders or run them in order. Ask the group admin to collect evidence against explicit acceptance criteria.'], refs: [1, 2],
      },
      {
        title: ['在原任务里切换上下文', 'Start fresh without losing the project record'],
        body: ['长期对话积累了无关细节时，等 Bot 空闲后用 /new-part 新建分段。新分段不带交接摘要，原历史、长期记忆和计划任务仍保留。处理无关项目时另建 Bot 更合适。', 'When a thread fills with stale details, use /new-part while the bot is idle. It starts without a handoff note while preserving history, memory and schedules. Use a separate bot for an unrelated project.'], refs: [1],
      },
    ],
    faqs: [
      { q: ['必须先装 DeepSeek Harness 吗？', 'Do I need to install DeepSeek Harness first?'], a: ['独立桌面应用自带运行环境。已有 DSH 工作区并想沿用模型设置时，再考虑插件方式。', 'The standalone app includes its runtime. Pick the plugin if you already maintain a DSH workspace and want to reuse its model setup.'] },
      { q: ['私密 Bot 能完全隔离敏感资料吗？', 'Does a private bot fully isolate sensitive data?'], a: ['私密设置限制团队中其他 Bot 访问其目录和记录。它仍能按权限使用网络和命令，调用远程模型也会发送内容，不能当作系统级沙箱。', 'Private mode limits other bots’ access to the folder and history. Shell and network permissions still apply and remote models still receive content. It offers no operating-system sandbox.'] },
    ],
    alternative: { slug: 'dsh-desktop', why: ['如果只想在现成模板中生成文档，Dataelem 客户端可省去配置团队角色的步骤。', 'For template-driven document creation, Dataelem’s client avoids the need to design a team of bots.'] },
    sources: [
      ['DS Bot · Fei-Craft', 'https://github.com/Fei-Craft/DS-Bot'],
      ['DS Bot · Plugin manual', 'https://github.com/Fei-Craft/DS-Bot/blob/main/ds-bot/README.md'],
    ],
  },
  {
    slug: 'grok-build', name: 'Grok Build CLI', maker: 'SpaceXSI', aliases: ['Grok Build', 'grok', 'Grok CLI', 'Grok Build TUI'], groups: ['code'], date: '2026-12-27',
    headline: ['在终端审计划，跟踪多条任务，再接入 CI', 'Plan in the terminal and carry repeatable tasks into CI'],
    summary: ['Grok Build CLI 是合并原 Grok CLI 与 Cursor agent CLI 后的终端工具。它保留交互式终端界面，能按状态查看会话、在改代码前审计划，也能把固定问题交给脚本执行。', 'Grok Build CLI combines the former Grok and Cursor agent CLIs. Its terminal dashboard groups sessions by status, Plan mode allows review before code changes, and scripts can run repeatable queries without an interactive session.'],
    cost: ['限量免费，Plus $8/月', 'Limited free tier · Plus $8/mo'],
    pricing: ['按美国个人新订阅的税前月价，Plus 为 8 美元，Premium 为 30 美元。自有模型的周额度与 Grok 共享。官方托管的第三方模型从 Premium 起开放，另扣预付余额。旧套餐沿用原计费规则。', 'For new US individual subscriptions, Plus costs $8 and Premium costs $30 per month before tax. First-party models share a weekly allowance with Grok. Hosted third-party models start at Premium and draw on prepaid credit. Legacy plans keep separate terms.'],
    models: ['可用官方账号或 API Key。终端设置另支持配置兼容 OpenAI 或 Anthropic Messages 的自带模型。使用自备服务前，先检查访问权限、接口协议和该服务的账单。', 'Sign in with a provider account or an API key. Terminal settings also cover custom OpenAI-compatible and Anthropic Messages routes. Verify your access, protocol and billing with the endpoint provider.'],
    caveat: ['官方已把 Cursor 桌面产品和终端产品纳入同一品牌。旧版命令、团队的升级权限以及套餐状态都可能不同，迁移前先辨别当前安装的 CLI 和账号类型。', 'The desktop product formerly called Cursor now shares the Grok Build brand. Identify your installed CLI and plan before migrating. Organization-managed users may need an administrator to unify plans first.'],
    editions: [
      {
        id: 'terminal', condition: 'account-quota-and-sandbox-opt-in', label: ['交互式终端', 'Interactive terminal'], surfaces: ['cli'],
        features: { free: 'limited', byok: 'yes', endpoint: 'yes', approval: 'yes', sandbox: 'limited', mcp: 'yes', skills: 'yes', hooks: 'yes', rules: 'yes', memory: 'yes', parallel: 'yes', repo: 'yes', files: 'yes', edit: 'yes', test: 'yes', shell: 'yes', sessions: 'yes', remote: 'yes', workflow: 'yes' },
        note: ['Free 仅提供有限用量，模型选项取决于账号。Plan 模式获批前只能修改 Markdown。文件系统沙箱需要单独开启，批准计划不会自动隔离文件。', 'Free usage is capped and model access depends on the account. Plan mode limits edits to Markdown before approval. Enable a filesystem sandbox separately from plan approval.'], refs: [1, 2, 3, 4, 6],
      },
      {
        id: 'headless', label: ['脚本模式', 'Headless mode'], surfaces: ['cli'],
        features: { byok: 'yes', repo: 'yes', ci: 'yes', export: 'yes' },
        note: ['可用非交互参数运行单个提示并输出流式 JSON。CI 任务需要可用的凭据和明确的文件权限策略。', 'Run a prompt noninteractively and stream JSON. CI jobs need credentials and an explicit file access policy.'], refs: [1, 5],
      },
    ],
    tasks: [
      { title: ['修改限流策略前先审影响面', 'Scope a rate-limit change'], body: ['指向入口文件，让 Plan 整理计数规则、错误响应和边界测试。确认是否兼容旧客户端后再批准写代码。验收时检查超过阈值和窗口重置两种情况。', 'Point Plan at the entry point and ask for counting rules, error responses and edge cases. Approve code changes after checking client compatibility. Verify both a request over the limit and a fresh window.'], refs: [1] },
      { title: ['处理多会话的等待请求', 'Unblock concurrent sessions'], body: ['同时调查测试失败和文档缺失时，用 Agent Dashboard 找出等待输入的会话。先检查所请求命令的目录和参数，再决定是否让它继续。', 'While investigating a test failure and missing docs, use the Agent Dashboard to find sessions waiting for input. Inspect the working directory and command arguments before allowing a run to continue.'], refs: [1, 2] },
      { title: ['把仓库结构说明接入流水线', 'Generate a repository map in CI'], body: ['在构建任务中通过 grok -p 请求入口文件与模块关系，选流式 JSON 交给下游处理。将输出当作审阅材料，构建是否成功仍以测试和编译结果为准。', 'Run grok -p in CI to list entry points and module relationships. Stream the result as JSON for downstream processing. Keep test and compiler output as the build gate and treat the map as review material.'], refs: [1, 5] },
    ],
    faqs: [
      { q: ['原来的 Cursor CLI 用户该看哪一版？', 'Which CLI should former Cursor users look for?'], a: ['官方迁移说明将原 agent CLI 和原 Grok CLI 引导至合并后的 Grok Build CLI，两者升级渠道不同。需要图形化编辑器时再看桌面产品。', 'Both the old agent CLI and the original Grok CLI have migration paths to Grok Build CLI. Follow the channel for your current installation. The desktop product covers editor workflows.'] },
      { q: ['Plus 套餐能直接选择第三方模型吗？', 'Does Plus include third-party models?'], a: ['新订阅的 Plus 档只提供限定设置的自有模型。官方托管的第三方模型从 Premium 起可用，费用从预付余额扣除。', 'Under the new subscription, Plus uses first-party models at fixed settings. Hosted third-party models require Premium or higher and consume prepaid credit.'] },
    ],
    alternative: { slug: 'cursor', why: ['需要在编辑器内追踪文件修改、沿用原 Cursor 项目时，查看同品牌桌面产品和迁移说明。', 'For editor-based changes and existing Cursor projects, compare the desktop workflow and its migration notes.'] },
    sources: [
      ['Grok Build · Terminal UI', 'https://docs.grok.com/build/overview'],
      ['Grok Build · CLI migration', 'https://docs.grok.com/build/whats-new'],
      ['Grok Build · Settings', 'https://docs.grok.com/build/settings/reference'],
      ['Grok Build · Pricing and legacy plans', 'https://docs.grok.com/build/agents-window/help/account-and-billing/pricing'],
      ['Grok Build · Headless mode', 'https://docs.grok.com/build/cli/headless-scripting'],
      ['SpaceXSI · Cursor and Grok Build', 'https://grok.com/news/cursor-is-now-grok-build'],
    ],
  },
  {
    slug: 'grok-app', name: 'Grok App', maker: 'RongleCat', aliases: ['RongleCat/grok-app', 'Grok App Desktop'], groups: ['code', 'manage'], date: '2026-12-27',
    headline: ['给本地 Grok CLI 加上看板、差异审阅和定时任务', 'Add a board, diff review and schedules to a local Grok CLI'],
    summary: ['Grok App 是 RongleCat 开发的第三方桌面客户端。它通过 ACP 驱动已安装的 Grok Build CLI，把多个项目的执行状态、会话分支和文件差异放进图形界面，适合经常切换项目的人。', 'Grok App is RongleCat’s independent desktop client for an installed Grok Build CLI. It uses ACP to expose project status, conversation branches and file diffs in one interface for developers switching between tasks.'],
    cost: ['MIT 客户端，推理另计', 'MIT client · inference separate'],
    pricing: ['客户端采用 MIT 协议。运行 Agent 需要可用的 Grok CLI 账号或兼容的服务配置，实际模型费由底层服务收取。安装桌面应用不会增加订阅额度。', 'The MIT client requires a working Grok CLI account or compatible provider setup. Model usage is billed by the underlying service. The desktop install adds no subscription allowance.'],
    models: ['通过本地 CLI 使用模型，可配置独立或共享的模型服务设置。自定义渠道有自己的用量和认证方式，切换前先核对正在使用的配置目录。', 'The local CLI makes model calls. Choose shared or independent provider settings. Custom routes have separate authentication and usage terms, so check which configuration is active before switching.'],
    caveat: ['这是第三方项目，与官方 Grok Build 桌面应用分开发布。仓库要求本机的 grok 能启动 ACP 会话。新版统一 CLI 与各客户端发行版的逐项兼容性仍待核实。', 'This third-party project ships separately from the official Grok Build desktop app. It requires a local grok binary that can start an ACP session. Compatibility across every unified CLI and client release remains unverified.'],
    editions: [
      {
        id: 'desktop', condition: 'linked-worktree-discovery', label: ['第三方桌面客户端', 'Third-party desktop client'], surfaces: ['desktop'],
        features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', approval: 'via', sandbox: 'via', mcp: 'via', skills: 'via', hooks: 'via', parallel: 'yes', background: 'yes', schedule: 'yes', repo: 'yes', edit: 'yes', shell: 'via', review: 'yes', git: 'yes', worktree: 'limited', rollback: 'yes', sessions: 'yes', files: 'yes', browser: 'yes' },
        note: ['适用于 macOS、Windows 和 Linux。客户端能识别已有 Git 工作树，工具执行与权限由底层 CLI 处理。仅成功打开窗口不足以证明 Agent 已连接。', 'Available on macOS, Windows and Linux. The client discovers linked Git worktrees. The CLI handles execution and permissions. Verify the agent connection separately from the window opening.'], refs: [1, 2],
      },
      {
        id: 'mirror', label: ['移动镜像与消息桥', 'Mobile mirror and messaging'], surfaces: ['mobile', 'web'],
        features: { sessions: 'via', remote: 'yes' },
        note: ['移动浏览器和消息渠道连接正在运行的桌面进程。发送项目内容前，先检查当前绑定的项目和会话。', 'The mobile browser and messaging bridges connect to the running desktop process. Verify which project and session are active before sending project details.'], refs: [1],
      },
    ],
    tasks: [
      { title: ['从同一轮回答尝试两个方案', 'Branch from one answer'], body: ['保留原方案，从某轮回答分叉出另一条会话尝试不同实现。若两个分支都会写代码，先切换到各自的 Git 工作树，避免会话分开但文件仍被交叉修改。', 'Keep the initial proposal and fork an answer to explore another approach. If both branches will write code, switch to separate linked worktrees first so the sessions do not overwrite each other’s files.'], refs: [1] },
      { title: ['只保留需要的文件修改', 'Keep only the intended edits'], body: ['对照任务时间线和 Git 差异逐个核对文件。保留目标修复，单独处理无关的格式调整。撤销整份文件前，先确认其中没有自己的未提交改动。', 'Compare the task timeline with the Git diff file by file. Keep the fix and separate unrelated formatting changes. Before reverting a file, check for your own uncommitted work.'], refs: [1] },
      { title: ['安排一次重复检查', 'Schedule a recurring check'], body: ['把每周待办整理设为周期任务，在执行日志中检查启动时间和结果。需要人工确认时通过消息渠道返回对应会话，先核对任务归属再审批。', 'Schedule a recurring backlog summary and inspect run times and results in the automation log. When a step needs attention, return through a connected messaging channel and check the target session before approval.'], refs: [1, 2] },
    ],
    faqs: [
      { q: ['已有官方 Grok 桌面版还需要这个客户端吗？', 'Do I need this alongside the official desktop app?'], a: ['若只用官方编辑器，可以继续原工作流。希望围绕本地 Grok CLI 增加看板、分叉和消息桥时，这个独立客户端才有明确用途。', 'Keep the official editor if that covers your workflow. This client is most useful when you want a board, branching and messaging bridges around a local Grok CLI.'] },
      { q: ['桌面界面能打开，为什么发不出任务？', 'Why can the app open but fail to start a task?'], a: ['先验证本机 grok 的安装和登录状态，再检查客户端是否能启动 grok agent stdio，以及所选服务配置是否有效。', 'Check the local grok installation and sign-in first. Then verify that the app can launch grok agent stdio and that the selected provider configuration works.'] },
    ],
    alternative: { slug: 'grok-build', why: ['主要在终端或 CI 中执行任务时，直接使用官方 CLI，减少客户端与协议版本之间的依赖。', 'For terminal or CI work, the official CLI removes the extra dependency on a desktop client and its protocol version.'] },
    sources: [
      ['Grok App · RongleCat', 'https://github.com/RongleCat/grok-app'],
      ['Grok App · Setup and features', 'https://github.com/RongleCat/grok-app/blob/main/README_EN.md'],
      ['Grok Build · CLI migration', 'https://docs.grok.com/build/whats-new'],
    ],
  },
  {
    slug: 'kiro-crew', name: 'Kiro Crew', maker: 'Kiro', aliases: ['KiroCrew', 'kirocrew'], groups: ['manage', 'code'], date: '2026-12-27',
    headline: ['让定时任务、审批记录和项目经验跨会话保留', 'Carry schedules, approvals and project lessons across sessions'],
    summary: ['Kiro Crew 把会话、记忆和定时任务保存在常驻的 Gateway 上。桌面应用、浏览器和命令行都能接续同一套工作，适合按计划检查项目、执行长任务并在关键步骤等待人工审批。', 'Kiro Crew keeps sessions, memory and schedules on a persistent gateway. Use its desktop app, browser dashboard or CLI to monitor recurring checks and long-running tasks that need occasional human decisions.'],
    cost: ['Apache 2.0 开源', 'Apache 2.0'],
    pricing: ['Crew 以 Apache 2.0 发布。模型请求使用对应 Kiro 账号或其他执行工具的额度，自托管主机费用另计。固定脚本可以按计划运行而不调用模型。', 'Crew ships under Apache 2.0. Model calls use your Kiro account or selected runtime, and you supply the host. Scheduled deterministic scripts can run without model calls.'],
    models: ['默认由随附的 KAS 引擎执行，使用 Crew 自己的 Kiro 登录，也可配置 Kiro API Key。切换其他受支持的 ACP 执行工具后，可选模型与工具随之变化。', 'The bundled KAS engine uses Crew’s Kiro sign-in or a Kiro API key. Switching to another supported ACP runtime changes the available models and tools.'],
    caveat: ['同一个 Gateway 上采用 Crew 登录的会话、子任务和定时任务共用账号。切换账号前应先暂停相关自动任务、等当前执行结束，否则计费可能跨越两个账号。', 'Chats, child tasks and schedules using the gateway’s Crew sign-in share an account. Pause relevant schedules and finish active runs before switching to avoid charges across two accounts.'],
    editions: [
      {
        id: 'kas', condition: 'kiro-key-and-host-sandbox', label: ['Gateway 与 KAS 引擎', 'Gateway with KAS'], surfaces: ['desktop', 'web', 'cli'],
        features: { free: 'yes', open: 'yes', byok: 'limited', approval: 'yes', sandbox: 'limited', mcp: 'yes', skills: 'yes', hooks: 'yes', memory: 'yes', subagents: 'yes', parallel: 'yes', schedule: 'yes', background: 'yes', repo: 'yes', edit: 'via', shell: 'via', test: 'via', sessions: 'yes', remote: 'yes', workflow: 'yes' },
        note: ['KAS 支持 Kiro 密钥，操作系统沙箱取决于主机环境。多端访问共用 Gateway，定时任务执行时主机必须在线。', 'KAS accepts Kiro keys. OS sandbox support depends on the host. Clients share the gateway, which must be running when scheduled jobs are due.'], refs: [1, 2, 3, 4],
      },
    ],
    tasks: [
      { title: ['每天只汇报需要判断的问题', 'Reserve the daily brief for decisions'], body: ['按团队时区安排脚本收集构建结果。对固定状态判断直接用脚本，需要解释异常原因时再安排 Agent 汇总失败记录。通过面板检查运行时间和审批请求。', 'Schedule a script to collect builds in the team’s time zone. Use the script for predictable status checks and request an agent summary when failures need interpretation. Inspect run times and approvals in the dashboard.'], refs: [1, 2] },
      { title: ['分阶段执行迁移', 'Make a migration resumable'], body: ['给出迁移清单，要求先验证一个模块，通过后再继续下一项。任务记录检查点，重启后可根据已有进度继续。验收时保留具体的测试命令、输出和停止条件。', 'Start with a migration checklist and require verification of one module before continuing. Checkpoints preserve progress across restarts. Include the actual test command, output and stop condition in the acceptance criteria.'], refs: [1, 2] },
      { title: ['把纠正限定在出错的仓库', 'Keep a correction scoped to one repository'], body: ['某个仓库依赖专用构建命令时，把修正记为仓库级经验。若同一流程反复出现，再审阅生成的技能，删除过时参数，防止这条规则干扰其他项目。', 'Save a special build command as a repository-specific lesson. If it becomes a recurring procedure, review the proposed skill and remove obsolete parameters so the rule stays relevant to that project.'], refs: [2] },
    ],
    faqs: [
      { q: ['Kiro Crew 必须预装 Kiro CLI 吗？', 'Does Crew depend on Kiro CLI?'], a: ['默认 KAS 随 Crew 一同提供。旧配置中的 kiro 选择也由 KAS 执行。选其他 ACP 工具时，按对应说明安装和登录。', 'Crew bundles KAS. A saved kiro backend choice also runs on KAS. Other ACP runtimes have their own setup and sign-in requirements.'] },
      { q: ['关闭电脑后，任务还能执行吗？', 'Will tasks run when my laptop is off?'], a: ['任务取决于 Gateway 所在机器。如果它运行在常开的服务器上，可以关闭笔记本客户端。若 Gateway 就在笔记本上，关机后无法继续执行。', 'It depends on where your gateway runs. You can close a laptop client if a server hosts the gateway. A gateway on a powered-off laptop cannot execute jobs.'] },
    ],
    alternative: { slug: 'ds-bot', why: ['更习惯通过群聊指派角色、追踪多人待办时，比较 DS Bot 的团队与群组机制。', 'For role assignments and shared to-dos in a group conversation, compare DS Bot.'] },
    sources: [
      ['Kiro · Crew', 'https://kiro.dev/docs/crew/'],
      ['Kiro Crew · Capabilities', 'https://github.com/kirodotdev/KiroCrew'],
      ['Kiro Crew · KAS sign-in', 'https://github.com/kirodotdev/KiroCrew/blob/main/src/kiro_crew/docs/getting-started.md'],
      ['Kiro Crew · Runtime architecture', 'https://github.com/kirodotdev/KiroCrew/blob/main/docs/architecture/overview.md'],
    ],
  },
  {
    slug: 't3-code', name: 'T3 Code', maker: 'T3 Tools', aliases: ['t3code', 'T3 Code Remote', 't3'], groups: ['manage', 'code'], date: '2026-12-27',
    headline: ['让 Claude 和 Codex 分工，在手机上审批下一步', 'Delegate across Claude and Codex and approve steps by phone'],
    summary: ['T3 Code 让同一台电脑上的多种编程 Agent 共用一套会话界面。开发者可以把实现和审查分给不同工具，在独立工作树里比较修改，再通过桌面、网页或手机接续处理。', 'T3 Code connects coding agents on your machine to a common thread view. Assign implementation and review to different tools, compare changes in separate worktrees and pick up the same work on desktop, web or phone.'],
    cost: ['应用免费，模型另计', 'Free app · bring your agents'],
    pricing: ['T3 Code 采用 MIT 协议，模型费用由已接入的工具收取。免费 T3 Connect 账号可连接 3 台主机，手机与浏览器不占名额。也可自托管或使用局域网、Tailscale。', 'The MIT app is free. Your agents bill model usage separately. Free T3 Connect accounts link up to three hosts, excluding phones and browsers. Self-hosting, LAN and Tailscale are alternatives.'],
    models: ['至少需要一种可用的执行工具。Claude Code、Codex、OpenCode、Pi 和 ACP 工具各用自己的登录与模型目录。委派时可以指定另一种模型，主会话仍沿用原选择。', 'Connect at least one working agent. Claude Code, Codex, OpenCode, Pi and ACP agents each bring their own authentication and model list. Choose a different model for a delegation without changing the parent thread.'],
    caveat: ['官方权限文档列出的新会话默认值为 Full access，项目配置和组织策略可覆盖。对生产仓库先确认权限，若希望每次写入或执行命令前询问，选择 Supervised 并检查执行工具的例外。', 'The documented default for new threads is Full access, subject to project settings and organization policies. Check permissions before opening a production repository. Use Supervised for prompts and review provider-specific exceptions.'],
    editions: [
      {
        id: 'host', condition: 'provider-approvals-and-optional-worktree', label: ['主机与桌面工作区', 'Host and desktop workspace'], surfaces: ['desktop', 'web', 'cli'],
        features: { free: 'yes', open: 'yes', byok: 'via', approval: 'limited', mcp: 'yes', subagents: 'yes', parallel: 'yes', repo: 'yes', edit: 'via', shell: 'via', test: 'via', review: 'yes', git: 'yes', worktree: 'yes', isolation: 'limited', multi: 'yes', sessions: 'yes', remote: 'yes' },
        note: ['每条会话可选单独的 Git 工作树，子任务权限不能超过父任务。Auto 模式依赖执行工具提供自动审查，不支持时回退为询问。', 'Choose a separate Git worktree per thread. Delegated tasks cannot exceed the parent’s permissions. Auto mode relies on provider review and falls back to prompts when unsupported.'], refs: [1, 2, 3, 4, 6],
      },
      {
        id: 'phone', label: ['iOS 与 Android 遥控端', 'iOS and Android remote'], surfaces: ['mobile'],
        features: { remote: 'yes', approval: 'yes', sessions: 'yes', review: 'yes', edit: 'via', shell: 'via' },
        note: ['先把手机连接到运行中的主机。可以查看 PR、回复会话与处理审批，代码和执行环境仍留在主机。', 'Connect the phone to a running host to review PRs, direct a thread and approve requests. The checkout and tools stay on the host.'], refs: [2, 5],
      },
    ],
    tasks: [
      { title: ['让另一个模型做独立复核', 'Request an independent review'], body: ['让 Claude Code 修改一处接口，再把差异和验收标准交给 Codex。需要改代码验证另一种方案时给子任务单独的工作树，回到父会话查看结论和审批请求。', 'Have Claude Code change an interface and pass the diff and acceptance criteria to Codex. Give the child its own worktree if it needs to test another patch. Return to the parent for findings and approval requests.'], refs: [1, 3] },
      { title: ['在外面处理等待中的命令', 'Respond to a blocked command remotely'], body: ['离开工位前把会话设为 Supervised，连接手机。收到请求后检查目标工作树和命令，再选择是否批准。长期允许的工具授权可在项目设置中撤回。', 'Set a thread to Supervised before leaving the desk and connect your phone. Verify the worktree and command before deciding. Previously remembered tool approvals can be revoked in settings.'], refs: [4, 5] },
      { title: ['让工作在另一台机器上继续', 'Move a task to the right machine'], body: ['需要另一套编译环境时，向已关联的主机委派任务。先通过只读视图查看执行进度，需要直接操作或查看远程生成的文件时，再连接目标主机。', 'Delegate a build to a linked machine with the right toolchain. Follow progress from the read-only view and connect directly to interact or inspect files produced on the target host.'], refs: [3, 5] },
    ],
    faqs: [
      { q: ['只安装 T3 Code 能直接生成代码吗？', 'Can T3 Code generate code on its own?'], a: ['还要配置至少一个执行工具并完成认证。T3 Code 管理会话、委派和 Git 操作，模型请求交给所选工具。', 'Set up and authenticate at least one agent first. T3 Code manages threads, delegation and Git operations. The chosen runtime makes model requests.'] },
      { q: ['停止父任务后，委派出去的工作还会运行吗？', 'What happens when I stop a parent thread?'], a: ['按下 Stop 会同时停止它通过 T3 委派的子任务。需要保留子任务结果时，先等它完成再归档父会话。', 'Stop also halts T3-delegated subagents. Wait for the delegated task to finish before archiving the parent if you need its result.'] },
    ],
    alternative: { slug: 'orca', why: ['更关注按工单创建工作树、在内置浏览器中圈定页面问题时，可以比较 Orca。', 'Compare Orca if you want issue-based worktrees and a browser for pointing out UI defects.'] },
    sources: [
      ['T3 Code · User guide', 'https://t3.codes/docs'],
      ['T3 Code · FAQ', 'https://t3.codes/docs/faq'],
      ['T3 Code · Delegation', 'https://t3.codes/docs/subagents'],
      ['T3 Code · Permissions', 'https://t3.codes/docs/permission-modes'],
      ['T3 Code · Remote access', 'https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md'],
      ['T3 Code · MCP', 'https://t3.codes/docs/outside-agents'],
    ],
  },
  {
    slug: 'orca', name: 'Orca', maker: 'Stably AI', aliases: ['Orca IDE', 'stablyai/orca', 'orca.dev'], groups: ['code', 'manage'], date: '2026-12-27',
    headline: ['按任务分开 Git 工作树，在差异上逐行反馈', 'Separate tasks by worktree and send line-level feedback'],
    summary: ['Orca 是围绕 Git 工作树设计的多 Agent 开发环境。开发者可以让不同工具同时处理多个分支，在内置浏览器里定位页面问题，再把代码审阅意见发回对应会话。', 'Orca is a development environment built around Git worktrees. Run different agents on parallel branches, inspect a page in the built-in browser and send code review notes back to the session responsible.'],
    cost: ['MIT 开源，主机自备', 'MIT · bring your own host'],
    pricing: ['Orca 免费开源。已有编程工具继续使用自己的订阅或 API 账号。选择远程主机、按工作区创建云虚拟机时，计算资源由你或团队提供并承担费用。', 'Orca is free under MIT. Agents continue to use their own plans or API accounts. You or your team provide and pay for remote hosts and per-workspace cloud machines.'],
    models: ['接入 Claude Code、Codex、Cursor CLI、Pi、OpenCode 等执行工具。会话使用所选工具的模型与认证，工具对结构化对话、终端和远程模式的支持各有差异。', 'Bring agents such as Claude Code, Codex, Cursor CLI, Pi and OpenCode. The selected agent supplies models and authentication. Structured chat, terminal and remote support vary by runtime.'],
    caveat: ['工作树分开代码目录，仍可能共用端口、数据库和测试账号。两条任务都要启动服务时，先分好端口与测试数据，再并行运行。', 'Worktrees separate checkouts. Ports, databases and test accounts can still collide. Assign separate ports and fixtures before starting two services in parallel.'],
    editions: [
      {
        id: 'desktop', condition: 'worktree-files-only', label: ['桌面开发环境', 'Desktop IDE'], surfaces: ['desktop', 'ide', 'cli'],
        features: { free: 'yes', open: 'yes', byok: 'via', parallel: 'yes', schedule: 'yes', repo: 'yes', edit: 'via', test: 'via', shell: 'yes', review: 'yes', git: 'yes', worktree: 'yes', multi: 'yes', sessions: 'yes', isolation: 'limited', files: 'yes', browser: 'yes' },
        note: ['本机可用结构化聊天或终端运行工具。结构化聊天需要对应的适配，其他工具可通过终端运行。独立工作树提供文件层面的分离。', 'Run an agent in structured chat or a terminal locally. Structured chat needs a matching integration. Other agents can run in a terminal. Worktree separation is at the file level.'], refs: [1, 2, 3, 4],
      },
      {
        id: 'remote', condition: 'dedicated-workspace-vm', label: ['远程执行与手机伴侣', 'Remote runtime and mobile companion'], surfaces: ['mobile', 'cloud'],
        features: { remote: 'yes', sessions: 'yes', files: 'yes', multi: 'yes', worktree: 'via', sandbox: 'limited', isolation: 'limited' },
        note: ['连接 SSH 主机或 Orca Server 可以继续远程任务。需要虚拟机级别的隔离时，要用自己的云账号为每个工作区单独创建环境。手机伴侣仍在 Beta 阶段。', 'Resume remote work on an SSH host or Orca Server. For VM-level isolation, provision a separate environment per workspace in your own cloud account. The mobile companion is in beta.'], refs: [5, 6],
      },
    ],
    tasks: [
      { title: ['同时推进新功能和紧急修复', 'Work on a feature and a hotfix together'], body: ['从稳定分支开一个修复工作树，保留正在开发的新功能目录。给两个 Agent 分别指定分支，在各自的目录运行测试。合并前检查两边是否修改了相同的接口。', 'Create a hotfix worktree from the stable branch while leaving feature work in place. Assign each agent a branch and run tests in its checkout. Check for overlapping API changes before merging.'], refs: [1, 3] },
      { title: ['把页面错位交给对应会话', 'Point the agent to a layout defect'], body: ['在内置浏览器中选中错位元素，用 Design Mode 获取选择器、HTML 和样式。把这些线索连同复现宽度交给负责前端的会话，修复后按相同窗口宽度复查。', 'Select the misplaced element in Design Mode to capture its selector, markup and styles. Send that context and the viewport width to the frontend session. Recheck the patch at the same width.'], refs: [2] },
      { title: ['一次发回多处审查意见', 'Return a batch of review comments'], body: ['在差异视图按行标注错误处理、命名或遗漏的测试。审完后把意见合成一次请求发给目标 Agent，让它在清楚所有约束后统一修订，再逐条检查结果。', 'Pin notes on error handling, naming and missing tests to exact lines in the diff. Send them as a batch so the agent sees all constraints together, then verify each requested correction.'], refs: [7] },
    ],
    faqs: [
      { q: ['Orca 只能用 Claude Code 与 Codex 吗？', 'Is Orca limited to Claude Code and Codex?'], a: ['官方聊天界面也覆盖 Pi、OMP、OpenCode、Kimi Code 等。具体能用哪种会话界面，还要看工具和连接方式。', 'Structured chat also covers Pi, OMP, OpenCode, Kimi Code and others. Check the agent and connection type to see which interface is available.'] },
      { q: ['笔记本休眠后任务会停止吗？', 'Can work continue while my laptop sleeps?'], a: ['本地工作树依赖本机在线。把代理和文件放到常开的远程主机上，任务才可以脱离这台笔记本继续。', 'Local worktrees depend on the laptop. Use an always-on remote host for both the agent and its files if you need work to continue independently.'] },
    ],
    alternative: { slug: 't3-code', why: ['若重点是同一条任务跨工具委派，以及从手机审批命令，可以比较 T3 Code 的主从会话。', 'Compare T3 Code for cross-provider delegation within a thread and command approvals from a phone.'] },
    sources: [
      ['Orca · Stably AI', 'https://orca.dev/docs'],
      ['Orca · Features and license', 'https://github.com/stablyai/orca'],
      ['Orca · Git worktrees', 'https://orca.dev/docs/model/worktrees'],
      ['Orca · Chat UI', 'https://orca.dev/docs/agents/native-chat'],
      ['Orca · Deployment options', 'https://orca.dev/docs/ways-to-run'],
      ['Orca · Mobile companion', 'https://orca.dev/docs/mobile'],
      ['Orca · Annotate AI Diff', 'https://orca.dev/docs/review/annotate-ai-diff'],
    ],
  },
  {
    slug: 'oh-my-pi', name: 'oh-my-pi', maker: 'Stencil Labs', aliases: ['omp', 'Oh My Pi', 'can1357/oh-my-pi'], groups: ['code'], date: '2026-12-27',
    headline: ['在终端里用语言服务、调试器和并行子任务改代码', 'Bring language servers, debugging and parallel tasks to the terminal'],
    summary: ['oh-my-pi 是 Stencil Labs 独立维护的 Pi 分支，命令为 omp。它把跨文件重命名、断点调试、结构化搜索和多任务委派放进终端，适合常在大仓库里追踪引用与运行时问题的开发者。', 'oh-my-pi is a Pi fork maintained by Stencil Labs and launched with omp. It brings cross-file renames, breakpoint debugging, structural search and task delegation to developers investigating large repositories from a terminal.'],
    cost: ['MIT 开源，支持本地模型', 'MIT · local models supported'],
    pricing: ['工具以 MIT 协议发布。可接入已有的 Kimi Code、MiniMax Coding Plan 或 GLM Coding Plan 等套餐，也可以自费使用模型 API 或运行本地推理服务。每个并行任务都可能产生调用。', 'The MIT tool can use eligible Kimi Code, MiniMax Coding Plan or GLM Coding Plan access, metered APIs or self-hosted inference. Parallel workers can each generate usage.'],
    models: ['支持按角色选择模型和配置兼容 OpenAI 的端点。本地服务可选 Ollama、LM Studio、llama.cpp 或 vLLM。配置后先核对模型列表，再用小任务检查工具调用。', 'Select models by role or configure an OpenAI-compatible endpoint. Local choices include Ollama, LM Studio, llama.cpp and vLLM. Check model discovery and run a small tool call before a larger task.'],
    plan: 'kimi',
    caveat: ['语言服务和调试操作依赖项目环境。若找不到编译器、语言服务器或调试适配器，先处理工具链。并行写入要显式确认工作树隔离。', 'Code intelligence and debugging depend on the project toolchain. Check compiler, language server and debug adapter availability first. Confirm worktree isolation before assigning concurrent edits.'],
    editions: [
      {
        id: 'cli', condition: 'memory-backend-and-optional-worktree', plan: 'kimi', label: ['omp 终端', 'omp terminal'], surfaces: ['cli'],
        features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', mcp: 'yes', skills: 'yes', rules: 'yes', memory: 'limited', subagents: 'yes', parallel: 'yes', background: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', test: 'yes', git: 'yes', worktree: 'yes', isolation: 'limited', sessions: 'yes', files: 'yes', search: 'yes', analysis: 'yes' },
        note: ['交互终端和单次提示共用同一套工具。记忆能力需选择相应后端。工作树隔离可按任务启用，工程诊断可能执行项目配置的检查程序。', 'Interactive and single-prompt runs share the toolset. Memory needs a configured backend. Worktree isolation is optional per task, and workspace diagnostics can run project-defined checks.'], refs: [1, 2, 3],
      },
      {
        id: 'acp', label: ['编辑器 ACP 接入', 'ACP editor connection'], surfaces: ['ide'],
        features: { approval: 'via', edit: 'via', shell: 'via', files: 'via' },
        note: ['在支持 ACP 的编辑器中调用 omp。由编辑器声明可用的文件与终端能力，支持的写入请求通过客户端处理权限。', 'Connect omp to an ACP editor. The editor advertises file and terminal capabilities and handles permission requests for supported writes.'], refs: [1],
      },
    ],
    tasks: [
      { title: ['在多个模块里改一个导出名称', 'Rename an export across modules'], body: ['先让语言服务列出符号引用，再生成重命名改动。检查别名导入与重导出是否同步，最后运行项目的类型检查。遇到字符串拼接的动态引用时，还要补查实际运行路径。', 'Find symbol references through the language server, then request the rename. Inspect aliases and re-exports and run the project type checker. Check runtime paths separately for references constructed from strings.'], refs: [1, 2] },
      { title: ['定位只在某组输入下出现的错误', 'Trace a failure tied to one input'], body: ['保留最小复现用例，让 Agent 通过调试适配器停在分支前，检查变量和调用栈。对照正常输入定位第一次分歧，把异常样例转换成回归测试。', 'Keep a minimal failing case and use a debug adapter to pause before the branch. Inspect variables and stack frames, compare a passing input and turn the first divergence into a regression test.'], refs: [1] },
      { title: ['让两组子任务返回可对照的结果', 'Collect comparable results from parallel workers'], body: ['把组件导出和路由注册分别交给两个 Worker，要求按路径、符号名、异常原因返回结构化结果。若要同时修复，指定独立工作树，最后由主任务检查合并后的引用关系。', 'Assign component exports and route registration to separate workers. Request structured results with path, symbol and failure reason. For concurrent fixes, use separate worktrees and verify the combined references in the parent task.'], refs: [1] },
    ],
    faqs: [
      { q: ['oh-my-pi 是要装进 Pi 的插件吗？', 'Is oh-my-pi a plugin for Pi?'], a: ['它是独立发布的分支，有自己的 omp 命令、工具和配置。可以单独安装，无须先给 Pi 装扩展。', 'It is a separately released fork with its own omp command, tools and configuration. Install it directly without adding a Pi extension.'] },
      { q: ['可以沿用其他客户端的项目配置吗？', 'Can omp reuse another agent’s project setup?'], a: ['可发现项目里的 AGENTS.md、CLAUDE.md 和部分客户端的技能或 MCP 配置。项目外的个人配置需单独确认，不宜假设所有工具都已迁入。', 'It discovers AGENTS.md, CLAUDE.md and supported project-level skills and MCP settings. Check personal configuration outside the project separately before relying on a tool.'] },
    ],
    alternative: { slug: 'pi', why: ['希望从少量基础工具开始，按项目需要自己添加扩展时，可以比较上游 Pi。', 'Choose the upstream Pi workflow if you prefer a smaller initial toolset and project-specific extensions.'] },
    sources: [
      ['oh-my-pi · Stencil Labs', 'https://github.com/can1357/oh-my-pi'],
      ['OMP · Language servers', 'https://github.com/can1357/oh-my-pi/blob/main/docs/lsp-config.md'],
      ['OMP · Session operations', 'https://github.com/can1357/oh-my-pi/blob/main/docs/session-operations-export-share-fork-resume.md'],
    ],
  },
]
