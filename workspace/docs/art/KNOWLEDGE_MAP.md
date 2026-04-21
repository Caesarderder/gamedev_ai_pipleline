# 美术资源规范知识地图

## 概述

本文档定义游戏美术资源的规范、制作流程和交接协议。

---

## 约束层 (Constraints Layer)

### 硬性约束

```yaml
- "角色 spritesheet 必须使用透明通道"
- "所有资源必须有明确用途标注"
- "禁止使用未授权美术资源"
- "Tileset 尺寸必须为 16/32/64 的倍数"
```

### 软性约束

```yaml
- "优先使用 WebP 格式 (Godot 原生支持)"
- "角色 sprite 建议 32x32 或 64x64 基础尺寸"
- "UI 资源准备 @2x/@3x 高分辨率版本"
- "记录动画帧率和循环方式"
```

---

## 反馈层 (Feedback Layer)

### 即时反馈

- **格式校验**: 文件类型、尺寸、颜色模式
- **命名规范**: snake_case 命名检查
- **尺寸校验**: 像素尺寸是否符合规格

### 延迟反馈

- **游戏测试**: 资源在游戏中的实际显示效果
- **分辨率测试**: 不同屏幕尺寸下的适配

---

## 控制层 (Control Layer)

### 资源分类

| 类别 | 格式 | 用途 |
|------|------|------|
| 角色动画 | WebP/PNG | 玩家、NPC、敌人 |
| 场景背景 | WebP/PNG | 关卡背景 |
| 道具图标 | WebP/PNG | UI 道具栏 |
| Tileset | PNG | 地图瓦片 |
| UI 元素 | WebP/PNG | 按钮、面板、进度条 |

### 交接协议

```
美术师 → Phaser 原型:
  1. 提供 placeholder sprite 样例
  2. 提供尺寸参考
  3. 提供配色方案

美术师 → Godot 生产:
  1. 提供完整资源包
  2. 提供 sprite sheet 网格数据
  3. 提供动画帧率配置
  4. 提供 import 设置参数
```

---

## 技术规格

### 2D 角色规格

```markdown
## 基础尺寸
| 类型 | 像素尺寸 | 备注 |
|------|----------|------|
| 小型角色 | 32x32 | 像素风、平台游戏 |
| 中型角色 | 64x64 | 标准横版游戏 |
| 大型角色 | 128x128 | BOSS、特殊角色 |

## Sprite Sheet 网格
```
帧布局: {frames_x}x{frames_y}
例如: 4x4 = 16 帧动画

行: 动画状态 (idle, walk, jump, attack)
列: 动画帧数 (通常 3-8 帧)
```

## 动画帧率
| 动画类型 | 推荐帧率 | 帧数 |
|----------|----------|------|
| idle | 4-8 FPS | 2-4 帧 |
| walk | 8-12 FPS | 4-8 帧 |
| jump | 12 FPS | 3-4 帧 |
| attack | 12-24 FPS | 3-6 帧 |
| hurt | 12 FPS | 2-3 帧 |
| death | 6-8 FPS | 4-6 帧 |
```

### Tileset 规格

```markdown
## 瓦片尺寸
| 类型 | 像素尺寸 | 用途 |
|------|----------|------|
| 小瓦片 | 16x16 | 像素风精密关卡 |
| 标准瓦片 | 32x32 | 通用横版游戏 |
| 大瓦片 | 64x64 | 写实风格游戏 |

## Tileset 布局
```
网格: {tiles_x}x{tiles_y}

导出格式:
- 单图: tileset.png
- 分块: tileset_00.png, tileset_01.png

碰撞配置:
- 每个 tile 可设置独立碰撞形状
- 碰撞类型: solid, platform, hazard, collectible
```

### UI 资源规格

```markdown
## 按钮状态
| 状态 | 后缀 | 备注 |
|------|------|------|
| 正常 | _normal | 默认显示 |
| 悬停 | _hover | 鼠标悬停 |
| 按下 | _pressed | 鼠标按下 |
| 禁用 | _disabled | 不可点击 |

