---
km_id: decision.knowledge-map-structure
km_type: decision
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/index.md
  - docs/map/index.md
validated_by:
  - manual-docs-migration
tags:
  - decision:knowledge-map-structure
related:
  - map.public-index
  - workflow.knowledge-map-maintenance
---

# ADR-0001 知识地图结构

## 决策

将旧的 `docs/*/KNOWLEDGE_MAP.md`、`docs/planning/today-company-still-alive/*` 和 `.omx/wiki` 迁移为统一的 `docs/` 知识地图结构：

```text
docs/
|-- index.md
|-- map/
|-- domains/
|-- workflows/
|-- references/
|-- memory/
|-- decisions/
|-- runbooks/
`-- quality/
```

## 原因

旧结构按主题散落，缺少统一 schema、领域注册、链接验证、事实优先级和维护工作流。新结构让人和智能体使用同一批文件，并避免旧 wiki 与 docs 双入口漂移。

## 影响

- `docs/index.md` 成为公共入口。
- `docs/map/index.md` 成为控制入口。
- 旧知识地图内容迁入 domain、reference 和 memory。
- 后续长期事实必须写入 `docs/`。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
- [KM:quality.stale-docs](../quality/stale-docs.md)
