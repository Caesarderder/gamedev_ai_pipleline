# Godot 生产架构

## 架构概述

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Godot 4.x 架构                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                     project.godot                             │   │
│  │                      (项目配置)                               │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                              │                                      │
│                              ▼                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                        Scene Tree                            │   │
│  │                     (场景树结构)                              │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │   │
│  │  │   Node2D   │  │   Node3D   │  │   Control   │        │   │
│  │  │  (2D 节点) │  │  (3D 节点) │  │  (UI 节点)  │        │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘        │   │
│  │        │                │                │                 │   │
│  │        ▼                ▼                ▼                 │   │
│  │  ┌─────────────────────────────────────────────────┐      │   │
│  │  │              Godot Engine Core                   │      │   │
│  │  │  (场景系统 | 物理引擎 | 渲染引擎 | 音频系统)     │      │   │
│  │  └─────────────────────────────────────────────────┘      │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 场景系统

### 场景 (.tscn)

Godot 的场景是可重用的节点树，类似于预制体 (Prefab)。

```
┌─────────────────────────────────────────────────────────────────────┐
│                         场景结构示例                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Player.tscn (场景文件, 文本格式)                                    │
│  ─────────────────────────────────────────                         │
│  [gd_scene load_steps=3 format=3]                                   │
│                                                                     │
│  [ext_resource type="Script" path="PlayerController.gd" id="1"]    │
│  [ext_resource type="Texture2D" path="player.png" id="2"]          │
│                                                                     │
│  [sub_resource type="CapsuleShape2D" id="1"]                       │
│  radius=0.5                                                        │
│  height=2.0                                                        │
│                                                                     │
│  [node name="Player" type="CharacterBody2D"]                       │
│  script=ExtResource("1")                                            │
│                                                                     │
│  [node name="Sprite2D" type="Sprite2D" parent="."]                  │
│  texture=ExtResource("2")                                          │
│                                                                     │
│  [node name="CollisionShape2D" type="CollisionShape2D" parent="."]  │
│  shape=SubResource("1")                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 场景树

```
┌─────────────────────────────────────────────────────────────────────┐
│                         场景树结构                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Main (Node)                                                        │
│  │                                                                   │
│  ├── World (Node2D)                                                │
│  │   ├── Background (ParallaxBackground)                           │
│  │   ├── Platforms (Node2D)                                        │
│  │   │   ├── Ground (StaticBody2D)                                │
│  │   │   ├── Platform1 (StaticBody2D)                             │
│  │   │   └── Platform2 (StaticBody2D)                             │
│  │   ├── Enemies (Node2D)                                         │
│  │   │   ├── Enemy1 (CharacterBody2D)                              │
│  │   │   └── Enemy2 (CharacterBody2D)                              │
│  │   └── Player (CharacterBody2D) ←── 可变实例                     │
│  │                                                                   │
│  ├── UI (CanvasLayer)                                              │
│  │   ├── HUD (Control)                                             │
│  │   │   ├── HealthBar (ProgressBar)                              │
│  │   │   └── ScoreLabel (Label)                                    │
│  │   └── PauseMenu (Control)                                       │
│  │       ├── ResumeButton (Button)                                 │
│  │       └── QuitButton (Button)                                   │
│  │                                                                   │
│  └── Audio (Node)                                                   │
│      ├── MusicPlayer (AudioStreamPlayer)                            │
│      └── SFXPlayer (AudioStreamPlayer)                              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 节点类型层次