## 分辨率适配
```
基础分辨率: 1920x1080
缩放因子: @1x, @2x, @3x

图标尺寸:
- 小图标: 16x16, 32x32, 48x48
- 中图标: 64x64, 96x96
- 大图标: 128x128+
```

## 颜色模式
| 用途 | 颜色模式 | 备注 |
|------|----------|------|
| 通用 | RGBA 32bit | 支持透明 |
| 图标 | RGBA 32bit | 需要透明 |
| 背景 | RGB 24bit | 可选透明 |
| 特效 | RGBA 32bit | 粒子效果 |
```

---

## 资源命名规范

```
命名格式:
{category}_{subcategory}_{descriptor}_{state}.{ext}

示例:
- char_player_idle_00.webp
- char_enemy_slime_walk_03.webp
- tile_ground_grass_00.png
- tile_platform_wood_00.png
- ui_btn_start_normal.png
- ui_btn_start_hover.png
- ui_btn_start_pressed.png
- ui_icon_coin.webp
- ui_hud_healthbar.png
- bg_layer1_mountains.png
- bg_layer2_trees.png
- fx_particle_hit.webp
```

---

## Godot 导入配置

### 2D Sprite 导入

```gdscript
## 导入设置 (import.cfg)
[params]

# 缩放
texture/scale=1.0
texture/filter=true

# 动画 (对 sprite sheet)
fps=12

# 压缩
texture/compress/mode=2  # VRAM 压缩
texture/compress/hdr_mode=0
texture/compress/normal_map=0
```

### 动画配置

```gdscript
## AnimatedSprite2D 配置
extends AnimatedSprite2D

func _ready() -> void:
    sprite_frames = load("res://characters/player/player_frames.tres")
    animation = "idle"
    play()
```

### TileSet 导入

```gdscript
## TileSet 资源配置
# res://levels/tilesets/ground.tres

# 碰撞层
physics_layer_0:
  name: "solid"
  collision_layer: 1

# 地形层
terrain_layer_0:
  name: "ground"
  terrain_type: 0
```

---

## 资源清单模板

```markdown
# 美术资源清单

## 角色动画 (Character Sprites)

| 文件名 | 尺寸 | 帧数 | 动画 | 状态 |
|--------|------|------|------|------|
| char_player_idle.webp | 256x64 | 4 | idle | 占位 |
| char_player_walk.webp | 256x64 | 8 | walk | 占位 |
| char_player_jump.webp | 256x64 | 4 | jump | 占位 |

## Tileset (场景瓦片)

| 文件名 | 尺寸 | Tile 大小 | 状态 |
|--------|------|-----------|------|
| tile_ground.png | 256x256 | 32x32 | 占位 |
| tile_platform.png | 128x64 | 32x32 | 占位 |
| tile_decoration.png | 256x128 | 32x32 | 占位 |

## UI 资源

| 文件名 | 尺寸 | 用途 | 状态 |
|--------|------|------|------|
| ui_btn_start_normal.png | 200x60 | 开始按钮 | 占位 |
| ui_btn_start_hover.png | 200x60 | 悬停 | 占位 |
| ui_btn_start_pressed.png | 200x60 | 按下 | 占位 |
| ui_icon_coin.webp | 32x32 | 金币图标 | 占位 |
| ui_hud_healthbar.png | 200x20 | 血条 | 占位 |

## 背景 (Backgrounds)

| 文件名 | 尺寸 | 用途 | 状态 |
|--------|------|------|------|
| bg_main_menu.png | 1920x1080 | 主菜单背景 | 占位 |
| bg_level_01.png | 1920x1080 | 关卡1背景 | 占位 |

## 特效 (Effects)

| 文件名 | 尺寸 | 帧数 | FPS | 状态 |
|--------|------|------|-----|------|
| fx_hit.webp | 128x32 | 4 | 12 | 占位 |
| fx_death.webp | 128x32 | 6 | 8 | 占位 |
```

---

## 交接检查清单

- [ ] 所有资源已列入清单
- [ ] 命名符合规范
- [ ] 格式和尺寸正确
- [ ] 透明通道正确 (alpha)
- [ ] sprite sheet 网格已标注
- [ ] 动画帧率已记录
- [ ] Godot import 参数已提供
- [ ] 许可证信息已确认
