---
km_id: reference.file-ownership
km_type: reference
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - command:Get-ChildItem -Recurse
  - ARCHITEACHTURE.md
validated_by:
  - manual-path-check
tags:
  - reference:file-ownership
related:
  - workflow.code-locating
  - reference.zone-map
---

# 文件归属索引

## 目标

提供实现落点和文档落点的第一判断。

## 事实

| 路径 | 归属 | 用途 | 验证依据 |
| --- | --- | --- | --- |
| `AGENTS.md` | cross-domain | 仓库级行为约束和双引擎工作流 | 文件存在 |
| `ARCHITEACHTURE.md` | architecture | 仓库架构说明，文件名保持现状 | 文件存在 |
| `docs/` | cross-domain | 新知识地图唯一长期事实入口 | 本次迁移 |
| `docs/map/` | cross-domain | 控制入口、schema、工作流、领域和不变量 | 本次迁移 |
| `docs/domains/` | cross-domain | 领域边界 | 本次迁移 |
| `docs/references/architecture/` | cross-domain | 仓库架构、引擎原型架构实践和跨领域结构参考 | 本次更新 |
| `docs/references/constraints/` | quality | 约束、规范和不可破坏规则 | 本次迁移 |
| `docs/references/projects/` | planning | GDD、模板和可复用设计事实 | 本次迁移 |
| `docs/references/projects/<game-id>/` | planning | 单个游戏项目的 GDD、资源需求、方向文档和资源清单 | 本次更新 |
| `docs/references/skills/` | skill-system | repo-local skill 清单、触发入口和执行面索引；不放通用架构最佳实践 | `docs/references/skills/phaser-skills.md` |
| `assets/<game-id>/` | cross-domain | 单个游戏项目的实际美术、音频、视频和源文件 | 本次更新 |
| `phaser/` | phaser-prototype | HTML5 Phaser 原型、性能报告和移植建议 | `phaser/AGENTS.md` |
| `godot/` | godot-production | Godot 生产预留和 agent 模板 | `godot/AGENTS.md` |
| `.codex/skills/` | skill-system | repo-local Codex skills | 路径存在 |
| `.codex/agents/` | skill-system | repo-local native agent 配置；`caesar` 负责总流程，`caesar-explorer` 只读定位，`caesar-executor` 受控执行，`caesar-verifier` 独立验证 | `.codex/agents/*.toml` |
| `skills/` | skill-system | 外部/本地游戏开发技能库与参考仓库 | 路径存在 |
| `.omx/` | agent-memory | OMX 运行状态和旧 wiki 来源；长期事实应迁入 `docs/` | `.omx/wiki` 已迁移 |

## 入口或路径

修改 `docs/` 时读 [KM:workflow.knowledge-map-maintenance](../../workflows/knowledge-map-maintenance.md)。修改引擎目录时读对应目录内 `AGENTS.md`。

## 验证

路径存在性通过 PowerShell 枚举人工确认。

## 相关节点

- [KM:reference.zone-map](zone-map.md)
