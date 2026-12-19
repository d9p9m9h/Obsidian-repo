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
## STEP 10

Notion hub, GitHub repo နဲ့ project notes တွေကို အရင်ဖတ်ပါမယ်။

Repository ရဲ့ လက်ရှိ HEAD၊ tree နဲ့ အဓိက source ဖိုင်တွေကို ဖတ်ပါမယ်။

npm registry ကို တိုက်ရိုက်စစ်ပြီး package versions တွေကို ကိုယ်တိုင်အတည်ပြုပါမယ်။

Mermaid 12.4.1 security advisories နဲ့ Noto Sans Myanmar font license ကို စစ်နေပါတယ်၊ ပြီးရင် plan ကို ရေးပေးပါမယ်။

Notion pages ၄ ခု၊ GitHub repo နဲ့ npm packages တွေကို တကယ်စစ်ပြီးပါပြီ။ ဒါက architecture proposal နဲ့ Task 1 prompt ပါ။ Code မရေးသေးပါဘူး။

**ဖတ်ထားတာ**
- Notion: Hub (Snapshot + Confirmed Decisions), Decision Log & Open Questions, Technical Guardrails & Architecture, Project Charter & Requirements။ AI Roles, OpenCode Workflow, ChatGPT Review, Parked Ideas ကို မဖတ်ရသေးပါ။
- GitHub: `main` HEAD `2d02c5d` (ဒီနေ့စစ်ပြီး၊ baseline နဲ့တူ)။ ဖတ်တဲ့ဖိုင်တွေက `package.json`, `next.config.ts`, `layout.tsx`, `ValidatorForm.tsx`, `MarkdownEditorPanel.tsx`, `ValidationLoading.tsx`, `AGENTS.md` နဲ့ folder listing ပါ။ `lib/validate/*`, `globals.css`, `page.tsx` ကို မဖတ်ရသေးပါ။
- npm registry နဲ့ package tarball တွေကို ကိုယ်တိုင်စစ်ထားတယ်။
- Build, test, browser run မလုပ်ရသေးပါ (not verified)။ Local `node_modules` လည်း မစစ်ရပါ။

## အဖြေအကျဉ်း
Task ၃ ခုခွဲဖို့ အကြံပြုပါတယ် (Proposal)။

1. **Task 1:** Guide Preview (Q6)၊ diagram မပါသေး။ Diagram ပြဖို့ surface ဖြစ်လာမယ်။
2. **Task 2:** D2 rendering နဲ့ test runner။ Guide ရဲ့ ၇၅–၈၀% က D2 ဖြစ်ပြီး risk အကြီးဆုံးလည်း ဖြစ်လို့ အရင်လုပ်တာ ကောင်းပါတယ်။
3. **Task 3:** Mermaid rendering။ Task 2 ရဲ့ sanitize/font pipeline ကို ပြန်သုံးလို့ အသေးဖြစ်မယ်။

Interview က 2026-12-24 ဖြစ်လို့ ၅ ရက်ပဲ ကျန်ပါတယ်။ Task 1 prompt ကို အောက်မှာ ပြင်ထားပါတယ်။ စမယ်ဆိုရင် အောက်က Open question ၂ ခုကို အရင်ဖြေပေးပါ။

## Confirmed facts (ဒီ session မှာ စစ်ပြီး)
- Stack က Next.js `16.5.3`, React `19.3.1`, pnpm ပါ။ Test runner မရှိသေးဘဲ `lint` script ပဲရှိတယ်။
- `next.config.ts` မှာ Turbopack, `cacheComponents: true`, `partialPrefetching` ရှိတယ်။ CSP သို့မဟုတ် headers config မရှိသေးပါ။
- `ValidatorForm` က `status.kind === "loading"` အချိန်မှာ textareas ကို unmount လုပ်တယ်။ Source/Translated state ကတော့ parent မှာရှိလို့ မပျောက်ပါ။
- `ValidationLoading` ထဲမှာ စာသား ("Validating Markdown… / Checking document structure") ကို hardcode ထားတယ်။ Guide အတွက် ပြန်သုံးရင် prop အသေးလေး လိုမယ်။
- `@uiw/react-markdown-preview@5.2.1` နဲ့ `rehype-sanitize` က direct dependency အဖြစ် ရှိပြီးသားပါ။ Guide Preview မှာ dependency အသစ် မလိုနိုင်ပါဘူး။
- **D2:** `@d2lang/d2@0.4.0` (npm `latest`၊ 2026-12-09 ထုတ်) ရဲ့ `dist/wasm/d2.wasm` ထဲမှာ `v0.11.0` string ပါတယ်။ `v0.1x.y` pattern ကနေ တွေ့တာ ဒီတစ်ခုတည်းပါ။ `index.d.ts` ကလည်း `version()` က WASM ထဲက D2 core version ပြန်ပေးတယ်လို့ ဖော်ပြတယ်။ Browser မှာ တကယ် run မစစ်ရသေးလို့ Task 2 မှာ `await d2.version()` ရလဒ်ကို report ခိုင်းပါမယ်။ `0.1.33` / `0.1.34` / `0.2.0` / `0.3.0` ကတော့ D2 core ဘာဗားရှင်း မစစ်ရပါ။
- **D2 browser build:** `dist/browser/index.js` က ≈5.9 MB ပါ။ Worker ကို blob URL နဲ့ default ဖန်တီးတယ်၊ `import.meta` မသုံးဘူး။ ဒါပေမဲ့ Turbopack အောက်မှာ အလုပ်လုပ်မလုပ် မစစ်ရသေးပါ။ README အရ CSP `worker-src 'self'` သုံးရင် `workerURL` option နဲ့ same-origin worker ဖိုင် လိုတယ်။ WASM compile ကိုလည်း CSP က ခွင့်ပြုရမယ်။
- **D2 font:** render option `fontRegular` / `fontBold` / `fontItalic` / `fontSemibold` က `.ttf` bytes (`Uint8Array`) ကိုပဲ လက်ခံတယ်လို့ `index.d.ts` မှာရေးထားတယ်။
- **Mermaid:** `12.4.1` ရှိတယ် (2026-12-01)။ ဒါပေမဲ့ npm `latest` က `13.0.0` (2026-12-16) ဖြစ်နေပြီ။ Engines က Node `>=22.12.0` ပါ။ Mermaid က `dompurify ^3.4.17` ကို ကိုယ်ပိုင် dependency အဖြစ် သုံးတယ်။
- **DOMPurify:** `3.5.1` က types ကိုယ်တိုင်ပါတယ် (`@types/dompurify` မလို)။
- **Noto Sans Myanmar:** `@fontsource/noto-sans-myanmar@5.3.1` က OFL-1.1 ပါ။ ဒါပေမဲ့ woff/woff2 ပဲပါပြီး TTF မပါပါ။

## Findings (Depar ဆုံးဖြတ်ချက်အပေါ် သက်ရောက်တာ)
1. **Font + `<img>` + Mermaid:** SVG ကို `<img>` နဲ့ပြရင် browser က external resource တွေကို မဖတ်ပါဘူး။ Page ရဲ့ `@font-face` ကိုလည်း မသုံးနိုင်ဘူးလို့ ကျွန်တော် နားလည်ထားတယ်။ ဒါက web-platform behavior ဖြစ်ပြီး ဒီ repo မှာ မစမ်းရသေးပါ။ ဒါကြောင့် Mermaid အတွက် font ကို SVG ထဲမှာ `data:` URI နဲ့ embed လုပ်ဖို့ လိုနိုင်တယ်။ `foreignObject` (HTML labels) ကို DOMPurify က ဖယ်နိုင်လို့ `htmlLabels: false` လိုနိုင်တယ်။ D2 က font ကို SVG ထဲ ထည့်ပေးမလားဆိုတာ မစစ်ရသေးပါ။ ဒါတွေကို Task 2/3 မှာ browser test နဲ့ OpenCode ကို သက်သေပြခိုင်းပါမယ်။
2. **Mermaid advisories:** 2026 မှာ Mermaid advisory တွေ ရှိတယ် (XY chart DoS, Gantt DoS, CSS sibling-selector escape, config prototype pollution)။ `12.4.1` ထိမထိ မစစ်ရသေးပါ (not verified)။ Task 3 မှာ `pnpm audit` run ခိုင်းပါမယ်။ Mermaid က main thread မှာ render လုပ်လို့ DoS type ကို ပိတ်ထားဖို့ကို Depar က Task 3 မတိုင်ခင် ဆုံးဖြတ်ရမယ့် scope မေးခွန်း ဖြစ်လာနိုင်ပါတယ်။
3. **Vercel Node:** Mermaid `12.4.1` ကို Node `>=22.12` လိုတယ်။ Deployment plan မှာ Node version ကို မ pin ရသေးတာနဲ့ ချိတ်ပြီး build log မှာ စစ်ရပါမယ် (needs verification)။
4. **Guide files:** `markdown-syntax-guide.md` နဲ့ `diagram-syntax-guide.md` က repo ထဲမှာ မရှိပါ။ Notion ထဲမှာလည်း မတွေ့ပါ။

