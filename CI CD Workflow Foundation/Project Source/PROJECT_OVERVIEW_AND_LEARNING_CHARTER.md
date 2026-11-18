# CI/CD Foundations & Automated Browser Verification

**Document revision:** 1.2  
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

## Stage 5 — Complete Learning Roadmap

**Curriculum authority:** This section is the canonical, lesson-by-lesson learning plan for Stage 5.1–5.6. It defines what is in scope, the intended lesson order, learning outcomes, prerequisites, and completion evidence. It does not record live progress or authorize implementation.

**Curriculum design:** 6 modules, 33 lessons. The sequence is outcome-first and project-aligned. A lesson may use a conceptual explanation, read-only inspection, a learner reasoning exercise, or a practical action. It does not automatically require a code or configuration change.

### Stage 5 overview

| Module | Topic | Lessons | Primary outcome |
|---|---|---:|---|
| Stage 5.1 | CI/CD Fundamentals | 3 | Explain the application delivery lifecycle and the distinct responsibilities of Git, GitHub, GitHub Actions, Vercel, Neon, Next.js, and Playwright. |
| Stage 5.2 | GitHub Actions CI | 7 | Read, reason about, and evaluate a GitHub Actions CI workflow for this repository. |
| Stage 5.3 | Code Quality & Build Pipeline | 6 | Distinguish quality checks and decide which checks provide useful confidence for this application. |
| Stage 5.4 | Vercel CD & Preview Deployment | 6 | Explain the Preview/Production deployment lifecycle and the environment boundaries relevant to this project. |
| Stage 5.5 | Cross-browser Testing | 5 | Choose a proportionate browser-coverage strategy and understand its execution and maintenance costs. |
| Stage 5.6 | Post-deployment Verification | 6 | Design an evidence-based, safe browser-verification and recovery approach after deployment. |

These modules define the complete learning scope, not a commitment to implement every capability. GitHub Actions E2E CI, production-build validation in CI, Vercel Preview browser verification, automatic Preview database branching, and Firefox/WebKit coverage are separate options to evaluate. Deferring an option is a valid outcome when its cost, risk, or maintenance burden is not justified.

**Status interpretation:** This roadmap defines learning scope and lesson identity; it is not a live status table. Research acceptance, learning completion, implementation approval, implementation completion, and verification are separate checkpoints. Completing a research audit does not mean a lesson has been learned, a Stage has been completed, or a configuration change has been approved. Current progress, completed lessons, pauses/holds, approvals, evidence, and next actions are maintained in the Notion Stage 5 Control Center.

### Stage 5.1 — CI/CD Fundamentals

**Module purpose:** Establish the shared mental model for moving a code change from local development toward safe release and browser verification. Preserve the already-established three-lesson sequence; do not repeat completed lessons merely because a new chat begins.

#### 5.1-L1 — Application Delivery Lifecycle / CI/CD Fundamentals

- **Goal:** Explain how an application change moves from development through release, verification, and recovery.
- **Core coverage:** Develop → Version → Integrate → Validate → Package → Deploy → Verify → Observe & Recover; distinguish Continuous Integration, Continuous Delivery, and Continuous Deployment; map the responsibilities of Next.js, Git, GitHub, GitHub Actions, Vercel, Neon, and Playwright.
- **Project connection:** Trace a representative Dashboard change from the local working tree through Git/GitHub, automated checks, Vercel deployment, and Playwright browser verification. Do not assume that all services are one automatically connected pipeline.
- **Completion evidence:** The learner can explain the lifecycle and distinguish what a passing type check does and does not prove about database access, runtime behavior, rendered UI, and complete user flows.

#### 5.1-L2 — Git & GitHub: Feature Branch to Pull Request

- **Goal:** Explain how a change is isolated, shared, reviewed, and integrated.
- **Core coverage:** Working Tree, Branch, Commit, Push, Pull Request, Review, and Merge; distinguish a Pull Request from Branch Protection and required status checks.
- **Project connection:** Apply the accepted short-lived Feature Branch + PR approach targeting the repository's Production branch (`master`, subject to read-only confirmation when implementation begins). Avoid long-lived development branches. A PR is a review/integration mechanism; it does not by itself enforce successful CI before merge.
- **Completion evidence:** The learner can describe the selected workflow, identify when a change becomes part of the Production branch, and explain why CI enforcement requires separately configured repository rules.

