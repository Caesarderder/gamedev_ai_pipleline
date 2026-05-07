---
name: phaser-prototype-planner
description: Turn design docs into a Phaser prototype implementation plan for the caesar-gamedev pipeline. Use when converting a GDD, loop, mechanic spec, or playtest goal into Phaser scenes, systems, asset placeholders, DOM HUD needs, tasks, and verification criteria.
---

# Phaser Prototype Planner

## Purpose

Translate design intent into a build plan for an AI-generated Phaser prototype while keeping gameplay rules portable to Godot.

## Workflow

1. Extract prototype objective, core loop, and non-goals from the design input.
2. Choose scene structure: boot/preload, menu, gameplay, overlay/debug if needed.
3. Define engine-agnostic systems for rules and Phaser adapters for rendering/input.
4. List placeholder assets and stable manifest keys.
5. Define DOM HUD/menu needs when text or responsive UI matters.
6. Write task order and acceptance checks for a playable browser build.

## Output Shape

- **Prototype Objective**
- **Scene Plan**
- **Systems Plan**
- **Input and Camera**
- **Asset Manifest**
- **HUD/Menu Plan**
- **Implementation Tasks**
- **Verification**
- **Godot Portability Notes**

## Constraints

- Default to Phaser, TypeScript, Vite, and DOM HUD.
- Keep scenes thin; put rules in systems.
- Build only what answers the current playtest question.
- Prefer placeholder art over blocked implementation.

