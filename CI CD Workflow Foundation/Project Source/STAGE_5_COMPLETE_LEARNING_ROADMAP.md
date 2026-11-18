# Stage 5 — Complete Learning Roadmap

**Document revision:** 1.0  
**Created:** 2026-11-18  
**Status:** Canonical Curriculum Source — approved for Project Source use; upload is performed by the Project Owner  
**Project:** CI/CD Foundations & Automated Browser Verification  
**Learning workspace:** Existing Next.js App Router Dashboard project with a Playwright E2E testing side quest  
**Primary teaching language:** Burmese; retain English technical terms, API names, product names, commands, paths, and identifiers.

---

## 1. Purpose and authority

This document defines the complete Stage 5 curriculum: **what is learned, in what sequence, why each lesson exists, what the learner should be able to explain or decide, and what constitutes completion**.

It is the canonical source for the Stage 5 learning sequence and scope. It is not a live progress log and does not authorize implementation.

### 1.1 Curriculum authority

Use the sources below according to their distinct responsibilities:

| Source | Authority / responsibility |
|---|---|
| `STAGE_5_COMPLETE_LEARNING_ROADMAP.md` | Canonical Stage 5 curriculum: modules, lesson IDs, sequence, objectives, boundaries, and completion criteria |
| `PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md` | Overall project purpose, learning outcomes, scope, and relationship to the React + TypeScript + Next.js learning path |
| `TEACHING_STYLE_AND_LEARNING_FLOW.md` | How each lesson is taught: language, explanation priorities, seven-step learning flow, learner ownership, and review style |
| `CI_CD_KNOWLEDGE_BASE.md` | Reusable CI/CD, GitHub Actions, quality-check, Playwright, Vercel, cross-browser, and post-deployment concepts |
| `PROJECT_TECHNICAL_CONTEXT_AND_GUARDRAILS.md` | Project-specific baseline, dated evidence, ownership, safety, and approval boundaries |
| `RESEARCH_AND_REFERENCE_POLICY.md` | Research quality, source hierarchy, freshness/version handling, independent fact-checking, and promotion rules |
| Stage 5 Control Center in Notion | Live progress, completed lessons, active/held stage, approvals, evidence, decisions, open issues, and active handoff |

**Precedence rules:**

1. This Roadmap governs the intended curriculum and lesson sequence.
2. The Stage 5 Control Center governs current learning progress, the active next task, and whether a stage is on hold or has been explicitly started.
3. The Technical Context and dated Evidence records govern project-specific facts. Historical facts must be rechecked before they are used for a current implementation decision.
4. The Research & Reference Policy governs technical research and claim acceptance.
5. The Teaching Style source governs the teaching method; it does not independently add or remove curriculum topics.
6. If two authoritative records materially conflict, stop and reconcile the conflict with the Project Owner. Do not silently choose a different curriculum or change the sequence.

### 1.2 What this Roadmap is not

- It is not an implementation checklist or a mandate to implement every capability discussed.
- It is not a current-status dashboard. Never infer lesson or stage progress from this file.
- It does not authorize edits to code, GitHub Actions, Playwright configuration, dependencies, Vercel settings, environment variables, branch protection, deployments, or databases.
- It does not replace the broader Playwright project memory or the five previously approved Project Sources.

---

## 2. Learning purpose and end-state outcomes

Stage 5 extends the existing React + TypeScript + Next.js Dashboard learning project. It teaches the learner to understand how a code change moves from local development through version control, automated validation, deployment, and browser verification.

By the end of Stage 5, the learner should be able to:

1. Explain the application delivery lifecycle and distinguish CI, Continuous Delivery, and Continuous Deployment.
2. Explain the separate responsibilities of Git, GitHub, GitHub Actions, Next.js, Playwright, Vercel, and Neon.
3. Read the repository's actual GitHub Actions workflow and reason about its triggers, jobs, runners, steps, dependencies, permissions, and outputs.
4. Decide which code-quality, type, build, and test checks provide meaningful confidence for this project.
5. Understand Preview and Production deployment lifecycles, branch mapping, deployment identity, environment variables, and access protection.
6. Decide whether and when Firefox and WebKit coverage provides enough value to justify its cost and maintenance.
7. Perform or reason about safe post-deployment browser verification and interpret supporting evidence.
8. Explain the limits of each check and avoid claiming that one successful check proves unrelated behavior.
9. Make evidence-based recommendations while preserving the existing application architecture and respecting implementation approval boundaries.

The intended outcome is independent engineering judgment, not syntax memorization or blindly copying a tutorial.

---

## 3. Stage 5 roadmap at a glance

The six modules are taught in this sequence:

| Stage | Module | Main question | Module outcome |
|---|---|---|---|
| 5.1 | CI/CD Fundamentals | How does an application change move from development to users? | Explain the delivery lifecycle, CI/CD distinctions, Git workflow, and GitHub Actions fundamentals |
| 5.2 | GitHub Actions CI | How does the repository automate validation when code changes? | Read and explain the existing workflow and judge how CI should validate this project |
| 5.3 | Code Quality & Build Pipeline | Which checks establish which kinds of confidence? | Design and assess a proportionate validation strategy without conflating checks |
| 5.4 | Vercel CD & Preview Deployment | How does a reviewed change become a Preview or Production deployment? | Explain branch-to-environment mapping and assess Preview safety and verification readiness |
| 5.5 | Cross-browser Testing | Which browsers should this project test, and at what cost? | Reason about browser projects, compatibility coverage, parallelism, and maintenance trade-offs |
| 5.6 | Post-deployment Verification | How do we know the deployed revision is healthy and behaves correctly? | Build a safe, evidence-based post-deployment verification and recovery approach |

**The sequence is a learning dependency, not a requirement to implement every module's options.** A capability may be studied and ultimately deferred when it does not justify its complexity, risk, cost, or maintenance burden.

