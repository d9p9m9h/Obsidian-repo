# Project Technical Context & Guardrails

**Document revision:** 1.1  
**Updated:** 2026-11-18

## Project identity

- **ChatGPT Project:** CI/CD Foundations & Automated Browser Verification
- **Repository:** https://github.com/d9p9m9h/nextjs-dashboard-learning
- **Application:** Existing Next.js App Router Dashboard course project.
- **Testing focus:** Playwright Test end-to-end browser verification.
- **Canonical project memory:** [Playwright E2E testing workspace](https://app.notion.com/p/41897883198481d5b940d17306d2de58)
- **Stage 5 operational memory:** [Stage 5 — CI/CD Foundations & Automated Browser Verification](https://app.notion.com/p/41997883198481608e1cf5bd5393157b)

## Evidence and freshness note

This document records the latest known project context available during Stage 5 source preparation on 2026-11-15. Some environment and service details are historical checkpoints, not proof of the current state. Reconcile the current local and remote state before relying on them for an implementation decision.

Use these evidence labels:

- **User-reported:** supplied by the user, for example terminal output or a configuration change they describe.
- **Independently inspected:** observed directly through an available connected service or tool, with date/context.
- **Historical checkpoint:** true as recorded at a past checkpoint; must be rechecked before current use.
- **Not verified:** no sufficient evidence is currently available.
- **Proposed:** a suggested state or change, not an existing configuration.

## Learning context

The Playwright work is a practical side quest alongside learning React, TypeScript, and Next.js through the existing Dashboard course. The goal is real application browser verification, not replacing or restructuring the app or turning the learning project into an advanced DevOps platform.

The user wants to understand concepts, architecture, data flow, reasoning, debugging, and trade-offs, then develop the ability to solve problems independently. Explain in natural Burmese while preserving English technical terms and identifiers.

## Completed Playwright stages

The broader Playwright Canonical Memory records Stages 1–4 as completed. The latest Stage 4 checkpoint supplied by the user records Task 5 (Trace Viewer) as completed:

- The Dashboard database-backed test was run with a one-run `--trace on` override.
- The supplied output reported `1 passed (20.4s)`.
- The generated `trace.zip` archive was located and opened in Trace Viewer.
- The user shared a screen recording showing the Trace Viewer, which was reviewed in that conversation.
- The normal Playwright configuration was intended to remain unchanged; the trace flag was a per-run override.

This is a user-supplied completion record. Do not claim the assistant independently ran the local test or inspected the user's local archive.

Earlier completed coverage recorded in the canonical memory includes:

- Playwright setup and Chromium installation.
- Customers and Invoices route smoke tests.
- Sidebar navigation from Customers to Invoices.
- Read-only database-backed Dashboard testing using an isolated Neon test branch.
- HTML report review, test-step review, API/server timing correlation, temporary helper timing and cleanup, and Trace Viewer walkthrough.

Do not repeat completed work unless a new regression or changed requirement justifies it.

## Historical local development environment

The following was reported by the user at an earlier checkpoint and may have changed:

- Windows 11.
- Project path: `C:\__d9p__\nextjs-dashboard-learning`.
- Node.js: `v26.13.0`.
- pnpm: `12.16.1`.
- `packageManager` in `package.json`: `pnpm@12.16.1`.
- Earlier Playwright dependency: `@playwright/test@1.65.0`.
- Chromium installed using `pnpm exec playwright install chromium`.

Check current `node --version`, `pnpm --version`, dependency state, and project configuration before depending on these values. Do not upgrade tools or dependencies without discussing and obtaining explicit approval.

## Historical Playwright configuration and test context

At the prior recorded checkpoint:

- `playwright.config.ts` targeted `./tests`.
- The project used Chromium as its configured browser.
- The base URL was `http://127.0.0.1:3000`.
- Playwright's `webServer` started the Next.js development server using the project script/command recorded in the canonical memory.
- HTML reporting was configured, and failure artifacts included screenshots/traces according to the recorded setup.
- The `test:smoke` script ran `pnpm exec playwright test tests/smoke.spec.ts`.
- Earlier smoke coverage included Customers and Invoices routes and sidebar navigation.

Historical tests have used commands such as:

```powershell
pnpm test:smoke
pnpm test:e2e
pnpm exec playwright show-report
pnpm exec playwright show-trace "FULL_PATH_TO_TRACE_ZIP"
```

These commands are context only; check the current `package.json` scripts and configuration before telling the learner to run them. Do not change the config merely to match this historical description.

## GitHub repository and CI context

The latest known independent remote inspection recorded in the broader project memory identified GitHub repository `d9p9m9h/nextjs-dashboard-learning`, default branch `master`, and remote HEAD `1310159b64b927741d7a107606bfa283a7ab345c` at a 2026-11-15 checkpoint. This is historical; it does not establish the current remote HEAD or the user's local branch/working tree.

A previous CI checkpoint recorded a GitHub Actions workflow that:

- Installs project dependencies.
- Runs Next.js type generation.
- Runs TypeScript type checking.
- Does not yet include Playwright E2E.
- Had the production build step intentionally removed.

A later discussion also described the current known workflow responsibilities as dependency installation, Next.js type generation, and TypeScript type checking. Verify the current workflow file and latest run before proposing changes.

Do not assume the workflow filename, trigger, runner, package-manager setup, cache, permissions, or job graph without inspecting the current repository.

## Vercel context

- Vercel is linked to the GitHub repository, according to prior project checkpoints.
- A 2026-11-15 read-only service check recorded SSO protection for non-custom deployment domains and no Preview-target deployment returned in that check.
- This is a dated observation, not proof of today's deployment or access settings.
- Preview and Production environment variables, protection settings, deployment triggers, and current deployment status must be checked before any deployment-related recommendation is treated as current.

Do not change Vercel project settings, domains, environment variables, deployment protection, or production deployment behavior without explicit, specific user approval.

## Neon database context and hard safety boundary

- Neon hosts the Dashboard application's database.
- The production branch is `main`.
- A separate test branch was previously recorded as `playwright-test`, branch identifier `br-cold-night-bc445trr`.
- Prior read-only database-backed Playwright testing used that isolated branch.

These are historical identifiers and must be checked using read-only inspection before use. Never run mutating E2E tests against production `main`. Never create, reset, migrate, seed, or write to a database branch or data set without explicit discussion and approval. Confirm environment-variable targeting before any database-backed test. Never expose credentials, tokens, connection strings, or secret values in chat or Notion.

## Stage 5 learning scope and implementation boundary

Stage 5 has six learning modules:

1. Stage 5.1 — CI/CD Fundamentals.
2. Stage 5.2 — GitHub Actions CI.
3. Stage 5.3 — Code Quality & Build Pipeline.
4. Stage 5.4 — Vercel CD & Preview Deployment.
5. Stage 5.5 — Cross-browser Testing.
6. Stage 5.6 — Post-deployment Verification.

The user approved this learning roadmap. Approval of the roadmap authorizes learning and discussion of these topics; it does not authorize implementation. Each meaningful CI, build, deployment, browser-project, environment, branch-protection, or database change requires its own explicit, specific approval.

This file intentionally does not maintain a live Stage 5 progress snapshot. Current module status, completed lessons, the next learning task, open approvals, research dispositions, and chat handoff are maintained in the [Stage 5 Control Center](https://app.notion.com/p/41997883198481608e1cf5bd5393157b). Use [Research & Decision Records](https://app.notion.com/p/41c97883198481cbb780e72e9bfb54ae) for research acceptance and technical decisions, and [Execution & Verification Log](https://app.notion.com/p/41c97883198481ebbd58f9272e99fe85) for dated actions and evidence. Re-read those records before continuing a Stage 5 task; do not infer current progress from a stale local copy of this source.

GitHub Actions Playwright E2E, Vercel Preview browser verification, production-build validation, and Firefox/WebKit coverage remain options to evaluate independently. Deferring any of them is valid.

**Revision 1.1 (2026-11-18):** Removed the obsolete Approval 5 preparation snapshot and the incorrect statement that Stage 5.1 learning had not started. The source now documents the stable learning scope and implementation boundary; live progress is maintained in Notion.

## User ownership and change-control rules

The user owns:

- Local file edits and local IDE actions.
- Terminal commands and test execution.
- Git commits, pushes, and branch management.
- Uploading approved Markdown files to ChatGPT Project Sources.

The assistant may mentor, review supplied files and output, and inspect connected remote services when explicitly requested and supported. Never claim to have directly inspected the local Windows repository unless an available tool actually provides that access and the action was performed.

Obtain explicit, specific approval before changing:

- GitHub Actions workflows or CI permissions.
- Vercel project, deployment, domain, or protection settings.
- Environment variables or secrets configuration.
- Dependencies or package-manager versions.
- Playwright configuration or browser projects.
- Database schemas, branches, records, test fixtures, or data.

An approval to learn or discuss a topic is not an implementation approval. Explain the change, why it is needed, impact, risks, verification, and rollback considerations before requesting permission.

## Implementation preflight checklist

Before implementation begins:

1. Confirm which Stage 5 topic and exact change the user approved.
2. Read the current repository state and relevant files; do not assume historical contents remain unchanged.
3. Reconcile local branch/HEAD/working-tree state with the remote state using safe, read-only commands.
4. Identify affected routes, data sources, environment, workflow, and deployment target.
5. Confirm no test can mutate Neon production `main`.
6. Identify required secrets and ensure their values are never displayed or stored.
7. Define the smallest change and its verification criteria.
8. Obtain any additional approval required by the change-control rules.
9. Implement one manageable change at a time.
10. Verify with observed output and record the evidence source.

## Source of truth and update protocol

- Use this file for relatively stable project-specific technical context and guardrails.
- Use the broader Playwright Notion Memory for full project history and Stages 1–4.
- Use the dedicated Stage 5 Notion Memory for changing Stage 5 approvals, progress, decisions, implementation log, evidence, issues, and chat handoffs.
- Update this file only when a project-specific technical baseline or guardrail materially changes; do not use it as a chronological activity log.

### Additional read-only verification notes — 2026-11-15

- The inspected `.github/workflows/ci.yml` passes `install: false` to `pnpm/setup@v1`, then runs one explicit `pnpm install --frozen-lockfile` step. Although the action's `install` input defaults to `true`, this observed workflow avoids a duplicate automatic install. This is a remote checkpoint, not a local filesystem inspection.
- The inspected workflow selects Node.js `26.13.0`. Node.js `26.13.1` was released on 2026-11-11 as the newer LTS security patch. The existing workflow has not been changed; any runtime/action update requires separate specific approval and verification.
- The historical local checkpoint recorded `@playwright/test@1.65.0`. The npm registry listed `@playwright/test@1.65.1` as latest on 2026-11-15. This does not prove the local project has that version and is not authorization to upgrade it.
- The repository is private. GitHub's default fork-PR `pull_request` policy withholds secrets and gives a read-only token, but private-repository Actions settings can override this. The current repository policy setting was not inspected.
- Generic current platform notes: Neon Free allows up to 10 branches per project as of 2026-11-15. The Vercel-managed Neon Native Integration creates one database branch per Git branch (multiple deployments from one Git branch share it) and automatically deletes it after the last deployment for that branch is deleted. This generic integration behavior is not evidence that this project has enabled the integration.

Keep all of these as dated facts. Do not convert security updates or newer tool versions into implementation decisions without the user's specific approval.