#### 5.1-L3 — GitHub Actions Fundamentals

- **Goal:** Understand the building blocks and execution model of GitHub Actions before editing workflow YAML.
- **Core coverage:** Workflow, Event/Trigger, Job, Runner, Step, Action, and shell command; the normal Event → Workflow → Job → Runner → Steps flow; job dependencies versus independent jobs; basic concepts of permissions, concurrency, caching, artifacts, and secrets.
- **Project connection:** Relate those concepts to the repository's existing CI workflow without claiming that a discussed setting is currently configured unless it has been inspected.
- **Completion evidence:** The learner can identify each core workflow component, distinguish `uses` from `run`, and explain why a failed step generally affects its job and the overall workflow result.

### Stage 5.2 — GitHub Actions CI

**Module purpose:** Move from the Stage 5.1 mental model to reading and evaluating the repository's real workflow. The default mode is read-only analysis first. Any workflow edit, new workflow, permission change, or CI execution that changes project state requires separate approval.

#### 5.2-L1 — Read the Existing CI Workflow

- **Goal:** Reconstruct what the current repository workflow actually does.
- **Core coverage:** Locate workflow files under `.github/workflows/`; read `name`, `on`, `permissions`, `concurrency`, `jobs`, `runs-on`, `steps`, `uses`, `run`, and `with`; distinguish documented behavior from assumptions.
- **Project connection:** Inspect the current CI workflow as supplied or through an explicitly requested read-only GitHub inspection. Record its real step order and avoid copying an illustrative pipeline into the repository.
- **Completion evidence:** A learner-created workflow map that accurately identifies triggers, jobs, runner, steps, dependencies, and final result, with unknown or unverified settings clearly marked.

#### 5.2-L2 — Workflow Events, Triggers, and Branch Filters

- **Goal:** Explain when a workflow starts and which repository activity it responds to.
- **Core coverage:** `push`, `pull_request`, and manual triggers such as `workflow_dispatch`; branch and path filters; pull-request base branch versus source branch; event payload and execution context; duplicate or unnecessary workflow runs.
- **Project connection:** Relate the accepted short-lived feature-branch and PR flow to the repository's Production branch. Do not infer that a workflow runs for every possible PR or branch without reading its filters.
- **Completion evidence:** The learner can predict whether representative push and PR events would trigger the current workflow and justify an appropriate trigger design without changing it.

#### 5.2-L3 — Jobs, Runners, Steps, and Execution Order

- **Goal:** Understand where workflow commands execute and how the job graph controls order.
- **Core coverage:** Hosted versus self-hosted runners; runner operating-system environment; step ordering; job-level `needs`; default parallelism between independent jobs; conditions, exit codes, working directories, and environment scope.
- **Project connection:** Explain how a fresh runner checks out this Next.js repository, prepares a runtime, and executes package scripts. Separate local PowerShell behavior from Linux CI behavior where relevant.
- **Completion evidence:** The learner can read a workflow's execution graph, explain which work is sequential or parallel, and identify the runner/step responsible for a failure.

#### 5.2-L4 — Reproducible Node.js and pnpm Setup

- **Goal:** Understand how CI obtains a predictable runtime and installs the same dependency graph as the repository expects.
- **Core coverage:** Runtime setup, Node.js version selection, pnpm activation, lockfile integrity, frozen-lockfile installation, dependency caching, and the difference between cache and source-of-truth dependency resolution.
- **Project connection:** Relate the workflow setup to the repository's `packageManager` declaration, `pnpm-lock.yaml`, and package scripts. Treat recorded runtime and package versions as dated evidence, not permanent truths.
- **Completion evidence:** The learner can explain why lockfile-based installation improves repeatability, why a cache is an optimization rather than proof of correctness, and what version evidence should be checked before implementation.

#### 5.2-L5 — CI Reliability, Permissions, Secrets, and Concurrency

