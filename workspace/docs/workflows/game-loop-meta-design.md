---
km_id: workflow.game-loop-meta-design
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - docs/workflows/lightweight-gdd-maintenance.md
  - skills/caesar-gamedev/skills/core-loop-designer/SKILL.md
  - docs/domains/game-design.md
  - docs/domains/planning.md
validated_by:
  - manual-skill-and-web-review
tags:
  - workflow:game-loop-meta-design
  - domain:game-design
  - domain:planning
related:
  - workflow.lightweight-gdd-maintenance
  - workflow.game-system-spec
  - domain.game-design
  - domain.planning
---

# 游戏循环与 Meta 设计

## 目标

基于轻量 GDD 设计可验证的游戏循环、meta 结构和 `30 秒 / 5 分钟 / 30 分钟` 三层体验节奏，确保核心操作、短期目标、中期策略和长期成长互相支撑。

这个 workflow 用来回答：玩家为什么愿意再做一次、再玩 5 分钟、再开一局。

## 适用场景

- 已有轻量 GDD，需要继续设计可玩的循环。
- 用户明确要求设计 core loop、meta loop、留存、阶段目标、成长或重玩动机。
- Phaser 原型前需要明确最小可玩循环。
- Playtest 后发现玩家不知道下一步做什么、决策没意义或结算没因果。

## 不适用场景

- 创意方向还没选定：先用 [KM:workflow.game-idea-interview](game-idea-interview.md)。
- GDD 中玩家身份、幻想和原型目标仍不清楚：先用 [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)。
- 已经要写具体规则、状态、输入输出：转入 [KM:workflow.game-system-spec](game-system-spec.md)。

## 输入

- 已整理的轻量 GDD。
- 玩家身份、玩家幻想、核心循环、目标玩家和平台倾向。
- 已确认的范围控制、明确不做内容、Phaser 原型验证目标。
- 参考游戏的节奏坐标，但不能复制完整系统。

## 输入质量门槛

进入循环设计前至少要明确：

- 玩家 30 秒内能做的核心动作。
- 玩家 5 分钟内追求的小目标。
- 玩家 30 分钟内经历的一次阶段性完成或失败。
- 游戏希望玩家学会、承担或优化什么。

如果这些内容缺失，先回到 GDD 或创意深聊。

## 步骤

1. 提取 GDD 中的体验承诺。
   - 玩家反复做什么。
   - 玩家为什么在意结果。
   - 游戏要制造什么情绪、压力或满足感。
   - 这些承诺对应 MDA 中的体验目标，后续要用机制和动态支撑。
2. 定义 30 秒循环。
   - 结构：观察 -> 判断 -> 行动 -> 反馈 -> 新诱因。
   - 写清单次操作、即时反馈、可见代价和下一次诱因。
   - 30 秒循环必须能通过 UI、动画、音效、数值变化或空间反馈被玩家读懂。
3. 定义 5 分钟循环。
   - 结构：短期目标 -> 资源/风险选择 -> 意外或阻力 -> 小结算 -> 新策略。
   - 必须包含至少一次有意义取舍，而不是重复点击。
   - 写清失败状态和恢复方式，让玩家知道下次如何更好。
4. 定义 30 分钟循环。
   - 结构：起点 -> 计划 -> 多轮短循环 -> 压力峰值 -> 结算 -> 重玩动机。
   - 可以是一局、一章、一个项目周期或一次完整阶段。
   - 必须解释玩家为什么愿意继续下一局、下一阶段或下一次尝试。
5. 设计 meta 结构。
   - 区分局内成长、局外成长、内容解锁、知识成长和玩家技巧成长。
   - 原型阶段优先使用轻 meta：结局、评价、少量解锁、策略提示或新事件池。
   - 不要用 meta 掩盖薄弱的 30 秒循环。
6. 建立循环之间的因果链。
   - 30 秒操作应推进 5 分钟目标。
   - 5 分钟目标应积累到 30 分钟结算。
   - 30 分钟结算应改变下一次 30 秒决策的理解或选择空间。
7. 设计反馈信号。
   - 每层循环都要写视觉、音频、UI、文本或手感反馈。
   - 玩家不应猜测当前焦点、目标、代价和结果。
8. 定义 Phaser 原型验证。
   - 只实现能验证三层循环是否成立的最小系统。
   - 写清需要观测的玩家行为和 Playtest 问题。
9. 判断是否进入系统策划方案。
   - 当三层循环和 meta 已明确，转入 [KM:workflow.game-system-spec](game-system-spec.md)，把玩法写成规则、状态、输入和输出。
   - 如果循环之间的因果链还不清楚，先继续收敛循环，不进入系统规格。
10. 标记风险和待确认。
   - 如果循环依赖大量内容、复杂数值、强美术反馈或长线留存，必须标为风险。
   - 具体数值默认写成待调参数，不写成最终平衡。

## 输出模板

```text
体验承诺:

30 秒循环:
- 观察:
- 判断:
- 行动:
- 反馈:
- 下一次诱因:
- 风险:

5 分钟循环:
- 目标:
- 关键取舍:
- 阻力:
- 小结算:
- 学习/调整:

30 分钟循环:
- 起点:
- 推进:
- 压力峰值:
- 结算:
- 重玩动机:

Meta 结构:
- 局内成长:
- 局外成长:
- 内容解锁:
- 玩家知识成长:
- 明确不做:

循环因果链:

Phaser 原型验证:
- 最小可玩循环:
- 观测行为:
- Playtest 问题:
```

## 停止条件

- 已明确 `30 秒 / 5 分钟 / 30 分钟` 三层循环。
- 每层循环都有输入、玩家选择、反馈、代价、奖励和进入下一层的连接。
- Meta 结构被限制在当前阶段可验证范围内。
- 已定义 Phaser 原型如何验证循环成立。
- 没有引入 GDD 范围外的复杂长期系统。

## 验证

- 玩家能在 30 秒内理解自己刚才操作产生了什么反馈。
- 玩家能在 5 分钟内经历至少一次明确取舍。
- 玩家能在 30 分钟内完成一个阶段性目标并理解结果原因。
- Playtest 后玩家能说出“我下次会怎么做得更好”。
- 检查循环设计是否符合 [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md) 的事实、推断和禁止补全边界。

## 常见失败模式

- 30 秒循环无聊，却用解锁和成长强行支撑。
- 5 分钟循环没有取舍，只是重复执行最优动作。
- 30 分钟结算无法解释玩家行为和结果之间的关系。
- Meta 过早复杂化，超出 Phaser 原型能验证的范围。
- 反馈信号不足，玩家不知道当前目标或失败原因。

## 参考依据

- 本地 skill：`core-loop-designer` 要求设计 30 秒、5 分钟、30 分钟循环，并检查每层是否强化同一体验支柱。
- Game Design Skills 将 gameplay loop 定义为玩家反复执行的行动序列，并强调多层循环会嵌套、向外扩展。
- Game Developer 的 gameplay design 原则强调焦点清晰，玩家不应猜测自己该关注什么。
- MDA 框架用于检查机制、运行时动态和玩家情绪反应是否连贯。

## 相关节点

- [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)
- [KM:workflow.game-system-spec](game-system-spec.md)
- [KM:domain.game-design](../domains/game-design.md)
- [KM:domain.planning](../domains/planning.md)
