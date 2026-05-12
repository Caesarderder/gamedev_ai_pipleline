---
km_id: workflow.game-idea-interview
km_type: workflow
domain: workflow
status: active
owner: maintainers
last_verified: 2026-05-12
source_of_truth:
  - .codex/skills/caesar-gamedev/SKILL.md
  - skills/caesar-gamedev/skills/game-concept-expander/SKILL.md
  - docs/domains/game-design.md
  - docs/domains/planning.md
validated_by:
  - manual-skill-and-web-review
tags:
  - workflow:game-idea-interview
  - domain:game-design
  - domain:planning
related:
  - domain.game-design
  - domain.planning
  - workflow.lightweight-gdd-maintenance
---

# 一句 Idea 深聊

## 目标

把一句游戏想法扩展成少量可比较、可验证、可继续制作的创意方向，明确玩家幻想、核心动词、主题表达、目标玩家、参考游戏、风险和下一步验证问题。

本 workflow 的重点是“探索方向”，不是写完整 GDD、设计完整系统或进入代码实现。

## 适用场景

- 用户只给出一句 idea、题材、情绪、机制种子、参考游戏或玩家幻想。
- 用户想和 AI 深聊玩法方向，还没有准备写 GDD。
- 用户有多个模糊想法，需要比较哪一个更适合 Phaser 原型。
- 用户希望先判断“这个游戏可能好玩在哪里”，而不是马上立项。

## 不适用场景

- 已经有稳定玩法方向，需要整理为 GDD：转入 [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)。
- 已经有 GDD，需要设计循环和 meta：转入 [KM:workflow.game-loop-meta-design](game-loop-meta-design.md)。
- 已经要写规则、状态、输入输出：转入 [KM:workflow.game-system-spec](game-system-spec.md)。

## 输入

- 用户原始 idea、题材、情绪、玩法种子或参考游戏。
- 用户已明确的平台、引擎、制作规模、目标玩家或风格偏好。
- 相关项目 GDD、领域节点或历史对话。

## 输入质量门槛

最低只需要一句 idea。若缺少会改变方向的信息，只追问 1-3 个问题：

- 玩家扮演谁？
- 玩家反复做什么？
- 玩家想获得什么情绪体验？
- 单局或单次游玩大概多长？
- 参考游戏具体借鉴哪一部分？

不要一次性问长问卷。

## 步骤

1. 保留原始幻想。
   - 用一句话复述用户真正说过的幻想、情绪、题材和机制种子。
   - 不替用户补完整世界观、角色名、剧情线或商业定位。
2. 提取设计坐标。
   - 列出玩家动词、情绪承诺、目标玩家、可能平台、参考游戏和制作风险。
   - 参考游戏只说明借鉴点，例如节奏、视角、反馈方式或循环结构。
3. 生成 2-4 个创意方向。
   - 每个方向必须有不同风险画像，避免只是换皮。
   - 每个方向写清核心玩法、主题与氛围、目标玩家、参考游戏、最大风险和最小验证方式。
4. 评估方向。
   - 从可玩性、范围、原型成本、内容需求、反馈可读性和长期生产潜力评估。
   - 优先推荐“一个强机制”，不要堆功能列表。
5. 给出推荐继续探索方向。
   - 说明它最值得先验证的问题。
   - 如果进入 Phaser，只定义 1-3 个场景内可验证的最小版本。
6. 留下开放问题。
   - 只保留会影响实现、范围或体验定位的问题。
   - 能安全后置的问题放入后续 GDD 的“待确认”。

## 输出模板

```text
原始想法复述:

设计坐标:
- 玩家幻想:
- 核心动词:
- 情绪承诺:
- 目标玩家:
- 参考游戏借鉴点:
- 制作风险:

创意方向:
1. 名称:
   核心玩法:
   主题与氛围:
   目标玩家:
   参考游戏:
   最大风险:
   最小验证:

推荐方向:

下一步:
- 继续深聊:
- 进入轻量 GDD:
- 先做验证问题:
```

## 停止条件

- 用户得到 2-4 个可比较的创意方向。
- 每个方向都有玩法、主题、目标玩家、参考游戏、风险和最小验证。
- 已给出推荐继续探索方向或需要用户选择的问题。
- 没有把创意误升级成正式生产承诺。

## 验证

- 是否区分“用户已明确”和“AI 建议”。
- 是否保留了原始 idea 中最有生命力的幻想或情绪。
- 是否避免编造角色名、剧情细节、平台承诺、经济数值和开发周期。
- 是否符合 Phaser 原型验证、Godot 正式生产的双引擎边界。
- 是否能自然进入轻量 GDD，而不是直接跳到实现。

## 常见失败模式

- 把一句 idea 膨胀成大型开放世界、多职业、多结局。
- 只列题材，不写玩家反复做什么。
- 参考游戏写成复制对象，而不是设计坐标。
- 一开始就写系统规格，导致创意还没收敛就被实现细节绑死。
- 问题太多，阻断用户的创意表达。

## 参考依据

- 本地 skill：`game-concept-expander` 要求保留原始幻想、识别玩家动词和情绪承诺、生成 2-4 个方向，并把参考游戏当设计坐标。
- Game Developer 的 GDD 建议强调愿景、logline、玩法概要和玩家体验目标需要清晰可读。
- MDA 框架提醒设计时要从机制、动态和体验之间建立因果链，避免只有题材没有可玩行为。

## 相关节点

- [KM:domain.game-design](../domains/game-design.md)
- [KM:domain.planning](../domains/planning.md)
- [KM:workflow.lightweight-gdd-maintenance](lightweight-gdd-maintenance.md)
