# STEP 1
## ME

အိုကေ။ အခုကစပြီး Implementation ကို task တစ်ခုချင်းစီပဲ သွားမယ်။ End-to-end plan တစ်ခုလုံး ကြိုတင်အတည်ပြုစရာ မလိုတော့ဘူး။

ဒီတစ်ဆင့်အတွက်တော့ UI Layout + Status Panel ကိုပဲ အရင်တည်ဆောက်မယ်။ နောက်တစ်ဆင့်မှာ ဘာလုပ်မလဲဆိုတာ ဒီအဆင့်ပြီး၊ UI ကို စစ်ဆေးပြီးမှ ဆုံးဖြတ်မယ်။

### Confirmed facts

GitHub ရဲ့ လက်ရှိ `main` branch မှာ အောက်ပါအချက်တွေကို စစ်ဆေးထားတယ်။

* `app/page.tsx` က Next.js starter page ဖြစ်နေသေးတယ်။

* `app/globals.css` မှာ Tailwind CSS ကို အသုံးပြုထားတယ်။

* `next`: `16.5.3`

* `react`: `19.3.1`

* `tailwindcss`: `4.3.3`

* `packageManager`: `pnpm@12.28.0`

* `pnpm lint` နဲ့ `pnpm build` scripts ရှိတယ်။

### Proposal — အသုံးပြုမယ့် Built-in Features

| လိုအပ်ချက်        | အသုံးပြုမယ့် Feature   |
| ----------------- | ---------------------- |
| Input state       | React useState         |
| Text input        | Native HTML <textarea> |
| Validate control  | Native HTML <button>   |
| Status states     | TypeScript Union Types |
| Layout            | CSS Grid / Flexbox     |
| Styling           | လက်ရှိ Tailwind CSS    |
| Loading animation | Tailwind animate-spin  |
| Accessibility     | HTML labels, aria-live |

`shadcn/ui`, UI library, icon package, animation package, form library စတဲ့ dependency အသစ်တွေ မထည့်ဘူး။ အခု project မှာရှိပြီးသား နည်းပညာတွေနဲ့ပဲ တည်ဆောက်မယ်။

### OpenCode Build Mode အတွက် Prompt

အောက်က Prompt ကို အသုံးပြုပါ။ Sketch ပုံကိုလည်း OpenCode မှာ Reference အနေနဲ့ တွဲပေးပါ။

# Task: Implement the First UI Layout for Burmese Translation QA Studio

## Role

You are implementing one explicitly approved, bounded task.

Your task is to build the initial UI layout based on the user's supplied sketch. Do not expand the scope or start planning future implementation tasks.

## 1. Current Project Context

The repository is an existing Next.js App Router project.

Verified project setup:

- Next.js: 16.5.3
- React: 19.3.1
- TypeScript: installed
- Tailwind CSS: 4.3.3
- Package manager: pnpm 12.28.0

Existing scripts:

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`

The current `app/page.tsx` is still the default Next.js starter page.

Before making changes:

1. Inspect the current working tree and preserve unrelated user changes.
2. Read and follow `AGENTS.md`.
3. Preserve all Next.js-managed sections in `AGENTS.md`.
4. Use `pnpm` only. Never use npm, Yarn, or Bun.
5. Check the installed Next.js documentation under `node_modules/next/dist/docs/` when relevant to any Next.js-specific implementation.

## 2. Task Goal

Replace the starter page with the first UI layout of Burmese Translation QA Studio.

Use the user's attached sketch as the primary visual reference.

The layout must contain three main areas:

### A. Status / Feedback Panel

Place one wide panel at the top of the main content area.

It must support these display states:

- `idle`: Ready to validate.
- `loading`: Validating Markdown...
- `complete`: Validation completed, displaying error and warning counts.
- `error`: Display an appropriate error message.

Use a TypeScript discriminated union to model these states.

Example structure:

```ts
type ValidationPanelState =
  | { kind: "idle" }
  | { kind: "loading" }
  | {
      kind: "complete";
      errorCount: number;
      warningCount: number;
    }
  | {
      kind: "error";
      message: string;
    };
