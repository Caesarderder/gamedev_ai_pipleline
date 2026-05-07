---
name: playtest-analyzer
description: Analyze playtest notes, observations, telemetry, recordings, screenshots, or user feedback for the caesar-gamedev pipeline. Use after Phaser prototype tests or Godot builds to classify issues, extract evidence, prioritize fixes, and generate the next iteration brief.
---

# Playtest Analyzer

## Purpose

Turn messy feedback into a ranked next-iteration plan.

## Workflow

1. Separate observed behavior from player interpretation.
2. Classify issues: comprehension, controls, difficulty, pacing, UX, balance, bugs, scope.
3. Map each issue to the design pillar or prototype question it affects.
4. Rank by severity, confidence, and implementation cost.
5. Produce exact changes for the next Phaser or Godot iteration.
6. Preserve unresolved questions for the next test.

## Output Shape

- **Test Context**
- **Key Findings**
- **Evidence**
- **Issue Classification**
- **Priority Changes**
- **Next Build Brief**
- **Next Playtest Questions**

## Constraints

- Do not average contradictory feedback without segmenting players.
- Prefer behavior evidence over stated preferences.
- Keep the next iteration narrow enough to evaluate.

