STEP 12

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
