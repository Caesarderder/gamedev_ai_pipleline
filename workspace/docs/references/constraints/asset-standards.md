---
km_id: reference.asset-standards
km_type: reference
domain: cross-domain
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/domains/art.md
  - docs/domains/audio.md
  - docs/domains/video.md
validated_by:
  - migrated-from-docs-art-audio-knowledge-map
  - manual-asset-organization-update
tags:
  - reference:asset-standards
  - domain:art
  - domain:audio
  - domain:video
related:
  - domain.art
  - domain.audio
  - domain.video
---

# 资源规范

## 目标

集中保存美术、音频和视频资源的可复用规范。`docs/` 记录用途、状态、授权和验收；`assets/` 保存实际资源文件。

## 事实

### 美术资源

| 类别 | 推荐格式 | 用途 |
| --- | --- | --- |
| 角色动画 | WebP/PNG | 玩家、NPC、敌人 |
| 场景背景 | WebP/PNG | 关卡背景 |
| 道具图标 | WebP/PNG | UI 道具栏 |
| Tileset | PNG | 地图瓦片 |
| UI 元素 | WebP/PNG | 按钮、面板、进度条 |

约束：

- 角色 spritesheet 必须使用透明通道。
- Tileset 尺寸必须为 16、32 或 64 的倍数。
- UI 资源建议准备 `@2x`、`@3x` 版本。
- 动画需记录帧率和循环方式。
- 命名格式：`{category}_{subcategory}_{descriptor}_{state}.{ext}`，例如 `char_player_idle_00.webp`、`ui_btn_start_hover.png`。

常用尺寸：

| 类型 | 像素尺寸 |
| --- | --- |
| 小型角色 | 32x32 |
| 中型角色 | 64x64 |
| 大型角色 | 128x128 |
| 标准瓦片 | 32x32 |

### 音频资源

| 类别 | 时长 | 推荐格式 | 用途 |
| --- | --- | --- | --- |
| UI 音效 | 0.1-1s | OGG | 按钮、菜单 |
| 游戏反馈音效 | 0.3-2s | OGG | 拾取、攻击、受伤 |
| 环境音 | 2-10s | OGG | 风声、雨声、人群 |
| BGM | 30s-5min | OGG | 背景音乐循环 |

约束：

- Phaser 原型短音效应小于 5 秒。
- BGM 必须标注循环开始和结束。
- 命名格式：`{sound_category}_{specific_name}_{variant}.ogg`，例如 `sfx_ui_click.ogg`、`bgm_main_menu_loop.ogg`。
- 混音默认参考：BGM 0.7、UI 0.8、玩家音效 1.0、敌人音效 0.8、环境音 0.6。

### 视频资源

| 类别 | 推荐格式 | 用途 |
| --- | --- | --- |
| trailer | MP4/WebM | 宣传片、商店页素材 |
| cutscene | MP4/WebM 或引擎内序列 | 过场动画 |
| capture | MP4/WebM | 原型录屏、playtest 证据 |
| animatic | MP4/WebM/GIF | 分镜预览、节奏验证 |

约束：

- 视频必须记录用途、来源、授权、分辨率、帧率和导出目标。
- 原型录屏放入 `assets/<game-id>/video/captures/`，同时在 `docs/references/projects/<game-id>/assets.md` 登记。
- 宣传片和过场动画必须有脚本或镜头表；脚本文档放 `docs/references/projects/<game-id>/`。
- 大视频文件不要直接提交；超过 10MB 的二进制必须走外部存储或另行确认 Git LFS 策略。

### 项目资源目录

每个游戏项目使用同一结构：

```text
assets/<game-id>/
  art/
    characters/
    environments/
    ui/
    vfx/
  audio/
    sfx/
    bgm/
    ambience/
    voice/
  video/
    trailers/
    cutscenes/
    captures/
  source/
    psd/
    aseprite/
    blend/
    project-files/
```

对应文档放：

```text
docs/references/projects/<game-id>/
  assets.md
  art-direction.md
  audio-direction.md
  video-direction.md
```

## 入口或路径

资源进入 Phaser 或 Godot 前必须有清单、用途、授权和导入设置。项目级资源清单登记到 [KM:reference.asset-index](../indexes/asset-index.md)。

## 验证

检查格式、尺寸、时长、命名、透明通道、循环点、混音参数、视频导出参数和授权信息。

## 相关节点

- [KM:domain.godot-production](../../domains/godot-production.md)
- [KM:reference.asset-index](../indexes/asset-index.md)
