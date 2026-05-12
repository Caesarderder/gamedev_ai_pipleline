---
km_id: map.public-index
km_type: map
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
  - ARCHITEACHTURE.md
  - docs/map/index.md
validated_by:
  - manual-docs-migration
tags:
  - domain:cross-domain
  - workflow:knowledge-query
related:
  - map.index
  - map.schema
  - map.workflows
---

# 知识地图入口

本知识地图是人和智能体共用的工作环境，用来约束游戏创意、Phaser 原型、Godot 生产、资源规范、技能维护和文档维护。旧的 `docs/*/KNOWLEDGE_MAP.md` 与 `.omx/wiki` 内容已迁入本结构，后续事实以 `docs/` 下带 `km_id` 的节点为准。

## 先读顺序

1. 仓库级约束：[AGENTS.md](../AGENTS.md)。
2. 控制入口：[KM:map.index](map/index.md)。
3. 节点格式：[KM:map.schema](map/schema.md)。
4. 任务路由：[KM:map.workflows](map/workflows.md)。
5. 领域注册：[KM:map.domains](map/domains.md)。
6. 不变量：[KM:map.invariants](map/invariants.md)。

## 目录分区

| 目录 | 职责 |
| --- | --- |
| `docs/map/` | 控制层：入口、schema、工作流、领域、不变量和术语 |
| `docs/domains/` | 领域层：长期任务边界和反边界 |
| `docs/workflows/` | 操作层：查询、定位、写作审查、影响分析和地图维护 |
| `docs/references/` | 参考层：架构、约束、文件归属、项目事实和模板 |
| `docs/memory/` | 反馈层：已验证经验和旧 wiki 迁移记录 |
| `docs/decisions/` | 决策层：长期结构决策 |
| `docs/runbooks/` | 执行层：可重复运行的检查和维护命令 |
| `docs/quality/` | 传感层：lint、过期文档和审查标准 |
| `assets/` | 实际资源层：按项目保存美术、音频、视频和源文件 |

## 事实优先级

当事实冲突时，按以下顺序判断：

1. 当前代码、配置、测试和脚本。
2. [KM:reference.file-ownership](references/indexes/file-ownership.md) 与 [KM:reference.zone-map](references/indexes/zone-map.md)。
3. 架构和约束参考：[KM:reference.architecture-overview](references/architecture/architecture-overview.md)、[KM:reference.agent-constraints](references/constraints/agent-constraints.md)、[KM:reference.asset-standards](references/constraints/asset-standards.md)。
4. 工作流、runbook 和质量规则。
5. ADR 与 memory。
6. 叙述性说明。

## 常用入口

- 查地图：[KM:workflow.knowledge-query](workflows/knowledge-query.md)
- 找代码或文档：[KM:workflow.code-locating](workflows/code-locating.md)
- 开工前影响分析：[KM:workflow.impact-map](workflows/impact-map.md)
- 写代码与审查：[KM:workflow.code-writing-review](workflows/code-writing-review.md)
- 维护知识地图：[KM:workflow.knowledge-map-maintenance](workflows/knowledge-map-maintenance.md)
- 维护资源清单：[KM:reference.asset-index](references/indexes/asset-index.md)
