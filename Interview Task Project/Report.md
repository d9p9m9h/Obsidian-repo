# STEP 3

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