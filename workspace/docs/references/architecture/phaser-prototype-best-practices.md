---
km_id: reference.phaser-prototype-best-practices
km_type: reference
domain: phaser-prototype
status: active
owner: maintainers
last_verified: 2026-05-13
source_of_truth:
  - docs/references/architecture/phaser-prototype-best-practices.md
  - docs/domains/phaser-prototype.md
  - docs/references/skills/phaser-skills.md
validated_by:
  - manual-docs-restructure
tags:
  - domain:phaser-prototype
  - reference:phaser-best-practices
  - quality:prototype-architecture
related:
  - domain.phaser-prototype
  - reference.phaser-skills
  - map.invariants
---

# Phaser 原型最佳实践

## 目标

约束 Phaser 原型的代码结构、UI 分层、性能风险和自动验证方式，防止把完整游戏规则、经营 UI 和结算逻辑都塞进一个 Scene。本文适用于 Phaser HTML5 原型，不适用于 Godot 正式生产代码。

## 位置判断

本节点原位于 `docs/references/skills/phaser-best-practice.md`。该位置不够准确：`docs/references/skills/` 主要记录 repo-local skill 清单、触发入口和执行面索引，而本文内容是 Phaser 原型架构与质量实践。

当前更合理的位置是 `docs/references/architecture/phaser-prototype-best-practices.md`：

- 它描述 Phaser 原型的分层架构，而不是某个具体 skill。
- 它会被 [KM:domain.phaser-prototype](../../domains/phaser-prototype.md) 作为原型实践约束读取。
- 它可以反向链接到 [KM:reference.phaser-skills](../skills/phaser-skills.md)，用于选择具体 Phaser API skill。

## 一句话原则

Phaser Scene 负责表现、输入、动画、相机和生命周期；纯 TypeScript 模块负责规则、状态、结算和事件；HTML/DOM 或独立 UI 层负责复杂经营 UI；Playwright 负责自动验证。

不要把所有游戏规则、事故触发、记忆系统、结算逻辑和 UI 状态都写死在一个 Scene 的 `create()` 和 `update()` 里。

## 推荐分层

| 层 | 职责 | 不要做 |
| --- | --- | --- |
| `phaser/scenes/` | Boot、Preload、Office、Result 等屏幕或层级生命周期 | 不保存权威经营规则 |
| `phaser/objects/` | 小人、办公室对象、气泡池、视觉对象封装 | 不直接结算经济系统 |
| `phaser/rendering/` | 将 `GameState` 映射为办公室视觉状态 | 不修改核心状态 |
| `domain/` | `GameState`、员工状态、任务应用、事件触发、结算生成 | 不依赖 Phaser API |
| `data/` | 任务卡、事故卡、初始状态、文本片段 | 不写 Scene 逻辑 |
| `ui/` | 状态栏、任务卡、事件选择、结果页和长文本 | 不接管 Phaser 世界对象 |
| `debug/` | 开发态 debug state 暴露 | 不暴露生产秘密 |
| `tests/e2e/` | Playwright smoke 与流程验证 | 不只依赖截图判断规则 |

推荐第一版原型结构：

```text
src/
  main.ts
  phaser/
    config.ts
    scenes/
      BootScene.ts
      PreloadScene.ts
      OfficeScene.ts
      ResultScene.ts
    objects/
      EmployeeSprite.ts
      OfficeView.ts
      BubblePool.ts
    rendering/
      getOfficeVisualState.ts
      renderOfficeState.ts
  domain/
    GameState.ts
    EmployeeState.ts
    TaskCard.ts
    EventCard.ts
    MemoryFact.ts
    simulation.ts
    eventTrigger.ts
    resultGenerator.ts
    clampState.ts
  data/
    initialState.ts
    taskCards.ts
    eventCards.ts
  ui/
    panels/
      TopStatusBar.tsx
      TaskCardPanel.tsx
      EventDecisionPanel.tsx
      ResultPanel.tsx
  debug/
    exposeDebugState.ts
tests/
  e2e/
    prototype-smoke.spec.ts
```

## Scene 规则

- 一个 Scene 表示一个主要屏幕或层级，例如 `BootScene`、`PreloadScene`、`OfficeScene`、`ResultScene`。
- 多个 Scene 可以同时运行，但只在有明确层级收益时使用，例如 `OfficeScene` 加 `UIScene`。
- Scene 负责显示结果、播放反馈和转发生命周期事件。
- 权威状态不要只存在于 Scene 字段、Sprite 自定义字段或 Text 文本里。
- Scene 重启、关闭或销毁时，必须清理挂到 `window`、DOM、自定义 EventBus 或外部 store 的监听器。