---

## 4. Detailed curriculum and lesson sequence

Lesson IDs are stable identifiers. Use them in lesson preparation, evidence review, and Notion progress records. A lesson may be split into smaller teaching interactions, but its scope must remain inside the assigned lesson unless the Project Owner approves a curriculum revision.

### Stage 5.1 — CI/CD Fundamentals

**Purpose:** Establish the mental model for application delivery before examining or changing automation.

**Prerequisites:** Playwright Stages 1–4 completed; existing Git/GitHub and Next.js project context.

**Lesson sequence:**

#### 5.1-L1 — Application Delivery Lifecycle / CI/CD Fundamentals

- **Core topics:** Software Delivery Lifecycle (Develop → Version → Integrate → Validate → Package → Deploy → Verify → Observe & Recover); Continuous Integration; Continuous Delivery; Continuous Deployment; boundaries between local development, repository, CI, deployment, and browser verification.
- **Project connection:** Trace a Dashboard change through Git/GitHub, GitHub Actions, Vercel, Neon, and Playwright without treating these tools as one system.
- **Learning outcome:** Explain the delivery lifecycle and distinguish CI, Continuous Delivery, and Continuous Deployment in the context of this project.
- **Completion evidence:** A learner explanation or lifecycle sketch that correctly identifies each major stage and the limits of its evidence.
- **Recorded status at curriculum creation:** Completed.

#### 5.1-L2 — Git & GitHub: Feature Branch to Pull Request

- **Core topics:** Working tree, branch, commit, push, pull request, review, merge, production branch, and the distinction between a PR workflow and branch protection / required status checks.
- **Project connection:** The selected Stage 5 delivery model is short-lived Feature Branch + PR targeting the existing `master` Production branch. Do not maintain long-lived development branches. Use a short-lived feature branch only for an explicitly approved implementation task.
- **Important qualification:** A PR does not itself enforce successful CI as a merge prerequisite. Repository protection rules determine whether checks are required. The actual repository settings are time-sensitive and must be inspected before being described as current.
- **Learning outcome:** Explain the feature-branch-to-PR lifecycle and why an unmerged change is not yet part of Production.
- **Completion evidence:** The learner can explain the branch/commit/PR/merge flow and identify the purpose and limits of branch protection.
- **Recorded status at curriculum creation:** Completed.

#### 5.1-L3 — GitHub Actions Fundamentals

- **Core topics:** Workflow, event/trigger, job, runner, step, action, `uses`, `run`, permissions, concurrency, caching, artifacts, secrets, and workflow success/failure behavior.
- **Project connection:** Use the existing CI workflow as a later case study; do not assume its current contents from an older snapshot.
- **Learning outcome:** Explain the normal GitHub Actions execution model: an event starts a workflow, the workflow defines jobs, jobs run on runners, and jobs execute steps.
- **Completion evidence:** The learner can distinguish a reusable Action from a shell command and reason about how a failed step affects its job.
- **Recorded status at curriculum creation:** Completed.

**Stage 5.1 completion criteria:** All three foundation lessons are understood; the learner can explain the delivery lifecycle, Git feature-branch/PR flow, CI/CD distinctions, and core GitHub Actions execution model. Learning completion does not imply implementation approval.

---

### Stage 5.2 — GitHub Actions CI

**Purpose:** Understand how the existing repository workflow is triggered and executed, and evaluate what CI should validate.

**Prerequisites:** Stage 5.1; access to the relevant repository evidence when the lesson requires inspection. The stage remains subject to the current Notion start/hold decision.

#### 5.2-L1 — Read the Existing CI Workflow

- **Core topics:** Workflow file purpose and structure; workflow name; top-level triggers; jobs; runner selection; steps; environment and outputs; how to read YAML indentation and nesting.
- **Project connection:** Inspect the actual workflow file and current workflow run evidence. Identify what it does and what it does not do. Do not assume a filename, runner, trigger, or job graph from historical notes.
- **Learning outcome:** Read the repository's current workflow from top to bottom and explain its execution path.
- **Completion evidence:** An annotated explanation or short workflow map based on the inspected file, with any unknowns called out.

#### 5.2-L2 — Workflow Events, Triggers, and Filters

- **Core topics:** `push`, `pull_request`, manual dispatch, branch filters, path filters, event activity types, and how an event determines whether a workflow runs.
- **Project connection:** Understand the selected short-lived Feature Branch + PR model and the workflow's intended behavior for feature branches and PRs targeting `master`.
- **Learning outcome:** Predict which changes or PR events should start a workflow and explain why a trigger may not run.
- **Completion evidence:** Correctly reason through representative push/PR scenarios against the actual workflow configuration.

#### 5.2-L3 — Jobs, Runners, Steps, and Dependencies

- **Core topics:** Job boundaries; runner environments; step ordering; `uses` versus `run`; job dependencies such as `needs`; default parallel execution between independent jobs; outputs and conditions.
- **Project connection:** Explain whether the actual CI workflow uses one job or multiple jobs and how its dependency graph affects execution.
- **Learning outcome:** Trace the workflow execution order and explain when jobs can run in parallel or must wait.
- **Completion evidence:** A correct job/step dependency diagram or verbal walkthrough based on the existing workflow.

#### 5.2-L4 — Reproducible CI Environment and Dependency Installation

- **Core topics:** Hosted runner lifecycle; Node.js and package-manager setup; dependency installation using the lockfile; environment variables; operating-system/browser dependencies; local-versus-CI differences; deterministic setup.
- **Project connection:** Relate the existing `pnpm` project and lockfile to a clean CI runner. Explain why a developer's local cache or globally installed browser cannot be assumed to exist in CI.
- **Learning outcome:** Identify the prerequisites required for a repeatable CI run and explain common local/CI mismatches.
- **Completion evidence:** A prerequisites map and explanation of how the workflow establishes its environment. No dependency or runtime change is implied.

