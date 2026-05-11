---
km_id: domain.audio
km_type: domain
domain: audio
status: active
owner: maintainers
last_verified: 2026-05-11
source_of_truth:
  - docs/references/constraints/asset-standards.md
validated_by:
  - migrated-from-docs-audio-knowledge-map
tags:
  - domain:audio
related:
  - reference.asset-standards
---

# 音频领域

## 目标

管理音效、环境音、BGM 的格式、时长、循环点、混音参数和交接规则。

## 什么时候读

新增、审查或移植游戏音效、BGM、混音总线和循环配置时读取。

## 职责

- 约束未授权音频、用途标注、循环点和压缩格式。
- 维护 Phaser 原型短音效与 Godot 生产音频包的交接协议。
- 记录 UI、玩家、敌人、环境和 BGM 的混音权重。

## 不是本层职责

- 不决定玩法反馈是否成立。
- 不保存美术资源规范。

## 不变量

- Phaser 原型音效应短于 5 秒。
- BGM 必须提供循环点信息。
- 禁止提交未压缩音频资源。

## 入口

- [KM:reference.asset-standards](../references/constraints/asset-standards.md)

## 验证

检查格式、时长、采样率、命名、循环点、混音参数和授权。

## 相关节点

- [KM:domain.art](art.md)
- [KM:domain.godot-production](godot-production.md)
