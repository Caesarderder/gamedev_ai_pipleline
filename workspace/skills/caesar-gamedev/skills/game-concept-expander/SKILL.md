---
name: game-concept-expander
description: Expand a short game idea into a focused concept brief for the caesar-gamedev pipeline. Use when the user gives a one-line idea, genre, fantasy, mechanic seed, theme, reference game, or asks for playable directions before writing a GDD or Phaser prototype spec.
---

# Game Concept Expander

## Purpose

Turn a raw idea into a small set of buildable game concepts that can feed `prototype-gdd-author`, `core-loop-designer`, and `phaser-prototype-planner`.

## Workflow

1. Preserve the user's original fantasy in one sentence.
2. Identify player verbs, emotional promise, target session length, and likely audience.
3. Generate 2-4 concept variants, each with a different risk profile.
4. Anchor each variant with reference games, but explain which parts are being borrowed.
5. Pick a recommended direction for an AI-generated Phaser prototype.
6. State what must remain undecided until playtest.

## Output Shape

- **Core Pitch**: one sentence.
- **Player Fantasy**: what the player wants to feel.
- **Concept Variants**: title, genre, verbs, hook, references, risk.
- **Recommended Prototype**: smallest Phaser version worth testing.
- **Godot Potential**: what could scale into a complete game.
- **Open Questions**: only questions that change implementation or scope.

## Constraints

- Prefer one strong mechanic over broad feature lists.
- Avoid lore-first concepts unless narrative is the mechanic.
- Keep the first prototype feasible in 1-3 scenes.
- Treat references as design coordinates, not cloning instructions.