#### 5.2-L5 — Workflow Security, Permissions, and Secrets

- **Core topics:** Least privilege; `GITHUB_TOKEN` permissions; secrets handling; untrusted pull-request code; fork PR behavior; trusted versus untrusted workflow contexts; action provenance and maintenance; concurrency and cancellation considerations.
- **Project connection:** Understand why CI credentials must be narrowly scoped and why workflow code from an untrusted PR must not receive sensitive secrets.
- **Learning outcome:** Identify the trust boundaries of a workflow and explain how unsafe permissions or secret exposure could create risk.
- **Completion evidence:** A security review checklist for the workflow based on observed configuration and current official guidance.

#### 5.2-L6 — Playwright E2E in CI: Architecture and Safety

- **Core topics:** Browser installation and system dependencies; application startup and readiness; Playwright web server/service arrangement; test selection; safe test environment variables; database isolation; workers; test reports, screenshots, video, and traces.
- **Project connection:** Evaluate what would be needed to run the existing Playwright suite in CI. Confirm whether a safe test database and Preview/CI environment can be used before proposing execution. Never target Neon Production `main` with mutating tests.
- **Learning outcome:** Explain the end-to-end CI test lifecycle and decide whether a small Playwright check set is justified.
- **Completion evidence:** A test-in-CI architecture proposal with prerequisites, risk, expected feedback, artifact plan, and explicit unresolved questions. This is a learning artifact, not implementation approval.

#### 5.2-L7 — CI Results, Artifacts, and Failure Diagnosis

- **Core topics:** Workflow run status; job and step logs; failure versus skipped steps; artifacts; Playwright HTML reports and traces; status checks; required checks versus optional checks; evidence retention.
- **Project connection:** Interpret a real or supplied workflow run and distinguish a failed test from environment setup, application startup, permission, or workflow configuration failures.
- **Learning outcome:** Locate the source of a CI failure and explain what evidence is sufficient to diagnose it.
- **Completion evidence:** A structured failure/evidence review identifying the failing stage, observed evidence, likely cause, and next safe diagnostic action.

**Stage 5.2 completion criteria:** The learner can explain the actual workflow's triggers and execution graph, environment setup, security boundaries, Playwright CI prerequisites, and result interpretation. The learner can make a reasoned recommendation about which CI checks are valuable without assuming that those checks have been implemented.

---

### Stage 5.3 — Code Quality & Build Pipeline

**Purpose:** Understand the distinct confidence provided by static analysis, type generation, type checking, tests, and production build validation.

**Prerequisites:** Stage 5.1 and the relevant CI concepts from Stage 5.2.

#### 5.3-L1 — Validation Strategy and Quality Gates

- **Core topics:** Dependency installation; linting; framework type generation; TypeScript type checking; unit, integration, and E2E tests; production build; quality gates; fast feedback versus deep validation.
- **Project connection:** Map the checks already known from the project and identify which questions each check can and cannot answer.
- **Learning outcome:** Explain why checks are complementary and why no single green check proves the entire application is correct.
- **Completion evidence:** A validation matrix mapping each check to its purpose, limitations, cost, and evidence.

#### 5.3-L2 — Next.js Type Generation and TypeScript Type Checking

- **Core topics:** Framework-generated route types; `next typegen`; TypeScript compiler checks; why type generation may need to run before `tsc`; generated files and configuration prerequisites.
- **Project connection:** Interpret the project's type-generation/type-check sequence using current project evidence. The Next.js CLI documents that `next typegen` generates route types without a full build; it also loads the Next.js configuration, so required configuration dependencies/environment must be available.
- **Learning outcome:** Explain what route type generation contributes and why it is not equivalent to a production build.
- **Completion evidence:** A correct explanation of the project's typegen/typecheck chain and what a successful result proves.

#### 5.3-L3 — Linting and Static Code Quality

- **Core topics:** Lint rules; framework versus standalone lint commands; rule severity; actionable findings; linting versus formatting versus type checking; maintenance of lint configuration.
- **Project connection:** Inspect which linter and scripts actually exist before describing them. For Next.js 16, do not assume linting is performed by `next build`; verify the current CLI behavior and the project's configured lint command.
- **Learning outcome:** Decide how linting fits into the validation pipeline and explain the findings it can detect that type checking cannot.
- **Completion evidence:** A concise linting-role assessment based on current documentation and repository scripts. No lint configuration changes are implied.

#### 5.3-L4 — Unit, Integration, and End-to-End Test Boundaries

- **Core topics:** Test scope and isolation; unit versus integration versus E2E; what belongs at each layer; deterministic test data; overlapping coverage; test speed and reliability.
- **Project connection:** Relate test levels to the Dashboard's React components, Next.js routes/data access, and Playwright browser flows. Reuse the completed Playwright stages rather than repeating their setup.
- **Learning outcome:** Choose an appropriate test level for a given risk and explain the trade-off.
- **Completion evidence:** A small test-boundary map identifying representative behaviors and the most suitable test level.

#### 5.3-L5 — Production Build Validation

- **Core topics:** What a production build validates; compile/prerender/build-time requirements; environment and configuration dependencies; build output; build failures; distinction between development-server success, type checks, E2E tests, and production build.
- **Project connection:** Review why the production build step was previously removed from the workflow checkpoint and what evidence/prerequisites would justify reconsidering it.
- **Learning outcome:** Explain when a production build adds meaningful confidence and what it still does not prove.
- **Completion evidence:** A build-validation decision brief with benefits, prerequisites, cost, risks, and recommendation. Restoring or adding a build step requires separate implementation approval.

