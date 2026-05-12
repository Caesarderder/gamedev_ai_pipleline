---
km_id: domain.game-design
km_type: domain
domain: game-design
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/projects/game-design-patterns.md
validated_by:
  - migrated-from-docs-game-design-knowledge-map
tags:
  - domain:game-design
related:
  - reference.game-design-patterns
---

# 游戏设计领域

## 目标

保存可复用的玩法模式、反馈系统、数值曲线、难度和教程设计原则。

## 什么时候读

当任务涉及核心机制、反馈循环、难度曲线、重玩动机、教程或玩法分类时读取。

## 职责

- 提供职场模拟、平台跳跃、动作冒险、射击和益智等玩法模式参考。
- 约束核心机制必须有可读反馈和明确后果。
- 维护正反馈、负反馈、心流和教程原则。

## 不是本层职责

- 不替具体项目编造完整机制或数值。
- 不替代项目 GDD 的范围决策。

## 不变量

- 核心机制必须有正反馈循环。
- 惩罚机制必须明确告知。
- 教程必须能展示核心操作。
- 游戏节奏需要高低潮起伏。

## 入口

- [KM:reference.game-design-patterns](../references/projects/game-design-patterns.md)
- 一句 idea 深聊：[KM:workflow.game-idea-interview](../workflows/game-idea-interview.md)
- 游戏循环与 meta 设计：[KM:workflow.game-loop-meta-design](../workflows/game-loop-meta-design.md)
- 游戏系统策划方案：[KM:workflow.game-system-spec](../workflows/game-system-spec.md)

## 验证

Playtest 后检查玩家是否能复述操作后果、失败原因和重玩动机。

## 相关节点

- [KM:domain.planning](planning.md)
- [KM:workflow.game-idea-interview](../workflows/game-idea-interview.md)
- [KM:workflow.game-loop-meta-design](../workflows/game-loop-meta-design.md)
- [KM:workflow.game-system-spec](../workflows/game-system-spec.md)
- [KM:domain.today-company-still-alive](today-company-still-alive.md)
