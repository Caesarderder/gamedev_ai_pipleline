# Caesar Docs Harness 设计说明

本文给人读，不是给模型硬塞流程。它解释当前仓库为什么要把知识地图、skill、agent 和 subagent 分层，以及人应该怎样判断某条规则应该放在哪里。

## 一句话模型

```text
docs 是长期事实源
skill 是主会话执行入口
agent/subagent 是临时执行面
harness 是把三者按顺序接起来的运行约束
```

`caesar-docs` 的目标不是多写文档，而是让人和智能体在同一套文件上工作：开工前知道该读什么，修改时知道边界在哪里，结束后知道哪些事实需要写回。

## 四层分工

| 层 | 放什么 | 不放什么 |
| --- | --- | --- |
| `docs/` 知识地图 | 长期事实、领域边界、workflow、索引、约束、决策、经验 | 只给某个 agent 临时看的提示词 |
| `.codex/skills/` | 可触发的主会话流程、路由规则、领域操作手册 | 大量重复的项目事实 |
| `.codex/agents/` | 可选 native agent persona 或并行执行配置 | 不能替代 `docs/` 里的长期规则 |
| subagent | 查找、执行、验证、批量并行任务 | 不作为默认入口，不保存长期事实 |

判断规则很简单：

- 未来人和 agent 都要相信的事实，写进 `docs/`。
- 希望 Codex 在用户一句话里自动进入某类工作，写成 skill。
- 需要独立上下文、并行工作、复核或长任务交接，才使用 agent/subagent。
- 只为本轮临时判断服务的内容，不要沉淀。

## Caesar 当前形态

当前推荐形态是：

```text
caesar skill
  -> 读取 AGENTS.md / ARCHITEACHTURE.md
  -> 执行 caesar-docs-finder
  -> 查询 docs 知识地图
  -> 生成或复用 impact map
  -> 路由到 Phaser / Godot / GDD / 系统规格 / 文档维护
  -> 验证
  -> 判断是否更新 docs
```

也就是说，`caesar` 更适合作为主入口 skill，而不是只作为子 agent。原因是主会话 skill 能自然响应用户请求；native agent 需要被显式启动，适合并行和独立工作，不适合承载所有默认规则。

## caesar-docs 的位置

`caesar-docs` 只负责知识地图本身：

- 初始化 `docs/` 结构。
- 更新知识地图节点、索引、入口和链接。
- 审查知识地图是否可维护、可查询、可验证。
- 帮助把旧文档、旧 wiki 或聊天中验证过的事实迁入 `docs/`。

`caesar-docs` 不负责写游戏代码，也不负责替游戏做完整设计。它可以告诉执行者“这个事实应该放哪里、哪些索引要同步、如何验证链接和 km_id”。

## 什么时候改 docs

满足任一条件就应该考虑更新 `docs/`：

- 新增或修改了长期 workflow。
- 改变了 Phaser / Godot / planning / skill-system 等领域边界。
- 新增了稳定项目事实，例如 GDD、资源清单、文件归属、验证命令。
- 发现可复用错误模式、恢复策略或审查规则。
- 删除、迁移或废弃了旧入口。
- 引入或移除了会影响未来 agent 路由的 skill、agent、工具或目录。

不要因为一次普通实现就机械更新文档。只有会影响未来判断、定位、验证或协作的内容才写回。

## 什么时候写 skill

满足任一条件才写 skill：

- 用户会反复用自然语言触发这类任务。
- 这类任务需要固定输出结构或固定安全门禁。
- 这类任务需要先读一组本地文件、工具或参考资料。
- 纯 `docs/workflows/` 不足以让 Codex 在主会话里自动进入正确流程。

如果只是长期规则，先写 `docs/workflows/`。只有需要自动触发和执行入口时，再补 skill。

## 什么时候写 agent

满足任一条件才写 native agent：

- 任务需要独立上下文长期推进。
- 任务需要 leader / executor / verifier 等角色分离。
- 任务能并行拆分，而且每个子任务有清晰文件范围。
- 用户明确要求启动某个 agent。

不要把每个 workflow 都写成 agent。workflow 是事实和方法，agent 是执行角色。

## 推荐执行顺序

```text
1. 问题是否只是简单回答？
   是：直接回答，说明跳过重流程。

2. 是否涉及计划、实现、文档、迁移、审查或知识地图？
   是：先用 caesar / caesar-docs-finder。

3. 是否已有 docs workflow 覆盖？
   是：读取最小节点，按它执行。
   否：判断是否需要新增 workflow。

4. 是否会改文件？
   是：先 impact map，再改。

5. 是否出现长期事实变化？
   是：用 caesar-docs:update 更新知识地图。

6. 是否需要独立并行工作？
   是：再考虑 subagent。
```

## 最小输出约定

面向人类的结果至少应该回答：

- 这次目标是什么。
- 读了哪些事实源。
- 影响范围在哪里。
- 改了哪些文件。
- 怎么验证。
- 哪些内容写回了知识地图，哪些没有写回以及理由。

## 常见误区

| 误区 | 正确做法 |
| --- | --- |
| 把 agent 当主入口 | 默认用 skill，agent 只在需要独立执行时启动 |
| 把 skill 当知识库 | 长期事实写入 `docs/`，skill 只做入口和流程 |
| 每次实现都改 docs | 只有影响未来判断的事实才沉淀 |
| workflow 和 skill 写两份 | workflow 存事实，skill 引用 workflow |
| subagent 保存结论 | subagent 产出要回写到主会话或 `docs/`，否则不是长期事实 |

## 当前仓库的推荐落点

- 主入口：`.codex/skills/caesar/SKILL.md`
- 知识地图维护：`.codex/skills/caesar-docs/SKILL.md`
- 探索门禁：`.codex/skills/caesar-docs-finder/SKILL.md`
- 长期事实：`docs/index.md` 和 `docs/map/index.md`
- workflow 索引：`docs/map/workflows.md`
- 影响分析：`docs/workflows/impact-map.md`
- skill 与 agent 边界：`docs/domains/skill-system.md`
