---
km_id: map.workflows
km_type: map
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/workflows/knowledge-query.md
  - docs/workflows/game-idea-interview.md
  - docs/workflows/lightweight-gdd-maintenance.md
  - docs/workflows/game-loop-meta-design.md
  - docs/workflows/game-system-spec.md
  - docs/workflows/code-locating.md
  - docs/workflows/impact-map.md
  - docs/workflows/code-writing-review.md
  - docs/workflows/knowledge-map-maintenance.md
  - docs/workflows/workflow-creation-maintenance.md
validated_by:
  - manual-docs-migration
tags:
  - domain:workflow
related:
  - workflow.knowledge-query
  - workflow.game-idea-interview
  - workflow.lightweight-gdd-maintenance
  - workflow.game-loop-meta-design
  - workflow.game-system-spec
  - workflow.code-locating
  - workflow.impact-map
  - workflow.code-writing-review
  - workflow.knowledge-map-maintenance
  - workflow.workflow-creation-maintenance
---

# 工作流索引

先选工作流，再读最小必要节点。不要为了单个任务展开整棵文档树。

| 任务类型 | 工作流 |
| --- | --- |
| 理解知识地图、查事实 | [KM:workflow.knowledge-query](../workflows/knowledge-query.md) |
| 一句游戏 idea 深聊、创意方向发散 | [KM:workflow.game-idea-interview](../workflows/game-idea-interview.md) |
| 整理对话、生成或修改轻量 GDD、约束 AI 不乱写 | [KM:workflow.lightweight-gdd-maintenance](../workflows/lightweight-gdd-maintenance.md) |
| 基于 GDD 设计核心循环、meta、30秒/5分钟/30分钟循环 | [KM:workflow.game-loop-meta-design](../workflows/game-loop-meta-design.md) |
| 把玩法组织成规则、状态、输入、输出和完整策划方案 | [KM:workflow.game-system-spec](../workflows/game-system-spec.md) |
| 定位代码、文档或资源归属 | [KM:workflow.code-locating](../workflows/code-locating.md) |
| 做计划、写代码、审查、迁移或跨目录修改前 | [KM:workflow.impact-map](../workflows/impact-map.md) |
| 写代码、edit、做审查、修复问题 | [KM:workflow.code-writing-review](../workflows/code-writing-review.md) |
| 新增、移动、删除或更新知识地图 | [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md) |
| 遇到没有现成工作流的新任务类型 | [KM:workflow.workflow-creation-maintenance](../workflows/workflow-creation-maintenance.md) |

## 强制入口

涉及计划、代码、edit、文档结构、领域边界、验证命令或多目录影响的任务，先输出 impact map，模板见 [KM:workflow.impact-map](../workflows/impact-map.md)。执行完成后，按同一张 impact map 检查偏差、验证和知识地图更新需求。

## Workflow 与 Skill 边界

- `docs/workflows/` 保存项目工作规则、输入、步骤、停止条件和验证方式。
- `.codex/skills/` 保存可触发的提示词执行面，用于让 agent 在用户请求中自动进入某类工作。
- `.codex/agents/` 保存 repo-local native agent 配置，用于编排多个 workflow；agent 不能替代 `docs/` 中的长期事实。
- 先判断是否需要 workflow；只有这个流程需要被频繁触发、需要固定输出或需要模型自动路由时，才新增或更新 skill。