## 规则与状态

经营规则必须放在纯 TypeScript 模块中，确保可测试、可复用、可迁移。

```ts
export type GameState = {
  week: number;
  cash: number;
  progress: number;
  quality: number;
  morale: number;
  techDebt: number;
  expectation: number;
  reputation: number;
  memories: MemoryFact[];
};

export function applyTask(state: GameState, task: TaskCard): GameState {
  return clampState({
    ...state,
    cash: state.cash + task.effects.cash,
    progress: state.progress + task.effects.progress,
    quality: state.quality + task.effects.quality,
    morale: state.morale + task.effects.morale,
    techDebt: state.techDebt + task.effects.techDebt,
    expectation: state.expectation + task.effects.expectation,
    reputation: state.reputation + task.effects.reputation,
    memories: [
      ...state.memories,
      {
        week: state.week,
        type: "decision",
        text: task.memoryText,
      },
    ],
  });
}
```

Scene 中只消费结果：

```ts
const nextState = applyTask(this.gameState, selectedTask);
this.renderState(nextState);
```

## 数据驱动内容

任务卡、事故卡、结算规则、员工视觉状态和结果文本都应数据化。

- 卡牌是数据，不是 Scene 里的 `if/else` 堆叠。
- 事故来自状态条件，不是纯随机砸脸。
- 每个关键选择至少产生三类结果：状态变化、视觉反馈、`memory` 记录。
- 结算页面要引用玩家具体选择，不要只输出抽象评分或人格标签。

示例：

```ts
export type StatEffects = {
  cash: number;
  progress: number;
  quality: number;
  morale: number;
  techDebt: number;
  expectation: number;
  reputation: number;
};

export type TaskCard = {
  id: string;
  name: string;
  description: string;
  effects: StatEffects;
  memoryText: string;
};
```

## UI 分层

经营模拟通常有大量按钮、卡牌、面板、tooltip、状态栏和长文本。复杂 UI 优先使用 HTML/DOM 或前端框架 overlay，Phaser canvas 主要负责办公室画面、小人、动画、相机和视觉反馈。

推荐边界：

| 内容 | 推荐实现 |
| --- | --- |
| 办公室画面、小人、白板、工位 | Phaser |
| 状态栏、任务卡、事件选择、员工面板 | HTML/DOM UI |
| 公司年表、员工后日谈、项目遗产 | HTML/DOM UI |
| 像素风气泡、办公室内状态牌 | Phaser Sprite 或 NineSlice |
| 大量中文段落和可测试按钮 | HTML/DOM UI |

UI 元素必须有稳定 selector 或可访问名称，方便 Playwright 和 AI 验证：

```html
<button data-testid="task-card" data-task-id="core_feature">
  做核心功能
</button>
```

## Text 与性能

- 少量标题、静态标签可以使用 Phaser Text。
- 大量或频繁更新的状态文本优先使用 HTML UI 或 BitmapText。
- 长篇结算文本、中文段落和任务描述优先使用 HTML。
- 不要在 `update()` 中频繁改大量 Text，避免重建内部 canvas 与上传纹理。

性能优先级：

1. 不在 `update()` 中创建对象。
2. 不频繁更新大量 Phaser Text。
3. 不滥用 Graphics 动态绘制。
4. 不使用大量散图。
5. 不把 canvas 设得过大。
6. 不在每次状态变化时重建整个 UI。
7. 用对象池处理频繁出现和消失的小对象。
8. 用 atlas 和 BitmapText 处理大量重复资源。

## Scale 与输入

原型阶段优先使用固定逻辑分辨率，例如 `1280x720`，并用 Phaser Scale Manager 适配父容器。

```ts
export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game-root",
  width: 1280,
  height: 720,
  backgroundColor: "#1d1b22",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1280,
    height: 720,
  },
  scene: [BootScene, PreloadScene, OfficeScene, ResultScene],
};
```

输入边界：

- 办公室内点小人、点白板、点工位：Phaser input。
- 任务卡、事件选项、结算按钮：HTML button。
- 键盘快捷键：统一放入 input controller。
- 避免同一次点击同时命中 HTML UI 和 canvas 背后的游戏对象。

## 资源与对象生命周期

- 资源 key 统一管理，避免魔法字符串。
- 小人动画、UI 图标和办公室装饰优先使用 atlas 或 spritesheet。
- 不要让每个小图标都是一张独立 PNG。
- 频繁生成/消失的对象使用对象池，例如气泡、Bug 图标、感叹号、点击反馈和临时提示。
- 非物理经营原型不要默认引入 Matter；需要简单碰撞时优先 Arcade；小人走动通常用 tween、path 或手写插值即可。