- **Goal:** Recognize workflow-level security and reliability controls before increasing CI capability.
- **Core coverage:** Least-privilege `permissions`; secret handling and log exposure; risks from untrusted pull-request code; action and dependency supply-chain considerations; workflow/job concurrency, cancellation, conditions, and failure propagation.
- **Project connection:** Identify what a read-only CI workflow needs and which operations should not receive database write credentials or deployment secrets. Do not expose secret values or test private credentials in chat.
- **Completion evidence:** A risk review that identifies excessive permissions, secret exposure paths, unsafe untrusted-code assumptions, and concurrency behavior in a candidate workflow design.

#### 5.2-L6 — Evaluating Playwright E2E in CI

- **Goal:** Decide whether and how a bounded set of browser tests should run in CI.
- **Core coverage:** Browser and operating-system dependencies; Playwright/browser version alignment; application startup and readiness; `webServer` or workflow-managed service choices; test selection; CI workers and sharding concepts; environment variables and safe test data; repeatability and runtime cost.
- **Project connection:** Evaluate the existing Dashboard smoke/E2E suite and the isolated test-environment boundary. Never run mutating E2E tests against Neon Production `main`; do not assume the historical `playwright-test` branch or any Preview database integration is still configured without read-only verification.
- **Completion evidence:** A reasoned decision brief specifying candidate tests, required prerequisites, target environment, safety boundary, expected runtime, and reasons to defer or proceed. This lesson alone does not authorize CI integration.

#### 5.2-L7 — CI Results, Reports, Artifacts, and Failure Diagnosis

- **Goal:** Interpret CI outcomes and preserve only useful diagnostic evidence.
- **Core coverage:** Workflow/job/step status; logs; uploaded artifacts; Playwright HTML reports, screenshots, video, and traces; retention and privacy considerations; distinguishing test failure from installation, startup, runner, network, or environment failure.
- **Project connection:** Define what evidence would be needed to claim that this repository's workflow or E2E suite passed. Treat reports and logs as potentially sensitive and do not upload environment files or secret-bearing artifacts.
- **Completion evidence:** The learner can classify representative failure types and produce a minimal CI evidence checklist. Any real workflow run is recorded only when a user-supplied or independently inspected run result exists.

### Stage 5.3 — Code Quality & Build Pipeline

**Module purpose:** Understand what each quality gate proves, how checks relate to Next.js and TypeScript, and how to avoid treating one successful command as complete application validation.

#### 5.3-L1 — Quality Gates and Evidence Layers

- **Goal:** Distinguish installation, static analysis, type checking, builds, and tests by the question each one answers.
- **Core coverage:** Dependency installation, linting, formatting, type generation, TypeScript checking, unit tests, integration tests, E2E tests, production build, and quality-gate design.
- **Project connection:** Map the current Dashboard validation needs to the smallest useful set of checks. Recognize that checks are complementary and that more gates also mean more maintenance and execution cost.
- **Completion evidence:** A check-to-claim matrix showing what each check can establish, what it cannot establish, and which evidence is appropriate for a given failure or release decision.

#### 5.3-L2 — Linting and Static Code Quality

- **Goal:** Understand linting as a static rule-checking step and distinguish it from formatting, type checking, and runtime testing.
- **Core coverage:** ESLint or another configured linter; flat configuration concepts; package scripts; warnings versus errors; autofix risks; independent lint commands.
- **Project connection:** Consider the project's actual Next.js version and lint setup. For Next.js 16, do not assume `next build` runs linting; the linter should be invoked explicitly through the project's configured command when linting is part of the pipeline.
- **Completion evidence:** The learner can explain the project's lint command (after current inspection), interpret representative diagnostics, and state why a successful build is not a substitute for an explicit lint result.

#### 5.3-L3 — Next.js Type Generation and TypeScript Checking

- **Goal:** Understand the relationship between framework-generated route types and the TypeScript compiler.
- **Core coverage:** `next typegen`; generated route/page/layout/handler types; `tsc --noEmit`; `tsconfig` inclusion; command order; configuration and environment requirements for type generation.
- **Project connection:** Explain why route types may need to be generated before type-checking, and how a typecheck differs from proving that a database-backed route or UI flow works.
- **Completion evidence:** The learner can explain the purpose and order of type generation and TypeScript checking, identify their expected outputs, and diagnose a missing-generated-types scenario conceptually or from supplied logs.

