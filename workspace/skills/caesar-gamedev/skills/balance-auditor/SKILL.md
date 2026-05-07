---
name: balance-auditor
description: Audit game balance for the caesar-gamedev pipeline. Use after prototype or playtest when checking numbers, difficulty, rewards, economy, growth curves, dominant strategies, useless options, pacing spikes, or whether Phaser prototype tuning should become Godot system parameters.
---

# Balance Auditor

## Purpose

Find balance problems and produce targeted tuning changes without overfitting one playtest.

## Workflow

1. Identify the balance symptom and affected player segment.
2. Separate numerical imbalance, readability failure, and content pacing.
3. Inspect cost/value curves, reward rates, failure rates, and dominant choices.
4. Propose the smallest set of tuning changes.
5. Define what data or playtest observation would confirm the fix.
6. Convert durable values into Godot-ready parameters.

## Output Shape

- **Symptoms**
- **Likely Cause**
- **Evidence vs Inference**
- **Risky Numbers**
- **Tuning Patch**
- **Validation Plan**
- **Godot Parameter Notes**

## Constraints

- Change one variable group at a time when possible.
- Do not nerf fun before checking if alternatives are underpowered.
- Treat first prototype numbers as scaffolding, not canon.