#### 5.3-L6 — Pipeline Ordering, Parallelism, Caching, and Failure Review

- **Core topics:** Check ordering/dependencies; parallel jobs; cache value and invalidation; artifact use; execution time; flakiness; failure isolation; quality-gate placement.
- **Project connection:** Evaluate a proportionate check sequence for the existing project while retaining reproducibility and actionable logs.
- **Learning outcome:** Explain how to organize checks for useful feedback without adding unnecessary complexity or relying on cache for correctness.
- **Completion evidence:** A proposed pipeline map and a reasoned failure-diagnosis approach. No pipeline change is implied.

**Stage 5.3 completion criteria:** The learner can distinguish validation layers, explain the project's type-generation/type-check relationship, evaluate lint and build roles, choose suitable tests, and reason about check ordering, cost, and failure evidence.

---

### Stage 5.4 — Vercel CD & Preview Deployment

**Purpose:** Understand the path from an integrated code change to a deployed Preview or Production revision and determine whether the Preview environment is safe to verify.

**Prerequisites:** Stages 5.1–5.3; current read-only project/service evidence for any project-specific deployment claims.

#### 5.4-L1 — Continuous Delivery, Continuous Deployment, and Vercel Environments

- **Core topics:** Release readiness; human-controlled release versus automatic Production deployment; Local, Preview, and Production environments; deployment status versus application correctness.
- **Project connection:** Map GitHub Actions validation and Vercel deployment as separate systems with separate evidence.
- **Learning outcome:** Explain the distinction between CI validation, release readiness, and deployment to a target environment.
- **Completion evidence:** A delivery/deployment lifecycle map that identifies the validation and deployment boundaries.

#### 5.4-L2 — Git Branches, Pull Requests, and Deployment Mapping

- **Core topics:** Production branch; short-lived feature branches; PR-created Preview deployments; branch pushes; merge-to-Production flow; branch-to-environment mapping; configuration-dependent deployment behavior.
- **Project connection:** Use the approved short-lived Feature Branch + PR model targeting `master`. Treat `master` as the Production branch according to the recorded project decision, but re-inspect the current Vercel configuration before relying on the branch mapping operationally.
- **Learning outcome:** Predict the intended deployment type for a feature branch, PR, or Production-branch update and explain what must be verified.
- **Completion evidence:** A branch-to-environment diagram and a list of project settings/evidence that must be checked before an actual Preview workflow is used.

#### 5.4-L3 — Deployment Lifecycle, Identity, and URLs

- **Core topics:** Commit identity; deployment/build lifecycle; deployment ID; deployment status; unique deployment URL; branch alias versus commit-specific URL; promotion to the Production domain.
- **Project connection:** Learn to match a deployment to the exact commit/PR being reviewed. A successful deployment status is not proof of successful browser behavior.
- **Learning outcome:** Identify which revision was deployed and distinguish deployment completion from post-deployment verification.
- **Completion evidence:** An annotated deployment evidence record using a real read-only service result or a clearly labelled example.

#### 5.4-L4 — Environment Variables and Database Target Isolation

- **Core topics:** Environment-scoped variables; Preview versus Production configuration; build-time and runtime configuration; secret handling; database branch selection; test data isolation.
- **Project connection:** Verify whether Preview points to an isolated Neon branch before any database-backed test. Do not assume that a Vercel–Neon integration is enabled merely because generic vendor integration documentation describes one. A Preview label does not prove that its database target is safe.
- **Learning outcome:** Explain how environment configuration affects deployment behavior and identify the evidence needed to verify a non-production database target without exposing secrets.
- **Completion evidence:** A safe environment-target checklist with secret values omitted and unresolved targeting questions clearly identified.

#### 5.4-L5 — Deployment Protection and Preview Access

- **Core topics:** Vercel Authentication; deployment protection methods and scope; protected Preview URLs; CI/browser runner access; SSO/authentication gates; access-control trade-offs.
- **Project connection:** Account for the historically recorded Preview protection/SSO observation, but recheck current settings before an actual test. Never weaken or disable protection merely to make automation pass.
- **Learning outcome:** Explain how access protection affects human review and automated browser verification and identify secure ways to address access constraints.
- **Completion evidence:** A Preview access decision map describing the current evidence required and safe options if automation cannot access the deployment.

#### 5.4-L6 — Preview Verification and Release Readiness

- **Core topics:** PR review; Preview URL selection; commit match; application readiness; low-risk browser smoke tests; CI and deployment evidence; release decision.
- **Project connection:** Design a small, safe Preview review sequence using Playwright where justified. Keep Preview validation distinct from post-Production verification in Stage 5.6.
- **Learning outcome:** Explain what should be checked on Preview before merge/release and what a green deployment or green CI result still cannot prove.
- **Completion evidence:** A Preview verification checklist and release-readiness recommendation. No Preview or Production behavior is changed by producing this learning artifact.

**Stage 5.4 completion criteria:** The learner can explain Vercel's deployment environments, branch/deployment mapping, deployment identity, environment-variable/database separation, access protection, and the purpose and limits of Preview browser verification.

---

### Stage 5.5 — Cross-browser Testing

**Purpose:** Decide whether additional browser engines provide meaningful compatibility confidence for the Dashboard and how to control the associated runtime and maintenance cost.

**Prerequisites:** Completed Stage 5.1 and relevant CI/Playwright knowledge from Stage 5.2; Stage 5.4 deployment context is helpful but not a prerequisite for all browser concepts.

#### 5.5-L1 — Browser Engines and Compatibility Risk

- **Core topics:** Chromium, Firefox, and WebKit; browser-engine differences; browser support expectations; compatibility risk; why one browser passing is not proof that every browser behaves identically.
- **Project connection:** Start from the existing Chromium baseline. Identify the real user/support needs and application behaviors that could justify broader coverage.
- **Learning outcome:** Explain why cross-browser testing exists and identify realistic risks worth testing.
- **Completion evidence:** A browser-risk shortlist grounded in the application's audience and features.