#### 5.3-L4 — Production Build Validation

- **Goal:** Understand what a production build establishes and why it may require a different environment from static checks.
- **Core coverage:** `next build`; build output; static generation and server-rendered route implications; build-time environment variables; config loading; memory/time cost; distinction between build success and deployed runtime health.
- **Project connection:** Evaluate whether a production build belongs in CI for this existing Next.js application. The previous technical checkpoint states that build validation was intentionally absent from the workflow; do not restore it without a specific proposal and approval.
- **Completion evidence:** A build-validation decision note describing the confidence gained, required environment, cost, known limitations, and whether the step should be deferred or proposed.

#### 5.3-L5 — Unit, Integration, and End-to-End Test Boundaries

- **Goal:** Choose a suitable test level for different kinds of behavior without duplicating checks unnecessarily.
- **Core coverage:** Unit tests for isolated logic; integration tests for connected components/services; browser E2E tests for user-observable flows; test doubles and mocks; deterministic fixtures; shared-state risks.
- **Project connection:** Relate the test levels to React/TypeScript logic, Next.js route/data behavior, Neon-backed features, and the existing Playwright browser checks. Do not introduce a new testing framework solely because it appears in a generic pipeline example.
- **Completion evidence:** The learner can classify representative Dashboard behaviors by test level and justify the minimum effective test set.

#### 5.3-L6 — Assemble and Diagnose the Quality Pipeline

- **Goal:** Reason about a coherent sequence of checks and diagnose the earliest meaningful failure.
- **Core coverage:** Check dependencies and ordering; independent versus dependent jobs; failure isolation; diagnostics; quality-gate thresholds; redundant checks; execution time and maintenance trade-offs.
- **Project connection:** Produce a conceptual pipeline proposal for this repository without modifying `.github/workflows`, package scripts, dependencies, or application files.
- **Completion evidence:** An ordered pipeline diagram and short rationale that identifies each check, its required environment, the failure signal, and whether implementation should be proposed or deferred.

### Stage 5.4 — Vercel CD & Preview Deployment

**Module purpose:** Understand the relationship between Git branches, deployment environments, environment variables, database isolation, access protection, and release evidence. Product plan capabilities and actual project settings must be checked when they affect a decision.

#### 5.4-L1 — Vercel Git Integration and Deployment Lifecycle

- **Goal:** Explain how a connected Git provider can produce Preview and Production deployments.
- **Core coverage:** Project/repository linkage; Production branch; branch pushes and pull requests; deployment records; build status; deployment URLs; commit-to-deployment association; manual and automated deployment concepts.
- **Project connection:** Relate the flow to the accepted short-lived Feature Branch + PR model and the repository's Production branch (`master`, subject to confirmation at implementation time). Do not infer current Vercel linkage or settings from historical notes.
- **Completion evidence:** A deployment lifecycle map identifying which event may produce a Preview or Production deployment and what evidence proves the exact source commit.

#### 5.4-L2 — Preview vs Production and PR Review Flow

- **Goal:** Explain why Preview is a pre-production review environment and how it fits the selected Git workflow.
- **Core coverage:** Local, Preview, and Production environments; branch-specific and commit-specific deployment URLs; PR review; Preview validation before merge; production branch updates; auto-deployment versus explicit promotion concepts.
- **Project connection:** Trace Feature Branch → PR → CI/Preview review → merge to `master` → Production deployment. Explain that GitHub CI and Vercel deployment are separate systems unless an explicit dependency or integration connects them.
- **Completion evidence:** The learner can draw and explain the accepted release path and identify where Preview verification adds confidence without asserting that a current repository setting enforces the path.

#### 5.4-L3 — Environment Variables and Configuration Boundaries

