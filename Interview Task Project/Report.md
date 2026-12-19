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