## Guide ရဲ့ Mermaid version ရည်ညွှန်းချက်
`diagram-syntax-guide.md` ကို မတွေ့ရလို့ section တိတိကျကျ မထုတ်နိုင်သေးပါ (not verified)။ ဖိုင်ကို chat ထဲ upload လုပ်ပေးပါ။ `v13`, `13.x`, `mermaid@13` ပါတဲ့နေရာတွေနဲ့ 12.4.1 မှာ မရှိတဲ့ feature တွေကို ရှာပြီး အနည်းဆုံး ပြင်ချက်ကို proposal အဖြစ် ပြပါမယ်။ Guide ကို ကိုယ့်ဘာသာ မပြင်ပါ။

## Open questions (Depar ဆုံးဖြတ်ရန်)
- **Q-A:** Diagram render က ဘယ်မှာပြမလဲ?
  - (A) Guide Preview ပဲ။
  - (B) Guide Preview + Markdown Draft Editor ရဲ့ Preview ပါ။
  - ကျွန်တော့်အကြံက (A) ပါ။ Q7 မှာ "original Markdown source" လို့ ပြောထားလို့ အဓိပ္ပါယ် မရှင်းပါ။ (B) က Draft Editor internals ကို ထိတာမို့ task ကြီးလာမယ်။
- **Q-B:** Guide ၂ ဖိုင်ကို repo ထဲ ဘယ်လိုထည့်မလဲ? ကျွန်တော့်အကြံက `content/guides/` အောက်မှာ မပြင်ဘဲ ထည့်ဖို့ပါ။ Depar က commit လုပ်ပါ။

## Task 1 အတွက် OpenCode prompt (Proposal)
Steps 7–9 လိုပဲ Build Mode တစ်ခါတည်းနဲ့ proposal ရေးပြီး ဆက်လုပ်ခိုင်းထားပါတယ်။ OpenCode usage ကန့်သတ်ချက်ကြောင့်ပါ။ ဒါကို သဘောမတူရင် ပြောပါ။

```
ROLE
မင်းက d9p9m9h/qa-studio မှာ အလုပ်လုပ်တဲ့ coding agent။ ဒီတစ်ခါ bounded task တစ်ခုတည်း — Guide Preview (Q6)။
Diagram rendering (D2/Mermaid) မပါသေး။ d2/mermaid code block တွေက ပုံမှန် code block အဖြစ်ပဲ ပြမယ်။

အရင်လုပ်ရမယ့်အရာ (ဖိုင်မပြင်ခင်)
1. AGENTS.md ကို ဖတ်။
2. node_modules/next/dist/docs/ ထဲက သက်ဆိုင်ရာ guide တွေကို ဖတ် (Server/Client Components, cacheComponents,
   static file / content loading)။ Installed Next.js version ကို report ထဲပြော။ မသေချာတာကို မှန်းမရေးနဲ့။
3. ValidatorForm.tsx, MarkdownEditorPanel.tsx, ValidationLoading.tsx, ValidationStatusPanel.tsx,
   app/page.tsx, app/globals.css ကိုဖတ်ပြီး လက်ရှိ UI ကို နားလည်ပါ။
4. Precondition: content/guides/markdown-syntax-guide.md နဲ့ content/guides/diagram-syntax-guide.md ရှိရမယ်
   (Depar ထည့်ပြီးသား၊ မပြင်ထားဘူး)။ မရှိရင် ရပ်ပြီး ပြော။ ဖိုင်အသစ်မဖန်တီးနဲ့၊ guide content မပြင်နဲ့။
5. UI proposal ကို ၁၀ line အတွင်း ရေးပြ (selection control နေရာ၊ textarea ကိုပြန်သွားတဲ့ နည်း၊ guide နှစ်ခု ပြောင်းတဲ့နည်း၊
   layout/scroll/responsive)။ ပြီးရင် Depar ကိုမစောင့်ဘဲ ဆက် implement လုပ်။ Confirmed decision နဲ့ ကွဲလွဲမှသာ ရပ်ပြီးမေး။

CONFIRMED FLOW (Q6)
- User က guide ကို ရွေးတယ်။
- လက်ရှိ ValidationLoading animation ပြတယ်။
- Loading ပြီးရင် ရွေးထားတဲ့ guide ကို Markdown Preview အဖြစ် Source / Translated textareas နေရာ (အပေါ်က area အတူတူ) မှာ ပြတယ်။

OpenCode ဆုံးဖြတ်ခွင့်ရှိတာ
- Guide selection control နဲ့ နေရာ၊ textarea ပြန်သွားတဲ့ interaction၊ guide switching၊ preview layout/scroll/responsive။
- Guide ဖိုင်ဖတ်နည်း (build-time/server-side)။ Runtime network fetch မသုံးနဲ့။ Dependency အသစ်မထည့်နဲ့။
  pnpm build + pnpm start မှာ ဖိုင်တွေ ပါမပါ ပြန်စစ်။
- Loading ကြာချိန်: ရွေးပြီး report မှာ ဂဏန်းအတိအကျ ပြော။ prefers-reduced-motion ကို မထိခိုက်စေနဲ့။
- ValidationLoading ရဲ့ hardcode စာသားကို prop (default = လက်ရှိစာသား) နဲ့ ပြောင်းလို့ရတယ်။ Validate flow ရဲ့ ပုံစံမပြောင်းစေနဲ့။

Constraints
- pnpm only။ New dependency မလိုသင့်ဘူး — လိုတယ်ထင်ရင် ရပ်ပြီး ရှင်းပြ။
- Guide render မှာ @uiw/react-markdown-preview + rehype-sanitize ကိုသုံး။ dangerouslySetInnerHTML မသုံးနဲ့။
  CSS ကို layout.tsx မှာ import ပြီးသား — ထပ်မ import နဲ့။
- Source / Translated state, upload, drag-drop, counter, Validate, Ctrl/Cmd+Enter, MD⇩ label, placeholder,
  Markdown Draft Editor ကို မပြောင်းနဲ့။ Guide ကြည့်နေတုန်း Validate/draft ကို ဘယ်လိုဆောင်ရွက်မလဲ ရွေးပြီး ရှင်းပြ။
- lib/validate/*, app/api/validate/route.ts, AGENTS.md, test runner, diagram rendering — မထိနဲ့။
- Unrelated refactor မလုပ်နဲ့။ ValidatorForm.tsx ကို မလိုအပ်ဘဲ မကြီးစေနဲ့ (component အသေးခွဲပါ)။

VERIFICATION (တကယ်လုပ်တာကိုပဲ report)
pnpm lint, pnpm exec tsc --noEmit, pnpm build, git diff --check, diff အပြည့်အစုံ review။
Browser (production build): guide ရွေး → loading → preview; textarea ပြန်သွားရင် Source/Translated ထဲက စာမပျောက်;
guide နှစ်ခု ပြောင်း; Validate အရင်အတိုင်း အလုပ်လုပ်; Draft Editor မထိခိုက်; 375/752/1440px မှာ horizontal overflow မရှိ;
reduced-motion; console error 0; keyboard focus; Burmese စာဖတ်လို့ရ။ မစစ်ရတာကို "not verified" လို့ ရေး။

FINAL REPORT
ရွေးခဲ့တဲ့ UI design + အကြောင်းပြချက်၊ guide ဖတ်နည်း၊ loading ကြာချိန်၊ ပြောင်းတဲ့ဖိုင်စာရင်း၊ လုပ်ခဲ့တဲ့ check အတိအကျ၊
မသေချာတာ/ကန့်သတ်ချက်။ Depar က code ကို ရှင်းပြနိုင်ရမယ် — ရှုပ်ရင် ရိုးရှင်းအောင်လုပ်။
```

