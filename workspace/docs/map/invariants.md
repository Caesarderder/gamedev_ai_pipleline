---
km_id: map.invariants
km_type: invariant
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
  - ARCHITEACHTURE.md
  - docs/references/constraints/agent-constraints.md
validated_by:
  - manual-docs-migration
tags:
  - domain:cross-domain
  - quality:invariants
related:
  - reference.agent-constraints
  - reference.asset-standards
---

# 不变量

## 引擎边界

- Phaser 只用于原型验证，不能作为正式生产引擎。
- Godot 用于正式生产；生产阶段要确保工程质量、多平台验证和测试。
- 禁止混用 Phaser 和 Godot 的引擎代码。

## Git 与生产安全

- 禁止 force push。
- 禁止直接提交到 `main` 或 `master`。
- 禁止提交未经验证的代码到生产分支。
- 禁止在生产环境暴露调试信息。

## 资源边界

- 禁止提交超过 10MB 的二进制文件。
- 禁止提交未压缩音频资源。
- 所有游戏资源必须有策划文档记录，并确认授权。

## 文档事实边界

- 长期事实必须写入 `docs/` 知识地图，不能只留在聊天或隐藏记忆里。
- 新增设定必须标注为已确认、合理推断、建议或待验证。
- 当前项目《今天公司还没倒》不编造未确认角色、公司名、完整剧情、经济数值和上线承诺。
