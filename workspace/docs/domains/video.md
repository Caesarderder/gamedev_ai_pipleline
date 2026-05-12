---
km_id: domain.video
km_type: domain
domain: video
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/constraints/asset-standards.md
  - docs/references/indexes/asset-index.md
validated_by:
  - manual-asset-organization-update
tags:
  - domain:video
related:
  - reference.asset-standards
  - reference.asset-index
---

# 视频领域

## 目标

管理宣传片、过场动画、原型录屏、分镜预览和导出规格。

## 什么时候读

新增或审查 trailer、cutscene、capture、animatic、商店页视频、playtest 录屏和宣传素材时读取。

## 职责

- 记录视频用途、来源、授权、分辨率、帧率、导出格式和目标平台。
- 把实际视频文件放到 `assets/<game-id>/video/`，把脚本、镜头表和验收标准放到 `docs/references/projects/<game-id>/`。
- 对原型录屏和 playtest 证据建立可追溯清单。

## 不是本层职责

- 不替代 GDD、剧情设定或 UI 设计。
- 不保存大型视频二进制的外部存储策略；超过 10MB 需要另行确认。

## 不变量

- 视频资源必须有用途和授权记录。
- 宣传片和过场动画必须有脚本或镜头表。
- 大视频文件默认不提交到 Git。

## 入口

- [KM:reference.asset-standards](../references/constraints/asset-standards.md)
- [KM:reference.asset-index](../references/indexes/asset-index.md)

## 验证

检查文件路径、分辨率、帧率、编码格式、授权状态和对应项目文档。

## 相关节点

- [KM:domain.art](art.md)
- [KM:domain.audio](audio.md)