## Notion
ဒီအချက်တွေကို Decision Log ထဲ မှတ်ဖို့ အကြံပြုပါတယ် (မရေးသေးပါ၊ Depar ခွင့်ပြုမှ ရေးမယ်):

- `@d2lang/d2@0.4.0` က `v0.11.0` ရှိကြောင်း အထောက်အထား။
- Mermaid npm `latest` က `13.0.0` ဖြစ်ပြီး target က `12.4.1`။
- D2 font က TTF လိုတာနဲ့ fontsource မှာ TTF မပါတာ။

Steps 7–9 ရဲ့ final audit ကတော့ ဒီ task နဲ့မရောဘဲ သီးခြားလုပ်ပါမယ်။

Q-A နဲ့ Q-B ကိုဖြေပြီး `diagram-syntax-guide.md` ကို upload လုပ်ပေးပါ။ Task 1 ကို ဆက်သွားလို့ရပါပြီ။

---

## STEP 11

Task 1 ရဲ့ review notes၊ guide ထဲက Mermaid corrections နဲ့ Task 2/3 prompt ၂ ခုပါပါတယ်။

## Task 1 အပေါ် ကျွန်တော့်အနေနဲ့ စစ်နိုင်သေးတာ

Report ကိုပဲ ဖတ်ရသေးပါတယ်။ Code ကို commit/push မလုပ်ရသေးလို့ GitHub မှာ ကိုယ်တိုင်မစစ်နိုင်သေးပါ (not verified)။ ChatGPT ရဲ့ primary review ပြီးမှ final audit လုပ်ပါမယ်။ Review မှာ ဒီ ၄ ချက်ကို အထူးကြည့်စေချင်ပါတယ်။

- Documentation button က hover/focus နဲ့ ပေါ်တာမို့ touch ဖုန်းမှာ hover မရှိပါဘူး။ တကယ့်ဖုန်းမှာ နှိပ်လို့ရလား စစ်ပါ။
- အရင်ရှိနေတဲ့ `.led-board:hover .led-track` pause rule ကို ဖယ်ထားတယ်။ Existing behavior ပြောင်းတာမို့ Depar လက်ခံ/မခံ ဆုံးဖြတ်ရမယ့်အချက်ပါ။
- Reduced-motion ကို emulate မလုပ်ရသေးပါ။ Visual inspection လည်း မလုပ်နိုင်ခဲ့ပါ။ Depar ကိုယ်တိုင် ကြည့်ပေးပါ။
- Loading gate က 2000 ms ဖြစ်ပြီး wall-clock 2.86–3.20 s ရှိတယ်။ Q6 မှာ duration မသတ်ထားလို့ ခွင့်ပြုထားပါတယ်။ Depar သဘောကျရင် ဆက်သုံးပါ။

## `diagram-syntax-guide.md` နဲ့ Mermaid 12.4.1

Mermaid 12.4.1 package ကို ကိုယ်တိုင်ဖွင့်စစ်ထားပါတယ် (config types နဲ့ bundled code)။ Guide ကို မပြင်သေးပါ၊ ပြင်ချက်တွေက proposal ပါ။ Line number တွေက upload လုပ်တဲ့ဖိုင်ပေါ်မှာ ဖြစ်ပါတယ်။

|Line|ပြဿနာ|အနည်းဆုံးပြင်ချက်|
|---|---|---|
|840–847|"Mermaid v13.0.0 အပြောင်းအလဲ" block က v13 အကြောင်း (`@mermaid-js/core`, html-labels plugin, `curve` default `rounded`, `maxEdges` 5,000) ပါ။ 12.4.1 bundle မှာ `maxEdges: 500` ကို တွေ့ပါတယ် (verified)။|Heading ကို 12.4.1 မှတ်ချက်အဖြစ် ပြောင်းပါ။ v13 အပြောင်းအလဲတွေကို "QA Studio target မဟုတ်" လို့ တစ်ကြောင်းပဲ ထားပါ။|
|846|`securityLevel` မှာ `'stricter'` လို့ ရေးထားတယ်။ 12.4.1 types မှာ `'strict' \| 'loose' \| 'antiscript' \| 'sandbox'` ပဲရှိပြီး `strict` က default ပါ (verified)။|`stricter` ကိုဖယ်ပြီး 12.4.1 option များနဲ့ ညှိပါ။ `strict` မှာ ခွင့်ပြုတဲ့ link အမျိုးအစား စာသားကိုတော့ မစစ်ရသေးပါ။|
|847, 958, 1128|mermaid.live က v13 ကို run နေတာမို့ အဲဒီမှာ စမ်းတာက 12.4.1 ကို မသက်သေပြပါ။|"live editor က 12.4.1 မဟုတ်နိုင်" လို့ မှတ်ချက်ထည့်ပါ။ Task 3 ရဲ့ per-block ရလဒ်ကို အစားထိုးသက်သေအဖြစ်သုံးပါ။|
|1129, 1141|v12→v13 migration link နဲ့ review note ပါ။|Background reference အဖြစ်ပဲ ထားပြီး target မဟုတ်ကြောင်း ရေးပါ။|
|1135, 1136|"v12 လား v13 လား မသေချာ" နဲ့ "Mermaid v13 SVG" လို့ရေးထားတယ်။|"Mermaid 12.4.1 (Depar confirmed)" လို့ ပြောင်းပါ။|

အဆင်ပြေတာတွေက ဒီလိုပါ။ `v11.17.0+` collapsed subgraph (`view: collapsed`) ကို 12.4.1 bundle ထဲမှာ တွေ့ပါတယ်။ `v11.3.0+` named shapes နဲ့ edge IDs ကို 12.4.1 မှာ တွေ့မတွေ့ မစစ်ရသေးပါ။ Task 3 မှာ စစ်ခိုင်းပါမယ်။ Line 6, 643, 655, 818, 1074 က "Planned" status ပါ။ Version ပြဿနာမဟုတ်ပါဘူး။ Task 2/3 ပြီးမှ ပြင်ရင် မှန်ပါမယ်။ ဒါကြောင့် guide ပြင်တာကို implementation ပြီးမှ တစ်ခါတည်း လုပ်ဖို့ အကြံပြုပါတယ်။

## ဆုံးဖြတ်ချက် ၂ ခု

- **Q-C (Task 2 မတိုင်ခင်):** Diagram block ပြပုံကို ဆုံးဖြတ်ပါ။
    - Proposal: source code block ကို မဖယ်ဘဲ rendered diagram ကို အောက်မှာ ထပ်ပြမယ်။
    - Syntax guide မို့ source ကိုလည်း လေ့လာရပါမယ်။ Error ဖြစ်ရင်လည်း source မပျောက်ပါဘူး။ Q7 ရဲ့ "source မပြောင်းရ" နဲ့ ကိုက်ပါတယ်။
    - Diagram တစ်ခုတည်းပြတဲ့ ရွေးချယ်စရာလည်း ရှိပါတယ်။ အောက်က Task 2 prompt မှာ proposal ကို default အဖြစ် ထည့်ထားပါတယ်။ သဘောမတူရင် ပြောပါ။
