---
km_id: reference.asset-index
km_type: reference
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/constraints/asset-standards.md
  - docs/references/projects/today-company-still-alive/assets.md
  - assets/today-company-still-alive
validated_by:
  - manual-asset-organization-update
tags:
  - reference:asset-index
  - domain:art
  - domain:audio
  - domain:video
related:
  - reference.asset-standards
  - domain.art
  - domain.audio
  - domain.video
---

# 资源索引

## 目标

维护游戏项目资源的统一入口，让策划需求、资源文件、授权状态和验收标准能互相追溯。

## 事实

### 组织规则

| 内容 | 放置位置 | 说明 |
| --- | --- | --- |
| GDD、资源需求、风格方向、镜头表、验收标准 | `docs/references/projects/<game-id>/` | 文档事实入口 |
| 美术、音频、视频成品 | `assets/<game-id>/art|audio|video/` | 可被原型、生产或宣传使用的文件 |
| 源文件 | `assets/<game-id>/source/` | PSD、Aseprite、Blend、工程文件等 |
| 全局资源规范 | `docs/references/constraints/asset-standards.md` | 命名、格式、授权和导入要求 |

### 当前项目

| game-id | 文档入口 | 资源根目录 | 状态 |
| --- | --- | --- | --- |
| `today-company-still-alive` | [KM:reference.today-company-still-alive-assets](../projects/today-company-still-alive/assets.md) | [CODE:assets-today-company-still-alive](../../../assets/today-company-still-alive) | active |

## 入口或路径

新增项目时同时创建：

```text
docs/references/projects/<game-id>/assets.md
assets/<game-id>/art/
assets/<game-id>/audio/
assets/<game-id>/video/
assets/<game-id>/source/
```

## 验证

检查项目资源清单、实际目录、授权状态和文件大小约束。超过 10MB 的二进制不得直接提交。

## 相关节点

- [KM:workflow.knowledge-map-maintenance](../../workflows/knowledge-map-maintenance.md)
