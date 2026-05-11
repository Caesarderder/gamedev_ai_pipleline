---
km_id: map.workflows
km_type: map
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/workflows/knowledge-query.md
  - docs/workflows/code-locating.md
  - docs/workflows/impact-map.md
validated_by:
  - manual-docs-migration
tags:
  - domain:workflow
related:
  - workflow.knowledge-query
  - workflow.code-locating
  - workflow.impact-map
  - workflow.code-writing-review
  - workflow.knowledge-map-maintenance
---

# 工作流索引

先选工作流，再读最小必要节点。不要为了单个任务展开整棵文档树。

| 任务类型 | 工作流 |
| --- | --- |
| 理解知识地图、查事实 | [KM:workflow.knowledge-query](../workflows/knowledge-query.md) |
| 定位代码、文档或资源归属 | [KM:workflow.code-locating](../workflows/code-locating.md) |
| 写代码、审查、迁移或跨目录修改前 | [KM:workflow.impact-map](../workflows/impact-map.md) |
| 写代码、做审查、修复问题 | [KM:workflow.code-writing-review](../workflows/code-writing-review.md) |
| 新增、移动、删除或更新知识地图 | [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md) |

## 强制入口

涉及代码、文档结构、领域边界、验证命令或多目录影响的任务，先输出 impact map，模板见 [KM:workflow.impact-map](../workflows/impact-map.md)。
