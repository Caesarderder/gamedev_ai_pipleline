---
km_id: workflow.knowledge-query
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/index.md
  - docs/map/index.md
validated_by:
  - manual-docs-migration
tags:
  - workflow:knowledge-query
related:
  - map.index
  - map.domains
---

# 知识查询

## 目标

用最少阅读获得可验证事实，避免依赖隐藏记忆或过期旧入口。

## 输入

用户问题、目标文件、项目名、领域名或任务描述。

## 步骤

1. 读 [KM:map.index](../map/index.md) 和 [KM:map.domains](../map/domains.md)。
2. 按任务选择领域节点。
3. 只读取领域节点指向的 reference、memory 或 runbook。
4. 如果事实冲突，按 [docs/index.md](../index.md) 的事实优先级判断，并标记不确定性。

## 停止条件

已经能回答任务所需事实，或发现冲突需要报告。

## 验证

回答中引用 `KM:*`、路径或命令；不引用不存在的旧知识地图。

## 相关节点

- [KM:reference.file-ownership](../references/indexes/file-ownership.md)
