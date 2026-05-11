---
km_id: domain.godot-production
km_type: domain
domain: godot-production
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - godot/AGENTS.md
  - godot/ARCHITEACHTURE.md
  - godot/agent-template/project.godot
validated_by:
  - manual-path-check
tags:
  - domain:godot-production
related:
  - reference.architecture-overview
  - reference.file-ownership
---

# Godot 生产领域

## 目标

负责 Phaser 原型通过后的正式生产、工程质量、多平台构建和资源导入。

## 什么时候读

涉及 `godot/`、Godot 项目结构、GDScript/C#、场景、资源导入和发布前质量时读取。

## 职责

- 规划 Phaser 到 Godot 的移植边界。
- 使用 Godot 4.x、GDScript 优先，性能关键可评估 C#。
- 维护场景、脚本、资源和 export 质量。

## 不是本层职责

- 不替代 Phaser 原型验证。
- 不提前设计未经原型证明的完整生产架构。

## 不变量

- Godot 是正式生产引擎。
- 生产阶段必须通过测试和多平台验证。

## 入口

- [CODE:godot-project](../../godot/agent-template/project.godot)
- [KM:reference.file-ownership](../references/indexes/file-ownership.md)

## 验证

Godot 项目打开检查、GdUnit4（若配置）、多平台导出检查和资源导入检查。

## 相关节点

- [KM:domain.phaser-prototype](phaser-prototype.md)
- [KM:reference.asset-standards](../references/constraints/asset-standards.md)
