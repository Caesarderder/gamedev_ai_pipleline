---
km_id: workflow.knowledge-query
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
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

用最少阅读获得可验证事实，避免依赖隐藏记忆或过期旧入口，并为后续定位、impact map、plan/dev 提供证据边界。

## 输入

用户问题、目标文件、项目名、领域名、任务描述、错误信息、计划主题或修改意图。

## 步骤

1. 读 [KM:map.index](../map/index.md)、[KM:map.workflows](../map/workflows.md) 和 [KM:map.domains](../map/domains.md)。
2. 按任务选择领域节点和最小相关 workflow；不要展开整棵文档树。
3. 搜索任务关键词、同义词、文件名、模块名、引擎名和错误信息，优先读取带 `km_id` 的节点。
4. 只把实际读到的 `docs/` 节点列为命中；只根据标题或路径推测的内容必须标为候选。
5. 区分证据和推断：事实来自代码、配置、测试、`docs/` 节点或命令输出；推断必须写明依据。
6. 如果事实冲突，按 [docs/index.md](../index.md) 的事实优先级判断，并标记不确定性。
7. 如果后续会进入 plan 或 edit，把命中的节点、候选节点和不确定性传给 [KM:workflow.impact-map](impact-map.md)。

## 停止条件

已经能回答任务所需事实，或已经形成足够支撑定位、impact map、plan/dev 的证据列表；若发现冲突或缺口，需要明确报告。

## 验证

回答中引用 `KM:*`、路径或命令；不引用不存在的旧知识地图。输出至少包含命中节点、候选节点或“未找到相关 `docs/` 知识地图节点”。

## 相关节点

- [KM:reference.file-ownership](../references/indexes/file-ownership.md)
- [KM:workflow.code-locating](code-locating.md)
- [KM:workflow.impact-map](impact-map.md)
