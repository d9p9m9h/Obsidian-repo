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