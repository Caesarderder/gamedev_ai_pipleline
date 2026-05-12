---
km_id: domain.planning
km_type: domain
domain: planning
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/projects/planning-templates.md
  - docs/references/projects/today-company-still-alive-gdd.md
validated_by:
  - migrated-from-docs-planning-knowledge-map
tags:
  - domain:planning
related:
  - map.domains
  - reference.planning-templates
  - domain.today-company-still-alive
---

# 策划领域

## 目标

管理 GDD、功能规格、数值设计、UI 草案、Playtest 记录和项目策划目录规则。

## 什么时候读

当任务涉及游戏概念、轻量 GDD、功能规格、数值表、原型范围或项目策划文档时先读本节点。

## 职责

- 维护策划事实、推断、待验证问题和禁止补全范围。
- 让策划内容可转化为 Phaser 原型和 Godot 生产预留。
- 要求 GDD 包含验收标准，功能规格包含测试要点，数值设计包含公式和说明。

## 不是本层职责

- 不直接定义引擎代码结构。
- 不保存具体美术和音频资源规格。
- 不替代项目级 GDD。

## 不变量

- 所有策划文档使用 Markdown。
- 新增设定必须标注来源或验证状态。
- 原型阶段只维护能帮助验证核心乐趣的内容。

## 入口

- 策划模板：[KM:reference.planning-templates](../references/projects/planning-templates.md)
- 轻量 GDD 整理：[KM:workflow.lightweight-gdd-maintenance](../workflows/lightweight-gdd-maintenance.md)
- 一句 idea 深聊：[KM:workflow.game-idea-interview](../workflows/game-idea-interview.md)
- 游戏循环与 meta 设计：[KM:workflow.game-loop-meta-design](../workflows/game-loop-meta-design.md)
- 游戏系统策划方案：[KM:workflow.game-system-spec](../workflows/game-system-spec.md)
- 当前项目：[KM:domain.today-company-still-alive](today-company-still-alive.md)

## 验证

检查 GDD 是否包含核心循环、范围控制、验收标准和待确认问题。

## 相关节点

- [KM:workflow.impact-map](../workflows/impact-map.md)
- [KM:workflow.lightweight-gdd-maintenance](../workflows/lightweight-gdd-maintenance.md)
- [KM:workflow.game-loop-meta-design](../workflows/game-loop-meta-design.md)
- [KM:workflow.game-system-spec](../workflows/game-system-spec.md)
- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
