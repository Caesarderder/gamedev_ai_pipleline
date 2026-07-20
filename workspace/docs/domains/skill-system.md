---
km_id: domain.skill-system
km_type: domain
domain: skill-system
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - .codex/skills/caesar/SKILL.md
  - .codex/skills/caesar-docs/SKILL.md
  - .codex/skills/caesar-docs/references/harness-design.md
  - .codex/skills/caesar-gamedev-gdd/SKILL.md
  - .codex/agents/caesar.toml
  - .codex/agents/caesar-explorer.toml
  - .codex/agents/caesar-executor.toml
  - .codex/agents/caesar-verifier.toml
  - .codex/skills/phaser/
  - docs/references/skills/phaser-skills.md
  - docs/memory/caesar-gamedev-gdd-skill.md
validated_by:
  - migrated-from-omx-wiki
tags:
  - domain:skill-system
related:
  - memory.caesar-gamedev-gdd-skill
  - reference.phaser-skills
---

# Skill 系统领域

## 目标

维护仓库内 Caesar gamedev skills、repo-local native agents 的事实、职责和中文输出约束。

## 什么时候读

创建、更新、合并、审查或解释 `.codex/skills/` 下 Caesar gamedev skill，或 `.codex/agents/` 下 repo-local agent 配置时读取。

## 职责

- 记录 repo-local skill 和 native agent 的用途和事实来源。
- 维护 `.codex/skills/phaser/` 的 Phaser skill 索引，供原型任务按主题路由。
- 保持 skill 正文、工作流、输出标题和示例默认中文。
- 保持 repo-local agent 的执行规则与 `docs/` 工作流一致，不让 agent 配置替代知识地图事实。
- 重要 skill 决策沉淀到 memory 或 ADR。

## 不是本层职责

- 不管理第三方插件源码。
- 不把 agent 配置当作唯一事实来源；长期规则仍要落到 `docs/`。
- 不把未验证聊天内容当长期事实。

## 不变量

- `name`、`description` 等机器字段保持有效。
- skill 内容默认中文，除非用户要求其他语言。
- agent 配置可以作为触发和编排执行面，但必须引用 `docs/` workflow、domain、reference 作为事实依据。

## 入口

- `.codex/skills/caesar/SKILL.md`
- `.codex/skills/caesar-docs/references/harness-design.md`
- [KM:reference.phaser-skills](../references/skills/phaser-skills.md)
- [KM:memory.caesar-gamedev-gdd-skill](../memory/caesar-gamedev-gdd-skill.md)
- `.codex/agents/caesar.toml`
- `.codex/agents/caesar-explorer.toml`
- `.codex/agents/caesar-executor.toml`
- `.codex/agents/caesar-verifier.toml`

## 验证

检查 skill frontmatter、agent TOML 路径存在性和是否与项目记忆、工作流一致。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
- [KM:workflow.impact-map](../workflows/impact-map.md)
- [KM:reference.phaser-skills](../references/skills/phaser-skills.md)