资源 key 示例：

```ts
export const AssetKeys = {
  OfficeTiles: "office.tiles",
  EmployeeAtlas: "employee.atlas",
  UiPanel: "ui.panel",
  BugIcon: "ui.bugIcon",
} as const;
```

## `update()` 边界

`update()` 只做逐帧必须变化的事情：

- 小人移动插值。
- 动画状态检查。
- 相机跟随。
- 少量时间累计。

不要在 `update()` 中做：

- 每周结算。
- 任务卡生成。
- 事故选择。
- 结算文本生成。
- 大型数组过滤或排序。
- 对象创建、资源加载或完整 UI 重建。

## 视觉反馈

玩家的关键选择至少要有三层反馈：

| 反馈层 | 示例 |
| --- | --- |
| 即时反馈 | 按钮按下、卡牌高亮、音效 |
| 状态反馈 | 数值变化、小人状态变化、办公室灯光变化 |
| 叙事反馈 | `memory log` 记录选择与后果 |

对经营模拟，结算页面是核心体验的一部分，应尽早实现。结算生成器应是纯函数，基于 `GameState.memories` 和最终状态生成公司年表、未兑现承诺、项目遗产和员工后日谈。

## Debug State 与 Playwright

Phaser canvas 的语义不容易被 Playwright 直接理解，因此开发模式必须暴露最小 debug state：

```ts
declare global {
  interface Window {
    __gameDebug?: {
      getState: () => unknown;
    };
  }
}

export function exposeDebugState(getState: () => unknown) {
  if (import.meta.env.DEV) {
    window.__gameDebug = { getState };
  }
}
```

建议包含：

- `week`
- `cash`
- `progress`
- `quality`
- `morale`
- `techDebt`
- `expectation`
- `reputation`
- `memoryCount`
- `resultGenerated`

验证重点：

- 游戏能启动，canvas 可见，无控制台错误。
- 玩家能开始一局。
- 任务卡可以选择。
- 周次可以推进。
- 事故选择可以处理。
- 上线结算可达。
- debug state 与 UI 结果一致。

## 与 Phaser Skill 的关系

本文是架构和质量参考，不替代具体 API skill。实现时先按本文确定分层，再从 [KM:reference.phaser-skills](../skills/phaser-skills.md) 选择最小相关 skill：

- 新建原型：`game-setup-and-config`、`scenes`、`loading-assets`、`scale-and-responsive`。
- UI/HUD：`text-and-bitmaptext`、`graphics-and-shapes`、`events-system`。
- 输入：`input-keyboard-mouse-touch`。
- 动画反馈：`animations`、`tweens`、`particles`、`audio-and-sound`。
- 对象池：`groups-and-containers`。
- Phaser 3 到 Phaser 4：`v3-to-v4-migration`。

## 最重要的 10 条

1. Scene 管表现，domain 管规则。
2. 不要把整个游戏写进一个 Scene。
3. 任务卡、事故卡、结算规则数据化。
4. 经营 UI 用 HTML overlay，不要全用 canvas。
5. 每个关键 UI 加 `data-testid` 或可访问名称。
6. 频繁文本更新少用 Phaser Text。
7. 资源 key 统一管理，图集优先。
8. `update()` 里不要创建对象或重建 UI。
9. 小人先做状态表现机，不做复杂 AI。
10. 结算页面要引用玩家具体选择，而不是只给抽象标签。

## 验证

文档维护时检查：

- 本节点有合法 frontmatter。
- `km_id` 唯一。
- `related` 指向已存在节点。
- [KM:domain.phaser-prototype](../../domains/phaser-prototype.md) 链接到本节点。
- [KM:reference.phaser-skills](../skills/phaser-skills.md) 说明本文与具体 API skill 的边界。

实现 Phaser 原型后检查：

- `npm run build` 可运行时必须通过。
- 如果仓库有 Playwright 测试，运行 `npm test` 或项目指定 e2e 命令。
- 若行为变化影响性能或移植建议，更新 Phaser 性能报告或 Godot 移植建议。

## 相关节点

- [KM:domain.phaser-prototype](../../domains/phaser-prototype.md)
- [KM:reference.phaser-skills](../skills/phaser-skills.md)
- [KM:workflow.code-writing-review](../../workflows/code-writing-review.md)
- [KM:workflow.impact-map](../../workflows/impact-map.md)
