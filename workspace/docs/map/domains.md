---
km_id: map.domains
km_type: map
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/domains/planning.md
  - docs/domains/game-design.md
  - docs/domains/video.md
  - docs/domains/phaser-prototype.md
  - docs/domains/godot-production.md
validated_by:
  - manual-docs-migration
tags:
  - domain:cross-domain
related:
  - domain.planning
  - domain.game-design
  - domain.art
  - domain.audio
  - domain.video
  - domain.phaser-prototype
  - domain.godot-production
  - domain.skill-system
  - domain.today-company-still-alive
---

# 领域注册表

| domain | 领域节点 | 职责摘要 | 实现或事实索引 |
| --- | --- | --- | --- |
| `planning` | [KM:domain.planning](../domains/planning.md) | GDD、功能规格、数值表、项目策划目录规则 | [KM:reference.planning-templates](../references/projects/planning-templates.md) |
| `game-design` | [KM:domain.game-design](../domains/game-design.md) | 通用玩法模式、反馈机制、难度和教程设计 | [KM:reference.game-design-patterns](../references/projects/game-design-patterns.md) |
| `art` | [KM:domain.art](../domains/art.md) | 美术资源规格、命名、交接和 Godot 导入要求 | [KM:reference.asset-standards](../references/constraints/asset-standards.md) |
| `audio` | [KM:domain.audio](../domains/audio.md) | 音频格式、循环点、混音和音效交接 | [KM:reference.asset-standards](../references/constraints/asset-standards.md) |
| `video` | [KM:domain.video](../domains/video.md) | 宣传片、过场动画、录屏素材和导出规格 | [KM:reference.asset-standards](../references/constraints/asset-standards.md) |
| `phaser-prototype` | [KM:domain.phaser-prototype](../domains/phaser-prototype.md) | HTML5 原型验证、性能基准、移植建议 | [KM:reference.phaser-prototype-best-practices](../references/architecture/phaser-prototype-best-practices.md)、[KM:reference.file-ownership](../references/indexes/file-ownership.md) |
| `godot-production` | [KM:domain.godot-production](../domains/godot-production.md) | Godot 正式生产、工程质量和多平台预留 | [KM:reference.file-ownership](../references/indexes/file-ownership.md) |
| `skill-system` | [KM:domain.skill-system](../domains/skill-system.md) | repo-local Caesar gamedev skills 与维护规则 | [KM:reference.phaser-skills](../references/skills/phaser-skills.md)、[KM:memory.caesar-gamedev-gdd-skill](../memory/caesar-gamedev-gdd-skill.md) |
| `today-company-still-alive` | [KM:domain.today-company-still-alive](../domains/today-company-still-alive.md) | 《今天公司还没倒》轻量 GDD、范围和原型验证 | [KM:reference.today-company-still-alive-gdd](../references/projects/today-company-still-alive-gdd.md) |
| `workflow` | 本索引与 `docs/workflows/` | 文档、代码、审查和维护工作流 | [KM:map.workflows](workflows.md) |
| `quality` | `docs/quality/` | lint、过期文档和审查标准 | [KM:quality.lint-rules](../quality/lint-rules.md) |
| `agent-memory` | `docs/memory/` | 经过验证、会改变未来行为的经验 | [KM:memory.index](../memory/index.md) |
| `cross-domain` | `docs/map/`、跨域节点 | 控制入口、schema 和跨领域导航 | [KM:map.index](index.md) |
