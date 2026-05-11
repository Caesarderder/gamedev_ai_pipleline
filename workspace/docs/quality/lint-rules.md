---
km_id: quality.lint-rules
km_type: quality
domain: quality
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/map/schema.md
  - docs/runbooks/docs-lint.md
validated_by:
  - manual-docs-migration
tags:
  - quality:lint-rules
related:
  - map.schema
  - runbook.docs-lint
---

# 知识地图 Lint 规则

## 目标

定义知识地图健康检查规则。

## 事实

必须检查：

- 每个 `docs/**/*.md` 有 YAML frontmatter。
- `km_id` 唯一。
- `km_type`、`domain`、`status` 使用注册值。
- `related` 只引用存在的 `km_id`。
- `KM:*` 标签与 `km_id` 唯一匹配。
- `CODE:*` 路径存在。
- `CMD:*` 指向 runbook 锚点。
- `source_of_truth` 中路径存在，命令使用 `command:` 前缀。
- 旧知识地图入口不再作为长期事实入口。

## 入口或路径

运行 [CMD:docs-lint](../runbooks/docs-lint.md#docs-lint)。

## 验证

本规则随知识地图结构变化同步。

## 相关节点

- [KM:quality.stale-docs](stale-docs.md)
