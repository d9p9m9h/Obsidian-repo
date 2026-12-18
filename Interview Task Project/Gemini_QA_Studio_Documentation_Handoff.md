# Burmese Translation QA Studio — Gemini Handoff Pack

**Purpose:** Give Google AI Studio / Gemini the current project context needed to update `README.md` and prepare (but not yet apply) project-specific `AGENTS.md` instructions.

**Prepared from:** Live Notion pages read on 2026-12-18 and a read-only inspection of the GitHub repository at the commit listed below.

**Important:** This handoff is a context snapshot, not a replacement for the live Notion source of truth. Google AI Studio cannot read the Notion workspace directly. Depar must provide current repository files as attachments or otherwise make their contents available to Gemini.

---

## 1. Current Task for Gemini

Work on documentation only for:

- Repository: <https://github.com/d9p9m9h/qa-studio>
- `README.md`
- Existing Next.js-generated `AGENTS.md`

### Allowed work

1. Read this entire handoff.
2. Read the current repository files supplied by Depar, especially `README.md`, `AGENTS.md`, and `package.json`.
3. Prepare an updated, project-specific `README.md` that accurately describes the current project and current repository state.
4. Review the existing `AGENTS.md` and prepare a separate proposed project-specific section or a proposed complete merged version for later review.
5. Explain every proposed change and identify decisions still requiring Depar's approval.

### Not allowed

