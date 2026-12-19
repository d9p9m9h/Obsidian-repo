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

Worked for 3m 16s

ဒီတစ်ခါတော့ OpenCode ရဲ့ Plan Mode ကို ထပ်မသုံးဘဲ Build Mode တစ်ကြိမ်တည်းနဲ့ အကောင်အထည်ဖော်နိုင်ဖို့ Plan ကို အပြီးသတ် စိစစ်ထားတယ်။ Repository source နဲ့ လက်ရှိ library/Next.js documentation ကိုပါ တိုက်စစ်ပြီးပြီ။

Notion မှာ ဖတ်ခဲ့တဲ့ Page ၆ ခုက `Project Snapshot & Confirmed Decisions`, `Decision Log & Open Questions`, `Project Charter & Requirements`, `Technical Guardrails & Architecture`, `OpenCode Workflow & Tooling`, `AI Roles & Handoff Protocol` တို့ပါ။

### Confirmed facts

လက်ရှိ Repository အခြေအနေ

* Repository: `d9p9m9h/qa-studio`

* လက်ရှိ `main` HEAD: [`73789c8`](https://github.com/d9p9m9h/qa-studio/commit/73789c853cc0dc0efe9d6fa981ea9e56d69c7847?utm_source=chatgpt.com)

* `Next.js 16.5.3`, `React 19.3.1`, `Tailwind CSS 4.3.3`

* `pnpm@12.28.0` ကိုသာ အသုံးပြုရမယ်။

* `ValidatorForm.tsx` က `source`, `translated` state တွေကို ပိုင်ဆိုင်ထားပြီး၊ Result တွေကိုရှင်းပေးတဲ့ `resetResult()` လည်း ရှိပြီးသား။

* `Validate` Button နဲ့ Shortcut စာသားပြီးတဲ့နေရာမှာ Editor Panel ထည့်ရင် Page Footer မတိုင်ခင် အောက်ဆုံးမှာ ပေါ်လာမယ်။

* `app/layout.tsx` က package CSS တွေ import လုပ်ဖို့ သင့်တော်တဲ့နေရာဖြစ်တယ်။

* `package.json` မှာ `lint`, `build` script ရှိတယ်။ `test` script မရှိသေးဘူး။

Editor အတွက် အတည်ပြုပြီးသား လိုအပ်ချက်များ

* `@uiw/react-md-editor` ကို သုံးမယ်။

* VS Code Terminal လို အောက်ခြေမှာရှိပြီး စဖွင့်ချိန်မှာ `Collapsed` ဖြစ်မယ်။

* Draft state က လက်ရှိ Textarea state နဲ့ သီးခြားဖြစ်မယ်။

* Workflow က `Load → Draft Edit → Apply` ဖြစ်မယ်။

* `Load Source` နဲ့ `Load Translated` က ရွေးထားတဲ့ Textarea ရဲ့ လက်ရှိတန်ဖိုးကို Draft ထဲ ကူးမယ်။

* `Apply` က သက်ဆိုင်ရာ Textarea ကိုသာ ပြောင်းမယ်။ Validation ကို အလိုအလျောက် မစရဘူး။

* မူလ Textarea နှစ်ခု၊ Upload လုပ်ဆောင်ချက်၊ Placeholder နဲ့ `MD⇩` Label တွေကို မပြင်ရဘူး။

* Preview အတွက် `rehype-sanitize` သုံးမယ်။

### Proposals — အကြံပြုထားတဲ့ Implementation Design

### 1\. Component Structure

`ValidatorForm.tsx` ကို ထပ်မကြီးစေဖို့ Component အသစ်တစ်ခု ဖန်တီးမယ်။

`app/components/MarkdownEditorPanel.tsx`

ဒီ Component က အောက်ပါ Props လေးခုပဲ လက်ခံမယ်။

```ts
type MarkdownEditorPanelProps = {
  source: string;
  translated: string;
  isDisabled: boolean;
  onApply: (
    target: "source" | "translated",
    value: string
  ) => void;
};
```

Component အတွင်းမှာ လိုအပ်တဲ့ State သုံးခုပဲ ထားမယ်။

| State       | ရည်ရွယ်ချက်                                |
| ----------- | ------------------------------------------ |
| isOpen      | Panel ဖွင့်/ပိတ်၊ မူလ false                |
| draft       | ယာယီ Markdown စာသား                        |
| draftTarget | လက်ရှိ Source/Translated ဘယ်ဟာကို ပြင်နေလဲ |

အရေးကြီးတာက Panel ကို `ValidatorForm` ထဲမှာ အမြဲ Mount လုပ်ထားမယ်။ Panel ကို ပိတ်လိုက်တဲ့အခါ Editor UI ကိုပဲ ဖျောက်မယ်။ ဒါကြောင့် ပိတ်ပြီးပြန်ဖွင့်လည်း Draft စာသား မပျောက်ဘူး။

### 2\. Dependency ဆုံးဖြတ်ချက်

လက်ရှိ upstream release နဲ့ package compatibility ကို စစ်ပြီး အောက်ပါ version တွေကို အသုံးပြုဖို့ အကြံပြုတယ်။

| Package                     | Version | ဘာကြောင့်လိုသလဲ                                           |
| --------------------------- | ------- | --------------------------------------------------------- |
| @uiw/react-md-editor        | 4.2.7   | Markdown Editor                                           |
| @uiw/react-markdown-preview | 5.2.1   | Editor နဲ့ Preview ရဲ့ CSS ကို တိုက်ရိုက် Import လုပ်ရန်  |
| rehype-sanitize             | 6.0.0   | User ထည့်သွင်းလာတဲ့ Markdown Preview ကို Sanitize လုပ်ရန် |

`@uiw/react-md-editor` နဲ့ Preview package နှစ်ခုစလုံးရဲ့ `peerDependencies` မှာ React `>=16.8.0` ကို လက်ခံထားလို့ လက်ရှိ React 19 version နဲ့ ကိုက်ညီတယ်။ npm +2

UIW ရဲ့ Next.js ဥပမာမှာလည်း Editor နဲ့ Preview package နှစ်ခုစလုံးကို Install လုပ်ပြီး `app/layout.tsx` မှာ CSS Import လုပ်ဖို့ ဖော်ပြထားတယ်။ GitHub

### 3\. Editor Loading နဲ့ Preview

* `MarkdownEditorPanel.tsx` ကို Client Component အဖြစ်ထားမယ်။

* `next/dynamic` နဲ့ `ssr: false` သုံးမယ်။

* Panel ဖွင့်ပြီး Source သို့မဟုတ် Translated ကို Load လုပ်မှ Editor ကို Render လုပ်မယ်။

* ဒါကြောင့် Editor JavaScript ကို စာမျက်နှာစဖွင့်ချိန်မှာ မလိုအပ်ဘဲ Download လုပ်စရာမရှိဘူး။ Next.js မှာ `ssr: false` ကို Client Component အတွင်းမှာသာ သုံးနိုင်တယ်။ nextjs.org +1

Editor ကို Dark Theme သုံးမယ်။ `preview="edit"` နဲ့ စဖွင့်မယ်။ UIW ရဲ့ built-in Edit နဲ့ Preview Mode တွေကိုပဲ အသုံးပြုမယ်။

တစ်ချက် သတိထားဖို့က UIW ရဲ့ မူလ Toolbar မှာ `Live` Mode ပါသေးတယ်။ မင်းလိုချင်တဲ့ Write/Edit နဲ့ Preview နှစ်မျိုးတည်း ဖြစ်ဖို့ `commandsFilter` နဲ့ `live` command ကိုသာ ဖယ်မယ်။ Custom Toolbar တစ်ခု ထပ်မရေးဘူး။ ဒါဟာ Library ရဲ့ လက်ရှိ API နဲ့ ကိုက်ညီတယ်။

Markdown Preview အတွက်—

```tsx
previewOptions={{
  rehypePlugins: [[rehypeSanitize]],
}}
```

ဒီပုံစံကို UIW ရဲ့ Official README ကိုယ်တိုင် အကြံပြုထားတယ်။ GitHub +1

### 4\. Data Flow

ValidatorForm State

source / translated

MarkdownEditorPanel

Load Source

Source → Draft

Load Translated

Translated → Draft

Draft Edit

Write / Preview

Apply to Source / Translated

ValidatorForm State Updated

သက်ဆိုင်ရာ Textarea တစ်ခုတည်း ပြောင်းမယ်

Apply ပြီးရင် Result ဟောင်းကို ရှင်းမယ်။ Validate ကို User ကိုယ်တိုင်နှိပ်မှသာ စမယ်။

`Apply` လုပ်တဲ့အခါ Parent Component က သက်ဆိုင်ရာ `setSource()` သို့မဟုတ် `setTranslated()` ကို ခေါ်ပြီး `resetResult()` ကို အသုံးပြုမယ်။ Validation API ကို မခေါ်ဘူး။

Validation လုပ်နေချိန်မှာ Editor ရဲ့ Load, Edit, Apply ကို Disable လုပ်ထားမယ်။ ဒါက Editor ကနေ validation လုပ်နေစဉ် Input ကို မတော်တဆ ပြောင်းမိတာကို ကာကွယ်ဖို့ပါ။ မူလ Textarea တွေမှာ ရှိနေတဲ့ Validation အတွင်း ပြင်ဆင်နိုင်မှုဆိုင်ရာ stale-result ပြဿနာကတော့ သီးခြားအလုပ်ဖြစ်ပြီး ဒီ Feature မှာ မပြင်ဘူး။

### 5\. ပြင်ဆင်မယ့် File များ

| File                                   | အလုပ်                        |
| -------------------------------------- | ---------------------------- |
| package.json                           | Dependency ထည့်ရန်           |
| pnpm-lock.yaml                         | Lockfile Update              |
| app/layout.tsx                         | UIW CSS နှစ်ခု Import        |
| app/components/MarkdownEditorPanel.tsx | Component အသစ်               |
| app/components/ValidatorForm.tsx       | Parent State နဲ့ ချိတ်ဆက်ရန် |

`AGENTS.md`, `app/page.tsx`, API Route, Validation Logic, Upload Logic တွေကို မပြင်ရဘူး။

### 6\. Verification Plan

OpenCode က Implementation ပြီးတာနဲ့ အောက်ပါအတိုင်း စစ်ဆေးမယ်။

Code Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Browser Manual Checks

* App ဖွင့်ချိန် Editor Panel ပိတ်ထားရမယ်။

* Panel ဖွင့်ပြီး `Load Source` လုပ်တာနဲ့ Source စာသား Draft ထဲ အတိအကျ ရောက်ရမယ်။

* `Load Translated` လုပ်ရင် Draft က Translated စာသားနဲ့ အစားထိုးရမယ်။

* Markdown ရေးပြီး Write/Edit နဲ့ Preview အကြား ပြောင်းနိုင်ရမယ်။

* Burmese Text, Headings, Tables, Links, Fenced Code တွေ Preview မှာ မှန်ရမယ်။

* Panel ပိတ်ပြီး ပြန်ဖွင့်ရင် Draft မပျောက်ရဘူး။

* `Apply to Source` လုပ်ရင် Source သာ ပြောင်းရမယ်။ Translated မပြောင်းရဘူး။ ပြောင်းပြန်လည်း အတူတူပဲ။

* Apply လုပ်ပြီး Result အဟောင်း ပျောက်ရမယ်။ Network မှာ Validation request မထွက်ရဘူး။

* User က မူလ `Validate` ကို ကိုယ်တိုင်နှိပ်မှသာ Validation စရမယ်။

* Validation Loading အတွင်း Editor Action တွေ Disable ဖြစ်ရမယ်။

* HTML/XSS ဆန်တဲ့ Markdown Input တွေ Preview မှာ Sanitize ဖြစ်ရမယ်။

* Mobile နဲ့ Desktop နှစ်မျိုးမှာ Layout မပျက်ရဘူး။

Automated Test Framework အသစ် မထည့်ရဘူး။ CLI Parity နဲ့ Request Body Size ကိုလည်း ဒီအလုပ်ထဲ မထည့်ရဘူး။

### Open questions / မသေချာသေးသောအချက်များ

ဒီ Feature အတွက် Implementation ကို တားဆီးနေတဲ့ Product Requirement မရှိတော့ဘူး။

တစ်ခုသာ မှတ်ထားရမယ် — GitHub ကနေ Remote Source ကို စစ်ထားပေမယ့် မင်းရဲ့ Local `node_modules` ကို ဒီဘက်က မမြင်နိုင်ဘူး။ ဒါကြောင့် `AGENTS.md` က သတ်မှတ်ထားတဲ့အတိုင်း OpenCode က Local `node_modules/next/dist/docs/` ထဲက လက်ရှိ Next.js Documentation ကို မဖြစ်မနေဖတ်ပြီးမှ Code ရေးရမယ်။ ဒီအချက်ကို Prompt ထဲမှာ တိတိကျကျ ထည့်ထားတယ်။

Notion ထဲမှာ Editor Feature အတွက် Decision Record အသစ်ကို မရေးရသေးဘူး။ ဒီအဖြေမှာလည်း Notion ကို မပြင်ထားဘူး။

### OpenCode အတွက် တစ်ကြိမ်တည်း အသုံးပြုမည့် Build Mode Prompt

Build Mode Ready

အောက်က Prompt ကို OpenCode မှာ တစ်ခါတည်းအသုံးပြုနိုင်တယ်။ Plan Mode ကို ထပ်မသုံးဖို့နဲ့ အလုပ်အတွင်း Routine Clarification တွေ မမေးဘဲ စစ်ဆေးပြီး အကောင်အထည်ဖော်ဖို့ ရေးထားတယ်။

# Task: Implement the Bottom-Collapsible Markdown Draft Editor

You are implementing one bounded feature in the existing Burmese Translation QA Studio repository.

**Mode: Build Mode.** Do not perform another separate planning round. Read the repository context and the required local documentation, then implement the feature directly.

## 1. Project Rules

- Read `AGENTS.md` completely before editing.
- This project uses Next.js App Router, React, TypeScript, Tailwind CSS, and **pnpm only**.
- Before writing Next.js code, read the relevant installed documentation under `node_modules/next/dist/docs/`, especially the guides for Client Components, lazy loading / `next/dynamic`, and CSS imports. Follow the installed version's documentation rather than relying on outdated assumptions.
- The owner must be able to understand and explain every part of the implementation. Prefer the smallest understandable solution.
- Do not modify `AGENTS.md`. Preserve its existing content and all Next.js-generated blocks.
- Do not modify the intentionally chosen `MD⇩` labels or existing textarea placeholders.
- Do not create a branch, commit, push, or perform other Git operations that change repository history.

## 2. Goal

Add a collapsible Markdown Draft Editor at the bottom of the existing `ValidatorForm`, after the Validate button and keyboard-shortcut hint, before the page footer.

The panel should feel like a VS Code integrated Terminal panel:

- Collapsed by default.
- Opens and closes through an accessible panel-header button.
- Uses normal document flow; do not make it a fixed overlay or modal.
- Uses the existing dark visual style and responsive layout.

The workflow must be exactly:

**Load → Draft Edit → Apply**

## 3. Required Dependencies

Use pnpm to install these versions, unless an identical compatible version is already present:

```bash
pnpm add @uiw/react-md-editor@4.2.7 @uiw/react-markdown-preview@5.2.1 rehype-sanitize@6.0.0
```

Rationale:

- `@uiw/react-md-editor`: the approved Markdown editor.
- `@uiw/react-markdown-preview`: direct dependency so its published CSS can be imported from the app root under pnpm's dependency resolution.
- `rehype-sanitize`: sanitize user-controlled Markdown preview content.

Do not add any other dependency. Do not change React, React DOM, Next.js, or unrelated package versions to solve a compatibility issue. Investigate and report any unexpected peer-dependency conflict instead of forcing an install.

Preserve and update `pnpm-lock.yaml`.

## 4. Component Architecture

Create exactly one new component:

`app/components/MarkdownEditorPanel.tsx`

Make it a Client Component.

Use this small prop contract:

```ts
type MarkdownEditorPanelProps = {
  source: string;
  translated: string;
  isDisabled: boolean;
  onApply: (
    target: "source" | "translated",
    value: string
  ) => void;
};
```

Keep the editor's own temporary state inside this component:

- `isOpen`, initially `false`.
- `draft`, initially an empty string.
- `draftTarget`, initially `null`, with the type `"source" | "translated" | null`.

Do not create a custom hook, Context, global store, reducer, or state library.

Keep this component mounted in `ValidatorForm` at all times. Collapse its content without unmounting the state-owning panel component so the Draft and selected target survive closing and reopening.

## 5. Load Behaviour

Provide two separate buttons:

- `Load Source`
- `Load Translated`

When `Load Source` is clicked:

- Copy the current `source` prop into `draft`.
- Set `draftTarget` to `"source"`.

When `Load Translated` is clicked:

- Copy the current `translated` prop into `draft`.
- Set `draftTarget` to `"translated"`.

These are explicit snapshots. Do not synchronize Draft automatically with either textarea.

Loading the other target replaces the current Draft and updates the selected target. Display a clear indicator such as `Editing Source Markdown` or `Editing Translated Markdown`.

Before a target is loaded, show a simple instruction instead of the editor. Disable Apply until a target has been loaded.

## 6. Editor Integration

Follow the installed Next.js documentation and the official UIW integration pattern.

Load the editor through `next/dynamic` with `ssr: false` from inside this Client Component. Declare the dynamic import at module scope, not inside the React component.

Only render the dynamic editor after the panel is open and a target has been loaded, so the editor bundle is deferred until the user needs it.

Use the approved editor package with these behaviours:

- Controlled value from `draft`.
- Update Draft only through the editor's `onChange`.
- Use a safe fallback for an optional `onChange` value, e.g. `value ?? ""`.
- Start in Edit/Write mode using `preview="edit"`.
- Use the editor's built-in Edit and Preview commands.
- The default editor also exposes a Live mode. Hide only the built-in command whose `name` is `"live"` using `commandsFilter`. Do not create a custom toolbar.
- Use a reasonable editor height around 360px.
- Apply `data-color-mode="dark"` to the editor wrapper.
- Pass `disabled={isDisabled}` to the editor.

For preview security, import `rehype-sanitize` and configure:

```tsx
previewOptions={{
  rehypePlugins: [[rehypeSanitize]],
}}
```

Do not render Markdown through `dangerouslySetInnerHTML` or implement a separate unsanitized preview.

## 7. Panel Accessibility and Interaction

- Use a native `<button type="button">` for the collapse/expand control.
- Provide `aria-expanded` and `aria-controls`.
- Keep the controlled panel-content element present with a stable ID; hide its contents when collapsed.
- Provide keyboard-visible focus styles.
- Use clear labels for the selected editing target.
- Keep the design consistent with the existing zinc/cyan dark interface.
- Do not add another icon package.
- Keep the panel responsive and prevent horizontal overflow on mobile.

The Draft text and selected target must survive collapsing and reopening the panel.

After Apply, keep the panel open and retain the Draft state. Do not automatically close or clear the Draft.

## 8. Parent Integration

Modify only the required parts of `app/components/ValidatorForm.tsx`.

The existing `ValidatorForm` remains the source of truth for `source` and `translated`. Keep both existing textareas unchanged.

Add a small parent handler:

- If the target is `"source"`, update only `source` through the existing `setSource`.
- If the target is `"translated"`, update only `translated` through the existing `setTranslated`.
- Call the existing `resetResult()` after applying so a stale completed/error result is cleared.

Pass the current `source`, `translated`, and `status.kind === "loading"` to `MarkdownEditorPanel`.

When validation is loading:

- Disable both Load buttons and Apply.
- Disable the Markdown editor itself through its supported `disabled` prop.
- The panel may still be opened or collapsed.

Do not change the existing original textareas' loading behaviour as part of this task.

**Apply is the endpoint of this workflow.** It must not:

- Call `handleValidate`.
- Send a request to `/api/validate`.
- Automatically trigger validation.
- Submit a form.
- Change the other textarea.
- Clear or replace the existing upload filename metadata.
- Add persistence or autosave.

After Apply, the user will manually press the existing Validate button when ready.

## 9. CSS Imports

In `app/layout.tsx`, import these package styles once:

```tsx
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
```

Keep the existing `globals.css`, font setup, metadata, and root layout behaviour. Do not move the CSS imports into repeated child components.

## 10. Strictly Out of Scope

Do not modify:

- Validation API or `app/api/validate/route.ts`.
- `lib/validate/` logic or issue types.
- Original textarea labels, placeholders, upload controls, drag-and-drop, counters, or keyboard shortcuts.
- Validation result rendering or the status panel.
- CLI parity.
- Request-body size handling.
- Automated test framework setup or new automated test files.
- Database, browser storage, autosave, external APIs, or persistence.
- Existing stale-validation-response behaviour. That is a separately tracked issue.

Do not reformat or refactor unrelated code.

## 11. Verification

After implementation:

1. Run `pnpm lint`.
2. Run `pnpm exec tsc --noEmit`.
3. Run `pnpm build`.
4. Inspect `git diff --check` and `git status --short`.
5. Review the complete diff and ensure only the intended files changed. Check that `AGENTS.md` and all intentional labels/placeholders remain unchanged.

Do not invent or assume a `test` script. Do not install a test runner.

If local browser access is available, manually verify:

- Panel starts collapsed.
- Both Load buttons copy the exact current textarea value.
- Loading the other target replaces the Draft and changes the target indicator.
- Edit and Preview modes work, including Burmese characters, GFM tables, links, headings, and fenced code.
- Draft and target survive closing/reopening.
- Applying to Source changes Source only; applying to Translated changes Translated only.
- Apply clears stale completed/error results but does not send a validation request.
- Only the existing Validate button starts validation.
- Load/Edit/Apply controls are disabled during validation loading.
- User-provided HTML/script-like content is sanitized in Preview.
- Existing file names, original controls, counters, and placeholders remain intact.
- The panel works at mobile and desktop widths without horizontal overflow.

If a command fails, investigate and fix only issues within this feature's scope. Never bypass TypeScript errors, remove sanitization, or install unrelated packages just to make the build pass.

If browser verification is unavailable, state that it was not verified.

## 12. Final Report

At completion, report:

- Files created and changed.
- Exact dependency versions installed.
- Brief explanation of the component/data flow.
- Results of each command, based on actual output.
- Manual browser checks performed and not performed.
- Any remaining issues or uncertainty.

Do not claim success for any command or browser check that was not actually run.

ဒီ Plan မှာ Dependency သုံးခုထက်ပိုမထည့်ထားဘူး။ Component တစ်ခုပဲ အသစ်ထည့်မယ်။ မူလ Validation နဲ့ Input Flow ကိုလည်း မထိဘူး။

ဒီ Plan ကို အတည်ပြုလိုက်ရင် OpenCode မှာ Plan Mode မသုံးဘဲ အပေါ်က Prompt ကို Build Mode မှာ တစ်ကြိမ်တည်း ပေးပြီး အကောင်အထည်ဖော်နိုင်တယ်။ ပြီးသွားတဲ့အခါ OpenCode ရဲ့ Diff နဲ့ Command Output ကို ဒီ Plan နဲ့ တိုက်စစ်ပြီး Primary Code Review လုပ်မယ်။

---
