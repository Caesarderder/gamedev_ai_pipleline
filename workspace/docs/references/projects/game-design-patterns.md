---
km_id: reference.game-design-patterns
km_type: reference
domain: game-design
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/domains/game-design.md
validated_by:
  - migrated-from-docs-game-design-knowledge-map
tags:
  - reference:game-design
  - domain:game-design
related:
  - domain.game-design
---

# 游戏设计模式

## 目标

保存通用玩法、反馈和数值设计参考。

## 事实

### 职场模拟类

核心元素：现金、疲劳、快乐、尊严、口碑；写功能、修 Bug、融资沟通、休息恢复；需求变更、测试反馈、会议取消、咖啡加班；项目完成、现金断裂、精神离职、排期延期。

设计原则：幽默来自选择后果和数值反差；惩罚必须可读；项目进度和口碑提供正反馈；打工苦楚通过系统压力呈现。

### 常见类型

| 类型 | 核心元素 |
| --- | --- |
| 平台跳跃 | 左右移动、跳跃、重力、摩擦、碰撞 |
| 动作冒险 | 探索、战斗、解谜、成长 |
| 射击 | 移动、瞄准、射击、装填 |
| 益智 | 观察、推理、操作、验证 |

### 数值模式

- 线性成长：`stat = base + (level * increment)`。
- 对数成长：`stat = base + (log(level) * multiplier)`。
- 指数成长：`stat = base * (growth_rate ^ level)`。
- Sigmoid 成长：`stat = max / (1 + e^(-k*(level-midpoint)))`。

### 反馈原则

- 即时反馈包括操作、视觉和音频反馈。
- 延迟反馈包括数值、进度和社交反馈。
- 惩罚必须有明确原因，不应破坏体验，并应提供补偿机制。
- 教程原则：不打断核心体验、实践中学习、提供选择权、允许遗忘重学。

## 入口或路径

用于项目策划前馈，不替代项目 GDD。

## 验证

通过 Playtest 验证玩家是否理解因果、节奏和失败原因。

## 相关节点

- [KM:domain.today-company-still-alive](../../domains/today-company-still-alive.md)