- Do not implement application features.
- Do not edit `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, or any application source files.
- Do not change `next.config.ts`, `tsconfig.json`, ESLint configuration, package dependencies, lockfiles, or workspace configuration.
- Do not install/update packages.
- Do not introduce or configure a test runner.
- Do not run `pnpm install`, `pnpm dev`, `pnpm lint`, `pnpm build`, tests, or any verification commands.
- Do not commit, push, merge, create branches, or change Git history.
- Do not write to Notion. Prompts and handoffs stay in chat; durable Notion changes require Depar's prior approval.
- Do not invent decisions or convert proposals into confirmed requirements.

Depar will request verification and code review from ChatGPT after individual implementation tasks. Do not run verification proactively.

---

## 2. Source of Truth and Notion Pages Read

The project hub is:

<https://app.notion.com/p/4399788319848193b62ced0bcc588506>

The following live pages were read to prepare this handoff:

1. **Intern Interview Evaluation — Shared AI Knowledge Hub** — Project Snapshot, Confirmed Decisions, product summary, collaboration roles, guardrails, unresolved questions.
   <https://app.notion.com/p/4399788319848193b62ced0bcc588506>
2. **Decision Log & Open Questions** — status definitions, confirmed workflow, package manager decision, unresolved items, verification needs.
   <https://app.notion.com/p/439978831984812ea898fb9f612cbd6e>
3. **Project Charter & Requirements** — product definition, intended user journey, scope, six approved plan improvements, proposed architecture and acceptance criteria.
   <https://app.notion.com/p/4399788319848149b06ee7950b4235e0>
4. **ChatGPT Review, Testing & Interview Preparation** — reviewer responsibility, code teaching protocol, review checklist and interview preparation needs.
   <https://app.notion.com/p/4399788319848107a3dcd5d71782206f>
5. **OpenCode Workflow & Tooling** — pnpm-only rule, project sequence, AGENTS.md approval gate, Plan Mode / Build Mode workflow and safety boundaries.
   <https://app.notion.com/p/43997883198481f288eafebd09caea3f>
6. **Technical Guardrails & Architecture** — framework principles, proposed architecture, persistence boundary and technical constraints.
   <https://app.notion.com/p/43997883198481778ba8e445d2801768>
7. **AI Roles & Handoff Protocol** — responsibility matrix, approval rules and handoff format.
   <https://app.notion.com/p/43997883198481c78526da1e7ceb4499>

### Source hierarchy

- Depar is the Product Owner and final decision-maker.
- The live Notion hub is the shared source of truth when an assistant can access it.
- This `.md` file is a context export for an assistant without Notion access. It may become stale; do not claim to have checked Notion directly.
- Repository facts must be checked against the actual files supplied for the current task. The GitHub snapshot below is a dated observation, not proof that the repository has not changed since.

### Status vocabulary

Keep these statuses separate:

- **Confirmed:** explicitly decided by Depar or imposed by the interview brief.
- **Proposed:** suggested in a plan or by an assistant, not approved as the final implementation plan.
- **Open:** not decided yet.
- **Needs verification:** requires current repository evidence, official documentation or an actual observed run.
- **Rejected / parked:** not part of current active scope. A parked idea is not automatically permanently rejected.

Never silently resolve a conflict. Present choices and trade-offs to Depar.

---

## 3. Project Identity and Purpose

### Selected project

**Burmese Translation QA Studio** — a focused web application intended to help translators and reviewers check Burmese Markdown translations without needing to run the existing CLI themselves.

### Problem and intended outcome

AI-produced Burmese translations can contain structural breakage, glossary mistakes, Burmese text issues, or unwanted output artifacts. The selected concept is a web interface where a user provides Source Markdown and Translated Markdown, requests validation, and reviews categorized errors and warnings.

### Product shape from the plan

The proposed product is a single-page application with this intended flow:

1. Choose Paste or Upload, or load a demo sample.
2. Provide Source Markdown and Translated Markdown.
3. Click Validate.
4. Read summary cards (Errors, Warnings, Checks, Burmese ratio).
5. Review the issue list (code, message, level, and line where applicable).
6. Download a JSON report or Reset.

This describes the proposed product flow. Do not claim these features exist in the current repository; they are not implemented in the inspected starter scaffold.

### First implementation module

**Markdown Structure Parity Checker** is the first implementation module within Burmese Translation QA Studio. It is not a separate replacement project.

Only work on one bounded feature at a time. Other validation groups are not to be implemented in parallel. Review the first module before deciding the next module's detailed scope.

---

## 4. Confirmed Decisions

The following are confirmed by Depar as of 2026-12-18:

### Interview and development

- This is an intern interview practical assignment.
- A focused solution to one real-world problem is sufficient; a complete commercial product is not required.
- AI-assisted development is allowed/expected; the interviewer recommended OpenCode.
- Depar must understand and be able to explain the code, features, data flow and technical decisions.
- Deployment is not required at the current stage.
- Follow-up discussion is scheduled for **2026-12-24**.

### Technology and package management

- React
- TypeScript
- Next.js
- Tailwind CSS
- **pnpm only**
- Do not use npm, Yarn or Bun.
- Preserve `pnpm-lock.yaml` and keep it in Git.
- Use package scripts that actually exist in `package.json`; do not assume a `test` script exists.

### Product boundaries

- Active project: Burmese Translation QA Studio.
- The Course Chapter Translation Tool is paused/parked, not active scope.
- Tech Section validation is explicitly excluded from this app.
- The existing CLI must remain unchanged.
- New features are not to be added to the MVP without Depar's approval.
- The current concept excludes database and authentication.
- The plan describes no persistence, no UI kit and no state library; implementation details remain subject to approval.
- Depar will personally provide the desired UI design direction. Gemini must not invent or finalize the UI design.

### Approved plan improvements (but not final plan approval)

Depar approved these six improvements to the proposed plan:

1. Group checks into four categories; each check is a small function returning `Issue[]`, with the proposed shape `Issue = { code, level, category, message, line? }`.
2. Validate API request input: both fields must be strings, enforce a size cap, and return HTTP 400 for invalid input. Route Handler/body size details still need verification against the actual Next.js version/docs.
3. Replace `unist-util-visit` with a small recursive AST walker to avoid one dependency.
4. Unit-test the pure `validate()` function using `_demo` fixtures. The test runner is still open.
5. Keep the TypeScript glossary constant synchronized with `config/glossary.yml`, using a code comment and a test because the copied data can drift.
6. Handle edge cases: empty input, Source identical to Translation, very large input, and non-`.md` uploads.

These six improvements do **not** mean the entire implementation plan is approved.

---

## 5. Proposals and Open Decisions — Do Not Treat as Confirmed

### Full implementation plan is not yet approved

The concrete implementation plan must be approved by Depar before:

- creating/finalizing project-specific `AGENTS.md` instructions;
- using OpenCode Build Mode for application implementation;
- starting feature coding.

### Proposed architecture from the plan

The plan currently proposes, but Depar has not yet approved as the final implementation architecture:

- Next.js App Router.
- UI in `app/page.tsx`.
- POST Route Handler at `app/api/validate/route.ts`.
- Pure validation logic in `lib/validate.ts`, without `fs` or `path`.
- Markdown AST parsing using `unified`, `remark-parse`, and `remark-gfm` (these are described as already used by the separate CLI; do not assume they are already installed in this repository's `package.json`).
- A small recursive walker instead of `unist-util-visit` (this replacement itself is a confirmed plan improvement).
- Browser `FileReader` for file upload and `Blob` for JSON report download.
- No database, authentication, UI kit or state library.
- The root CLI pipeline remains unchanged.
- `validate.ts` would be ported from the CLI's `scripts/validate/validate.ts`; Depar must be able to explain which code is reused and which is new.

**Router nuance:** the current repository contains an `app/` directory because the starter scaffold was created with that structure. The Notion Technical Guardrails and Decision Log still mark the final QA Studio router/architecture choice as pending plan approval. Do not present App Router as a newly approved architectural decision merely because the starter contains `app/` files.

### Other open decisions

- Explicit approval of the complete implementation plan, including structure, routing and dependency choices.
- Final one-sentence problem statement and target-user wording for the presentation.
- Final UI design (to be supplied by Depar).
- OpenCode provider/model configuration.
- Test runner and exact test commands.
- Demo format and final acceptance criteria.
- Whether Gemini / Google AI Studio has an ongoing role in QA Studio. This specific documentation assignment is delegated now; it does not decide a permanent project role.

### Acceptance criteria remain proposed / need recomputation

The plan currently suggests:

- `_demo/01-good` should produce 0 errors.
- `_demo/02-bad` was described as 9 errors matching the CLI, but this must be recomputed after Tech Section checks are excluded. The existing CLI may still run excluded checks, so parity applies only to common checks.
- Paste and Upload should work.
- `pnpm build` should complete without errors.
- The app should be usable on mobile and desktop.

Do not present the error count or any acceptance result as verified.

---

## 6. Implementation Order and Learning Workflow

The confirmed sequence is:

1. Project foundation and Git/GitHub setup.
2. UI design and UI development. Depar provides the design direction.
3. Complete and approve the implementation plan before Build Mode or application coding.
4. Prepare project-specific `AGENTS.md` after that approval; Depar reviews it.
5. Implement the UI before beginning validation-feature implementation.
6. Implement the Markdown Structure Parity Checker as the first module.
7. Review the module before deciding the next module.
8. Testing, review and interview preparation.

### Teaching workflow

Use this exact sequence when teaching Depar:

**Goal → Why → Implementation → Action → Verification → Review → Explain-back → Next step.**

Explain naturally in Burmese. Preserve English technical terms, APIs, identifiers, paths, commands and code names. Depar must be able to explain the implementation to an interviewer. Avoid unnecessary abstractions and dependencies.

For this current documentation task, no test/build/runtime verification should be run. Depar will request verification from ChatGPT after implementation tasks.

---

## 7. AI Responsibilities and Collaboration Rules

### Depar

- Product Owner and final decision-maker.
- Owns project scope and all product/architecture approvals.
- Performs local terminal and Git operations unless explicitly delegated.
- Must understand and explain the code.

### ChatGPT

- Primary code review and testing support when repository access is actually available.
- Teaches Depar the actual code, features and data flow.
- Prepares likely senior-developer interview questions and practice.
- Must distinguish observed evidence from assumptions.

### Claude

- Assigned owner of project plan, technical architecture and app structure.
- Provides framework best-practice guidance and OpenCode instructions.
- Prepares project-specific `AGENTS.md` when the plan is approved.
- Performs final technical/code audit after ChatGPT's primary review.
- Claude is currently unavailable due to usage limits; do not claim it reviewed this current documentation task.

### Google AI Studio / Gemini

- Notion documentation says its established role is chapter translation and translated-chapter content audit for the paused Course Chapter Translation Tool, in two separate sessions. Its ongoing QA Studio role remains open.
- Depar is now delegating this bounded documentation task to Gemini because Claude has reached its usage limit.
- This task-level delegation does not change the permanent AI responsibility matrix.
- Gemini must work only from the context and repository files Depar supplies. It must not claim Notion access.

### Shared rules

- An AI recommendation is not a decision until Depar confirms it.
- Do not silently resolve conflicting advice.
- Do not claim repository inspection, tests, builds, deployment or access checks without direct evidence.
- Do not request or store API keys, passwords, tokens or secrets.
- Keep Notion minimal: durable confirmed decisions and important findings only. Do not store prompts, conversation history or handoffs.

---

## 8. Repository Snapshot — Read-Only Inspection

Repository: <https://github.com/d9p9m9h/qa-studio>

Observed default branch: `main`

Observed commit:

- SHA: `10fa26d7dede01ecd1286ed7833d55ba39e3063c`
- Message: `Initial commit from Create Next App`
- Commit timestamp: `2026-12-18T08:00:20Z`

The repository is public. The remote tree was read with GitHub tools and the relevant UTF-8 files were fetched. No repository files were changed during that inspection.

### Observed repository tree

```text
qa-studio/
├── .gitignore
├── AGENTS.md
├── README.md
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
└── tsconfig.json
```

### Observed `package.json`

```json
{
  "name": "qa-studio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "4.3.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.3",
    "tailwindcss": "4.3.3",
    "typescript": "^5"
  },
  "packageManager": "pnpm@12.28.0"
}
```

### Important repository observations

- The repository is an initial Create Next App scaffold, not an implemented QA Studio application.
- `app/page.tsx` still renders the stock Next.js starter page with starter links/logos.
- `app/layout.tsx` still has generic metadata (`Create Next App` / `Generated by create next app`) and `lang="en"`.
- `README.md` is the generic Create Next App README. Its install/run section lists npm, Yarn, pnpm and Bun, which conflicts with the confirmed pnpm-only decision.
- `AGENTS.md` exists because the scaffold generated it. It contains Next.js-managed blocks. Depar confirms `README.md` and `AGENTS.md` were automatically included when the project was created; they were not intentionally written as project-specific documentation.
- `pnpm-lock.yaml` exists.
- `pnpm-workspace.yaml` currently contains build-script allow/deny configuration for `sharp` and `unrs-resolver`; do not change it.
- `next.config.ts` currently contains `experimental.agentFeedback: true`, `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack CSS loader configuration. Do not change it for this docs task.
- The observed `package.json` has no `test` script and no test runner visible among its direct dependencies.
- No validation API route, QA validation logic or test fixtures were present in the observed tree.
- Only the `main` branch and one initial commit were observed at inspection time.

