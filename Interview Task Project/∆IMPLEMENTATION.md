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

## AGENT

Task complete. All verification passed.

## 1. UI elements implemented

**A. Status / Feedback Panel** — `app/components/ValidationStatusPanel.tsx`
- Exported `ValidationPanelState` discriminated union: `idle` | `loading` | `complete {errorCount, warningCount}` | `error {message}`.
- Renders: "Ready to validate." (idle) · "Validating Markdown..." + CSS spinner (loading) · "Validation completed. No errors or warnings were found." (complete, 0/0) · "Validation completed. N errors, M warnings found." (complete, with issues) · "Validation failed: {message}" (error).
- `role="status"` + `aria-live="polite"`; fixed `min-h-7` content row keeps panel height stable across states; color is never the sole signal (text always states the outcome). The page renders `{ kind: "idle" }`.

**B. Markdown inputs** — two native `<textarea>`s with `<label htmlFor>` links ("Source Markdown", "Translated Markdown"), placeholders, `rows={16}` + `min-h-72`, monospace font, identical dark interior / light border styling, `grid-cols-1` stacked on narrow screens and `md:grid-cols-2` side-by-side on wider ones.

**C. Validate button** — centered, pill-shaped native `<button>`, `disabled` (no handler, no simulated validation).

## 2. Files changed
| File | Change |
|---|---|
| `app/components/ValidationStatusPanel.tsx` | **New** — reusable presentational status panel + exported TS union. |
| `app/page.tsx` | Replaced starter page with the studio layout (dark bg, max-width centered column, panel, inputs, button). |
| `app/layout.tsx` | Metadata only: title/description updated from "Create Next App". |

`AGENTS.md` was left untracked and unmodified (all Next.js-managed blocks intact). `globals.css`, `package.json`, `pnpm-lock.yaml`, `next.config.ts` untouched.

## 3. Built-in features used
React Server Components (no client boundary needed — no state, so no `useState`), TypeScript discriminated union + `import type`, native HTML `<textarea>`/`<label>`/`<button>` with `htmlFor`/`id`/`name`/`rows`, CSS Grid + Flexbox, Tailwind CSS v4 utilities for dark palette, responsive breakpoints, focus rings and the `animate-spin` loading indicator, and native `role="status"`/`aria-live`/`disabled`. No new dependencies.

## 4. Verification (actual results)
- `pnpm lint` → exit 0, no ESLint output.
- `pnpm build` → exit 0: `✓ Compiled successfully in 25.9s`, `✓ Finished TypeScript in 14.6s`, `✓ Generating static pages (4/4)`, route `/` prerendered as static. No errors or warnings beyond the pre-existing `agentFeedback` experiment notice.
- Browser (in-app Chromium against `pnpm start`): accessibility tree confirmed heading, `region "Validation status"` → "Ready to validate.", both labeled textboxes, and `button "Validate" disabled=true`; **0 console errors**; screenshot matched the sketch.
- Responsive checks via headless Chrome + CDP: at a forced **375px** viewport → `innerWidth 375`, `scrollWidth 375` (**no horizontal overflow**), single column (`343px`), textareas stacked (source `y=238`, translated `y=716`). At **1440px** → two columns (`492px 492px`), both textareas at `y=274` (side by side), button centered (`x=634`). At 752px → still single column, confirming the `md` breakpoint behavior.
- `git status` / `git diff` inspected: only the three intended files; no unrelated changes. Nothing committed or pushed.

## 5. Unverified / notes
- Only the `idle` state is rendered at runtime by design. The `loading` spinner animation and the `complete`/`error` text treatments are implemented and type-checked but were **not visually exercised in the browser** (no state transitions exist to trigger them).
- The dark theme is applied with explicit Tailwind dark-palette classes rather than the `dark:` variant, so it renders identically regardless of OS color scheme.
- Pre-existing `app/globals.css` sets `body { font-family: Arial }`; I left it alone as out of scope, so UI text uses Arial while the textareas use the Geist Mono theme variable.
- Next.js feedback reporting pass: no qualifying Next.js friction was observed (clean lint/build, no crashes, hangs, or unclear docs), so no feedback candidates were retained and the feedback-instructions command was not run.

---