#### 5.5-L2 — Playwright Projects and Browser Matrix

- **Core topics:** Playwright Test projects; browser/device configurations; selecting all versus specific projects; browser matrix; focused smoke coverage versus full-suite coverage.
- **Project connection:** Understand how Chromium, Firefox, and WebKit can be represented as logical Playwright projects without assuming that the project has already configured them.
- **Learning outcome:** Explain how Playwright projects organize the same tests across browser/device configurations and choose a proportionate matrix.
- **Completion evidence:** A proposed browser matrix with purpose and scope for each project. Configuration changes require separate approval.

#### 5.5-L3 — Browser Binaries, System Dependencies, and Version Alignment

- **Core topics:** Playwright/browser version pairing; browser installation; supported operating-system dependencies; CI installation; why updating Playwright may require reinstalling browser binaries.
- **Project connection:** Relate the installed Chromium baseline to the version-coupled browser artifacts. Do not install extra browsers or upgrade Playwright as part of a discussion-only lesson.
- **Learning outcome:** Explain why the Playwright package and browser binaries must be compatible and what CI prerequisites must be declared.
- **Completion evidence:** A browser/runtime prerequisites note based on the current installed version and official documentation when implementation is later considered.

#### 5.5-L4 — Parallel Testing, Workers, and Sharding

- **Core topics:** Workers; parallel tests; test isolation; shared-state contention; sharding across CI jobs; runtime and compute trade-offs; reliability versus throughput.
- **Project connection:** Use the small existing suite as the baseline and avoid increasing parallelism before test isolation and data safety are understood.
- **Learning outcome:** Explain the difference between worker parallelism and CI sharding and choose when either is justified.
- **Completion evidence:** A reasoned execution strategy that considers stability, runtime, resource limits, and shared test data.

#### 5.5-L5 — Cross-browser Failure Diagnosis and Matrix Decision

- **Core topics:** Engine-specific rendering/behavior; browser-only failures; flaky tests; environment versus application defects; trace/report comparison; test maintenance and coverage value.
- **Project connection:** Decide whether Firefox/WebKit coverage should be added, selectively used, or deferred. Support the decision with user need, risk, and cost rather than tool capability alone.
- **Learning outcome:** Interpret cross-browser failure evidence and make a proportionate browser-matrix recommendation.
- **Completion evidence:** A cross-browser decision record with selected browsers, coverage scope, expected confidence, runtime/maintenance cost, and unresolved risks.

**Stage 5.5 completion criteria:** The learner can explain the browser-engine rationale, Playwright project/matrix model, browser binary requirements, parallelism trade-offs, and evidence-based reasons to adopt or defer broader browser coverage.

---

### Stage 5.6 — Post-deployment Verification

**Purpose:** Establish whether the expected revision is deployed, reachable, and behaves correctly in its target environment, while protecting real users and Production data.

**Prerequisites:** Stages 5.1–5.4; Stage 5.5 informs browser selection but broader cross-browser implementation is not required.

#### 5.6-L1 — Deployment Identity and Readiness Evidence

- **Core topics:** Commit SHA; branch; environment; deployment ID; deployment status; target URL; expected revision; timing and freshness of deployment evidence.
- **Project connection:** Match the deployed revision to the intended release. Do not use an old READY deployment as proof that a newer commit has deployed.
- **Learning outcome:** Prove which revision and environment are being checked before interpreting browser results.
- **Completion evidence:** A deployment identity checklist with exact identifiers and evidence source.

#### 5.6-L2 — URL Reachability and Low-risk Smoke Checks

- **Core topics:** Production URL and Preview URL reachability; expected HTTP/application response; availability versus correctness; safe smoke test scope; authentication and access-protection responses.
- **Project connection:** Use low-risk checks that do not mutate real customer data. Distinguish an access/SSO challenge from an application crash or an unavailable deployment.
- **Learning outcome:** Explain what a URL/reachability check proves and what additional browser verification is needed.
- **Completion evidence:** A small smoke-check sequence and its expected evidence, without running unsafe production actions.

#### 5.6-L3 — Critical User-flow Browser Verification

- **Core topics:** Choosing critical paths; stable accessible locators; browser smoke checks; read-only verification; test identity/data constraints; coverage limits.
- **Project connection:** Select low-risk Dashboard routes and navigation behavior. Avoid creating, editing, deleting, or otherwise mutating real Production records.
- **Learning outcome:** Design a minimal post-deployment browser check that provides meaningful user-facing confidence with minimal risk.
- **Completion evidence:** A critical-flow checklist with expected UI state, safe test conditions, and explicit exclusions.

#### 5.6-L4 — Console, Network, and Server-log Diagnosis

- **Core topics:** Browser console errors; failed network requests; status codes; timing; server/runtime logs; deployment logs; client-side versus server-side symptoms; correlation by timestamp and request/trace evidence.
- **Project connection:** Diagnose a supplied or observed failure without assuming that a visible page load proves the API/data path is healthy.
- **Learning outcome:** Move from symptom to evidence and identify the most useful next diagnostic source.
- **Completion evidence:** A structured incident-style diagnosis separating observed facts, hypotheses, and unknowns.

#### 5.6-L5 — Rollback and Recovery Fundamentals

- **Core topics:** Release failure; rollback versus forward fix; platform deployment history; restored revision identity; side effects and database compatibility; post-rollback verification.
- **Project connection:** Learn Vercel's current rollback/redeployment model before relying on it. A rollback does not reverse database mutations automatically and does not replace root-cause diagnosis.
- **Learning outcome:** Explain when rollback may be appropriate, what it can and cannot restore, and how to verify the restored revision.
- **Completion evidence:** A rollback decision tree and recovery checklist based on current official platform documentation. No rollback action is authorized by this lesson.

