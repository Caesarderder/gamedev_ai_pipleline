---
km_id: reference.phaser-skills
km_type: reference
domain: skill-system
status: active
owner: maintainers
last_verified: 2026-05-13
source_of_truth:
  - .codex/skills/phaser/
  - docs/references/architecture/phaser-prototype-best-practices.md
validated_by:
  - manual-path-check
  - powershell-skill-frontmatter-and-heading-enumeration
tags:
  - domain:skill-system
  - domain:phaser-prototype
  - reference:phaser-skills
related:
  - domain.phaser-prototype
  - domain.skill-system
  - reference.phaser-prototype-best-practices
---

# Phaser Skill 知识地图

## 目标

把 `.codex/skills/phaser/` 下的 Phaser skill 组织成可检索的知识地图入口。后续做 Phaser 原型、审查或迁移前，先按任务主题选中最小相关 skill，再读取对应 `SKILL.md`。

## 事实

- 本节点只索引 `.codex/skills/phaser/` 下已存在的 28 个 `SKILL.md`。
- 这些 skill 是执行面和 API 使用指南；长期项目约束仍以 [KM:domain.phaser-prototype](../../domains/phaser-prototype.md) 和 `docs/` 知识地图为准。
- Phaser 原型的架构、UI 分层、性能和 Playwright 验证实践先读 [KM:reference.phaser-prototype-best-practices](../architecture/phaser-prototype-best-practices.md)，再按任务主题选择具体 API skill。
- Phaser 在本仓库只用于原型验证；不要把 Phaser skill 路由用于 Godot 生产代码。
- 涉及 Phaser 3 升级到 Phaser 4 时优先读 `v3-to-v4-migration`，不是直接套用普通实现 skill。

## 选用顺序

1. 先确认任务属于 Phaser 原型，而不是 Godot 生产。
2. 先读 [KM:reference.phaser-prototype-best-practices](../architecture/phaser-prototype-best-practices.md)，确认 Scene、domain、UI、资源、debug state 和 e2e 验证边界。
3. 如果任务是创建或改造 Phaser 项目骨架，再读 `game-setup-and-config`、`scenes`、`scale-and-responsive`。
4. 如果任务是玩法实现，按输入、物理、时间、事件、数据、对象组织等系统选择 skill。
5. 如果任务是表现层，按图像、动画、tween、文字、图形、摄像机、粒子、音频和后处理选择 skill。
6. 如果任务是地图、路径、数学或工具批处理，选择对应底层 utility skill。
7. 如果任务涉及 Phaser 4 新能力或 v3 迁移，先读版本类 skill，再读具体功能 skill。

## Skill 分组

### 项目骨架和场景

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `game-setup-and-config` | `.codex/skills/phaser/game-setup-and-config/SKILL.md` | `new Phaser.Game`、`GameConfig`、renderer、canvas、scale、pixel art、FPS、boot lifecycle | game setup、GameConfig、renderer、FPS |
| `scenes` | `.codex/skills/phaser/scenes/SKILL.md` | scene lifecycle、injected properties、SceneManager、parallel scenes、scene transition、restart、pause/resume | Scene、preload、create、update、scene transition |
| `scale-and-responsive` | `.codex/skills/phaser/scale-and-responsive/SKILL.md` | ScaleManager、FIT/RESIZE/EXPAND/ENVELOP、auto-center、fullscreen、orientation、resize | responsive、resize、fullscreen、scale mode |
| `loading-assets` | `.codex/skills/phaser/loading-assets/SKILL.md` | Loader、preload pattern、images、spritesheets、atlas、audio、JSON、tilemaps、bitmap fonts、pack file、progress events | preload、this.load、asset loading |

