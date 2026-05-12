---
km_id: reference.today-company-still-alive-assets
km_type: reference
domain: today-company-still-alive
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/projects/today-company-still-alive-gdd.md
  - docs/references/indexes/asset-index.md
  - assets/today-company-still-alive
validated_by:
  - manual-asset-organization-update
tags:
  - domain:today-company-still-alive
  - reference:asset-index
related:
  - reference.today-company-still-alive-gdd
  - reference.asset-index
---

# 《今天公司还没倒》资源清单

## 目标

登记本项目的策划资源需求和实际资源目录，确保美术、音频、视频都能追溯到用途、状态、授权和验收。

## 事实

### 资源根目录

实际资源放在：

```text
assets/today-company-still-alive/
```

### 当前资源需求

| 类型 | 子类 | 用途 | 当前状态 | 实际路径 |
| --- | --- | --- | --- | --- |
| art | characters | 3-5 个办公室小人和基础动作 | draft | `assets/today-company-still-alive/art/characters/` |
| art | environments | 办公室背景、工位、装饰 | draft | `assets/today-company-still-alive/art/environments/` |
| art | ui | 状态条、任务卡、事故卡、按钮 | draft | `assets/today-company-still-alive/art/ui/` |
| art | vfx | 争论、加班、Bug、崩溃等反馈特效 | draft | `assets/today-company-still-alive/art/vfx/` |
| audio | sfx | UI 点击、任务完成、事故触发、结算反馈 | draft | `assets/today-company-still-alive/audio/sfx/` |
| audio | bgm | 办公室经营循环 BGM | draft | `assets/today-company-still-alive/audio/bgm/` |
| audio | ambience | 办公室环境声 | draft | `assets/today-company-still-alive/audio/ambience/` |
| video | captures | Phaser 原型录屏、playtest 证据 | draft | `assets/today-company-still-alive/video/captures/` |
| video | trailers | 宣传片预留 | draft | `assets/today-company-still-alive/video/trailers/` |
| video | cutscenes | 过场动画预留 | draft | `assets/today-company-still-alive/video/cutscenes/` |
| source | project-files | 可编辑源文件和工程文件 | draft | `assets/today-company-still-alive/source/` |

### 登记字段

新增具体资源时，至少登记：

| 字段 | 说明 |
| --- | --- |
| `asset_id` | 稳定资源 ID，例如 `art_char_employee_idle` |
| `path` | 实际文件路径 |
| `purpose` | 在游戏或宣传中的用途 |
| `status` | `draft`、`placeholder`、`approved`、`deprecated` |
| `license` | 授权来源或待确认 |
| `accepted_by` | 验收方式或人员 |
| `notes` | 导入参数、循环点、分辨率等 |

## 入口或路径

- GDD：[KM:reference.today-company-still-alive-gdd](../today-company-still-alive-gdd.md)
- 资源规范：[KM:reference.asset-standards](../../constraints/asset-standards.md)
- 全局资源索引：[KM:reference.asset-index](../../indexes/asset-index.md)

## 验证

目录骨架已创建；具体资源尚未导入，状态保持 `draft`。

## 相关节点

- [KM:domain.today-company-still-alive](../../../domains/today-company-still-alive.md)