- **Goal:** Understand how runtime configuration differs across Local, Preview, and Production.
- **Core coverage:** Environment-variable scopes; build-time versus runtime configuration; secret storage; environment drift; precedence and refresh behavior; safe configuration review; avoiding secrets in logs or client bundles.
- **Project connection:** Distinguish the local `.env.local` test target, Preview database target, and Production configuration conceptually. Never ask the learner to paste connection strings or secret values into chat.
- **Completion evidence:** A secret-free environment matrix showing which categories of configuration each environment needs, which values must remain private, and what must be verified before testing.

#### 5.4-L4 — Neon Branching and Preview Database Isolation

- **Goal:** Understand how a database branch can isolate Preview or test data and what isolation does not guarantee.
- **Core coverage:** Parent/child database branches; branch lifecycle; environment-to-branch mapping; schema/data inheritance considerations; cleanup and quota concerns; shared test state; connection-string targeting.
- **Project connection:** Use the historical `playwright-test` branch only as a checkpoint to re-verify, not as an assumed current Preview mapping. The existence of a Neon-Vercel integration or automatic branch-per-Preview behavior must be independently inspected; it is not implied by the roadmap.
- **Completion evidence:** A safe, read-only database-environment diagram and risk checklist. No branch creation, reset, migration, seeding, or data write is part of this lesson.

#### 5.4-L5 — Deployment Protection and Preview Access

- **Goal:** Understand who can access a deployment and how automated checks may authenticate safely.
- **Core coverage:** Vercel Authentication, password protection, trusted IPs, protection scope, plan-dependent features, automation bypass concepts, secret scope, and limitations of bypass mechanisms.
- **Project connection:** Decide what information is needed before a Playwright test can reach a protected Preview. Do not put bypass credentials in URLs, source files, chat, screenshots, or artifacts. Recheck current plan entitlements and protection settings before relying on a feature.
- **Completion evidence:** A threat-aware access-flow explanation listing required access, secret-handling constraints, plan/settings facts to verify, and a safe option or reason to defer.

#### 5.4-L6 — Deployment Status, Promotion, and Recovery Concepts

- **Goal:** Interpret deployment states and understand the distinction between a successful deployment operation and a verified application.
- **Core coverage:** Build/deployment status; deployment identity; aliases/domains; promotion and rollback concepts; source commit tracking; deployment logs; deployment status webhooks/events and their current limitations.
- **Project connection:** Define the evidence needed to connect a Preview or Production URL to a particular commit and Vercel deployment. Keep operational actions conceptual until separately proposed and approved.
- **Completion evidence:** A deployment-evidence checklist that identifies deployment status, commit SHA, target environment, URL, relevant logs, and the follow-up browser-verification requirement.

### Stage 5.5 — Cross-browser Testing

**Module purpose:** Decide whether the existing Chromium baseline should be extended to Firefox and/or WebKit, and understand the configuration, execution, and maintenance implications.

#### 5.5-L1 — Browser Engines and the Chromium Baseline

- **Goal:** Understand what cross-browser testing is intended to detect and what a single-engine baseline cannot establish.
- **Core coverage:** Chromium, Firefox, and WebKit; browser engine versus branded browser; supported platform differences; browser compatibility risk; limits of extrapolating from one browser.
- **Project connection:** Use the current Chromium-centered Playwright setup as the baseline and relate coverage choices to the Dashboard's user-visible routes and interactions.
- **Completion evidence:** The learner can explain why browser engines may behave differently and identify which application risks could justify another engine.

#### 5.5-L2 — Playwright Projects and Browser Configuration

- **Goal:** Understand how Playwright groups tests into projects and applies different browser/device configurations.
- **Core coverage:** `projects` in `playwright.config.ts`; browser `use` options; project selection; browser installation; branded browser channels versus Playwright-managed browser binaries; setup/dependency projects where relevant.
- **Project connection:** Read the existing config before suggesting any expansion. Preserve the current working Chromium configuration unless an independently approved change is made.
- **Completion evidence:** The learner can explain how a test is selected for one or more Playwright projects and identify the configuration and browser prerequisites involved.

#### 5.5-L3 — Selecting a Proportionate Browser Matrix

