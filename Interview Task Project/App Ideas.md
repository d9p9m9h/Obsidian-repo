## Plan — Burmese Translation QA Studio (Single-page MVP)

### ၁။ ရည်ရွယ်ချက်
ဘာသာပြန်သူ/reviewer တစ်ယောက်က **Source Markdown** နဲ့ **Translated Markdown** ကို paste သို့မဟုတ် upload လုပ်ပြီး တစ်ချက်နှိပ်လိုက်ရင် structure, glossary, Zawgyi, Tech Section စသည့် ပြဿနာတွေကို error/warning ခွဲပြပေးမယ့် single-page web app။

CLI run မတတ်တဲ့သူတွေလည်း သုံးနိုင်မယ်၊ local မှာလည်း browser နဲ့ ချက်ချင်း စမ်းနိုင်မယ်။

---

### ၂။ UI နဲ့ အသုံးပြုပုံ (Page တစ်ခုတည်း)

**Input area**
- Mode ၂ မျိုး: **Paste** (textarea ၂ ခု — Source / Translation) နဲ့ **Upload** (`.md` ဖိုင် ၂ ခု)
- **Demo buttons**: `_demo` က `01-good` နဲ့ `02-bad` နမူနာတွေကို တစ်ချက်နှိပ်ပြီး ဖြည့်နိုင်မယ်
- **Validate** button

**Result area**
- Summary cards: Errors, Warnings, Checks, Burmese ratio
- Issue list: code (ဥပမာ `HEADING_COUNT`), message, level (error/warning)
- **Download JSON report** နဲ့ **Reset** button

**ပါဝင်မယ့် built-in Next.js features**
- App Router (`app/page.tsx`, `app/api/validate/route.ts` route handler)
- Server-side validation API
- `next/font`, metadata
- Tailwind CSS နဲ့ responsive layout
- Browser built-in FileReader (upload) နဲ့ Blob download (report)
- **No DB, no auth, no UI kit, no state library**

---

### ၃။ Validation Checks (MVP)

`scripts/validate/validate.ts` ရဲ့ logic ကို အခြေခံပြီး အောက်ပါတွေကို စစ်မယ်:

- Outer ` ```markdown ` fence၊ AI preamble/postamble၊ `<!-- TRUNCATED -->` marker
- Heading count/level
- Code block count / language / content
- Inline code
- Link URLs / Image URLs
- Table row/column count
- List / list item / blockquote / HTML count
- Truncation (`minBlockRatio`)
- Glossary (`MY` = `my(en)` every occurrence, `EN` = English only, `VERB` = English root + Burmese helper)
- Tech Section callout checks (format, forbidden real-life analogy terms, empty/too short, fenced code inside)
- Zawgyi detection၊ Burmese ratio၊ Myanmar digits warning

**MVP မှာ မပါဝင်တာများ:** manifest/finalize/filesystem workflow၊ `source_hash` stale check, custom glossary upload, history/persistence — အနာဂတ်မှာ ထည့်နိုင်တဲ့ extension point အနေနဲ့ ထားမယ်။

---

### ၄။ Project Structure

Root CLI pipeline ကို လုံးဝ မထိဘဲ သီးသန့် Next.js app တစ်ခုအဖြစ် `web/` အောက်မှာ ထည့်မယ်:

```
web/
  package.json
  tsconfig.json
  next.config.ts
  postcss.config.mjs
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
      api/validate/route.ts
    components/
      ValidatorForm.tsx
      ResultPanel.tsx
      IssueList.tsx
    lib/
      types.ts
      glossary.ts
      validate.ts
      demo.ts
```

**မှတ်ချက်**
- Validation logic ကို `web/src/lib/validate.ts` မှာ pure function အဖြစ် ရေးမယ် (fs/path မလို)
- Markdown ကို တိကျစွာ ခွဲဖို့ repo မှာ ရှိပြီးသား `unified` + `remark-parse` + `remark-gfm` + `unist-util-visit` ကို web app မှာလည်း သုံးမယ် — UI library/DB/state library မလိုပါ
- Glossary default terms ကို `config/glossary.yml` ကနေ TS constant အဖြစ် ကူးထည့်မယ်

**Root ကို ဘာမှ မပြောင်းပါ**၊ လိုအပ်ရင် နောက်ပိုင်း shared package အဖြစ် ပြန်ခွဲနိုင်မယ်။

---

### ၅။ အကောင်အထည်ဖော်မယ့် အစီအစဉ်

1. `web/` မှာ Next.js + TypeScript + Tailwind app ကို scaffold လုပ်ခြင်း
2. `types.ts`, `glossary.ts` — issue types နဲ့ glossary data
3. `validate.ts` — စစ်ဆေးမှု logic ကို pure functions အဖြစ် port လုပ်ခြင်း
4. `app/api/validate/route.ts` — POST `{ source, translation }` → `{ issues, stats }`
5. UI components — input form, result summary, issue list, demo loader, JSON download
6. `npm run build` နဲ့ typecheck/build စစ်ဆေးခြင်း
7. Manual verification — `_demo` နမူနာတွေနဲ့ စမ်းပြီး CLI ရလဒ်နဲ့ ကိုက်ညီမှု စစ်ခြင်း

**Acceptance criteria**
- `_demo/01-good` → 0 errors (CLI နဲ့ တူညီ)
- `_demo/02-bad` → 9 errors (CLI နဲ့ တူညီ)
- Paste ရော Upload ရော အလုပ်လုပ်ခြင်း
- `npm run build` error မရှိခြင်း
- Mobile/desktop နှစ်မျိုးလုံး အဆင်ပြေခြင်း

---

ဒီ plan အတိုင်း ဆက်လုပ်ဖို့ သဘောတူရင် **Plan mode ကနေ ပြောင်းပြီး implement လုပ်ခိုင်းပါ**။ တစ်ခုခု ပြင်ချင်တဲ့အချက် (ဥပမာ checks ထပ်ထည့်ချင်တာ၊ UI အပြင်အဆင်) ရှိရင်လည်း ပြောပါ။

---