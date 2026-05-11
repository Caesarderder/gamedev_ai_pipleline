---
km_id: workflow.impact-map
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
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

在写代码、审查、迁移文档或重构前，先输出影响范围判断，提前约束修改方向。

## 输入

任务描述、变更路径、相关领域、用户约束。

## 步骤

1. 判断受影响 `domain`，不清楚时读 [KM:map.domains](../map/domains.md)。
2. 使用 [KM:reference.file-ownership](../references/indexes/file-ownership.md) 和 [KM:reference.zone-map](../references/indexes/zone-map.md) 判断实现落点。
3. 列出必须保持的不变量，至少检查 [KM:map.invariants](../map/invariants.md)。
4. 列出验证方式和需要同步的文档。
5. 执行后检查实际修改是否超出预估。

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

## 停止条件

影响范围足以指导下一步；无法确认的决策明确交给人确认。

## 验证

最终回复说明实际修改范围、验证结果和是否出现偏差。

## 相关节点

- [KM:workflow.code-writing-review](code-writing-review.md)
- [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)
