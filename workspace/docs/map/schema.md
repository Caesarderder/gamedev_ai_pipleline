---
km_id: map.schema
km_type: map
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/index.md
validated_by:
  - manual-frontmatter-check
tags:
  - domain:cross-domain
  - quality:schema
related:
  - map.index
  - quality.lint-rules
---

# 节点 Schema

## Frontmatter

每个 `docs/**/*.md` 节点必须包含 YAML frontmatter：

```yaml
---
km_id: workflow.example
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/example.md
validated_by:
  - manual-docs-review
tags:
  - workflow:example
related:
  - map.index
---
```

## 字段规则

| 字段 | 规则 |
| --- | --- |
| `km_id` | 唯一 ID，格式为 `{km_type}.{slug}` |
| `km_type` | 只用 `map`、`domain`、`workflow`、`invariant`、`decision`、`runbook`、`quality`、`reference`、`memory` |
| `domain` | 使用 [KM:map.domains](domains.md) 注册的领域 |
| `status` | 只用 `active`、`draft`、`stale`、`deprecated` |
| `source_of_truth` | 路径或 `command:` 前缀 |
| `validated_by` | 实际运行或人工完成的检查 |
| `tags` | 使用 `domain:`、`workflow:`、`reference:`、`quality:`、`decision:`、`memory:`、`risk:` 前缀 |
| `related` | 只写已存在的 `km_id` |

## 正文结构

领域节点使用：目标、什么时候读、职责、不是本层职责、不变量、入口、验证、相关节点。

工作流节点使用：目标、输入、步骤、停止条件、验证、相关节点。

参考节点使用：目标、事实、入口或路径、验证、相关节点。

记忆节点使用：目标、已验证经验、触发条件、以后怎么做、验证依据、相关节点。
