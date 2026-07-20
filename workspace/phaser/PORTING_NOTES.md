# Porting Notes: 今天公司还没倒

## Core Loop

The prototype is a turn-based studio management sim:

1. Pick a company strategy instead of clicking every weekly task.
2. Let workers automatically choose internal tasks from that strategy and the current state.
3. Modify cash, project progress, quality, bugs, technical debt, morale, hype, and reputation.
4. Pause auto-advance when scheduled event decisions need player input.
5. Update four employee moods and company memory.
6. Track seven core states: cash, progress, quality, bugs, technical debt, morale, and hype.
7. Reach launch quality by the end of week 8 without losing cash or morale.
8. Resolve launch, deadline, bankruptcy, or team breakup through structured fact chains.
9. Show the result first: launched/deadline games render as a storefront/game box; bankruptcy/team breakup render as cancelled/collapse pages.
10. Reveal employee/company memories and the company timeline after the result page, linked by source fact IDs.

## Godot Migration Shape

| Prototype Concept | Godot Candidate |
| --- | --- |
| `simulation.js` state machine | `StudioState` Resource plus a tested system script |
| `content.js` task and event data | `TaskCardDef` / `EventDecisionDef` Resources or JSON content tables |
| `strategyCards` array | Data-driven `StrategyDef` Resources or JSON policy tables |
| `employees` array | Employee scene instances backed by data resources |
| `taskCards` array | Data-driven `TaskCardDef` Resource files |
| `eventDeck` array | Data-driven `EventDecisionDef` Resource files |
| Promise, sacrifice, and legacy lists | Dedicated `CompanyMemory` model |
| `runFacts` with `traceId` and `sourceFactIds` | `MemoryFact` / `ResultTrace` Resources with stable IDs |
| `buildOutcomeResult(state, cause)` | Dedicated `ResultGenerator` system |
| Storefront/cancelled result page | Result UI Control scene generated from structured outcome data |
| Text UI | Control scene with labels and buttons |
| Worker animation and mood bubbles | AnimatedSprite2D plus UI labels or Control overlays |
| Outcome checks | Dedicated `LaunchOutcomeSystem` script |

## Production Recommendations

- Move decisions, incidents, memory facts, result traces, and ending rules out of code into resources or JSON for writer/designer iteration.
- Keep prototype content data separate from the Phaser scene so strategies, task cards, and incident cards can be migrated before presentation code.
- Keep storefront, memory-chain, and timeline causality structural. Future UI should read `traceId` / `sourceFactIds` rather than parsing Chinese prose.
- Add a deterministic random seed for reproducible balancing tests.
- Replace placeholder office art with documented, compressed assets.
- Add unit tests for stat deltas, week rollover, promise keeping, launch outcomes, and balance ranges.
- Keep the comic tone grounded in specific facts rather than explicit boss personality labels.
- Keep employee feedback readable; small people must show state and memory, not only decorate the office.

## Risks

- Text-heavy humor needs localization planning early.
- Balance can become opaque if too many random events stack.
- Employee memories can feel fake if they are only log lines and not reflected in behavior.
- Storefront reviews can feel random if result traces are not visibly linked to employee memories and company timeline entries.
- The current prototype is intentionally Phaser-only and should not be mixed with Godot production code.
