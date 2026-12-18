### 1. Attached Files Inspection & Discrepancy Check

#### Files Directly Inspected in This Turn (Attached by Depar)
1. **`package.json` (`qa-studio`, `0.1.0`, `"private": true`):**
   - Verified scripts: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`). No `test` script exists.
   - Verified dependencies: `next` (`16.5.3`), `react` (`19.3.1`), `react-dom` (`19.3.1`).
   - Verified devDependencies: `@tailwindcss/turbopack` (`4.3.3`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`), `eslint` (`^10`), `eslint-config-next` (`16.5.3`), `tailwindcss` (`4.3.3`), `typescript` (`^5`).
   - Verified package manager pin: `"packageManager": "pnpm@12.28.0"`.
   - Verified absence of an `"engines"` field (no Node.js version requirement is declared in `package.json`).
   - Matches the Section 8 handoff snapshot exactly.
2. **`AGENTS.md`:**
   - Verified to contain only the three Next.js-generated managed blocks:
     - `<!-- BEGIN:nextjs-agent-rules -->` ... `<!-- END:nextjs-agent-rules -->`
     - `<!-- BEGIN:nextjs-agent-upgrade -->` ... `<!-- END:nextjs-agent-upgrade -->`
     - `<!-- BEGIN:nextjs-agent-feedback -->` ... `<!-- END:nextjs-agent-feedback -->`
   - No project-specific instructions exist in `AGENTS.md` yet.
   - Matches Section 10 of the handoff snapshot.
3. **`README.md` (attached local file):**
   - **Discrepancy noted:** The attached `README.md` is a local edited draft of the previous `README.md` proposal, whereas the public GitHub repository (`https://github.com/d9p9m9h/qa-studio`, branch `main`, commit `10fa26d7dede01ecd1286ed7833d55ba39e3063c`) inspected in the previous turn still showed the stock `create-next-app` README (`1 Commit`). This indicates local documentation changes have not been committed or pushed to `main`.
   - The attached `README.md` also contains an incomplete bullet under Prerequisites (`- (exact minimum version to confirm locally)`) and does not explicitly state that UI design and UI development must happen before validation-feature implementation.

#### Files Not Attached in This Turn (Not Directly Inspected Here)
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `pnpm-workspace.yaml`, and `pnpm-lock.yaml` were not attached in this prompt; any reference to starter template status outside `package.json` comes from the handoff document and prior repo overview (`Needs verification` if exact source contents are needed later).

---

### 2. Status Separation: Confirmed Facts, Proposals & Open Questions

#### Confirmed Facts
- Project name is **Burmese Translation QA Studio** (repository/package name `qa-studio`), with **Markdown Structure Parity Checker** as the first bounded implementation module inside it (not a separate replacement project).
- Depar is the Product Owner and final decision-maker.
- Confirmed stack from project decisions and verified `package.json`: Next.js (`16.5.3`), React (`19.3.1`), TypeScript (`^5`), Tailwind CSS (`4.3.3`).
- `pnpm` is the only allowed package manager (`"packageManager": "pnpm@12.28.0"` in `package.json`); `pnpm-lock.yaml` must be preserved; no `npm`, Yarn, or Bun.
- Confirmed `package.json` scripts are strictly `dev`, `build`, `start`, and `lint` (no `test` script).
- Confirmed workflow rule: **UI design and UI development (directed by Depar) must happen before validation-feature implementation.**
- Confirmed exclusions: Tech Section validation is excluded, the existing CLI remains unchanged, database and authentication are excluded in the current concept, deployment is not required at this stage, and no unapproved features may be added.
- The existing `AGENTS.md` contains three verbatim Next.js-managed blocks and must not be modified because the implementation plan is not yet approved.

