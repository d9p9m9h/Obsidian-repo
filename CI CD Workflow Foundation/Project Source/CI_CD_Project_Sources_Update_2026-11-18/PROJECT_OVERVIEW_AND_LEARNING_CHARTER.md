# CI/CD Foundations & Automated Browser Verification

**Document revision:** 1.1  
**Updated:** 2026-11-18

## Project overview

**ChatGPT Project name:** CI/CD Foundations & Automated Browser Verification  
**Learning workspace:** Existing Next.js Dashboard course project with a Playwright E2E testing side quest  
**Repository:** https://github.com/d9p9m9h/nextjs-dashboard-learning  
**Primary learning language:** Burmese, while preserving English technical terms, API names, commands, paths, and identifiers.

This workspace helps the learner understand and build a practical, safe browser-verification workflow around an existing Next.js App Router application. It extends the user's React + TypeScript + Next.js learning; it is not intended to become a broad or advanced DevOps curriculum.

## Learning purpose

The goal is to understand the application lifecycle from local development and Git collaboration through automated checks, deployment, and post-deployment browser verification.

The learner should gradually become able to:

- Explain how code changes move from a local working tree to a shared Git repository.
- Distinguish Continuous Integration (CI), Continuous Delivery, and Continuous Deployment.
- Understand the roles of GitHub Actions, Vercel, Neon, and Playwright in this project.
- Read and reason about a CI workflow rather than copying YAML without understanding it.
- Decide which automated checks are valuable and which add unnecessary complexity.
- Verify application behavior in a browser and interpret failure evidence.
- Recognize deployment, environment, database, and secret-management risks.
- Make and justify small project changes independently, with appropriate verification.

## Relationship to the user's main learning path

This project is a practical side quest alongside the user's React + TypeScript + Next.js learning. The existing Dashboard course app remains the main application and learning environment.

Playwright is used to verify real application behavior, not to replace learning the application itself. Explanations should connect testing concepts to components, routes, navigation, server/client boundaries, data fetching, and the current app architecture where relevant.

Do not restructure the Dashboard app merely to make tests easier. Prefer stable user-visible behavior and accessible locators over brittle implementation details. Use mocks only when a test genuinely requires isolation and explain the trade-off.

## Project outcomes

By the end of the learning path, the learner should be able to:

1. Describe a practical CI/CD lifecycle for this Next.js application.
2. Explain each relevant GitHub Actions workflow stage and its trigger.
3. Understand what should be checked before a change is accepted or deployed.
4. Understand Vercel Preview and Production deployment roles and environment separation.
5. Decide whether Playwright E2E should run in CI and how to interpret its results.
6. Evaluate the value, cost, and maintenance burden of cross-browser coverage.
7. Perform or reason about post-deployment browser verification safely.
8. Explain the evidence that supports a test, workflow, or deployment success claim.

## Stage roadmap

Stages 1–4 of the Playwright learning project are recorded as completed in the canonical project memory. Stage 5 is the current learning scope.

| Module | Topic | Learning focus |
|---|---|---|
| Stage 5.1 | CI/CD Fundamentals | CI vs CD, development lifecycle, Git workflow, pipeline architecture |
| Stage 5.2 | GitHub Actions CI | Existing workflow, workflow events, jobs, steps, and possible Playwright checks |
| Stage 5.3 | Code Quality & Build Pipeline | Linting, type checking, Next.js type generation, production build validation |
| Stage 5.4 | Vercel CD & Preview Deployment | Preview vs Production, deployment lifecycle, environment separation, protection, verification |
| Stage 5.5 | Cross-browser Testing | Chromium baseline, Firefox/WebKit value, browser matrix and maintenance trade-offs |
| Stage 5.6 | Post-deployment Verification | Preview browser checks, failure diagnosis, deployment evidence, rollback fundamentals |

These modules define a learning roadmap, not a commitment to implement every capability. GitHub Actions E2E CI, Vercel Preview verification, and Firefox/WebKit coverage are independent options. The learner may choose a limited scope or defer any option.

### Status interpretation

The roadmap status column tracks learning progress and implementation approval, not research preparation. Completing an independent research audit does not mean a Stage has been learned, implemented, or approved for configuration changes. Stage 5.1–5.6 learning activities and all implementation decisions remain separate checkpoints.


## Learning and implementation principles

