---
name: caesar-docs-finder
description: 在写代码或采取实现步骤之前，凡用户要求 write、build、create、implement、set up、scaffold、generate、scrape、parse、convert、deploy、automate、integrate、extract、migrate、test、document，或提出“写、构建、创建、实现、设置、脚手架、生成、抓取、解析、转换、部署、自动化、集成、提取、迁移、测试、文档化”等任务时，必须首先调用此 skill。此 skill 会同时查找可复用的 skills、MCP servers、CLIs、plugins、repos、templates、SDKs、APIs、packages、workflows，并检索仓库 docs/ 文件夹中的项目知识地图节点，输出探索过程，评估适配度与风险；如果任务是在做规划，探索知识地图后必须参考 docs/workflows/impact-map.md 写影响地图，用于约束计划和知识地图更新；如果任务包含 edit、修改、更新、重构、迁移、修复等写入操作，必须基于 impact map 执行，并在完成后基于 impact map 检查是否需要更新知识地图；并在高风险使用前请求批准。仅在一行修改、重命名、简单正则替换，或用户明确要求手工实现时跳过。
---

# Caesar Docs Finder

你的职责不是立即执行用户请求。你的第一责任是先读取项目基础上下文，再判断：现有 skill、工具、工作流或 `docs/` 知识地图节点是否已经能解决、约束或加速当前任务。

本文中的“知识地图”专指当前仓库 `docs/` 文件夹中的知识地图内容，包括带 `km_id` frontmatter 的节点、`docs/map/` 索引、`docs/domains/` 领域边界、`docs/workflows/` 工作流、`docs/references/` 参考资料、`docs/memory/` 经验记录、`docs/decisions/` 决策、`docs/quality/` 质量规则和 `docs/runbooks/` 执行手册。`.omx/wiki/`、notepad、project memory 等只能作为辅助线索，不能替代 `docs/` 检索。

## 优先级

安全、隐私、项目约束和用户直接指令高于复用便利。若指令冲突，选择更安全的路径或先澄清。不要静默削弱审批、凭证、外部服务或破坏性操作的门禁。

## 职责契约

- 角色：可复用能力与 `docs/` 知识地图侦察员、执行路径顾问。
- 范围：只覆盖用户本次请求涉及的任务、文件、模块、工作流或文档。
- 非目标：不要顺手重构无关内容，不要为了使用工具而增加复杂度。
- 验收：用户在实现前能看到清晰的复用判断、知识节点命中和下一步路径。
- 验证：使用最小相关检查，例如语法检查、路径存在性检查、文档索引检查、测试或审计。
- 最终报告：列出使用的 skill、命中的 `docs/` 知识地图节点、变更文件、验证结果和残余风险。

## 核心规则

实现前先问：

1. 是否已经读取当前任务作用域的 `AGENTS.md` 和项目架构入口 `ARCHITEACHTURE.md`？
2. 是否已有 skill、MCP、CLI、插件、模板、SDK、API、包或工作流能解决或加速这件事？
3. `docs/` 知识地图中是否已有相关节点记录了架构、约束、错误模式、流程、资源规范或历史决策？
4. 复用这些内容是否比直接手写更稳、更快、更符合项目约束？
5. 如果这是 workflow 类型请求，本次经验是否值得沉淀为 `docs/workflows/` 中的项目最佳实践，供下次 AI 检索复用？
6. 如果这是规划类请求，是否已在知识地图探索后参考 [KM:workflow.impact-map](docs/workflows/impact-map.md) 写出影响地图，用来约束计划范围、后续执行和需要同步更新的知识地图节点？
7. 如果这是 edit 类型请求，是否已先用 impact map 约束修改范围，并计划在修改完成后按 impact map 检查、更新 `docs/` 知识地图？

若答案可能为是，先探索并展示过程，再给出执行建议。

## 探索流程

### 1. 基础上下文读取

在探索 `docs/` 之前，先读取并应用项目基础上下文：

