---
km_id: workflow.game-system-spec
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/workflows/lightweight-gdd-maintenance.md
  - docs/workflows/game-loop-meta-design.md
  - skills/caesar-gamedev/skills/mechanic-spec-writer/SKILL.md
  - skills/caesar-gamedev/skills/phaser-prototype-planner/SKILL.md
  - docs/domains/planning.md
  - docs/domains/game-design.md
validated_by:
  - manual-skill-and-web-review
tags:
  - workflow:game-system-spec
  - domain:planning
  - domain:game-design
related:
  - workflow.lightweight-gdd-maintenance
  - workflow.game-loop-meta-design
  - domain.planning
  - domain.game-design
---

# 游戏系统策划方案

## 目标

把轻量 GDD、核心循环和 meta 设计整理成可执行的完整策划方案，明确玩法规则、状态变量、玩家输入、系统输出、结算条件、边界情况和原型验收标准。

这个 workflow 的产物应该能直接交给 Phaser 原型规划；但它仍然是策划规格，不是代码实现。

## 适用场景

- 已有 GDD 和循环设计，需要把玩法写成规则、状态、输入、输出。
- 准备进入 Phaser 原型计划前，需要减少 AI 实现时的自由发挥。
- 需要把某个机制写成可测试、可移植到 Godot 的规格。
- Playtest 后发现规则不清、状态不可读、输入没有代价或输出不能解释因果。

## 不适用场景

- 创意仍未收敛：先用 [KM:workflow.game-idea-interview](game-idea-interview.md)。
- GDD 还没有范围控制：先用 [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)。
- 三层循环还没打通：先用 [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)。
- 已进入实际 Phaser 代码拆分：转入 Phaser 原型规划或对应实现流程。

## 输入

- 轻量 GDD。
- `30 秒 / 5 分钟 / 30 分钟` 循环设计。
- Meta 结构、范围控制和明确不做内容。
- 目标原型阶段：通常是 Phaser 原型验证前。

## 输入质量门槛

进入系统策划前至少要明确：

- 核心循环已经能被一句话画成箭头。
- 玩家输入不是空泛动词，而是可触发的动作。
- 核心状态至少有 3 类：玩家可控、系统压力、结算结果。
- 原型要验证的问题已经明确。

## 步骤

1. 提取设计承诺。
   - 玩家身份、目标、核心幻想和主要压力来源。
   - 本方案只承接已确认或明确标注为待验证的内容。
2. 划分规格边界。
   - 一个规格只写一个主要系统或一组强相关系统。
   - 如果出现两个互不依赖的大系统，拆成多个规格并互相链接。
3. 定义核心对象。
   - 写清玩家、角色、资源、任务、事件、地点、项目、敌人或其他系统对象。
   - 每个对象说明用途、关键属性、状态归属和是否进入原型。
4. 定义状态变量。
   - 列出变量名、含义、类型、范围、初始值、变化来源、可见反馈、失败/成功影响。
   - 区分模拟真相和表现层状态。
   - 具体数值默认是调参假设，不写成最终平衡。
5. 定义玩家输入。
   - 写清玩家能做的动作、触发条件、消耗、风险、冷却或限制。
   - 输入必须服务循环，不保留“看起来以后可能有用”的按钮。
6. 定义系统输出。
   - 包括数值变化、动画/小人行为、UI 提示、事件触发、音效、结算文本和阶段变化。
   - 输出必须帮助玩家理解因果，不只是装饰。
7. 写玩法规则。
   - 用规则表描述条件、执行、结果和例外。
   - 规则应能解释每层循环如何推进。
   - 优先使用确定性规则；随机事件要写触发条件、权重、冷却和保护机制。
8. 写状态转换。
   - 明确合法状态、状态迁移、失败状态、恢复路径和不可达状态。
   - 复杂系统需要状态图或箭头文本。
9. 写事件和内容结构。
   - 只定义内容类型、字段和少量示例，不批量编造大量卡牌、剧情或数值。
   - 示例必须标注为示例或待验证。
10. 写胜负、阶段和结算。
   - 定义成功、失败、阶段推进、局内结束和 meta 反馈。
   - 结算必须让玩家看见关键决策如何影响结果。
11. 写 UI 与反馈需求。
   - 每个核心状态都要有玩家可读的反馈。
   - 每个关键输入都要有执行前提示、执行后反馈和失败说明。
12. 写 Phaser 原型规格。
   - 列出必须实现、可延后、明确不做。
   - 输出最小数据表、UI 面板、交互路径和 Playtest 验收标准。
   - 规则尽量保持引擎无关，方便后续 Godot 移植。
13. 标记风险和待确认。
   - 标出数值风险、内容量风险、UI 复杂度、反馈不足和玩家理解风险。

## 输出模板

```text
系统名称:
设计意图:
范围边界:

核心对象:
| 对象 | 用途 | 关键属性 | 是否进原型 |

状态变量:
| 状态 | 含义 | 类型/范围 | 初始值 | 变化来源 | 玩家反馈 | 结算影响 |

玩家输入:
| 输入 | 触发条件 | 消耗/风险 | 限制 | 结果 | 反馈 |

系统输出:
| 输出 | 来源规则 | 呈现方式 | 玩家应理解的信息 |

玩法规则:
| 规则 ID | 条件 | 执行 | 结果 | 例外 |

状态转换:

事件与内容结构:

胜负、阶段和结算:

UI 与反馈:

Phaser 原型规格:
- 必须实现:
- 可延后:
- 明确不做:
- 验收标准:

Godot 可移植备注:

风险与待确认:
```

## 停止条件

- 规则、状态、输入和输出四类信息已完整成表。
- 每个核心状态都有变化来源和玩家可读反馈。
- 每个玩家输入都有代价、结果和使用场景。
- 系统输出能支持玩家理解因果链。
- 已能据此拆出 Phaser 原型任务，但还没有越界到代码实现。

## 验证

- 读者能根据策划方案画出核心循环和状态流。
- Phaser 原型任务能从“必须实现”列表中直接拆出。
- Playtest 问题能覆盖玩家是否理解规则、状态变化和结算因果。
- 检查方案没有引入 GDD 和循环设计之外的新大系统。
- 检查每条规则是否有输入、处理、输出或状态变化。

## 常见失败模式

- 一个规格写多个无关系统，导致无法实现和验证。
- 状态变量只有名字，没有变化来源和玩家反馈。
- 输入没有代价或限制，玩家总能找到单一最优动作。
- 输出只是装饰，不能解释规则因果。
- 随机事件没有保护机制，削弱玩家决策感。
- Phaser 规格绑定具体场景实现，导致后续 Godot 难以移植。

## 参考依据

- 本地 skill：`mechanic-spec-writer` 要求写清状态、输入、规则、反馈、边界情况、调参参数、验收测试和 Phaser/Godot 备注。
- 本地 skill：`phaser-prototype-planner` 要求从设计中提取原型目标、系统计划、输入、HUD、任务和验证标准，并保持规则可移植。
- 设计规格最佳实践强调单一职责：一个 spec 不应混写两个不相关系统。
- MDA 框架提醒规则和数据结构只是机制，必须检查它们如何在玩家输入和系统输出中形成动态与体验。

## 相关节点

- [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)
- [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)
- [KM:domain.planning](../domains/planning.md)
- [KM:domain.game-design](../domains/game-design.md)
