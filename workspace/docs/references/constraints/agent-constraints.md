---
km_id: reference.agent-constraints
km_type: reference
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
validated_by:
  - manual-docs-migration
tags:
  - reference:constraints
  - risk:production-safety
related:
  - map.invariants
---

# Agent 约束

## 目标

把仓库级不可破坏规则集中到可引用节点。

## 事实

### 硬约束

- 禁止删除非项目文件。
- 禁止提交未经验证的代码到生产分支。
- 禁止在生产环境暴露调试信息。
- 禁止 force push。
- 禁止直接提交到 `main` 或 `master`。
- 所有分支必须经过审查才能合并。
- Phaser 用于原型验证，禁止用于正式生产。
- Godot 用于正式生产，确保工程质量。
- 禁止混用引擎代码。
- 禁止提交超过 10MB 的二进制文件。
- 禁止提交未压缩的音频资源。
- 所有游戏资源必须有策划文档记录。

### 软约束

- 函数保持短小，优先使用项目已有工具函数。
- 遵循引擎官方代码风格。
- 开发流程遵循“原型验证 -> 代码审查 -> 正式移植”。
- 所有决策必须记录到知识地图；问题和解决方案必须归档。

## 入口或路径

仓库级入口：[AGENTS.md](../../../AGENTS.md)。

## 验证

人工迁移自仓库指导文件。

## 相关节点

- [KM:map.invariants](../../map/invariants.md)