### Source links

- `README.md`: <https://github.com/d9p9m9h/qa-studio/blob/main/README.md>
- `AGENTS.md`: <https://github.com/d9p9m9h/qa-studio/blob/main/AGENTS.md>
- `package.json`: <https://github.com/d9p9m9h/qa-studio/blob/main/package.json>
- `app/page.tsx`: <https://github.com/d9p9m9h/qa-studio/blob/main/app/page.tsx>
- `app/layout.tsx`: <https://github.com/d9p9m9h/qa-studio/blob/main/app/layout.tsx>
- `next.config.ts`: <https://github.com/d9p9m9h/qa-studio/blob/main/next.config.ts>

This snapshot must be rechecked against the attachments before editing. Do not assume `main` has not changed.

---

## 9. Special Handling for `README.md`

Prepare an updated README that is useful but honest about the project being at the setup/scaffold stage.

Suggested sections:

1. Project name: Burmese Translation QA Studio (you may retain repository package name `qa-studio`; do not silently decide product branding beyond the selected project name).
2. Brief purpose and problem statement.
3. Intended users.
4. Current development status — explicitly say this is an early scaffold/setup stage; UI and validation functionality are not yet implemented, unless the supplied current files prove otherwise.
5. Confirmed stack and package manager.
6. Prerequisites — only list version requirements supported by the repository or clearly label them as requirements to confirm. `packageManager` currently pins pnpm 12.28.0.
7. Install and run instructions using pnpm only. Use commands consistent with actual `package.json` scripts, for example:

   ```bash
   pnpm install
   pnpm dev
   ```

