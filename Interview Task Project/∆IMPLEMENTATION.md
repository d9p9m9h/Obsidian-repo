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