#### 5.6-L6 — Verification Evidence and Release Closure

- **Core topics:** Evidence completeness; environment/revision identity; checks performed; pass/fail/blocked status; logs/reports; timestamps; privacy; record retention; follow-up action.
- **Project connection:** Use the Stage 5 Control Center and Execution & Verification Log for changing progress and dated evidence, while keeping this Roadmap stable.
- **Learning outcome:** Produce a clear post-deployment verification record and state precisely what has and has not been proven.
- **Completion evidence:** A verification record linking the intended revision, environment, checks, observed results, limitations, and recovery decision if relevant.

**Stage 5.6 completion criteria:** The learner can verify the deployed revision and target environment, design safe user-flow checks, interpret browser/network/log evidence, explain recovery options, and produce an evidence-backed closure record.

---

## 5. Dependencies and progression rules

### 5.1 Intended module order

```text
Stage 5.1 — Delivery and CI/CD foundations
        |
        v
Stage 5.2 — GitHub Actions workflow orchestration
        |
        v
Stage 5.3 — Quality, tests, and build validation
        |
        v
Stage 5.4 — Vercel deployment and Preview
        |
        +------------------+
        |                  |
        v                  v
Stage 5.5 — Cross-browser strategy
        |                  |
        +--------+---------+
                 v
Stage 5.6 — Post-deployment verification and recovery
```

The normal teaching order is 5.1 → 5.2 → 5.3 → 5.4 → 5.5 → 5.6. Stage 5.5 may be discussed after its prerequisites where it helps the learner reason about a browser matrix, but the canonical progression should not be silently reordered. Stage 5.6 draws on deployment, Playwright, browser, and evidence concepts from the preceding modules.

### 5.2 Prerequisite and hold handling

- The Stage 5.1 lessons listed above are recorded as completed in the Stage 5 Control Center.
- At the time this Roadmap was created (2026-11-18), the Stage 5 Control Center records Stage 5.2 as on hold until the Project Owner explicitly requests its start. The live hold/start state must always be read from Notion, not inferred from this dated note.
- An explicit start request (for example, `@START 5.2` or the registered `@START STAGE 5.2`) is required before teaching a stage that is currently on hold.
- If a prerequisite is missing, explain the gap and prepare only the bounded prerequisite lesson needed. Do not silently skip the dependency or declare the stage started.
- Completed lessons are not repeated unless the learner requests review or evidence identifies a material learning gap.

---

## 6. Standard lesson format and teaching rules

Every lesson follows the approved teaching sequence in `TEACHING_STYLE_AND_LEARNING_FLOW.md`:

1. **Goal** — what the lesson should enable the learner to do.
2. **Why** — why the concept matters in the current Dashboard / Playwright project.
3. **Implementation** — explain the concept, architecture, data flow, reasoning, or proposed design. In a discussion-only lesson, this is explanation, not permission to edit files.
4. **Action** — provide one manageable user action at a time, with exact commands or locations only when necessary.
5. **Verification** — state what observable output or evidence would demonstrate the outcome.
6. **Review** — interpret the learner's result, mistakes, trade-offs, and evidence limitations.
7. **Next step** — proceed only after the current outcome is understood and sufficiently verified.

Teaching requirements:

- Explain in natural Burmese; preserve English technical terms, product names, command syntax, paths, and identifiers.
- Emphasize concepts, architecture, data flow, reasoning, debugging, trade-offs, and learner independence.
- Use the existing Next.js Dashboard and Playwright setup as the primary examples.
- Give one bounded action at a time; do not overwhelm the learner with unrelated tasks.
- Distinguish user-supplied evidence, independently inspected evidence, historical facts, assumptions, and unknowns.
- Never claim that local commands, tests, builds, deployments, or configuration changes occurred without direct evidence.

---

## 7. Learning outputs and completion evidence

Each lesson should produce an appropriate learning output. Not every lesson requires code or a file change.

| Stage | Expected learning outputs |
|---|---|
| 5.1 | Delivery lifecycle explanation; Git/PR flow explanation; GitHub Actions execution model |
| 5.2 | Annotated workflow map; trigger scenarios; job dependency map; CI environment prerequisites; workflow security checklist; Playwright-in-CI proposal; failure/evidence review |
| 5.3 | Validation matrix; typegen/typecheck explanation; lint role assessment; test-boundary map; build-validation decision brief; proposed pipeline/failure map |
| 5.4 | Deployment lifecycle map; branch-to-environment map; deployment evidence record; Preview/Production environment safety checklist; access-protection decision map; Preview verification checklist |
| 5.5 | Browser risk shortlist; Playwright browser matrix proposal; runtime prerequisite note; parallelism decision; cross-browser decision record |
| 5.6 | Deployment identity checklist; low-risk smoke sequence; critical-flow checklist; evidence-based diagnosis; rollback decision tree; verification closure record |

### 7.1 Lesson completion

A lesson is complete only when:

- Its stated learning outcome has been addressed.
- The learner has demonstrated the required understanding through an explanation, decision, exercise, or supplied evidence appropriate to the lesson.
- The review has identified any remaining limitation or unknown.
- The next step is clear and the status is recorded in Notion.

Do not mark a lesson complete solely because the assistant explained it or supplied a plan. Do not treat a successful command as proof of learning unless the learner can interpret what it proves.

### 7.2 Stage completion

A stage is complete when all required lessons and stage-level completion criteria are met, outstanding learning blockers are resolved or explicitly accepted, and the Stage 5 Control Center records the result with its evidence source.

Stage completion means **learning completion**, not implementation completion. A stage may be fully learned while some or all suggested implementation options are deferred.

---

