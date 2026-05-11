---
km_id: domain.skill-system
km_type: domain
domain: skill-system
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - .codex/skills/caesar-gamedev-gdd/SKILL.md
  - docs/memory/caesar-gamedev-gdd-skill.md
validated_by:
  - migrated-from-omx-wiki
tags:
  - domain:skill-system
related:
  - memory.caesar-gamedev-gdd-skill
---

# Skill 系统领域

## 目标

维护仓库内 Caesar gamedev skills 的事实、职责和中文输出约束。

## 什么时候读

创建、更新、合并、审查或解释 `.codex/skills/` 下 Caesar gamedev skill 时读取。

## 职责

- 记录 repo-local skill 的用途和事实来源。
- 保持 skill 正文、工作流、输出标题和示例默认中文。
- 重要 skill 决策沉淀到 memory 或 ADR。

## 不是本层职责

- 不管理第三方插件源码。
- 不把未验证聊天内容当长期事实。

## 不变量

- `name`、`description` 等机器字段保持有效。
- skill 内容默认中文，除非用户要求其他语言。

## 入口

- [KM:memory.caesar-gamedev-gdd-skill](../memory/caesar-gamedev-gdd-skill.md)

## 验证

检查 skill frontmatter、路径存在性和是否与项目记忆一致。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../workflows/knowledge-map-maintenance.md)
