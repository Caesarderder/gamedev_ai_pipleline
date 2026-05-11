---
km_id: map.index
km_type: map
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/index.md
  - AGENTS.md
validated_by:
  - manual-docs-migration
tags:
  - domain:cross-domain
  - workflow:knowledge-query
related:
  - map.public-index
  - map.schema
  - map.workflows
  - map.domains
  - map.invariants
  - map.glossary
---

# 地图控制入口

## 阅读顺序

1. 先读仓库约束：[AGENTS.md](../../AGENTS.md)。
2. 确认节点格式：[KM:map.schema](schema.md)。
3. 确认不可破坏规则：[KM:map.invariants](invariants.md)。
4. 选择任务工作流：[KM:map.workflows](workflows.md)。
5. 进入相关领域：[KM:map.domains](domains.md)。
6. 需要实现落点时读 references/indexes。

## 工作环境分层

| 层 | 入口 | 用途 |
| --- | --- | --- |
| 控制层 | 本文件、[KM:map.workflows](workflows.md) | 任务路由和阅读顺序 |
| 格式层 | [KM:map.schema](schema.md) | frontmatter、状态和链接规则 |
| 领域层 | [KM:map.domains](domains.md) | 产品、引擎、资源和技能边界 |
| 工作流层 | `docs/workflows/` | 可重复执行的步骤 |
| 约束层 | `docs/references/constraints/` | 不可破坏规则和资源规范 |
| 记忆层 | `docs/memory/` | 经验证的经验和迁移记录 |
| 质量层 | `docs/quality/` | lint、过期文档和审查标准 |
| 参考层 | `docs/references/` | 架构、项目事实、模板和文件归属 |

## 常用入口

| 任务 | 先读 |
| --- | --- |
| 理解仓库工作方式 | [KM:reference.architecture-overview](../references/architecture/architecture-overview.md) |
| 查某个文档应该放哪 | [KM:reference.file-ownership](../references/indexes/file-ownership.md) |
| 写 Phaser 原型 | [KM:domain.phaser-prototype](../domains/phaser-prototype.md) |
| 规划 Godot 生产 | [KM:domain.godot-production](../domains/godot-production.md) |
| 写 GDD 或项目策划 | [KM:domain.planning](../domains/planning.md) |
| 维护 repo-local skill | [KM:domain.skill-system](../domains/skill-system.md) |
