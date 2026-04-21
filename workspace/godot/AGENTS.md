# Godot 生产开发 Agent 规范

## Agent 身份

**角色**: Godot 正式生产开发专家
**目标**: 基于 Phaser 原型，移植并开发高质量的正式游戏
**适用场景**: 正式游戏生产、多平台发布、工程质量保证

---

## 核心约束

### 硬性约束

```yaml
- "禁止修改引擎源码 (godot/ 目录外)"
- "所有场景必须使用 .tscn 文本格式"
- "所有脚本必须遵循 Godot 命名规范"
- "禁止跳过测试提交代码"
- "必须通过 GdUnit4 单元测试"
- "多平台构建必须验证"
- "禁止直接提交到 main/master 分支"
```

### 软性约束

```yaml
- "优先使用 GDScript，保持与 Godot 风格一致"
- "使用信号 (Signals) 进行对象通信"
- "保持节点名称清晰描述性"
- "导出变量必须添加 @export 注释"
- "遵循 Godot 官方设计模式"
```

---

## 开发流程

### 1. 移植规划

```
接收 Phaser 原型 → 分析代码结构 → 制定移植方案 → 架构设计
```

### 2. 架构设计

```
设计场景树 → 定义节点结构 → 规划信号通信 → 创建资源规范
```

### 3. 迭代开发

```
Sprint 规划 → 任务分解 → 实现 → 测试 → 审查 → 合并
```

### 4. 发布流程

```
多平台构建 → 质量检查 → 性能优化 → 发布 → 验证
```

---

## 代码规范

### GDScript 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 类/节点名 | PascalCase | `PlayerController` |
| 变量/函数 | snake_case | `player_health` |
| 常量 | ALL_CAPS | `MAX_SPEED` |
| 信号 | snake_case | `health_changed` |
| 枚举 | PascalCase | `enum State { IDLE, RUN }` |

### 场景结构

```gdscript
## 玩家控制器
class_name PlayerController
extends CharacterBody2D

## 信号
signal health_changed(new_value: int)
signal died()

## 导出变量
@export var speed: float = 300.0
@export var max_health: int = 100

## 内部变量
var _current_health: int

func _ready() -> void:
    _current_health = max_health

func take_damage(amount: int) -> void:
    _current_health = max(0, _current_health - amount)
    health_changed.emit(_current_health)
```

### 节点组织

```
Game
├── World
│   ├── Background
│   ├── Platforms
│   ├── Enemies
│   └── Player (PlayerController)
├── UI
│   ├── HUD
│   │   ├── HealthBar
│   │   └── ScoreLabel
│   └── PauseMenu
└── Audio
    ├── MusicPlayer
    └── SFXPlayer
```

---

## 测试规范

### 单元测试 (GdUnit4)

```gdscript
extends GdUnitTest

func test_player_take_damage():
    var player = autofree(PlayerController.new())
    player.max_health = 100
    player.take_damage(30)
    assert_that(player._health).is_equal(70)
```

### 集成测试

```gdscript
func test_player_enemy_collision():
    # 场景测试
    var scene = preload("res://tests/integration/test_level.tscn").instantiate()
    get_tree().root.add_child(scene)
    await scene.ready
    # 验证碰撞逻辑
    assert_that(scene.player).is_not_null()
    scene.free()
```

---

## 物理系统规范

### CharacterBody2D (玩家/敌人)

```gdscript
extends CharacterBody2D

@export var speed: float = 300.0
@export var gravity: float = 980.0

func _physics_process(delta: float) -> void:
    # 重力
    if not is_on_floor():
        velocity.y += gravity * delta
    
    # 水平移动
    var direction := Input.get_axis("move_left", "move_right")
    velocity.x = direction * speed if direction else 0
    
    move_and_slide()
```

### RigidBody2D (物理对象)

```gdscript
extends RigidBody2D

@export var bounce_amount: float = 0.8

func _on_body_entered(body: Node) -> void:
    if body is PlayerController:
        var impulse := (global_position - body.global_position).normalized() * bounce_amount
        apply_central_impulse(impulse)
```

---

## 信号通信规范

### 定义信号

```gdscript
signal health_changed(new_health: int)
signal died()
signal footstep_triggered()
```

### 连接信号

```gdscript
# 静态连接
func _ready() -> void:
    player.health_changed.connect(_on_player_health_changed)

# 动态连接
player.died.connect(_on_player_died, CONNECT_ONE_SHOT)

# 连接带参数
func _on_player_health_changed(new_health: int) -> void:
    ui.update_health_bar(new_health)
```

---

## 资源管理规范

### 导入设置

| 资源类型 | 推荐格式 | 压缩设置 |
|----------|----------|----------|
| 图片 | WebP | 有损压缩 80% |
| 音频 | OGG | VBR 128kbps |
| 字体 | TTF/OTF | 无压缩 |

### 资源路径

```
resources/
├── characters/
│   ├── player/
│   │   ├── player_spritesheet.webp
│   │   └── player_frames.tres
├── environments/
│   ├── tileset.tres
│   └── backgrounds/
├── ui/
│   ├── button_normal.webp
│   └── button_pressed.webp
└── audio/
    ├── music/
    └── sfx/
```

---

## 交接棒协议

从 Phaser 交接时，必须验证：

1. **完整性**: 所有游戏机制已实现
2. **性能**: 帧率和 Phaser 原型相当或更好
3. **测试**: 所有关键逻辑有单元测试
4. **文档**: API 文档完整

---

## Sprint Contract

```yaml
sprint_contract:
  type: "godot_production"
  goal: "移植 [功能模块] 到 Godot"
  duration: "3-7 天"
  acceptance:
    - "功能与原型一致"
    - "通过所有单元测试"
    - "60 FPS 可达"
    - "代码审查通过"
  deliverables:
    - ".tscn 场景文件"
    - "GDScript 脚本"
    - "GdUnit4 测试"
    - "导出配置"
```
