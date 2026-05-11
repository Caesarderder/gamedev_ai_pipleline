---
km_id: quality.stale-docs
km_type: quality
domain: quality
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/decisions/ADR-0001-knowledge-map-structure.md
validated_by:
  - manual-docs-migration
tags:
  - quality:stale-docs
related:
  - decision.knowledge-map-structure
---

# 过期文档清单

## 目标

记录已迁移或不应继续作为事实入口的旧文档位置。

## 事实

以下旧入口已迁入新知识地图，完成验证后应删除：

| 旧路径 | 新入口 |
| --- | --- |
| `docs/art/KNOWLEDGE_MAP.md` | [KM:domain.art](../domains/art.md)、[KM:reference.asset-standards](../references/constraints/asset-standards.md) |
| `docs/audio/KNOWLEDGE_MAP.md` | [KM:domain.audio](../domains/audio.md)、[KM:reference.asset-standards](../references/constraints/asset-standards.md) |
| `docs/game-design/KNOWLEDGE_MAP.md` | [KM:domain.game-design](../domains/game-design.md)、[KM:reference.game-design-patterns](../references/projects/game-design-patterns.md) |
| `docs/planning/KNOWLEDGE_MAP.md` | [KM:domain.planning](../domains/planning.md)、[KM:reference.planning-templates](../references/projects/planning-templates.md) |
| `docs/planning/today-company-still-alive/*` | [KM:domain.today-company-still-alive](../domains/today-company-still-alive.md)、[KM:reference.today-company-still-alive-gdd](../references/projects/today-company-still-alive-gdd.md) |
| `.omx/wiki/*.md` | [KM:memory.index](../memory/index.md) |

## 入口或路径

删除旧入口后，更新本清单状态或保留为迁移审计记录。

## 验证

运行 docs-lint，确认旧入口不再被当成事实来源。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