8. Available scripts copied from the actual `package.json`:

   - `pnpm dev`
   - `pnpm build`
   - `pnpm start`
   - `pnpm lint`

   Do not invent `pnpm test` or claim tests exist.

9. Planned product direction, explicitly labeled Proposed / Planned / not implemented:
   - Source and Translated Markdown input.
   - First module: Markdown Structure Parity Checker.
   - Later planned validation groups (Structure, Glossary, Burmese text, Output hygiene) only as broad roadmap context; do not imply parallel implementation or approval of detailed architecture.
10. Confirmed exclusions and constraints:
    - Tech Section validation excluded.
    - Existing CLI remains unchanged.
    - No new features without Depar approval.
    - UI design comes from Depar.
    - pnpm only.
11. Current limitations and verification status:
    - No validation feature or test runner is present in the observed scaffold.
    - Do not say build/lint/tests were run or passed.
12. Keep deployment instructions out of scope because deployment is not required at this stage.

Do not include generic npm/Yarn/Bun instructions. Do not add badges or claims about CI, coverage, production readiness or deployment unless verified by supplied evidence.

---

## 10. Special Handling for `AGENTS.md`

### Existing file is managed by Next.js

The existing root `AGENTS.md` contains generated Next.js-managed sections with markers:

- `BEGIN:nextjs-agent-rules` / `END:nextjs-agent-rules`
- `BEGIN:nextjs-agent-upgrade` / `END:nextjs-agent-upgrade`
- `BEGIN:nextjs-agent-feedback` / `END:nextjs-agent-feedback`

