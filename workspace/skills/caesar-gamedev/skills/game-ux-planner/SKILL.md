---
name: game-ux-planner
description: Plan game UX for the caesar-gamedev pipeline. Use when designing HUD, controls, onboarding, feedback, menus, accessibility, pause/settings, controller/keyboard input, readability, and UI changes for Phaser prototypes or Godot production.
---

# Game UX Planner

## Purpose

Design the player-facing interaction layer so the challenge comes from the game, not confusion.

## Workflow

1. Identify what players must perceive, decide, and remember during play.
2. Define HUD priority, feedback channels, input model, and menu structure.
3. Design onboarding beats that teach through action.
4. Add accessibility requirements early: remap controls, color redundancy, readable text, pause options.
5. Separate Phaser DOM overlay needs from Godot UI production needs.
6. Define UX playtest checks.

## Output Shape

- **UX Goals**
- **HUD Information Hierarchy**
- **Controls**
- **Feedback**
- **Onboarding**
- **Menus and Settings**
- **Accessibility**
- **Playtest Checks**

## Constraints

- Use text sparingly during action.
- Keep critical feedback redundant across visual/audio/UI when possible.
- Do not add HUD elements that do not serve the current loop.

