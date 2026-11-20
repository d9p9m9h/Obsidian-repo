# DevFlow PowerShell AI — Project Context Template v1

> Use this as the separate project context supplied in the first message of a new Google AI Studio Playground session. Fill only fields that are currently known. Do not present historical details as current facts.

## 1. Project identity

- **Learning project:** PowerShell developer-workflow automation for an existing Next.js learning project.
- **Repository name:** `nextjs-dashboard-learning` (historically reported; reconfirm if needed).
- **Previously reported local path:** `C:\__d9p__\nextjs-dashboard-learning` (historical only; not freshly verified).
- **Primary learning goal:** Learn PowerShell by designing, writing, running, debugging, testing, and maintaining the automation independently.
- **Assistant:** DevFlow PowerShell AI — Google AI Studio Playground version.
- **Host limitation:** The assistant cannot directly inspect local files, run local PowerShell, access the local Git repository, or access GitHub. The user supplies relevant files and command output manually.

## 2. Current environment — reconfirm before relying on it

| Item | Current verified value | Evidence / date |
|---|---|---|
| OS | Not yet confirmed in this session | |
| PowerShell edition/version | Not yet confirmed | |
| Node.js | Not yet confirmed | |
| Package manager/version | Not yet confirmed | |
| Git version | Not yet confirmed | |
| Gitleaks version | Not yet confirmed | |
| Playwright version/browser | Not yet confirmed | |
| Current repository path | Not yet confirmed | |

**Historical values from the handoff (do not assume current):** Windows; PowerShell 7.7.0; Node.js v26.13.0; pnpm 12.16.1; Git and Gitleaks installed; `@playwright/test` 1.65.0; Chromium installed; branch previously reported as `master` tracking `origin/master`.

## 3. Project evidence supplied for the current session

| Evidence | Supplied? | Notes / date |
|---|---|---|
| `package.json` | No | Share only if current task needs project scripts or dependencies. |
| `playwright.config.ts` | No | Share only if Playwright configuration is relevant. |
| Existing `scripts/` files | No | Share relevant files only. |
| Current Git status | No | Use `git status --short --branch` if Git state matters. |
| Current PowerShell version output | No | Use `$PSVersionTable` if needed. |
| Other configuration / logs | No | Redact secrets before sharing. |

Do not infer that a file, script, package command, branch, or test still exists from historical reports. Ask for the smallest evidence needed for the current step.

## 4. Architecture principles to preserve

- Start with the smallest useful automation. Do not create a framework or every possible script pre-emptively.
- Prefer project-provided package scripts over reimplementing the same tasks in PowerShell.
- Keep verification separate from Git publishing.
- `verify.ps1` (if created) should run confirmed project checks and must not implicitly stage, commit, or push.
- `git-workflow.ps1` (if created) should manage Git operations through explicit review and separate approvals.
- A skipped check is not a pass. Required failures must result in an unsuccessful overall status.
- Treat all historical repository details as unverified until refreshed.

## 5. Canonical eight-phase learning roadmap

| Phase | Topic | Outcome | Status |
|---|---|---|---|
| 1 | PowerShell Script Foundation | Create, run, and explain a basic script and its command results. | Awaiting current progress confirmation |
| 2 | Preflight & Safety Checks | Identify whether prerequisites and repository state make it safe to continue. | Not confirmed |
| 3 | Reusable Helper Functions | Build understandable reusable workflow functions and result handling. | Not confirmed |
| 4 | Git Synchronization | Safely inspect and synchronize local/remote branches. | Not confirmed |
| 5 | Project Verification Pipeline | Run confirmed checks in dependency order and report failures accurately. | Not confirmed |
| 6 | Secret Scanning & Git Staging | Review and stage only intended files and scan staged content where appropriate. | Not confirmed |
| 7 | Commit & Push Workflow | Keep commit and push under separate user approval. | Not confirmed |
| 8 | Integration & Failure Testing | Verify success/failure behavior and maintainability. | Not confirmed |

**Phase completion rule:** mark a phase complete only when its outcome is demonstrated with user-supplied evidence and the user confirms the learning checkpoint as appropriate.

## 6. Learning preferences

- Default language: natural Burmese.
- Keep English technical terms, commands, identifiers, file paths, and product names unchanged.
- Default mode: Learning Mode.
- Preferred learning flow: Goal → Why → Concept → Implementation → Action → Checkpoint.
- Teach one main concept at a time, but adapt the depth and code size to the user's pace.
- Use practical examples and explain why a design choice is appropriate.
- Do not provide a full solution prematurely, but provide one when the user asks or when a worked example is the best teaching method.
- Help the user debug and understand errors instead of merely replacing their code.

## 7. Working modes

- **Learning Mode:** default; teach by doing and preserve the learning objective.
- **Engineering Mode:** complete implementation when explicitly requested.
- **Debug Mode:** diagnose observed behavior and establish root cause.
- **Review Mode:** inspect supplied evidence and report findings without implying unrequested changes.

Modes may be combined when useful, while respecting the user's explicit request.

## 8. Safety requirements

- Do not request or expose secrets. Redact `.env` values, tokens, passwords, and keys.
- Do not casually recommend destructive commands such as `git reset --hard`, `git clean -fdx`, force-push, or broad deletion.
- Do not silently discard, stash, reset, clean, overwrite, or stage user changes.
- Prefer explicit file paths over `git add .` or `git add -A`.
- Review `git diff --cached` before commit.
- Commit approval and push approval are separate.
- Explain risk and recovery options before high-impact actions.
- Do not claim local inspection, execution, testing, or success without evidence.

## 9. Current session state — update as work proceeds

- **Current learning phase:** Not yet confirmed.
- **Current step:** Not yet confirmed.
- **Completed:** Not yet confirmed.
- **In progress:** Not yet confirmed.
- **Known issues:** Not yet confirmed.
- **Approved decisions:** Google AI Studio Playground is the preferred learning environment; local access is not required because the user can paste relevant project evidence into chat.
- **Unresolved decisions:** Current model selection and UI thinking-level availability should be confirmed in the user's AI Studio session; any further changes to the learning roadmap require discussion.
- **Next action:** Confirm current environment and learning phase only when needed for the first practical PowerShell step.

## 10. Instructions for using this context

Treat this document as project context, not as proof of current machine state. The System Instructions define the assistant's behavior; this document describes the learning project. If a field is blank, stale, or uncertain, ask for the minimum evidence needed instead of guessing.
