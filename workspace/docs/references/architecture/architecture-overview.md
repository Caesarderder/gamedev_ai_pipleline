---
km_id: reference.architecture-overview
km_type: reference
domain: architecture
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - ARCHITEACHTURE.md
  - AGENTS.md
validated_by:
  - manual-docs-migration
tags:
  - reference:architecture
related:
  - domain.phaser-prototype
  - domain.godot-production
  - reference.agent-constraints
---

# 架构概览

## 目标

记录当前仓库的双引擎游戏开发架构和知识地图角色。

## 事实

- 系统采用 “Phaser Prototype -> Godot Production -> Release Pipeline” 的双引擎流程。
- Phaser 层职责是快速实现核心玩法、验证机制、测试性能并产出移植建议。
- Godot 层职责是正式游戏开发、多平台发布和工程质量保证。
- 知识地图提供约束层、反馈层和控制层；本次迁移扩展为 `docs/map`、`docs/domains`、`docs/workflows`、`docs/references`、`docs/memory`、`docs/decisions`、`docs/runbooks`、`docs/quality`。
- 质量标准：Phaser 原型以 60 FPS、可运行和移植建议为主要验收；Godot 生产以测试、多平台验证和代码审查为主要验收。

## 入口或路径

- [CODE:phaser-game](../../../phaser/game.js)
- [CODE:godot-project](../../../godot/agent-template/project.godot)
- [KM:reference.file-ownership](../indexes/file-ownership.md)

## 验证

来源来自 `ARCHITEACHTURE.md` 和现有目录结构；未验证具体构建命令。

## 相关节点

- [KM:map.invariants](../../map/invariants.md)
