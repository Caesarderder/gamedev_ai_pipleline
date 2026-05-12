---
km_id: workflow.code-locating
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/references/indexes/file-ownership.md
  - docs/references/indexes/zone-map.md
validated_by:
  - manual-path-check
tags:
  - workflow:code-locating
related:
  - reference.file-ownership
  - reference.zone-map
---

# 代码与文档定位

## 目标

在 plan/dev/edit 前确认文件归属、引擎边界、真实落点、验证入口和需要同步的知识地图文档。

## 输入

目标能力、错误描述、目录名、文件路径、计划主题、修改意图或 impact map 草稿。

## 步骤

1. 先读 [KM:reference.zone-map](../references/indexes/zone-map.md) 判断顶层区域。
2. 再读 [KM:reference.file-ownership](../references/indexes/file-ownership.md) 找具体归属。
3. 用实际路径存在性检查确认候选落点；新路径需要写出应登记到哪个索引。
4. 如果路径在 `phaser/`，读 [KM:domain.phaser-prototype](../domains/phaser-prototype.md)。
5. 如果路径在 `godot/`，读 [KM:domain.godot-production](../domains/godot-production.md)。
6. 如果路径在 `docs/`，读 [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)。
7. 输出给 impact map 的定位结果：受影响领域、可能修改文件、必须先读的文件、验证方式、可能需要同步更新的文档。
8. 如果定位结果跨多个 domain 或不确定，标记风险和需要人确认的决策。

## 停止条件

已经确认修改范围、验证命令和需要同步的文档，足以支撑 [KM:workflow.impact-map](impact-map.md) 或明确说明仍待确认。

## 验证

目标路径必须存在；新路径需要在索引中登记。最终输出应能直接填入 impact map 的“需要先读的文件”“可能修改的文件”“验证方式”和“可能需要同步更新的文档”。

## 相关节点

- [KM:workflow.impact-map](impact-map.md)
