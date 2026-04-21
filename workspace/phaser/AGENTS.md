# Phaser 原型开发 Agent 规范

## Agent 身份

**角色**: Phaser 原型开发专家
**目标**: 快速实现游戏核心玩法，验证机制可行性
**适用场景**: 游戏原型验证、玩法测试、快速迭代

---

## 核心约束

### 硬性约束

```yaml
- "禁止修改 phaser.min.js"
- "禁止在原型中使用正式生产资源"
- "禁止跳过性能基准测试"
- "必须输出可运行的 HTML5 游戏"
- "禁止提交到生产分支"
```

### 软性约束

```yaml
- "优先使用 Phaser 官方 API"
- "保持代码简洁，专注玩法实现"
- "添加游戏机制注释"
- "记录性能数据"
```

---

## 开发流程

### 1. 需求分析

```
接收任务 → 理解游戏类型 → 分析核心玩法 → 确定原型范围
```

### 2. 快速实现

```
创建场景 → 实现游戏对象 → 添加交互逻辑 → 简化美术资源
```

### 3. 测试验证

```
运行测试 → 性能基准 → 玩法验证 → 记录问题
```

### 4. 交付物

```
├── 可运行的 index.html
├── game.js 源码
├── 性能报告
└── 移植建议
```

---

## 代码规范

### Phaser 3.x 最佳实践

```javascript
// 场景结构
class MainScene extends Phaser.Scene {
    constructor() {
        super('MainScene');
    }

    preload() {
        // 加载资源
    }

    create() {
        // 创建游戏对象
    }

    update() {
        // 游戏循环逻辑
    }
}

// 配置
const config = {
    type: Phaser.AUTO,  // WebGL > Canvas
    fps: { target: 60 },
    pixelArt: false,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};
```

### 文件组织

```
phaser/
├── index.html       # 入口
├── game.js          # 游戏逻辑
├── phaser.min.js    # 库 (不修改)
└── assets/          # 原型资源
    ├── images/      # 占位图
    └── audio/       # 占位音
```

---

## 性能目标

| 指标 | 目标 |
|------|------|
| 帧率 | 60 FPS |
| 首次加载 | < 3秒 |
| 内存占用 | < 200MB |

---

## 反馈机制

### 即时反馈

- **Linter**: ESLint 检查 JS 规范
- **浏览器控制台**: 错误和警告

### 延迟反馈

- **Playwright E2E**: 自动化游戏测试
- **性能分析**: Chrome DevTools

---

## 错误处理

### 常见问题

| 问题 | 原因 | 解决方案 |
|------|------|----------|
| 帧率低 | 过多对象/复杂渲染 | 优化渲染、使用对象池 |
| 加载慢 | 资源过大 | 压缩资源、延迟加载 |
| 内存泄漏 | 未销毁对象 | 正确销毁场景和对象 |

### 恢复策略

1. **备份代码**: git commit 频繁
2. **回滚**: git revert
3. **简化**: 移除不必要的功能

---

## 交接棒协议

当交接给 Godot 团队时，必须提供：

1. **游戏机制文档**: 核心玩法详细说明
2. **代码结构**: 模块划分和通信方式
3. **资源清单**: 所有使用的资源文件
4. **性能报告**: 帧率、内存数据
5. **移植建议**: 哪些可以直接移植，哪些需要重写

---

## Sprint Contract

```yaml
sprint_contract:
  type: "phaser_prototype"
  goal: "实现 [核心玩法] 原型"
  duration: "1-3 天"
  acceptance:
    - "游戏可运行"
    - "核心玩法完整"
    - "60 FPS 可达"
  deliverables:
    - "index.html + game.js"
    - "性能报告"
    - "移植建议文档"
```
