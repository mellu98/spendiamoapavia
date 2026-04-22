# Skill Registry

**Delegator use only.** Any agent that launches sub-agents reads this registry to resolve compact rules, then injects them directly into sub-agent prompts. Sub-agents do NOT read this registry or individual SKILL.md files.

See `_shared/skill-resolver.md` for the full resolution protocol.

## User Skills

| Trigger | Skill | Path |
|---------|-------|------|
| When creating a pull request, opening a PR, or preparing changes for review. | branch-pr | `C:\Users\franc\.config\opencode\skills\branch-pr\SKILL.md` |
| When writing Go tests, using teatest, or adding test coverage. | go-testing | `C:\Users\franc\.config\opencode\skills\go-testing\SKILL.md` |
| When creating a GitHub issue, reporting a bug, or requesting a feature. | issue-creation | `C:\Users\franc\.config\opencode\skills\issue-creation\SKILL.md` |
| When user says "judgment day", "judgment-day", "review adversarial", "dual review", "doble review", "juzgar", "que lo juzguen". | judgment-day | `C:\Users\franc\.config\opencode\skills\judgment-day\SKILL.md` |
| When user asks to create a new skill, add agent instructions, or document patterns for AI. | skill-creator | `C:\Users\franc\.config\opencode\skills\skill-creator\SKILL.md` |

## Compact Rules

Pre-digested rules per skill. Delegators copy matching blocks into sub-agent prompts as `## Project Standards (auto-resolved)`.

### branch-pr
- Every PR MUST link an approved issue — no exceptions
- Every PR MUST have exactly one `type:*` label
- Automated checks must pass before merge is possible
- Blank PRs without issue linkage will be blocked by GitHub Actions

### go-testing
- Use table-driven tests with anonymous struct slices
- For Bubbletea TUI: use teatest for model testing
- Use golden file testing for complex outputs
- Prefer `t.Run` with descriptive subtest names

### issue-creation
- Blank issues are disabled — MUST use a template (bug report or feature request)
- Every issue gets `status:needs-review` automatically on creation
- A maintainer MUST add `status:approved` before any PR can be opened
- Questions go to Discussions, not issues

### judgment-day
- Launch TWO sub-agents via `delegate` asynchronously and in parallel
- Neither agent knows about the other — no cross-contamination
- Orchestrator compares results: Confirmed (both), Suspect (one), Contradiction (disagree)
- Inject matching compact rules from skill-registry into BOTH judge prompts
- If no registry exists, warn user and proceed with generic review only
- Re-judge after fixes; escalate after 2 failed iterations

### skill-creator
- Create skills for repeated patterns, project-specific conventions, or complex workflows
- Don't create skills for trivial patterns, existing documentation, or one-off tasks
- Skill structure: frontmatter + purpose + when-to-use + critical patterns + rules
- Keep compact rules extractable: put actionable constraints in "Critical Patterns" or "Rules" sections

## Project Conventions

| File | Path | Notes |
|------|------|-------|
| No convention files found | — | None |

Read the convention files listed above for project-specific patterns and rules. All referenced paths have been extracted — no need to read index files to discover more.
