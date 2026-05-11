---
km_id: reference.code-standards
km_type: reference
domain: code
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
  - ARCHITEACHTURE.md
validated_by:
  - manual-docs-migration
tags:
  - reference:constraints
  - domain:code
related:
  - workflow.code-writing-review
---

# 代码规范

## 目标

记录跨引擎代码工作时的通用标准。

## 事实

- 保持函数短小，目标小于 50 行。
- 优先使用项目已有工具函数和本地 helper。
- 遵循对应引擎官方代码风格。
- Phaser 技术栈为 Phaser 3.x、HTML5 Canvas/WebGL、JavaScript/TypeScript；原型目标 60 FPS。
- Godot 技术栈为 Godot 4.x、GDScript 优先，性能关键可评估 C#；场景优先 `.tscn` 文本格式。
- Phaser 原型建议 JSDoc + ES6+；Godot 生产建议使用 Godot 4.x 信号系统。

## 入口或路径

- Phaser：[CODE:phaser-game](../../../phaser/game.js)
- Godot：[CODE:godot-project](../../../godot/agent-template/project.godot)

## 验证

按目标目录实际工具运行 lint、类型检查、测试或手动检查；当前未发现统一仓库级命令。

## 相关节点

- [KM:workflow.code-writing-review](../../workflows/code-writing-review.md)
