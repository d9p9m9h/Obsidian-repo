 AGENT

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
## STEP 2

Task ပြီးပါပြီ။ Report ကို အောက်မှာ ရေးထားပါတယ်။

## 1. Files ဖန်တီး/ပြောင်းလဲမှု

**ဖန်တီးထားသော files**
- `lib/validate/types.ts` — `IssueLevel`, `IssueCategory`, `Issue` types
- `lib/validate/markdown.ts` — `parseMarkdown`, `collectNodes`, အပိုထည့်ထားသော `isParent` guard
- `lib/validate/structure.ts` — `checkStructure`, `checkHeadings`, `checkCodeBlocks`, `checkUrls`

**ပြောင်းလဲသော files**
- `package.json` — dependency 4 ခု ထည့်ထား
- `pnpm-lock.yaml` — install ကြောင့် အလိုအလျောက် ပြောင်း

`app/page.tsx`, `app/layout.tsx`, `app/components/*`, `AGENTS.md` ကို ဒီ task မှာ မထိပါ။ (`git status` မှာ `M AGENTS.md` မြင်ရတာက user ကိုယ်တိုင် "Respons language" section ထည့်ထားလို့ပါ။)

## 2. Dependencies ထည့်ထားမှု

| Package | Version | ဘာကြောင့် |
|---|---|---|
| `unified` | `11.0.5` | Markdown ကို AST အဖြစ် parse လုပ်ဖို့ pipeline |
| `remark-parse` | `11.0.0` | Markdown ကို mdast tree ပြောင်းပေးဖို့ |
| `remark-gfm` | `4.0.1` | GFM syntax (table, autolink စသဖြင့်) ဖတ်နိုင်ဖို့ |
| `@types/mdast` | `4.0.4` (dev) | pnpm strict resolution မှာ `mdast` types ရှာမတွေ့လို့ ထည့် |

## 3. Command ရလဒ်များ

| Command | ရလဒ် | အဓိက output |
|---|---|---|
| `pnpm lint` | ✅ pass (exit 0) | `$ eslint` ပဲ ထွက်ပြီး error/warning မရှိ |
| `pnpm exec tsc --noEmit` | ✅ pass (exit 0) | output မရှိ |
| `pnpm build` | ✅ pass (exit 0) | `✓ Compiled successfully in 20.6s`, `Finished TypeScript in 4.5s`, `✓ Generating static pages (4/4)` |

**ပထမ run မှာ ရှိခဲ့တဲ့ error များနဲ့ ပြင်ဆင်မှု**
- `TS2307: Cannot find module 'mdast'` → `pnpm add -D @types/mdast` နဲ့ ဖြေရှင်း
- `node.children is of type 'unknown'` → `isParent(node): node is Parent` guard နဲ့ ဖြေရှင်း
- `Node is not assignable to Link | Image` → `isUrlNode(node): node is Link | Image` guard နဲ့ ဖြေရှင်း

`as` cast မရှိပါ၊ `any` မရှိပါ။

## 4. Check တစ်ခုချင်း စည်းမျဉ်းနှင့် ဥပမာ (hand-traced, not executed — လက်နဲ့ ခြေရာခံထားသည်၊ run မလုပ်ထားပါ)

**a) `checkHeadings`**
- စည်းမျဉ်း: Source နဲ့ Translation မှာ heading အရေအတွက် တူရမယ်၊ နောက် index တစ်ခုချင်းစီရဲ့ depth (`#` အရေအတွက်) တူရမယ်။
- ဥပမာ (Source 3 lines / Translated 2 lines):
  - Source: `# Title` / `## Section`
  - Translated: `# ခေါင်းစဉ်` / `### ကဏ္ဍ`
  - ရလဒ်: index 0 တူ (1 vs 1)၊ index 1 မတူ (2 vs 3) → `{ code: "STRUCT_HEADING_LEVEL", level: "error", category: "structure", message: "Heading 2 should be level 2, found level 3.", line: 2 }`

**b) `checkCodeBlocks`**
- စည်းမျဉ်း: code block အရေအတွက် တူရမယ်၊ index တစ်ခုချင်းစီရဲ့ language နဲ့ content (value) တူရမယ်။
- ဥပမာ:
  - Source: ```` ```js\nconst a = 1;\n``` ````
  - Translated: ```` ```python\nconst a = 1;\n``` ````
  - ရလဒ်: `{ code: "STRUCT_CODE_LANG", level: "error", category: "structure", message: 'Code block 1 should use language "js", found "python".', line: 1 }` (content တူတာမို့ `STRUCT_CODE_CONTENT` မထွက်ပါ)

**c) `checkUrls`**
- စည်းမျဉ်း: link နဲ့ image က URL တွေကို document order အတိုင်း စုပြီး အရေအတွက်နဲ့ တစ်ခုချင်းစီရဲ့ URL တူရမယ်။
- ဥပမာ:
  - Source: `[docs](https://a.com)`
  - Translated: `[စာတမ်း](https://b.com)`
  - ရလဒ်: `{ code: "STRUCT_URL_MISMATCH", level: "error", category: "structure", message: 'URL 1 should be "https://a.com", found "https://b.com".', line: 1 }`

**Count မတူတဲ့အခါ**: `STRUCT_HEADING_COUNT`, `STRUCT_CODE_COUNT`, `STRUCT_URL_COUNT` ထွက်မယ်၊ ဒါပေမယ့် နှစ်ဖက်လုံးမှာ ရှိတဲ့ index တွေကို ဆက်နှိုင်းယှဉ်တာမို့ ပြဿနာတွေ တတ်နိုင်သလောက် မြင်ရမယ်။ Empty string နှစ်ခုဆို `[]` ပြန်မယ်။

## 5. မသေချာမှု / prompt မှာ မပါဘဲ ဆုံးဖြတ်ထားမှုများ

- `structure.ts` မှာ `collectUrls` နဲ့ `isUrlNode` ကို ထည့်ထားတယ် — link နဲ့ image ကို document order တစ်ခုတည်း စုနိုင်ဖို့ပါ (link တွေကိုအရင်၊ image တွေကိုနောက် ခွဲစုရင် order မှားမှာမို့)။
- `markdown.ts` ကနေ `isParent` ကို export လုပ်ထားတယ် — `structure.ts` က walker မှာ ပြန်သုံးဖို့ပါ။
- `countLabel` helper ထည့်ထားတယ် — message တွေမှာ "1 heading" / "2 headings" စသဖြင့် grammar မှန်ဖို့ပါ။
- Count mismatch issue တွေမှာ `line` မထည့်ထားပါ (node တစ်ခုတည်းနဲ့ မသက်ဆိုင်လို့)။ Per-index issue တွေမှာ translated node ရဲ့ `position?.start.line` ကို သုံးထားတယ်။
- `lang` မရှိတဲ့ code block ကို message မှာ `"none"` လို့ ပြထားတယ်။
- `@types/mdast` ရဲ့ `Node` က union မဟုတ်ဘဲ base interface ဖြစ်တာကြောင့် `collectNodes` က `Node[]` ပြန်ပြီး၊ `filter(isHeading)` / `filter(isCode)` predicates နဲ့ သီးသန့် type ခွဲထားတယ်။
- `pnpm add` က ရှိပြီးသား peer warning တစ်ခု ပြတယ်: `✗ 1 peer dependency has issues: eslint` — ဒီ task နဲ့ မဆိုင်ပါ၊ မပြင်ထားပါ။
- Next.js agent-feedback reporting pass ကို ညွှန်ကြားချက်အတိုင်း မလုပ်ပါ။

---