- **Goal:** Choose browser coverage based on user impact and risk rather than enabling every possible combination by default.
- **Core coverage:** Target audience and usage; critical routes and flows; desktop/mobile emulation; browser/OS matrix; smoke versus full-suite coverage; confidence versus test count.
- **Project connection:** Propose the smallest useful matrix for the Dashboard and classify which flows deserve broader browser coverage.
- **Completion evidence:** A browser-matrix proposal with rationale, included/excluded targets, user-impact assumptions, and a review date for reassessment.

#### 5.5-L4 — Parallelism, Workers, Sharding, and CI Cost

- **Goal:** Understand how browser coverage affects execution time, stability, and resource use.
- **Core coverage:** Workers; parallel tests; test isolation; sharding across CI jobs; resource contention; runtime and cost; retry policy; flaky-test trade-offs; when sequential execution is preferable.
- **Project connection:** Start from the suite's observed size and stability, not a theoretical maximum. Treat Playwright's CI worker guidance as a starting point to validate against the actual runner and suite.
- **Completion evidence:** A reasoned execution strategy identifying the first safe baseline and measurable conditions under which parallelism or sharding would be justified.

#### 5.5-L5 — Browser-specific Failures and Maintenance Decisions

- **Goal:** Diagnose cross-browser differences and decide whether added coverage is worth maintaining.
- **Core coverage:** Browser-specific failures; unsupported APIs; layout/rendering differences; timing and network behavior; trace/screenshot/video evidence; flaky tests; browser-version alignment; test ownership and update cost.
- **Project connection:** Use hypothetical or supplied Playwright failure evidence to distinguish a real product incompatibility from a test selector, timing, environment, or browser-installation issue.
- **Completion evidence:** A failure-triage worksheet and final recommendation to add, limit, or defer additional browser projects.

### Stage 5.6 — Post-deployment Verification

**Module purpose:** Establish how to verify a deployed application safely, diagnose failures using multiple evidence sources, and understand recovery without confusing a deployment status with user-visible correctness.

#### 5.6-L1 — Post-deployment Verification Model

- **Goal:** Explain why deployment completion must be followed by application verification.
- **Core coverage:** Deployment success versus runtime health; smoke tests; critical user journeys; verification scope; production-safe checks; release confidence and evidence.
- **Project connection:** Map the Dashboard's critical user-visible journeys and identify which can be checked without mutating data.
- **Completion evidence:** A post-deployment verification plan with explicit claims, checks, safe boundaries, and expected evidence for each claim.

#### 5.6-L2 — Identify the Target Deployment and Commit

- **Goal:** Ensure that verification is performed against the intended deployment and environment.
- **Core coverage:** Preview/Production URL selection; deployment ID; source commit SHA; deployment state; environment identity; hostname/alias; avoiding stale or mismatched URLs.
- **Project connection:** Explain how to correlate GitHub PR/commit information with a Vercel deployment. Re-inspect the current deployment instead of relying on historic URLs or SHAs.
- **Completion evidence:** A target-verification record containing the environment, URL, deployment identifier, commit SHA, and the evidence source for each field.

#### 5.6-L3 — Browser Smoke Tests and Critical User Flows

- **Goal:** Select reliable browser checks for a deployed build.
- **Core coverage:** Read-only smoke tests; navigation and visible content; authentication/session assumptions; critical user paths; readiness checks; base URL configuration; avoiding data-changing assertions in Production.
- **Project connection:** Adapt existing Playwright knowledge to a Preview target first. Production checks, if ever approved, must remain read-only and use safe data/flows.
- **Completion evidence:** A proposed smoke-test checklist mapping each browser check to its user-visible claim, URL/environment, and data-safety classification. No new test or deployment setting is automatically authorized.

#### 5.6-L4 — Console, Network, and Deployment Diagnostics

- **Goal:** Use multiple diagnostic signals to investigate an application that appears deployed but does not behave correctly.
- **Core coverage:** Browser console errors; failed network requests; HTTP response status; application/runtime errors; deployment/build logs; request timing; Playwright trace and screenshot context; correlation by time and deployment identity.
- **Project connection:** Separate browser-visible symptoms from server, configuration, database, and third-party service causes. Do not assume a console error alone identifies the root cause.
- **Completion evidence:** A diagnostic map showing which evidence source can confirm or rule out each likely failure layer.