- Learn the concept and reason about its value before changing project files or settings.
- Use the existing project as the primary example.
- Work in small, outcome-first tasks.
- Explain trade-offs, prerequisites, risks, and maintenance cost.
- Verify each change with observable evidence.
- Keep implementation separate from discussion and learning; a Stage or topic being approved for study does not authorize code or infrastructure changes.
- Preserve the current application architecture and existing learning objectives.

## Project Source map

The five Project Sources have complementary responsibilities:

| File | Responsibility |
|---|---|
| `PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md` | Project purpose, outcomes, roadmap, scope, and navigation |
| `TEACHING_STYLE_AND_LEARNING_FLOW.md` | Mentor behavior, explanation style, learning workflow, and learner ownership |
| `PROJECT_TECHNICAL_CONTEXT_AND_GUARDRAILS.md` | Project-specific technical baseline, known-state evidence, ownership, and safety constraints |
| `CI_CD_KNOWLEDGE_BASE.md` | Reusable technical foundations and conceptual reference |
| `RESEARCH_AND_REFERENCE_POLICY.md` | Research roles, source hierarchy, report format, verification, and Gemini prompt template |

Project Sources hold reusable learning guidance and technical reference. The dedicated Stage 5 Notion Memory holds changing project history: approvals, progress, implementation changes, evidence, open issues, and chat handoffs. The broader Playwright Notion Memory remains the canonical record for the full project and Stages 1–4. Cross-reference rather than duplicate changing history.

## Scope boundaries

In scope for learning:

- CI/CD concepts and lifecycle reasoning.
- Git and GitHub workflow as used by this repository.
- GitHub Actions workflow concepts and the existing workflow.
- Code quality, type checking, build validation, and test pipeline decisions.
- Vercel deployment and Preview/Production distinctions.
- Playwright E2E execution and browser verification in automated environments.
- Cross-browser strategy and post-deployment verification.

Out of scope unless separately discussed and explicitly approved:

- Broad application rewrites or architecture migrations.
- Unnecessary advanced DevOps tooling or self-hosted infrastructure.
- Unrequested dependency upgrades or configuration changes.
- Unapproved database writes, migrations, resets, or seeding.
- Changes to CI workflows, Vercel settings, environment variables, browser projects, or Playwright configuration merely because a learning module discusses them.

## Approval and status vocabulary

Keep these states distinct:

- **Proposed:** a possible idea that has not been accepted.
- **Approved:** the user has explicitly accepted the stated scope or decision.
- **Implemented:** a change has actually been made; do not infer this from approval.
- **Verified:** the claimed result is supported by observed evidence.
- **Pending:** a decision or review is still outstanding.

For research acceptance, use only the two user-approved outcome labels defined in `RESEARCH_AND_REFERENCE_POLICY.md`: `Verify` and `Rejected`. Do not confuse research acceptance with project implementation status.

## Ownership and source of truth

The user is the Project Owner and final approver. The user owns local repository edits, terminal commands, commits, pushes, and uploading files into ChatGPT Project Sources. The assistant provides mentoring, research verification, technical analysis, review, and connected-service actions only when explicitly authorized and supported by available tools.

Never claim local commands were run, local files were edited, uploads succeeded, or deployments passed unless there is direct evidence for that claim.

## Current status and progress tracking

This Project Source defines the stable project purpose, learning outcomes, roadmap, scope, and governance principles. It is not a live progress log. Do not infer that a module is unstarted, completed, or implementation-approved from this file.

For the current learning checkpoint, completed lessons, active next step, approvals, implementation status, evidence, and handoff, consult the [Stage 5 Control Center](https://app.notion.com/p/41997883198481608e1cf5bd5393157b). Use the [Playwright E2E testing workspace](https://app.notion.com/p/41897883198481d5b940d17306d2de58) for the broader project history and Stages 1–4. Detailed research dispositions belong in [Research & Decision Records](https://app.notion.com/p/41c97883198481cbb780e72e9bfb54ae), while execution and verification evidence belongs in [Execution & Verification Log](https://app.notion.com/p/41c97883198481ebbd58f9272e99fe85).

**Revision 1.1 (2026-11-18):** Removed the preparation-time progress snapshot and obsolete pending-upload instructions. Live progress is now explicitly delegated to the canonical Notion records to prevent stale status from persisting in a stable Project Source.
