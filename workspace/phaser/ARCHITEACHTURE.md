# Phaser 原型架构

## 架构概述

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Phaser 3.x 架构                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                      index.html                              │   │
│  │                   (入口文件, 加载 Phaser)                     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                              │                                      │
│                              ▼                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                         game.js                              │   │
│  │                    (游戏主逻辑)                               │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐               │   │
│  │  │  Scene 1  │  │  Scene 2  │  │  Scene N  │  ...         │   │
│  │  │ (场景1)   │  │ (场景2)   │  │ (场景N)   │               │   │
│  │  └───────────┘  └───────────┘  └───────────┘               │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐               │   │
│  │  │  Game    │  │  Display  │  │   Input   │               │   │
│  │  │  Objects │  │   List    │  │  Manager  │               │   │
│  │  └───────────┘  └───────────┘  └───────────┘               │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │  ┌─────────────────────────────────────────────────────┐   │   │
│  │  │              Phaser 3.x Core Engine                  │   │   │
│  │  │    (渲染: WebGL/Canvas | 物理: Arcade/Matter)       │   │   │
│  │  └─────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                              │                                      │
│                              ▼                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                      phaser.min.js                           │   │
│  │                   (Phaser 库, 不修改)                         │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Phaser 游戏结构

### 入口文件 (index.html)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Game Prototype</title>
    <style>
        body { margin: 0; padding: 0; background: #000; }
        canvas { display: block; margin: 0 auto; }
    </style>
</head>
<body>
    <script src="phaser.min.js"></script>
    <script src="game.js"></script>
</body>
</html>
```

### 游戏配置 (game.js)

```javascript
// 游戏配置
const config = {
    type: Phaser.AUTO,        // 自动选择 WebGL 或 Canvas
    width: 800,
    height: 600,
    fps: { target: 60 },
    backgroundColor: '#000000',
    pixelArt: false,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// 启动游戏
const game = new Phaser.Game(config);
```

---

## 场景生命周期

```
┌─────────────────────────────────────────────────────────────────────┐
│                        场景生命周期                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  preload() ──────→ create() ──────→ update() ──────→ shutdown()     │
│       │                 │                │               │          │
│       ▼                 ▼                ▼               ▼          │
│  加载资源            创建对象           游戏循环          清理资源     │
│  (一次性)           (一次性)          (每帧调用)        (退出时)    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 游戏对象层次

```
┌─────────────────────────────────────────────────────────────────────┐
│                        游戏对象层次结构                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Game (游戏实例)                                                     │
│  └── Scene (场景)                                                    │
│      ├── GameObjects (游戏对象)                                      │
│      │   ├── Image (静态图片)                                       │
│      │   ├── Sprite (动画精灵)                                       │
│      │   ├── Text (文本)                                            │
│      │   ├── Graphics (矢量图形)                                     │
│      │   ├── TileSprite (瓦片精灵)                                  │
│      │   └── BitmapText (位图文本)                                   │
│      │                                                              │
│      ├── GameObjectContainers (容器)                                │
│      │   └── Container (可嵌套)                                      │
│      │                                                              │
│      ├── DOMElement (DOM 元素)                                      │
│      └── Graphics (绘图)                                            │
│                                                                     │
│  GameObjects 共享组件:                                               │
│  ├── Transform (位置、旋转、缩放)                                    │
│  ├── Alpha (透明度)                                                 │
│  ├── BlendMode (混合模式)                                           │
│  ├── Pipeline (渲染管道)                                            │
│  ├── Visible (可见性)                                               │
│  └── ScrollFactor (滚动因子)                                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 物理系统

### Arcade Physics (适合 2D 平台游戏)

```javascript
// 启用物理
physics: {
    default: 'arcade',
    arcade: {
        gravity: { y: 300 },
        debug: false
    }
}

// 添加物理属性
player.body.setCollideWorldBounds(true);
player.body.setBounce(0.2);
player.body.setDrag(100, 0);

// 碰撞检测
this.physics.add.collider(player, platforms);
this.physics.add.overlap(player, coins, collectCoin, null, this);
```

---

## 输入系统

```javascript
// 键盘输入
const cursors = this.input.keyboard.createCursorKeys();

// 手势
this.input.on('pointerdown', (pointer) => {
    // 点击处理
});

// 拖拽
this.input.setDraggable([sprite1, sprite2]);
this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
    gameObject.x = dragX;
    gameObject.y = dragY;
});
```

---

## 资源管理

### 加载资源

```javascript
preload() {
    this.load.image('sky', 'assets/sky.png');
    this.load.spritesheet('dude', 'assets/dude.png', {
        frameWidth: 32,
        frameHeight: 48
    });
    this.load.audio('music', 'assets/music.mp3');
}
```

### 使用资源

```javascript
create() {
    this.add.image(400, 300, 'sky');
    const player = this.physics.add.sprite(100, 450, 'dude');
    this.sound.play('music');
}
```

---

## 相机系统

```javascript
// 设置相机边界
this.cameras.main.setBounds(0, 0, 1600, 600);

// 跟随目标
this.cameras.main.startFollow(player);

// 相机效果
this.cameras.main.fadeIn(1000);
this.cameras.main.shake(500, 0.01);
this.cameras.main.flash(500);
```

---

## Tween 动画

```javascript
// 简单动画
this.tweens.add({
    targets: logo,
    y: 300,
    duration: 2000,
    ease: 'Sine.easeInOut',
    yoyo: true,
    repeat: -1
});
```

---

## 组 (Group)

```javascript
// 创建组
const platforms = this.physics.add.staticGroup();

// 添加对象
platforms.create(100, 400, 'ground');

// 遍历
platforms.getChildren().forEach((platform) => {
    platform.body.checkCollision.down = false;
});
```

---

## 与 Godot 的映射关系

| Phaser 概念 | Godot 等价 |
|-------------|-----------|
| Scene | Scene / Node |
| GameObject | Node / Object |
| Sprite | Sprite2D / Sprite3D |
| Container | Node2D (嵌套) |
| Physics.Arcade | CharacterBody2D / RigidBody2D |
| Tweens | Tween 节点 |
| Camera | Camera2D / Camera3D |
| Sound | AudioStreamPlayer |