- **Q-D (Task 3 မတိုင်ခင်):** Mermaid renderer ကို `flowchart`/`graph` ပဲ ခွင့်ပြုမလား။
    - Proposal: ခွင့်ပြုပါ။ Guide scope နဲ့ ကိုက်ပြီး ရှင်းပြရလွယ်ပါတယ်။ 2026 Mermaid advisory ထဲက XY chart / Gantt DoS လို့ ကြားထားတဲ့ အမျိုးအစားတွေလည်း ဘေးဖယ်နိုင်ပါတယ်။
    - Advisory တွေက 12.4.1 ကို ထိတယ်ဆိုတာ မစစ်ရသေးပါ (not verified)။

## Task 2 prompt — D2 + shared pipeline

Task 1 ကို ChatGPT review ပြီး commit/push လုပ်ပြီးမှ run ပါ။

```
ROLE
QA Studio (d9p9m9h/qa-studio) မှာ Task 2/3 — D2 diagram rendering + shared diagram pipeline။
Task 1 (Guide Preview) ပြီးပြီ။ Mermaid ကို ဒီ task မှာ မထိနဲ့ (mermaid block တွေက ပုံမှန် code block အတိုင်းပဲ)။

အရင်လုပ်ရန် (ဖိုင်မပြင်ခင်)
1. AGENTS.md ဖတ်။ node_modules/next/dist/docs ထဲက သက်ဆိုင်ရာ (Client Components, lazy loading, Turbopack) ဖတ်။
2. GuidePanel.tsx, guide-catalog.ts, next.config.ts နဲ့ @uiw/react-markdown-preview ရဲ့ Props .d.ts ကိုဖတ်ပါ။
   Code block ကို ဘယ်လို intercept မလဲ ရွေး (components override စသည်)။ rehype-prism-plus က code ကို မပြောင်းမီ detect ရမယ်။
   ရွေးချယ်မှု + အကြောင်းပြချက်ကို ၁၀ line အတွင်း ရေးပြပြီး ဆက်လုပ်။

CONFIRMED (ပြောင်းလို့မရ)
- Surface: Guide Preview သာ။ Markdown Draft Editor preview မထိနဲ့။
- D2 target = language v0.11.0 (npm wrapper version နဲ့ မတူနိုင်)။
- Browser-side only: WASM + Worker။ Server route မရှိ။
- SVG: DOMPurify sanitize → Blob URL → <img>။ Source နဲ့ generated SVG အားလုံး untrusted။
- Burmese label: Noto Sans Myanmar bundle၊ license စစ်။
- Render-only MVP။ Edit / pan-zoom / export / theme မထည့်။
- Existing validation မထိနဲ့။ content/guides/* မပြင်နဲ့။
- [Q-C default] source code block ကို မဖယ်ဘဲ အောက်မှာ rendered diagram ပြ။

Claude ကိုယ်တိုင်စစ်ထားတာတွေ (မင်းလည်း ပြန်အတည်ပြု)
- @d2lang/d2@0.4.0 (npm latest၊ 2026-12-09) ရဲ့ dist/wasm/d2.wasm ထဲမှာ "v0.11.0" string ရှိ။ API မှာ version() ရှိ။
  → exact pin 0.4.0။ Install ပြီး `await d2.version()` ရလဒ်ကို report။ v0.11.0 မဟုတ်ရင် ရပ်ပြီး escalate။
- dist/browser/index.js ≈ 5.9 MB။ Worker ကို blob URL နဲ့ default ဖန်တီး၊ README က CSP အတွက် workerURL option ပြောတယ်။
  → d2 block ရှိမှသာ dynamic import လုပ်။ site-wide CSP မထည့်နဲ့ (လက်ရှိ CSP မရှိ)။
  → Turbopack မှာ မအလုပ်လုပ်ရင် evidence ပြပြီး ရပ်။ Bundler မပြောင်းနဲ့။
- D2 font options (fontRegular / fontBold / fontItalic / fontSemibold) က .ttf bytes (Uint8Array) ကိုပဲ လက်ခံ။
  @fontsource/noto-sans-myanmar@5.3.1 က OFL-1.1 ဒါပေမဲ့ woff/woff2 သာပါ → D2 အတွက် မသုံးနိုင်။
- dompurify 3.5.1 က types ကိုယ်တိုင်ပါ (@types မလို)၊ license MPL-2.0 OR Apache-2.0။

IMPLEMENTATION
A. Diagram block component (lang prop generic၊ ဒီ task မှာ d2 ပဲ)
   - States: loading (block တစ်ခုချင်း), empty source, error (D2 error message ပြ၊ source မပျောက်), success။
   - Guide မှာ d2 block ~22 ခုရှိ (guide ကိုယ်တိုင်ပြောတာ၊ ရေတွက်ပြန်စစ်)။ D2 instance တစ်ခုပဲ lazy-create၊
     render တွေ serialize/limit၊ unmount/stale render cancel၊ Blob URL revoke။ ဘာကြောင့်ရွေးသလဲ ရှင်း။
   - <img> မှာ အဓိပ္ပာယ်ရှိတဲ့ alt။ Wide diagram က container အတွင်း scroll (body မဟုတ်)။
B. sanitizeSvg(svg: string): string (သင့်တော်တဲ့ lib/ folder) — DOMPurify SVG support။
   Exact options ကို node_modules ထဲ DOMPurify README/types နဲ့ အတည်ပြု (မမှန်းနဲ့)။
   STOP rule: sanitize က D2 output ကို ပျက်စီးစေရင် (ဥပမာ <style> သို့မဟုတ် foreignObject ပျောက်)
   config မလျှော့နဲ့။ ဘယ် block၊ ဘာပျောက်လဲ evidence နဲ့ report ပြီး ရပ်။
C. Font: official Noto Sans Myanmar TTF ကိုရှာ။ Exact file/version/source URL ကို report၊ OFL license text ကို font နားမှာ ထည့်။
   Glyph coverage (Myanmar + Latin + digits) စစ်။ Latin မပါရင် font တိတ်တိတ်ရောမသုံးနဲ့ — escalate။
   Same-origin static asset အဖြစ် public/ မှ load၊ D2 render options ကို ပေး။ ဘယ် weight မှာ ဘာဖိုင်သုံးလဲ ရှင်း။
   စစ်ရန်: D2 က font ကို SVG ထဲ embed လုပ်လား? <img> ထဲက SVG က page ရဲ့ @font-face ကို မသုံးနိုင်ဘူးလို့ Claude နားလည်တယ်၊
   တကယ်စမ်းပြီး အတည်ပြု/ချေပ။ Burmese label ဖတ်လို့ရလား DOM/SVG နဲ့ စစ်၊ မမြင်ရတဲ့ visual ကို "Depar စစ်ရန်" လို့ ထား။
D. Tests: runner ကို ကိုယ်ရွေး (pnpm၊ devDependency၊ ပေါ့တာ၊ `pnpm test` script၊ rationale ပါ)။
   Unit: sanitizeSvg (script, onload, javascript: href, external image/use, foreignObject), code-block lang detection,
   Blob URL lifecycle (လက်တွေ့ဖြစ်ရင်)။ WASM render ကို jsdom မှာ မစမ်းနိုင်ရင် browser check နဲ့ကာပြီး အကြောင်းပြော။
E. Compiler-level verification: guide ထဲက d2 block အားလုံးကို render စမ်းပြီး block တစ်ခုချင်း pass/fail + error text ဇယား။
   Guide ကတမင်ထည့်ထားတဲ့ invalid example နဲ့ တကယ့်ပြဿနာကို ခွဲ။ Guide မပြင်နဲ့ — ပြင်ရမယ့်စာရင်းပဲပေး။

မလုပ်ရ
Mermaid, edit/pan-zoom/export/theme, Draft Editor preview, lib/validate/*, server route, site CSP, guide ပြင်ခြင်း,
unrelated refactor, AGENTS.md၊ Security ကို မလျှော့။

VERIFICATION (တကယ်လုပ်တာပဲ report)
pnpm lint, tsc --noEmit, pnpm test, pnpm build, git diff --check, diff review။
pnpm start browser: d2 ပါ guide → render; invalid d2 (local test string၊ commit မလုပ်) → error ပြ + source မပျက်;
375/752/1440px overflow မရှိ; console error 0; Task 1 flow (guide ဖွင့်/ပြောင်း/Editors/Validate) မပျက်;
initial JS before/after bytes (d2 chunk lazy ဖြစ်ကြောင်း); d2.version(); pnpm audit ရလဒ်။ မစစ်နိုင်တာကို "not verified"။

FINAL REPORT
Exact package/asset versions + အကြောင်းပြချက်၊ font source/license၊ security config၊ ပြောင်းတဲ့ဖိုင်၊ check အတိအကျ၊
per-block ဇယား၊ ကန့်သတ်ချက်။ Depar ရှင်းပြနိုင်ရမယ် — ရှုပ်ရင် ရိုးရှင်းအောင်လုပ်။
```

