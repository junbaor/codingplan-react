/**
 * [INPUT]: 依赖 agent-schema 及厂商文档、项目仓库、定价页
 * [OUTPUT]: coreReviews，提供 Qoder、Pi、Muse Code、ZCode 的双语功能评测与来源
 * [POS]: data 的地区、多端与终端工具评测，供目录、对比与详情共用
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import type { AgentReview } from './agent-schema'

export const coreReviews: AgentReview[] = [
  {
    slug: 'qoder', name: 'Qoder', maker: 'Alibaba', aliases: ['Qoder CN', 'qodercn', 'Qoder CLI', 'Qoder IDE'], groups: ['code', 'manage'], date: '2026-12-27',
    headline: ['在 IDE、终端与桌面间分配任务', 'Split work across your editor, terminal and desktop'],
    summary: ['Qoder 适合已有模型订阅、又想在编辑器里读代码和改文件的团队。选型时先看任务在哪里运行。即使使用同一账号，本地对话、云端自动化和知识库生成的计费方式也可能不同。', 'Qoder suits teams that want to use an existing model plan while navigating and changing a repository. Where a task runs matters. Local chat, cloud automation and repository documentation can use different billing paths on the same account.'],
    cost: ['免费版 / 订阅', 'Free tier / paid'],
    pricing: ['国际版提供 Free，Lite、Pro、Pro+、Ultra 月价分别为 10、20、60、200 美元。国内版单独销售，个人基础版 IDE 自带密钥属于限时体验。模型厂商费用与 Qoder Credits 分开结算。', 'The international service offers Free and monthly Lite, Pro, Pro+ and Ultra plans at $10, $20, $60 and $200. China has separate terms, including a limited-time IDE key trial for Basic users. Provider charges are separate from Qoder Credits.'],
    models: ['国内 IDE 的自定义模型目录包括百炼、智谱、Kimi、MiniMax、DeepSeek 等。国际桌面端支持在模型设置中授权百炼 Token Plan。实际可选项受客户端、任务类型和账号策略限制。', 'The China IDE lists providers including Bailian, Zhipu, Kimi, MiniMax and DeepSeek. The international desktop app can authorize a Bailian Token Plan. The current client, task and account policy determine the actual choices.'],
    plan: 'aliyun',
    caveat: ['如果要把团队的流水线都切到个人 API Key，先检查执行身份。国内 CLI 的服务账号不启用个人自定义供应商，云端任务也要另查模型目录。', 'Check the execution identity before budgeting for a team pipeline. Qoder CLI CN service accounts disable personal providers, and cloud tasks have a separate model catalog.'],
    editions: [
      { id: 'cn', condition: 'pro-or-basic-trial', label: ['Qoder CN 国内版 IDE', 'Qoder CN · China IDE'], surfaces: ['ide'], region: 'cn', tier: ['专业版 / 基础版限时体验', 'Pro / limited Basic trial'], features: { byok: 'limited', repo: 'yes', edit: 'yes', knowledge: 'yes' }, note: ['在模型设置中添加供应商和密钥。基础版资格看当前账号，Repo Wiki 仍可能扣除 Qoder Credits。', 'Add the provider and key in model settings. Basic access is temporary. Repo Wiki can still spend Qoder Credits.'], refs: [2] },
      { id: 'cn-cli', condition: 'personal-only', label: ['国内版 CLI · qodercn', 'China CLI · qodercn'], region: 'cn', surfaces: ['cli'], tier: ['个人账号', 'Personal account'], features: { byok: 'limited', shell: 'yes', edit: 'yes' }, note: ['个人账号在 /model 的 Custom 页签选择供应商。切换服务账号后，模型请求改走组织授权。', 'Personal accounts use the Custom tab under /model. Service accounts route requests through the organization.'], refs: [3] },
      { id: 'global', label: ['国际版 IDE', 'International IDE'], region: 'global', surfaces: ['ide'], features: { byok: 'yes', free: 'yes', edit: 'yes', repo: 'yes' }, note: ['Free 包含有限补全与自带密钥入口。对话中先确认正在使用自定义模型，避免混用订阅额度。', 'Free includes limited completions and key access. Check the active model in chat before relying on external billing.'], refs: [1, 5] },
      { id: 'global-cli', label: ['国际版 Qoder CLI', 'International Qoder CLI'], surfaces: ['cli'], region: 'global', features: { byok: 'limited', repo: 'yes', edit: 'yes', shell: 'yes', mcp: 'yes', skills: 'yes', hooks: 'yes', approval: 'yes', subagents: 'yes' }, condition: 'provider-catalog', note: ['终端可读写仓库并在关键操作前请求确认。用 /model 的 Custom 页签添加向导支持的模型。', 'Read and edit a repository from the terminal with approval prompts for sensitive actions. Add eligible models under Custom in /model.'], refs: [6, 7] },
      { id: 'desktop', condition: 'local-or-supported-ssh', plan: 'aliyun', label: ['国际版桌面应用', 'International desktop'], region: 'global', surfaces: ['desktop'], features: { byok: 'limited', workflow: 'yes', remote: 'limited', edit: 'yes', repo: 'yes' }, note: ['个人模型可用于支持的本地任务和部分 SSH 任务。云端协作与云端自动化使用云端目录。', 'Personal models apply to supported local and some SSH tasks. Collaboration and automations in the cloud use the cloud catalog.'], refs: [4] },
    ],
    tasks: [
      { title: ['已有百炼订阅，怎样避免重复付费？', 'Use an existing Bailian plan'], body: ['先在桌面端模型设置里完成授权。新建本地任务时确认模型名称，再执行小范围改动。若改成云端协作，重新选择可用模型，分别核对厂商用量和 Qoder 消耗。', 'Authorize Bailian in desktop model settings. Start a local task and check its selected model before a small patch. When moving the task to cloud collaboration, check the available catalog again and reconcile both usage meters.'], refs: [4, 1] },
      { title: ['为新成员生成代码库说明', 'Budget for repository documentation'], body: ['新成员可以先用自定义模型询问一个模块的入口。需要全仓说明时再生成 Repo Wiki。国内 IDE 对 Wiki 使用固定模型，先看扣费提示，再决定是否生成。', 'Use a custom model to trace one module first. Generate Repo Wiki when the team needs a broader map. The China IDE uses a fixed model for this step, so review its Credits prompt before proceeding.'], refs: [2] },
      { title: ['区分个人终端与自动化账号', 'Move from a personal shell to automation'], body: ['个人终端通过向导验证密钥，切换模型后再运行任务。团队脚本先核对账号身份和组织授权。把个人配置复制给服务账号并不能复现相同的计费路径。', 'Verify a key with the CLI wizard, then switch to the model. For team scripts, check the service identity and organization entitlement. Copying personal settings alone will not reproduce the billing route.'], refs: [3] },
    ],
    faqs: [
      { q: ['Qoder CN 的 IDE 可以接自己的 API Key 吗？', 'Can I use my own key in the Qoder CN IDE?'], a: ['可以，个人专业版支持，个人基础版有阶段性体验。供应商和模型必须出现在添加窗口中。', 'Yes for personal Pro accounts, with temporary access on Basic. The provider and model must appear in the setup dialog.'] },
      { q: ['国际版 Free 和国内版基础版权益一样吗？', 'Does Free have the same terms in both regions?'], a: ['分别核对。国际版价目表列出了 BYOK，国内 IDE 文档对基础版注明限时体验。', 'Check each region separately. The global price table lists BYOK on Free. The China IDE guide describes a temporary trial on Basic.'] },
    ],
    alternative: { slug: 'opencode', why: ['如果核心需求是接入自己的模型端点，先比较 OpenCode 的供应商配置方式。', 'Compare OpenCode if configuring a provider endpoint in your own project matters most.'] },
    sources: [['Qoder · Pricing', 'https://docs.qoder.com/account/pricing'], ['Qoder CN · IDE BYOK', 'https://docs.qoder.cn/user-guide/custom-model'], ['Qoder CN · CLI BYOK', 'https://docs.qoder.cn/cli/custom-models'], ['Qoder · Desktop models', 'https://docs.qoder.com/qoder/model-selector'], ['Qoder · IDE models', 'https://docs.qoder.com/user-guide/chat/model-tier-selector'], ['CLI overview', 'https://docs.qoder.com/cli/overview'], ['CLI models', 'https://docs.qoder.com/cli/model']],
  },
  {
    slug: 'pi', name: 'Pi', maker: 'Earendil', aliases: ['Pi Coding Agent', 'Pi CLI', 'Pi Roam', 'pi-roam'], groups: ['code','manage'], date: '2026-12-27',
    headline: ['用扩展定制终端，用 Roam 共享工作区', 'Customize the CLI or share a workspace with Roam'],
    summary: ['Pi 适合愿意自己决定工作流的开发者。CLI 负责读写文件、编辑和执行命令，扩展可以加入团队工具与审批。需要浏览器接续任务、多人协作时，官方另有 Pi Roam。', 'Pi gives developers a small terminal agent for file operations and shell commands. Extensions add team tools and approval steps. Pi Roam offers a separate way to work from a browser or share a workspace with others.'],
    cost: ['开源 / 模型另计', 'Open source + usage'],
    pricing: ['CLI 使用 MIT 许可。可接已有订阅、按量 API 或自己的推理服务，费用取决于服务商或本地机器。Roam 的自托管服务也需要可运行的主机。', 'The CLI uses the MIT license. Inference costs depend on your subscription, metered provider or hardware. A self-hosted Roam server also needs a running machine.'],
    models: ['通过登录或 API Key 选择服务商。使用 models.json 可配置兼容端点，包括 Ollama、LM Studio 和 vLLM。需要确认服务实际支持所选协议和工具调用。', 'Sign in or use an API key. Configure compatible endpoints such as Ollama, LM Studio or vLLM in models.json. Check protocol and tool support on the server before relying on it.'],
    caveat: ['会话分叉只改变模型接下来看到的对话。试两套会修改文件的方案时，仍要用独立工作目录隔离改动。扩展也拥有 Pi 进程的系统权限。', 'Conversation branches change what the model sees. Use separate workspaces for experiments that edit the same files. An extension also inherits the system permissions of the Pi process.'],
    editions: [
      { id: 'cli', label: ['Pi CLI 终端', 'Pi CLI'], surfaces: ['cli'], features: { free: 'yes', open: 'yes', byok: 'yes', endpoint: 'yes', local: 'yes', approval: 'plugin', mcp: 'yes', skills: 'yes', hooks: 'plugin', subagents: 'plugin', repo: 'yes', edit: 'yes', shell: 'yes', test: 'yes', sessions: 'yes', files: 'yes' }, note: ['通过技能、TypeScript 扩展或软件包加能力。默认未附带子 Agent，工具审批可以用扩展实现。', 'Add skills, TypeScript extensions and packages. Subagents are optional, and extensions can implement tool approvals.'], refs: [1,2,3,4,5] },
      { id: 'roam', label: ['Pi Roam 桌面与远程访问', 'Pi Roam · desktop and remote'], surfaces: ['desktop','web','mobile'], features: { open: 'yes', remote: 'yes', share: 'yes', sessions: 'yes' }, note: ['运行桌面应用或保持服务端在线，手机通过浏览器访问。多人可对同一空间拥有不同角色。Roam 当前标记为 Alpha。', 'Run the desktop app or keep a server online. Phones connect through a browser. Collaborators can have distinct roles in one space. Roam is labeled alpha.'], refs: [6] },
    ],
    tasks: [
      { title: ['从同一段调查尝试两条思路', 'Explore two explanations for one bug'], body: ['先在终端读完报错与调用链。用 /tree 回到分歧点，再用 /fork 保留另一条分析路线。长对话可通过 /compact 压缩，继续任务前先核对关键约束。', 'Trace the failing call, then use /tree to revisit a decision and /fork to preserve another explanation. Use /compact for long threads and check that important constraints survived.'], refs: [2] },
      { title: ['把团队操作做成可复用工具', 'Turn a team check into a reusable tool'], body: ['固定步骤用 Skill 描述，已有的外部工具可通过 MCP 暴露。若要在某次工具执行前检查参数，用 TypeScript 扩展订阅生命周期事件。后者有进程权限，安装前需检查来源。', 'Describe repeatable steps in a skill. Expose existing tools through MCP. To inspect arguments before a tool call, register an event listener in a TypeScript extension and review its source before installation.'], refs: [1, 4, 5] },
      { title: ['把终端任务带到另一台设备', 'Continue work away from the terminal'], body: ['在主机启动 Roam，另一台设备通过浏览器打开工作区。邀请协作者前先划分查看和管理权限。需要断开笔记本继续工作的场景，选用常在线的服务器。', 'Run Roam on a host and open the workspace in a browser elsewhere. Set viewer and administrator permissions before inviting others. Use an always-on server if the laptop will go offline.'], refs: [6] },
    ],
    faqs: [
      { q: ['Pi 原生支持 MCP 吗？', 'Does Pi have native MCP support?'], a: ['当前仓库文档提供 pi mcp add 和 pi mcp list，可连接本地 stdio 或远程 HTTP 服务。旧版安装请核对命令是否存在。', 'The current repository documents pi mcp add and pi mcp list for stdio or HTTP servers. Check the available commands if using an older build.'] },
      { q: ['Pi Roam 和 PI-Desktop 怎么选？', 'Should I choose Pi Roam or PI-Desktop?'], a: ['多人共享和浏览器工作区可先看官方 Roam。若偏好第三方桌面工作台和本地历史导入，可对照 PI-Desktop。', 'Consider Roam for shared browser workspaces. Compare the independently maintained PI-Desktop for local history imports and desktop project management.'] },
    ],
    alternative: { slug: 'pi-desktop', why: ['对比第三方桌面工作台的会话导入、设备配对和审批限制。', 'Compare transcript imports, device pairing and approval limits on a third-party desktop.'] },
    sources: [['Pi CLI · README', 'https://github.com/earendil-works/pi/tree/main/packages/coding-agent'], ['Sessions', 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/sessions.md'], ['Models', 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md'], ['MCP', 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md'], ['Extensions', 'https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/extensions.md'], ['Pi Roam', 'https://pi.dev/roam']],
  },
  {
    slug: 'muse-code', name: 'Muse Code', maker: 'Meta', aliases: ['muse','Meta Muse Code'], groups: ['code'], date: '2026-12-27',
    headline: ['把交互式开发任务带到 CI', 'Move a terminal task into CI'],
    summary: ['Muse Code 是 Meta 为 Muse 模型提供的终端编程工具。适合先在本机拆解问题，再将可重复的检查放进流水线。迁移前要先明确子任务能否写入文件，以及流水线使用哪种凭据。','Muse Code is Meta’s terminal agent for Muse models. It suits teams that develop a task interactively and then automate it in CI. Decide which workers may write files and which credential will pay for a run.'],
    cost: ['月度订阅 / API', 'Monthly / API'],
    pricing: ['月订阅有独立的五小时和每周额度，代码与媒体生成共用消耗。用 muse usage 检查剩余量和重置时间。订阅权益绑定开通时关联的专用凭据，额外创建的 API Key 按量付费。','The subscription has separate five-hour and weekly allowances shared across coding and media generation. Check reset times with muse usage. The subscription covers its onboarding credential. Separately created keys use metered billing.'],
    models: ['默认模型为 muse-spark-1.2。可用浏览器账号或 Meta API Key 登录。使用 Google Cloud 或 Azure 上的 Muse 服务时，凭据和计费随云服务商。','Muse Code defaults to muse-spark-1.2. Sign in through the browser or use a Meta API key. Muse deployments on Google Cloud and Azure use cloud credentials and billing.'],
    caveat: ['子 Agent 默认共用主任务的工作目录。两项修改涉及同一批文件时，分配任务时就要指定隔离环境并确认创建成功。','Subagents normally share the main checkout. Request and verify separate worktrees before assigning edits to overlapping files.'],
    editions: [
      { id: 'cli', condition: 'per-child-opt-in', label: ['Muse 交互终端','Interactive CLI'], surfaces: ['cli'], features: { byok: 'yes', approval: 'yes', sandbox: 'yes', skills: 'yes', hooks: 'yes', mcp: 'yes', rules: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', subagents: 'yes', parallel: 'yes', worktree: 'limited', isolation: 'limited', test: 'yes' }, note: ['首次运行检查项目的信任设置。项目技能、规则和 Hooks 可能参与后续操作。工作树隔离按子任务指定。','Review workspace trust before loading project skills, rules and hooks. Worktree isolation is a per-child choice.'], refs: [1,2] },
      { id: 'ci', label: ['无人值守任务','Headless jobs'], surfaces: ['cli'], features: { ci: 'yes', shell: 'yes', byok: 'yes', test: 'yes', edit: 'yes' }, note: ['muse exec 执行一条任务后退出。CI 中明确配置 META_API_KEY 和运行设置，避免依赖开发机登录状态。','muse exec performs a task and exits. Supply META_API_KEY and explicit settings in CI instead of relying on a workstation login.'], refs: [1,2,3] },
    ],
    tasks: [
      { title: ['并行审查两个模块','Review two modules concurrently'], body: ['可让两个子任务分头查接口与调用方。只读调查共用目录即可。需要分别写修复时，为写入任务指定独立 Git 工作树。若当前权限不允许隔离，先回到单任务处理。','Have separate workers trace the interface and its callers. Share a checkout for read-only research. Give writers isolated Git worktrees, or serialize changes if current permissions rule out isolation.'], refs: [2] },
      { title: ['把一次检查做成团队命令','Turn a review into a repeatable command'], body: ['将仓库检查顺序写成技能，用 Hook 处理固定事件，需要访问外部工具时再接入 MCP。先在终端确认检查能产出明确结论，再让 CI 执行。','Package the review procedure as a skill, use hooks for predictable events and connect external tools via MCP. Verify that a terminal run produces an actionable finding before automating it.'], refs: [2] },
      { title: ['分开计算订阅和自动化开销','Audit automation costs separately'], body: ['本地订阅用户先看五小时与周限额。若流水线另建了项目密钥，到 API 账单核对流水线消耗。二者共用一个 Meta 账号也可能走不同账单。','Inspect both subscription windows locally. If CI uses a separate project key, check API usage for that job. One Meta account can have two distinct billing paths.'], refs: [3] },
    ],
    faqs: [
      { q: ['Muse Code 订阅能覆盖自己新建的 Key 吗？','Does a new API key share my Muse subscription?'], a: ['不能。额外创建的 Meta Model API 密钥按量计费，订阅只关联开通时的专用凭据。','No. Additional Meta Model API keys are metered. The subscription applies to the credential connected during onboarding.'] },
      { q: ['子任务默认会有单独的工作树吗？','Does every child get a separate worktree?'], a: ['默认共用目录。要单独指定隔离，并确认当前仓库和权限满足条件。','Children share a checkout by default. Request isolation and check that Git and the active permissions allow it.'] },
    ],
    alternative: { slug: 'pi', why: ['已有本地推理环境，且希望自己编排工具时，可对照 Pi 的模型和扩展机制。','Consider Pi if you have a local model server and want to assemble the toolchain yourself.'] },
    sources: [['Meta · Muse Code','https://dev.meta.ai/docs/muse-code'], ['Extending and automating','https://dev.meta.ai/docs/muse-code/extending'], ['Subscriptions','https://dev.meta.ai/docs/muse-code/subscriptions']],
  },
  {
    slug: 'zcode', name: 'ZCode', maker: 'Z.ai', aliases: ['智谱 ZCode','ZCode Agent'], groups: ['code'], date: '2026-12-27',
    headline: ['从浏览器选取元素，追到代码变更', 'Trace a browser element to a code change'],
    summary: ['ZCode 把终端、浏览器、文件和 Git 差异放进同一个桌面工作区。适合需要反复还原页面问题、定位源码并复核变更的开发者。手机浏览器可以接续电脑上的工作。','ZCode brings a terminal, a browser and Git diffs into a desktop workspace. It suits developers who alternate between reproducing a visual bug, locating the source and checking the patch. A mobile browser can continue a session on the host.'],
    cost: ['应用免费 / 模型另计','Free app + usage'],
    pricing: ['应用本身免费，模型调用需要 API Key、可用的模型套餐或团队授权。已订阅 GLM Coding Plan 可先核对该账号的额度和可选模型。','The app is free. Inference needs an API key, an eligible model plan or a team connection. GLM Coding Plan subscribers should check model access and available quota on the active account.'],
    models: ['支持 Z.ai 和 BigModel 的密钥，以及团队管理的模型渠道。私有模型服务需按团队批准的方式接入。','Connect a Z.ai or BigModel key or select an organization-managed channel. Private services depend on the configuration approved by your team.'],
    plan: 'zhipu',
    caveat: ['内置浏览器可以查看网页，但若要把具体页面元素送进对话，需要启用 Design 插件。通过手机操作时，命令仍在目标电脑的工作区执行。','The browser can preview a page, but sending an element to the conversation requires the Design plugin. Mobile commands still operate on the selected host.'],
    editions: [
      { id: 'desktop', plan: 'zhipu', label: ['ZCode 桌面工作区','ZCode desktop'], surfaces: ['desktop'], features: { free: 'yes', byok: 'yes', approval: 'yes', mcp: 'yes', skills: 'yes', hooks: 'yes', repo: 'yes', edit: 'yes', shell: 'yes', test: 'yes', review: 'yes', git: 'yes', rollback: 'yes', sessions: 'yes', remote: 'yes', files: 'yes', browser: 'yes' }, note: ['可在项目里预览网页并复核代码。远程工作区支持 SSH、Docker，Windows 还可用 WSL。','Preview pages and inspect changes in a project. Connect to SSH or Docker workspaces, or WSL on Windows.'], refs: [1,2,3,4,5,6,7] },
      { id: 'remote', label: ['手机远程控制','Mobile remote control'], surfaces: ['web','mobile'], features: { remote: 'yes', sessions: 'yes', files: 'via', shell: 'via', review: 'via' }, note: ['选择已连接的电脑，查看任务、文件和终端。执行依赖电脑端的项目和环境。','Select a connected computer, then open tasks, files and terminals. Execution depends on that computer and its environment.'], refs: [8] },
    ],
    tasks: [
      { title: ['定位响应式布局问题','Diagnose a responsive layout issue'], body: ['在内置终端启动预览，调整浏览器视口，打开 Design 插件后点选错位元素。把选中的元素与复现条件一起交给 Agent，修改后用同一尺寸检查结果。','Start a preview in the terminal, set the viewport and enable Design to pick a misplaced element. Submit the selection with the reproduction steps and verify the result at the same dimensions.'], refs: [3] },
      { title: ['把规划与写入分开','Separate planning from edits'], body: ['先用计划模式梳理影响范围。确认边界后切换到变更前询问，在 Review 面板核对差异和测试结果，避免把排查时产生的无关修改一起提交。','Start in Plan mode to identify the scope. Switch to approval before changes and inspect the diff in Review alongside test results. Exclude incidental edits from the commit.'], refs: [2,3] },
      { title: ['离开工位后复核结果','Check a running task from your phone'], body: ['打开移动浏览器的远程控制入口，确认设备和项目。先看终端输出，再检查 Review 的文件差异。涉及多个远程环境时，运行新命令前再次核对当前路径。','Open the remote page in a mobile browser and confirm the device and project. Read terminal output and inspect the changed files in Review. Check the working directory before starting another command.'], refs: [8] },
    ],
    faqs: [
      { q: ['ZCode 免费就能无限调用 GLM 吗？','Does the free app include unlimited GLM usage?'], a: ['不能据此推断。应用免费，模型侧仍受套餐、账户余额或团队授权限制。','No. The application is free, while inference depends on a plan, account balance or team allowance.'] },
      { q: ['手机端需要额外安装客户端吗？','Do I need a separate mobile app?'], a: ['官方远程控制使用手机浏览器，连接已运行 ZCode 的电脑即可。','The official remote interface runs in a mobile browser and connects to a computer running ZCode.'] },
    ],
    alternative: { slug: 'qoder', why: ['如需在编辑器与独立 CLI 之间切换，可比较 Qoder 的多端模型接入条件。','Compare Qoder if you move between an editor and a standalone terminal agent.'] },
    sources: [['ZCode · Overview','https://zcode.z.ai/en/docs/welcome'], ['Agent modes','https://zcode.z.ai/en/docs/agent-framework'], ['Workspace tools','https://zcode.z.ai/en/docs/ADE-tools'], ['Pricing and access','https://zcode.z.ai/en/docs/qa'], ['MCP','https://zcode.z.ai/en/docs/mcp-services'], ['Skills','https://zcode.z.ai/en/docs/skill'], ['Hooks','https://zcode.z.ai/en/docs/hooks'], ['Remote control','https://zcode.z.ai/en/docs/remote-control']],
  },
]