```

The panel should render the appropriate message based on its state.

Important behavior:

- The initial page must display the `idle` state.
- `complete` with zero errors should communicate that no errors were found.
- `complete` with errors or warnings should display the relevant counts.
- Do not confuse a completed validation containing issues with a failed validation request.
- Keep the panel dimensions reasonably stable when its content changes.
- Use accessible status announcements such as `aria-live="polite"`.
- Status colors, if used, must remain restrained and must not be the only way to communicate state.

Implement the panel as a reusable, presentational component or an equally simple structure.

The other states only need to be renderable by the component at this stage. Do not simulate validation results or invent status transitions.

### B. Markdown Input Areas

Place two text areas below the Status Panel.

Left:

- Label: `Source Markdown`
- Native HTML `<textarea>`
- Appropriate placeholder text.

Right:

- Label: `Translated Markdown`
- Native HTML `<textarea>`
- Appropriate placeholder text.

Requirements:

- Both text areas should have consistent dimensions and visual treatment.
- Use semantic labels connected to their inputs.
- Support multiline Markdown content.
- Make the text areas comfortable to use.
- On wider screens, display them side by side.
- On narrow screens, stack them vertically in a logical order.
- Prevent horizontal overflow on mobile devices.

Use native HTML controls. Do not introduce a Markdown editor or preview feature.

### C. Validate Button

Place a centered, pill-shaped `Validate` button below the two text areas.

Requirements:

- Follow the appearance and placement in the sketch.
- Use a native HTML `<button>`.
- For this UI-only task, keep it disabled until the actual validation functionality is implemented in a later task.
- Do not connect it to a fake validation process.
- Do not display fabricated success, loading, or error results.

## 3. Visual Direction

Follow the supplied sketch's overall structure:

- Dark page background.
- Light, clearly visible borders around the Status Panel and text areas.
- Dark interiors for the panels and text areas.
- Light-colored text with sufficient contrast.
- A light-colored, rounded Validate button.
- Generous spacing between the main sections.
- A centered content area with sensible maximum width.

The sketch is a structural and visual reference, not a requirement to reproduce every pixel exactly.

Do not invent additional page sections, navigation, dashboards, cards, sidebars, or decorative elements that are absent from the sketch.

Keep the design simple and consistent.

## 4. Built-in Features and Technical Constraints

Prefer existing project capabilities.

Use:

- React built-in `useState` only where input state is needed.
- TypeScript types for the status model.
- Native HTML `<textarea>`, `<button>`, and `<label>`.
- CSS Grid and Flexbox for layout.
- Existing Tailwind CSS utilities for styling and responsive behavior.
- Existing CSS capabilities or Tailwind utilities for a loading indicator.
- Native accessibility attributes.

Avoid unnecessary client-side components. Keep the Next.js Server Component / Client Component boundary as small and simple as practical.

Do not install additional dependencies.

Do not add:

- UI component libraries.
- Icon libraries.
- Animation libraries.
- Form libraries.
- State management libraries.
- Toast or notification libraries.

Do not introduce abstractions that make this small UI difficult to understand.

## 5. Strictly Out of Scope

Do NOT implement any of the following in this task:

- Markdown parsing or comparison.
- Structure validation.
- Validation API or Route Handler.
- Backend functionality.
- Database or authentication.
- Actual loading or validation execution.
- Error and warning detection.
- Validation results table or detailed issue list.
- File upload or drag-and-drop.
- JSON report download.
- Reset functionality.
- Glossary validation.
- Any additional QA module.

These belong to future, separately approved tasks.

Do not modify the product scope or make architectural decisions for future tasks.

## 6. Files and Change Scope

Inspect the existing project before deciding which files need changes.

Prefer the smallest reasonable set of files.

You may update the page, relevant components, and styling files when necessary.

Avoid unrelated changes to:

- `package.json`
- `pnpm-lock.yaml`
- `next.config.ts`
- `AGENTS.md`
- Project documentation
- Existing configuration

Do not create or modify project-specific `AGENTS.md` instructions.

## 7. Verification

After implementation:

1. Run `pnpm lint`.
2. Run `pnpm build`.
3. Inspect the actual command output.
4. Inspect the final diff.
5. Check for accidental unrelated changes.
6. Verify responsive layout behavior if a browser preview is available.

Do not claim a check passed unless it actually completed successfully.

If a check fails, report the real error. Do not hide or work around failures by changing unrelated configuration.

Do not create a new test framework for this UI-only task.

## 8. Final Report

When finished, report:

1. What UI elements were implemented.
2. Which files were changed and why.
3. Which built-in React, TypeScript, HTML, and Tailwind features were used.
4. The exact verification commands and their actual results.
5. Any issues or items that remain unverified.

Do not commit, push, or create a pull request.

Stop after completing this task. Do not automatically propose or implement the next feature.

### Workflow အတည်ပြုချက်

ဒီအဆင့်ပြီးတဲ့အခါ လုပ်ဆောင်မယ့် အစီအစဉ်က—

* OpenCode က UI ကို implement လုပ်မယ်။

* ပြောင်းထားတဲ့ files နဲ့ `git diff` ကို စစ်မယ်။

* `pnpm lint` နဲ့ `pnpm build` ရလဒ်တွေကို စစ်မယ်။

* UI ကို မင်းရဲ့ Sketch နဲ့ တိုက်စစ်ပြီး လိုအပ်တာပြင်မယ်။

* ဒီအဆင့်ကို အတည်ပြုပြီးမှ နောက်တစ်ဆင့်ကို ဆုံးဖြတ်မယ်။

Open question: ဒီ UI အဆင့်မှာ Validation functionality မထည့်သေးတဲ့အတွက် `Validate` Button ကို ယာယီ `disabled` ထားဖို့ Prompt ထဲမှာ သတ်မှတ်ထားတယ်။ Validation အစစ်ကို နောက်သီးခြား Task အဖြစ် လုပ်မယ်။

---

## STEP 2

Task နဲ့ သက်ဆိုင်တဲ့ page နှစ်ခုကို ဖတ်ပြီး repo ကိုလည်း စစ်ကြည့်ပါမယ်။

**ဖတ်ထားတာ:** Hub, Decision Log, Project Charter, Technical Guardrails။ `d9p9m9h/qa-studio` repo ကိုလည်း clone ပြီးကြည့်ထားတယ်။ Next.js `16.5.3`, React `19.3.1` ပါတယ်၊ `lib/` မရှိသေးဘူး၊ dependency အသစ်လည်း မထည့်ရသေးဘူး။ `node_modules` မရှိလို့ Next docs, build, lint တွေကို ကိုယ်တိုင် မ run ရသေးဘူး (not verified)။

## Confirmed (Depar ပြောထားတာ)
- App Router သုံးမယ်
- OpenCode: Nvidia / mini-max 3.1 flash
- ChatGPT မှာ GitHub access ရှိတယ်
- Google AI Studio ကို အခု မလိုသေးဘူး
- Test runner နဲ့ demo ကို နောက်မှ ဆုံးဖြတ်မယ်

## Proposals (မင်းအတည်ပြုမှ decision ဖြစ်မယ်)

**၁။ Task scope:** ဒီ task မှာ UI, API နဲ့ test မပါဘဲ pure function တစ်ခုပဲ ရေးမယ်။ Check ၃ မျိုးပဲ ပါမယ်: headings, fenced code blocks, link/image URLs။ ကျန်တဲ့ check (inline code, tables, lists, blockquote, HTML, truncation) တွေက နောက် task မှာ ထည့်မယ်။

**၂။ Parser:** `unified` + `remark-parse` + `remark-gfm` ကို သုံးမယ်။
- ကောင်းတာ: Plan နဲ့ CLI က သုံးထားပြီးသား။ နောက် task မှာ table check ကို parser ပြန်မပြောင်းဘဲ ထည့်လို့ရမယ်။ ရှင်းပြရလည်း လွယ်တယ်။
- နစ်နာတာ: Dependency ၃ ခု တိုးမယ်။
- ရွေးစရာ: Regex နဲ့ ရေးရင် dependency မလိုပေမဲ့ code fence ထဲက heading တွေကို မှားမယ်၊ ဒါကြောင့် မရွေးဘူး။

**၃။ Request handling:** ဒီ task မှာ မလုပ်သေးဘူး။ Wiring task မှာ `POST app/api/validate/route.ts` (Route Handler) ကို အကြံပြုမယ်။ Confirmed ဖြစ်ပြီးသား "API body validate လုပ်မယ်" ဆိုတာနဲ့ ကိုက်လို့ပါ။ Body size limit ကိုတော့ installed Next docs မှာ အရင်စစ်ရမယ် (not verified)။

## Open questions
- CLI ရဲ့ `validate.ts` ကို မဖတ်ရသေးလို့ error code အမည်နဲ့ severity ကို ကျွန်တော်ကိုယ်တိုင် သတ်မှတ်ထားတယ်။ CLI နဲ့ တိုက်ရိုက်ကိုက်စေချင်ရင် ဖိုင်ပို့ပေးပါ။
- Code block ထဲက comment ကို ဘာသာပြန်ရင် error လား။ ဒီ task မှာတော့ content မတူရင် error ထားထားတယ်။

## OpenCode Prompt

```text
TASK: Implement the first slice of the Markdown Structure Parity Checker for Burmese Translation QA Studio (pure TypeScript logic only).

