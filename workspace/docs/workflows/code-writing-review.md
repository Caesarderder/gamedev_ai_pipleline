---
km_id: workflow.code-writing-review
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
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

在不破坏引擎边界和资源约束的前提下，基于 impact map 完成实现、审查、验证和知识地图反馈。

## 输入

用户任务、影响地图、目标文件、相关测试、知识地图命中节点、定位结果和需要同步的文档。

## 步骤

1. 先确认 impact map；没有 impact map 时先执行 [KM:workflow.impact-map](impact-map.md)，除非是明确无风险的小改动并说明跳过理由。
2. 修改前读目标目录的 `AGENTS.md`，例如 `phaser/AGENTS.md` 或 `godot/AGENTS.md`。
3. 优先遵循现有代码风格和工具，只修改 impact map 覆盖的文件。
4. 修改中发现范围扩大、验证方式变化或同步文档变化时，先更新 impact map 或在工作记录中说明偏差。
5. 修改后运行最小相关验证。
6. 对照 impact map 检查实际修改文件、验证结果和偏差。
7. 如果改变架构、约束、工作流、资源、项目事实、文件归属、领域边界或验证命令，同步 `docs/`，并按 [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md) 检查索引和链接。
8. 最终回复列出实际修改文件、验证证据、impact map 偏差、知识地图更新结果和残余风险。

## 停止条件

实现完成，验证有结果，impact map 偏差已说明，文档同步完成或明确说明为什么不需要同步/未能同步。

## 验证

Phaser 原型优先浏览器运行、60 FPS 观察和 playtest；Godot 生产优先 Godot 工程检查、测试和导出验证。所有 edit 类型任务最终必须能回答“实际修改是否超出 impact map”和“是否需要更新知识地图”。

## 相关节点

- [KM:domain.phaser-prototype](../domains/phaser-prototype.md)
- [KM:domain.godot-production](../domains/godot-production.md)
- [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)
