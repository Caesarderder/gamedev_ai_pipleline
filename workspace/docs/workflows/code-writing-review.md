---
km_id: workflow.code-writing-review
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
  - docs/map/invariants.md
validated_by:
  - manual-docs-migration
tags:
  - workflow:code-writing-review
related:
  - workflow.impact-map
  - map.invariants
---

# 代码编写与审查

## 目标

在不破坏引擎边界和资源约束的前提下完成实现、审查和验证。

## 输入

用户任务、影响地图、目标文件、相关测试。

## 步骤

1. 先确认 impact map。
2. 修改前读目标目录的 `AGENTS.md`，例如 `phaser/AGENTS.md` 或 `godot/AGENTS.md`。
3. 优先遵循现有代码风格和工具。
4. 修改后运行最小相关验证。
5. 如果改变架构、约束、工作流、资源或项目事实，同步 `docs/`。

## 停止条件

实现完成，验证有结果，文档同步完成或明确说明未能验证。

## 验证

Phaser 原型优先浏览器运行、60 FPS 观察和 playtest；Godot 生产优先 Godot 工程检查、测试和导出验证。

## 相关节点

- [KM:domain.phaser-prototype](../domains/phaser-prototype.md)
- [KM:domain.godot-production](../domains/godot-production.md)
