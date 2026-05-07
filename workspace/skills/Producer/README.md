# Producer Markdown Collection

Downloaded from:

- AlterLab-IEU/AlterLab_GameForge
- Donchitos/Claude-Code-Game-Studios

## Directory Layout

- `agents/`: producer-facing agent role definitions.
- `workflows/`: AlterLab GameForge production workflows.
- `claude-skills/`: Claude Code Game Studios production, planning, story, and release skills.

## Agents

- `agents/alterlab-game-producer-SKILL.md`: AlterLab GameForge producer agent. Defines producer identity, memory, mission, critical rules, core capabilities, workflow, output formats, communication style, success metrics, examples, and agentic protocol.
- `agents/claude-producer.md`: Main production coordination agent. Covers sprint planning, milestone tracking, risk management, scope negotiation, department synchronization, gate verdicts, sprint output format, risks, notes, and delegation map.
- `agents/claude-release-manager.md`: Release pipeline owner. Covers certification, store submissions, versioning, release-day coordination, hotfix and patch process, post-release monitoring, and delegation.
- `agents/claude-community-manager.md`: Player-facing communication owner. Covers patch notes, community updates, crisis communication, voice and tone, player feedback collection, triage, reporting, and community metrics.

## AlterLab Workflows

- `workflows/alterlab-game-start-SKILL.md`: Project onboarding workflow. Detects project state, identifies gaps, reports file structure, and recommends next steps.
- `workflows/alterlab-game-sprint-plan-SKILL.md`: Sprint planning workflow. Builds sprint identity, capacity, task board, MoSCoW priorities, dependencies, risks, and review structure.
- `workflows/alterlab-game-scope-check-SKILL.md`: Scope assessment workflow. Produces traffic-light status, feature inventory, MoSCoW breakdown, feature scoring, timeline assessment, and recommendations.
- `workflows/alterlab-game-team-orchestrator-SKILL.md`: Team orchestration workflow. Defines multi-agent spawn recipes, named pipelines, pipeline state schema, and coordination patterns for combat, narrative, UI, performance, launch prep, and new project setup.
- `workflows/alterlab-game-launch-SKILL.md`: Pre-release launch pipeline. Produces launch readiness reports with phase status, blockers, quality gates, certification, marketing/community readiness, and go/no-go framing.
- `workflows/alterlab-game-postmortem-SKILL.md`: Quantitative post-mortem workflow. Captures project data, what went well/wrong, root causes, lessons, action items, and improvement follow-through.
- `workflows/alterlab-game-retrospective-SKILL.md`: Facilitated retrospective workflow. Uses game-development lenses, a kill list, "one thing" prioritization, output templates, facilitation guidance, and anti-pattern checks.
- `workflows/alterlab-game-market-research-SKILL.md`: Market research workflow. Builds a brief with genre analysis, direct/indirect/aspirational competitors, audience, positioning, risks, and opportunity assessment.
- `workflows/alterlab-game-jam-mode-SKILL.md`: Game jam production workflow. Defines relaxed jam rules, pre-jam setup, timed phases from theme interpretation to submission, and ruthless scope control.

## Claude Skills

- `claude-skills/start-SKILL.md`: First-time guided onboarding. Detects project state, asks where the user is, routes to the right workflow, confirms review mode, and hands off.
- `claude-skills/onboard-SKILL.md`: Generates onboarding docs for a role or area, including project summary, architecture, conventions, current state, sprint context, and first tasks.
- `claude-skills/project-stage-detect-SKILL.md`: Read-only project audit. Scans key directories, classifies development stage, identifies gaps, and recommends next steps.
- `claude-skills/sprint-plan-SKILL.md`: Creates or updates a sprint plan from milestone context, completed work, and team capacity.
- `claude-skills/sprint-status-SKILL.md`: Fast sprint status report. Reads sprint and story state, estimates burndown, flags stale stories and must-have risks.
- `claude-skills/milestone-review-SKILL.md`: Milestone checkpoint review with feature completeness, quality metrics, risks, code health, and go/no-go recommendation.
- `claude-skills/estimate-SKILL.md`: Effort estimation workflow using complexity, dependencies, risk factors, confidence, and suggested breakdown.
- `claude-skills/scope-check-SKILL.md`: Scope creep check comparing original plan to current scope, including additions, removals, bloat score, risks, and cuts.
- `claude-skills/gate-check-SKILL.md`: Phase gate validator for concept through release. Produces PASS, CONCERNS, or FAIL based on required artifacts and blockers.
- `claude-skills/create-epics-SKILL.md`: Converts approved GDD and architecture into one epic per architectural module, with ADR links, scope, risks, and untraced requirements.
- `claude-skills/create-stories-SKILL.md`: Breaks one epic into implementable story files with GDD requirement IDs, ADR guidance, acceptance criteria, story type, and test evidence paths.
- `claude-skills/dev-story-SKILL.md`: Implements a story by loading story, GDD, ADR, control manifest, dependencies, engine references, and routing to the right programmer/specialist.
- `claude-skills/story-readiness-SKILL.md`: Checks whether a story is implementation-ready, including design completeness, architecture, scope clarity, open questions, asset references, and definition of done.
- `claude-skills/story-done-SKILL.md`: Completion review for a story. Verifies acceptance criteria, tests, deviations, QA coverage, code review gate, and updates story status.
- `claude-skills/team-release-SKILL.md`: Coordinates release-manager, QA, devops, and producer through release planning, release candidate, quality gate, go/no-go, deployment, and post-release.
- `claude-skills/launch-checklist-SKILL.md`: Full launch readiness checklist across code, content, store, marketing, community, infrastructure, legal, and sign-offs.
- `claude-skills/release-checklist-SKILL.md`: Pre-release checklist for build verification, quality gates, content completion, and platform requirements across PC, console, and mobile.
- `claude-skills/hotfix-SKILL.md`: Emergency hotfix workflow with severity assessment, hotfix record, branch creation, implementation, approvals, testing, rollback, and backporting.
- `claude-skills/day-one-patch-SKILL.md`: Day-one patch workflow. Scopes urgent known issues, classifies bugs, checks patch size, defines rollback, implements fixes, QA-gates, and records the patch.
- `claude-skills/patch-notes-SKILL.md`: Player-facing patch notes generator from git history, sprint data, changelogs, tone guide, and templates.