#### Proposals
- The complete revised `README.md` in Section 3 below (ready for Depar's review).
- The separate proposed project-specific `AGENTS.md` section in Section 5 below (for review only after the implementation plan is approved).
- Planned QA Studio user flow, architecture, parser dependencies, and future validation categories (Structure, Glossary, Burmese text quality, Output hygiene) remain **Proposed / Not Yet Implemented**.

#### Open Questions (Requiring Depar's Approval)
- Approval of the final complete implementation plan (architecture, routing, validation design, and dependencies) before finalizing `AGENTS.md` or starting OpenCode Build Mode.
- Depar's UI design direction and UI implementation before starting validation-feature coding.
- Selection of a test runner and test scripts when testing is scoped.
- Final one-sentence problem statement, target-user wording, OpenCode provider/model configuration, demo format, and recomputed `_demo/02-bad` acceptance criteria.
- Whether Gemini has an ongoing role in QA Studio after this documentation assignment.

---

### 3. Complete Final Proposed `README.md`

````markdown
# Burmese Translation QA Studio

A focused web application for reviewing Burmese Markdown translations without needing to run the existing CLI directly.

> **Current Status:** Setup / scaffold stage only (`qa-studio` v0.1.0). Only the Next.js starter scaffold and configuration exist right now. The QA Studio UI and validation features are **not yet implemented**.

## Purpose and Intended Users

- **Real-World Problem:** Burmese Markdown translations—especially AI-assisted translations—can introduce structural breakage, glossary mistakes, Burmese text issues, or unwanted output artifacts.
- **Intended Users:** Translators and reviewers who want to inspect Source Markdown alongside Translated Markdown and review categorized quality issues in a browser.

## Confirmed Tech Stack and Package Manager

Verified from `package.json`:

- **Framework:** Next.js (`16.5.3`)
- **UI Library:** React (`19.3.1`) and React DOM (`19.3.1`)
- **Language:** TypeScript (`^5`)
- **Styling:** Tailwind CSS (`4.3.3`) with `@tailwindcss/turbopack` (`4.3.3`)
- **Package Manager:** `pnpm` only (`"packageManager": "pnpm@12.28.0"`). Do not use `npm`, Yarn, or Bun, and preserve `pnpm-lock.yaml`.

## Prerequisites

- **pnpm:** `12.28.0` (pinned via `"packageManager": "pnpm@12.28.0"` in `package.json`)

> Note: `package.json` does not declare a specific Node.js version constraint.

## Installation and Local Development (`pnpm` Only)

Install dependencies and start the local development server using `pnpm`:

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. Because application features are not implemented yet, the local server only serves the starter scaffold.

## Available Scripts

Scripts actually defined in `package.json`:

- `pnpm dev` — Run the Next.js development server (`next dev`)
- `pnpm build` — Build the application (`next build`)
- `pnpm start` — Start the production Next.js server (`next start`)
- `pnpm lint` — Run ESLint (`eslint`)

> Note: No `test` script or automated test runner is configured in `package.json`.

## Current Repository Status (Implemented Now)

- Initial Next.js, React, TypeScript, and Tailwind CSS project scaffold (`qa-studio`).
- Development scripts (`dev`, `build`, `start`, `lint`) and `pnpm` lockfile/workspace configuration.
- **Not yet implemented:** QA Studio user interface, Markdown input forms or file upload, Markdown Structure Parity Checker, validation API/logic, sample fixtures, and automated tests.

## Development Workflow and Approval Sequence

1. Project setup and Git/GitHub initialization.
2. **UI design and UI development (directed by Depar), which must happen before validation-feature implementation.**
3. Final implementation plan preparation and approval by Depar (required before finalizing project-specific `AGENTS.md` instructions or implementing application validation features).
4. Implementation of the first validation module, review, testing, and interview preparation.

## Planned Product Direction (Proposed — Not Yet Implemented)

The functionality below describes the planned direction and is **not implemented** yet. Technical architecture, routing, validation dependencies, and final UI design remain subject to Depar's approval.

- **Intended Workflow:** Provide Source Markdown and Translated Markdown (via paste, file upload, or demo samples), run validation, review summary metrics and categorized issues, and reset or export results.
- **First Planned Module:** **Markdown Structure Parity Checker** — the first bounded module within **Burmese Translation QA Studio** (not a separate replacement project). It will be implemented and reviewed before scoping later modules.
- **Future Validation Categories (Roadmap Context Only):** Structure, Glossary, Burmese text quality, and Output hygiene. These categories will not be implemented in parallel.

## Confirmed MVP Boundaries and Exclusions

- **Tech Section validation:** Excluded from this application.
- **Existing CLI:** Must remain unchanged.
- **Database and authentication:** Excluded in the current MVP concept.
- **Scope control:** No unapproved new features or dependencies may be added without Depar's approval.
- **UI design ownership:** Depar provides the UI design direction.
- **Deployment:** Out of scope at the current stage.

## Verification Status

- No build, lint, test, install, or runtime verification results are claimed in this documentation.
````

---

### 4. Summary of `README.md` Corrections & Changes

Compared against both the attached draft `README.md` and the attached `package.json`:

1. **Removed the unsupported `(16.x)` statement and broken prerequisite line:** Replaced `- (exact minimum version to confirm locally)` and avoided inventing any Node.js version requirement, leaving only the `pnpm` `12.28.0` requirement verified in `package.json` and noting that `package.json` declares no Node.js version constraint.
2. **Verified stack versions and scripts directly from `package.json`:** Added exact verified dependency versions (`next` `16.5.3`, `react` `19.3.1`, `tailwindcss` `4.3.3`, `typescript` `^5`) and kept strictly the four actual scripts (`pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`) with no invented `test` script.
3. **Separated implemented state from planned direction:** Created separate `Current Repository Status (Implemented Now)` and `Planned Product Direction (Proposed — Not Yet Implemented)` sections so an interviewer or contributor immediately sees what exists versus what is planned.
4. **Explicitly added the UI-before-validation workflow rule:** Added `## Development Workflow and Approval Sequence` explicitly stating that UI design (directed by Depar) and UI development must happen before validation-feature implementation, and that plan approval is required before finalizing `AGENTS.md` or implementing validation features.
5. **Reinforced first-module identity:** Explicitly stated that **Markdown Structure Parity Checker** is the first bounded module *within* **Burmese Translation QA Studio** rather than a separate project, and that other categories are not implemented in parallel.
6. **Kept `pnpm`-only rules and confirmed exclusions intact:** Zero `npm`, `yarn`, or `bun` commands; preserved exclusions for Tech Section validation, existing CLI changes, database/auth, and deployment.

---

### 5. `AGENTS.md` Decision & Separate Proposed Project-Specific Section

- **Status:** Existing `AGENTS.md` was **not modified**, because the full implementation plan is still awaiting Depar's approval.
- **Verified Next.js-managed blocks to preserve verbatim in `AGENTS.md`:**
  1. `<!-- BEGIN:nextjs-agent-rules -->` ... `<!-- END:nextjs-agent-rules -->` (instructs reading `node_modules/next/dist/docs/` before coding and keeping the block committed).
  2. `<!-- BEGIN:nextjs-agent-upgrade -->` ... `<!-- END:nextjs-agent-upgrade -->` (Next.js CLI upgrade reminder workflow).
  3. `<!-- BEGIN:nextjs-agent-feedback -->` ... `<!-- END:nextjs-agent-feedback -->` (Note: this framework-managed block contains `npx --no-install next internal agent-feedback-instructions`; keep the managed block verbatim and surface any reconciliation question to Depar later rather than editing Next.js-managed content).

#### Separate Proposed Project-Specific `AGENTS.md` Section (Review Only After Plan Approval)

````markdown
<!-- PROPOSED PROJECT-SPECIFIC SECTION — DO NOT APPLY UNTIL IMPLEMENTATION PLAN IS APPROVED -->

## Burmese Translation QA Studio — Project Rules

### Project Identity, Authority & Workflow Order
- **Project:** Burmese Translation QA Studio (`qa-studio`).
- **First Module:** Markdown Structure Parity Checker is the first bounded module within Burmese Translation QA Studio (not a separate replacement project). Implement and review one bounded module before deciding subsequent module scope; do not implement validation categories in parallel.
- **Product Owner:** Depar holds final approval authority over scope, architecture, dependencies, and UI design. AI suggestions remain proposals until Depar confirms them.
- **Workflow Order:** UI design (supplied by Depar) and UI development must happen before validation-feature implementation. Do not finalize project-specific `AGENTS.md` rules or begin validation-feature coding until the implementation plan is approved.

### Confirmed Tech Stack & Package Management
- **Stack:** React, TypeScript, Next.js, Tailwind CSS.
- **Package Manager (`pnpm` Only):** Use `pnpm` exclusively for all project-authored install, script, and execution instructions. Do not use `npm`, `yarn`, or `bun`. Preserve `pnpm-lock.yaml` in Git.
- **Scripts:** Always inspect `package.json` before referencing or running scripts. Only use scripts that actually exist (`dev`, `build`, `start`, `lint` in the initial scaffold); do not assume unconfigured scripts (such as `test`) exist.
- **Dependencies:** Do not install, upgrade, or remove packages without concrete need, clear rationale, and Depar's explicit approval.

### Code Quality, Design & Scope Boundaries
- Prefer idiomatic framework-native capabilities over unnecessary libraries or abstractions.
- Keep TypeScript strict and code clear, simple, and explainable so Depar can understand and explain every part of the implementation to an interviewer; explain non-obvious code and technical decisions.
- **UI Design Ownership:** Depar provides the UI design direction. Do not invent or finalize the UI design without Depar's direction and approval.
- **Confirmed Exclusions:** Keep the existing external CLI unchanged. Exclude Tech Section validation. Exclude database and authentication in the current MVP concept. Do not add unapproved features.

### Safety, Secrets & Truthfulness
- Never request, store, output, or commit API keys, tokens, passwords, or secrets in prompts, source control, or documentation.
- Do not run destructive commands, change dependencies or lockfiles, or modify Git history (commit, push, branch, merge) without explicit authorization.
- Separate **Confirmed**, **Proposed**, **Open**, and **Needs verification** items clearly. Never claim builds, lints, tests, runtime checks, or file inspections without direct evidence.
````

---

### 6. Explicit Non-Modification & Non-Verification Confirmation

- **No files modified:** I did not edit `README.md`, `AGENTS.md`, `package.json`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `pnpm-workspace.yaml`, or `pnpm-lock.yaml`.
- **No commands or verification run:** I did not execute `pnpm install`, `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`, any tests, or any other CLI commands.
- **No packages or test setup altered:** I did not install or update dependencies or configure a test runner.
- **No Git or Notion actions:** I did not commit, push, create branches, merge, change Git history, read Notion directly, or write to Notion.