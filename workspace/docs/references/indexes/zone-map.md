---
km_id: reference.zone-map
km_type: reference
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - command:Get-ChildItem -Force
validated_by:
  - manual-path-check
tags:
  - reference:zone-map
related:
  - reference.file-ownership
---

# 区域地图

## 目标

说明仓库顶层区域的用途，帮助 agent 先选边界再行动。

## 事实

| 区域 | 当前用途 |
| --- | --- |
| `.agents/` | 本地 agent/skill 相关配置 |
| `.codex/` | Codex skill 与配置；含 `caesar-docs`、`caesar-gamedev-gdd` 等 |
| `.omc/` | 本地工具状态 |
| `.omx/` | OMX 运行状态、日志和旧 wiki；不作为长期知识地图入口 |
| `docs/` | 本仓库知识地图与设计事实 |
| `docs/references/architecture/` | 仓库架构、引擎原型架构实践和跨领域结构参考 |
| `docs/references/skills/` | repo-local skill 清单、触发入口和执行面索引；通用架构最佳实践应放入 `docs/references/architecture/` |
| `assets/` | 按游戏项目保存实际资源文件：美术、音频、视频和源文件 |
| `phaser/` | Phaser 原型 |
| `godot/` | Godot 生产预留和模板工程 |
| `skills/` | 游戏开发技能库与参考仓库 |

## 入口或路径

- 文件归属：[KM:reference.file-ownership](file-ownership.md)
- 地图入口：[KM:map.index](../../map/index.md)

## 验证

`Get-ChildItem -Force` 手动确认。

## 相关节点

- [KM:workflow.code-locating](../../workflows/code-locating.md)