```
┌─────────────────────────────────────────────────────────────────────┐
│                        节点类型层次                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Node (根)                                                          │
│  │                                                                   │
│  ├── Node2D (2D 变换)                                               │
│  │   ├── CharacterBody2D (玩家/敌人)                               │
│  │   ├── RigidBody2D (物理对象)                                    │
│  │   ├── StaticBody2D (静态碰撞)                                   │
│  │   ├── Area2D (区域检测)                                          │
│  │   ├── Joint2D (关节)                                            │
│  │   └── TileMap (瓦片地图)                                         │
│  │                                                                   │
│  ├── Node3D (3D 变换)                                               │
│  │   ├── CharacterBody3D                                           │
│  │   ├── RigidBody3D                                               │
│  │   ├── StaticBody3D                                              │
│  │   ├── VehicleBody3D                                             │
│  │   └── NavigationLink3D                                          │
│  │                                                                   │
│  ├── Control (UI 控件)                                              │
│  │   ├── Button                                                    │
│  │   ├── Label                                                     │
│  │   ├── TextureRect                                               │
│  │   ├── ProgressBar                                               │
│  │   ├── LineEdit / TextEdit                                       │
│  │   └── Container (HBox, VBox, Grid)                             │
│  │                                                                   │
│  ├── CanvasItem                                                     │
│  │   ├── Node2D                                                    │
│  │   └── Control                                                   │
│  │                                                                   │
│  └── Reference                                                       │
│      └── Resource                                                    │
│          ├── Texture2D / Texture3D                                  │
│          ├── AudioStream                                            │
│          ├── Shader                                                 │
│          └── (自定义资源)                                            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 物理系统

### CharacterBody2D

用于玩家角色等受控物体：

```gdscript
extends CharacterBody2D

@export var speed: float = 300.0
@export var jump_velocity: float = -400.0
@export var gravity: float = 980.0

var _current_gravity: float

func _ready() -> void:
    _current_gravity = gravity

func _physics_process(delta: float) -> void:
    # 垂直方向
    if is_on_floor():
        _current_gravity = 0
    else:
        _current_gravity = gravity

    velocity.y += _current_gravity * delta

    # 跳跃
    if Input.is_action_just_pressed("jump") and is_on_floor():
        velocity.y = jump_velocity

    # 水平移动
    var direction := Input.get_axis("move_left", "move_right")
    velocity.x = direction * speed

    move_and_slide()
```

### RigidBody2D

用于物理模拟的物体：

```gdscript
extends RigidBody2D

@export var push_force: float = 500.0

func _on_area_entered(area: Area2D) -> void:
    if area is PlayerController:
        var direction := (global_position - area.global_position).normalized()
        apply_central_impulse(direction * push_force)
```

### Area2D

用于区域检测（拾取物品、触发事件）：

```gdscript
extends Area2D

@export var item_type: String = "coin"

func _on_body_entered(body: Node2D) -> void:
    if body is PlayerController:
        body.collect_item(item_type)
        queue_free()  # 移除物品
```

---

## 信号系统

### 信号定义和连接

```gdscript
## PlayerController.gd
class_name PlayerController
extends CharacterBody2D

signal health_changed(new_health: int)
signal died
signal footstep()

var max_health: int = 100
var _health: int

func _ready() -> void:
    _health = max_health

func take_damage(amount: int) -> void:
    _health = maxi(0, _health - amount)
    health_changed.emit(_health)
    if _health <= 0:
        died.emit()

func move(direction: float) -> void:
    velocity.x = direction * speed
    if direction != 0:
        footstep.emit()
```

```gdscript
## Game.gd (连接信号)
extends Node2D

@onready var player: PlayerController = $Player

func _ready() -> void:
    player.health_changed.connect(_on_player_health_changed)
    player.died.connect(_on_player_died)
    player.footstep.connect(_on_player_footstep)

func _on_player_health_changed(new_health: int) -> void:
    hud.update_health(new_health)

func _on_player_died() -> void:
    game_over_screen.show()

func _on_player_footstep() -> void:
    sfx_player.play("footstep")
```

---

## 资源系统

### 资源导入

Godot 自动导入资源到 `.godot/` 目录：

```
.godot/
├── imports/                    # 自动导入的资源
│   ├── player.png-abc123.md5
│   └── coin.png-def456.md5
```

### Resource 脚本

```gdscript
## ItemData.gd
class_name ItemData
extends Resource

@export var name: String
@export var description: String
@export var icon: Texture2D
@export var value: int
@export var is_stackable: bool = true