### 显示对象和 UI 表现

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `sprites-and-images` | `.codex/skills/phaser/sprites-and-images/SKILL.md` | Sprite/Image、texture/frame、position、scale、rotation、tint、alpha、origin、depth、specialized game objects | Sprite、Image、texture、setTint |
| `text-and-bitmaptext` | `.codex/skills/phaser/text-and-bitmaptext/SKILL.md` | Text、BitmapText、TextStyle、web fonts、word wrap、alignment、padding、dynamic text、resolution | Text、BitmapText、font、word wrap |
| `graphics-and-shapes` | `.codex/skills/phaser/graphics-and-shapes/SKILL.md` | Graphics、shape objects、fill/stroke、primitives、paths、generated textures、rounded rectangles、grid/star/line shapes | Graphics、fillRect、lineStyle、polygon |
| `game-object-components` | `.codex/skills/phaser/game-object-components/SKILL.md` | component mixins、Alpha、Depth、Flip、GetBounds、Lighting、Mask、Origin、ScrollFactor、Tint、Transform、Visible | component、mixin、transform、mask、bounds |
| `groups-and-containers` | `.codex/skills/phaser/groups-and-containers/SKILL.md` | Group、Container、Layer、object pooling、physics groups、nested transforms、batch operations | Group、Container、object pool、children |

### 动画、时间和运动

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `animations` | `.codex/skills/phaser/animations/SKILL.md` | spritesheet/atlas animations、AnimationManager、AnimationState、local/global animations、events、callbacks、Aseprite | sprite animation、spritesheet、play animation |
| `tweens` | `.codex/skills/phaser/tweens/SKILL.md` | Tween lifecycle、targets、property values、yoyo、repeat、stagger、TweenChain、callbacks、NumberTween | tween、ease、animate、stagger |
| `time-and-timers` | `.codex/skills/phaser/time-and-timers/SKILL.md` | Clock、TimerEvent、Timeline、delayedCall、looping timers、pause/resume、timeScale、sequencing | timer、delay、Clock、time event |
| `curves-and-paths` | `.codex/skills/phaser/curves-and-paths/SKILL.md` | Path、curves、PathFollower、Bezier、spline、ellipse、points along path、Graphics drawing | curve、path、spline、bezier |

### 输入、事件和状态

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `input-keyboard-mouse-touch` | `.codex/skills/phaser/input-keyboard-mouse-touch/SKILL.md` | keyboard、pointer、mouse、touch、setInteractive、drag/drop、hit areas、multi-touch、gamepad、key combos | keyboard、mouse、touch、pointer、drag |
| `events-system` | `.codex/skills/phaser/events-system/SKILL.md` | EventEmitter、scene/game/input/loader/animation/camera/sound/tween events、custom events、listener cleanup | events、on、emit、EventEmitter |
| `data-manager` | `.codex/skills/phaser/data-manager/SKILL.md` | DataManager、Scene Data Plugin、Registry、per-game-object data、changedata events、persistence pattern | setData、getData、data events |

### 物理、地图和世界交互

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `physics-arcade` | `.codex/skills/phaser/physics-arcade/SKILL.md` | Arcade World、Body、StaticBody、velocity、gravity、collide/overlap、groups、world bounds、collision categories | arcade、velocity、gravity、collide |
| `physics-matter` | `.codex/skills/phaser/physics-matter/SKILL.md` | Matter world、rigid bodies、constraints、composites、compound bodies、sensors、collision filtering、queries、debug | Matter、constraint、rigid body、sensor |
| `tilemaps` | `.codex/skills/phaser/tilemaps/SKILL.md` | Tiled JSON、TilemapLayer、TilemapGPULayer、tilesets、collision、tile properties、object layers、animated tiles | Tilemap、Tiled、tile collision |
| `cameras` | `.codex/skills/phaser/cameras/SKILL.md` | CameraManager、main camera、viewport/world scroll、follow、zoom、bounds、effects、multi-camera、deadzone、filters | camera、viewport、scroll、zoom、follow |

