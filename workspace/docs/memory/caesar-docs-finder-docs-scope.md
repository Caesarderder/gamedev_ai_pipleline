---
km_id: memory.caesar-docs-finder-docs-scope
km_type: memory
domain: agent-memory
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - .codex/skills/caesar-docs-finder/SKILL.md
  - AGENTS.md
  - ARCHITEACHTURE.md
  - docs/index.md
  - docs/map/index.md
validated_by:
  - manual-skill-prompt-update
tags:
  - memory:caesar-docs-finder
  - domain:agent-memory
  - workflow:knowledge-query
related:
  - memory.index
  - map.public-index
  - map.index
---

# caesar-docs-finder 的基础上下文与 docs 知识地图范围

## 目标

记录 `caesar-docs-finder` 的基础上下文读取顺序和知识地图检索范围，避免后续 agent 跳过 `AGENTS.md`、`ARCHITEACHTURE.md`，或把 `.omx/wiki`、notepad、project memory 当成主知识地图。

## 已验证经验

- `caesar-docs-finder` 中的“知识地图”专指当前仓库 `docs/` 文件夹中的内容。
- 检索 `docs/` 前必须先确认已读取当前任务作用域的 `AGENTS.md`，再读取仓库根目录 `ARCHITEACHTURE.md`。
- 如果任务位于 `phaser/`、`godot/` 或其他带局部规则和架构文档的目录，还应读取该目录的 `AGENTS.md` 与 `ARCHITEACHTURE.md`。
- 完成基础上下文读取后，再从 `docs/index.md` 和 `docs/map/index.md` 开始，按任务类型读取 `docs/domains/`、`docs/workflows/`、`docs/references/`、`docs/memory/`、`docs/decisions/`、`docs/quality/` 和 `docs/runbooks/`。
- 输出中的“命中的知识地图节点”必须来自 `docs/`，并且应优先是实际读到的、带 `km_id` 的 Markdown 节点。
- `.omx/wiki`、notepad、project memory 和 MCP 结果只能作为辅助线索；若引用它们，必须标为辅助线索，不能替代 `docs/` 命中。
- 如果用户请求是在做规划，`caesar-docs-finder` 必须在完成 `docs/` 知识地图探索后，参考 [KM:workflow.impact-map](../workflows/impact-map.md) 写一个简短影响地图，用来约束计划范围、后续执行边界和需要同步更新的知识地图节点。
- 如果用户请求是 edit 类型或执行中会实际写文件，`caesar-docs-finder` 必须基于 impact map 约束修改范围，并在修改完成后按 impact map 检查是否需要同步更新 `docs/` 知识地图。
- `.codex/agents/caesar.toml` 是探索、定位、impact map、plan/dev、验证和知识地图反馈的 repo-local 总流程执行面；长期事实仍以 `docs/` workflow、domain、reference 和 memory 为准。

## 触发条件

修改、审查或执行 `caesar-docs-finder` 时读取；当用户要求检索“知识地图”时，也应优先按本节点理解为检索 `docs/`。

## 以后怎么做

保持 `caesar-docs-finder` 的顺序为：先 `AGENTS.md`，再 `ARCHITEACHTURE.md`，再 `docs/` 知识地图。如果未来知识地图迁移到其他目录，必须同步更新该 skill 和本记忆节点。

规划类请求要额外保持顺序：先检索知识地图，再写 impact map，再输出计划。impact map 不替代计划本身，只用于提前约束受影响领域、文件、验证方式、不变量、文档同步和需要人确认的决策。

edit 类型请求要保持闭环：修改前用 impact map 定义范围和文档同步预期，修改中不越界，修改后对照 impact map 检查实际变更、验证结果、偏差和知识地图更新需求。凡出现流程变化、架构决策、新错误模式、文件归属变化、领域边界变化、验证命令变化或长期事实变化，都应同步更新 `docs/` 对应节点。

当需要把“探索 -> 定位 -> impact map -> plan/dev -> verify -> knowledge feedback”作为整体执行面时，优先使用 `agent:caesar`；当只需要事实查询、定位、影响分析或知识地图维护时，仍按 `docs/map/workflows.md` 选择最小 workflow。

## 验证依据

2026-05-12 已更新 `.codex/skills/caesar-docs-finder/SKILL.md`，明确写入基础读取顺序：`AGENTS.md`、`ARCHITEACHTURE.md`、`docs/` 知识地图；`.omx/wiki` 等仅作辅助线索。

2026-05-12 再次更新 `.codex/skills/caesar-docs-finder/SKILL.md`，明确规划类任务必须在知识地图探索后参考 `docs/workflows/impact-map.md` 输出影响地图，并在最终回复中对照实际修改范围、验证结果和知识地图同步需求。

2026-05-12 继续更新 `.codex/skills/caesar-docs-finder/SKILL.md`，明确 edit 类型操作必须基于 impact map 执行，并在修改完成后基于 impact map 检查和更新知识地图。

2026-05-12 新增 `.codex/agents/caesar.toml`，将探索、定位、impact map、plan/dev、验证和知识地图反馈组织成 repo-local native agent 总流程；同时补强相关 workflow，使 agent 配置与 `docs/` 知识地图互相约束。

## 相关节点

- [KM:memory.index](index.md)
- [KM:map.public-index](../index.md)
- [KM:map.index](../map/index.md)
