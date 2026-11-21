# Modern Frontend Learning Workspace — Governance Agent Kit

This kit is a **working handoff package** for a coding agent (Codex harness in VS Code is the recommended execution surface). It is not yet an approved replacement for the ChatGPT Project Instructions or Project Sources.

## Included

- `AGENT_TASKS.md` — master task brief and staged prompts for a read-only audit, draft production, and independent verification.
- `CURRENT_PROJECT_INSTRUCTIONS_CONTEXT.md` — normalized snapshot of the current Project Instructions visible in the ChatGPT project context. It is a context aid, not a verbatim export. The live Project Instructions must also be supplied to the agent by the project owner.
- `CURRENT_WORKSPACE_CONTEXT.md` — verified learning/project checkpoint and known constraints as of 2026-11-01.
- `input_sources/` — copies of the four existing Project Source files supplied for this task.

## Safe-use rule

The first agent task is read-only. Do not let an agent rewrite the canonical files before the audit report has been reviewed and approved by ChatGPT/the project owner. Drafts must remain separate from canonical files and must not be committed or pushed before approval.

## How to use

1. Open the `nextjs-dashboard-learning` repository in VS Code.
2. Use the Codex agent harness with the highest reasoning setting available. Prefer a separate worktree or isolated task workspace.
3. Attach the files in this kit, and separately provide the **live Project Instructions** from the ChatGPT Project settings. The instructions are not available to a local coding agent automatically.
4. Run **Stage 0 — Read-only audit** from `AGENT_TASKS.md` first.
5. Bring the complete audit report back to ChatGPT for review. Do not start Stage 1 until the report is accepted.

No canonical Project Source, Project Instruction, application file, dependency, branch, or Git history has been changed by creating this kit.
