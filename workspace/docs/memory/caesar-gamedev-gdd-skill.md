---
km_id: memory.caesar-gamedev-gdd-skill
km_type: memory
domain: skill-system
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - .codex/skills/caesar-gamedev-gdd/SKILL.md
  - docs/quality/stale-docs.md
validated_by:
  - migrated-from-omx-wiki
tags:
  - memory:skill
  - domain:skill-system
related:
  - domain.skill-system
---

# caesar-gamedev-gdd 轻量 GDD 技能

## 目标

记录 `caesar-gamedev-gdd` skill 的创建决策和后续维护约束。

## 已验证经验

- 新增 repo-local skill `.codex/skills/caesar-gamedev-gdd/SKILL.md`。
- 用途是生成轻量游戏设计文档，并约束 AI 不乱写。
- 设计决策是保持单文件 skill；frontmatter 仅含 `name` 和 `description`。
- 正文使用中文。
- 输出包含事实登记、轻量 GDD、范围控制、Phaser 原型验证、Godot 生产预留。
- 强调用户已明确、合理推断、待确认、禁止补全，避免编造剧情、数值、资源和生产承诺。

## 触发条件

创建或更新 GDD 相关 skill、项目轻量 GDD 或范围控制流程时读取。

## 以后怎么做

保持中文默认输出，并把长期设计事实写入 `docs/`，不要只留在 skill 或聊天中。

## 验证依据

迁移自旧 `.omx/wiki` 页面，并确认 `.codex/skills/caesar-gamedev-gdd/SKILL.md` 路径存在。

## 相关节点

- [KM:domain.skill-system](../domains/skill-system.md)
