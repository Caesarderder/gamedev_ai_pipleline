---
name: skill-creator
description: Create and maintain repo-local Caesar gamedev Codex skills under .codex/skills from this project root's local game-development library plus current web research. Use when the user asks to create, update, merge, curate, document, validate, or improve a Caesar game skill for design, Phaser prototyping, Godot production, playtesting, art, audio, UX, producer workflow, or skill collection maintenance.
---

# Caesar Gamedev Skill Creator

## Purpose

Build or revise repo-local Caesar gamedev Codex skills by grounding each skill in local collected examples, current external best practices, and the project's Phaser-to-Godot workflow.

## Operating Rules

- Treat `.codex/skills/` as the canonical root for Caesar gamedev skills in this project.
- Create or update Caesar gamedev skills at `.codex/skills/<skill-name>/SKILL.md`.
- Treat `skills/caesar-gamedev/` as the collected source library and reference archive, not the default output location for new skills.
- Keep this legacy mirror at `skills/caesar-gamedev/skills/skill-creator/SKILL.md`; the canonical launcher lives at `.codex/skills/caesar-gamedev-skill-creator/SKILL.md`.
- Keep the local launcher `.codex/skills/caesar-gamedev-skill-creator/SKILL.md` synchronized when changing this skill's rules.
- Keep the frontmatter limited to `name` and `description`.
- Write Caesar gamedev skill bodies in Chinese by default; keep required metadata keys such as `name` and `description` valid for the skill system.
- Use lowercase hyphen-case folder and skill names. The plugin namespace is external, so write `name: mechanic-spec-writer`, not `name: caesar-gamedev:mechanic-spec-writer`.
- Put trigger conditions in `description`, because only metadata is visible before the skill loads.
- Keep `SKILL.md` lean. Move long engine notes, schemas, or examples into `references/` only when they are directly useful.
- Do not add README, changelog, installation notes, or other auxiliary files inside an individual skill folder.
- Respect the project pipeline: Phaser is for prototype validation; Godot is for production planning and implementation.

## Source Discovery

Before creating or changing a skill, gather evidence in this order:

1. Read the target skill if it already exists.
2. Inspect sibling local skills under `.codex/skills/` for house style and output shapes.
3. Search the collected source library under `skills/caesar-gamedev/` for matching domain terms:
   - Design: `策划`, `game-design`, `mechanic`, `systems`, `balance`
   - Phaser: `Phaser`, `phaser`, `prototype`
   - Godot: `Godot`, `godot`, `gdscript`, `scene`, `signal`
   - Production: `制作人`, `Producer`, `sprint`, `scope`, `milestone`
   - QA: `测试`, `playtest`, `test`, `quality`
   - Art/UX/audio: `美术`, `音效`, `ux`, `ui`, `audio`, `visual`
4. Search the web when the user asks for best practices, when local sources are stale or contradictory, or when creating a skill in a domain not covered by the collection.
5. Prefer official docs, upstream repositories, and maintained skill examples over SEO summaries.

## Creation Workflow

1. Define the target job.
   - State the user-facing task the skill should make repeatable.
   - List 3-5 realistic trigger requests.
   - Identify where the skill sits in the Caesar pipeline: concept, GDD, mechanics, Phaser, playtest, Godot, UX, art, audio, producer, QA, or maintenance.
2. Choose the skill shape.
   - Workflow-based for sequential production steps.
   - Task-based for several independent operations.
   - Reference/guideline-based for standards and review criteria.
   - Router skill only when it selects among several narrower skills.
3. Decide resources.
   - Add `scripts/` only for deterministic, repeated automation.
   - Add `references/` only for detailed information that should be loaded on demand.
   - Add `assets/` only for templates or files used in generated outputs.
4. Write the skill.
   - Verify the target path is inside `.codex/skills/`.
   - Use Chinese for instructions, workflows, output headings, and examples unless the user requests another language.
   - Use concise imperative instructions.
   - Include output shape when the skill produces planning or review artifacts.
   - Include constraints that prevent engine mixing, over-scoping, or unvalidated production claims.
5. Update indexes only when relevant.
   - Do not add a `.codex/skills/` skill to `skills/caesar-gamedev/README.md` unless the user asks to mirror it into the collected source/plugin archive.
   - Record notable Caesar skill additions or path decisions in the project knowledge map.
6. Validate.
   - Run `C:/Users/GeekCaesar/.codex/skills/.system/skill-creator/scripts/quick_validate.py` on each changed skill folder.
   - If the skill has scripts, run at least one representative script test.
   - Check that no generated skill adds large binaries, uncompressed audio, or unrelated files.

## Maintenance Workflow

Use this checklist when updating an existing skill:

- Compare the user's requested change with the existing `description` and body.
- Preserve stable output headings unless there is a clear reason to change downstream expectations.
- Remove duplicated theory that belongs in collected source repos or references.
- Tighten vague instructions into observable outputs, acceptance checks, or decision rules.
- Update `agents/openai.yaml` only when UI metadata is stale.
- Record notable architecture or workflow decisions in the project knowledge map.
- If changing this legacy mirror, also update the local launcher at `.codex/skills/caesar-gamedev-skill-creator/SKILL.md` unless there is an intentional divergence.

## Web Research Baseline

When searching for external guidance, look for:

- Skill metadata and triggering: frontmatter, `name`, and `description` rules.
- Progressive disclosure: metadata first, `SKILL.md` only after trigger, resources only when needed.
- Resource boundaries: when to use `scripts/`, `references/`, and `assets/`.
- Validation rules: YAML frontmatter validity, folder naming, concise body, and no unnecessary files.
- Domain best practices: game design, Phaser prototyping, Godot architecture, playtesting, UX, art, audio, or production management depending on the requested skill.

Summarize research as evidence, not authority. If sources disagree, prefer the local Caesar pipeline constraints and official engine or skill documentation.

## Output Shape

When creating or updating a skill, finish with:

- **Skill Path**
- **Trigger Description**
- **Local Sources Used**
- **Web Sources Used** if browsing was required
- **Design Decisions**
- **Validation**
- **Residual Risks**

## Quality Gate

A Caesar gamedev skill is acceptable only if:

- The `description` clearly says when to use it.
- The body tells an agent exactly what to do after the skill triggers.
- The workflow produces concrete artifacts, not generic advice.
- The skill respects Phaser prototype and Godot production boundaries.
- Validation passes or any failure is explicitly reported.
