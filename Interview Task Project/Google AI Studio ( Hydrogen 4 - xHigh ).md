### 1. Context Acknowledgment & Repository Access Verification

I have read the entire uploaded handoff document (`Gemini_QA_Studio_Documentation_Handoff.md` / `input_file_0.md`). I have **not** accessed Notion directly; all Notion-sourced context below comes strictly from that handoff snapshot.

#### Repository Access Results (`https://github.com/d9p9m9h/qa-studio`)

- **Repository overview access: Succeeded** (`https://github.com/d9p9m9h/qa-studio`).
- **Individual file endpoints (`raw.githubusercontent.com/...` and `github.com/.../blob/main/...`): Not retrieved.** The browse tool blocked/refused those individual file URLs (`"Please only use the URL in user prompt or search results"`), and web search returned no indexed results for `d9p9m9h/qa-studio` [1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6].

#### Files Directly Inspected vs. Snapshot-Referenced

1. **Directly inspected on the live repository overview page (`https://github.com/d9p9m9h/qa-studio`):**
   - **Repository state:** Public repository created at `2026-12-18T08:05:51.000Z`, default branch `main`, `1 Commit`, latest commit SHA `10fa26d7dede01ecd1286ed7833d55ba39e3063c`.
   - **Root directory tree (11 entries):** `app/`, `public/`, `.gitignore`, `AGENTS.md`, `README.md`, `eslint.config.mjs`, `next.config.ts`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json`.
   - **`README.md` (rendered view on the repository homepage):** Confirmed to still be the generic `create-next-app` starter README (`Getting Started` with `npm run dev` / `yarn dev` / `pnpm dev` / `bun dev`, `app/page.tsx`, `next/font` / `Geist`, `Learn More`, and `Deploy on Vercel`).
   - **Comparison with Section 8 Handoff Snapshot:** The live branch (`main`), commit SHA (`10fa26d7dede01ecd1286ed7833d55ba39e3063c`), commit count (`1`), 11-entry root tree, and rendered `README.md` match the Section 8 snapshot with **no observed differences**.

2. **Not directly inspected (Needs verification via direct file attachment from Depar):**
   - Raw Markdown source of `README.md` (though its rendered content on the homepage matches Section 8).
   - Contents of `AGENTS.md`, `package.json`, `app/page.tsx`, `app/layout.tsx`, `next.config.ts`, `pnpm-workspace.yaml`, `eslint.config.mjs`, `tsconfig.json`, and `pnpm-lock.yaml` [1.3, 1.4, 1.5, 1.6, 1.7, 2.2, 2.3, 2.4, 2.5, 2.6].
   - Any references below to `package.json` (`next: 16.5.3`, `react: 19.3.1`, `pnpm@12.28.0`, scripts `dev`/`build`/`start`/`lint`) and the exact Next.js-managed markers in `AGENTS.md` rely on **Section 8 and Section 10 of the uploaded handoff snapshot** and remain **Needs verification** until Depar attaches those actual files directly.

---

### 2. Implementation-Plan Approval Status & `AGENTS.md` Recommendation

- **Implementation-plan status:** **Not Approved** (currently **Proposed / Open** per Sections 4, 5, and 10 of the handoff).
- **`AGENTS.md` action taken:** The existing root `AGENTS.md` was **not modified** and no final project-specific `AGENTS.md` has been applied.
- **Next.js-managed blocks to preserve exactly:** Per Section 10 of the handoff (`Needs verification` against the actual attached `AGENTS.md` file), the existing `AGENTS.md` contains three Next.js-managed sections marked by:
  - `BEGIN:nextjs-agent-rules` / `END:nextjs-agent-rules`
  - `BEGIN:nextjs-agent-upgrade` / `END:nextjs-agent-upgrade`
  - `BEGIN:nextjs-agent-feedback` / `END:nextjs-agent-feedback`
  These managed blocks must be kept verbatim (not deleted, rewritten, relocated, or edited—including the `npx --no-install ...` reporting command inside the feedback block; any future package-manager conflict there should be surfaced to Depar rather than silently altered).
- Below in Section 4 is a **separate proposed project-specific section** containing only currently **Confirmed** rules, ready for Depar to review once the implementation plan is approved.

---

### 3. Proposed Updated `README.md`

*(Prepared for Depar's review from the live repository homepage and the handoff's `package.json` snapshot; `package.json` values should be checked against the attached file before committing.)*

````markdown
# Burmese Translation QA Studio

A focused web application for checking Burmese Markdown translations without needing to run the existing CLI directly.

> **Current Status:** Early scaffold / setup stage. This repository currently contains the initial `create-next-app` starter scaffold. The QA Studio UI and validation features are **not yet implemented**.

## Purpose and Intended Users

- **Problem:** AI-assisted Burmese translations of Markdown documents can introduce structural breakage, glossary mismatches, Burmese text issues, or unwanted output artifacts.
- **Intended Users:** Translators and reviewers who need to review Source Markdown alongside Translated Markdown and inspect categorized errors and warnings in a browser.

## Confirmed Tech Stack and Package Manager

- **Framework / Library:** Next.js, React, TypeScript, Tailwind CSS
- **Package Manager:** `pnpm` only (do not use `npm`, Yarn, or Bun; preserve `pnpm-lock.yaml`)

## Prerequisites

- **pnpm:** `12.28.0` (pinned via `packageManager` in `package.json`; confirm locally)
- **Node.js:** A Node.js version compatible with Next.js (`16.x`) (exact minimum version to confirm locally)

## Getting Started (Local Development)

Install dependencies and start the local development server using `pnpm`:

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. Currently, this displays the default Next.js starter page.

## Available Scripts

Scripts currently defined in `package.json`:

- `pnpm dev` — Start the Next.js development server (`next dev`)
- `pnpm build` — Build the application (`next build`)
- `pnpm start` — Start the built application (`next start`)
- `pnpm lint` — Run ESLint (`eslint`)

> **Note:** No `test` script or test runner is currently configured in `package.json`.

## Planned Product Direction (Proposed — Not Yet Implemented)

The following reflects the planned direction and is **not** implemented in this repository yet. Detailed architecture, routing, API design, and final UI design are still awaiting approval.

- **Proposed Workflow:** Provide Source Markdown and Translated Markdown (via paste, file upload, or demo samples), run validation, review summary metrics and categorized issues, and reset or export results.
- **First Planned Implementation Module:** **Markdown Structure Parity Checker** (to be built and reviewed before scoping subsequent modules).
- **Broader Planned Validation Roadmap (Future Modules):** Structure, Glossary, Burmese text, and Output hygiene checks (not being implemented in parallel).

## Confirmed Exclusions and Constraints

- **Tech Section validation:** Explicitly excluded from this application.
- **Existing CLI:** Must remain unchanged.
- **Database & Authentication:** Excluded from the current concept.
- **Scope Control:** No new features are added without approval from the Product Owner (Depar).
- **UI Design:** Design direction is supplied by Depar.
- **Deployment:** Out of scope at the current stage.

## Current Limitations and Verification Status

- No QA validation routes, Markdown parsing/validation logic, sample fixtures, or automated tests exist in the current scaffold.
- Build, lint, test, and runtime checks have not been verified in this documentation setup.
````

---

### 4. Separate Proposed Project-Specific `AGENTS.md` Section (For Later Review)

**Do not merge this into `AGENTS.md` yet.** Review and approve only after the full implementation plan is approved, and keep all three Next.js-managed `BEGIN/END:nextjs-agent-*` blocks intact around/alongside it.

````markdown
<!-- PROPOSED PROJECT-SPECIFIC SECTION — DO NOT APPLY UNTIL IMPLEMENTATION PLAN IS APPROVED -->

## Burmese Translation QA Studio — Project Rules

### Project Identity & First Module
- **Project:** Burmese Translation QA Studio (`qa-studio`).
- **First Bounded Module:** Markdown Structure Parity Checker. Implement and review one bounded module at a time; do not implement later validation modules in parallel.
- **Authority:** Depar is the Product Owner and final decision-maker. AI recommendations remain proposals until explicitly approved by Depar.

### Confirmed Stack & Package Management
- **Stack:** React, TypeScript, Next.js, Tailwind CSS.
- **Package Manager (`pnpm` only):** Use `pnpm` for all project-authored install, run, and script commands. Do not use `npm`, `yarn`, or `bun`. Preserve `pnpm-lock.yaml` in Git.
- **Scripts:** Check `package.json` before running or citing any script. Do not assume unconfigured scripts (such as `test`) exist.
- **Dependencies:** Do not install or update packages without a concrete need, clear rationale, and Depar's explicit approval.

### Code & Design Boundaries
- Prefer idiomatic framework-native capabilities over unnecessary libraries or abstractions.
- Keep TypeScript strict and write simple, readable code that Depar can understand and explain to an interviewer; explain non-obvious logic clearly.
- **UI Design:** Follow the UI design direction provided by Depar; do not invent or finalize the visual design independently.
- **Exclusions:** Keep the existing external CLI unchanged. Exclude Tech Section validation. Exclude database and authentication in the current concept. Do not add unapproved features.

### Safety, Secrets & Truthfulness
- Never request, output, or commit API keys, tokens, passwords, or secrets in prompts, source control, or documentation.
- Do not run destructive commands, change dependencies/lockfiles, or alter Git history (commit, push, branch, merge) without explicit approval.
- Clearly distinguish **Confirmed** decisions, **Proposed** plans, **Open** questions, and items that **Need verification**. Never claim tests, builds, lints, or inspections succeeded without direct evidence.
````

---

### 5. Summary of Changes & Status Classification

#### Why Each `README.md` Change Is Needed

1. **Replaced generic Next.js copy with Burmese Translation QA Studio context:** The live repository still shows the default `create-next-app` README, which gives no explanation of the actual problem, users, or project boundaries.
2. **Removed `npm`, `yarn`, and `bun` commands:** The starter README lists all four package managers, which conflicts with the confirmed `pnpm`-only decision.
3. **Listed exact `package.json` scripts (`dev`, `build`, `start`, `lint`) without inventing `test`:** Aligns documentation with what actually exists in the scaffold (per the handoff's `package.json` snapshot) and avoids false claims about automated tests.
4. **Added explicit Scaffold Status & Limitations:** Accurately informs Depar and the interviewer that UI and QA validation features are not built yet, matching the live repository.
5. **Separated Planned Product Direction from Confirmed Exclusions:** Makes clear that Markdown Structure Parity Checker is the first planned module, while Tech Section validation, database, auth, CLI modifications, and deployment are excluded/out of scope.
6. **Removed `Deploy on Vercel` section:** The starter README promotes Vercel deployment, whereas deployment is explicitly not required at this stage.

#### Status Classification Breakdown

- **Confirmed:**
  - Project name (`Burmese Translation QA Studio`, repo `qa-studio`) and first bounded module (`Markdown Structure Parity Checker`).
  - Intern interview scope, one real-world problem focus, OpenCode allowed/expected, Depar must understand/explain code, follow-up on `2026-12-24`, deployment not required.
  - Stack (`React`, `TypeScript`, `Next.js`, `Tailwind CSS`) and `pnpm`-only package management (preserve `pnpm-lock.yaml`, no npm/Yarn/Bun).
  - Exclusions: Course Chapter tool paused, Tech Section validation excluded, existing CLI unchanged, no database/auth in current concept, no unapproved features, Depar provides UI design.
  - Repo homepage state: `main` branch, commit `10fa26d7dede01ecd1286ed7833d55ba39e3063c`, 1 commit, 11 root entries, generic `create-next-app` rendered README.
- **Proposed:**
  - Updated `README.md` text above and separate `AGENTS.md` project-specific section above (both awaiting Depar's review).
  - Unapproved architecture details mentioned in the handoff (App Router structure, `app/page.tsx` UI, `app/api/validate/route.ts`, `lib/validate.ts`, `unified`/`remark-parse`/`remark-gfm`, browser `FileReader`/`Blob`, JSON report download, exact summary card metrics).
- **Open:**
  - Final implementation plan approval (architecture, routing, dependencies, `AGENTS.md` merge).
  - Final UI design direction (to be supplied by Depar).
  - Test runner selection and exact test scripts/commands.
  - Final one-sentence problem statement and target-user wording for the presentation.
  - Recomputed acceptance criteria (e.g., `_demo/02-bad` error count excluding Tech Section checks) and demo format.
  - OpenCode provider/model setup and whether Gemini has any ongoing role beyond this documentation task.
- **Needs Verification:**
  - Direct raw file contents of `package.json`, `AGENTS.md` (including the 3 Next.js-managed blocks), `app/page.tsx`, `app/layout.tsx`, `next.config.ts`, `pnpm-workspace.yaml`, and raw `README.md` (blocked from direct retrieval in this environment; currently referenced from the handoff's Section 8/10 snapshot) [1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6].
  - Local Node.js minimum version prerequisite and any Next.js Route Handler body-size configuration when implementation is later planned.
  - Resolution (later, if needed) of the `npx --no-install` reporting command inside the Next.js-managed feedback block in `AGENTS.md` versus the project's `pnpm`-only rule.

---

### 6. Open Decisions Requiring Depar's Approval

1. **Attach raw repo files (optional verification check):** Attach `package.json` and `AGENTS.md` directly if you want me to verify exact line-by-line contents before applying `README.md`.
2. **Approve or edit the proposed `README.md`:** Confirm wording for problem statement, intended users, and prerequisites (`Node.js` version note).
3. **Approve the complete implementation plan** (separately from this task) before finalizing `AGENTS.md` or using OpenCode Build Mode.
4. **Supply the UI design direction** before UI implementation starts.
5. **Select a test runner** and confirm test commands when ready for testing.
6. **Confirm OpenCode model/provider setup**, final demo format, and recomputed `_demo/02-bad` acceptance criteria.
7. **Decide whether Gemini has any ongoing role** in QA Studio after this delegated documentation task.

---

### 7. Explicit Non-Modification & Non-Verification Confirmation

- **No Notion access:** I did not read Notion directly.
- **No repository or file edits:** I did not modify `README.md`, `AGENTS.md`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `pnpm-workspace.yaml`, `package.json`, or `pnpm-lock.yaml`.
- **No package or test setup:** I did not install or update packages or configure a test runner.
- **No verification commands run:** I did not run `pnpm install`, `pnpm dev`, `pnpm lint`, `pnpm build`, tests, or any dev-server/runtime checks.
- **No Git or Notion mutations:** I did not commit, push, merge, create branches, change Git history, or write to Notion.