These blocks contain Next.js-specific instructions, including version-specific documentation guidance and generated feedback behavior. Do not delete, rewrite, relocate or replace these blocks.

The feedback block also mentions an `npx --no-install ...` reporting command. Do not change Next.js-managed content as part of this task. The confirmed project package-management convention for project-authored commands remains pnpm-only. If a genuine conflict needs resolution later, surface it to Depar rather than editing a managed block silently.

### Approval gate

The final implementation plan is currently **not approved** in Notion. Therefore:

- Do **not** modify the actual `AGENTS.md` file now.
- Do **not** generate and apply a final project-specific instruction file as though the architecture were approved.
- Prepare a clearly labeled **proposed project-specific section** separately, for Depar to review after implementation-plan approval.
- Identify the existing Next.js managed blocks that must be preserved exactly.

The proposal may include stable, already-confirmed rules only:

- Project identity: Burmese Translation QA Studio.
- First module: Markdown Structure Parity Checker.
- Product Owner and approval authority: Depar.
- Confirmed framework stack: React, TypeScript, Next.js, Tailwind CSS.
- pnpm-only package management; preserve `pnpm-lock.yaml`; no npm/Yarn/Bun.
- Do not add dependencies without concrete need, rationale and approval.
- Prefer idiomatic framework-native capabilities.
- Keep TypeScript strict and code explainable.
- UI design direction comes from Depar; do not invent the design.
- Keep existing CLI unchanged and exclude Tech Section validation.
- No secrets in prompts, source control or documentation.
- No destructive commands, dependency changes or Git history changes without explicit approval.
- Explain non-obvious code and distinguish confirmed decisions from proposals.

Do not hard-code unapproved architecture, routing, API, test-runner or detailed command requirements into the final AGENTS instructions. Where a command depends on future configuration, say to inspect the actual `package.json` scripts first.

---

## 11. Expected Response from Gemini

Return all of the following in a reviewable response:

1. **Context acknowledgment:** state that this handoff was read. Do not claim to have read Notion directly.
2. **Repository evidence:** list the exact files actually inspected and the current commit/branch if available from supplied evidence. Identify any difference from this snapshot.
3. **Updated `README.md`:** provide the complete Markdown file, ready for Depar to review. If editing a connected workspace is possible, do not push/commit; show the diff or full content first.
4. **`AGENTS.md` recommendation:** explicitly state that the existing file was not modified because the plan is still awaiting approval. Provide a separate proposed project-specific section; preserve generated Next.js blocks.
5. **Change summary:** explain why each README change is needed and which parts are confirmed versus planned.
6. **Open decisions:** list items that still require Depar's approval.
7. **No verification claims:** confirm that no installs, builds, lint, tests, dev-server runs, commits or pushes were performed.

The result must be simple enough for Depar to understand and explain to an interviewer.

---

## 12. Direct Prompt to Gemini

Read this handoff document completely before doing anything else. Then inspect the current repository files that Depar attaches, especially `README.md`, `AGENTS.md`, and `package.json`. Use the live content of those attachments as the basis for any edit; this context file is a dated snapshot only.

Your task is documentation-only: prepare a truthful, project-specific `README.md` for Burmese Translation QA Studio, using pnpm-only instructions and the real scripts from `package.json`. Do not imply that planned features have been implemented.

For `AGENTS.md`, the implementation plan is not yet approved. Do not modify the existing file. It was automatically generated with the Next.js scaffold and contains Next.js-managed instruction blocks. Preserve those blocks exactly and provide a separate proposed project-specific section for later review, using only currently confirmed rules. Do not finalize unapproved architecture or tooling choices.

Do not modify application source, framework configuration, dependencies or lockfiles. Do not install packages or run commands for verification, including build, lint, tests or dev server. Do not commit or push. Do not write to Notion. Depar will ask ChatGPT for verification after individual implementation tasks.

Return the complete revised README, the separate proposed AGENTS section, the exact files/evidence reviewed, a concise explanation of changes, and all remaining Depar approval items. Distinguish Confirmed, Proposed, Open and Needs verification. Never claim to have read Notion directly.
