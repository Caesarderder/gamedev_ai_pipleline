---
km_id: domain.art
km_type: domain
domain: art
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/constraints/asset-standards.md
validated_by:
  - migrated-from-docs-art-knowledge-map
tags:
  - domain:art
related:
  - reference.asset-standards
---

# 美术领域

## 目标

管理 2D 美术资源格式、命名、尺寸、sprite sheet、tileset、UI 图标和 Godot 导入交接。

## 什么时候读

新增或审查角色、场景、道具、tileset、UI、特效资源时读取。

## 职责

- 约束透明通道、授权、用途标注和尺寸规范。
- 记录 `category_subcategory_descriptor_state.ext` 命名方式。
- 维护 Phaser 占位资源与 Godot 完整资源包的交接协议。

## 不是本层职责

- 不决定游戏玩法和数值。
- 不保存音频规范。

## 不变量

- 角色 spritesheet 必须支持透明通道。
- 资源必须有明确用途和授权信息。
- Tileset 尺寸必须为 16、32 或 64 的倍数。

## 入口

- [KM:reference.asset-standards](../references/constraints/asset-standards.md)

## 验证

检查文件格式、尺寸、透明通道、命名、sprite sheet 网格和 Godot import 参数。

## 相关节点

- [KM:domain.audio](audio.md)
- [KM:domain.godot-production](godot-production.md)