### 视觉特效、渲染和音频

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `particles` | `.codex/skills/phaser/particles/SKILL.md` | ParticleEmitter、EmitterOp、flow/explode、color/tint、gravity wells、emission/death zones、callbacks、bounds | particles、emitter、explosion、fire |
| `filters-and-postfx` | `.codex/skills/phaser/filters-and-postfx/SKILL.md` | Phaser 4 filters、FilterList、filter controllers、camera filters、chaining、masks via filters、CaptureFrame | filter、post-processing、shader、bloom |
| `render-textures` | `.codex/skills/phaser/render-textures/SKILL.md` | RenderTexture、DynamicTexture、command buffer、preserve mode、stamp、capture、snapshot、procedural texture、minimap | RenderTexture、DynamicTexture、snapshot、stamp |
| `audio-and-sound` | `.codex/skills/phaser/audio-and-sound/SKILL.md` | SoundManager、WebAudio/HTML5 Audio、sound instances、volume/rate/detune、looping、markers、spatial audio、autoplay policy | sound、audio、music、volume、mute |

### 工具、数学和批处理

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `actions-and-utilities` | `.codex/skills/phaser/actions-and-utilities/SKILL.md` | Actions pattern、PropertyValueSet/Inc、geometry placement、alignment、distribution、array/object/string utilities | align、grid layout、actions、batch set |
| `geometry-and-math` | `.codex/skills/phaser/geometry-and-math/SKILL.md` | geometry classes、intersection tests、angle/distance/interpolation/snap/easing、Vector2/3、Matrix4、RandomDataGenerator、Color | Vector2、Rectangle、math、distance、random |

### 版本和迁移

| skill | 路径 | 主要覆盖 | 触发词 |
| --- | --- | --- | --- |
| `v4-new-features` | `.codex/skills/phaser/v4-new-features/SKILL.md` | Phaser 4 additions、Filters、RenderNodes、CaptureFrame、Gradient、Noise、SpriteGPULayer、Lighting、TilemapGPULayer | new in v4、RenderNode、SpriteGPULayer |
| `v3-to-v4-migration` | `.codex/skills/phaser/v3-to-v4-migration/SKILL.md` | v3 到 v4 breaking changes、pipelines 到 render nodes、FX/masks 到 filters、tint、camera、texture、shader、removed APIs | migrate、upgrade、v3 to v4 |

## 组合规则

| 任务 | 推荐读取组合 |
| --- | --- |
| 新建可运行 Phaser 原型 | `game-setup-and-config` + `scenes` + `loading-assets` + `scale-and-responsive` |
| 做角色移动和碰撞 | `input-keyboard-mouse-touch` + `physics-arcade` 或 `physics-matter` + `sprites-and-images` |
| 做 UI/HUD | `text-and-bitmaptext` + `graphics-and-shapes` + `events-system` |
| 做动画反馈 | `animations` + `tweens` + `particles` + `audio-and-sound` |
| 做地图关卡 | `tilemaps` + `cameras` + `physics-arcade` + `loading-assets` |
| 做程序化绘制或缓存 | `graphics-and-shapes` + `render-textures` + `geometry-and-math` |
| 做 Phaser 4 渲染特性 | `v4-new-features` + `filters-and-postfx` + `render-textures` |
| 迁移旧 Phaser 3 原型 | `v3-to-v4-migration` + 受影响功能对应 skill |

## 入口或路径

- skill 根目录：`.codex/skills/phaser/`
- Phaser 原型最佳实践：[KM:reference.phaser-prototype-best-practices](../architecture/phaser-prototype-best-practices.md)
- Phaser 原型领域：[KM:domain.phaser-prototype](../../domains/phaser-prototype.md)
- Skill 系统领域：[KM:domain.skill-system](../../domains/skill-system.md)

## 验证

2026-05-13 使用 PowerShell 枚举 `.codex/skills/phaser/**/SKILL.md`，读取每个 skill 的 frontmatter `name`、`description` 和 Markdown heading，确认共有 28 个 Phaser skill。

## 相关节点

- [KM:domain.phaser-prototype](../../domains/phaser-prototype.md)
- [KM:domain.skill-system](../../domains/skill-system.md)
- [KM:reference.phaser-prototype-best-practices](../architecture/phaser-prototype-best-practices.md)
