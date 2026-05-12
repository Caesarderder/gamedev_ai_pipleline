---
km_id: workflow.lightweight-gdd-maintenance
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - .codex/skills/caesar-gamedev-gdd/SKILL.md
  - skills/caesar-gamedev/skills/prototype-gdd-author/SKILL.md
  - docs/domains/planning.md
  - docs/map/schema.md
validated_by:
  - manual-skill-and-web-review
tags:
  - workflow:lightweight-gdd-maintenance
  - domain:planning
related:
  - domain.planning
  - workflow.game-idea-interview
  - workflow.game-loop-meta-design
  - workflow.knowledge-map-maintenance
---

# 轻量 GDD 整理与维护

## 目标

把对话、头脑风暴结果或玩法需求整理成轻量、可验证、可追溯的 GDD，并约束 AI 不编造设定、系统、数值、资源和生产承诺。

轻量 GDD 是“原型前的制作约束”，不是完整世界观圣经，也不是正式生产排期。

## 适用场景

- 用户已经选定一个创意方向，需要固定范围。
- 准备进入 Phaser 原型前，需要明确核心循环、玩家动词、非目标和验收标准。
- 已有 GDD 需要根据新对话更新，但要防止 AI 自动加戏。
- 需要把模糊聊天整理成可复用项目知识地图节点。

## 不适用场景

- 还在发散创意：先用 [KM:workflow.game-idea-interview](game-idea-interview.md)。
- 已经要设计 30 秒 / 5 分钟 / 30 分钟循环：转入 [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)。
- 已经要拆成规则、状态、输入输出：转入 [KM:workflow.game-system-spec](game-system-spec.md)。

## 输入

- 用户对话记录、游戏想法、玩法方向、参考游戏或已有 GDD。
- 已确认事实、合理推断、待确认问题和明确禁止补全的内容。
- 项目当前阶段：创意澄清、Phaser 原型前、Phaser 迭代后或 Godot 生产评估前。

## 输入质量门槛

进入 GDD 前至少要能回答：

- 玩家扮演谁？
- 玩家反复做什么？
- 游戏想让玩家感到什么？
- 第一版原型要证明什么？

如果这些答案缺失，先追问；如果只是细节缺失，写入“待确认”。

## 步骤

1. 整理输入材料。
   - 将内容归类为“用户已明确”“合理推断”“待确认”“禁止补全”。
   - 没有证据的内容不得写成事实。
2. 写原型目标。
   - 明确本 GDD 服务哪个阶段：创意收敛、Phaser 原型、原型迭代或 Godot 评估。
   - 写清当前最需要验证的一个问题。
3. 写玩家体验支柱。
   - 2-4 条即可，例如“荒诞职场压力”“老板风格浮现”“小人状态反馈”。
   - 每条都要能映射到玩法或反馈，不写空泛口号。
4. 生成或修改轻量 GDD。
   - 必须包含游戏一句话、玩家幻想、目标玩家、平台倾向、核心循环、玩家操作与反馈、规则与系统、内容范围、美术音频方向、失败/成长/重玩动机。
   - 每个新增判断都要能追溯到用户输入、上下文推断或明确建议。
5. 写范围控制。
   - 分为必须包含、有条件包含、延后和明确不做。
   - “明确不做”要具体到能阻止后续 AI 自动加戏。
6. 写可玩验收。
   - 定义 Phaser 最小可玩版本、需要证明的问题、可玩验收标准和 Playtest 问题。
   - 每个功能都要有 playtest 理由。
7. 写 Godot 生产预留。
   - 只记录长期生产潜力、移植关注点和未来可能的系统边界。
   - 不提前设计正式工程架构，除非用户明确进入 Godot 规划。
8. 判断是否进入循环与 meta 设计。
   - 当 GDD 已稳定到能讨论玩家反复行为、阶段目标和长期动机时，转入 [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)。
   - 如果核心幻想或玩家身份仍不清楚，先回到 [KM:workflow.game-idea-interview](game-idea-interview.md)。
9. 同步项目知识地图。
   - 如果 GDD 是长期事实，放入 `docs/references/projects/` 或对应项目目录。
   - 如果修改影响领域边界、索引或入口，按 [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md) 更新相关节点。

## 输出模板

```text
输入摘要:

事实登记:
- 用户已明确:
- 合理推断:
- 待确认:
- 禁止补全:

轻量 GDD:
- 游戏一句话:
- 玩家幻想:
- 目标玩家与平台:
- 核心循环:
- 玩家操作与反馈:
- 规则与系统:
- 内容范围:
- 美术与音频方向:
- 失败、成长与重玩动机:

范围控制:
- 必须包含:
- 有条件包含:
- 延后:
- 明确不做:

Phaser 原型验证:
- 最小可玩版本:
- 需要证明的问题:
- 可玩验收标准:
- Playtest 问题:

Godot 生产预留:

风险与待确认:
```

## 停止条件

- GDD 已区分事实、推断、待确认和禁止补全。
- 当前阶段的核心循环、范围控制和验收标准明确。
- Phaser 原型目标足够小，能验证核心乐趣。
- Godot 内容只作为生产预留，没有越界到正式实现。
- 没有未标记来源的具体数值、剧情细节、角色名、资源清单或商业承诺。

## 验证

- 每个设计判断是否有来源标签或上下文依据。
- “明确不做”是否能约束下一轮 AI 输出。
- GDD 是否足够轻量、可搜索、可维护。
- 是否把核心玩法、玩家体验目标和原型问题写清楚。
- 修改 `docs/` 后执行知识地图维护的最小检查。

## 常见失败模式

- 把轻量 GDD 写成完整企划书或世界观圣经。
- 把待调参数写成最终数值。
- 把参考游戏变成复制目标。
- 功能没有 playtest 理由。
- 没有写“明确不做”，导致后续 AI 自动扩范围。

## 参考依据

- 本地 skill：`prototype-gdd-author` 要求短、面向实现、区分目标/非目标/玩家动词/系统/内容限制/验收标准。
- Game Developer 的现代 GDD 建议强调文档要可搜索、可读、简洁，并帮助团队理解“游戏是什么和不是什么”。
- Game Developer 还建议 GDD 围绕愿景、玩家体验目标、核心机制、UI 和原型问题组织，而不是盲目套模板。

## 相关节点

- [KM:domain.planning](../domains/planning.md)
- [KM:workflow.game-idea-interview](game-idea-interview.md)
- [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)
- [KM:workflow.knowledge-map-maintenance](knowledge-map-maintenance.md)
