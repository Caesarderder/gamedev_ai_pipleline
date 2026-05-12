---
km_id: workflow.impact-map
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/map/workflows.md
  - docs/references/indexes/file-ownership.md
validated_by:
  - manual-docs-migration
tags:
  - workflow:impact-map
related:
  - map.workflows
  - map.invariants
---

# Impact Map

## 目标

在 plan、写代码、审查、迁移文档、重构、修复或任何 edit 类型操作前，先输出影响范围判断，提前约束计划和修改方向；完成后再用同一张影响地图检查偏差、验证和知识地图更新需求。

## 输入

任务描述、变更路径、相关领域、用户约束、知识地图命中节点、定位结果、计划目标或修改意图。

## 步骤

1. 判断受影响 `domain`，不清楚时读 [KM:map.domains](../map/domains.md)。
2. 使用 [KM:workflow.knowledge-query](knowledge-query.md) 的命中节点和 [KM:workflow.code-locating](code-locating.md) 的定位结果确认范围。
3. 使用 [KM:reference.file-ownership](../references/indexes/file-ownership.md) 和 [KM:reference.zone-map](../references/indexes/zone-map.md) 判断实现落点。
4. 列出必须保持的不变量，至少检查 [KM:map.invariants](../map/invariants.md)。
5. 列出验证方式和需要同步的文档。
6. 如果这是 plan 类型任务，用 impact map 约束计划范围、阶段、验收、验证和知识地图同步点。
7. 如果这是 edit 类型任务，只在 impact map 允许的范围内修改；实际影响扩大时先更新 impact map 或说明偏差。
8. 执行后检查实际修改是否超出预估，并按“可能需要同步更新的文档”更新知识地图或说明无需更新。

## 标准模板

```text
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

## Plan 输出约束

规划类任务必须在知识地图探索后先写 impact map，再输出计划。计划至少包含：

- 目标和非目标。
- 受影响领域与文件范围。
- 阶段或 sprint 拆分。
- 每阶段交付物和验收标准。
- 验证方式。
- 需要同步更新的知识地图节点。
- 风险、待确认决策和停止条件。

## Edit 闭环

edit 类型任务必须把 impact map 作为修改边界：

1. 修改前确认 impact map。
2. 修改中不越界；越界时更新 impact map 或说明偏差。
3. 修改后对照 impact map 检查实际修改文件、验证结果、偏差和知识地图更新需求。
4. 凡出现流程变化、架构决策、新错误模式、文件归属变化、领域边界变化、验证命令变化或长期事实变化，执行 [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md) 更新 `docs/`。

## 停止条件

影响范围足以指导下一步 plan/dev/edit；无法确认的决策明确交给人确认；修改完成后已完成偏差检查和知识地图更新判断。

## 验证

最终回复说明实际修改范围、验证结果、是否出现偏差、哪些知识地图节点已更新或为什么不需要更新。

## 相关节点

- [KM:workflow.code-writing-review](code-writing-review.md)
- [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)
- [KM:workflow.knowledge-query](knowledge-query.md)
- [KM:workflow.code-locating](code-locating.md)
