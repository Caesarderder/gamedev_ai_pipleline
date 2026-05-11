---
km_id: runbook.docs-lint
km_type: runbook
domain: quality
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/quality/lint-rules.md
validated_by:
  - manual-docs-migration
tags:
  - quality:docs-lint
related:
  - quality.lint-rules
---

# Docs Lint

## 目标

检查知识地图 frontmatter、`km_id`、链接标签和旧入口残留。

## 前置条件

在仓库根目录执行。若 `rg` 不可用，使用 PowerShell 替代命令。

## 命令

### docs-lint

```powershell
Get-ChildItem -LiteralPath docs -Recurse -Filter *.md | ForEach-Object { $_.FullName }
Select-String -Path docs\**\*.md -Pattern '^km_id:'
Select-String -Path docs\**\*.md -Pattern 'KM:|CODE:|CMD:'
Select-String -Path docs\**\*.md -Pattern 'KNOWLEDGE_MAP|\.omx/wiki|docs/planning/today-company-still-alive'
```

## 预期结果

- 每个 `docs/**/*.md` 都有 frontmatter 和唯一 `km_id`。
- `KM:*` 能匹配唯一节点。
- `CODE:*` 指向存在路径。
- `CMD:*` 指向本 runbook 或其他 runbook 锚点。
- 不保留旧知识地图入口引用；仅允许迁移说明中提及旧路径。

## 失败处理

缺少 frontmatter 时补齐；重复 `km_id` 时改名并同步 `related`；旧路径引用如果不是迁移说明则更新到新节点。

## 相关节点

- [KM:quality.lint-rules](../quality/lint-rules.md)
