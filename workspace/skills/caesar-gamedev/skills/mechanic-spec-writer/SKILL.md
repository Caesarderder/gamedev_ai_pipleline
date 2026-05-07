---
name: mechanic-spec-writer
description: Convert gameplay ideas into implementable mechanic specs for the caesar-gamedev pipeline. Use before Phaser coding when rules need clear states, inputs, outputs, timers, collisions, resources, edge cases, UI feedback, and testable acceptance criteria.
---

# Mechanic Spec Writer

## Purpose

Turn a mechanic into rules that a coding agent can implement without inventing hidden behavior.

## Workflow

1. Name the mechanic and its design intent.
2. Define player inputs, system state, update timing, and outputs.
3. Specify legal states, transitions, costs, cooldowns, and failure cases.
4. Add collision, targeting, resource, and UI feedback rules when relevant.
5. Provide Phaser implementation notes without binding rules to Phaser scene objects.
6. Add engine-agnostic data that can port to Godot.

## Output Shape

- **Intent**
- **State Model**
- **Inputs**
- **Rules**
- **Feedback**
- **Edge Cases**
- **Tuning Parameters**
- **Acceptance Tests**
- **Phaser Notes**
- **Godot Notes**

## Constraints

- Use deterministic rules where possible.
- Separate simulation truth from animation/presentation.
- Mark juice, feel, and animation as feedback layers, not core rules.

