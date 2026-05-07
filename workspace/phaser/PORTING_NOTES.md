# Porting Notes: 打工游戏开发工作室

## Core Loop

The prototype is a turn-based studio survival sim:

1. Pick one of four work actions.
2. Modify money, code, bugs, joy, fatigue, dignity, reputation, and project progress.
3. Trigger occasional workplace events.
4. End each workday at 21:00 with rent, fatigue, and bug debt.
5. Reach 100 project progress before day 15 without losing money, joy, or dignity.

## Godot Migration Shape

| Prototype Concept | Godot Candidate |
| --- | --- |
| `stats` object | `StudioState` Resource or autoload singleton |
| `actions` array | Data-driven `ActionDef` Resource files |
| `events` array | Data-driven `EventDef` Resource files |
| Text UI | Control scene with labels and buttons |
| Worker animation | AnimatedSprite2D or simple Tween |
| Outcome checks | Dedicated `EndingSystem` script |

## Production Recommendations

- Move actions and events out of code into resources or JSON for writer/designer iteration.
- Add a deterministic random seed for reproducible balancing tests.
- Replace placeholder office art with documented, compressed assets.
- Add unit tests for stat deltas, day rollover, endings, and balance ranges.
- Keep the comic tone but avoid relying on a single repeated joke; expand into event chains and character arcs.

## Risks

- Text-heavy humor needs localization planning early.
- Balance can become opaque if too many random events stack.
- The current prototype is intentionally Phaser-only and should not be mixed with Godot production code.