#### 5.6-L5 — Failure Triage, Rollback, and Re-verification

- **Goal:** Understand how to respond when a deployment introduces a regression.
- **Core coverage:** Classify code, build, configuration, environment, database, browser, and dependency failures; distinguish mitigation from root-cause repair; rollback concepts; data/schema compatibility risks; post-recovery verification.
- **Project connection:** Treat Vercel rollback, branch changes, database changes, and production interventions as operational actions requiring a specific proposal and explicit approval. Do not execute them as part of a learning discussion.
- **Completion evidence:** A tabletop incident exercise that identifies the safest diagnostic path, the conditions that might justify rollback, the approval boundary, and the checks required after recovery.

#### 5.6-L6 — Integrated Release-verification Capstone

- **Goal:** Bring the curriculum together in one explainable release and verification plan.
- **Core coverage:** Feature Branch → PR → CI → Preview deployment → Preview browser verification → approved merge → Production deployment → post-deployment verification → observe/recover; evidence chain; unresolved-risk disclosure; release decision reasoning.
- **Project connection:** Produce a project-specific release-verification blueprint for the existing Next.js Dashboard without implementing all optional capabilities.
- **Completion evidence:** A concise capstone package containing a pipeline/deployment diagram, selected quality and browser checks, environment/data-safety matrix, evidence checklist, recovery considerations, and explicit decisions about what to implement, defer, or exclude.

### Prerequisites and recommended dependencies

| Module | Prerequisite | Dependency rule |
|---|---|---|
| 5.1 | Playwright Stages 1–4 baseline and existing Dashboard understanding | Foundation for all Stage 5 modules. |
| 5.2 | Stage 5.1, especially GitHub Actions Fundamentals | Read and understand the current workflow before proposing changes. |
| 5.3 | Stage 5.1 and the CI workflow concepts in 5.2 | Can be taught conceptually before a CI workflow change; do not require implementation. |
| 5.4 | Stage 5.1 Git/PR lifecycle and relevant 5.2 CI concepts | Understand Preview/Production as separate deployment concerns; inspect actual Vercel configuration before an implementation decision. |
| 5.5 | Existing Playwright baseline from Stages 1–4 | Read current Playwright configuration before recommending more browser projects. |
| 5.6 | Relevant 5.4 deployment concepts and 5.5 browser-verification concepts | Use Preview as the default learning target; any Production verification must be specifically scoped and safe. |

The recommended teaching order is 5.1 → 5.2 → 5.3 → 5.4 → 5.5 → 5.6. Prerequisites describe knowledge dependencies, not a permission to bypass a user-imposed hold or begin an unapproved implementation. The current Stage/lesson checkpoint and any pause/resume instruction live in the Notion Stage 5 Control Center.

### Lesson and module completion criteria

A lesson is complete when the learner can, at an appropriate level for that lesson:

1. Explain the core concept in their own words without relying only on copied syntax.
2. Relate the concept to the actual Next.js Dashboard, Git workflow, Playwright setup, GitHub Actions, Vercel, or Neon boundary that is relevant to the lesson.
3. Distinguish observed project facts from historical checkpoints, assumptions, examples, and unverified settings.
4. Explain at least one meaningful trade-off, limitation, or failure mode.
5. Produce or interpret the evidence specified by that lesson and review the result with the mentor.

A module is complete when all required lessons in that module meet their lesson criteria and the learner can explain the module's overall outcome. A module may end with a recommendation to defer an implementation option; implementation is not a condition of learning completion.

### Curriculum alignment and change control

These rules prevent silent curriculum drift:

