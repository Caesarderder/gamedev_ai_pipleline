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
validated_by:
  - migrated-from-docs-art-audio-knowledge-map
tags:
  - reference:asset-standards
  - domain:art
  - domain:audio
related:
  - domain.art
  - domain.audio
---

# 资源规范

## 目标

集中保存旧美术与音频知识地图中的可复用资源规范。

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

## 入口或路径

资源进入 Godot 前必须有清单、用途、授权和导入设置。

## 验证

检查格式、尺寸、时长、命名、透明通道、循环点、混音参数和授权信息。

## 相关节点

- [KM:domain.godot-production](../../domains/godot-production.md)
