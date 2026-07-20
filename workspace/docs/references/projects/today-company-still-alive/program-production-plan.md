---
km_id: reference.today-company-still-alive-program-production-plan
km_type: reference
domain: today-company-still-alive
status: active
owner: maintainers
last_verified: 2026-05-14
source_of_truth:
  - docs/references/projects/today-company-still-alive-gdd.md
  - docs/references/projects/today-company-still-alive/minimal-system-spec.md
  - docs/references/projects/prototype.md
  - phaser/content.js
  - phaser/simulation.js
  - phaser/game.js
validated_by:
  - command:npm test
tags:
  - domain:today-company-still-alive
  - domain:phaser-prototype
  - reference:program-plan
related:
  - domain.today-company-still-alive
  - domain.phaser-prototype
  - reference.today-company-still-alive-gdd
  - reference.today-company-still-alive-minimal-system-spec
  - reference.today-company-still-alive-prototype-plan
  - reference.phaser-prototype-best-practices
  - reference.today-company-still-alive-emergent-memory-storefront
---

# 《今天公司还没倒》程序制作计划

## 目标

把当前策划方案转成可持续迭代的 Phaser 原型程序路线，并为后续 Godot 生产移植保留清晰边界。

本节点记录程序实现范围、阶段拆分、代码落点和验证方式。它不是正式 Godot 架构，不覆盖 GDD，也不新增未经确认的设定。

## 事实

### 当前程序基线

- 当前阶段仍是 Phaser 原型验证，不进入 Godot 正式生产。
- 当前原型已经实现 8 周一局、4 名员工、6 个老板策略、自动执行任务、少量事件、承诺/牺牲/项目遗产日志和上线/失败结算。
- 结算已改为结果优先：上线/压线显示成品商店页/游戏盒，倒闭/散伙显示取消或崩盘结果页，然后显示员工与公司记忆，最后显示公司年表。
- 结算因果已从纯字符串日志扩展为 `runFacts`、`traceId` 和 `sourceFactIds`，用于连接商店页痕迹、员工/公司记忆和公司年表。
- 规则状态机位于 `phaser/simulation.js`。
- 原型内容数据已拆出到 `phaser/content.js`，包含初始状态、员工模板、策略卡、内部任务卡、员工心情映射和事件卡。
- Phaser 表现、办公室画面、DOM HUD、策略按钮、自动推进 timer 和 debug state 位于 `phaser/game.js` 与 `phaser/index.html`。
- 自动验证入口是 `npm test`，当前覆盖启动、策略切换、自动推进、承诺兑现、事件处理、结算和重开流程。

### 程序分层原则

| 层 | 当前落点 | 职责 | 不做 |
| --- | --- | --- | --- |
| 内容数据 | `phaser/content.js` | 初始状态、员工模板、策略卡、内部任务卡、事件卡、文本和数值假设 | 不直接推进周次和结算 |
| 规则状态机 | `phaser/simulation.js` | 应用策略、自动选择任务、处理事件、周结算、胜负判断、记忆记录 | 不依赖 Phaser API |
| 表现层 | `phaser/game.js` | 办公室绘制、小人反馈、自动推进 timer、动画、debug state | 不保存权威经营规则 |
| DOM UI | `phaser/index.html` | 状态面板、策略按钮、事件选择、暂停/继续、结算 overlay | 不生成权威结算结果 |
| 验证 | `tests/e2e/prototype-flow.spec.ts` | 浏览器启动、流程可达和 debug state 断言 | 不替代人工 playtest |

### Sprint 路线

| Sprint | 目标 | 主要文件 | 验收 |
| --- | --- | --- | --- |
| 1 | 稳定数据驱动边界 | `phaser/content.js`、`phaser/simulation.js` | `npm test` 通过；新增任务或事件只需改内容数据 |
| 2 | 扩展策略和内部任务到 prototype scope | `phaser/content.js`、`phaser/index.html`、`tests/e2e/*` | 每个策略有倾向、风险、自动任务规则和可见反馈；不存在明显永远最优策略 |
| 3 | 将事故从固定周推进到状态触发 | `phaser/content.js`、`phaser/simulation.js` | 事件来自现金、士气、技术债、期待或 Bug 风险；一局至少 3 次强取舍 |
| 4 | 强化员工记忆与办公室反馈 | `phaser/game.js`、`phaser/content.js` | 玩家能从小人状态看出加班、救火、休整或压力升高 |
| 5 | 强化结算叙事 | `phaser/simulation.js`、`phaser/index.html` | 结算引用周次、承诺、牺牲、事故和项目遗产，不输出老板人格标签 |
| 6 | Playtest 和移植评估 | `phaser/PERFORMANCE_REPORT.md`、`phaser/PORTING_NOTES.md`、本节点 | 玩家 5 分钟理解操作；一局 10-20 分钟；能复述本局事实链 |
| 7 | 成品商店页与涌现记忆闭环 | `phaser/content.js`、`phaser/simulation.js`、`phaser/game.js`、`phaser/index.html`、`tests/e2e/*` | 已实现；结算先显示结果页，再显示员工/公司记忆和公司年表；结果痕迹通过 sourceFactIds 回连本局事实 |

