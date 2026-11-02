# React + TypeScript + Next.js Learning Workspace — Source Data Map

**Version:** 3.0 draft  
**Purpose:** Source selection/index only. This file does not record current focus, completion, setup-gate status, repository state, or a progress ledger; those belong in `WORKSPACE_STATE.md`.

## Source-use rules

- `COURSE_MAP.md` owns agreed curriculum sequence, phases, Chapters 1–15 and Phase 4.
- `LEARNING_PROTOCOL.md` owns teaching, assessment, fidelity, parity, state-update and handoff method.
- Current official course/docs provide current lesson details and version-sensitive facts; inspect the relevant source at use time and record access date when a fact matters.
- Supplementary sources clarify a specific need only; they never replace official course content or silently alter the Course Map.
- `SOURCE_DATA_MAP.md` is inactive legacy material and is never a fallback. If a required current source is absent, stop and report it.
- Presence in this index does not mean a learner has read, completed, or mastered a source.

## Primary official curriculum

| ID | Source | Use | Access metadata |
|---|---|---|---|
| C-01 | [Next.js React Foundations](https://nextjs.org/learn/react-foundations) | Phase 1 official course sequence and lesson requirements | Listed in Course Map; recheck relevant lesson when used |
| C-02 | [Next.js Dashboard App](https://nextjs.org/learn/dashboard-app) | Phase 3 official chapter sequence, prerequisites, scope and current lesson navigation | Reviewed 2026-10-31; re-open the relevant lesson before use |
| C-03 | [Dashboard App — Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) | Chapter 1 setup and prepared starter context | Reviewed 2026-10-31; re-open when Chapter 1 begins |
| C-04 | [Dashboard App — Creating Layouts and Pages](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages) | Chapter 4 current required checkpoint and sequence | Checked 2026-11-02; re-open when Chapter 4 begins and before detailed lesson claims |
| C-05 | [Dashboard App — Setting Up Your Database](https://nextjs.org/learn/dashboard-app/setting-up-your-database) | Chapter 6 only | Reviewed 2026-10-31; re-open when Chapter 6 begins |
| C-06 | [Dashboard App — Adding Authentication](https://nextjs.org/learn/dashboard-app/adding-authentication) | Chapter 14 only | Reviewed 2026-10-31; re-open when Chapter 14 begins |
| C-07 | [Dashboard App — Adding Metadata](https://nextjs.org/learn/dashboard-app/adding-metadata) | Chapter 15 only; not optional by default | Reviewed 2026-10-31; re-open when Chapter 15 begins |
| C-08 | [Official dashboard starter example](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) | Read existing prepared starter code when the relevant official lesson requires it | Reviewed 2026-10-31; inspect when the official lesson requires it; do not substitute a blank starter |

## Official framework and language references

| ID | Source | Use |
|---|---|---|
| F-01 | [Next.js Documentation](https://nextjs.org/docs) | Current framework facts not fully specified in the lesson |
| F-02 | [Next.js Installation](https://nextjs.org/docs/app/getting-started/installation) | Installation or Node/package-manager questions; course remains setup authority |
| F-03 | [Next.js TypeScript documentation](https://nextjs.org/docs/app/api-reference/config/typescript) | Framework-specific TypeScript behavior encountered in the project |
| F-04 | [Next.js Proxy file convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) | Current Chapter 14 terminology/details, only when that chapter begins |
| F-05 | [React: Using TypeScript](https://react.dev/learn/typescript) | Specific React typing question encountered in Phase 2/3 |
| F-06 | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | Specific TypeScript language feature, not an advanced-type detour |
| F-07 | [Node.js release status](https://nodejs.org/en/about/previous-releases) | Current Node release/support choice; recheck at install/update time |

## Supplementary references

| ID | Source | Limited use |
|---|---|---|
| S-01 | [VS Code TypeScript tutorial](https://code.visualstudio.com/docs/typescript/typescript-tutorial) | Editor type inspection, Problems, and debugging workflow; not a separate curriculum |
| S-02 | [Zod Basics](https://zod.dev/basics) | Concrete runtime-validation/schema question; not a separate Zod course |
| S-03 | [Next.js Testing](https://nextjs.org/docs/app/guides/testing) | Focused verification/testing need; does not add a mandatory testing program |

## Explicitly inactive legacy recommendations

Do not promote Chapter 15 optionality, stale Middleware terminology, Docker PostgreSQL or Prisma as default Chapter 6 architecture, early database setup, Meticulous network stubbing/deterministic-rendering work, unrelated CI requirements, or legacy phase labels. A new path requires both current official evidence and explicit learner-approved decision.
