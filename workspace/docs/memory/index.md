---
km_id: memory.index
km_type: memory
domain: agent-memory
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/memory/today-company-still-alive-gdd-update.md
  - docs/memory/caesar-gamedev-gdd-skill.md
  - docs/memory/caesar-docs-finder-docs-scope.md
validated_by:
  - manual-docs-migration
tags:
  - domain:agent-memory
related:
  - memory.today-company-still-alive-gdd-update
  - memory.caesar-gamedev-gdd-skill
  - memory.caesar-docs-finder-docs-scope
---

# 记忆索引

## 目标

保存经过验证、会改变未来行为的经验和旧 wiki 迁移记录。

## 已验证经验

| 记忆 | 用途 |
| --- | --- |
| [KM:memory.today-company-still-alive-gdd-update](today-company-still-alive-gdd-update.md) | 《今天公司还没倒》轻量 GDD 方向 |
| [KM:memory.caesar-gamedev-gdd-skill](caesar-gamedev-gdd-skill.md) | `caesar-gamedev-gdd` skill 创建决策 |
| [KM:memory.caesar-docs-finder-docs-scope](caesar-docs-finder-docs-scope.md) | `caesar-docs-finder` 将知识地图限定为 `docs/` |

## 触发条件

当旧 wiki 或会话结论需要长期影响后续 agent 行为时，迁移到本目录。

## 以后怎么做

只写可验证、可复用、会改变未来行为的经验；不写临时聊天记录。

## 验证依据

迁移自 `.omx/wiki`，并由本次知识地图重建人工复核。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