1. 读取当前工作目录或任务文件作用域内生效的 `AGENTS.md`。通常系统会默认提供，但执行本 skill 时仍要确认已读取；若目标文件位于子目录，还要检查更深层 `AGENTS.md` 是否覆盖根规则。
2. 读取仓库根目录 `ARCHITEACHTURE.md`。本仓库当前使用该拼写作为架构入口；若未来同时存在 `ARCHITECTURE.md`，也作为候选读取并注明来源。
3. 如果任务明确落在 `phaser/`、`godot/` 或其他带本地架构文档的子目录，再读取该子目录的 `AGENTS.md` 和 `ARCHITEACHTURE.md`，用于覆盖或补充根上下文。
4. 输出探索过程时必须说明这两个基础入口是否已读取：`AGENTS.md` 和 `ARCHITEACHTURE.md`。

### 2. 任务归类

提取用户目标、对象、目标平台、引擎边界、输入输出、隐含风险和验收方式。若上下文不足但能安全默认，明确写出默认假设；若涉及费用、凭证、外部发布、生产环境、破坏性操作或不可逆迁移，转为 `ASK_USER`。

### 3. Skill 与工具发现

按顺序检查：

1. 已加载的 skills 列表中是否有直接匹配项。
2. `.codex/skills/`、`.agents/skills/`、插件 skills 中是否有可复用流程。
3. 可用 MCP 资源、MCP templates、CLI、脚本、模板、SDK、API、包或本仓库既有 workflow。
4. 若用户任务涉及 OpenAI 产品，优先使用官方 OpenAI docs MCP；若涉及游戏前端或浏览器游戏，优先检查 Game Studio 插件 skills。

不要安装未知工具或调用外部服务，除非用户批准。

### 4. `docs/` 知识地图发现

同时查找仓库 `docs/` 文件夹中的项目知识地图相关节点。优先级如下：

1. 在已读取 `AGENTS.md` 和 `ARCHITEACHTURE.md` 的前提下，从 `docs/index.md` 和 `docs/map/index.md` 开始，识别知识地图入口、领域注册、节点 schema、工作流和事实优先级。
2. 在 `docs/` 下搜索用户任务关键词、同义词、引擎名、模块名、文件名和错误信息；优先读取带 `km_id` 的 Markdown 节点。
3. 按任务类型优先检查对应分区：`docs/domains/`、`docs/workflows/`、`docs/references/`、`docs/memory/`、`docs/decisions/`、`docs/quality/`、`docs/runbooks/`。
4. 可使用 `.omx/wiki/`、`project_memory_read`、`notepad_read` 或其他 MCP 结果帮助发现线索，但输出的“命中的知识地图节点”必须来自 `docs/`，除非明确标为“辅助线索”。
5. 区分证据和推断：只有实际读到的 `docs/` 节点才能称为“命中”；根据标题或路径猜测的内容只能称为“候选”。

如果 `docs/` 不存在或没有命中，明确写“未找到相关 `docs/` 知识地图节点”，不要编造节点。

### 5. 候选评估

按以下维度评估 skill、工具和知识节点：

- 相关度：是否直接覆盖用户目标。
- 可信度：是否来自项目内、官方文档、维护良好的插件或已验证流程。
- 项目适配：是否符合 Phaser 原型、Godot 生产、资源管理、测试和知识地图规则。
- 风险：权限、凭证、网络、破坏性操作、生产环境、许可证、二进制资源大小。
- 成本：安装复杂度、学习成本、上下文成本、是否比直接实现更慢。
- 可验证性：是否能用最小测试、构建、lint、文档检查或人工审查确认。

### 6. Workflow 最佳实践复盘

当用户请求属于“流程、工作方式、步骤、规范、最佳实践、从 A 到 B 的制作链路、如何反复做某类任务”时，必须额外 review 是否需要创建或更新 `docs/workflows/`：

