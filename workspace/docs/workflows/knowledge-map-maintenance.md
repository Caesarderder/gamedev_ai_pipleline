---
km_id: workflow.knowledge-map-maintenance
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/map/schema.md
  - docs/runbooks/docs-lint.md
validated_by:
  - manual-docs-migration
tags:
  - workflow:knowledge-map-maintenance
related:
  - map.schema
  - runbook.docs-lint
  - decision.knowledge-map-structure
---

# 知识地图维护

## 目标

新增、移动、删除或更新知识地图时，保持入口、索引、链接和验证一致。

## 输入

变更原因、旧文档路径、新节点路径、迁移来源。

## 步骤

1. 确认变更属于 `map`、`domain`、`workflow`、`reference`、`memory`、`decision`、`runbook` 或 `quality`。
2. 先改节点，再同步 `docs/index.md`、`docs/map/*` 和相关 reference/index。
3. 旧入口迁移完成后删除或标记 `deprecated`，不要保留双入口。
4. 运行 [CMD:docs-lint](../runbooks/docs-lint.md#docs-lint)。
5. 如果迁移了旧 wiki 或旧知识地图，写入 memory 或 ADR。

## 停止条件

所有 `docs/**/*.md` 有 frontmatter，`km_id` 唯一，链接和 source paths 可解析。

## 验证

执行 docs-lint runbook 或等价手动检查。

## 相关节点

- [KM:quality.lint-rules](../quality/lint-rules.md)
- [KM:quality.stale-docs](../quality/stale-docs.md)
