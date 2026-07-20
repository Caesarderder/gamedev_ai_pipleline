---
km_id: reference.today-company-still-alive-emergent-memory-storefront
km_type: reference
domain: today-company-still-alive
status: active
owner: maintainers
last_verified: 2026-05-14
source_of_truth:
  - .omx/specs/deep-interview-playtest-emergent-memory.md
  - docs/references/projects/today-company-still-alive/minimal-system-spec.md
  - docs/references/projects/today-company-still-alive/program-production-plan.md
validated_by:
  - deep-interview:playtest-emergent-memory
tags:
  - domain:today-company-still-alive
  - reference:system-spec
  - feature:emergent-memory
  - feature:storefront-result
related:
  - reference.today-company-still-alive-minimal-system-spec
  - reference.today-company-still-alive-program-production-plan
  - domain.today-company-still-alive
  - domain.phaser-prototype
---

# 《今天公司还没倒》涌现记忆与成品商店页规格

## 目标

把 Playtest 的核心验证问题收束为：玩家是否能在看到最终游戏成品后，主动复述某个员工或公司事件的连续遭遇，并把这段遭遇和成品游戏的痕迹联系起来。

本规格补充现有最小系统，不替代 GDD，也不进入代码实现细节。

## 核心顺序

结算展示顺序固定为：

```text
成品商店页 / 游戏盒
  -> 员工与公司记忆
  -> 公司年表
```

成品商店页是结果。员工、公司氛围和公司年表是过程证据，用来解释这款游戏为什么变成现在这样。

## 设计意图

- 玩家最后面对的不是老板评价，而是一款被这家公司做出来的游戏。
- 员工记忆必须能解释成品痕迹，例如章节断裂、更新记录荒唐、好评集中在某个内容、差评集中在 Bug 或空心宣传。
- 公司年表负责补足因果，让玩家理解某个成品痕迹来自哪次危机、哪种策略、哪段关系或哪次牺牲。
- 文本可以黑色幽默、恶趣味和荒诞，但不直接给玩家贴老板标签。

## 成功信号

最强 Playtest 证据：

```text
玩家能主动复述某个员工的连续遭遇。
```

示例表达：

- "我记得那个程序员被我连续压榨，后来一直在救火。"
- "融资夜之后，美术和程序员就一直互相补窟窿。"
- "那个差评说第三章像另一个游戏，其实就是我中途疯狂换策略造成的。"

## 记忆链类型

| 类型 | 用途 | 第一版优先级 |
| --- | --- | --- |
| 公司危机记忆链 | 把员工和关键危机绑定，如融资夜、上线前夜、宣传翻车 | 高 |
| 员工关系链 | 员工之间互相帮忙、甩锅、敌视、默契救场 | 高 |
| 工作事件链 | 连续救火、连续背锅、总被派去做脏活 | 中 |
| 身体/精神状态链 | 熬夜、麻木、暴躁、突然请假、回来后变了 | 中 |
| 荒诞恶趣味链 | 临时灭火仙人、事故便利贴、怪异工位传统 | 中 |

第一版不需要一次做满所有链，但数据结构和文本字段应允许后续扩展。

## 商店页字段

| 字段 | 作用 | 来源 |
| --- | --- | --- |
| 游戏标题/封面风格 | 给玩家第一眼判断成品气质 | 策略组合、质量、期待、技术债 |
| 标签 | 概括游戏卖相和问题 | 项目状态、宣传承诺、内容取舍 |
| 好评/差评摘要 | 呈现市场反馈，不是纯分数 | 质量、Bug、期待落差、团队状态 |
| 离谱玩家评论 | 用外部玩家口吻暴露开发过程痕迹 | 项目遗产、员工记忆、事故 |
| 更新记录 | 显示救火史和技术债后果 | Bug、技术债、上线压力 |
| 开发者署名/彩蛋 | 让某个员工的经历在成品里留下影子 | 员工危机链、关系链 |

## 例子

这些是语气和结构示例，不是固定剧情：

- 标签：`抢先体验`、`内容不足`、`优化灾难`、`意外感人`、`缝合怪`、`邪门但上头`
- 评论：`第三章像是有人凌晨四点边哭边写的，但它居然是全作最真诚的地方。`
- 更新记录：`1.0.3 修复了 187 个会让主角倒着进门的问题。`
- 员工痕迹：`鸣谢名单里，阿周的名字后面多了一个括号：上线前夜仍在线。`
- 年表解释：`第 6 周，融资演示前夜，阿周和小林一起修掉 41 个阻断 Bug。小林从此更常替阿周挡临时需求。`

## 非目标

- 不做员工好感度养成。
- 不做固定剧情分支。
- 不做纯数值经营表格。
- 不直接评价玩家是什么老板。
- 不把记忆 UI 做成最终目的；最终目的仍是成品游戏。

## Phaser 原型验收

- 结算先显示商店页，再显示员工/公司记忆，再显示公司年表。
- 商店页至少有 3 个由本局状态或日志生成的痕迹。
- 员工/公司记忆至少包含 1 条公司危机记忆链和 1 条员工关系链。
- 公司年表至少能解释 1 个商店页痕迹。
- Playtest 问题包含："请讲一个你记得的员工遭遇，以及它怎么影响了最后这款游戏。"
- 结算不出现直接老板人格标签。

## Godot 预留

- 商店页结果应由结算数据生成，不绑定 Phaser DOM。
- 记忆链、关系链、年表和商店页痕迹应保持数据驱动。
- 正式生产时可把商店页做成独立 UI 场景，背后消费同一套结算结果模型。