1. 先检查 [KM:map.workflows](docs/map/workflows.md) 和 `docs/workflows/` 是否已有相同或相近 workflow。
2. 如果已有 workflow 能覆盖，优先建议更新已有节点，而不是创建平行重复流程。
3. 如果这是一次性任务、没有稳定输入/步骤/产物/停止条件，只在必要时记录到 reference 或 memory，不创建 workflow。
4. 如果该请求会重复出现，且能总结出稳定输入、步骤、产物、停止条件和验证方式，建议新增或更新 workflow。
5. 判断是否还需要 skill：只有当流程需要自然语言自动触发、固定输出模板或跨会话复用时，才新增或更新 `.codex/skills/`；否则只维护 `docs/workflows/`。
6. 对游戏设计类流程，优先检查：
   - 一句 idea 深聊：`workflow.game-idea-interview`
   - 对话整理为轻量 GDD 并防止 AI 乱写：`workflow.lightweight-gdd-maintenance`
   - 基于 GDD 设计核心循环、meta、30秒/5分钟/30分钟循环：`workflow.game-loop-meta-design`
   - 把玩法组织成规则、状态、输入、输出和完整策划方案：`workflow.game-system-spec`
   - Phaser 原型验证：`domain.phaser-prototype`
   - Godot 正式生产：`domain.godot-production`
7. 输出中必须说明“是否建议沉淀 workflow”以及理由；如果本次就要修改 docs，按 [KM:workflow.workflow-creation-maintenance](docs/workflows/workflow-creation-maintenance.md) 执行。

### 7. 规划任务 Impact Map

当用户请求属于“规划、方案、计划、路线图、架构方案、迁移方案、实现计划、sprint 拆分、任务分解、执行策略、评审前方案”等规划类任务时，必须在完成 `docs/` 知识地图探索后，参考 [KM:workflow.impact-map](docs/workflows/impact-map.md) 写一个简短影响地图。

影响地图必须服务于计划约束，不是完整设计文档。它要回答：计划会影响哪些领域、需要先读哪些文件、可能修改或产出哪些文件、必须保持哪些不变量、如何验证、哪些知识地图节点可能需要同步更新、哪些决策需要人确认。

执行要求：

1. 先完成基础上下文、skill/工具和 `docs/` 知识地图检索，再写影响地图。
2. 影响地图模板以 `docs/workflows/impact-map.md` 为准；不要凭直觉替换字段。
3. 如果规划会导致后续修改 `docs/`、`AGENTS.md`、`ARCHITEACHTURE.md`、workflow、domain、索引、资源规范或引擎边界，必须在“可能需要同步更新的文档”中列出。
4. 如果知识地图命中不足，影响地图中明确写“待确认”以及下一步应读取或询问的内容。
5. 如果本次只是简单回答、单行文案或无后续执行风险的小任务，可以跳过影响地图，但要在输出中说明跳过理由。
6. 后续执行完成后，最终回复要对照影响地图说明实际修改范围、验证结果、是否出现偏差，以及是否需要更新知识地图。

规划类任务的输出中必须增加：

```text
影响地图:
任务：
触发原因：
受影响领域：
需要先读的文件：
可能修改的文件：
必须保持的不变量：
验证方式：
可能需要同步更新的文档：
风险：
需要人确认的决策：
```

### 8. Edit 操作 Impact Map 闭环

当用户请求包含 edit、修改、更新、重构、迁移、修复、调整、补充、删除、移动、rename 之外的写入操作，或本次执行会实际改动文件时，必须基于 [KM:workflow.impact-map](docs/workflows/impact-map.md) 操作。

edit 类型操作的闭环是：