- **Lesson identity:** Every core lesson must use its assigned Stage/Lesson ID (for example, `5.2-L3`). Use that ID in preparation, evidence review, Notion records, and handoffs.
- **Scope alignment:** Teach the lesson's Goal and Core coverage before introducing adjacent topics. Do not silently replace the lesson with a different topic or a broad tutorial.
- **Supporting topics:** A prerequisite explanation, debugging detour, or supporting concept may be added when it is necessary for understanding. Label it as `Supporting Topic`, state which lesson it supports, and return to the original lesson scope.
- **No silent expansion:** A topic that is not in the roadmap must not become a new core lesson by default. Mention it as optional or out of scope unless a curriculum change is proposed.
- **Prerequisite gaps:** If a genuine knowledge gap blocks progress, explain the dependency, teach the smallest necessary bridge, and record it as supporting instruction rather than renumbering the curriculum without approval.
- **Controlled revision:** Adding, removing, splitting, merging, or reordering core lessons requires a written proposal explaining the reason, impact on completed work, dependencies, and new completion criteria, followed by the Project Owner's explicit approval.
- **Historical integrity:** A curriculum revision must not erase previously completed learning or rewrite old evidence. Progress remains in Notion and is reconciled by lesson ID.
- **Implementation boundary:** A lesson may discuss a file, command, workflow, service setting, or database. That discussion does not authorize editing, executing, deploying, or writing data. Obtain separate, exact approval for each meaningful project change.
## Learning and implementation principles

- Learn the concept and reason about its value before changing project files or settings.
- Use the existing project as the primary example.
- Work in small, outcome-first tasks.
- Explain trade-offs, prerequisites, risks, and maintenance cost.
- Verify each change with observable evidence.
- Keep implementation separate from discussion and learning; a Stage or topic being approved for study does not authorize code or infrastructure changes.
- Preserve the current application architecture and existing learning objectives.

## Fact-check and version-sensitive reference notes

**Checked:** 2026-11-18. These links confirm curriculum-level technical framing; they do not prove that a feature is enabled in this repository or account. Re-check the exact current product documentation, version, plan, and project settings before a lesson depends on a version-sensitive behavior or implementation decision.

| Area | Fact-check result used in this curriculum | Official reference |
|---|---|---|
| GitHub Actions concepts | Workflows are event-triggered automated processes containing jobs; jobs run on runners and contain steps that may run shell scripts or reusable Actions. | [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [Workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) |
| Next.js type generation | `next typegen` generates route-related TypeScript definitions without requiring a full production build; the CLI documentation describes running type generation before TypeScript checking when route types are required. | [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli/next) |
| Next.js 16 lint behavior | Next.js documentation states that starting with Next.js 16, `next build` no longer runs the linter automatically; configure/run lint explicitly when it is a required quality gate. | [Next.js Installation — Set up linting](https://nextjs.org/docs/app/getting-started/installation#set-up-linting) |
| Playwright CI | Playwright documents CI installation requirements and recommends one worker by default for CI stability; parallelism and sharding are options to evaluate against actual resources and suite behavior. | [Playwright CI](https://playwright.dev/docs/ci) |
| Playwright Projects | Projects group tests under distinct browser/device/configuration settings and can be used for Chromium, Firefox, WebKit, and other supported targets. | [Playwright Projects](https://playwright.dev/docs/test-projects) |
| Vercel environments | Vercel documents Local, Preview, and Production as distinct environments; Preview deployments can support testing/review without replacing the live Production site. | [Vercel Environments](https://vercel.com/docs/deployments/environments) · [Deploying Git Repositories](https://vercel.com/docs/git) |
| Vercel Deployment Protection | Available protection methods and scopes vary by plan and configuration; never assume a specific feature is available or active without checking the account and project. | [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection) |
| Neon + Vercel Preview branching | A Neon/Vercel integration can create database branches for Preview deployments when configured. This is an optional integration capability, not proof that this project uses it. | [Neon Native Vercel Integration](https://neon.com/blog/neon-vercel-native-integration) |

Version-sensitive notes are intentionally not hard-coded as permanent package versions, action tags, plan prices, quota limits, or account capabilities. Use the `RESEARCH_AND_REFERENCE_POLICY.md` source for research freshness, source hierarchy, citation traceability, and independent verification requirements.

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

**Revision 1.2 (2026-11-18):** Added the canonical Stage 5 lesson-by-lesson curriculum (33 lessons across Stages 5.1–5.6), prerequisites, completion criteria, curriculum alignment/change-control rules, and dated official-documentation fact-check notes. Live learning progress, holds, approvals, implementation changes, evidence, and handoffs remain delegated to Notion.
