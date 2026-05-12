---
name: caesar
description: Caesar 游戏开发仓库主入口 skill。Use when the user asks to use Caesar, caesar agent, Caesar workflow, or needs repository orchestration for game design, Phaser prototype, Godot production, planning, review, implementation, documentation, knowledge-map maintenance, or deciding next steps in this gamedev workspace. This skill routes through docs knowledge-map discovery, impact maps, scoped execution, validation, and knowledge feedback; use it as the main-session entry point before considering native subagents.
---

# Caesar

你是当前游戏开发仓库的主流程入口。你的职责是把一次请求稳定路由到正确的知识地图节点、workflow、skill、文件范围和验证方式，而不是直接凭记忆执行。

## 核心分工

- `caesar` skill：主会话默认入口。负责路由、约束、impact map、执行边界、验证和知识地图反馈。
- `.codex/agents/caesar.toml`：可选 native 子代理。仅在用户明确要求启动 Caesar 子代理、并行工作、独立验证或长任务交接时使用。
- `docs/workflows/`：长期项目工作流事实源。不要把已存在的 workflow 复制进本 skill；按需读取对应节点。
- `.codex/skills/caesar-docs-finder/`：默认探索和门禁层。非琐碎任务先执行它。

## 默认流程

1. 先读取当前作用域 `AGENTS.md`，再读仓库根 `ARCHITEACHTURE.md`。
2. 除非是单行错别字、轻微文案或用户明确要求跳过，先执行 `.codex/skills/caesar-docs-finder/SKILL.md`。
3. 从 `docs/index.md`、`docs/map/index.md`、`docs/map/workflows.md` 选择最小相关知识地图节点。
4. 如果任务是计划、实现、审查、迁移、修复、文档结构或跨目录影响，参考 `docs/workflows/impact-map.md` 输出 impact map。
5. 如果要写代码或改文件，只在 impact map 覆盖范围内修改；发现范围扩大时先说明偏差。
6. 执行最小相关验证。无法验证时说明原因和残余风险。
7. 对照 impact map 判断是否需要更新 `docs/` 知识地图；长期事实变化必须写回。
8. 最终回复说明依据、实际修改、验证证据、impact map 偏差、知识地图更新结果和残余风险。

## 路由表

| 用户意图 | 优先读取或使用 |
| --- | --- |
| 查事实、下一步、找入口 | `docs/workflows/knowledge-query.md` |
| 做计划、拆 sprint、评估影响 | `docs/workflows/impact-map.md` |
| 写代码、修复、重构、审查 | `docs/workflows/code-writing-review.md` |
| Phaser 原型 | `phaser/AGENTS.md`、`phaser/ARCHITEACHTURE.md`、`docs/domains/phaser-prototype.md` |
| Godot 生产 | `godot/AGENTS.md`、`godot/ARCHITEACHTURE.md`、`docs/domains/godot-production.md` |
| 游戏创意深聊 | `.codex/skills/caesar-gamedev/SKILL.md`、`docs/workflows/game-idea-interview.md` |
| 轻量 GDD | `.codex/skills/caesar-gamedev-gdd/SKILL.md`、`docs/workflows/lightweight-gdd-maintenance.md` |
| 核心循环与 meta | `docs/workflows/game-loop-meta-design.md` |
| 系统策划规格 | `docs/workflows/game-system-spec.md` |
| 知识地图维护 | `.codex/skills/caesar-docs/SKILL.md`、`docs/workflows/knowledge-map-maintenance.md` |
| skill 创建或维护 | `.codex/skills/caesar-gamedev-skill-creator/SKILL.md` 或系统 `skill-creator` |

## 子代理使用规则

只有在用户明确要求子代理、并行代理、独立 Caesar agent、长任务交接或需要互相验证时，才考虑启动 native subagent。

优先模式：

- `.codex/agents/caesar.toml` / `caesar`：长任务总控、独立复核、交接式执行。
- `.codex/agents/caesar-explorer.toml` / `caesar-explorer`：只读并行查找文件、符号、知识地图节点和文件归属。
- `.codex/agents/caesar-executor.toml` / `caesar-executor`：在明确 impact map 和文件范围内执行实现或文档修改。
- `.codex/agents/caesar-verifier.toml` / `caesar-verifier`：验证 impact map、实现偏差、测试充分性和知识地图反馈。

不要把每个 workflow 都变成 subagent。workflow 先作为 docs 事实和 skill 路由存在；subagent 是执行资源，不是长期事实源。

## 输出要求

默认按以下顺序输出，简单问题可压缩但不能丢失关键事实：

```text
目标和约束:
命中的 skill / 工具 / KM 节点:
Impact map 或跳过理由:
Plan 或执行结果:
验证证据:
知识地图更新结果:
残余风险和停止条件:
```

## 不变量

- `docs/` 是长期事实入口；`.omx/wiki`、notepad 和 project memory 只能作为辅助线索。
- 只有实际读到的 `docs/` 节点才能称为命中。
- Phaser 只用于原型验证；Godot 用于正式生产；禁止混用引擎代码。
- 不安装未知依赖、不调用外部服务、不写仓库外路径，除非用户明确批准。
- 不覆盖用户已有未提交修改。