## 8. Learning versus implementation boundary

Use the following separate lifecycle whenever a project change is considered:

```text
Learning / Discussion
        |
        v
Project inspection and reasoning
        |
        v
Change proposal
        |
        v
Exact user approval
        |
        v
Small, approved implementation
        |
        v
Verification and review
        |
        v
Notion evidence record
```

Rules:

- Approval to study a stage or lesson authorizes learning and discussion only.
- A learning output or implementation proposal is not an implementation approval.
- Before a meaningful change, explain the exact scope, reason, impact, risks, verification, rollback, and required permissions.
- Obtain separate, explicit approval for each material change. One approval does not authorize adjacent or follow-on changes.
- The learner owns local file edits, terminal commands, tests, commits, pushes, pull requests, merges, branch cleanup, and Project Sources uploads.
- Do not modify GitHub Actions workflows, CI permissions, dependencies, Playwright configuration/browser projects, Vercel settings, domains, environment variables, deployment protection, or application code without separate specific approval.
- Do not create, reset, migrate, seed, or write database data without explicit approval.
- Never run mutating E2E tests against Neon Production `main`. Verify the isolated target before any database-backed test; never expose credentials, tokens, or connection strings.
- A roadmap item may result in a documented decision to defer or not implement the capability. That is a valid learning outcome.

---

## 9. Curriculum alignment and change control

This section prevents silent scope drift between the approved curriculum and future teaching sessions.

### 9.1 Lesson identification

- Every core lesson must use its stable ID: `5.1-L1` through the relevant module/lesson ID.
- A task command should reference the exact Stage or Lesson ID where applicable.
- A lesson may be divided into multiple smaller interactions, but these remain part of the same lesson and must preserve its approved outcome.
- Supporting discussion may be added when necessary for understanding. Label it **Supporting Topic** and explain which approved lesson it supports. It does not become a new core lesson by default.

### 9.2 No silent curriculum drift

The assistant must not:

- Replace a planned lesson with a different topic without telling the learner.
- Skip a prerequisite or reorder modules for convenience.
- Expand a bounded lesson into an unrelated DevOps, infrastructure, security, or application-architecture project.
- Convert a suggested tool feature into a requirement to implement it.
- Treat an external research report, a side discussion, or an incidental debugging detour as an approved curriculum revision.

When an adjacent concept is materially necessary, explain why it is needed, label it as supporting material, and return to the canonical lesson sequence.

### 9.3 Curriculum revision procedure

If a lesson needs to be added, removed, renamed, split, merged, reordered, or materially re-scoped:

1. Identify the exact affected Stage/Lesson IDs.
2. Explain the reason and the learning gap or new requirement.
3. Describe the effect on prerequisites, completed work, learning outcomes, and later lessons.
4. Identify whether the change is a correction, a supporting topic, or a true curriculum revision.
5. Propose the exact revised outline and version impact.
6. Obtain the Project Owner's explicit approval before changing this Roadmap.
7. Update this source and record the decision in Notion. Preserve the previous revision's rationale and avoid silently overwriting completed learning history.

### 9.4 Alignment check at session start

At the beginning of a Stage session:

- Read the latest Stage 5 Control Center and its authoritative active handoff.
- Perform the full read-only `@AUDIT NOTION` required by the registered `@START` command.
- Confirm the requested Stage/Lesson ID exists in this Roadmap.
- Confirm the current Notion status permits the stage to start.
- Confirm the lesson's prerequisites and previous checkpoint.
- Prepare the lesson using the approved Teaching Style source.
- Stop and reconcile any conflict before teaching a different scope.

The full audit requirement is not reduced to a lightweight context check.

---

## 10. Progress records and task-command integration

The Stage 5 Control Center remains the canonical place for live progress. Use the relevant existing Notion sections and supporting records; do not create a new progress page for each lesson.

The registered composite commands align with this curriculum as follows:

| Command | Curriculum use |
|---|---|
| `@START <STAGE_ID>` | Full read-only Notion audit, verify current hold/status and prerequisites, resume the specified Stage, and prepare its first Lesson |
| `@MIDDLE <LESSON_ID>` | Continue the named lesson, provide the next bounded user action, review supplied evidence, and debug only when needed |
| `@END STEP <LESSON_ID>` | Record lesson outcome, learner action, verification/evidence, decisions, open issues, and next lesson in existing canonical Notion records |
| `@END CHAT` | Replace the existing Active Handoff in Section 7 of the Stage 5 Control Center in Notion only; do not reproduce the handoff body in Chat |

Individual controls remain available when specifically needed: `@START STAGE`, `@PREPARE STEP`, `@INSPECT REMOTE`, `@REVIEW EVIDENCE`, `@DEBUG`, `@PROPOSE CHANGE`, `@APPROVE CHANGE`, `@UPDATE NOTION`, and `@HANDOFF`.

Task commands orchestrate the workflow; they do not redefine the curriculum or bypass any approval, evidence, safety, or ownership boundary.

---

## 11. Project-specific principles and constraints

- The existing Next.js Dashboard course remains the primary application and learning environment.
- Playwright E2E is a practical verification side quest; it must not displace the main React + TypeScript + Next.js learning objectives.
- Use the current repository contents and current remote service state when a lesson depends on project-specific behavior. Historical checkpoints are not current proof.
- Git's role is version control; GitHub's role is repository collaboration and workflow events; GitHub Actions runs automation; Vercel handles deployments; Neon hosts the database; Playwright verifies browser behavior.
- A successful dependency install, lint, type check, build, CI workflow, deployment, or E2E run proves only the scope of that check.
- A PR and branch workflow do not imply branch protection is enabled. Inspect the current protection settings before making claims about enforced checks.
- Preview does not automatically mean database-safe. Confirm environment variable and database targeting before database-backed tests.
- Keep test scope proportional to confidence gained, execution time, cost, risk, and maintenance.
- Prefer small, understandable, reversible changes when implementation is approved.

