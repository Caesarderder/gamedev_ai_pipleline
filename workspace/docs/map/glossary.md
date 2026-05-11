---
km_id: map.glossary
km_type: map
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - AGENTS.md
  - docs/references/architecture/architecture-overview.md
validated_by:
  - manual-docs-migration
tags:
  - domain:cross-domain
related:
  - map.index
---

# 术语表

| 术语 | 含义 |
| --- | --- |
| 知识地图 | 人和智能体共用的可导航事实系统，不是普通文档堆 |
| 控制层 | 入口、schema、工作流、不变量和任务路由 |
| 前馈层 | 开工前通过领域、文件归属和 impact map 约束影响范围 |
| 传感层 | lint、链接检查、过期文档检测和审查标准 |
| 反馈层 | memory、ADR、问题复盘和技术债 |
| Phaser 原型 | 用 Phaser 快速验证核心玩法、UI 和性能的阶段 |
| Godot 生产 | 原型通过后进入正式工程和多平台发布的阶段 |
| 轻量 GDD | 只记录已知事实、合理假设、待确认问题和范围边界的设计文档 |
