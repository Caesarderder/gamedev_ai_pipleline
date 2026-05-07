---
name: godot-porting-designer
description: Convert a Phaser prototype into Godot production design requirements for the caesar-gamedev pipeline. Use when moving from browser prototype to Godot by extracting engine-agnostic systems, scenes, resources, signals, data schemas, UI needs, save state, and production risks.
---

# Godot Porting Designer

## Purpose

Abstract a proven Phaser prototype into Godot-ready system requirements without copying browser-specific architecture.

## Workflow

1. Identify which prototype assumptions were validated by playtest.
2. Separate portable game rules from Phaser scenes, DOM UI, and placeholder assets.
3. Define Godot scenes, nodes, resources, signals, autoloads, and data files at a design level.
4. Convert mechanic specs into engine-agnostic state and Godot implementation requirements.
5. List production content needs and technical risks.
6. Define migration acceptance criteria for the first Godot vertical slice.

## Output Shape

- **Validated Prototype Learnings**
- **Portable Systems**
- **Godot Scene/System Plan**
- **Data and Resource Plan**
- **UI and Input Plan**
- **Content Replacement Plan**
- **Vertical Slice Criteria**

## Constraints

- Port the design, not the Phaser code structure.
- Keep Godot requirements concrete enough for implementation agents.
- Preserve prototype feel only when playtest evidence supports it.