---

## 12. Fact-check and source register

**Fact-check date:** 2026-11-18. The following official documentation was checked to validate current product concepts used in this Roadmap. Documentation can change; recheck the relevant page/version before using version-specific syntax, product settings, or implementation instructions.

### 12.1 Official documentation checked

| ID | Source | URL | Used to fact-check |
|---|---|---|---|
| DOC-01 | GitHub Docs — Workflow syntax for GitHub Actions | https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax | Workflow is YAML-defined; event triggers; jobs; runner selection; steps; job dependencies; permissions; concurrency; matrix configuration |
| DOC-02 | GitHub Docs — Secure use reference | https://docs.github.com/en/actions/reference/security/secure-use | Least privilege, `GITHUB_TOKEN` permissions, secrets handling, and secure workflow practices |
| DOC-03 | GitHub Docs — Securely using `pull_request_target` | https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target | Trust differences between `pull_request` and `pull_request_target`, fork PR behavior, token permissions, and secret exposure risk |
| DOC-04 | Next.js Docs — `next` CLI | https://nextjs.org/docs/app/api-reference/cli/next | `next build` production build; `next typegen` generates route types without a full build; type generation/configuration prerequisites; Next.js 16 lint behavior |
| DOC-05 | Playwright Docs — Continuous Integration | https://playwright.dev/docs/ci | CI setup needs browser binaries/dependencies; test execution; CI workers recommendation; sharding and report artifacts |
| DOC-06 | Playwright Docs — Projects | https://playwright.dev/docs/test-projects | Projects group tests under a configuration and can run tests across Chromium, Firefox, WebKit, and device configurations |
| DOC-07 | Playwright Docs — Browsers | https://playwright.dev/docs/browsers | Playwright versions use specific browser binaries; install/update requirements and system dependencies |
| DOC-08 | Vercel Docs — Environments | https://vercel.com/docs/deployments/environments | Local, Preview, and Production environments; Preview purpose; branch/PR deployment behavior; environment-specific variables |
| DOC-09 | Vercel Docs — Deploying Git Repositories | https://vercel.com/docs/git | Automatic deployments from connected Git branches/PRs, production-branch mapping, and Preview deployment concepts |
| DOC-10 | Vercel Docs — Deployment Protection | https://vercel.com/docs/deployment-protection | Preview/Production access protection methods and protection scopes |
| DOC-11 | Vercel Docs — Environment Variables | https://vercel.com/docs/environment-variables | Environment-scoped variables and when changes apply to deployments |

### 12.2 Important fact-check qualifications

- **GitHub Actions execution:** GitHub documents a workflow as a YAML-defined automated process made up of jobs. Jobs run in parallel by default unless dependencies such as `needs` define an order. Always inspect the repository's actual workflow before applying the conceptual model to its current graph. [DOC-01]
- **Workflow security:** Least privilege and careful treatment of untrusted pull-request code are required. Fork behavior and `pull_request_target` are security-sensitive; do not copy a privileged trigger pattern without understanding the trust boundary. [DOC-02] [DOC-03]
- **Next.js type generation:** The current CLI documentation describes `next typegen` as generating route types without performing a full build. The command loads the Next.js config, so configuration dependencies and any required environment variables must be available. The same documentation notes lint is removed from `next build` in Next.js 16; therefore, do not assume a successful build includes lint validation. [DOC-04]
- **Playwright CI:** The official CI guidance recommends one worker in CI as a stability/reproducibility default and discusses sharding for wider parallelism. This is a recommendation, not a universal requirement; choose based on test isolation and available resources. [DOC-05]
- **Playwright browser versions:** Playwright requires browser binaries compatible with its package version. Updating Playwright may require reinstalling browsers. Do not treat the browser binary version as independent of the Playwright package. [DOC-07]
- **Vercel environments:** Vercel documents Local, Preview, and Production environments and supports environment-specific variables. Branch/PR deployment behavior depends on the configured Production Branch and project settings; verify this project's settings before relying on generic defaults. [DOC-08] [DOC-09] [DOC-11]
- **Deployment protection:** Access controls and protection scope can affect whether a human reviewer or automated browser runner can reach a deployment. Do not disable protection as an unexamined workaround. [DOC-10]
- **Project state versus product behavior:** These official docs validate the product concepts above; they do not prove the current contents of this repository's workflow, current Vercel settings, Neon integration state, environment variables, or deployment status. Use current read-only project evidence for those claims.

### 12.3 Source-material alignment

This Roadmap was built by reconciling:

- The user-provided `Stage 5 — Complete Learning Roadmap.md` as the initial curriculum outline.
- `PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md` revision 1.1.
- `TEACHING_STYLE_AND_LEARNING_FLOW.md`.
- `CI_CD_KNOWLEDGE_BASE.md` revision 1.1.
- `PROJECT_TECHNICAL_CONTEXT_AND_GUARDRAILS.md` revision 1.1.
- `RESEARCH_AND_REFERENCE_POLICY.md`.
- The Stage 5 Control Center's current learning checkpoint and active handoff, fetched on 2026-11-18.

The original six-module scope has been retained. Lesson IDs and lesson-level sequences have been expanded to make the curriculum executable and auditable; this does not represent an authorization to implement the topics.

---

## 13. Revision history

| Revision | Date | Change |
|---|---|---|
| 1.0 | 2026-11-18 | Created the dedicated canonical Stage 5 curriculum; retained the original six modules; reconciled the completed Stage 5.1 lessons and current Stage 5.2 hold instruction; added stable Lesson IDs, lesson-level outcomes, prerequisites, completion criteria, curriculum change control, task-command alignment, and official fact-check references. |

