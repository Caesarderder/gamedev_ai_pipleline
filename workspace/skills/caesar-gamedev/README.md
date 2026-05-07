# caesar-gamedev skill source collection

This folder collects upstream game-development skill repositories for building a private `caesar-gamedev` skill.

It now also contains a local Codex plugin skeleton. When installed as a plugin, its skills are intended to surface as `caesar-gamedev:<skill-name>`.

## Layout

Each source is organized as:

```text
<category>/<source-link-slug>/repo
```

The `repo` directory is a Git clone of the upstream repository when the source link exposes a reachable GitHub repository.

The private plugin files live at:

```text
.codex-plugin/plugin.json
skills/<skill-name>/SKILL.md
```

## Private Skill Set

| Namespaced skill | Purpose | Stage |
| --- | --- | --- |
| `caesar-gamedev:game-concept-expander` | Expand a one-line idea into concept variants, player fantasy, audience, and references | Creative input |
| `caesar-gamedev:prototype-gdd-author` | Write a lightweight prototype GDD with goals, non-goals, systems, content budget, and acceptance criteria | Before Phaser |
| `caesar-gamedev:core-loop-designer` | Design 30-second, 5-minute, and 30-minute nested loops | Before Phaser |
| `caesar-gamedev:mechanic-spec-writer` | Convert mechanics into states, rules, inputs, outputs, feedback, and tests | Before Phaser |
| `caesar-gamedev:phaser-prototype-planner` | Convert design docs into Phaser scenes, systems, assets, HUD, tasks, and checks | Phaser generation |
| `caesar-gamedev:level-design-planner` | Plan level goals, pacing, obstacles, teaching order, and encounter beats | Prototype / Godot |
| `caesar-gamedev:balance-auditor` | Audit numbers, difficulty, rewards, curves, and dominant strategies | After playtest |
| `caesar-gamedev:playtest-analyzer` | Turn playtest feedback into ranked findings and the next iteration brief | Iteration |
| `caesar-gamedev:godot-porting-designer` | Abstract a Phaser prototype into Godot system and vertical-slice requirements | Phaser to Godot |
| `caesar-gamedev:narrative-planner` | Plan world, story, quests, dialogue, characters, and motivations around gameplay | Godot |
| `caesar-gamedev:game-ux-planner` | Plan HUD, onboarding, feedback, menus, controls, and accessibility | Godot |
| `caesar-gamedev:scope-cut-producer` | Cut features and produce indie-sized prototype or vertical-slice scope | Production control |
| `caesar-gamedev:skill-creator` | Legacy mirror for the Caesar gamedev skill creator; canonical local skills are created under `.codex/skills/` | Skill maintenance |

## Clone Manifest

| Category | Source link slug | Skill/path hint | Git repository | Status |
| --- | --- | --- | --- | --- |
| Phaser | phaser-gamedev | phaser-gamedev | https://github.com/chongdashu/phaserjs-tinyswords.git | cloned |
| Godot | godot-gdscript-patterns-wshobson | godot-gdscript-patterns | https://github.com/wshobson/agents.git | cloned |
| Godot | godot-gdscript-patterns-sickn33 | godot-gdscript-patterns | https://github.com/sickn33/antigravity-awesome-skills.git | cloned, sparse checkout for relevant skill path |
| Godot | godot-best-practices | godot-best-practices | https://github.com/jwynia/agent-skills.git | cloned |
| Godot | godot-ui-zate | godot-ui | https://github.com/zate/cc-godot.git | cloned |
| 制作人 | godot-requirements-distiller | godot-requirements-distiller | https://github.com/HubDev-AI/godot-ai-builder.git | cloned |
| 策划 | game-development | game-development | https://github.com/sickn33/antigravity-awesome-skills.git | cloned, sparse checkout for relevant skill path |
| 策划 | game-design-theory | game-design-theory | https://github.com/pluginagentmarketplace/custom-plugin-game-developer.git | cloned |
| 策划 | game-design-architect | game-design-theory | https://github.com/pluginagentmarketplace/custom-plugin-game-developer.git | cloned |
| 策划 | game-concept-designer | concept-design | https://github.com/yaguma/atelier.git | cloned |
| 策划 | systems-as-experience-game-design-router | using-systems-as-experience | https://github.com/tachyon-beep/skillpacks.git | cloned, sparse checkout for relevant skill path |
| 策划 | game-mechanics-designer | game-mechanics-designer | https://github.com/organvm-iv-taxis/a-i--skills.git | cloned |
| 策划 | tit-for-tat-game-theory-strategy | game-theory-tit-for-tat | https://github.com/flpbalada/thinking-toolkit.git | cloned |
| 策划 | simulation-tactics-router | using-simulation-tactics | https://github.com/tachyon-beep/skillpacks.git | cloned |
| 程序 | game-jam-code-reviewer | game-jam-code-reviewer | https://github.com/karchtho/my-claude-marketplace.git | cloned |
| 美术 | game-player-ux-design | player-ux | https://github.com/rbergman/dark-matter-marketplace.git | cloned |
| 美术 | game-art-visual-design | game-development | https://github.com/claudiodearaujo/sistema-de-narra-o-de-livro.git | blocked: GitHub returned repository not found |
| 音效 | game-audio-design-integration | game-development | https://github.com/claudiodearaujo/sistema-de-narra-o-de-livro-front.git | blocked: GitHub returned repository not found |
| 测试 | game-testing-infrastructure | test-framework | https://github.com/pablolion/bmad-plugin.git | cloned |

## Notes

- `sickn33/antigravity-awesome-skills` and `tachyon-beep/skillpacks` contain very deep paths. The relevant entries use sparse checkout to keep the local working tree clean on Windows.
- The two `claudiodearaujo` entries are listed by MCP Market and Skill.Fish, but the corresponding public GitHub clone URLs were not reachable during this collection pass.
