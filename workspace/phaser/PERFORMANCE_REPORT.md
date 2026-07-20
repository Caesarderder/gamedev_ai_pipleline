# Phaser Prototype Performance Report

## Prototype

- Name: 今天公司还没倒
- Engine: Phaser 3 HTML5 prototype
- Date: 2026-05-14
- Target: 60 FPS, first load under 3 seconds, memory under 200 MB

## Scope

This prototype uses generated placeholder graphics only. It has no external image or audio assets and does not modify `phaser.min.js`.

The current build validates the strategy-driven prototype loop: the player picks a company strategy, workers automatically execute internal tasks, incidents pause the loop for player decisions, and outcomes render a result-first page backed by structured run facts. Launch/deadline outcomes show a storefront/game box first, followed by employee/company memories and a company timeline. Collapse/breakup outcomes show a cancelled/collapse result page instead of a fake storefront. It is still a Phaser-only prototype and is not production code.

## Expected Performance

| Metric | Result |
| --- | --- |
| Render load | Low: one scene, static office shapes, four animated worker sprites |
| Runtime objects | Low: DOM HUD/buttons, one Phaser TimerEvent for auto advance, simple office shapes, four looping tweens, short strategy/event tweens, structured result overlay at outcome |
| Asset weight | Minimal: generated texture at runtime, no binary assets |
| Frame target | 60 FPS via Phaser config |
| Memory risk | Low: no object spawning loop or retained particles |

## Validation Notes

- Core gameplay runs through clickable strategy buttons, auto-advance timer ticks, event decision buttons, pause/continue, and restart.
- Gameplay loop advances by week on a slow timer, so performance pressure is intentionally light.
- The prototype now displays four employee state bubbles, seven core states, company memory, promises, sacrifices, event decisions, structured run facts, result-first storefront/cancelled pages, memory chains, and timeline entries.
- The result overlay is DOM-based and appears only at outcome, so it does not add per-frame Phaser text or object churn.
- No large binary assets were added.

## Follow-Up Benchmark

For browser-side measurement, open `index.html`, run one full 8-week session, and confirm Chrome DevTools Performance remains near 60 FPS with no console errors.