CONTEXT
- Next.js App Router project, pnpm only (never npm/yarn/bun). Read package.json first and use only scripts that exist.
- Depar must be able to explain every line. Prefer simple, readable code. No clever abstractions.
- Do NOT touch: app/page.tsx, app/layout.tsx, app/components/*, AGENTS.md, or any UI. Do NOT create a route handler, tests, or test config. Do not commit or push (Depar does Git).
- Do not run the Next.js agent-feedback reporting pass for this task.
- Tech Section validation is out of scope.

GOAL
A pure function checkStructure(source: string, translated: string): Issue[] that compares the Markdown structure of the Source and the Translation. No fs/path, no network, no React/Next imports.

DEPENDENCIES (only these, with rationale in your final report)
- Run: pnpm add unified remark-parse remark-gfm
- If importing mdast types fails under pnpm strict resolution, also run: pnpm add -D @types/mdast. Add it only if needed.
- Report the exact versions installed. Add nothing else.

FILES (create under lib/validate/)
1. types.ts
   - IssueLevel = "error" | "warning"
   - IssueCategory = "structure" | "glossary" | "burmese" | "hygiene"
   - Issue = { code: string; level: IssueLevel; category: IssueCategory; message: string; line?: number }
2. markdown.ts
   - parseMarkdown(text: string): Root   (unified + remark-parse + remark-gfm)
   - collectNodes(tree: Root, type: string): Node[]  - a small recursive walker over node.children, in document order. Do not add unist-util-visit.
3. structure.ts
   - export checkStructure(source, translated): Issue[] which parses both texts and concatenates the results of three small functions, each returning Issue[]:
   a) checkHeadings: if heading counts differ -> error STRUCT_HEADING_COUNT. Then compare each heading's depth by index -> error STRUCT_HEADING_LEVEL (line = translated heading line).
   b) checkCodeBlocks (fenced "code" nodes): count differs -> error STRUCT_CODE_COUNT. By index: lang differs -> error STRUCT_CODE_LANG; value differs -> error STRUCT_CODE_CONTENT.
   c) checkUrls (urls from "link" and "image" nodes, document order): count differs -> error STRUCT_URL_COUNT. By index: url differs -> error STRUCT_URL_MISMATCH.
   - When a count differs, still compare the indexes that exist in both lists, so the user sees as much as possible. Never throw. Empty strings must return [] without crashing.
   - Use node.position?.start.line for line numbers. Messages are short English sentences that state expected vs found.
   - Put one short comment above each check explaining the rule in plain English.

CONSTRAINTS
- TypeScript strict. No `any`, no `as` casts except where the mdast types make it unavoidable (explain each one).
- Check tsconfig.json for strict and path aliases and follow what exists.
- Before writing code, read the relevant parts of node_modules/next/dist/docs/ only if you use any Next API (this task should not need any).

VERIFY (run and report the REAL output, never claim success without it)
- pnpm lint
- pnpm exec tsc --noEmit
- pnpm build
If a command fails, report the exact error and fix it. Do not run the dev server unless needed.

FINAL REPORT FORMAT
1. Files created/changed (paths).
2. Dependencies added: name, version, one-line reason.
3. Command results (pass/fail with key output lines).
4. Each check: rule in one sentence, with a 3-line example input and the issues it would produce, reasoned by hand and labeled "hand-traced, not executed".
5. Anything uncertain or any decision you made that was not in this prompt.
```

## Notion edit (အတည်ပြုချက်မရခင် မရေးသေးပါ)
**Decision Log & Open Questions:**
- Section အသစ် "Decisions — 2026-12-19" ထည့်မယ်:
  - **Confirmed (Depar):** App Router သုံးမယ်၊ OpenCode ကို Nvidia / mini-max 3.1 flash နဲ့ သုံးမယ်၊ ChatGPT မှာ GitHub access ရှိတယ်၊ Google AI Studio ကို QA Studio မှာ ယခု မသုံးသေးဘူး၊ Test runner နဲ့ demo ကို deferred ထားတယ်။
  - **Proposed (Depar approve လိုတယ်):** Parser အတွက် unified + remark-parse + remark-gfm၊ Route Handler ကို wiring task မှာပဲ ဆုံးဖြတ်မယ်၊ Next task = `lib/validate/` ထဲမှာ pure `checkStructure` (headings, code blocks, URLs)၊ UI/API/test မပါဘူး။
- "Open decisions" ထဲက App Router, OpenCode model, GitHub access, Google AI Studio ကို ဖြေပြီးကြောင်း ပြင်မယ်။ Test runner/demo ကို "deferred" လို့ ပြောင်းမယ်။

**Hub "Not Decided Yet":** OpenCode provider/model နဲ့ Google AI Studio bullet နှစ်ခုကို ဖြုတ်မယ်၊ App Router ကို confirmed ထဲ ရွှေ့မယ်။

"OK" ပြောရင် ချက်ချင်းရေးမယ်။ Parser (၂) ကို မင်းက ပြောင်းချင်ရင် ပြောပါ၊ prompt နဲ့ Notion edit နှစ်ခုလုံး ပြန်ပြင်ပေးမယ်။

---
## STEP 3

Approve လုပ်တာ လက်ခံပါတယ်။ Notion ကို အရင် update လုပ်ပြီးမှ prompt ထုတ်ပေးပါမယ်။

Notion Decision Log ကို update လုပ်ပြီးပါပြီ။

- Step 2 completed record ထည့်ပြီး (status: reported only, not verified)
- Needs verification 3 ခု ထည့်ပြီး
- Parser နဲ့ `checkStructure` ကို Confirmed အဖြစ် ပြောင်းပြီး၊ next task ကို "UI/API wiring + file upload" လို့ မှတ်ပြီး
- Open items 2 ခု ထည့်ပြီး (code-block comment rule၊ count mismatch ပြီးနောက် index နဲ့ ဆက်နှိုင်းယှဉ်ခြင်း)

## OpenCode prompt (STEP 3)
Plan mode မှာ အရင် paste လုပ်ပါ။ Plan ကို review လုပ်ပြီးမှ Build mode ပြောင်းပါ။ Mode ပြောင်းတဲ့ key ကို installed version မှာ စစ်ပါ။

```
# STEP 3 — Wire Validate to checkStructure (API + UI) and add Markdown file upload

Start in PLAN mode. Do not edit any file until I approve your plan.

## Context
- Next.js App Router, TypeScript, Tailwind CSS, pnpm only. Follow AGENTS.md, including its response-language section.
- Existing: app/page.tsx, app/layout.tsx, app/components/ValidationStatusPanel.tsx (states: idle, loading, complete, error), two textareas, a disabled Validate button, and lib/validate/{types,markdown,structure}.ts with checkStructure(source, translated): Issue[].
- Read these files first. Do not assume their contents.

## Goal
The user pastes or uploads a .md file into each textarea, clicks Validate, and sees the issues returned by checkStructure.

## Part A — Wiring (finish and verify before starting Part B)
1. API: create app/api/validate/route.ts (POST). Request body: { source: string, translated: string }. Response 200: { issues: Issue[] }. Response 400: { error: string } for invalid JSON, a missing or non-string field, an empty value after trim, or a value longer than MAX_CHARS. Call checkStructure as-is.
2. Put constants in lib/validate/limits.ts: MAX_CHARS = 1_000_000 and MAX_FILE_BYTES = 1_000_000. Add shared types ValidateRequest and ValidateResponse to lib/validate/types.ts (add only; do not change existing types).
3. UI: create app/components/ValidatorForm.tsx as a Client Component ("use client") that owns the textarea state, the status state, and the issues. Keep app/page.tsx a Server Component that renders it. Keep both labels "MD⇩" and the current placeholders unchanged (they are intentional).
4. Validate button: enabled only when both textareas are non-empty after trim and status is not loading. On click: status loading, then fetch POST /api/validate, then complete or error. Handle network failure, non-2xx, and invalid JSON in the response, each with a readable error message.
5. Results: render a simple list below the status panel showing level, code, message, and line (when present). Render plain text only; never use dangerouslySetInnerHTML. Show the level as a text label, not by color alone. Zero issues: show "No structure issues found".
6. Editing a textarea or uploading a file after a result resets status to idle and clears the issues.
7. Adapt ValidationStatusPanel minimally to its existing props. Make sure status changes are announced (aria-live) if they are not already.

## Part B — File upload
1. Add an upload control next to each textarea: a native <input type="file" accept=".md,.markdown,text/markdown"> with a proper <label>.
2. Read the file in the browser with file.text() (UTF-8, so Burmese text works). No server upload and no new dependency. The content replaces the textarea value and stays editable.
3. Client checks before reading: extension is .md or .markdown (case-insensitive); file.size <= MAX_FILE_BYTES; file is not empty.
4. On any failure (wrong type, too large, empty, read error) show an inline message near that control with role="alert". Do not change the textarea content.
5. Reset input.value after each selection so the same file can be chosen again.

## Constraints
- No new dependencies. No tests (test runner is not decided). No `any`. No `as` casts.
- Do not change checkStructure or the parser logic. If you think there is a bug, report it and stop. Do not fix it silently.
- Do not touch AGENTS.md. Do not commit or push.
- Keep the code simple enough for a junior developer to explain. Add short comments only where a line is not obvious.
- Check Route Handler conventions and request-body-size behavior against the installed Next.js docs (node_modules/next/dist/docs if present). If you cannot verify, write "not verified". Do not guess.

## Verification (run these and report actual results)
1. pnpm lint, pnpm exec tsc --noEmit, pnpm build.
2. Start the dev server and call the API with curl: (a) a valid pair that differs in one heading level; (b) two identical documents (expect issues: []); (c) malformed JSON; (d) a missing field; (e) an empty string. Report each status code and body.
3. If you cannot use a browser, say the UI states were not visually exercised.
Separate clearly: executed / hand-traced / not done.

## Report format (Burmese, technical terms in English)
1. Plan (before editing)
2. Files created and changed
3. Dependencies (expect none)
4. Command results
5. Decisions you made that this prompt did not specify
6. Unverified or uncertain items
```

## Confirmed
- Next task ကို Depar ရွေးထားပြီးဖြစ်ပါတယ်: UI/API wiring နဲ့ file upload

## Proposals (ကျွန်တော်ထည့်ထားတာ၊ ဒါတွေက decision မဟုတ်သေးပါ)
- Upload ကို browser ထဲမှာပဲ `file.text()` နဲ့ ဖတ်ပါမယ်။ Server upload မလုပ်ပါဘူး၊ dependency လည်း မလိုပါဘူး။
- Client Component (`ValidatorForm`) ကို သီးခြားခွဲပြီး `page.tsx` ကို Server Component အဖြစ် ထားပါမယ်။
- Input ပြောင်းရင် status ကို `idle` ပြန်ထားပါမယ်။ Stale result မမြင်ရအောင်ပါ။
- Server ဘက်မှာ input validation (400) ထည့်ပါမယ်။
- Curl နဲ့ API ကို တကယ် run ပြီး စစ်ပါမယ်။
- Error message ကို plain text နဲ့ ပြပါမယ်၊ `aria-live` ထည့်ပါမယ်။
- `limits.ts` ထဲက ကန့်သတ်ချက်အရေအတွက်တွေက ကျွန်တော် ရွေးထားတာပါ။

## Open questions
1. Limits (1 MB file, 1,000,000 chars) ကို သဘောတူလား၊ ပြင်မလား။
2. Route Handler request-body size limit အကြောင်း ကျွန်တော်မသေချာပါဘူး၊ OpenCode ကို installed docs နဲ့ စစ်ခိုင်းထားပါတယ်။

OpenCode report ပြန်ရရင် ChatGPT review ကို အရင်လုပ်ပြီးမှ ကျွန်တော့်ဆီ final audit ပို့ပါ။

---

## STEP 7

Patch ၄ ခုကို approve လုပ်ပြီး ဆုံးဖြတ်ချက် နှစ်ခုကိုလည်း Prompt ထဲ ထည့်ပေးထားတယ်။

## ဆုံးဖြတ်ချက် (Depar approve လုပ်ပြီး)
- **Fullscreen button** ကို ဖျောက်ဘူး၊ ထားမယ်။ Live ကိုပဲ ဖျောက်မယ်။
- **Ctrl/Cmd+Enter** က Draft editor ထဲမှာ မလိုဘူး။ ဒီစကားကို Draft editor အတွင်း Validate မစရဘူး လို့ နားလည်ထားတယ်။ မူလ textarea တွေရဲ့ shortcut ကိုတော့ မထိဘူး (Notion မှာ preserve လို့ confirm လုပ်ထားလို့)။ App တစ်ခုလုံးကနေ shortcut ကို ဖယ်ချင်တာဆိုရင် ပြောပါ၊ Prompt ပြောင်းမယ်။
- **`highlightEnable={false}`** fallback ကို မ approve လုပ်ရသေးဘူး။ Burmese caret မကိုက်ရင် OpenCode က report လုပ်ရုံပဲ။

## OpenCode Build Mode Prompt (patch ပါပြီးသား)

```markdown
# Task: Implement the Bottom-Collapsible Markdown Draft Editor

You are implementing one bounded feature in the existing Burmese Translation QA Studio repository.

**Mode: Build Mode.** Do not run another planning round. Read the required context and local docs, then implement directly. If a rule below says "stop and report", stop and report instead of improvising.

## 1. Project Rules
- Read `AGENTS.md` completely before editing. Do not modify it.
- Stack: Next.js App Router, React, TypeScript, Tailwind CSS, **pnpm only**.
- Before writing Next.js code, read the relevant docs under `node_modules/next/dist/docs/` (Client Components, lazy loading / `next/dynamic`, CSS imports). Follow the installed version's docs.
- The owner must be able to explain every part. Prefer the smallest understandable solution.
- Do not change the `MD⇩` labels or existing textarea placeholders.
- No branch, commit, push, or any Git operation that changes history.

## 2. Goal
Add a collapsible Markdown Draft Editor at the bottom of `ValidatorForm`, after the Validate button and shortcut hint, before the page footer. VS Code terminal-panel feel: collapsed by default, opened/closed by an accessible header button, normal document flow (not a fixed overlay or modal), existing zinc/cyan dark style, responsive.

Workflow is exactly: **Load → Draft Edit → Apply**.

## 3. Dependencies
Target versions:
`@uiw/react-md-editor@4.2.7`, `@uiw/react-markdown-preview@5.2.1`, `rehype-sanitize@6.0.0`

**Before installing**, run `pnpm view <pkg>@<version> peerDependencies dependencies` for all three and report the output.
Then install with pnpm:
`pnpm add @uiw/react-md-editor@4.2.7 @uiw/react-markdown-preview@5.2.1 rehype-sanitize@6.0.0`
**After installing**, run `pnpm why @uiw/react-markdown-preview`. It must resolve to a single version. If two versions appear, stop and report.

No other dependency. Do not change React, React DOM, Next.js, or unrelated versions. Report any peer conflict instead of forcing the install. (A pre-existing `eslint` peer warning is known; just note it.) Preserve and update `pnpm-lock.yaml`.

## 4. Component
Create exactly one new Client Component: `app/components/MarkdownEditorPanel.tsx`.

```ts
type MarkdownEditorPanelProps = {
  source: string;
  translated: string;
  isDisabled: boolean;
  onApply: (target: "source" | "translated", value: string) => void;
};
```

Local state only: `isOpen` (false), `draft` (""), `draftTarget` (`"source" | "translated" | null`, initially null). No custom hook, Context, reducer, or state library.

Keep the component mounted in `ValidatorForm` at all times. Draft and target must survive collapse/reopen.

## 5. Load Behaviour
Two buttons: `Load Source`, `Load Translated`.
- `Load Source`: copy current `source` prop into `draft`, set target `"source"`.
- `Load Translated`: copy current `translated` prop into `draft`, set target `"translated"`.
- Explicit snapshots only. No automatic sync with the textareas.
- Loading the other target replaces Draft and target.
- Show an indicator: `Editing Source Markdown` / `Editing Translated Markdown`.
- Before any Load: show a short instruction instead of the editor; Apply disabled.

## 6. Editor Integration
- Declare `dynamic(() => import("@uiw/react-md-editor"), { ssr: false, loading: ... })` at **module scope** with a simple loading fallback (plain text, no new dependency).
- Render the editor only when the panel is open AND a target is loaded.
- Props: `value={draft}`, `onChange={(v) => setDraft(v ?? "")}`, `preview="edit"`, `height={360}`, `disabled={isDisabled}`.
- Wrapper: `data-color-mode="dark"`.
- Use the built-in Edit/Preview commands. **Keep the Fullscreen button (approved by the owner).** Hide only the Live command via `commandsFilter`, matching `command.name === "live"`. Never filter by `keyCommand`: Edit, Live and Preview share the same `keyCommand`.
- No custom toolbar.
- **Verify before using**, by reading the installed package's `.d.ts`/source:
  (a) `disabled` is a valid prop of the editor;
  (b) the Live command's `name` is `"live"`.
  If either is different, stop and report.
- Preview security:
  `previewOptions={{ rehypePlugins: [[rehypeSanitize]] }}`
  Never use `dangerouslySetInnerHTML`; never add an unsanitized preview. Do not loosen the sanitize schema. Expect that raw HTML is stripped and code blocks may lose syntax colors. That is not a bug.
- Do not add `highlightEnable` or any other extra editor prop.

## 7. Panel Accessibility
- Native `<button type="button">` header with `aria-expanded` and `aria-controls`.
- The controlled content wrapper always exists with a stable `id`. Collapse it with the HTML `hidden` attribute (do not unmount the wrapper).
- Keyboard-visible focus styles; no new icon package; no horizontal overflow on mobile.
- After Apply, keep the panel open and keep Draft and target.

## 8. Parent Integration (`ValidatorForm.tsx`)
Modify only what is required. `ValidatorForm` stays the source of truth for `source` and `translated`. Keep both textareas unchanged.

Add a small handler:
- target `"source"` → existing `setSource` only
- target `"translated"` → existing `setTranslated` only
- then call the existing `resetResult()`.

Pass `source`, `translated`, and `status.kind === "loading"` as `isDisabled`.

While loading: disable both Load buttons, Apply, and the editor (`disabled`). The panel may still be collapsed/expanded. Do not change the original textareas' loading behaviour.

Apply must NOT: call `handleValidate`, hit `/api/validate`, trigger validation, submit a form, change the other textarea, clear or replace upload filename metadata, or add persistence/autosave.

**Form and shortcut safety:**
- Check whether `ValidatorForm`'s root is a `<form>` and where the existing `Ctrl/Cmd+Enter` handler is attached. Report both.
- Every button you add must be `type="button"`.
- Ctrl/Cmd+Enter inside the Draft editor must NOT start validation. The owner does not need that shortcut there. The existing shortcut for the original textareas must keep working unchanged.
- If the shortcut bubbles from the editor, the only allowed fix is stopping it inside `MarkdownEditorPanel.tsx` (e.g. `onKeyDown` on the panel wrapper that calls `stopPropagation()` for Ctrl/Cmd+Enter). Do not edit the shortcut logic in `ValidatorForm`. If a toolbar button submits the form, report it and fix it only by moving the panel outside the `<form>` element if that is a minimal change; otherwise stop and report.

## 9. CSS Imports
In `app/layout.tsx`, import once:
```tsx
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
```
Keep `globals.css`, fonts, metadata and layout behaviour unchanged.

## 10. Out of Scope
Validation API / `app/api/validate/route.ts`; `lib/validate/`; original textarea labels, placeholders, upload, drag-and-drop, counters, existing shortcut; result rendering and status panel; CLI parity; request-body size; test framework or new test files; database, browser storage, autosave; the stale-validation-response issue. No unrelated refactors or reformatting.

## 11. Verification
1. `pnpm lint`
2. `pnpm exec tsc --noEmit`
3. `pnpm build`
4. `git diff --check` and `git status --short`
5. Review the full diff: only the 5 expected files changed (`package.json`, `pnpm-lock.yaml`, `app/layout.tsx`, `MarkdownEditorPanel.tsx`, `ValidatorForm.tsx`). `AGENTS.md`, labels and placeholders unchanged.

Do not invent a `test` script or install a test runner.

If a browser is available, verify manually:
- Panel starts collapsed; Draft and target survive close/reopen.
- Both Load buttons copy the exact current textarea value; the target indicator changes.
- Edit and Preview work with Burmese, headings, GFM tables, links, fenced code.
- **Burmese in Write mode:** type, select and edit Burmese text; check caret/selection alignment and line wrapping. If misaligned, report. Do not change the editor config.
- **Fullscreen button:** enter and exit; the page is not left locked or broken.
- Apply to Source changes Source only; Apply to Translated changes Translated only; stale result is cleared; no request to `/api/validate`.
- Only the existing Validate button starts validation.
- **Ctrl/Cmd+Enter with focus inside the Draft editor does not start validation; toolbar clicks do not submit or validate.**
- Load, Edit and Apply are disabled during validation loading.
- **XSS in Preview** (all must be neutralised): `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>`, `[x](javascript:alert(1))`, `<iframe src="javascript:alert(1)"></iframe>`.
- Toolbar icons are aligned under Tailwind preflight.
- Existing filenames, controls, counters and placeholders are intact; no horizontal overflow at mobile and desktop widths.

If a command fails, fix only issues within this feature's scope. Never bypass TypeScript errors, remove sanitization, or add unrelated packages.

## 12. Final Report
List: files created/changed; exact installed versions plus the `pnpm view` and `pnpm why` output; short component/data-flow explanation; `ValidatorForm` root element and shortcut attach point; the result of each command (actual output); browser checks performed vs **not verified**; any remaining issues or uncertainty. Never claim a command or check that was not actually run.
```

## Notion
ဒီ decision နှစ်ခုကို Notion မှာ မရေးရသေးဘူး။ ရေးမယ်ဆိုရင် Decision Log ရဲ့ "Confirmed bounded task — Markdown Draft Editor" အောက်မှာ ဒီစာကြောင်း ထည့်ဖို့ အကြံပြုတယ်။

> Audit patches approved (2026-12-19). Fullscreen button stays. Ctrl/Cmd+Enter must not start validation inside the Draft editor; the existing textarea shortcut is unchanged.

OpenCode ပြီးရင် ChatGPT review အတွက် diff နဲ့ command output ကို ပေးပါ။ ပြီးရင် ကျွန်တော် final audit လုပ်မယ်။
```
---