### 下一步实现顺序

1. 保持“玩家定策略，小人自动执行”作为当前输入模型，不回退到每周手点任务推进。
2. `content.js` 是策略卡、内部任务卡和事件卡的唯一内容入口。
3. 增加策略或内部任务时先做 2-3 个，不一次扩满，避免 UI 和数值同时失控。
4. 事故系统先保留固定周事件，再逐步加 `trigger` 字段和状态条件。
5. 每次新增玩法内容都同步扩展 Playwright debug state 或流程断言。
6. 行为变化影响性能或移植边界时，同步更新 `phaser/PERFORMANCE_REPORT.md` 和 `phaser/PORTING_NOTES.md`。
7. 下一轮计划优先验证 Playtest 证据：玩家是否能主动复述某个员工的连续遭遇，并把它和最终结果页上的痕迹联系起来。

### 当前输入模型

玩家不再每周点击任务来推进。底部显示公司策略，玩家选择策略后，小人会按策略和当前状态自动执行内部任务：

| 策略 | 自动倾向 |
| --- | --- |
| 稳扎稳打 | 补短板、兑现承诺、避免状态失控 |
| 死亡冲刺 | 优先进度和上线 |
| 口碑优先 | 优先质量、Bug 和技术债 |
| 社区造势 | 多做 Demo、宣发和公开承诺 |
| 还债重构 | 优先技术债和团队恢复 |
| 现金续命 | 现金危险时优先换曝光和现金 |

事故出现时自动推进暂停，玩家处理事件后继续。暂停/继续按钮只影响自动推进，不改变当前策略。

### 明确不做

- 不提前写 Godot 生产代码。
- 不把 Phaser 原型当正式生产版本。
- 不做复杂财报、融资、股权、多项目并行、办公室装修和完整员工养成。
- 不预设老板人格类型，不用结算标签替代具体事实链。
- 不把员工记忆做成最终目的；员工和公司记忆必须服务于解释最终成品游戏。
- 第一版不做可试玩的最终游戏片段，先用商店页/游戏盒表达成品。
- 不提交未登记授权的大型二进制资源。

### 风险

| 风险 | 影响 | 控制方式 |
| --- | --- | --- |
| 任务卡过快膨胀 | UI 变复杂，玩家难以理解 | 每次只新增少量卡，并写 Playtest 问题 |
| 事件过随机 | 玩家觉得被系统惩罚 | 事件绑定状态和玩家行为，减少纯随机 |
| 结算文本空泛 | 叙事亮点失效 | 结算必须引用具体周次、承诺、牺牲和事故 |
| 小人只是装饰 | 增加成本但不增强玩法 | 每个小人反馈必须映射到状态或记忆 |
| 规则继续堆进 Scene | 后续难测试、难移植 | Scene 只管表现，规则保持在纯状态机 |
| 商店页和记忆脱节 | 玩家只看到随机评论，无法复述因果 | 每个商店页痕迹至少回连一条员工/公司记忆或公司年表记录 |

## 入口或路径

- GDD：[KM:reference.today-company-still-alive-gdd](../today-company-still-alive-gdd.md)
- 最小系统规格：[KM:reference.today-company-still-alive-minimal-system-spec](minimal-system-spec.md)
- Prototype 策划收敛：[KM:reference.today-company-still-alive-prototype-plan](../prototype.md)
- Phaser 最佳实践：[KM:reference.phaser-prototype-best-practices](../../architecture/phaser-prototype-best-practices.md)
- 当前内容数据：[CODE:phaser-content](../../../../phaser/content.js)
- 当前规则状态机：[CODE:phaser-simulation](../../../../phaser/simulation.js)
- 涌现记忆与成品商店页：[KM:reference.today-company-still-alive-emergent-memory-storefront](emergent-memory-storefront-spec.md)

## 验证

已运行：

```text
npm test
```

结果：Playwright 3 个 E2E 测试通过，覆盖原型启动、核心流程、承诺兑现、事件、结构化结算、trace/sourceFactIds 因果链接、倒闭/散伙取消页和重开。

后续每个 Sprint 至少执行：

- `npm test`
- 浏览器手动跑一局完整流程
- 若行为变化影响性能或移植建议，更新 Phaser 性能报告和 Godot 移植建议

## 相关节点

- [KM:domain.today-company-still-alive](../../../domains/today-company-still-alive.md)
- [KM:domain.phaser-prototype](../../../domains/phaser-prototype.md)
- [KM:reference.today-company-still-alive-gdd](../today-company-still-alive-gdd.md)
- [KM:reference.today-company-still-alive-minimal-system-spec](minimal-system-spec.md)
- [KM:reference.today-company-still-alive-prototype-plan](../prototype.md)
- [KM:reference.phaser-prototype-best-practices](../../architecture/phaser-prototype-best-practices.md)