## Task 3 prompt — Mermaid

Task 2 ကို review ပြီး commit လုပ်ပြီးနောက်၊ Q-D ဖြေပြီးမှ run ပါ။

```
ROLE
QA Studio Task 3/3 — Mermaid 12.4.1 rendering (Guide Preview only)။ Task 2 ရဲ့ code (diagram block component, sanitizeSvg,
font asset, test setup) ကို ပြန်သုံး။ အရင်ဖတ်: AGENTS.md, Task 2 ပြောင်းထားတဲ့ဖိုင်အားလုံး, node_modules/next/dist/docs (သက်ဆိုင်ရာ)။
Task 2 ရဲ့ sanitize/font ဆုံးဖြတ်ချက်ကို ပြောင်းဖို့ လိုတယ်ဆိုရင် ရပ်ပြီး escalate။

CONFIRMED
- Mermaid exact `12.4.1` (npm latest က 13.0.0 ဖြစ်နေပေမဲ့ Depar က 12.4.1 ကို confirm လုပ်ထား၊ မတင်နဲ့)။
- Browser-side render။ securityLevel: "strict" (explicit ရေး)။ startOnLoad: false။
- SVG: DOMPurify sanitize → Blob URL → <img>။ Source/SVG untrusted။ Noto Sans Myanmar သုံး။
- Render-only MVP။ Guide Preview သာ။ Existing validation / Task 1–2 behavior မပျက်စေနဲ့။
- Q-C default အတိုင်း source block ကို ထားပြီး အောက်မှာ diagram။
- [Q-D: Depar ဖြေရမည်] Mermaid ကို flowchart/graph သာ render၊ တခြားအမျိုးအစားက "Unsupported diagram type" error ပြ။ (Claude proposal)

Claude ကိုယ်တိုင်စစ်ထားတာ (ပြန်အတည်ပြု)
- mermaid@12.4.1: engines node >=22.12.0၊ dependencies ထဲ dompurify ^3.4.17 ပါ။ Local Node နဲ့ Vercel Node ကို စစ်ပြီး report (Node pin မရှိသေးပါ)။
- 12.4.1 config types: securityLevel = 'strict' | 'loose' | 'antiscript' | 'sandbox'၊ root-level `htmlLabels` ရှိ
  (flowchart-level htmlLabels က deprecated)။ Bundle ထဲ securityLevel default "strict"။
- Mermaid က main thread မှာ render လုပ်တယ်။

IMPLEMENTATION
A. Lazy import (mermaid block ရှိမှ)။ mermaid.initialize ကို တစ်ကြိမ်ပဲ။ Block တစ်ခုချင်း unique id။ Render တွေ serialize။
   Parse/render error ကို block အောက်မှာ message ပြ၊ source မပျက်။ Mermaid က error အချိန် body ထဲ ချန်ထားတတ်တဲ့ DOM node ရှိမရှိ စစ်ပြီး ရှင်းလင်း။
B. Config: root-level htmlLabels: false (foreignObject ကို DOMPurify က ဖယ်နိုင်လို့ text ကို SVG <text> အဖြစ်ထုတ်)၊
   fontFamily ကို Noto Sans Myanmar ထား။ Sanitize ကို Task 2 ရဲ့ sanitizeSvg နဲ့။ Config မလျှော့နဲ့။
C. Font in <img>: <img> ထဲက SVG က page ရဲ့ @font-face မသုံးနိုင်ဘူးလို့ Claude နားလည်တယ်။
   Font ကို SVG ထဲ @font-face data: URI နဲ့ embed ပေးရမလား တကယ်စမ်းပြီး အတည်ပြု။ Embed လုပ်ရင် sanitize ပြီးနောက်မှ
   ကိုယ့် asset (trusted string) ကို ထည့်ရမလား ဆုံးဖြတ်ပြီး အကြောင်းပြချက်ရေး။ Task 2 ရဲ့ font ပြန်သုံးတာ အရိုးရှင်းဆုံး — size impact ကို report။
   Render မတိုင်ခင် font load ပြီးကြောင်း သေချာစေ (text measurement မှန်ဖို့)။
D. Tests: Task 2 setup ကို extend။ Mermaid-specific unit (type guard၊ error mapping)၊ sanitize regression။
E. Compiler-level verification: guide ထဲက mermaid block (~8 ခု) အားလုံးကို 12.4.1 နဲ့ render၊ block တစ်ခုချင်း pass/fail + error text ဇယား။
   Guide ပြောတဲ့ v11.3.0+ named shapes (`A@{ shape: ... }`), edge IDs (`e1@-->`), `v11.17.0+` collapsed subgraph တွေကို 12.4.1 မှာ တကယ်အလုပ်လုပ်လား စစ်။
   Guide မပြင်နဲ့ — ပြင်ရမယ့်စာရင်းပဲပေး။
F. Security note: pnpm audit ရလဒ်၊ 2026 Mermaid advisories (XY chart DoS, Gantt DoS, CSS sibling selector, prototype pollution)
   ကို official advisory page တွေနဲ့ 12.4.1 ထိ/မထိ စစ်ပြီး report။ မှန်းမရေးနဲ့။

မလုပ်ရ
D2 ကိုပြောင်းခြင်း၊ edit/pan-zoom/export/theme, Draft Editor preview, lib/validate/*, server route, site CSP,
guide ပြင်ခြင်း, unrelated refactor, Mermaid 13 သို့ တင်ခြင်း၊ security လျှော့ခြင်း။

VERIFICATION / FINAL REPORT
Task 2 နဲ့ အတူတူ (lint, tsc, test, build, diff review, pnpm start browser checks: valid/invalid/multiple blocks, 375/752/1440,
console error 0, Task 1–2 flow မပျက်, initial JS before/after, Burmese label DOM/SVG check)။
Exact versions + အကြောင်းပြချက်၊ per-block ဇယား၊ Node/engines ရလဒ်၊ advisory ရလဒ်၊ မစစ်ရတာကို "not verified"။
```

## Notion

ဒီအချက်တွေကို Decision Log ထဲ ရေးဖို့ အကြံပြုပါတယ် (Depar ခွင့်ပြုမှ ရေးမယ်)။

- Q-A (A) နဲ့ Q-B accepted။
- D2 evidence: `@d2lang/d2@0.4.0` ≙ `v0.11.0`။
- D2 font က TTF လိုပြီး fontsource မှာ TTF မပါတာ။
- Mermaid: npm latest 13.0.0၊ target 12.4.1၊ guide correction list။
- Q-C / Q-D ရလဒ်။

နောက်တစ်ဆင့်က Task 1 ကို ChatGPT review ပြီး commit လုပ်ပါ။ ပြီးရင် Q-C ကို အတည်ပြုပြီး Task 2 ကို run ပါ။ Task 2 ပြီးတဲ့အခါ Q-D ကို ဖြေပြီး Task 3 ကို run ပါ။

---

## STEP 11

Approve လုပ်ပေးတာ မှတ်ထားပါပြီ။ Notion ကို ရေးပါမယ်။ Task 2 prompt ကို ပြင်မယ့်အကြောင်းအရာမှာ guide ထဲက d2 block အရေအတွက်နဲ့ package version အတိအကျ လိုတာမို့ ဒါတွေကိုလည်း စစ်ပါမယ်။

