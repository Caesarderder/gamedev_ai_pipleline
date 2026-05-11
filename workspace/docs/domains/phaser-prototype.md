---
km_id: domain.phaser-prototype
km_type: domain
domain: phaser-prototype
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - phaser/AGENTS.md
  - phaser/ARCHITEACHTURE.md
  - phaser/PERFORMANCE_REPORT.md
  - phaser/PORTING_NOTES.md
validated_by:
  - manual-path-check
tags:
  - domain:phaser-prototype
related:
  - reference.architecture-overview
  - reference.file-ownership
---

# Phaser 原型领域

## 目标

用 Phaser 快速验证核心玩法、UI 和性能，不承担正式生产职责。

## 什么时候读

涉及 `phaser/` 目录、HTML5 原型、性能报告、移植建议或 browser playtest 时读取。

## 职责

- 快速实现核心玩法。
- 使用占位资源验证机制和 UI。
- 输出性能基准与 Godot 移植建议。

## 不是本层职责

- 不作为正式生产版本。
- 不与 Godot 工程代码混用。

## 不变量

- 原型目标 60 FPS。
- 修改 Phaser 原型后更新性能报告或移植建议（如果行为变化影响它们）。

## 入口

- [CODE:phaser-index](../../phaser/index.html)
- [CODE:phaser-game](../../phaser/game.js)
- [KM:reference.file-ownership](../references/indexes/file-ownership.md)

## 验证

浏览器运行、手动玩测、帧率观察，必要时用 Playwright 做 smoke test。

## 相关节点

- [KM:domain.godot-production](godot-production.md)
- [KM:workflow.code-writing-review](../workflows/code-writing-review.md)
