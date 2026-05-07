---
name: prototype-gdd-author
description: Write a lightweight prototype GDD for the caesar-gamedev pipeline. Use before Phaser generation when a game concept needs constrained goals, non-goals, player verbs, systems, content limits, success metrics, and anti-scope rules so AI implementation does not drift.
---

# Prototype GDD Author

## Purpose

Create a short, implementation-facing GDD that constrains AI code generation without pretending the full game is already known.

## Workflow

1. Restate the game promise and prototype objective.
2. Define target player, session length, camera, controls, and platform.
3. Specify the core loop and the minimum supporting systems.
4. Separate must-have, should-have, and explicitly out-of-scope features.
5. Define playable acceptance criteria and playtest questions.
6. Add a Godot migration note for systems that should stay engine-agnostic.

## Required Sections

- **Prototype Goal**
- **Player Experience Pillars**
- **Core Loop**
- **Controls and Camera**
- **Rules and Systems**
- **Content Budget**
- **Out of Scope**
- **Playable Acceptance Criteria**
- **Playtest Questions**
- **Godot Migration Notes**

## Constraints

- Keep the GDD under 2 pages unless the user asks for a full GDD.
- Every feature needs a playtest reason.
- Mark uncertain numbers as tuning guesses, not final balance.
- Prefer data/rules tables when they will become Phaser implementation input.