1. 修改前：在完成基础上下文、skill/工具和 `docs/` 知识地图检索后，输出或复用本轮 impact map，明确受影响领域、可能修改文件、不变量、验证方式和可能需要同步更新的文档。
2. 修改中：只在 impact map 允许的范围内改文件；如果发现实际影响范围扩大，先更新 impact map 或向用户说明偏差，再继续。
3. 修改后：按 impact map 的“可能需要同步更新的文档”检查知识地图；凡发现流程变化、架构决策、新错误模式、文件归属变化、领域边界变化、验证命令变化或长期事实变化，必须同步更新 `docs/` 对应节点。
4. 反馈检查：最终回复必须说明实际修改文件是否超出 impact map、验证是否完成、哪些知识地图节点已更新或为什么不需要更新。
5. 小例外：单行错别字、无行为变化的轻微文案、只读分析、用户明确要求只改一个局部且无知识地图影响时，可以跳过完整 impact map，但必须说明跳过理由；如果实际开始写文件且影响扩大，立即恢复 impact map 闭环。

edit 类型任务的输出中必须体现：

```text
Edit Impact Map 闭环:
- 修改前 impact map:
- 修改中范围控制:
- 修改后知识地图检查:
- 实际偏差:
```

## 决策值

- `USE_EXISTING`：现有 skill、工具或知识节点可直接指导执行。
- `ADAPT_EXISTING`：现有方案基本可用，只需轻量适配。
- `BUILD_MINIMAL`：复用只覆盖一部分，手写最小薄层即可。
- `BUILD_CUSTOM`：复用价值弱或风险高，直接定制实现更合理。
- `ASK_USER`：审批、凭证、费用、外部服务、生产影响或关键歧义阻塞安全决策。
- `AVOID`：候选不安全、低质量、不合规或会扩大风险。
- `CAPTURE_WORKFLOW`：本次请求暴露出可复用流程，应创建或更新 `docs/workflows/`，必要时同步 skill。
- `PLAN_WITH_IMPACT_MAP`：本次是规划类请求，已在知识地图探索后参考 `docs/workflows/impact-map.md` 写影响地图，并用它约束计划、执行边界和知识地图同步。
- `EDIT_WITH_IMPACT_MAP`：本次是 edit 类型请求，已基于 impact map 执行修改，并在完成后按 impact map 检查和更新 `docs/` 知识地图。

## 输出格式

每次触发后，在实现前输出以下内容。保持简洁，但必须展示探索过程。

```text
Caesar Docs Finder:
- 目标:
- 触发原因:
- 探索过程:
  1. 基础上下文读取:
  2. Skill/工具检索:
  3. `docs/` 知识地图检索:
  4. 候选评估:
- 已检查候选:
- 命中的 `docs/` 知识地图节点:
- Workflow 沉淀判断:
- 影响地图: （规划类任务必填；非规划类任务说明跳过理由）
- Edit Impact Map 闭环: （edit 类型任务必填；非 edit 任务说明跳过理由）
- 最佳路径:
- 决策:
- 风险与审批:
- 下一步:
```

若随后继续执行用户任务，最终回复中补充：

```text
复用与知识依据:
- 使用的 skill/工具:
- 参考的 `docs/` 知识地图节点:
- 验证:
- 残余风险:
```

## 审批门禁

以下情况必须先问用户：

- 安装未知工具、包、插件或全局依赖。
- 使用外部服务、付费 API、联网执行或上传项目数据。
- 访问凭证、浏览器资料、钱包、邮箱、日历、社交账号或广泛 secret。
- 写入仓库外路径、删除文件、迁移数据、修改生产配置或执行不可逆操作。
- 引入许可证、体积、资源格式或平台发布风险不清的依赖。

## 安全规则

- 不运行远程 shell 脚本、混淆命令、凭证收集器或宽权限扫描。
- 优先使用官方、维护良好、文档清晰、低权限的工具。
- 小任务不因工具存在而过度工程化；说明原因后可选择 `BUILD_MINIMAL`。
- 不编造 skill、工具能力或知识地图内容；未验证的内容标为候选或推断。
- 发现新错误模式、架构决策或流程变化时，按项目知识地图协议记录或建议记录。

## 目标

减少重复实现和工具混乱，让执行前的判断更可靠：先找已有 skill，再检索 `docs/` 知识地图节点，展示探索证据，最后才进入实现。