static func create(item_name: String, item_value: int) -> ItemData:
    var data := ItemData.new()
    data.name = item_name
    data.value = item_value
    return data
```

---

## UI 系统

### Control 节点布局

```
┌─────────────────────────────────────────────────────────────────────┐
│                         UI 布局示例                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Control (根)                                                 │   │
│  │                                                              │   │
│  │  ┌──────────────────────────────────────────────────────┐   │   │
│  │  │ VBoxContainer                                          │   │   │
│  │  │                                                        │   │   │
│  │  │  ┌────────────────────────────────────────────────┐   │   │   │
│  │  │  │ HBoxContainer                                    │   │   │   │
│  │  │  │                                                │   │   │   │
│  │  │  │  [图标]  生命值: 100                            │   │   │   │
│  │  │  │                                                │   │   │   │
│  │  │  └────────────────────────────────────────────────┘   │   │   │
│  │  │                                                        │   │   |
│  │  │  ┌────────────────────────────────────────────────┐   │   │   │
│  │  │  │ Label: "分数: 0"                               │   │   │   │
│  │  │  └────────────────────────────────────────────────┘   │   │   │
│  │  │                                                        │   │   │
│  │  │  ┌───────────────┐  ┌───────────────┐                │   │   │
│  │  │  │   Button      │  │   Button      │                │   │   │
│  │  │  │   "开始游戏"   │  │   "设置"       │                │   │   │
│  │  │  └───────────────┘  └───────────────┘                │   │   │
│  │  │                                                        │   │   │
│  │  └──────────────────────────────────────────────────────┘   │   │
│  │                                                              │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 音频系统

### 背景音乐

```gdscript
## MusicPlayer.gd
extends AudioStreamPlayer

@export var fade_duration: float = 1.0

func play_with_fade(stream: AudioStream, from_position: float = 0.0) -> void:
    var tween := create_tween()
    tween.tween_property(self, "volume_db", -80.0, fade_duration)
    await tween.finished
    stream_paused = false
    volume_db = 0.0
    play(from_position)
```

---

## 自动加载 (Autoload)

全局单例通过 Autoload 实现：

```gdscript
## Global.gd (设置: Project → Project Settings → Autoload)
extends Node

var score: int = 0
var player_health: int = 100

func add_score(amount: int) -> void:
    score += amount

func reset_game() -> void:
    score = 0
    player_health = 100
```

---

## 与 Phaser 的映射关系

| Phaser 3 | Godot 4 |
|----------|---------|
| Scene | Node + _enter_tree/_exit_tree |
| GameObject | Node |
| Sprite | Sprite2D / AnimatedSprite2D |
| Group | Node (子节点) |
| Container | Node2D (嵌套) |
| Physics.Arcade | CharacterBody2D |
| Tweens | Tween 节点 / create_tween() |
| Camera | Camera2D |
| Sound | AudioStreamPlayer |
| TileMap | TileMap |
| Input.keyboard | Input singleton |

---

## 项目结构

```
godot/
├── project.godot           # 项目配置
├── icon.svg               # 项目图标
├── scenes/                # 场景文件 (.tscn)
│   ├── main.tscn
│   ├── player/
│   │   └── player.tscn
│   ├── ui/
│   │   ├── hud.tscn
│   │   └── pause_menu.tscn
│   └── levels/
│       └── level_1.tscn
├── scripts/               # GDScript 脚本 (.gd)
│   ├── main.gd
│   ├── player/
│   │   └── player_controller.gd
│   ├── ui/
│   │   ├── hud.gd
│   │   └── pause_menu.gd
│   └── shared/
│       ├── global.gd      # Autoload
│       └── constants.gd
├── resources/              # 游戏资源 (.tres)
│   ├── items/
│   │   └── coin.tres
│   └── ui/
│       └── button_style.tres
├── assets/                # 原始资源文件 (导入用)
│   ├── images/
│   ├── audio/
│   └── fonts/
└── agent-template/         # Agent 模板
    └── ...
```