Notion Decision Log ကို approve လုပ်ထားတဲ့အတိုင်း update လုပ်ပြီးပါပြီ။ Task 1 status ကို "audit ပြီး" လို့ ပြင်ပြီး audit result block (Finding 1–6 ပယ်ခြင်း အပါအဝင်) ကို ထည့်ထားပါတယ်။

OpenCode ကို **Task 1b ကို အရင် run** ပြီး review လုပ်ပါ။ ပြီးမှ Task 2 ကို run ပါ။ Task 2 က Task 1b ရဲ့ layout ပေါ်မှာ မူတည်လို့ပါ။

**Task 1b prompt (အသစ်)**

````
ROLE
QA Studio (d9p9m9h/qa-studio) — Task 1b "Guide takes over workspace"။
Task 1 (Guide Preview, commit 99a1876) ပြီးပြီ။ ဒီ task က Depar ပြောင်းလိုက်တဲ့ Q6 behavior ကို လိုက်ညှိတာပဲ။

အရင်လုပ်ရန် (ဖိုင်မပြင်ခင်)
1. AGENTS.md ဖတ်။
2. ValidatorForm.tsx, MarkdownEditorPanel.tsx, GuidePanel.tsx ဖတ်။

CONFIRMED (Depar)
- Guide ရွေးတာနဲ့ (loading စတာကတည်းက) guide ပိတ်တဲ့အထိ အောက်ပါတွေကို မပြ၊ guide UI (loading panel → GuidePanel) ပဲ ပြ:
  Source/Translated textarea ကွက်၊ Validate button row (button နဲ့ အနီးက hint စာတန်းအကုန်)၊ Markdown Draft Editor panel။
- Status panel နဲ့ validation result list ကို မပြောင်း။
- Editors ခလုတ် / Escape နဲ့ ပိတ်ရင် အကုန်ပြန်ပေါ်။ Source/Translated တန်ဖိုး၊ filename/counters၊ Draft Editor ရဲ့ Draft / target / isOpen မပျောက်ရ။
- MarkdownEditorPanel ကို unmount မလုပ်နဲ့။ mounted ထားပြီး `hidden` နဲ့ ဖျောက် (Draft က component ရဲ့ local state ထဲမှာ ရှိလို့)။
  `hidden` attribute ကို display class (flex/grid စသည်) က override မလုပ်ကြောင်း စစ်ပြီး တကယ်ပျောက်ကြောင်း confirm။
  MarkdownEditorPanel.tsx မပြင်ဘဲ ValidatorForm ထဲက wrapper element နဲ့ ဖြစ်ရင် ဒါကို ဦးစားပေး။
- Validate button မမြင်ရတော့လို့ `title="Close the guide to validate"` ကို ဖယ်။ canValidate ထဲက guide guard ကိုတော့ ထားခဲ့။
- GUIDE_LOADING_MS = 2000 မပြောင်းနဲ့။

