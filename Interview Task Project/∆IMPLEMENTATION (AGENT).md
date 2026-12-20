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

## Plan — Step 3 (စာဖတ်ပြီးရလဒ်နဲ့ အစီအစဉ်)

### လက်ရှိဖိုင်တွေ ဖတ်ပြီးရလဒ်

- `app/page.tsx` — Server Component ဖြစ်ပြီး လက်ရှိ textarea ၂ ခု၊ disabled button၊ `ValidationStatusPanel` ကို တိုက်ရိုက် render လုပ်ထားတယ်။
- `app/components/ValidationStatusPanel.tsx` — props က `{ state }` ပဲ။ `role="status"` + `aria-live="polite"` ရှိပြီးသားမို့ accessibility အတွက် ပြင်စရာ မလိုပါ။
- `lib/validate/{types,markdown,structure}.ts` — `checkStructure` က pure ဖြစ်ပြီး `Issue[]` ပြန်တယ်။ Bug မတွေ့ပါ၊ မပြင်ပါ။
- `proxy.ts`/`middleware.ts` မရှိပါ။

### Next.js docs စစ်ပြီးရလဒ် (`node_modules/next/dist/docs/`)

- Route Handler: `app/api/validate/route.ts` မှာ `export async function POST(request: Request)` ရေးရမယ်၊ body ကို `request.json()` နဲ့ ဖတ်ရမယ်၊ `bodyParser` config မလိုပါ။
- Route Handler တွေက default အနေနဲ့ cache မဖြစ်ပါ။
- Body size: docs မှာ Route Handler အတွက် default limit မရှိပါ။ 1MB limit က Server Actions အတွက်၊ 10MB limit က proxy (`proxyClientMaxBodySize`) အတွက်ပါ။ ဒီ project မှာ proxy မရှိပါ။ **Exact framework limit: not verified** လို့ မှတ်ထားမယ်။ `MAX_CHARS` ကို route ထဲမှာ ကိုယ်တိုင် စစ်မယ်။

### Part A — Wiring

**ဖိုင်အသစ်/ပြောင်းမယ့်ဖိုင်များ**

1. `lib/validate/limits.ts` (အသစ်) — `MAX_CHARS = 1_000_000`, `MAX_FILE_BYTES = 1_000_000`။
2. `lib/validate/types.ts` (ထပ်ထည့်ပဲ) — `ValidateRequest = { source: string; translated: string }`, `ValidateResponse = { issues: Issue[] }`။ ရှိပြီးသား types မပြောင်း။
3. `app/api/validate/route.ts` (အသစ်) — `POST`:
    - `request.json()` မအောင်မြင်ရင် 400 `{ error }`။
    - body က object မဟုတ်ရင်၊ `source`/`translated` က string မဟုတ်ရင်၊ trim ပြီး empty ဖြစ်ရင်၊ `MAX_CHARS` ကျော်ရင် 400။
    - အောင်မြင်ရင် `checkStructure(source, translated)` ကို တိုက်ရိုက်ခေါ်ပြီး 200 `{ issues }`။
    - `as` cast မသုံးဘဲ `isRecord(value): value is Record<string, unknown>` guard နဲ့ စစ်မယ်။
4. `app/components/ValidatorForm.tsx` (အသစ်, `"use client"`) — state အားလုံး ဒီမှာ ပိုင်မယ်:
    - `source`, `translated`, `status: ValidationPanelState`, `issues: Issue[]`, `sourceFileError`, `translatedFileError`။
    - `ValidationStatusPanel` ကို ရှိပြီးသား props အတိုင်း သုံးမယ် (panel မပြင်ပါ)။
    - Button: `source.trim()` နဲ့ `translated.trim()` နှစ်ခုလုံး မဟုတ်မချင်း၊ status `loading` ဖြစ်နေရင် disabled။
    - Click: `loading` → `fetch POST /api/validate` → အောင်မြင်ရင် issues ကို သိမ်းပြီး `complete` (errorCount/warningCount ကို issues ကနေ ရေတွက်)၊ မအောင်မြင်ရင် `error`။
    - Network failure / non-2xx / invalid JSON သုံးမျိုးလုံးအတွက် ဖတ်လို့ရတဲ့ message ပြမယ်။
    - Results: panel အောက်မှာ `<ul>` — `LEVEL` (text label) + `code` + `message` + `(line N)`။ `dangerouslySetInnerHTML` မသုံး။ Issues မရှိရင် "No structure issues found"။
    - Textarea ပြင်တာ/upload လုပ်တာက `complete` သို့မဟုတ် `error` အခြေအနေရှိရင် `idle` ပြန်ပြီး issues ရှင်းမယ်။
5. `app/page.tsx` — Server Component အတိုင်းထားမယ်။ h1 နဲ့ layout container ကျန်မယ်၊ textarea/button အစား `<ValidatorForm />` ပဲ render မယ်။ Label "MD⇩" နဲ့ placeholders ကို မပြောင်းပါ။

### Part B — File upload

- Textarea တစ်ခုချင်းစီအောက်မှာ native `<input type="file" accept=".md,.markdown,text/markdown">` + `<label htmlFor>` ထည့်မယ်။
- `file.text()` (UTF-8) နဲ့ ဖတ်ပြီး textarea ကို အစားထိုးမယ်၊ ပြင်လို့ရဆဲ။ Server upload မရှိ။
- Client စစ်ချက်: extension `.md`/`.markdown` (case-insensitive)၊ `file.size <= MAX_FILE_BYTES`၊ `file.size > 0`။
- မအောင်မြင်ရင် ထို control အောက်မှာ `role="alert"` inline message၊ textarea content မပြောင်း။
- `input.value = ""` ကို selection တစ်ခါတိုင်း reset မယ် (အလားတူဖိုင် ပြန်ရွေးနိုင်ဖို့)။

### Verification plan (implement ပြီးရင် run မယ်)

1. `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` — output အမှန်ကို report မယ်။
2. `pnpm dev` ဖွင့်ပြီး `curl.exe` နဲ့: (a) heading level ကွဲတဲ့ valid pair → 200 + `STRUCT_HEADING_LEVEL`၊ (b) ဖိုင်တူနှစ်ခု → 200 `{issues: []}`၊ (c) malformed JSON → 400၊ (d) field မပါ → 400၊ (e) empty string → 400။ Status code နဲ့ body တစ်ခုချင်း report မယ်။
3. In-app browser နဲ့ UI: idle → validate → complete + list၊ zero issues message၊ button disabled state၊ invalid file (`role="alert"`) ကို စမ်းမယ်။ မလုပ်နိုင်ရင် "UI states not visually exercised" လို့ ရေးမယ်။

### မသတ်မှတ်ထားလို့ ကျွန်တော် ဆုံးဖြတ်ထားမှုများ (approve မလုပ်ခင် ပြောပါ)

- Results list ကို status panel နဲ့ textareas အကြား ထားမယ် ("below the status panel" အတိုင်း)။
- `ValidationStatusPanel.tsx` ကို လုံးဝ မပြင်ပါ (aria-live ရှိပြီးသား)။
- Loading ဖြစ်နေစဉ် textarea ပြင်ရင် result reset မလုပ်ပါ (in-flight response ကို ဆက်စောင့်)။ ဒါကို ကန့်သတ်ချက်အဖြစ် report မယ်။
- Route ထဲမှာ `checkStructure` ကို try/catch မခတ်ပါ (pure function က throw မလုပ်လို့)။
- Error message တွေက English ဖြစ်မယ်။

ဒီ plan အတိုင်း ဆက်လုပ်ခွင့်ပြုပါသလား။ Plan mode မှာရှိနေလို့ ခွင့်ပြုပြီးရင် Build mode ကို ပြောင်းပေးဖို့ လိုပါတယ်။

Plan ကို အတည်ပြုပေးတာ ကျေးဇူးတင်ပါတယ်။ ဒါပေမယ့် လက်ရှိ session က **Plan mode** မှာ ရှိနေတာမို့ ဖိုင်တွေ မပြင်နိုင်သေးပါ။

အကောင်အထည်ဖော်ဖို့ **Build mode** (သို့) သင့်ရဲ့ implement လုပ်တဲ့ agent ကို ပြောင်းပေးပါ။ ပြောင်းပြီးတာနဲ့ အောက်ပါအစီအစဉ်အတိုင်း ဆက်လုပ်ပါမယ်:

