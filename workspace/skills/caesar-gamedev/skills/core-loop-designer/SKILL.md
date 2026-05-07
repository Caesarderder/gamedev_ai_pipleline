---
name: core-loop-designer
description: Design 30-second, 5-minute, and 30-minute gameplay loops for the caesar-gamedev pipeline. Use when defining moment-to-moment actions, session structure, progression, retention, rewards, failure, and what a Phaser prototype must prove before a Godot build.
---

# Core Loop Designer

## Purpose

Design nested loops that make the game testable: immediate action, short session arc, and longer progression promise.

## Workflow

1. Define the 30-second loop: perceive, decide, act, receive feedback.
2. Define the 5-minute loop: objective, tension, failure state, reward, reset.
3. Define the 30-minute loop: progression, variety, mastery, unlocks, return motive.
4. Check whether each loop reinforces the same experience pillars.
5. Identify the smallest loop a Phaser prototype must implement.
6. Note which loop assumptions need playtest evidence.

## Output Shape

- **Loop Diagram**: step-by-step text arrows.
- **Player Decisions**: meaningful choices per loop.
- **Feedback Signals**: visual, audio, UI, and game-feel feedback.
- **Failure and Recovery**: how the player learns and retries.
- **Prototype Slice**: the minimum playable loop.
- **Godot Expansion**: what becomes progression/content later.

## Constraints

- Do not add meta-progression to hide a weak 30-second loop.
- Keep rewards tied to player action.
- Cut loops that require content volume the prototype cannot provide.