မလုပ်ရ
Responsive / accessibility အလုပ်အသစ် (Depar က နောက်ကျမှ လုပ်မယ်လို့ ရွှေ့ထား)၊ marquee/hover CSS ပြန်ပြင်ခြင်း၊
validation/API/lib/validate/*၊ content/guides/*၊ new dependency၊ AGENTS.md ပြင်ခြင်း၊ unrelated refactor၊ D2/Mermaid rendering (Task 2)။
git commit/push မလုပ်နဲ့ (Depar လုပ်မယ်)။

VERIFICATION (တကယ်လုပ်တာပဲ report)
pnpm lint, tsc --noEmit, pnpm build, git diff --check, diff review။
pnpm start browser:
1. Guide ဖွင့် → loading အတွင်းနဲ့ guide ပြနေစဉ် textarea / Validate / Draft Editor မမြင်ရ
2. Markdown ↔ Diagram tab ပြောင်း
3. Editors / Escape နဲ့ပိတ် → အကုန်ပြန်ပေါ်
4. Guide မဖွင့်ခင် Source/Translated ထည့်ပြီး Draft Editor မှာ Load + edit လုပ်ထား → guide ဖွင့်/ပိတ်ပြီးနောက် တန်ဖိုးနဲ့ Draft မပျောက်
5. Validate flow ပုံမှန်အလုပ်လုပ်; console error 0
မစစ်နိုင်တာကို "not verified"။

FINAL REPORT
ပြောင်းတဲ့ဖိုင်၊ ဖျောက်တဲ့နည်းနဲ့ အကြောင်းပြချက်၊ check အတိအကျ၊ ကန့်သတ်ချက်။ Depar ရှင်းပြနိုင်ရမယ် — ရှုပ်ရင် ရိုးရှင်းအောင်လုပ်။
````

**Task 2 prompt (update လုပ်ပြီး)**

ပြောင်းထားတာတွေ:
- Task 1b ကို prerequisite အဖြစ် ထည့်ထားပြီး မရှိရင် ရပ်ခိုင်းထားပါတယ်။
- 375/752px စစ်တာနဲ့ a11y အလုပ်ကို ဖယ်ပြီး (deferred) desktop 1440px ပဲ ထားပါတယ်။
- Task 1 flow စစ်တာကို layout အသစ်နဲ့ ညှိထားပါတယ်။
- Guide ကို ကျွန်တော် ရေတွက်ကြည့်တာ d2 block အစစ် **22** ခုပါ။ (`grep` က 23 ထွက်ပေမဲ့ တစ်ခုက ````markdown` block ထဲက နမူနာဖြစ်ပြီး render မလုပ်ရပါ။) mermaid အစစ် 8 ခု + nested 1 ခုပါ။ ဒီ nested ကို မမှားဖို့ ထည့်ထားပါတယ်။
- `GuidePanel` footnote ("rendering is not enabled yet") ကို D2 render ဖြစ်ပြီးတဲ့အတွက် ပြင်ခိုင်းထားပါတယ်။
- Mermaid v13 စာသားကို guide-fix စာရင်းမထည့်ဖို့ ထည့်ထားပါတယ်။ (Finding 2 ပယ်ပြီးသားမို့ပါ။)

````
ROLE
QA Studio (d9p9m9h/qa-studio) မှာ Task 2 — D2 diagram rendering + shared diagram pipeline။
Task 1 (Guide Preview) နဲ့ Task 1b (Guide takes over workspace) ပြီးပြီ။
Mermaid ကို ဒီ task မှာ မထိနဲ့ (mermaid block တွေက ပုံမှန် code block အတိုင်းပဲ)။ Mermaid target 12.4.1 ကို နောက် Task 3 မှာ သုံးမယ်။

PREREQUISITE (ဖိုင်မပြင်ခင်)
Task 1b ရှိမရှိ စစ်: guide ဖွင့်/loading နေစဉ် textarea ကွက်၊ Validate button row၊ Markdown Draft Editor မပြ၊ guide ပိတ်ရင် ပြန်ပေါ်။
မရှိရင် ဘာမှမပြင်ဘဲ ရပ်ပြီး report။

အရင်လုပ်ရန်
1. AGENTS.md ဖတ်။ node_modules/next/dist/docs ထဲက သက်ဆိုင်ရာ (Client Components, lazy loading, Turbopack) ဖတ်။
2. GuidePanel.tsx, guide-catalog.ts, next.config.ts နဲ့ @uiw/react-markdown-preview ရဲ့ Props .d.ts ကိုဖတ်ပါ။
   Code block ကို ဘယ်လို intercept မလဲ ရွေး (components override စသည်)။ rehype-prism-plus က code ကို မပြောင်းမီ detect ရမယ်။
   ရွေးချယ်မှု + အကြောင်းပြချက်ကို ၁၀ line အတွင်း ရေးပြပြီး ဆက်လုပ်။

CONFIRMED (ပြောင်းလို့မရ)
- Surface: Guide Preview သာ။ Markdown Draft Editor preview မထိနဲ့။
- D2 target = language v0.11.0 (npm wrapper version နဲ့ မတူနိုင်)။
- Browser-side only: WASM + Worker။ Server route မရှိ။
- SVG: DOMPurify sanitize → Blob URL → <img>။ Source နဲ့ generated SVG အားလုံး untrusted။
- Burmese label: Noto Sans Myanmar bundle၊ license စစ်။
- Render-only MVP။ Edit / pan-zoom / export / theme မထည့်။
- Existing validation မထိနဲ့။ content/guides/* မပြင်နဲ့။
- GUIDE_LOADING_MS = 2000 မပြောင်းနဲ့။ Task 1b ရဲ့ hide behavior မထိနဲ့။
- Responsiveness / accessibility အလုပ်အသစ်ကို Depar က နောက်ကျမှ လုပ်မယ်လို့ ရွှေ့ထား။ ဒီ task မှာ mobile width စစ်ခြင်း၊ a11y ပြုပြင်ခြင်း မလုပ်နဲ့။
  (ထိန်းထားရမှာ: wide diagram က container အတွင်း scroll၊ page body မဟုတ် — desktop layout မပျက်ရန်။ <img> alt က lint လိုအပ်တဲ့ အဓိပ္ပာယ်ရှိတဲ့ စာတိုပဲ။)
- [Q-C — Depar အတည်ပြုပြီး] d2 block ကို rendered diagram တစ်မျိုးတည်းပြ။ success state မှာ source code block မပြ။ error / empty state မှာတော့ D2 error message နဲ့အတူ source ကို ပြ (source မပျောက်ရ)။ source ပြ/ဖျောက် toggle မထည့်နဲ့။

Claude ကိုယ်တိုင်စစ်ထားတာတွေ (မင်းလည်း ပြန်အတည်ပြု)
- @d2lang/d2@0.4.0 (npm latest၊ 2026-12-09) ရဲ့ dist/wasm/d2.wasm ထဲမှာ "v0.11.0" string ရှိ။ API မှာ version() ရှိ။
  → exact pin 0.4.0။ Install ပြီး `await d2.version()` ရလဒ်ကို report။ v0.11.0 မဟုတ်ရင် ရပ်ပြီး escalate။
- dist/browser/index.js ≈ 5.9 MB။ Worker ကို blob URL နဲ့ default ဖန်တီး၊ README က CSP အတွက် workerURL option ပြောတယ်။
  → d2 block ရှိမှသာ dynamic import လုပ်။ site-wide CSP မထည့်နဲ့ (လက်ရှိ CSP မရှိ)။
  → Turbopack မှာ မအလုပ်လုပ်ရင် evidence ပြပြီး ရပ်။ Bundler မပြောင်းနဲ့။
- D2 font options (fontRegular / fontBold / fontItalic / fontSemibold) က .ttf bytes (Uint8Array) ကိုပဲ လက်ခံ။
  @fontsource/noto-sans-myanmar@5.3.1 က OFL-1.1 ဒါပေမဲ့ woff/woff2 သာပါ → D2 အတွက် မသုံးနိုင်။
- dompurify 3.5.1 က types ကိုယ်တိုင်ပါ (@types မလို)၊ license MPL-2.0 OR Apache-2.0။
- Guide ရဲ့ d2 block: grep နဲ့ ရေတွက်တာ ``` d2 opener 23 ခု၊ ဒါပေမဲ့ တစ်ခု (diagram-syntax-guide.md ~line 1043) က
  ````markdown block ထဲက နမူနာ → render မလုပ်ရ (plain code ပဲ)။ အစစ် 22 ခု။ mermaid က အစစ် 8 + nested 1။
  → raw text regex မသုံးနဲ့၊ parse လုပ်ပြီးသား code node ရဲ့ language နဲ့ ဆုံးဖြတ်။ ရေတွက်မှုကို AST နဲ့ ပြန်အတည်ပြု။

IMPLEMENTATION
A. Diagram block component (lang prop generic၊ ဒီ task မှာ d2 ပဲ)
   - States: loading (block တစ်ခုချင်း), empty source, error (D2 error message ပြ၊ source မပျောက်), success (diagram ပဲပြ၊ source မပြ)။
   - D2 instance တစ်ခုပဲ lazy-create၊ render တွေ serialize/limit၊ unmount/stale render cancel၊ Blob URL revoke။ ဘာကြောင့်ရွေးသလဲ ရှင်း။
   - GuidePanel.tsx ထဲက footnote ("Diagram blocks are shown as plain code... rendering is not enabled yet") ကို
     "D2 ပြီးပြီ၊ Mermaid က code အဖြစ်ပဲ ပြနေ" လို့ မှန်အောင်ပြင်။ (guide .md ကိုတော့ မထိနဲ့)
B. sanitizeSvg(svg: string): string (သင့်တော်တဲ့ lib/ folder) — DOMPurify SVG support။
   Exact options ကို node_modules ထဲ DOMPurify README/types နဲ့ အတည်ပြု (မမှန်းနဲ့)။
   STOP rule: sanitize က D2 output ကို ပျက်စီးစေရင် (ဥပမာ <style> သို့မဟုတ် foreignObject ပျောက်)
   config မလျှော့နဲ့။ ဘယ် block၊ ဘာပျောက်လဲ evidence နဲ့ report ပြီး ရပ်။
C. Font: official Noto Sans Myanmar TTF ကိုရှာ။ Exact file/version/source URL ကို report၊ OFL license text ကို font နားမှာ ထည့်။
   Glyph coverage (Myanmar + Latin + digits) စစ်။ Latin မပါရင် font တိတ်တိတ်ရောမသုံးနဲ့ — escalate။
   Same-origin static asset အဖြစ် public/ မှ load၊ D2 render options ကို ပေး။ ဘယ် weight မှာ ဘာဖိုင်သုံးလဲ ရှင်း။
   စစ်ရန်: D2 က font ကို SVG ထဲ embed လုပ်လား? <img> ထဲက SVG က page ရဲ့ @font-face ကို မသုံးနိုင်ဘူးလို့ Claude နားလည်တယ်၊
   တကယ်စမ်းပြီး အတည်ပြု/ချေပ။ Burmese label ဖတ်လို့ရလား DOM/SVG နဲ့ စစ်၊ မမြင်ရတဲ့ visual ကို "Depar စစ်ရန်" လို့ ထား။
D. Tests: runner ကို ကိုယ်ရွေး (pnpm၊ devDependency၊ ပေါ့တာ၊ `pnpm test` script၊ rationale ပါ)။
   Unit: sanitizeSvg (script, onload, javascript: href, external image/use, foreignObject), code-block lang detection
   (nested ````markdown ထဲက d2 နမူနာကို မ-render ကြောင်းပါ), Blob URL lifecycle (လက်တွေ့ဖြစ်ရင်)။
   WASM render ကို jsdom မှာ မစမ်းနိုင်ရင် browser check နဲ့ကာပြီး အကြောင်းပြော။
E. Compiler-level verification: guide ထဲက d2 block အစစ် 22 ခုလုံးကို render စမ်းပြီး block တစ်ခုချင်း pass/fail + error text ဇယား။
   Guide ကတမင်ထည့်ထားတဲ့ invalid example နဲ့ တကယ့်ပြဿနာကို ခွဲ။ Guide မပြင်နဲ့ — D2 နဲ့ပတ်သက်တဲ့ ပြင်ရမယ့်စာရင်းပဲပေး။
   Mermaid v13 စာသားကို စာရင်းမထည့်နဲ့ (Depar က ပယ်ပြီးသား)။

မလုပ်ရ
Mermaid, edit/pan-zoom/export/theme, Draft Editor preview, lib/validate/*, server route, site CSP, guide .md ပြင်ခြင်း,
unrelated refactor, AGENTS.md ပြင်ခြင်း, Security ကို မလျှော့, responsive/a11y အလုပ်အသစ်။
git commit/push မလုပ်နဲ့ (Depar လုပ်မယ်)။

VERIFICATION (တကယ်လုပ်တာပဲ report)
pnpm lint, tsc --noEmit, pnpm test, pnpm build, git diff --check, diff review။
pnpm start browser (desktop 1440px):
- d2 ပါ guide → d2 block အစစ်တွေ render၊success မှာ source code block မမြင်ရ nested ````markdown နမူနာနဲ့ mermaid block တွေ plain code အတိုင်း
- invalid d2 → error message နဲ့ source နှစ်ခုလုံးမြင်ရ
- Wide diagram က container အတွင်း scroll၊ page overflow မရှိ; console error 0
- Guide flow: ဖွင့် → loading 2 စက္ကန့် → guide၊ ဖွင့်စဉ် textarea/Validate/Draft Editor မမြင်ရ၊ tab ပြောင်း၊ Editors/Escape ပိတ် → ပြန်ပေါ်၊ Validate flow ပုံမှန်
- initial JS before/after bytes (d2 chunk lazy ဖြစ်ကြောင်း); d2.version(); pnpm audit ရလဒ်
မစစ်နိုင်တာကို "not verified"။

FINAL REPORT
Exact package/asset versions + အကြောင်းပြချက်၊ font source/license၊ security config၊ ပြောင်းတဲ့ဖိုင်၊ check အတိအကျ၊
per-block ဇယား (22 ခု)၊ ကန့်သတ်ချက်။ Depar ရှင်းပြနိုင်ရမယ် — ရှုပ်ရင် ရိုးရှင်းအောင်လုပ်။
````

**Open questions**
1. **Q-C** ကို Depar မအတည်ပြုသေးပါ။ Prompt ထဲမှာ "source code block အောက်မှာ rendered diagram ပြ" ကို default အဖြစ်ပဲ ထားပါတယ်။ Diagram တစ်ခုတည်း ပြချင်ရင် ပြောပါ၊ prompt မှာ တစ်ကြောင်းပဲ ပြင်ရပါမယ်။
2. Notion မှာ Q7 က "mobile နဲ့ desktop width မှာ အလုပ်လုပ်ရမယ်" လို့ ရေးထားတာ Depar ရဲ့ deferred decision နဲ့ မကိုက်တော့ပါဘူး။ အဲဒီစာကြောင်း (Decision Log နဲ့ Technical Guardrails နှစ်နေရာ) ကို "mobile deferred by Depar, 2026-12-19; desktop only for now" လို့ ပြင်မလား။ Approve ပေးမှ ရေးပါမယ်။

---

## STEP 12

Notion Decision Log ကို ပြင်ပြီးပါပြီ (Q-D Confirmed နဲ့ "Diagram on-demand render" task ကို "approved, not implemented" အဖြစ် မှတ်ထားတယ်)။ အောက်က prompt ကို OpenCode **Build Mode** မှာ တစ်ခါတည်း paste လုပ်ပါ။

```
TASK: "Diagram on-demand render" (QA Studio). Build Mode.

READ FIRST
- AGENTS.md (follow it; do NOT edit it).
- app/components/D2DiagramBlock.tsx, MermaidDiagramBlock.tsx, GuidePanel.tsx, their tests, lib/diagrams/useDeferredDiagram.ts.
- Only read node_modules/next/dist/docs if you touch a Next.js-specific API (not expected; all changes are plain client React).

GOAL
Replace viewport-triggered diagram rendering with on-demand rendering. Every fenced d2 / mermaid block in the Guide Preview shows its plain-text source by default. The user renders ONE block by clicking that block's button, and can close it again. No "render all".

PART 1 - On-demand rendering (D2DiagramBlock.tsx, MermaidDiagramBlock.tsx)
1. Each block has local state: mode "source" (default) | "rendered".
2. Source mode: a small header row (label "D2" or "Mermaid" + a native <button type="button"> "Render diagram"), and below it the source as plain text in <pre><code>{source}</code></pre>, using the same pre/code classes as the existing error view. NO syntax highlighting, no new dependency.
3. Clicking "Render diagram" sets mode "rendered". Only then does the render effect run (keep the existing lazy dynamic imports inside the effect, so the D2 wasm / Mermaid chunk / fonts are NOT loaded before the first click).
4. Rendered mode keeps the existing states: loading ("Rendering ... diagram..."), success (sanitized SVG via Blob URL in <img>, rendered diagram only, no source beneath - Q-C), error, empty. In EVERY rendered-mode state show a button "Show source" that returns to source mode. Error/empty/unsupported-Mermaid-type still show the message and the source, as today.
5. Closing (Show source, or unmount) must: cancel the in-flight render (existing `cancelled` flag), revoke the Blob URL, and DISCARD the result. Clicking Render again re-renders from scratch (engines are cached singletons, that is fine).
6. Keep the result keyed by `source` as today. Keep data-d2-block / data-mermaid-block and data-*-state attributes (add "source" as a state value). Keep role="alert" on errors.
7. Delete lib/diagrams/useDeferredDiagram.ts and remove every use. No IntersectionObserver anywhere. This also removes the current `pnpm lint` error (react-hooks/set-state-in-effect).
8. Do not add a shared abstraction/hook for the two blocks; a little duplication is acceptable.

PART 2 - Fullscreen cleanup (GuidePanel.tsx only)
1. The fullscreen button shows a DIFFERENT icon for enter vs exit (small inline SVG, aria-hidden, same style as BackIcon). Currently both branches render the same "⛶".
2. aria-label in plain English: "Enter fullscreen" / "Exit fullscreen" (replace the romanized Burmese). Remove aria-pressed since the label already changes.
3. Border: normal mode keeps "rounded-2xl border border-zinc-800/80" (as before commit 28525df). Fullscreen uses "fixed inset-0 z-50 rounded-none border-0 bg-zinc-900/95". Never combine `border` and `border-none` in one class list.
4. Layout: in fullscreen the <section> is `flex flex-col` with the scroll body `min-h-0 flex-1 overflow-y-auto` (no max-h-[85vh]); in normal mode the body keeps `max-h-[70vh]`. The footer note stays visible.
5. Update the diagram guide footer text to match the new behavior, e.g. "D2 and Mermaid blocks show their source. Use Render diagram on a block to draw it in your browser. Other code blocks stay as plain code."
6. Keep the GuideContent memo so rendered diagrams survive fullscreen toggling.
7. Do NOT add body scroll lock, focus trap, dialog semantics or other accessibility work (deferred by Depar).

TESTS (vitest, existing style)
- Update D2DiagramBlock.test.tsx and MermaidDiagramBlock.test.tsx: the old tests assume auto-render.
- Cover for both blocks: default shows source and the engine mock is NOT called; click renders and shows the image; clicking Show source returns to source and calls URL.revokeObjectURL, and a second Render calls the engine again; rendering one block does not call the engine for another block in the same tree; engine error shows message + source + Show source; Mermaid unsupported type shows the unsupported message after click.
- rehype plugin tests stay unchanged.

DO NOT CHANGE
sanitizeSvg.ts, d2-engine.ts, mermaid-engine.ts, diagram-fonts.ts, rehypeD2Blocks.ts, rehypeMermaidBlocks.ts, mermaidDiagramType.ts, lib/validate/*, app/api/*, AGENTS.md, package.json / lockfile (no new or removed dependency). pnpm only. No unrelated refactors. Do not commit or push.

VERIFY (run and report ONLY what you actually ran)
1. pnpm lint (must pass), pnpm exec tsc --noEmit, pnpm test, pnpm build, git diff --check.
2. Browser (production build) on the Diagram guide: all blocks show source at first; before the first click the Network tab shows no D2 wasm and no Mermaid chunk; render one D2 block and one Mermaid block independently; Show source closes them; rendering one does not render the others; Burmese labels still render; fullscreen toggle keeps a rendered diagram; switching guides resets blocks to source; fullscreen icon/label change; normal-mode border is visible; fullscreen fills the screen without a blank band.

REPORT
Changed files, commands with real results, browser checks done vs NOT done, and anything that deviates from this prompt.
```

**မှတ်ချက်:** Plan Mode မသုံးဘဲ prompt တစ်ခုတည်းပေးထားတာပါ။ Plan Mode အရင်လုပ်ချင်ရင် ပြောပါ။ OpenCode report ပြန်ရရင် ChatGPT review ပြီးမှ ကျွန်တော် final audit လုပ်ပါမယ်။

---
