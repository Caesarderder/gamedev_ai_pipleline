---
km_id: workflow.knowledge-map-maintenance
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/map/schema.md
  - docs/runbooks/docs-lint.md
validated_by:
  - manual-docs-migration
tags:
  - workflow:knowledge-map-maintenance
related:
  - map.schema
  - runbook.docs-lint
  - decision.knowledge-map-structure
  - reference.asset-index
  - workflow.workflow-creation-maintenance
---

# 知识地图维护

## 目标

新增、移动、删除或更新知识地图时，保持入口、索引、链接和验证一致。作为 plan/dev/edit 的反馈阶段，基于 impact map 判断哪些长期事实需要写回 `docs/`。涉及策划、美术、音效、视频资源时，同时维护项目文档和 `assets/` 目录的对应关系。

## 输入

变更原因、impact map、实际修改文件、验证结果、旧文档路径、新节点路径、迁移来源。资源相关变更还需要项目 ID、资源类型、用途、授权状态和实际资源路径。

## 步骤

1. 从 impact map 的“可能需要同步更新的文档”和实际修改结果开始检查，不要凭记忆补写。
2. 判断是否出现长期事实变化：流程变化、架构决策、新错误模式、文件归属变化、领域边界变化、验证命令变化、资源事实变化或项目设定变化。
3. 确认变更属于 `map`、`domain`、`workflow`、`reference`、`memory`、`decision`、`runbook` 或 `quality`。
4. 先改节点，再同步 `docs/index.md`、`docs/map/*` 和相关 reference/index。
5. 如果变更是新增或重构 workflow，先执行 [KM:workflow.workflow-creation-maintenance](workflow-creation-maintenance.md)，再回到本流程做索引和链接验证。
6. 旧入口迁移完成后删除或标记 `deprecated`，不要保留双入口。
7. 如果是游戏项目资料，按项目 ID 组织：文档放 `docs/references/projects/<game-id>/`，实际文件放 `assets/<game-id>/`。
8. 如果涉及美术、音频或视频，更新 [KM:reference.asset-index](../references/indexes/asset-index.md) 和项目级 `assets.md`；资源实际文件不得只存在于聊天或散落目录。
9. 如果资源超过 10MB 或授权未确认，不要提交二进制文件，只登记外部位置、状态和风险。
10. 运行 [CMD:docs-lint](../runbooks/docs-lint.md#docs-lint) 或等价手动检查。
11. 如果迁移了旧 wiki 或旧知识地图，写入 memory 或 ADR。
12. 最终说明哪些 impact map 预期文档已更新、哪些未更新及理由。

## 停止条件

所有 `docs/**/*.md` 有 frontmatter，`km_id` 唯一，链接和 source paths 可解析；impact map 中列出的文档同步项已处理或有明确跳过理由。资源类项目至少有 `assets/<game-id>/` 骨架和一个项目级资源清单。

## 验证

执行 docs-lint runbook 或等价手动检查。

## 相关节点

- [KM:quality.lint-rules](../quality/lint-rules.md)
- [KM:quality.stale-docs](../quality/stale-docs.md)
- [KM:reference.asset-index](../references/indexes/asset-index.md)
- [KM:workflow.workflow-creation-maintenance](workflow-creation-maintenance.md)