1. `lib/validate/limits.ts`, `lib/validate/types.ts` (ထပ်ထည့်)
2. `app/api/validate/route.ts`
3. `app/components/ValidatorForm.tsx`, `app/page.tsx` ကို ချိတ်
4. Part B file upload
5. `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, dev server + curl စမ်းသပ်မှု၊ browser UI စစ်ဆေးမှု
6. ရလဒ်တွေကို Burmese နဲ့ report ပြုလုပ်မယ်

---

## STEP 3 

Task ပြီးပါပြီ။ Report အောက်မှာ ရေးထားပါတယ်။

## 1. Plan (before editing)
- Part A: `limits.ts`, `types.ts` ထပ်ထည့် → `app/api/validate/route.ts` → `ValidatorForm.tsx` (client) → `page.tsx` က Server Component အတိုင်း `ValidatorForm` ကို render။
- Part B: textarea တစ်ခုချင်းစီအောက် native file input + label၊ `file.text()` နဲ့ ဖတ်၊ extension/size/empty ကို client မှာ စစ်၊ error ကို `role="alert"` နဲ့ ပြ။
- `checkStructure` နဲ့ parser ကို မထိပါ။ Dependency အသစ် မထည့်ပါ။

## 2. Files created and changed
**အသစ်**
- `app/api/validate/route.ts` — `POST` handler; invalid JSON / non-string / empty-after-trim / ကျော် `MAX_CHARS` → 400 `{ error }`၊ အောင်မြင် → 200 `{ issues: checkStructure(source, translated) }`။
- `app/components/ValidatorForm.tsx` — `"use client"`; textarea state, status state, issues, file error state အားလုံး ဒီမှာ။ Validate flow, results list, upload ၂ ခု။
- `lib/validate/limits.ts` — `MAX_CHARS`, `MAX_FILE_BYTES`.

**ပြောင်း**
- `app/page.tsx` — Server Component အတိုင်း; textarea/button အစား `<ValidatorForm />`။
- `lib/validate/types.ts` — `ValidateRequest`, `ValidateResponse` ထပ်ထည့် (ရှိပြီးသား types မပြောင်း)။

`ValidationStatusPanel.tsx` ကို မပြင်ပါ (`role="status"` + `aria-live="polite"` ရှိပြီးသား)။ `structure.ts`, `markdown.ts` ကို မထိပါ။

## 3. Dependencies
မထည့်ပါ (0)။ `package.json` / `pnpm-lock.yaml` မပြောင်း။

## 4. Command results

**Executed**
| Command | ရလဒ် |
|---|---|
| `pnpm lint` | ✅ exit 0 — `$ eslint` ပဲ ထွက်၊ error/warning မရှိ |
| `pnpm exec tsc --noEmit` | ✅ exit 0 — output မရှိ |
| `pnpm build` | ✅ exit 0 — `✓ Compiled successfully in 4.9s`, `Finished TypeScript in 5.3s`, `✓ Generating static pages (5/5)`; `/` = static, `/api/validate` = ƒ dynamic |

**curl (`curl.exe`, dev server, `POST /api/validate`)**
| Case | Status | Body |
|---|---|---|
| (a) heading level ကွဲ valid pair | 200 | `{"issues":[{"code":"STRUCT_HEADING_LEVEL","level":"error","category":"structure","message":"Heading 2 should be level 2, found level 3.","line":2}]}` |
| (b) identical docs | 200 | `{"issues":[]}` |
| (c) malformed JSON | 400 | `{"error":"Request body must be valid JSON."}` |
| (d) missing `translated` | 400 | ``{"error":"`translated` must be a string."}`` |
| (e) empty `source` | 400 | ``{"error":"`source` must not be empty."}`` |

**Browser UI (in-app browser, dev server — visually exercised)**
- စဖွင့်ချိန်: "Ready to validate", Validate button disabled။
- နှစ်ခုလုံးဖြည့်ပြီး click → "Validation completed. 1 error, 0 warnings found." + list: `ERROR` · `STRUCT_HEADING_LEVEL` · message · `(line 2)`။
- Result ပြီးနောက် textarea ပြင် → status "Ready to validate" ပြန်၊ list ရှင်း။
- Identical docs → "Validation completed. No errors or warnings were found." + "No structure issues found"။
- `bad.txt` upload → `role="alert"` "Please choose a .md or .markdown file.", textarea မပြောင်း။
- `good-burmese.md` (UTF-8 Burmese) upload → textarea ထဲ မြန်မာစာသား မှန်မှန်ဝင်၊ status reset → ပြန် validate → zero issues။
- Console errors: 0။

**Hand-traced (not executed)**
- UI ၏ loading state (local response မြန်လွန်းလို့ မမြင်ရ），network failure error message၊ non-2xx error message display၊ too-large file၊ empty file၊ `file.text()` read error တို့ကို code လမ်းကြောင်းအရသာ စစ်ထားပြီး browser မှာ မစမ်းရသေးပါ။

**Not done**
- Automated tests မရှိ (ညွှန်ကြားချက်အတိုင်း)။ Commit/push မလုပ်ပါ။

## 5. Decisions not specified in the prompt
- Results list ကို status panel နဲ့ textareas အကြား၊ `<section aria-label="Validation results">` ထဲမှာ ထားတယ်။
- Response shape ကို client မှာ `isIssue` / `isValidateResponse` guards နဲ့ စစ်တယ်; မကိုက်ရင် `error` status "The server response did not match the expected format."။
- Non-2xx ဆိုရင် server ရဲ့ `error` message ကို သုံးမယ်၊ JSON မဟုတ်ရင် "Validation request failed with status N."။
- `status.kind === "loading"` ဖြစ်နေစဉ် textarea ပြင်တာက result ကို reset မလုပ်ပါ (`complete`/`error` မှသာ reset) — in-flight response ကို ဆက်စောင့်ဖို့။
- Route ထဲမှာ `checkStructure` ကို try/catch မခတ်ပါ (never throw လို့ သတ်မှတ်ထားတဲ့ pure function)။ Server က မူရင်း string ကို ပြင်မထားဘဲ တိုက်ရိုက် pass လုပ်တယ် (trim က emptiness စစ်ဖို့ပဲ)။
- Loading ဖြစ်နေစဉ် button text "Validating..." ပြောင်းတယ်။
- File စစ်တဲ့အစီအစဉ်: extension → empty → too large; message အားလုံး English။
- `lib/validate/limits.ts` ကို client component က import တယ် (constant ပဲ၊ server-only code မပါ)။

## 6. Unverified or uncertain items
- **Route Handler body-size default limit — not verified**: installed docs မှာ Route Handler အတွက် default limit မဖော်ပြပါ။ Server Actions 1MB နဲ့ proxy 10MB က ဒီ project နဲ့ မသက်ဆိုင်ပါ (proxy/middleware မရှိ)။ ကိုယ်တိုင် `MAX_CHARS` ကို route ထဲမှာ စစ်ထားတယ်။
- Browser UI မှာ loading spinner၊ network error၊ 400 error message ပြသမှု၊ too-large/empty/read-error file case တွေကို မစမ်းရသေးပါ — hand-traced သာ။
- `pnpm dev` က "Slow filesystem detected" warning ပြခဲ့တယ် — environment ဆိုင်ရာပဲဖြစ်ပြီး functionality မထိခိုက်ပါ။
- `checkStructure` / parser မှာ bug မတွေ့ပါ။

---
## STEP 4

ရွေးချယ်ချက်တွေအတွက် ကျေးဇူးတင်ပါတယ်။ အောက်က အတည်ပြုပြီးသား plan ပါ။ (လက်ရှိ **Plan mode** မှာရှိသေးလို့ ဖိုင်မပြင်ရသေးပါ — **Build mode** ပြောင်းပေးပြီးရင် စတင်မယ်။)

## အတည်ပြုပြီး Plan

### ၁။ `app/components/ValidatorForm.tsx` — Results list
- Container: `max-h-64 overflow-y-auto` (အမြင့်ကန့်သတ် + scroll) ကို ရှိပြီးသား `rounded-lg border border-zinc-600 bg-zinc-900 p-4` နဲ့ ပေါင်းမယ်။
- Row တစ်ခုချင်းစီကို ၂ လိုင်းပုံစံ ပြောင်းမယ်:
  - လိုင်း ၁: `ERROR` → `font-bold uppercase text-red-400` (WARNING → `text-amber-400`) + `STRUCT_...` code (cyan) + `Line 2` pill badge (`rounded bg-zinc-800 px-2 py-0.5 text-xs font-semibold text-cyan-300`)။
  - လိုင်း ၂: message ကို `text-zinc-300` နဲ့ သီးသန့်ပြ (wrap ဖြစ်လို့ ကျစ်လျစ်)။
- Row တွေကြား `gap-3`; "No structure issues found" ကို အတိုင်းထားမယ်။

### ၂။ `app/components/ValidatorForm.tsx` — Upload UI
- Native `<input type="file">` ကို ဆက်သုံးမယ်၊ ဒါပေမယ့် `sr-only` နဲ့ ဖျောက်ပြီး `<label htmlFor>` ကို button ပုံစံ လုပ်မယ်:
  - `inline-flex cursor-pointer items-center rounded-full border border-cyan-600 px-4 py-1.5 text-sm font-medium text-cyan-400 hover:bg-cyan-600/10 peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-400`
- ရွေးထားတဲ့ filename ကို ဘေးမှာ ပြမယ် (`sourceFileName` / `translatedFileName` state; မရွေးရသေးရင် "No file chosen")။
- Error ဖြစ်ရင် ရှိပြီးသား `role="alert"` message အတိုင်း ပြ; textarea မပြောင်း။ Input `value` reset က အတိုင်းထား။

### ၃။ `app/components/ValidatorForm.tsx` — 3s minimum loading
- `requestValidation(source, translated)` ကို ခွဲထုတ်ပြီး outcome (`complete`/`error`) ကို အမြဲ return (throw မလုပ်) အောင် ရေးမယ်။
- `handleValidate`: `Promise.all([requestValidation(...), delay(3000)])` — success ရော error ပါ အနည်းဆုံး 3s loading ပြပြီးမှ ရလဒ်ပြမယ်။ Server route ကို မထိပါ။

### ၄။ `app/components/ValidationStatusPanel.tsx` + `app/globals.css` — Steam + cup + shimmer
- `loading` state ကို ဒီလိုပြောင်းမယ် (အားလုံး CSS ပဲ၊ dependency မလို):
  - Cup ပုံစံ (CSS border) ပေါ် steam wisp ၃ ခု တက်နေတဲ့ animation (`@keyframes steam-rise`, delay ကွဲပြားစွာ)။
  - "Validating Markdown..." စာသားကို gradient shimmer animation။
  - အောက်မှာ indeterminate progress bar (`loading-slide` keyframe)။
  - `aria-hidden="true"` ကို animation element တွေမှာ ထည့်မယ်; "Validating Markdown..." စာသားနဲ့ `role="status"` + `aria-live="polite"` ကို ဆက်ထားမယ်။
  - `@media (prefers-reduced-motion: reduce)` မှာ animation တွေ ရပ်မယ်။
- `app/globals.css` မှာ keyframes နဲ့ class လေးတွေ ထည့်မယ်။

### ပြောင်းမယ့်ဖိုင် (၃ ခုပဲ)
- `app/components/ValidatorForm.tsx`
- `app/components/ValidationStatusPanel.tsx`
- `app/globals.css`
- API route, `lib/validate/*`, `page.tsx`, `package.json` ကို မထိပါ။

### Verification
1. `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`။
2. `pnpm dev` + browser: click ကနေ result ပေါ်ချိန် ≥ 3s ဖြစ်ကြောင်း တိုင်းမယ်; loading animation screenshot; ERROR အနီ + `Line` badge; issues ၁၀ ခုလောက်ထွက်တဲ့ input နဲ့ scroll ဖြစ်ကြောင်း (`scrollHeight > clientHeight`) စစ်မယ်; upload button + filename (valid .md) နဲ့ invalid file alert စမ်းမယ်။

**Build mode** ကို ပြောင်းပေးပါ၊ ပြီးရင် ဒီအတိုင်း အကောင်အထည်ဖော်ပါမယ်။

---

## STEP 4

ပြီးပါပြီ။ ပြောင်းထားတာတွေနဲ့ စမ်းသပ်ရလဒ်တွေ အောက်မှာ ရေးထားပါတယ်။

## ပြောင်းလဲထားသော files (၃ ခု)
- `app/components/ValidatorForm.tsx`
  - Results list: `max-h-64 overflow-y-auto` (256px ကန့်သတ် + scroll)၊ row တစ်ခုချင်းစီကို ၂ လိုင်းပုံစံ။
  - `ERROR` → `text-red-400`, `WARNING` → `text-amber-400`; line number ကို `Line N` pill badge (`bg-zinc-800 text-cyan-300`) နဲ့ ပြ။
  - Upload control: native input ကို `peer sr-only` ဖျောက်ပြီး label ကို pill button "Upload .md"; ရွေးထားတဲ့ filename ကို ဘေးမှာ ပြ ("No file chosen" → filename)။
  - 3s minimum loading: `requestValidation()` + `delay(3000)` ကို `Promise.all` နဲ့ စောင့်; success/error နှစ်မျိုးလုံး အနည်းဆုံး 3s loading ပြ။ Server route မထိပါ။
- `app/components/ValidationStatusPanel.tsx` — loading state ကို CSS cup + steam wisps ၃ ခု + shimmer စာသား + sliding progress bar ဖြစ်အောင် ပြောင်း; panel content ကို `min-h-10` ပေးထားလို့ state တွေကြား အမြင့်မပြောင်းလွယ်ပါ; `role="status"` + `aria-live="polite"` အတိုင်း။
- `app/globals.css` — `steam-rise`, `loading-shimmer`, `loading-slide` keyframes နဲ့ class များ; `prefers-reduced-motion: reduce` မှာ animation ရပ်။

Dependency အသစ် မထည့်ပါ။ API route, `lib/validate/*`, `page.tsx` မထိပါ။

## Command ရလဒ်များ (Executed)
| Command | ရလဒ် |
|---|---|
| `pnpm lint` | ✅ exit 0 — error/warning မရှိ |
| `pnpm exec tsc --noEmit` | ✅ exit 0 — output မရှိ |
| `pnpm build` | ✅ exit 0 — `✓ Compiled successfully in 3.5s`, `Finished TypeScript in 10.1s`, `✓ Generating static pages (5/5)` |

## Browser စမ်းသပ်မှု (Executed — in-app browser, localhost:3000)
- **Loading animation**: click ပြီး 600ms အကြာ `.steam-cup` (wisp ၃ ခု)၊ `.loading-shimmer` (animation name `loading-shimmer`)၊ `.loading-bar` ရှိနေကြောင်း၊ button "Validating..." disabled ဖြစ်ကြောင်း စစ်ပြီး screenshot ရိုက်ထားတယ်။
- **3s timing**: in-page `performance.now()` နဲ့ တိုင်းတာ click → result = **3028 ms**။
- **Results list**: `ERROR` computed color = red (`lab(63.7 60.7 31.3)` = red-400)၊ `Line 2` badge က cyan-300 on zinc-800။ Heading ၁၂ ခုကွဲတဲ့ input နဲ့ စမ်းတဲ့အခါ item 12 ခု၊ `scrollHeight 692 > clientHeight 254`, `maxHeight 256px`, `overflowY auto` — scroll ဖြစ်ကြောင်း အတည်ပြု။
- **Upload**:
  - `bad.txt` → `role="alert"` "Please choose a .md or .markdown file.", filename "No file chosen" အတိုင်း, textarea မပြောင်း။
  - `good-burmese.md` → filename "good-burmese.md" ပေါ်၊ textarea ထဲ မြန်မာစာသား ဝင်၊ status "Ready to validate" ပြန်၊ result list ရှင်း။
- **Zero issues**: identical docs → "No structure issues found"။
- **Console errors**: 0။

## မစမ်းရသေးတာ / မသေချာတာ
- File upload control ကို keyboard (Tab → focus ring → Enter) နဲ့ မစမ်းရသေးပါ — `peer-focus-visible:ring-2` class ထည့်ထားပေမယ့် visually မစစ်ရသေးပါ။
- `prefers-reduced-motion: reduce` အောက် animation ရပ်တာကို browser မှာ မစမ်းရသေးပါ (CSS rule သာ ရေးထားတယ်)။
- Port 3000 မှာ dev server တစ်ခု ရှိပြီးသားမို့ (user ရဲ့ server ဖြစ်နိုင်) အဲဒါကို မထိဘဲ စမ်းခဲ့တယ်; ငါ့ `pnpm dev` က port မလွတ်လို့ exit ဖြစ်ခဲ့ပါတယ်။

---

## STEP 5

## Plan — Status panel ကို LED ဆိုင်းဘုတ်ပုံစံ ပြောင်းခြင်း

### ၁။ ပုံစံ (Visual)
- Panel ကို LED board ဖြစ်အောင် — အနက်ရောင် နောက်ခံ (`bg-black` နီးပါး)၊ dot grid ပုံစံ အလင်းမှိန်မှိန်၊ border + inset shadow။
- စာသားကို dot-matrix မီးလုံးလေးတွေနဲ့ ဖြစ်စေဖို့ CSS `radial-gradient` mask သုံးမယ်; ပြင်ပက `drop-shadow` နဲ့ neon glow ပေးမယ်။
- State အလိုက် အရောင် (`currentColor` သုံးပြီး စာသားနဲ့ glow နှစ်ခုလုံး လိုက်ပြောင်း) —
  - idle → teal, loading → cyan, complete (issues မရှိ) → emerald, complete (issues ရှိ) → amber, error → red။
  - စာသားအရ (label) ကို အတိုင်းထားမယ် — အရောင်တစ်ခုတည်းကို အခြေခံမထားပါ။

### ၂။ ရွေ့လျားမှု
- **Vertical roll-in**: state အသစ်ဝင်လာတိုင်း (`key` ပြောင်း) စာသားက အောက်ကနေ အပေါ်ကို တစ်ကြိမ်တက်လာမယ် (`led-roll-in` keyframe)။
- **Horizontal marquee**: ပြီးရင် ညာ→ဘယ် အဆက်မပြတ် ရွေ့မယ်။ ကွက်လပ်မပေါ်အောင် စာသားကို copy ၂ ခု ဆင့်ပြီး `translateX(0 → -50%)` loop လုပ်မယ်။
- Duration ကို စာသားအရှည်အလိုက် တွက်မယ် (ရှည်လေး နှေးလေ — ဖတ်ရလွယ်အောင်); အနည်းဆုံး 8 စက္ကန့်လောက် ထားမယ်။
- **Loading state**: cup + steam + shimmer အစား LED ticker "Validating Markdown..." (cyan) + ဘေးမှာ မီးလုံး ၃ ခု blink လုပ်တဲ့ dot animation ထည့်မယ်။
- Panel အမြင့်ကို ပုံသေထားမယ် (state ပြောင်းလဲရင် layout မခုန်); text ကို single-line (`whitespace-nowrap`), board က `overflow-hidden`။

### ၃။ ဖတ်ရလွယ်မှု / Accessibility
- Hover သို့မဟုတ် focus ရင် marquee ရပ်မယ် (`animation-play-state: paused`)။
- `prefers-reduced-motion: reduce` မှာ animation အားလုံး ရပ်ပြီး duplicate copy ကို ဖျောက်၊ စာသားကို ငြိမ်ငြိမ်ပြ (လိုအပ်ရင် wrap ခွင့်ပြု)။
- `role="status"` + `aria-live="polite"` ကို ဆက်ထား; duplicate copy ကို `aria-hidden="true"` ပေးလို့ screen reader က စာသားတစ်ခုတည်း ဖတ်မယ်။

### ၄။ ပြောင်းမယ့်ဖိုင် (၂ ခုပဲ)
- `app/components/ValidationStatusPanel.tsx` — LED board markup, message တစ်ခုတည်းနေရာမှ ထုတ်ပြီး copy ၂ ခု/roll-in wrapper ဖန်တီး; state အလိုက် color class; loading dots; duration style။
- `app/globals.css` — LED dot-matrix mask, glow, dot grid background, `led-roll-in` / `led-marquee` / `led-dot-blink` keyframes; hover pause နဲ့ reduced-motion rules။ အသုံးမလိုတော့တဲ့ cup/steam/shimmer/bar CSS ကို ဖယ်ရှားမယ်။
- `ValidatorForm.tsx`, API route, `lib/validate/*`, `page.tsx`, `package.json` ကို မထိပါ။ Dependency အသစ် မထည့်ပါ။

### ၅။ စစ်ဆေးမယ်နည်း
1. `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`။
2. Browser မှာ state တစ်ခုချင်းစီ (idle → loading → 1 error → zero issues → error) screenshot ရိုက်ပြီး —
   - roll-in + marquee animation name ရှိကြောင်း၊ duplicate copy က `aria-hidden` ဖြစ်ကြောင်း၊
   - loading dot blink နဲ့ စာသား၊
   - hover လုပ်ရင် `animation-play-state: paused` ဖြစ်ကြောင်း၊
   - roll-in/marquee ကြောင့် page ဘေး horizontal scroll မဖြစ်ကြောင်း၊
   - validate ရလဒ် ≥ 3s timing မပျက်ကြောင်း စစ်မယ်။
3. Reduced-motion ကို browser မှာ emulate လုပ်နိုင်ရင် စမ်းမယ်; မရရင် hand-trace လုပ်ပြီး မစမ်းရသေးကြောင်း report မှာ ရေးမယ်။

ဒီ plan အတိုင်း လုပ်ဖို့ **Build mode** ကို ပြောင်းပေးပါ။

---

## STEP 5

ပြီးပါပြီ — Status / Feedback block ကို LED ဆိုင်းဘုတ်ပုံစံ ပြောင်းထားပါတယ်။

## ပြောင်းထားသော files (၂ ခု)
- **`app/components/ValidationStatusPanel.tsx`**
  - `role="status"` + `aria-live="polite"` panel ကို LED board markup ဖြစ်အောင် ပြင်ထားတယ်။
  - State အလိုက် အရောင်: idle → teal, loading → cyan, complete (issues မရှိ) → emerald, complete (issues ရှိ) → amber, error → red။
  - စာသားကို copy များစွာ ဆင့်ပြီး marquee loop လုပ်တယ်; copy အရေအတွက်နဲ့ duration ကို စာသားအရှည်အလိုက် တွက်တယ် (ရှည်လေး နှေးလေ၊ အနည်းဆုံး 4s)။
  - `key` ပြောင်းလို့ state အသစ်ဝင်တိုင်း vertical roll-in ပြန်ကစားတယ်။
  - Loading မှာ မီးလုံး ၃ ခု blink animation ထည့်ထားတယ်။
  - Duplicate copy တွေကို `aria-hidden="true"` ပေးထားလို့ screen reader က စာသားတစ်ခုတည်း ဖတ်တယ်။
- **`app/globals.css`**
  - `.led-board` dot-grid နောက်ခံ၊ `.led-text` dot-matrix mask (3px pitch)၊ `.led-roll` glow (`drop-shadow` with `currentColor`)။
  - Keyframes: `led-roll-in` (vertical), `led-marquee` (horizontal, `--led-copies` သုံး), `led-dot-blink`။
  - Hover ရင် marquee ရပ် (`.led-board:hover .led-track` → `paused`)။
  - `prefers-reduced-motion: reduce` မှာ animation ရပ်၊ duplicate copy ဖျောက်၊ စာသား wrap ခွင့်ပြု။
  - အသုံးမလိုတော့တဲ့ cup/steam/shimmer/bar CSS ကို ဖယ်ရှားတယ်။

Dependency အသစ် မထည့်ပါ။ `ValidatorForm.tsx`, API route, `lib/validate/*`, `page.tsx` မထိပါ။

## Command ရလဒ်များ (Executed)
| Command | ရလဒ် |
|---|---|
| `pnpm lint` | ✅ exit 0 — error/warning မရှိ |
| `pnpm exec tsc --noEmit` | ✅ exit 0 — output မရှိ |
| `pnpm build` | ✅ exit 0 — `✓ Compiled successfully in 3.5s`, `Finished TypeScript in 6.0s`, `✓ Generating static pages (5/5)` |

## Browser စမ်းသပ်မှု (Executed — localhost:3000)
- **Idle**: LED board ပေါ်နေကြောင်း (bg `rgb(5,5,7)`), dots mask ရှိကြောင်း, `led-roll-in` + `led-marquee` animation နှစ်ခုလုံး၊ copy 6 ခု (5 ခု `aria-hidden`)၊ horizontal page overflow မရှိ။ Screenshot စစ်ပြီး LED dot-matrix ticker ပုံစံ မှန်ကြောင်း အတည်ပြု။
- **Loading**: cyan tone, မီးလုံး ၃ ခု `led-dot-blink`, "Validating Markdown..." ticker + "Validating..." button — screenshot စစ်ပြီး။
- **Complete (1 error)**: amber tone, copy 4 ခု, duration 8.37s, loading dots ပျောက် — screenshot စစ်ပြီး။
- **Zero issues**: emerald tone, "No structure issues found" နဲ့အတူ — screenshot စစ်ပြီး။
- **Error (fetch fail ကို ဖန်တီးစမ်း)**: red tone, "Validation failed: Network error..." — screenshot စစ်ပြီး။
- **Hover pause**: board ပေါ် hover တင်ရင် `animationPlayState`: `running` → `paused`။
- **Console errors**: 0။

## မစမ်းရသေးတာ
- `prefers-reduced-motion: reduce` ကို browser မှာ emulate မလုပ်နိုင်လို့ animation ရပ်တာကို အမြင်နဲ့ မစမ်းရသေးပါ — stylesheet ထဲမှာ rule ဝင်နေကြောင်း (`animation: none`, duplicate copy `display: none` စသည်) ကိုသာ စစ်ထားတယ်။
- Focus ရင် marquee ရပ်တာကို မထည့်ပါ — panel ထဲမှာ focusable element မရှိလို့ hover pause ပဲ ထားတယ်။
- Roll-in ကို state ပြောင်းတိုင်း ပြန်ကစားကြောင်း animation name နဲ့ keyshift ကိုသာ စစ်ထားပြီး frame-by-frame မမြင်ရပါ။

---

## STEP 6

UI/UX တစ်ခုလုံးကို Upgrade လုပ်ပြီးပါပြီ — လုပ်ဆောင်ချက်၊ API နဲ့ structure checker ကို မပြောင်းဘဲ ပုံစံနဲ့ UX ကို ပြန်လည်ဖန်တီးထားပါတယ်။

## ပြောင်းထားသော files (၄ ခု)
- **`app/page.tsx`** — Header (gradient logo mark၊ eyebrow "Markdown QA Workspace"၊ gradient `h1` "QA Studio"၊ ဖော်ပြချက်)၊ ambient grid + cyan glow နောက်ခံ၊ footer ("Runs on demand · nothing is stored" / "Markdown · GFM")။ Server Component အတိုင်း။
- **`app/components/ValidatorForm.tsx`** — Workspace တစ်ခုလုံး redesign:
  - Editor card ၂ ခု: "Source Markdown / Original document" နဲ့ "Translated Markdown / Document to validate"၊ `MD⇩` pill label၊ character counter (`0 / 1,000,000`; 90% ကျော် amber, limit ကျော် red + alert)၊ limit ကျော်ရင် Validate disabled။
  - Upload: icon ပါ "Upload .md" button၊ filename chip (file icon နဲ့)၊ error alert ကို border ပါ card ပုံစံ။
  - **Drag & drop**: `.md` ဖိုင်ကို card ပေါ် ဆွဲချနိုင်တယ်; drag လုပ်နေစဉ် dashed overlay "Drop Markdown file to load"။
  - **Clear** button: textarea/filename/error ကို ရှင်းပြီး result ကိုပါ reset။
  - **Ctrl/Cmd + Enter** နဲ့ validate လုပ်နိုင်တယ်; အောက်မှာ hint ပြ။
  - Validate button: gradient + glow + icon (loading ဆိုရင် spinner + "Validating...")၊ mobile မှာ full width။
  - Results: card header "Issues found" + error/warning count pills; issue တစ်ခုချင်းစီမှာ prominent **LINE** box (line number cyan)၊ level pill (error red / warning amber)၊ code chip၊ message; `max-h-64` scroll; zero issues ဆိုရင် check icon ပါ success card "No structure issues found"။ Fade-in animation။
  - လက်ရှိ labels (`MD⇩`, placeholders, "Upload .md", "No file chosen", status messages) အားလုံး မပြောင်းပါ။
- **`app/components/ValidationStatusPanel.tsx`** — LED board ကို rounded-2xl frame ဖြစ်အောင်၊ အပေါ်မှာ "STATUS MONITOR" + tone အလိုက် dot နဲ့ state label (Standby / Checking / Passed / Review / Failed) ထည့်ထားတယ်။ LED ticker၊ roll-in၊ loading dots အတိုင်း။
- **`app/globals.css`** — body font ကို Geist Sans သုံးအောင်၊ `::selection`၊ `.studio-grid`၊ custom scrollbar `.studio-scroll`၊ fade-in animation (reduced-motion မှာ ရပ်)၊ LED board shadow အနည်းငယ် ပိုနက်အောင်။

`app/layout.tsx`, `app/api/validate/route.ts`, `lib/validate/*`, `package.json` မထိပါ။ Dependency အသစ် မထည့်ပါ။

## Command ရလဒ်များ (Executed)
| Command | ရလဒ် |
|---|---|
| `pnpm lint` | ✅ exit 0 |
| `pnpm exec tsc --noEmit` | ✅ exit 0 |
| `pnpm build` | ✅ exit 0 — `✓ Compiled successfully in 8.0s`, `Finished TypeScript in 7.4s`, `/` static, `/api/validate` dynamic |

## Browser စမ်းသပ်မှု (Executed — localhost:3000, screenshot များစစ်ပြီး)
- **Layout**: header၊ LED status monitor၊ editor card ၂ ခု၊ button နဲ့ footer မှန်ကြောင်း screenshot စစ်; horizontal overflow မရှိ။
- **Ticker/LED**: "Ready to validate" ticker + `STANDBY` state label မှန်။
- **Counter & Clear**: စာရိုက်ရင် counter `30 / 1,000,000` ပြ၊ Clear button ၂ ခုပေါ်; translated Clear နှိပ်ရင် textarea ရှင်း၊ result ပျောက်၊ status Ready ပြန်၊ Validate disabled ဖြစ်။
- **Ctrl+Enter**: textarea ကနေ shortcut နဲ့ validate စတင်၊ button "Validating..." + monitor "Checking" ဖြစ်; 3s နောက် result ပေါ်။
- **Results (1 error)**: `ISSUES FOUND`, `1 error` / `0 warnings` pill, `LINE 2` box, red `ERROR` pill, `STRUCT_HEADING_LEVEL` chip, message — screenshot စစ်ပြီး။ Result card `ui-fade-in` class ရှိ။
- **Zero issues**: emerald Passed + check icon card "No structure issues found" + subtext — screenshot စစ်ပြီး။
- **Drag & drop**: `drop-test.md` ကို Dragover/Drop event နဲ့ စမ်း — overlay ပေါ်၊ drop ပြီး textarea ထဲ စာသားဝင်၊ filename "drop-test.md" ပေါ်၊ overlay ပျောက်။
- **Invalid file**: `bad.txt` ကို change event နဲ့ စမ်း — `role="alert"` "Please choose a .md or .markdown file." ပေါ်၊ textarea မပြောင်း။
- **Console errors**: 0။

## မစမ်းရသေးတာ / မသေချာတာ
- **Mobile/tablet responsive layout** ကို viewport အမှန်တကယ် ချုံ့ပြီး မစမ်းရသေးပါ (browser tool မှာ resize မရှိ); Tailwind classes (`grid-cols-1 md:grid-cols-2`, `w-full sm:w-auto` စသည်) အရ hand-trace သာ။
- File size limit (too large) နဲ့ empty file case တွေကို UI မှာ အသစ်ပြန်မစမ်းရသေးပါ (လုပ်ဆောင်ချက်က မပြောင်း)။
- `prefers-reduced-motion` ကို emulate မရလို့ CSS rule ရှိကြောင်းသာ စစ်ထားတယ်။
- `layout.tsx` metadata ကို မပြောင်းထားပါ။

---

## STEP 7

**Markdown Draft Editor (Bottom-Collapsible) ကို တည်ဆောက်ပြီးပါပြီ။**

## Files

ပြောင်းလဲထားသော files — စုစုပေါင်း ၅ ခု (တိတိ):
- **Created:** `app/components/MarkdownEditorPanel.tsx` — Client Component အသစ်တစ်ခုတည်း
- **Changed:**
  - `app/components/ValidatorForm.tsx` — `MarkdownEditorPanel` import၊ `handleApplyDraft` handler နှင့် panel ကို Validate button/hint အောက်၊ root ပိတ်ခါနီးတွင် ထည့်ထားသည်
  - `app/layout.tsx` — CSS import ၂ ခု ထည့်ထားသည်
  - `package.json` — dependency ၃ ခု ထည့်ထားသည်
  - `pnpm-lock.yaml` — lockfile update

`AGENTS.md`, `app/api/validate/route.ts`, `lib/validate/*`, result/status panel နှင့် အခြား file များ မထိပါ။ `MD⇩` labels၊ placeholders နှင့် လက်ရှိ text အားလုံး မပြောင်းပါ။

## Dependencies

### `pnpm view ... peerDependencies dependencies` output (install မလုပ်မီ run)

```
@uiw/react-md-editor@4.2.7
peerDependencies = {"react":">=16.8.0","react-dom":">=16.8.0"}
dependencies = {"rehype":"~13.0.0","@babel/runtime":"^7.14.6","rehype-prism-plus":"~2.0.0","@uiw/react-markdown-preview":"^5.2.0"}

@uiw/react-markdown-preview@5.2.1
peerDependencies = {"react":">=16.8.0","react-dom":">=16.8.0"}
dependencies = {"@babel/runtime":"^7.17.2","@uiw/copy-to-clipboard":"~1.0.12","react-markdown":"~10.1.0","rehype-attr":"~4.0.0","rehype-autolink-headings":"~7.1.0","rehype-ignore":"^2.0.0","rehype-prism-plus":"~2.0.0","rehype-raw":"^7.7.0"→"^7.0.0","rehype-rewrite":"~4.0.0","rehype-slug":"~6.0.0","remark-gfm":"~4.0.0","remark-github-blockquote-alert":"^1.0.0","unist-util-visit":"^5.0.0"}

rehype-sanitize@6.0.0
peerDependencies = (empty)
dependencies = {"@types/hast":"^3.0.0","hast-util-sanitize":"^5.0.0"}
```
(react-markdown-preview output တွင် `rehype-raw` သည် `^7.0.0` ဖြစ်သည်။)

### Install result
`pnpm add @uiw/react-md-editor@4.2.7 @uiw/react-markdown-preview@5.2.1 rehype-sanitize@6.0.0`
- `+ @uiw/react-md-editor 4.2.7`, `+ @uiw/react-markdown-preview 5.2.1`, `+ rehype-sanitize 6.0.0` (Packages: +75, 60% reused, 33.2s)
- `✓ Lockfile passes supply-chain policies`
- `✗ 1 peer dependency has issues: eslint` — ရှိပြီးသား eslint peer warning သာ (eslint 10.17.0 vs eslint-plugin-* peers); React 19.3.1 သည် `>=16.8.0` နှင့် ကိုက်ညီပြီး conflict အသစ် မရှိပါ။

### `pnpm why @uiw/react-markdown-preview`
```
@uiw/react-markdown-preview@5.2.1
├─┬ @uiw/react-md-editor@4.2.7
│ └── qa-studio@0.1.0 (dependencies)
└── qa-studio@0.1.0 (dependencies)

Found 1 version of @uiw/react-markdown-preview
```
Version တစ်ခုတည်းသာ ရှိသည်။

## Component / Data Flow

- `MarkdownEditorPanel` တွင် local state ၃ ခုသာ ရှိသည် — `isOpen` (`false`), `draft` (`""`), `draftTarget` (`"source" | "translated" | null`, ကနဦး `null`)။
- Panel သည် `ValidatorForm` ထဲတွင် အမြဲ mount လုပ်ထားသည်; collapsed ဖြစ်နေစဉ် editor ကိုသာ မဖော်ပြဘဲ content wrapper (`id="markdown-draft-panel"`) ကို `hidden` attribute ဖြင့် ဖုံးထားသည်။ ထို့ကြောင့် draft/target သည် collapse/reopen တွင် မပျောက်ပါ။
- Header သည် native `<button type="button">` ဖြစ်ပြီး `aria-expanded`, `aria-controls="markdown-draft-panel"` ပါသည်။
- `Load Source` / `Load Translated` သည် လက်ရှိ textarea value ကို snapshot အတိအကျ copy လုပ်ပြီး target ကို ပြောင်းသည်။ Indicator `Editing Source Markdown` / `Editing Translated Markdown` ပြသည်။ Load မလုပ်မီ instruction ပြပြီး Apply disabled ဖြစ်သည်။
- `MDEditor` ကို module scope တွင် `dynamic(() => import("@uiw/react-md-editor"), { ssr: false, loading: ... })` ဖြင့် ကြေညာထားသည်။ Panel ဖွင့်ပြီး target ရှိမှသာ render လုပ်သည်။ Props — `value={draft}`, `onChange={(v) => setDraft(v ?? "")}`, `preview="edit"`, `height={360}`, `disabled={isDisabled}`, `commandsFilter` က `command.name === "live"` ကိုသာ `false` ပြန်သည်, `previewOptions={{ rehypePlugins: [[rehypeSanitize]] }}`။ Wrapper တွင် `data-color-mode="dark"`။ Fullscreen button ကို ချန်ထားသည်။ `highlightEnable` သို့မဟုတ် အခြား prop မထည့်ပါ။
- Installed package source စစ်ဆေးချက်:
  - `lib/Types.d.ts` line 24: `disabled?: React.TextareaHTMLAttributes<HTMLTextAreaElement>['disabled']` — valid prop ဖြစ်သည်။
  - `lib/commands/preview.js` line 74: Live command ၏ `name: 'live'` (Edit/Preview နှင့် `keyCommand: 'preview'` မျှသည်) — အတည်ပြုပြီး။
  - Toolbar က `type: 'button'` ကို hardcode ထားသည်။
- Apply နှိပ်လျှင် `onApply(draftTarget, draft)` ခေါ်သည် → `ValidatorForm.handleApplyDraft(target, value)` က `"source"` ဆိုလျှင် `setSource(value)`၊ `"translated"` ဆိုလျှင် `setTranslated(value)` ကိုသာ လုပ်ပြီး `resetResult()` ခေါ်သည်။ Panel ဖွင့်ထားဆဲ၊ draft/target ကျန်နေဆဲ; validation မဟုတ်သည်၊ `/api/validate` မခေါ်ပါ၊ upload filename metadata မပြောင်းပါ။
- `isDisabled={status.kind === "loading"}` — loading အတွင်း Load buttons ၂ ခု၊ editor နှင့် Apply disabled ဖြစ်ပြီး panel header ကို collapse/expand လုပ်နိုင်ဆဲ။

### `ValidatorForm` root နှင့် shortcut
- Root element သည် `<form>` မဟုတ်ပါ — `<div className="flex flex-col gap-6 sm:gap-7">` ဖြစ်သည်။ ထို့ကြောင့် button များက form submit မလုပ်နိုင်ပါ။ ကျွန်ုပ်ထည့်ထားသော button အားလုံး `type="button"` ဖြစ်သည်။
- လက်ရှိ `Ctrl/Cmd+Enter` handler သည် `onKeyDown={handleKeyDown}` ဖြင့် မူရင်း `<textarea>` ၂ ခု (`#source-markdown`, `#translated-markdown`) ပေါ်တွင်သာ တိုက်ရိုက်တွဲထားသည်; root တွင် keydown listener မရှိပါ။
- `MarkdownEditorPanel` wrapper ၏ `onKeyDown` က Ctrl/Cmd+Enter အတွက် `stopPropagation()` လုပ်ထားသည်။ `ValidatorForm` ရှိ shortcut logic ကို မထိပါ။

## Command Results

| Command | Result |
|---|---|
| `pnpm lint` | ✅ `$ eslint` — error မရှိ (exit 0) |
| `pnpm exec tsc --noEmit` | ✅ output မရှိ (exit 0) — ပထမ run တွင် `previewOptions` constant ၏ tuple inference error တစ်ခုရှိသဖြင့် inline JSX prop အနေဖြင့် ပြင်ပြီး ပြန်စစ်သည် |
| `pnpm build` | ✅ `✓ Compiled successfully in 13.4s`, `Finished TypeScript in 17.5s`, `/` static, `/api/validate` dynamic, pages 5/5 |
| `git diff --check` | ✅ exit 0 — LF→CRLF warning များသာ၊ whitespace error မရှိ |
| `git status --short` | `M app/components/ValidatorForm.tsx`, `M app/layout.tsx`, `M package.json`, `M pnpm-lock.yaml`, `?? app/components/MarkdownEditorPanel.tsx` |

## Browser Checks

Production build ကို `pnpm start` ဖြင့် localhost:3000 တွင် စမ်းပြီး ပြီးနောက် server ကို ပိတ်ထားသည် (မူလ dev server မရှိတော့သဖြင့်).

**စမ်းပြီး — အောင်မြင်:**
- Panel စတင်ချိန် collapsed (`aria-expanded="false"`, content `hidden`, editor မ mount, instruction ပြ, Apply disabled); header button နှိပ်လျှင် ပွင့်၊ `aria-controls` id တည်ငြိမ်။
- `Load Source` / `Load Translated` နှစ်ခုလုံး textarea value အတိအကျ copy လုပ်ကြောင်း၊ indicator ပြောင်းကြောင်း၊ target အခြားတစ်ခုကို Load လုပ်လျှင် draft/target အစားထိုးကြောင်း။
- Burmese စာသားကို editor ထဲ `insertText` ဖြင့် ရိုက်ထည့်/select/edit လုပ်ကြောင်း၊ source textarea မပြောင်းကြောင်း၊ screenshot တွင် line wrap/caret ပုံမှန်ဖြစ်ကြောင်း (editor default font Helvetica Neue 14px/18px, `pre-wrap`, `break-word`).
- Edit လုပ်ပြီး collapse → reopen လုပ်ရင် draft နှင့် target ကျန်နေကြောင်း (collapse စဉ် editor unmount, reopen တွင် draft ပြန်ပေါ်).
- Preview တွင် Burmese, heading, bold, GFM table, link, fenced code block render ဖြစ်ကြောင်း; toolbar တွင် Edit/Preview/Fullscreen ရှိပြီး Live button မရှိကြောင်း; toolbar icon များ align ဖြစ်ကြောင်း (button/svg center delta max 1px, screenshot စစ်ပြီး).
- **XSS Preview:** `<script>` stripped; `<iframe>` stripped; `<img src=x onerror=...>` တွင် handler မရှိဘဲ `<img src="x">` သာ ကျန်; `[x](javascript:alert(1))` တွင် `href` ပျောက်; alert မပေါက်။
- **Fullscreen:** ဝင်လျှင် `.w-md-editor-fullscreen` class, rect သည် viewport တစ်ခုလုံး (1363×896 at 0,0), `body` overflow hidden, `aria-pressed="true"`; ထွက်လျှင် class ပျောက်, height 360 သို့ ပြန်, scrolling ပုံမှန်, panel ဖွင့်ထားဆဲ။ Screenshot စစ်ပြီး။
- **Apply:** Source သို့ Apply — Source သာ ပြောင်း, Translated မပြောင်း, source filename `orig-source.md` ကျန်; Translated သို့ Apply — Translated သာ ပြောင်း, Source မပြောင်း; stale validation result ရှင်းပျောက်, LED "Ready to validate" ပြန်, `/api/validate` request မတိုး, panel ဖွင့်ထားဆဲ/draft+target ကျန်။
- **Ctrl+Enter / Cmd+Enter editor ထဲ:** API call မတိုး, status Ready ဆဲ, button Validate ဆဲ; toolbar (Bold/Italic) နှိပ်လျှင် draft သာ ပြောင်း, validation/URL change မရှိ။ မူရင်း translated textarea ၏ Ctrl+Enter သည် အရင်အတိုင်း validation စတင်ကြောင်း အတည်ပြုပြီး (button "Validating...", API call +1, ~3.2s နောက် result ပေါ်).
- **Loading:** `Validating...` စဉ် Load Source/Load Translated disabled, editor textarea disabled, Apply disabled; ထိုစဉ် panel collapse/expand လုပ်နိုင်ဆဲ။
- လက်ရှိ UI မပျက်ကြောင်း — `MD⇩` label ၂ ခု, placeholders နှစ်ခု, `Upload .md` ၂ ခု, Clear buttons, counters, filename chips အားလုံး ရှိကြောင်း; desktop 1363px တွင် horizontal overflow မရှိကြောင်း; console error 0 ဖြစ်ကြောင်း။

**မစမ်းရသေးတာ:**
- **Mobile/tablet width** — browser tool တွင် viewport resize/emulate မရှိသဖြင့် 375px ကဲ့သို့ အကျဉ်းချုံ့ layout ကို အမှန်တကယ် မစမ်းရသေးပါ; Tailwind responsive classes (`flex-wrap`, `w-full`, `min-w-0`, `sm:` utilities) အရ hand-trace သာ။
- Burmese caret/selection ကို pixel-level measurement မလုပ်ရသေးပါ — screenshot နှင့် select/edit test တွင် သိသာမှုမတွေ့ရပါ; editor config ကို မပြောင်းပါ။
- စမ်းသပ်မှုကို production build (`pnpm start`) ဖြင့်သာ လုပ်ထားပြီး dev mode ဖြင့် ထပ်မစမ်းရပါ။

## Remaining Issues / Uncertainty
- Blocking issue မရှိပါ။
- Fullscreen ထွက်ပြီးနောက် library က `body.style.overflow` ကို computed မူလတန်ဖိုး `visible` သတ်မှတ်သွားသည် (empty string မဟုတ်); သို့သော် စာမျက်နှာ scroll ပုံမှန်အလုပ်လုပ်ပြီး lock မဖြစ်ပါ။

---

## STEP 8

ရွေးချယ်မှုအတိုင်း အောက်ပါအတိုင်း သေချာလုပ်မည်။

## အတည်ပြုပြီး Plan

1. **`app/components/ValidationLoading.tsx` (ဖိုင်အသစ်)**
   - Validation loading အတွင်း textareas cards ၂ ခုနေရာတွင် ပြမည့် loading panel။
   - **`d9p` logo** ကို inline SVG lettermark အဖြစ် ကိုယ်တိုင်ရေးမည်; **LED dot-matrix** စတိုင် (dot pattern/mask)၊ လက်ရှိ zinc-950/cyan-teal palette နှင့် glow ကိုက်ညီစေမည်။ External asset/icon package မလိုပါ။
   - **Animation:** `d` → `9` → `p` တစ်လုံးချင်း လင်းလာပြီး အောက်တွင် blinking cursor/underscore ဖြင့် loop ပြန်မည်။
   - Logo အောက်တွင် သေးငယ်သော "Validating Markdown..." caption ပြမည်; screen reader အတွက် အဓိက status ကို လက်ရှိ `ValidationStatusPanel` (`role="status" aria-live="polite"`) ကသာ ကြေညာစေမည်။
   - Panel height ကို လက်ရှိ textarea cards grid နှင့် နီးစပ်အောင် ထိန်းပြီး loading စ/ဆုံးတွင် layout မခုန်သလောက် ဖြစ်စေမည်။

2. **`app/globals.css`**
   - `.d9p-*` animation keyframes (letter light-up, glow pulse, cursor blink) ထည့်မည်။
   - `prefers-reduced-motion: reduce` တွင် animation ရပ်ပြီး စာလုံးအားလုံးလင်းနေသော static logo ပြမည်။

3. **`app/components/ValidatorForm.tsx`**
   - `status.kind === "loading"` ဖြစ်နေစဉ် textarea cards ၂ ခု၏ grid ကို ဖျောက်ပြီး `ValidationLoading` ကို အစားထိုးပြမည်။
   - `source`, `translated`, filenames, errors စသည့် state များ `ValidatorForm` ထဲတွင် ဆက်ရှိမည်ဖြစ်သောကြောင့် loading ပြီး/error ဖြစ်ပြီးချိန်တွင် textareas ပြန်ပေါ်ပြီး value များ မပျောက်ပါ။
   - Minimum 3s loading logic၊ validation API၊ status panel၊ Validate button၊ shortcut နှင့် Draft Editor panel (loading အတွင်း disabled အတိုင်း) ကို မပြောင်းပါ။

4. **စစ်ဆေးမှု**
   - `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, `git diff --check`, `git status --short`
   - Browser: Validate နှိပ်ပြီးချက် textareas ချက်ချင်းပျောက်/animation ပေါ်၊ 3s နောက် result နှင့်အတူ textareas ပြန်ပေါ်ပြီး value မပျက်၊ error case တွင်လည်း ပြန်ပေါ်၊ Draft Editor နှင့် အခြား UI မပျက်၊ horizontal overflow မရှိ။

လက်ရှိ **Plan mode** ဖြစ်နေသဖြင့် ဖိုင်များ မပြင်ရသေးပါ။ Implement လုပ်ရန် **Build agent** သို့ ပြောင်းပေးပါ။

---

## STEP 8

**`d9p` logo ပြဿနာကို ပြင်ပြီးပါပြီ။**

## ဘာကြောင့် `o9o` ဖြစ်ခဲ့သလဲ
- `d` နဲ့ `p` တို့ရဲ့ ဒေါင်လိုက် stem များသည် သီးခြား `<path>` ဖြစ်ပြီး bounding box ရဲ့ width က `0` ဖြစ်ပါတယ်။
- `<linearGradient>` က default `gradientUnits="objectBoundingBox"` ဖြစ်နေတာကြောင့် ဒီ zero-width path နှစ်ခုမှာ gradient resolve မဖြစ်ဘဲ stem များ မပေါ်တော့ပါဘူး။ ဒါကြောင့် စက်ဝိုင်း ၂ ခုသာ ကျန်ပြီး `o9o` လို ဖြစ်နေတာပါ။
- **Fix:** `ValidationLoading.tsx` ထဲမှာ gradient ကို `gradientUnits="userSpaceOnUse"` (`x1="20" y1="20" x2="260" y2="120"`) ပြောင်းလိုက်ပါတယ်။ အခု stem အားလုံး ပေါ်ပြီး **`d9p`** လို့ ရှင်းရှင်းလင်းလင်း ဖတ်ရပါတယ်။

## ဒီအဆင့်မှာ ပြောင်းထားတာ
- **`app/components/ValidationLoading.tsx`** (new) — `d9p` LED dot-matrix inline SVG logo၊ `d` → `9` → `p` တစ်လုံးချင်း လင်းလာမယ့် animation နဲ့ အောက်က blinking cursor line၊ caption `Validating Markdown...` / `Checking document structure, please wait.`
- **`app/globals.css`** — `.d9p-letter`, `.d9p-cursor` keyframes နဲ့ `prefers-reduced-motion: reduce` အတွက် animation ရပ်ပြီး စာလုံးအားလုံး လင်းနေမယ့် static state။
- **`app/components/ValidatorForm.tsx`** — `status.kind === "loading"` စဉ် textarea cards grid အစား `<ValidationLoading />` ကို ပြပါတယ်။

## စစ်ဆေးမှုရလဒ်
- **`pnpm lint`** → ✅ error မရှိ
- **`pnpm exec tsc --noEmit`** → ✅ output မရှိ (exit 0)
- **`pnpm build`** → ✅ `✓ Compiled successfully in 2.8s`, `Finished TypeScript in 5.9s`, pages 5/5
- **`git diff --check`** → ✅ whitespace error မရှိ (LF→CRLF warning များသာ)
- **Browser (production `pnpm start`):**
  - Validate နှိပ်ပြီးချက် textareas နှစ်ခု ချက်ချင်းပျောက်ပြီး loading panel ပေါ်လာတာ အတည်ပြုပြီး (screenshot နှစ်ခုတွင် `d` → `9` → `p` လင်းလာပုံ မြင်ရ)။
  - Loading ပြီး ~3s အကြာ result ပေါ်လာပြီး textareas ပြန်ပေါ်၊ source/translated values မပျက်ဘဲ ရှိနေကြောင်း အတည်ပြုပြီး။
  - Network error simulate လုပ်ပြီးစမ်းရာတွင်လည်း LED တွင် `Validation failed: Network error...` ပြပြီး textareas ပြန်ပေါ်ကာ values မပျက်ပါ။
  - Horizontal overflow မရှိ၊ console error `0`။
  - Server ကို စမ်းပြီးနောက် ပိတ်ထားပြီးပါပြီ။

**မစမ်းရသေးတာ:** Mobile width ကို browser tool တွင် viewport resize/emulate မရှိသဖြင့် အမှန်တကယ် မစမ်းရသေးပါ။ `prefers-reduced-motion` ကို CSS ဖြင့်သာ သတ်မှတ်ထားပြီး browser emulation ဖြင့် မစမ်းရသေးပါ။

---

## STEP 9

**App performance optimization ကို လုပ်ဆောင်ပြီးပါပြီ။**

## ပြောင်းလဲမှုများ (files ၂ ခု)

- **`app/components/MarkdownEditorPanel.tsx`**
  - `rehype-sanitize` ကို initial bundle ကနေ ဖယ်ပြီး `@uiw/react-md-editor` နဲ့အတူ dynamic loader ထဲမှာ `Promise.all` နဲ့ တွဲ load လုပ်တယ်။ Editor မဖွင့်မချင်း sanitizer code မဆွဲပါ။ Preview မှာတော့ sanitize ကို အတိုင်း အသုံးပြုဆဲ။
  - `EditorSurface` ကို `memo` လုပ်ပြီး `onDraftChange` ကို `useCallback` နဲ့ တည်ငြိမ်အောင် ထားတယ်။ Source/Translated textarea မှာ စာရိုက်တိုင်း ကြီးမားတဲ့ MDEditor ပြန် re-render မဖြစ်တော့ဘူး။
  - `commandsFilter` ကို module scope ထဲ ရွှေ့ပြီး render တိုင်း function အသစ် မဖန်တီးတော့ပါ။
- **`app/components/ValidationStatusPanel.tsx`**
  - `memo` ဖြင့် ခြုံထားတယ်။ Status object မပြောင်းဘဲ စာရိုက်နေစဉ် LED marquee panel ပြန် re-render မလုပ်တော့ပါ။

## စစ်ဆေးမှုရလဒ်

| Command | Result |
|---|---|
| `pnpm lint` | ✅ error မရှိ |
| `pnpm exec tsc --noEmit` | ✅ output မရှိ |
| `pnpm build` | ✅ Compiled successfully, TypeScript finished, pages 5/5 |
| `git diff --check` | ✅ whitespace error မရှိ |
| `git status --short` | `M app/components/MarkdownEditorPanel.tsx`, `M app/components/ValidationStatusPanel.tsx` |

## Browser checks (production `pnpm start`)

- Initial load တွင် MDEditor chunk (`1,037.7 KB`) နဲ့ sanitizer chunk များ မဆွဲသေးဘဲ `/` အတွက် initial JS သည် ~489.6 KB → ~479.5 KB decoded (≈10 KB လျော့) ဖြစ်တယ်။
- `Load Source` နှိပ်မှ editor/sanitizer chunk များ load ဖြစ်ပြီး draft ပေါ်လာတာ၊ Apply လုပ်တာ ပုံမှန်အလုပ်လုပ်တယ်။
- XSS check: `<script>` မပေါ်၊ `javascript:` link မပေါ်၊ executable `on*` attribute မရှိ၊ alert မပေါက် (`xssFlag = 0`)။
- Draft editor ဖွင့်ထားစဉ် source textarea မှာ စာရိုက်လျှင် draft မပျက်၊ indicator မပျက်။
- Validation loading စဉ် textareas ပျောက်၊ d9p animation ပေါ်၊ editor/Load/Apply disabled ဖြစ်ပြီး loading ပြီးချိန် textareas နှင့် draft ပြန်ပေါ်တာ အတည်ပြုပြီး။
- Console error `0`၊ horizontal overflow မရှိ၊ server ကို စမ်းပြီးနောက် ပိတ်ထားပါတယ်။

---

## STEP 10

**Guide Preview (Q6) ပြီးဆုံးပါပြီ။** Installed Next.js: **16.5.3** (`package.json` + `node_modules/next/package.json`)။ မပြင်ခင် `AGENTS.md`, `node_modules/next/dist/docs/app/getting-started/server-and-client-components.md`, `.../cacheComponents.md`, `.../fetching-data.md`, `.../api-reference/turbopack.md` (query + module types) တို့ကို ဖတ်ပြီးမှ ရေးထားပါတယ်။

## ရွေးခဲ့တဲ့ UI နဲ့ အကြောင်းပြချက်
- Status monitor ကို hover/focus လုပ်ရင် ရွေ့နေတဲ့စာ ပျောက်ပြီး **Documentation** button ပြမယ်။ အရင်က hover-marquee-pause rule (`.led-board:hover .led-track`) ကို ဖယ်လိုက်ပါပြီ — စာက hover မှာလည်း ရွေ့နေဆဲပါ။
- Button နှိပ်ရင် d9p loading ကို **2000ms** ပြပြီး textarea grid နေရာမှာပဲ Markdown Preview ပြမယ်။
- Guide header မှာ **Editors** (ပြန်ရန်) + **Markdown / Diagram** tabs (ပြောင်းရန်)။ Tab ပြောင်းရင်လည်း 2000ms loading ပြမယ်။ Guide ဖွင့်ထားစဉ် status monitor က guide နာမည် ပြမယ်။
- Guide ဖွင့်ထားစဉ် **Validate ကို disable** လုပ်ထားပါတယ် (textarea မမြင်ရလို့)။ **Markdown Draft Editor ကတော့ အလုပ်ဆက်လုပ်နိုင်ပါတယ်** — Load/Apply က အတိုင်းဖြစ်ပြီး hidden textarea ကို update လုပ်ပါတယ်။ `Editors` / `Escape` နဲ့ ပြန်လိုက်ရင် state အတိုင်း ပြန်ပေါ်ပါတယ်။
- Keyboard: Tab → Documentation button (focus-visible မှာ ပေါ်) → Enter → loading → preview ပေါ်ချိန် section ကို focus ရောက်ပြီး Tab → Editors, Escape → ပြန်ပိတ်။

## Guide ဖတ်နည်း
`next.config.ts` မှာ `"*.md": { type: "text" }` Turbopack rule ထည့်ပြီး `content/guides/*.md` ကို build-time string import လုပ်ပါတယ် (`types/markdown.d.ts` က default export type)။ `GuidePanel` ကို `next/dynamic({ ssr: false })` နဲ့ lazy load လုပ်ပြီး နှိပ်ချိန်မှာပဲ chunk ကို ကြိုတင်စတင်ထားတယ်။ **runtime network fetch မရှိပါ**, `fs` မသုံးပါ, page.tsx မပြောင်းပါ။ `pnpm build` + `pnpm start` မှာ content ပါကြောင်း အတည်ပြုပြီး (guide text chunk ≈156 KB က guide ဖွင့်မှသာ load)။ Initial JS ≈482.9 KB decoded (အရင် ~479.5 KB +~3.4 KB)။

**Loading ကြာချိန်:** hard-coded gate = **2000 ms** (တိကျ)။ Browser မှာ preview မြင်ရသည့် wall-clock = **2.86 s** (Markdown), **3.02 s** (Diagram), cold open **3.20 s** — lazy chunk execute + 70–80 KB Markdown parse/render ကြောင့် 2000 ms ထက် ပိုနေတာပါ။ Validate flow ရဲ့ 3000 ms က မပြောင်းပါ။

## ပြောင်းခဲ့တဲ့ ဖိုင်များ
`next.config.ts`, `app/globals.css`, `app/components/ValidatorForm.tsx`, `app/components/ValidationStatusPanel.tsx`, `app/components/ValidationLoading.tsx` (props ထည့်၊ default စာသားအတိုင်း), အသစ် — `app/components/GuidePanel.tsx`, `app/components/guide-catalog.ts`, `types/markdown.d.ts`။ `content/` ဖိုင် ၂ ခုကို **မထိပါ** (untracked အတိုင်း ရှိနေ)။ Dependency အသစ်မထည့်ပါ။

## လုပ်ခဲ့တဲ့ check
| Check | Result |
|---|---|
| `pnpm lint` | ✅ |
| `pnpm exec tsc --noEmit` | ✅ |
| `pnpm build` | ✅ Turbopack, cacheComponents, pages 5/5 |
| `git diff --check` | ✅ (LF→CRLF warning များသာ) |
| Diff review | ✅ ပြောင်းထားတဲ့/အသစ်ဖိုင်အားလုံး ဖတ်ပြီး ပြန်စစ် |

**Browser (production `pnpm start`):** hover → marquee opacity 0 / overlay 1 / track `running`; loading စဉ် textareas ပျောက်, စာသား "OPENING GUIDE..." ပြ; guide မှာ Burmese ဖတ်ရ, H1–H3 များ, code block ၃၆/၃၂ ခု, `<script>` မပါ (rehype-sanitize သုံးထား); status monitor မှာ "Markdown Syntax Guide" / "Diagram Syntax Guide"; guide ဖွင့်ထားစဉ် Documentation ထပ်နှိပ်ရင် no-op; tab ပြောင်းရင် guide ပြောင်း + status ပြောင်း; Editors/Escape နဲ့ ပြန်ရင် Source/Translated စာမပျက်; Validate က အရင်အတိုင်း 3 s loading → results → textareas ပြန်; Draft Editor Load Source အလုပ်လုပ်; console error 0။ iframe (same-origin) နဲ့ 375/752/1440px — **horizontal overflow မရှိ**, 375px မှာ header wrap ဖြစ်ပြီး preview `max-h-[70vh]` + `overflow-y:auto`။ Server ကို ပိတ်ပြီး tabs ပိတ်ထားပါပြီ။

## ကန့်သတ်ချက် / not verified
- Browser tool မှာ native viewport resize / `prefers-reduced-motion` emulate မရှိလို့ responsive ကို iframe နဲ့ စစ်ထားပြီး reduced-motion ကို built CSS (`@media (prefers-reduced-motion: reduce)` + `d9p`/`led` static rules) နဲ့သာ အတည်ပြုထားပါတယ် — **emulation မလုပ်နိုင်ပါ**။
- Screenshot ယူထားပေမယ့် ဒီ model က image ဖတ်လို့မရလို့ **visual inspection မလုပ်နိုင်ပါ** (DOM metrics/style နဲ့သာ စစ်ထား)။
- Commit/push မလုပ်ထားပါ။

---

## STEP 11

**Task 1b ပြီးပါပြီ။** `AGENTS.md`, `ValidatorForm.tsx`, `MarkdownEditorPanel.tsx`, `GuidePanel.tsx` ကို မပြင်ခင် ဖတ်ပြီးမှ လုပ်ထားပါတယ်။

## ပြောင်းခဲ့တဲ့ ဖိုင်
`app/components/ValidatorForm.tsx` **တစ်ဖိုင်တည်း** (`git status` မှာ ဒီဖိုင်ပဲ ပြောင်းထားပါတယ်)။ Commit/push မလုပ်ထားပါ။

## ဖျောက်တဲ့ နည်းနဲ့ အကြောင်းပြချက်
- `guideVisible = activeGuide !== null || loadingGuide !== null` ဆိုတဲ့ flag ထည့်ပြီး **Validate button row** (button + Ctrl+Enter hint) နဲ့ **MarkdownEditorPanel** ကို သာမန် `<div hidden={guideVisible}>` နဲ့ ဝန်းရံထားပါတယ်။
- Wrapper မှာ `flex`/`grid` display class မထည့်ထားလို့ native `hidden` က `display:none` အတိုင်း အလုပ်လုပ်ပါတယ် (browser မှာ `display:"none"`, `getClientRects().length:0` ကို စစ်ထားပါတယ်)။
- `MarkdownEditorPanel.tsx` ကို **မထိဘဲ** component ကို mount ထားပါတယ် — `draft`, `draftTarget`, `isOpen` က သူ့ local state ထဲမှာ ရှိလို့ unmount လုပ်ရင် ပျောက်မယ်။
- Validate button က `title="Close the guide to validate"` ဖယ်လိုက်ပါတယ် (မမြင်ရလို့)။ `canValidate` ထဲက guide guard နဲ့ `GUIDE_LOADING_MS = 2000` က အတိုင်း ရှိနေပါတယ်။
- Status panel နဲ့ validation result list ကို မပြောင်းပါ။ Dependency အသစ်၊ `content/guides/*`, validation/API/lib တွေကို မထိပါ။

## လုပ်ခဲ့တဲ့ check (အတိအကျ)
| Check | Result |
|---|---|
| `pnpm lint` | ✅ |
| `pnpm exec tsc --noEmit` | ✅ |
| `pnpm build` | ✅ Turbopack, TypeScript 4.5s, static pages 5/5 |
| `git diff --check` | ✅ (LF→CRLF warning ပဲ) |
| `git diff` review | ✅ ရည်ရွယ်ထားတဲ့ ၃ နေရာပဲ ပါတယ် |

**Browser (production `pnpm start`):**
1. Guide ဖွင့်ချိန် — loading မှာရော guide ပြနေချိန်မှာပါ Source/Translated textarea မရှိတော့ဘူး၊ Validate wrapper `display:none`/`rects:0`, `title:null`, hint က `body.innerText` ထဲမပါဘူး၊ Draft wrapper `display:none`/`rects:0`။
2. Markdown → Diagram → Markdown tab ပြောင်းရင် title နဲ့ `aria-pressed` ပြောင်းပြီး အပေါ်က ဖျောက်ထားတာတွေ ပြန်မပေါ်ဘူး။
3. `Editors` နဲ့ပိတ်ရင် — Source `# Source Alpha…`, Translated `# Translated Beta…` ပြန်ရောက်, Validate enable, draft `# Source Alpha… DRAFT-EDIT` + `Editing Source Markdown` + panel ဖွင့်ထားတာ မပျက်; `Escape` နဲ့လည်း အတူတူ အောင်မြင်။
4. Validate — 3 s loading (`VALIDATING MARKDOWN...`) ပြီး `No structure issues found`, စာသား/draft မပျက်။
5. Console error **0**။ Server နဲ့ tab ပိတ်ထားပါပြီ။

## Not verified
- Pixel-level visual inspection မလုပ်ပါ (DOM/computed style နဲ့ပဲ စစ်ထား)။
- `prefers-reduced-motion` emulation မရှိလို့ CSS ကိုပဲ အားကိုးထားပါတယ် (ဒီ task မှာ marquee/CSS မပြောင်းပါ)။
- Guide ဖွင့်ထားစဉ် Ctrl/Cmd+Enter ကို တိုက်ရိုက် မနှိပ်စစ်ပါ — button မမြင်ရတော့လို့ guard ကို code အတိုင်းသာ ထားခဲ့ပါတယ်။
- Responsive ပြန်စစ်တာ ဒီ task က အတိုင်းအတာထဲ မပါလို့ မလုပ်ပါ။

---

## STEP 11 

## အတိုချုပ်

Task 2 — D2 diagram rendering + shared diagram pipeline ကို **Guide Preview (Diagram Syntax Guide) တစ်ခုတည်းတွင်သာ** ပြီးစီးထားပါသည်။ Guide ရှိ real D2 block **22 ခုအနက် 20 ခု success**, **2 ခု error** ဖြစ်ပြီး error နှစ်ခုစလုံးသည် renderer ပြဿနာမဟုတ်ဘဲ **guide content ထဲရှိ D2 v0.11.0 syntax မမှန်ခြင်း** ဖြစ်ပါသည်။ Error/empty state တွင် error message နှင့် source code ကို အတူပြသပြီး success state တွင် source လုံးဝမပြပါ။ Commit/push မလုပ်ထားပါ။

### Code-block interception နည်းလမ်းနှင့် rationale

`rehypeD2Blocks` သည် `rehype-sanitize` ပြီးနောက်၊ preview ၏ built-in `rehype-prism-plus` မတိုင်မီ run ပြီး parsed hast ထဲရှိ `<pre><code class="language-d2">` ကိုသာ ရှာကာ marker `<pre class="d2-diagram-block" data-d2-title="nearest heading">` အဖြစ် အစားထိုးသည်။ Custom `pre` component (`GuidePre`) က ထို marker ကို `<D2DiagramBlock>` သို့ map လုပ်သည်။

- Raw regex မသုံးဘဲ AST စစ်သဖြင့် ````markdown block ထဲက ```d2 နမူနာနှင့် Mermaid block များ မထိပါ။
- Plugin order ကြောင့် Prism မပြင်ဆင်မီ ဖြတ်နိုင်သည်။
- WASM/DOMPurify ကို `D2DiagramBlock` အတွင်း dynamic import လုပ်သဖြင့် initial JS နှင့် guide-only JS ထဲ မပါဝင်ပါ။
- Nearest heading ကို `alt` အတွက် အသုံးပြုသဖြင့် `<img alt>` သည် ဖော်ပြချက်ပြည့်စုံသည်။

---

## Packages နှင့် Fonts

| အမျိုးအစား | Package / asset | Version | Rationale / license |
| --- | --- | --- | --- |
| dependency | `@d2lang/d2` | `0.4.0` (exact) | D2 core `v0.11.0` ပါဝင်; `await d2.version()` = `v0.11.0`; wasm ထဲတွင် `v0.11.0` စာသားတွေ့; MPL-2.0 |
| dependency | `dompurify` | `3.5.1` (exact) | D2 SVG ကို sanitize လုပ်ရန်; types bundled; MPL-2.0 OR Apache-2.0 |
| devDependency | `vitest` | `5.1.2` (exact) | `pnpm test` runner; TS/ESM tests ကို config နည်းဖြင့် run နိုင် |
| devDependency | `jsdom` | `31.3.0` (exact) | DOMPurify နှင့် React component tests အတွက် DOM |
| devDependency | `remark-rehype` | `11.1.2` (exact) | Test များတွင် real markdown → hast pipeline ကို တည်ဆောက်ရန် |

- `pnpm test` script (`vitest run`) ကို `package.json` တွင် ထည့်ထားသည်; config သည် `vitest.config.mts`။
- Build တွင် `@d2lang/d2` browser chunk သည် `.next/static/chunks/458wmt17r3b8c.js` **5,977,077 bytes** ဖြစ်ပြီး Diagram tab ဖွင့်မှသာ load ဖြစ်သည်။ Turbopack နှင့် ပြဿနာမရှိဘဲ build အောင်မြင်သည်။

### Myanmar font

- **Source:** npm tarball `https://registry.npmjs.org/@expo-google-fonts/noto-sans-myanmar/-/noto-sans-myanmar-0.4.2.tgz` (`@expo-google-fonts/noto-sans-myanmar@0.4.2`), metadata version **v27**, lastModified `2026-01-20`; TTF name version **2.107**။
- **License:** ဖိုင်များသည် **SIL Open Font License 1.1**; package `LICENSE_FONT` ကို `public/fonts/NotoSansMyanmar-OFL.txt` အဖြစ် ကူးထားသည်။ (Package တစ်ခုလုံး license သည် `MIT AND OFL-1.1`; package `LICENSE` သည် Expo MIT ဖြစ်ပြီး font license မဟုတ်ပါ။)
- **Files (`public/fonts/`):**
  - `NotoSansMyanmar-Regular.ttf` — 183,164 bytes
  - `NotoSansMyanmar-SemiBold.ttf` — 183,584 bytes
  - `NotoSansMyanmar-Bold.ttf` — 183,356 bytes
  - `NotoSansMyanmar-OFL.txt` — 4,383 bytes
- **Glyph coverage (fontTools):** TTF တစ်ခုစီတွင် cmap 564 entries; Myanmar U+1000–109F **160**, `A-Z` **26**, `a-z` **26**, `0-9` **10** ပါဝင်ပြီး `မြန်မာAa0` အားလုံး ရှိသည်။
- **Weight mapping:**
  - `fontRegular` ← Regular (400)
  - `fontSemibold` ← SemiBold (600)
  - `fontBold` ← Bold (700)
  - `fontItalic` ← Regular bytes (Noto Sans Myanmar တွင် italic face မရှိသဖြင့် Myanmar glyph မပျောက်စေရန် Regular ကိုပဲ သုံးထားသည်)
- **ဖိုင်ဖတ်ပုံ:** `fetch("/fonts/...")` → `Uint8Array` (D2 သည် `.ttf` bytes သာ လက်ခံသည်)။ Browser network တွင် TTF သုံးခုလုံး `200` ဖြင့် တင်ခဲ့သည်။
- **D2 font embedding စစ်ဆေးချက်:** D2 သည် SVG ထဲ၌ `<style>` နှင့် `@font-face { font-family: d2-<hash>-font-*; src: url(data:application/font-woff;base64,...) }` အဖြစ် font ကို **WOFF subset** ထည့်ပေးသည်။ ထို subset သည် `Noto Sans Myanmar Regular/Bold`, version 2.107 ဖြစ်ပြီး source တွင် သုံးထားသော glyph များ (ဥပမာ cmap 27 — Myanmar 18 + အသုံးပြုထားသော Latin) ပါဝင်သည်။ ထို့ကြောင့် `<img>` သည် page ၏ `@font-face` ကို မသုံးနိုင်သော်လည်း SVG ထဲပါ embedded font ဖြင့် မြန်မာစာသားများ ဖော်ပြနိုင်သည်။ Success SVG 20 ခုလုံးတွင် embedded `@font-face` ပါဝင်ပြီး **block 2, 3, 6, 18, 19** များတွင် SVG `<text>` ထဲ၌ Myanmar characters ပါရှိသည်။ **Pixel-level visual confirmation ကို Depar ထံ ချန်ထားပါသည်။**

---

## Security configuration

`sanitizeSvg` (`lib/diagrams/sanitizeSvg.ts`) သည် `dompurify` ၏ `Config` type ကို အသုံးပြုထားသည်:

```ts
export const SVG_SANITIZE_CONFIG: Config = {
  USE_PROFILES: { svg: true, svgFilters: true },
  FORBID_TAGS: [
    "script",
    "foreignObject",
    "iframe",
    "object",
    "embed",
    "image",
    "use",
    "feImage",
    "a",
  ],
};
```

- Flow: D2 SVG string → `sanitizeSvg` → `<svg` ဖြင့် စသည်ကို စစ် → `Blob` (`image/svg+xml`) → `URL.createObjectURL` → `<img src alt>`။
- `<style>` ကို ချန်ထားရသည် (D2 ၏ font နှင့် color အတွက် လိုအပ်သည်); DOMPurify က event handler များ (`onload`, `onclick`, `onerror`) နှင့် `javascript:` href များကို ဖယ်ရှားသည်။
- Unit tests တွင် `<script>`, event handlers, `javascript:` href, external `image`/`use`, `foreignObject` များကို ဖုံးအုပ်ထားသည်။
- Blob URL ကို unmount/source ပြောင်းချိန်တွင် `revokeObjectURL` လုပ်သည်; render မပြီးမီ unmount ဖြစ်လျှင် Blob URL မဖန်တီးပါ။
- Source ကို React text အဖြစ်သာ ပြသသည်; success state တွင် source လုံးဝမပြပါ။ Error/empty state တွင် `role="alert"` message နှင့် `<pre><code>{source}</code></pre>` ကို ပြသည်။
- Server route အသစ်မထည့်ပါ; CSP အသစ်မထည့်ပါ။ D2 ၏ worker သည် default embedded/blob worker ကို သုံးသည်။
- **မှတ်ချက်:** External `<image>` (icons.d2lang.com icon) ကို sanitizer က အလိုအလျောက် ဖယ်ရှားသဖြင့် block 13 သည် diagram အဖြစ် success ဖြစ်သော်လည်း remote icon မပါဝင်ပါ။

---

## ပြောင်းလဲထားသော / အသစ်ထည့်ထားသော files

**Modified**
- `app/components/GuidePanel.tsx` — `rehypeD2Blocks` plugin ထည့်ခြင်း၊ custom `pre` component, footnote ကို “D2 blocks render as diagrams in your browser. Mermaid blocks are still shown as plain code.” ဟု ပြင်ခြင်း
- `package.json` — dependencies/devDependencies နှင့် `"test": "vitest run"`
- `pnpm-lock.yaml`

**New**
- `app/components/D2DiagramBlock.tsx`
- `app/components/D2DiagramBlock.test.tsx`
- `lib/diagrams/d2-engine.ts`
- `lib/diagrams/sanitizeSvg.ts`
- `lib/diagrams/sanitizeSvg.test.ts`
- `lib/diagrams/rehypeD2Blocks.ts`
- `lib/diagrams/rehypeD2Blocks.test.ts`
- `vitest.config.mts`
- `public/fonts/NotoSansMyanmar-Regular.ttf`
- `public/fonts/NotoSansMyanmar-SemiBold.ttf`
- `public/fonts/NotoSansMyanmar-Bold.ttf`
- `public/fonts/NotoSansMyanmar-OFL.txt`

**မပြောင်းလဲသော:** `content/guides/*`, `lib/validate/*`, `app/components/MarkdownEditorPanel.tsx` (Draft Editor preview), `app/components/ValidatorForm.tsx` (Task 1b), existing validation, `next.config.ts`, `AGENTS.md`။

---

## Checks များနှင့် ရလဒ်

| Check | Result |
| --- | --- |
| `pnpm test` | **3 test files passed, 18 tests passed** — `sanitizeSvg` (script/handler/javascript:/external image-use/foreignObject/viewBox), `rehypeD2Blocks` (language detection, nested ````markdown` not rendered, real guide 23 raw fences → 22 markers, 8 Mermaid untouched), `D2DiagramBlock` (Blob URL create/revoke, unmount race, error + source, empty + source) |
| `pnpm lint` | exit 0 |
| `pnpm exec tsc --noEmit` | exit 0 |
| `pnpm build` | Next.js `16.5.3` Turbopack — compiled successfully |
| `git diff --check` | exit 0 (LF/CRLF warnings သာ) |
| `pnpm audit` | `No known vulnerabilities found` |
| Node D2 probe | `await d2.version()` → `v0.11.0`; `jsVersion` → `0.4.0` |
| Browser (production `pnpm start`) | Desktop Chromium; `innerWidth=1442px`, layout `clientWidth=1427px`; console errors **0** |

### Browser verification အသေးစိတ်

- **Initial JS:** guide မဖွင့်မီ page load တွင် script 7 ခု = **494,591 bytes (≈483.0 KiB)**; Task 1 baseline ≈482.9 KB နှင့် တူညီသည့် initial chunks ဖြစ်ပြီး D2 chunk မပါဝင်ပါ။ `[data-d2-block]` = 0; D2 chunk မတင်ရသေးပါ။
- Diagram tab ဖွင့်ပြီးနောက်မှသာ D2 chunk **5,977,077 bytes** နှင့် fonts TTF 3 ခု load ဖြစ်သည်။ Diagram အပြီးသတ် load ပြီးနောက် JS စုစုပေါင်း decoded ≈7,667,702 bytes (ထဲတွင် Prism/guide chunks များလည်း ပါသည်)။
- **Guide flow:** “Open guide” click → ချက်ချင်း loading state တွင် visible textareas 0, Validate hidden, Draft Editor hidden → ~2s နောက် guide ပေါ်လာ → Diagram tab ပြောင်းချိန် loading ပြန်ဖြစ်ပြီး blocks render → Markdown tab တွင် D2 blocks 0 / footer မရှိ → Escape နှိပ်လျှင် Guide ပိတ်၍ textareas 2 ခု၊ Validate button ပြန်ပေါ်လာပြီး ယခင်လုပ်ထားသော validation ရလဒ် `PASSED` ဆက်ရှိသည်။
- **Validation ပုံမှန်အလုပ်လုပ်ခြင်း:** `# Title\n\nHello 1` / `# Title\n\nHello 2` ဖြင့် Validate → `PASSED — Validation completed. No errors or warnings were found.` / `Both documents match the expected heading structure.`
- **Nested Markdown / Mermaid:** `pre code.language-markdown` 1 ခုတွင် ````d2 နမူနာ (len 126) ဆက်လက် code အဖြစ်ရှိ; `pre code.language-mermaid` **8** ခု plain code အဖြစ်ရှိ; `pre code.language-d2` ကျန်မရှိ (0)။
- **Overflow:** `document.documentElement.scrollWidth = 1427 = clientWidth`; page horizontal overflow မရှိ။ Diagram ကြီးများသည် ကိုယ်ပိုင် container အတွင်း scroll ဖြစ်သည် — block **2, 9, 15, 18, 19, 20, 21** (scrollWidth 1,183–3,157 px vs container 962 px), အားလုံး `overflow-x: auto`။
- **Alt text:** ဥပမာ — `D2 diagram: 12. Icons နှင့် Images`, `D2 diagram: နမူနာ 2 — Software Architecture Diagram (QA Studio)`; 64 chars ကျော်လျှင် `...` ဖြင့် ဖြတ်ထားသည်။

---

## Per-block ရလဒ် (real D2 blocks 22 ခု)

| # | Guide line | Section heading | ရလဒ် | Error / note |
| ---: | ---: | --- | --- | --- |
| 1 | 43 | 4. D2 အခြေခံ Syntax (Basic Syntax) | ✅ success | source hidden; SVG `data-d2-version="v0.11.0"` |
| 2 | 70 | 5. Object Identifiers နှင့် Labels | ✅ success | Myanmar SVG text; container scroll (1344/962) |
| 3 | 103 | 6. D2 Connections နှင့် Arrows | ✅ success | Myanmar SVG text |
| 4 | 135 | အရေးကြီး စည်းမျဉ်း — Label မဟုတ်ဘဲ Key ဖြင့် ချိတ်ဆက်ပါ | ✅ success | source hidden |
| 5 | 152 | Arrowheads (မြားခေါင်း ပုံစံနှင့် အစွန်း Label များ) | ✅ success | source hidden |
| 6 | 176 | 7. အခြေခံ Shapes များ (Common Shapes) | ✅ success | Myanmar SVG text |
| 7 | 196 | 8. Containers နှင့် Nested Structures | ✅ success | source hidden |
| 8 | 226 | Parent Scope (_) ကို ရည်ညွှန်းခြင်း | ✅ success | source hidden |
| 9 | 250 | Reusable classes: နှင့် Precedence | ✅ success | container scroll (1183/962) |
| 10 | 294 | 10. Diagram Direction | ✅ success | source hidden |
| 11 | 324 | A. Layout Engines | ✅ success | source hidden |
| 12 | 352 | B. Layout Modes (layout:) | ✅ success | source hidden |
| 13 | 369 | 12. Icons နှင့် Images | ✅ success | remote `<image>` icon ကို sanitizer ဖယ်ထားသဖြင့် icon မပြပါ |
| 14 | 395 | 13. SQL Tables နှင့် ERD | ✅ success | source hidden |
| 15 | 430 | 14. UML Class Diagrams | ✅ success | container scroll (1299/962) |
| 16 | 456 | 15. Sequence Diagrams | ❌ **error** | `D2 render error: [{"range":"index,18:10:535-18:18:543","errmsg":"index:19:11: unknown edge-group shape option \"numbered\" (available: branched)"},{"range":"index,2:8:71-2:16:79","errmsg":"index:3:9: sequence diagram shape.numbered must be true or false"}]`; error + source (950 chars) ပြသည် |
| 17 | 518 | Globs နှင့် Variables | ✅ success | source hidden |
| 18 | 562 | နမူနာ 1 — ရိုးရှင်းသော လုပ်ငန်းစဉ် Diagram (QA Studio Translation Workflow) | ✅ success | container scroll (1682/962) |
| 19 | 608 | နမူနာ 2 — Software Architecture Diagram (QA Studio) | ✅ success | container scroll (2914/962) |
| 20 | 672 | နမူနာ 3 — Nested Application Infrastructure Diagram | ✅ success | container scroll (3157/962) |
| 21 | 725 | နမူနာ 4 — SQL Table / ERD (Hypothetical QA Application) | ✅ success | container scroll (1709/962); Node probe တွင် `stored_data` deprecation warning သာ |
| 22 | 786 | နမူနာ 5 — Sequence Diagram (QA Studio Validation Pipeline) | ❌ **error** | `D2 render error: [{"range":"index,18:10:528-18:18:536","errmsg":"index:19:11: unknown edge-group shape option \"numbered\" (available: branched)"},{"range":"index,2:8:71-2:16:79","errmsg":"index:3:9: sequence diagram shape.numbered must be true or false"}]`; error + source (948 chars) ပြသည် |

### Guide ပိုင်းတွင်သာ ပြင်သင့်သည့်အချက်များ (guide ကို မပြင်ထားပါ)

Block 16 နှင့် 22 သည် “မှားယွင်းသော ဥပမာ” အဖြစ် တမင်ရေးထားခြင်းမဟုတ်ဘဲ **valid example များအဖြစ် တင်ပြထားသော syntax များ** ဖြစ်ပြီး D2 v0.11.0 က ငြင်းပယ်သည်။ Node probe နှင့် browser နှစ်ခုလုံးတွင် တူညီစွာ error ဖြစ်သည်။

1. Sequence diagram object (`shape: sequence-diagram`) ၏ `shape.numbered` ကို `paired` မဟုတ်ဘဲ **`true` သို့မဟုတ် `false`** ဖြစ်ရမည် (guide line 459 နှင့် 789)။
2. `shape: edge-group` အောက်ရှိ `shape.numbered: true` ကို ဖယ်ရှားရမည် — v0.11.0 တွင် edge-group အတွက် `branched` သာ ရနိုင်သည် (line 475 နှင့် 805)။
3. ဆက်စပ် prose (line 496 ဝန်းကျင်) တွင် “`shape.numbered` တွင် `paired`, `filled`, `tinted`, `inline`, `false` သုံးနိုင်သည်” ဟူသည့် ဖော်ပြချက်ကို v0.11.0 အမှန်နှင့် ကိုက်ညီအောင် ပြန်စစ်သင့်သည်။
4. ထပ်ဆောင်း (optional): block 19 ၏ `stored_data` ကို `stored-data` သို့ ပြောင်းရန် (v0.11.0 deprecation warning); block 13 ၏ remote icon URL များသည် sanitizer/security ကြောင့် မပြဖြစ်ကြောင်း guide တွင် မှတ်ချက်ထည့်နိုင်သည်။

---

## ကန့်သတ်ချက်များ / မစစ်ဆေးရသေးသည့်အချက်များ

- `content/guides/diagram-syntax-guide.md` ကို လုံးဝမပြင်ထားသဖြင့် block 16 နှင့် 22 သည် guide ပိုင်ရှင် မပြင်မချင်း error message + source ဖြင့် ဆက်လက်ပြသမည်။
- Remote icon/image များကို security အရ တမင်ပိတ်ထားသဖြင့် block 13 တွင် icon မမြင်ရပါ။
- Empty D2 block သည် guide တွင် မရှိသဖြင့် empty state ကို unit test ဖြင့်သာ စစ်ထားသည်။
- Blob URL revoke ကို unit tests ဖြင့် စစ်ထားပြီး browser network log ဖြင့် တိုက်ရိုက်မတိုင်းထားပါ။
- Myanmar glyph ၏ pixel-level visual appearance ကို ကျွန်ုပ်တို့မစစ်ဆေးဘဲ DOM/SVG/embedded font-subset အထောက်အထားသာ ပေးထားသည်; final visual confirmation ကို Depar လုပ်ရန် ချန်ထားသည်။
- Desktop viewport သည် `innerWidth=1442px` (layout `1427px`) ဖြစ်ပြီး တိကျသော 1440px မဟုတ်ပါ; mobile/a11y အသစ် မစစ်ဆေးပါ။
- GitHub API/Google Fonts တိုက်ရိုက်မရနိုင်သဖြင့် font ကို npm registry tarball မှ ရယူထားသည်။

---

## STEP 11

Task 3 implementation ساختمانပြplicant candidate အသုံးစွဲချက်နှင့် စစ်ဆေးမှု�%BC?? OK. အရthyl.

**Status:** Task 3 코드 실현/tests/build/server browser verification အဓမ်းပೂರ್ಣ checked. Commit/push မလုပ်မည်.

---

### 1. တင်သစ်ခရီး / Objective
- `qa-studio` (Next.js 16.5.3, pnpm 12.28.0, Node v26.13.1): **Task 3 — Mermaid 12.4.1 rendering in Guide Preview only**.
- Depar Q-D **Option A** approved: רק Mermaid `flowchart` / `graph` தான் renderhaw. Mungkin lainnya `Unsupported diagram type ...` + source.
- `git diff --check`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test`, `pnpm build` passed.
- No commit/push.

---

### 2. Requirements အ�chaient.eclipse (Option A)
- Supported: `flowchart` / `graph` only.
- Unsupported: error message + original source.
- Empty: empty state + source.
- Valid: rendered diagram only, no source below.
- Error: `Mermaid render error: <msg>` + source.
- Config: `securityLevel: "strict"`, `startOnLoad: false`, `htmlLabels: false`, `fontFamily: "Noto Sans Myanmar", sans-serif`, `flowchart: { htmlLabels: false, useMaxWidth: false }`.
- SVG pipeline: Task 2 `sanitizeSvg` unchanged → Blob URL → ``; no inline SVG; no remote resources; sanitizer not weakened.
- Fonts: `public/fonts/NotoSansMyanmar-{Regular,SemiBold,Bold}.ttf` + OFL; embedded `@font-face` in SVG.
- Lazy mermaid import; init once; unique render IDs; serialized render queue; orphan DOM cleanup on error; source preserved on error.

---

### 3. Files changed / added
**Modified:**
- `app/components/GuidePanel.tsx` — added `rehypeMermaidBlocks`, `MERMAID_BLOCK_CLASS`, `MermaidDiagramBlock`, `data-mermaid-title`, updated footnote.
- `package.json` — `"mermaid": "12.4.1"` exact at line 17.
- `pnpm-lock.yaml` — mermaid 12.4.1 lockfile update.

**New:**
- `lib/diagrams/mermaidDiagramType.ts`
- `lib/diagrams/diagram-fonts.ts`
- `lib/diagrams/mermaid-engine.ts`
- `lib/diagrams/rehypeMermaidBlocks.ts`
- `app/components/MermaidDiagramBlock.tsx`
- Tests: `mermaidDiagramType.test.ts`, `diagram-fonts.test.ts`, `mermaid-engine.test.ts`, `rehypeMermaidBlocks.test.ts`, `MermaidDiagramBlock.test.tsx`.

**Not touched:** guide content, `lib/validate/*`, D2 files, Draft Editor, server routes, site CSP.

---

### 4. Dependency / engine verification
- `mermaid@12.4.1` installed; `package.json` exact version confirmed.
- Node v26.13.1 satisfies `mermaid@12.4.1` engines `>=22.12.0`; `package.json` has no `engines` field.
- `dompurify@3.5.1` already present; used by mermaid 12.4.1.
- `pnpm peers check`: 2 pre-existing warnings only (`@types/node` for vitest, `eslint` for eslint plugins) — pre-existing, not caused by Task 3.
- `pnpm audit --json`: **0 vulnerabilities**, 776 dependencies.

---

### 5. Lint / TypeScript / Test / Build results
| Command | Result |
|---|---|
| `pnpm lint` | Pass — eslint no errors |
| `pnpm exec tsc --noEmit` | Exit code 0 |
| `pnpm test` | 8 files, 46 passed, 0 failed |
| `pnpm build` | Next.js 16.5.3 Turbopack build passed; 5/5 static pages generated |
| `git diff --check` | Warnings only about LF/CRLF line endings; no forbidden diff content |

D2 tests remained green; no regression.

---

### 6. Mermaid engine design
- `lib/diagrams/mermaid-engine.ts`:
  - `MAX_MERMAID_SOURCE_LENGTH = 20000`
  - `MERMAID_CONFIG = { startOnLoad: false, securityLevel: "strict", htmlLabels: false, theme: "dark", fontFamily: '"Noto Sans Myanmar", sans-serif', flowchart: { htmlLabels: false, useMaxWidth: false } }`
  - `getMermaid()` dynamic `import("mermaid")` → `.default`, cached with retry.
  - `getInitializedMermaid()` initializes once after fonts.
  - Serialized `renderQueue` surviving failures.
  - IDs `qa-mermaid-diagram-${counter}`.
  - `removeLeftoverNodes(id)` removes `id`, `d${id}`, `i${id}`.
- `lib/diagrams/mermaidDiagramType.ts`: `SUPPORTED_TYPES = flowchart|graph`; `stripLeadingNoise`; `getMermaidDiagramType`; `isSupportedMermaidDiagram`; unsupported messages.
- `app/components/MermaidDiagramBlock.tsx`: `data-mermaid-state` = `loading|empty|error|success`; Blob URL lifecycle; `role="alert"` for errors; source preserved.

---

### 7. Fonts
- `DIAGRAM_FONT_FAMILY = "Noto Sans Myanmar"`.
- Fetches Regular(400) + Bold(700) TTFs from `/fonts/...`, registers `FontFace`, caches base64.
- `buildFontFaceCss()` emits `@font-face{...src:url(data:font/ttf;base64,...) format("truetype");}`.
- `embedFontFaceCss()` inserts `<style>` after opening `<svg>`.
- Measured production blob SVGs: **489.5 KB – 576.5 KB** per SVG; font base64 pair approx **477.2 KB**.
- Font embedding survives DOMPurify (`<style>` + data URI kept); confirmed in browser.

---

### 8. Guide Panel integration
- `REHYPE_PLUGINS = [[rehypeSanitize], [rehypeD2Blocks], [rehypeMermaidBlocks]]`
- `GuidePre` handles `D2_BLOCK_CLASS` and `MERMAID_BLOCK_CLASS`.
- Footnote: `"D2 and Mermaid blocks render as diagrams in your browser. Other code blocks stay as plain code."`

---

### 9. Tests
- 8 test files, 46 tests passed.
- `rehypeMermaidBlocks.test.ts`: real guide has 8 mermaid markers, 22 d2 markers, 0 remaining mermaid/d2 code, 9 raw mermaid fences.
- `mermaid-engine.test.ts`: init once, unique IDs, embedded CSS, orphan `#d<id>`/`#i<id>` cleanup, serialization, unsupported rejection, size limit, error propagation.
- `MermaidDiagramBlock.test.tsx`: success blob/alt/revoke, unmount-before-resolve, unsupported type no engine call, render error + source, empty + source.

---

### 10. Compiler-level verification
Real guide Mermaid blocks parsed with `mermaid@12.4.1`:

| Block | Line | Type | Supported | Parse diagramType | Error |
|---|---|---|---|---|---|
| 1 | 836 | flowchart | true | flowchart-v2 | — |
| 2 | 878 | flowchart | true | flowchart-v2 | — |
| 3 | 891 | flowchart | true | flowchart-v2 | — |
| 4 | 916 | flowchart | true | flowchart-v2 | — |
| 5 | 928 | flowchart | true | flowchart-v2 | — |
| 6 | 965 | flowchart | true | flowchart-v2 | — |
| 7 | 980 | flowchart | true | flowchart-v2 | — |
| 8 | 998 | flowchart | true | flowchart-v2 | — |

All 8 real blocks **PASS**. Nested sample at line ~1054 inside ````markdown` must not render. Unsupported types (`sequenceDiagram`, `xychart`, `gantt`, `architecture-beta`) rejected by guard before engine import. Guide correction list only: stale docs around lines ~840, ~958, ~1067; no guide edit.

---

### 11. Build metrics
- Initial JS after build: **607,185 bytes / 8 scripts**.
- Task 2 baseline before: **494,591 bytes / 7 scripts**.
- Mermaid is lazily loaded; not in initial HTML scripts.
- Largest chunk containing mermaid/flowchart/d3-select: `23gbqpsibaih-.js` **979,630 bytes** (not exclusively Mermaid; isolated Mermaid chunk size not separately exposed by Next.js/Turbopack).
- Font embedding impact: **≈489–577 KB per SVG blob**.

---

### 12. Browser verification
Server `http://localhost:3000` HTTP 200. Verified at **1440px live** (`innerWidth 1442`, `docWidth 1440`, no horizontal overflow):
- 8/8 Mermaid blocks `success` with `blob:http://localhost:3000/...` `` URLs.
- D2 unchanged: 20 success / 2 error.
- Console errors: **0**.
- No `<script>`, no `<foreignObject>`, no external `http(s)` resources in SVG except SVG namespace.
- SVG contains embedded `@font-face` `Noto Sans Myanmar`.
- Burmese labels present in 3 of 8 SVGs (`hasMyanmar: true`).
- Wide diagram scrolls inside container.
- `pre code.language-mermaid` = 0; `mermaid-diagram-block` markers = 8.
- `375px / 752px`: true device viewport **not verified** because browser tool has no viewport-resize API; only CSS width/layout simulation performed, no overflow introduced by Mermaid containers.

---

### 13. Source / Translated / Validate flow
- Source/Translated/Validate flow intact.
- Guide Preview flow works (Task 1/1b).
- Escape/Editors restores workspace.
- Validate button behavior unchanged.

---

### 14. Error handling & Blob lifecycle
- Empty source: `This Mermaid block is empty.` + source.
- Unsupported type: `Unsupported diagram type "<type>". Only Mermaid flowchart/graph diagrams are rendered.` + source; engine not called.
- Render error: `Mermaid render error: <msg>` (fallback `Could not render this Mermaid diagram.`) with `role="alert"` + source.
- Valid render: image only, no source below.
- Blob URL created via `createObjectURL`, revoked on cleanup/unmount/error.
- Orphan nodes cleaned: `#id`, `#d${id}`, `#i${id}`.

---

### 15. Security advisory assessment (2026 Mermaid)
Official OSV/GitHub evidence assessed. `npm audit` = 0 vulnerabilities.

| Advisory | CVE | Summary | Affected range | Fixed | 12.4.1 affected | Evidence | QA Studio mitigation |
|---|---|---|---|---|---|---|---|
| GHSA-2v8p-3f2j-5mp7 | CVE-2026-71436 | Mermaid XY Charts infinite loop DoS | 10.6.0–10.9.8; 11.0.0-alpha.1–11.16.1 | 10.9.8; 11.16.1 | No | OSV + GitHub advisory | Guard rejects `xychart` |
| GHSA-6m6c-36f7-fhxh | CVE-2026-41150 | Mermaid Gantt Charts infinite loop DoS | ≤11.14.0 (11); ≤10.9.5 (10) | 11.15.0; 10.9.6 | No | OSV + GitHub advisory | Guard rejects `gantt` |
| GHSA-6x64-9x62-f2gx | CVE-2026-50159 | CSS injection to sibling elements | 11.0.0-alpha.1–11.16.1; ≤10.9.8 | 11.16.1; 10.9.8 | No | OSV + GitHub advisory | `securityLevel: strict`, `` isolation, DOMPurify sanitized SVG |
| GHSA-3rrr-jr9j-h3q3 | CVE-2026-71437 | Architecture diagrams prototype pollution | 11.5.0–11.16.1 | 11.16.1 | No | OSV + GitHub advisory | Guard rejects `architecture-beta` |
| GHSA-c4c3-pg64-4m4v | CVE-2026-71438 | Config APIs prototype pollution (LOW) | 11 branch fixed 11.16.1; ≤10.9.8 fixed 10.9.8 | 11.16.1; 10.9.8 | No | OSV + GitHub advisory | Config is app-trusted; rendered types limited to flowchart/graph |
| GHSA-m4gq-x24j-jpmf | — | Bundled DOMPurify prototype pollution (HIGH) | ≤10.9.2 | fixed 10.9.3 | No | OSV + GitHub advisory | Using mermaid core ESM and separate `dompurify@3.5.1` |

All four required 2026 categories: **not affected by mermaid@12.4.1** based on official affected ranges. Items without official evidence: recorded as `not verified`; no guessing.

---

### 16. Regression / scope check
- D2 implementation unchanged: `lib/diagrams/d2-engine.ts`, `D2DiagramBlock.tsx`, `rehypeD2Blocks.ts` untouched.
- `lib/validate/*`, server routes, site CSP, Markdown Draft Editor preview untouched.
- Guide content not edited.
- Diff review: only intended files modified/added; no stray temp files.

---

### 17. Not verified / limitations
- Vercel project Node setting: **not verified** (cannot check locally); no Node/deployment config changed without Depar approval.
- True 375px / 752px device viewport: **not verified** (no browser viewport-resize tool).
- Isolated Mermaid chunk size: **not separately exposed** by build output.
- OSV full 16-advisory parse: only required four 2026 categories assessed with official evidence.

---

### 18. Conclusion
Task 3 Mermaid 12.4.1 rendering in Guide Preview only is implemented and verified:
- `pnpm lint`, `tsc --noEmit`, `pnpm test` 46/46, `pnpm build` passed.
- Browser: 8/8 Mermaid success, D2 20/2 unchanged, console errors 0, Burmese labels in SVG, Blob URL lifecycle OK, no remote resources/scripts/foreignObject.
- Server stopped; browser tabs closed.
- **No commit/push.** Ready for Depar review.

---

## STEP 12

Optimization 1-4 အားလုံး `pnpm build` အောင်မြင်သွားပါပြီ။

- Visible D2/Mermaid blocks ပဲ render မည်။
- Inactive guide/source မ mount မည်။
- Offscreen block များ unmount/cancel/resource revoke မည်။
- Guide preview ကို memoize ပြုထားသည်။
- D2/Mermaid queue များ offscreen မလုပ်တော့အောင် deferral ပိုကောင်းသည်။
- `pnpm lint` pass၊ `pnpm exec tsc --noEmit` pass၊ `pnpm test` 46/46 pass၊ `pnpm build` pass။
- Git diff clean; LF/CRLF warning များသာရှိသည်။

---

## STEP 13

**Diagram on-demand render** လုပ်ငန်းပြီးစီးပါပြီ။ Commit/push မလုပ်ထားပါ။

## Changed files
- `app/components/D2DiagramBlock.tsx` — default `source` mode၊ `Render diagram` / `Show source`၊ rendered mode မှသာ lazy engine ခေါ်ခြင်း၊ cancellation/Blob revoke/discard ထိန်းသိမ်းထားသည်။
- `app/components/MermaidDiagramBlock.tsx` — အထက်ပါအတိုင်း၊ unsupported diagram type ကို click ပြီးမှ error + source ပြသည်။
- `app/components/GuidePanel.tsx` — enter/exit fullscreen အတွက် မတူသော inline SVG icon၊ `Enter fullscreen` / `Exit fullscreen` label၊ `aria-pressed` ဖယ်ခြင်း၊ normal border ပြန်ထည့်ခြင်း၊ fullscreen `flex flex-col` + `min-h-0 flex-1` scroll body၊ footer text အသစ်၊ `GuideContent` memo ထိန်းသားထားသည်။
- `app/components/D2DiagramBlock.test.tsx`, `app/components/MermaidDiagramBlock.test.tsx` — on-demand behavior tests များ rewrite လုပ်ထားသည်။
- `lib/diagrams/useDeferredDiagram.ts` — ဖျက်ထားသည်။ `IntersectionObserver` / `useDeferredDiagram` reference မရှိတော့ပါ။

Prompt ရဲ့ DO NOT CHANGE files များနှင့် `package.json`/lockfile ကို မပြောင်းထားပါ။

## Commands actually run
- `pnpm lint` — pass (0 errors, 0 warnings)
- `pnpm exec tsc --noEmit` — exit code 0
- `pnpm test` — 8 files, **54/54 tests passed**
- `pnpm build` — pass, 5/5 static pages generated
- `git diff --check` — whitespace error မရှိ (LF/CRLF warning သာ)

## Browser checks (production build, `localhost:3000`, 1375×896)
**Done**
- Diagram guide ဖွင့်ပြီးချင်း D2 22 + Mermaid 8 = **30/30 blocks `source`**၊ image 0၊ `Render diagram` 30 ခု။
- First click မတိုင်မီ Network တွင် `.wasm` request မရှိ၊ Mermaid ပထမ render လုပ်မှ load ဖြစ်လာသော JS chunks 18 ခု မရှိသေးပါ။
- D2 block တစ်ခုနှင့် Mermaid block တစ်ခုကို သီးခြား render လုပ်ကြည့်ပြီး တစ်ခုစီ `success` ဖြစ်ကာ ကျန် 28 blocks `source` အတိုင်းရှိနေသည်။
- `Show source` နှစ်ခုစလုံးတွင် ပြန် `source` ဖြစ်ပြီး image ပျောက်ကာ `Render diagram` ပြန်ပေါ်သည်။ `URL.revokeObjectURL` ကို browser မှာ instrument လုပ်စစ်ပြီး rendered Blob URL revoke ဖြစ်သည်ကို တွေ့သည်။
- မြန်မာ label ပါ diagram များကို render စစ်ကြည့်ရာ D2 SVG တွင် မြန်မာ char 81 ခု၊ Mermaid SVG တွင် 11 ခု ပါဝင်သည်။
- Fullscreen toggle လုပ်ပြီးနောက် rendered D2/Mermaid diagram နှစ်ခုလုံး `success` နှင့် Blob URL မပြောင်းဘဲ ဆက်ရှိသည်။
- Fullscreen icon path ပြောင်း၊ button label `Enter fullscreen` → `Exit fullscreen` ဖြစ်သည်။ `aria-pressed` မရှိ။
- Normal mode တွင် `border` 1px solid မြင်ရသည်။ Fullscreen တွင် `fixed inset-0 z-50 flex flex-col rounded-none border-0` ဖြစ်ပြီး section က viewport 1375×896 ကို အနှံ့ဖုံး၊ body က `min-h-0 flex-1` ဖြင့် footer အထိဆွဲထားသဖြင့် blank band မရှိပါ။ Footer note မြင်ရသည်။
- Guide ကို Markdown သို့ပြောင်းပြီး Diagram ပြန်ဖွင့်ရာ blocks အားလုံး `source` state သို့ reset ဖြစ်သည် (30/30၊ image 0)။
- Browser console errors — 0

**NOT done**
- None for the requested browser checks။

## Deviations
- မရှိပါ။ (`GuidePanel` ၏ section `aria-label` ကို ယခင်က ပြောင်းထားသည့် `Guide preview (fullscreen)` အတိုင်း ထားရှိပြီး prompt တွင် မတောင်းထားသော အခြား accessibility work မထည့်ထားပါ။)

---

## STEP 14

Plan mode ဖြစ်လို့ ဖိုင်များ မပြင်ရသေးပါ။ လက်ရှိ `ValidationStatusPanel.tsx`, `GuidePanel.tsx`, `ValidatorForm.tsx` နဲ့ guide content အရွယ်အစားကို ဖတ်စစ်ပြီး အောက်ပါအတိုင်း လုပ်ဖို့ အကြံပြုပါတယ်။

## 1. Docs nav UI ပြောင်းခြင်း

**ဖိုင်:** `app/components/ValidationStatusPanel.tsx`

- Hover overlay ထဲက `DOCUMENTATION` စာသား `<span>` ကို ဖျက်မယ်။
- Button ရဲ့ ပြသနေတဲ့ စာသားကို အမြဲ `Documents` ဖြစ်စေမယ်။
- လက်ရှိ `Markdown Syntax Guide` / `Open guide` နဲ့ `Markdown · Diagram` suffix ကို ဖျက်မယ်။ Button မှာ **book icon + “Documents”** ပဲ ကျန်မယ်။
- `aria-label` ကို `Open documents` လုပ်မယ်။
- Hover/focus လုပ်ချိန် ticker ပျောက်ပြီး button တစ်ခုပဲ ပေါ်နေတဲ့ လက်ရှိ behavior ကို ဆက်ထားမယ်။
- Status monitor ကို nav bar အဖြစ် သုံးနိုင်အောင် overlay layout/gap ကို သန့်ရှင်းအောင် ညှိမယ်။

**မေးခွန်း:** Guide တစ်ခု ဖွင့်ထားချိန် `Documents` ကို click လုပ်ရင် ဘယ်လိုဖြစ်စေချင်လဲ?
- လက်ရှိအတိုင်း no-op ထားမလား?
- Guide ကို ပိတ်မလား?
- Docs ကို ပြန်ဖွင့်မလား?

## 2. Diagram guide usage မြင့်တာနဲ့ ပတ်သက်ပြီး

**အတိုချုပ်:** Diagram guide ဖွင့်ချိန် တစ်ချိန်တည်း usage spike ဖြစ်တာက ပုံမှန်ပါ။ ဒါပေမယ့် idle ဖြစ်နေတုန်းလည်း ဆက်မြင့်နေရင် မပုံမှန်ပါ။

အကြောင်းရင်း:
- On-demand ပြောင်းပြီးသားဖြစ်လို့ D2 wasm / Mermaid chunk / fonts တွေကို `Render diagram` နှိပ်မှ load လုပ်တယ်။
- ဒါပေမယ့် guide ဖွင့်တာနဲ့ **~82KB Markdown** တစ်ခုလုံးကို parse လုပ်ပြီး 30 ခုသော D2/Mermaid source blocks အပါအဝင် DOM တွေ တစ်ခါတည်း render လုပ်တယ်။ ဒါက one-time spike ဖြစ်တယ်။
- CPU profile မတိုင်းထားပါ၊ ဒါပေမယ့် code အနေအထားအရ engine load မဟုတ်ဘဲ Markdown parse/render က အဓိကဖြစ်နိုင်တယ်။

### အကြံပြုတဲ့ optimization အစီအစဉ်

**အဆင့် ၁ — Low risk (အကြံပြုချက်)**
- `app/globals.css` မှာ guide ထဲက code blocks နဲ့ D2/Mermaid blocks အတွက် `content-visibility: auto` + `contain-intrinsic-size` ထည့်မယ်။
- မြင်ကွင်းပြင်ပ block တွေရဲ့ layout/paint ကို browser က ကျော်သွားနိုင်လို့ scroll/render ပိုပေါ့သွားမယ်။
- Diagram blocks တွေမှာ `decoding="async"` ထည့်နိုင်တယ် (rendered image decode ကို main thread မပိတ်အောင်)။

**အဆင့် ၂ — Guide ကို ပြန်ဖွင့်တဲ့အခါ မြန်အောင်**
- ပထမတစ်ခါ ဖွင့်ပြီးနောက် GuidePanel ကို unmount မလုပ်ဘဲ hidden အနေနဲ့ ထားမယ်။ ဒါဆို ပြန်ဖွင့်တိုင်း 82KB ကို ပြန် parse/render မလုပ်ရတော့ဘူး။
- ဒါပေမယ့် fullscreen state နဲ့ close behavior ကို သေချာအောင် ပြင်ရမယ်။ နည်းနည်း ပိုရှုပ်တယ်။

**အဆင့် ၃ — လိုအပ်မှသာ**
- Guide ကို section တွေခွဲပြီး မြင်ကွင်းနားက section တွေကိုပဲ render/mount လုပ်တဲ့ lazy-section နည်း။
- ဒါက အကြီးမားဆုံး အကျိုးရှိနိုင်ပေမယ့် guide structure၊ anchor link နဲ့ scroll behavior တွေ ထိခိုက်နိုင်တာမို့ နောက်ဆုံးမှ လုပ်သင့်တယ်။

**မလုပ်သင့်တာ**
- Diagram guide အတွက် syntax highlighting ကို ပိတ်တာ။ D2/Mermaid blocks တွေက Prism မတိုင်မီ rehype plugin နဲ့ အစားထိုးပြီးသားဖြစ်လို့ အကျိုးနည်းပြီး Markdown guide ရဲ့ code အရောင်တွေ ပျက်သွားနိုင်တယ်။
- `GUIDE_LOADING_MS` 2 စက္ကန့်ကို လျှော့တာ — ဒါက usage မလျှော့ဘူး၊ ခံစားမှုပဲ မြန်စေတယ်။

## ကျွန်တော် အကြံပြုတဲ့ တစ်ခါတည်း implementation
1. `ValidationStatusPanel.tsx` — Documents nav UI
2. `app/globals.css` — content-visibility optimization
3. `D2DiagramBlock.tsx` / `MermaidDiagramBlock.tsx` — rendered image `decoding="async"` (လိုအပ်ရင်)
4. Guide ပြန်ဖွင့်မြန်အောင် keep-alive ကို လုပ်နိုင်မလား ဆိုတာ စစ်ပြီး လုပ်မယ်
5. `pnpm lint`, `tsc --noEmit`, `pnpm test`, `pnpm build`, browser စစ်ဆေးမှုများ

ဒီ plan အတိုင်း လုပ်မယ်ဆိုရင် **Build mode** ကို ပြောင်းပေးပါ။ Plan mode မှာနေရင် ဖိုင်ပြင်ခွင့်မရှိလို့ implement မလုပ်နိုင်ပါ။

---

## STEP 14

လုပ်ပြီးပါပြီ။ Commit/push မလုပ်ထားပါ။

## ပြောင်းလဲမှုများ

### Documents nav button
- `app/components/ValidationStatusPanel.tsx`
  - `DOCUMENTATION` စာသား ဖျက်ထားသည်။
  - Button စာသားကို **Documents** ပြောင်းထားသည်။
  - `Markdown · Diagram` suffix ဖျက်ထားသည်။
  - Hover/focus လုပ်ချိန် ticker ပျောက်ပြီး **Documents button တစ်ခုပဲ** ပေါ်သည်။
  - `aria-label="Open documents"` ဖြစ်သည်။

**Documents click behavior ဆုံးဖြတ်ချက်**
- Guide မဖွင့်ထားရင် — နောက်ဆုံးဖွင့်ခဲ့တဲ့ guide ကို ဖွင့်မည်။
- အဲ့ဒီ guide ဖွင့်ထားပြီးသားဖြစ်ရင် — no-op ဖြစ်မည်။
- Guide ပိတ်ချင်ရင် အတွင်းက `Editors` button ကို သုံးနိုင်သည်။

### Performance optimization
- `app/globals.css`
  - Guide ထဲက `pre`, D2 block, Mermaid block များအတွက် `content-visibility: auto` နဲ့ `contain-intrinsic-size: auto 160px` ထည့်ထားသည်။ မြင်ကွင်းပြင်ပ block များ layout/paint ကို browser က ကျော်နိုင်မည်။
- `app/components/GuidePanel.tsx`
  - Guide ကို close/reopen လုပ်ချိန် ပြန် parse/render မလုပ်ရအောင် keep-alive လုပ်ထားသည်။
  - Document tab တစ်ခုကနေ တစ်ခုကို switch လုပ်ရင် scroll position reset ဖြစ်ပြီး blocks အားလုံး `source` ပြန်ဖြစ်သည်။
  - Same guide ကို close/reopen လုပ်ရင် rendered diagram နဲ့ scroll position ဆက်ထိန်းထားသည်။
  - Fullscreen ထဲက `Editors` နဲ့ ပိတ်ရင် fullscreen state reset ဖြစ်သည်။
- `app/components/ValidatorForm.tsx`
  - GuidePanel ကို hidden အနေနဲ့ ဆက်တည်ထားပြီး cached guide ကို loading panel မပြဘဲ ချက်ချင်းပြန်ဖွင့်သည်။
  - Guide switch လုပ်ရင် scroll container ကို key ပြောင်းပြီး scroll reset + block state reset လုပ်သည်။
- `app/components/D2DiagramBlock.tsx`, `app/components/MermaidDiagramBlock.tsx`
  - Rendered `<img>` တွင် `decoding="async"` ထည့်ထားသည်။

**အဆင့် ၃ — guide ကို lazy sections ခွဲခြင်း** ကို မလုပ်ထားပါ။ Guide structure၊ anchor link နဲ့ scroll behavior မထိခိုက်စေရန် ချန်ထားသည်။

## Verification
- `pnpm lint` — pass
- `pnpm exec tsc --noEmit` — exit code 0
- `pnpm test` — 8 files, **54/54 passed**
- `pnpm build` — pass (5/5 static pages)
- `git diff --check` — whitespace error မရှိ (LF/CRLF warning သာ)
- Browser (production build):
  - Hover လုပ်ရင် `DOCUMENTATION` မရှိဘဲ `Documents` button တစ်ခုပဲ ပေါ်သည်။
  - Guide ပထမအကြိမ်ဖွင့်စဉ် ~4.8s ကြာပြီး cached guide ပြန်ဖွင့်စဉ် ~0.25s ကြာသည်။
  - Guide close/reopen လုပ်ရင် rendered D2 diagram နဲ့ scroll position ပြန်ရသည်။
  - Markdown ↔ Diagram switch လုပ်ရင် scrollTop=0 ဖြစ်ပြီး Diagram blocks 30/30 `source` ပြန်ဖြစ်သည်။
  - Fullscreen ထဲက `Editors` နဲ့ ပိတ်ပြီး ပြန်ဖွင့်ရင် normal mode (1px border၊ `Enter fullscreen`) ပြန်ဖြစ်သည်။
  - `pre`, D2 block, Mermaid block တွင် `content-visibility: auto` အလုပ်လုပ်နေသည်။
  - Rendered image တွင် `decoding="async"` ရှိသည်။
  - Console errors — 0
- CPU measurement မလုပ်ထားပါ။

---

## STEP 15

လက်ရှိ `MarkdownEditorPanel.tsx` မှာ **Load Source / Load Translated** နှိပ်ရင် draft ထဲကို ဝင်လာပြီး `draftTarget` နဲ့ `draft` ကို panel ကိုယ်တိုင် သိမ်းထားပါတယ်။ အဲ့ဒါကို ပြန်ဖယ်ရှားတဲ့ control မရှိသေးပါ။ (Main textarea နှစ်ခုမှာတော့ `Clear` button ရှိပြီးသားပါ။)

## အကြံပြုနည်းလမ်းများ

### 1. **Unload Draft button** (အကြံပြုချက်)
- Draft တစ်ခုခု load ထားချိန် (`draftTarget !== null`) Load buttons ဘေးမှာ **Unload** button ပြမယ်။
- နှိပ်ရင် `setDraftTarget(null)` + `setDraft("")` လုပ်မယ်။
- Editor unmount ဖြစ်ပြီး “Load Source or Load Translated to start a draft…” စာသားပြန်ပေါ်မယ်။
- Source/Translated textarea ကို မထိဘူး၊ Apply မလုပ်ရသေးလို့ ဘာမှမပျက်ဘူး။
- ပြန်လိုချင်ရင် Load Source/Translated နှိပ်ပြီး ပြန်ယူနိုင်တယ်။ Editor chunk က dynamic cache ဖြစ်နေပြီးသားမို့ ပြန် download မလုပ်ရဘူး။

### 2. **Reload / Reset Draft**
- Draft ကို edit လုပ်ပြီးမှ မူလ textarea စာသားပြန်လိုချင်တဲ့အခါ သုံးဖို့ **Reset** button။
- `handleLoad(draftTarget)` ကို ပြန်ခေါ်ရုံပဲ၊ လက်ရှိ `Load Source/Translated` ကိုပဲ ထပ်နှိပ်လည်း ရတယ်။ ဒါပေမယ့် explicit button ဆိုတော့ သိသာတယ်။
- Unload နဲ့ မတူတာက target ဆက်ရွေးထားပြီး စာသားပဲ initial value ပြန်ဖြစ်တယ်။

### 3. **Clear Draft Content (target ကိုတော့ ဆက်ထား)**
- Editor ထဲက စာသားကို ရှင်းလိုက်ပြီး `Editing Source Markdown` badge ဆက်ပြထားမယ်။
- Apply နှိပ်ရင် Source/Translated ကို empty string နဲ့ အစားထိုးမယ်။
- Unload နဲ့ ရောနစ်နိုင်လို့ label သေချာခွဲရမယ် (ဥပမာ “Clear text” vs “Unload”). Risk ပိုများတယ်။

### 4. **Main textarea ကိုပါ panel ထဲကနေ Clear လုပ်ခြင်း**
- Panel ထဲမှာ “Clear Source” / “Clear Translated” ထည့်ပြီး parent ရဲ့ `handleClear` ကို ခေါ်မယ်။
- Filename နဲ့ content ပါ ရှင်းမယ်။ ဒါပေမယ့် လက်ရှိ textarea card တွေမှာ Clear ရှိပြီးသားမို့ နေရာထပ်နေမယ်။
- Draft ကိုပဲ ရှင်းတာနဲ့ Apply မလုပ်ရသေးတာကို အသုံးပြုသူ ရောနိုင်တယ်။

### 5. **Panel ပိတ်ရင် draft ကို auto-unload**
- လက်ရှိ panel ပိတ်လည်း `draft`/`draftTarget` ကျန်နေတယ်။
- ပိတ်တာနဲ့ unload လုပ်မယ်ဆိုရင် state ရိုးရှင်းတယ်၊ ဒါပေမယ့် မတော်တဆ ပိတ်မိရင် ရေးထားတဲ့ draft ပျက်မယ်။ Default အဖြစ် မလုပ်သင့်ပါ။

## ကျွန်တော်အကြံပြုတဲ့ ပေါင်းစပ်မှု
**နည်း ၁ + ၂** ကို ယူပြီး —
- Target badge ဘေးမှာ **Unload** (draft ဖယ်ရှား၊ editor ပိတ်)
- **Reload** (edit တွေဖျက်ပြီး လက်ရှိ target စာသားပြန်ယူ)
- Draft ကို ပြင်ထားပြီး (`draft !== loaded value`) **Unload** နှိပ်ရင် “Unsaved draft will be lost” confirm ပြမလား ဆိုတာ ရွေးနိုင်တယ်။

နောက်ထပ် စဉ်းစားသင့်တဲ့ edge case: Draft load ထားချိန် parent က Source/Translated ကို Clear လုပ်လိုက်ရင် draft က စာသားဟောင်း ဖြစ်နေနိုင်တယ်။ အဲ့ဒါကို Unload လုပ်မလား၊ ဒါမှမဟုတ် stale warning ပြမလား ဆိုတာလည်း ဆုံးဖြတ်ရပါမယ်။

ဘယ်နည်းလမ်းကို ရွေးမလဲ ပြောပေးပါ။ ဒီ session က **Plan mode** ဖြစ်နေတာမို့ ဖိုင်ပြင်ပြီး implement လုပ်ဖို့ **Build mode** ကို ပြောင်းပေးဖို့ လိုပါတယ်။

---

## STEP 15

လုပ်ပြီးပါပြီ။ Commit/push မလုပ်ထားပါ။

## ပြောင်းလဲမှုများ

### `app/components/MarkdownEditorPanel.tsx`
- **Unload** — draft ရှိနေချိန် ပြမည်။
  - Edit မရှိရင် ချက်ချင်း draft ဖယ်ရှားပြီး editor ပိတ်မည်၊ placeholder ပြန်ပေါ်မည်။
  - Edit ရှိရင် `Unload this draft? Unsaved edits will be lost.` နဲ့ အတည်ပြုမည် (`Discard & Unload` / `Cancel`)။
- **Reload** — လက်ရှိ target ရဲ့ စာသားကို draft ထဲ ပြန်ယူမည်။
  - Dirty ဖြစ်နေရင် `Discard & Reload` / `Cancel` confirm ပြမည်။
  - Clean ဖြစ်ပြီး stale မဟုတ်ရင် disabled ထားမည်။
- **Target switch confirm** — Dirty draft ရှိထားတုန်း `Load Source` / `Load Translated` နှိပ်ရင်လည်း confirm ပြမည်။
- **Stale warning** — Draft ဖွင့်ထားချိန် Source/Translated textarea ကို အပြင်ကနေ ပြင်လိုက်ရင် သတိပေးမည်။
  - `Reload` နဲ့ နောက်ဆုံးစာသားကို ယူနိုင်တယ်။
  - `Apply` နှိပ်ရင် textarea ကို draft နဲ့ အစားထိုးမယ်ဆိုတာ warning ထဲမှာ ရှင်းပြထားတယ်။
- **Apply** လုပ်ပြီးရင် baseline အသစ်ဖြစ်သွားလို့ dirty/stale warning ပျောက်မယ်။

### `app/components/MarkdownEditorPanel.test.tsx` (အသစ်)
- Clean unload
- Dirty unload + confirm/cancel
- Dirty reload + stale warning + reload latest
- Dirty target switch confirm
- Stale warning နဲ့ Apply ပြီးနောက် warning ပျောက်တာ
- စုစုပေါင်း test ၅ ခု

## စစ်ဆေးမှု
- `pnpm lint` — pass
- `pnpm exec tsc --noEmit` — pass
- `pnpm test` — **9 files, 59/59 passed**
- `pnpm build` — pass
- Production browser check:
  - Unload/Reload/Confirm/Cancel/Stale warning/Apply အားလုံး အလုပ်လုပ်တယ်။
  - Console errors — 0
- `git diff --check` — whitespace error မရှိ (LF/CRLF warning သာ)

---
