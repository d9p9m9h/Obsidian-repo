STEP 10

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
