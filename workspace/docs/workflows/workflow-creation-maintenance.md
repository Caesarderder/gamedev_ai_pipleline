---
km_id: workflow.workflow-creation-maintenance
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/map/workflows.md
  - docs/map/schema.md
  - docs/workflows/knowledge-map-maintenance.md
  - .codex/skills/caesar-gamedev-skill-creator/SKILL.md
validated_by:
  - manual-workflow-gap-fill
tags:
  - workflow:workflow-creation-maintenance
  - domain:workflow
related:
  - map.workflows
  - map.schema
  - workflow.knowledge-map-maintenance
  - domain.skill-system
---

# Workflow 创建与维护

## 目标

当遇到没有现成 workflow 的新任务类型时，判断是否需要新增项目工作流、扩展现有工作流，或创建对应 skill 提示面。

## 输入

- 用户任务或重复出现的工作类型。
- 现有 workflow 列表：[KM:map.workflows](../map/workflows.md)。
- 相关领域节点和文件归属。
- 任务是否需要稳定输入、步骤、产物、停止条件和验证。
- 任务是否需要被模型自动触发。

## 步骤

1. 先查现有工作流。
   - 如果已有 workflow 能覆盖，优先更新已有节点。
   - 如果只是一次性任务，不创建 workflow，只在必要时更新 reference 或 memory。
   - 如果任务会重复出现，且有稳定输入、步骤、产物和验证，继续下一步。
2. 判断 workflow 与 skill 边界。
   - `docs/workflows/` 记录项目规则：做什么、读什么、怎么停、怎么验。
   - `.codex/skills/` 记录提示词执行面：什么时候自动触发、输出什么、如何约束 agent。
   - 没有自动触发需求时，只新增 workflow，不新增 skill。
   - 需要用户用自然语言触发、需要固定输出模板或需要跨会话复用时，再创建或更新 skill。
3. 定义新 workflow 的任务边界。
   - 写清目标、输入、步骤、停止条件、验证、相关节点。
   - 写清“不是本 workflow 职责”，避免和已有 workflow 重叠。
   - 如果涉及代码、资源、策划或引擎边界，链接对应 domain 和 reference。
4. 创建或更新文件。
   - 新 workflow 放在 `docs/workflows/<slug>.md`。
   - `km_id` 使用 `workflow.<slug>`。
   - `domain` 使用 `workflow`。
   - `tags` 至少包含 `workflow:<slug>`。
5. 同步索引和反向关系。
   - 更新 [KM:map.workflows](../map/workflows.md) 的任务类型映射。
   - 必要时更新相关 domain 的“入口”或“相关节点”。
   - 必要时更新 [KM:reference.file-ownership](../references/indexes/file-ownership.md) 或其他索引。
6. 判断是否需要 skill。
   - 如果需要 skill，使用 [KM:domain.skill-system](../domains/skill-system.md) 和 `.codex/skills/caesar-gamedev-skill-creator/SKILL.md`。
   - skill 的 `description` 必须说明触发场景。
   - skill 正文默认中文，输出标题和工作流也默认中文。
   - skill 不替代 `docs/workflows/`，只作为可触发执行面。
7. 记录长期决策。
   - 如果新增 workflow 改变项目工作方式，写 ADR。
   - 如果只是补齐小流程，更新本节点和索引即可。
8. 运行 docs 检查。
   - 执行 [CMD:docs-lint](../runbooks/docs-lint.md#docs-lint) 或等价检查。
   - 检查 `km_id` 唯一、`KM:*` 可解析、`source_of_truth` 路径存在。

## 停止条件

- 新任务已映射到现有 workflow，或新增 workflow 已注册到 [KM:map.workflows](../map/workflows.md)。
- 是否需要 skill 已明确。
- 相关索引、领域反链和验证结果已同步。
- 没有平行重复 workflow。

## 验证

最小验证：

```powershell
Get-ChildItem -LiteralPath docs -Recurse -Filter *.md
Select-String -Path docs\**\*.md -Pattern '^km_id:'
Select-String -Path docs\**\*.md -Pattern 'KM:|CODE:|CMD:'
```

人工检查：

- 新 workflow 是否有明确输入和停止条件。
- 是否说明不负责什么。
- 是否和已有 workflow 重叠。
- 是否真的需要 skill；如果需要，是否已按 skill 创建流程处理。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)
- [KM:domain.skill-system](../domains/skill-system.md)
- [KM:quality.lint-rules](../quality/lint-rules.md)
