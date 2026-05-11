---
km_id: workflow.code-locating
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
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

在改动前确认文件归属、引擎边界和同步文档。

## 输入

目标能力、错误描述、目录名或文件路径。

## 步骤

1. 先读 [KM:reference.zone-map](../references/indexes/zone-map.md) 判断顶层区域。
2. 再读 [KM:reference.file-ownership](../references/indexes/file-ownership.md) 找具体归属。
3. 如果路径在 `phaser/`，读 [KM:domain.phaser-prototype](../domains/phaser-prototype.md)。
4. 如果路径在 `godot/`，读 [KM:domain.godot-production](../domains/godot-production.md)。
5. 如果路径在 `docs/`，读 [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)。

## 停止条件

已经确认修改范围、验证命令和需要同步的文档。

## 验证

目标路径必须存在；新路径需要在索引中登记。

## 相关节点

- [KM:workflow.impact-map](impact-map.md)
