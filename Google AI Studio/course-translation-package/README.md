# Course Translation Pipeline - Part 2 (Scraper + Validator)

Node 20+ / TypeScript. Script တွေက ယုံကြည်စိတ်ချရတဲ့ အလုပ်တွေ (scrape, convert, validate, status tracking) ကို လုပ်ပါတယ်။ AI က ဘာသာပြန်တာကိုပဲ လုပ်ပါမယ် (Part 3)။

## Setup

```bash
npm install
npm run setup:browser          # Playwright Chromium (တစ်ခါပဲ)
```

## Offline demo (browser မလိုပါ)

```bash
npm run convert  -- --course _demo   # 00-raw/*.html -> 01-source/*.md
npm run validate -- --course _demo   # 01-good = ok, 02-bad = error ၉ ခု
npm run status   -- --course _demo
```

## Course အသစ်စတာ

1. `courses/_template` ကို `courses/<slug>` အဖြစ် copy ကူးပါ။
2. `course.yml` မှာ `chapters` (ဒါမှမဟုတ် `discover`), `selectors.content`, `selectors.remove` ကို ပြင်ပါ။
3. Chapter တစ်ခုကို အရင်စမ်းပါ:

```bash
npm run scrape -- --course <slug> --chapter 01-intro --headed
```

`01-source/01-intro.md` ကို ဖွင့်ကြည့်ပြီး code block, tab, folded content တွေ ပြည့်စုံမပြည့်စုံ စစ်ပါ။ မှားရင် `course.yml` ပြင်ပြီး browser မလိုဘဲ `npm run convert` နဲ့ ပြန်ထုတ်လို့ရပါတယ်။
4. အဆင်ပြေမှ chapter အားလုံး run ပါ: `npm run scrape -- --course <slug> --images`

## Commands

| Command | လုပ်ဆောင်ချက် |
| --- | --- |
| `scrape -- --course X` | browser နဲ့ ဖွင့်၊ hidden content expand၊ `00-raw` သိမ်း၊ `01-source` ထုတ် |
| `scrape ... --discover` | chapter link စာရင်း ရှာပြီး print ထုတ် (course.yml ထဲ ကူးထည့်) |
| `scrape ... --chapter ID --force` | chapter တစ်ခုချင်း ပြန်လုပ် |
| `scrape ... --storage-state .auth/state.json` | login ဝင်ပြီးသား session သုံး |
| `scrape ... --images` | ပုံတွေကို `assets/` ထဲ download လုပ်ပြီး link ပြင် |
| `convert -- --course X` | raw HTML ကနေ offline ပြန်ထုတ် |
| `validate -- --course X [--strict]` | `01-source` နဲ့ `02-translated` ကို နှိုင်းယှဉ်စစ် |
| `status -- --course X` | chapter အခြေအနေ စာရင်း |

## Validator စစ်တာတွေ

- **Error**: outer ```markdown fence၊ AI preamble၊ stale source_hash၊ truncation၊ heading အရေအတွက်/level၊ code block (count, language, content)၊ link/image URL၊ table shape၊ Mermaid diagram type၊ Zawgyi၊ Burmese မပါခြင်း
- **Warning**: inline code ကွာခြင်း၊ in-page `#anchor` (heading ပြန်ထားရင် ပျက်နိုင်)၊ list/blockquote/HTML count၊ Burmese ratio နည်းခြင်း၊ extra content
- Code comment တွေကို ဘာသာပြန်ခွင့်ပေးချင်ရင် `validation.codeBlocks: lenient`
- Report တစ်ခုချင်းကို `courses/<slug>/reports/<id>.validation.json` မှာ သိမ်း (Part 3 မှာ Ember review ဒီ report ကို သုံးမယ်)

## Status flow

`pending -> scraped -> converted -> translated -> validated | failed -> reviewed -> approved`

`scrape/convert` က `converted` အထိ၊ `validate` က `validated/failed` ကို ပြောင်းပေးပါတယ်။ `translated`, `reviewed`, `approved` ကို Part 3 နဲ့ လက်နဲ့ သတ်မှတ်ပါ။ Source page ပြောင်းသွားရင် `sourceChanged: true` ပေါ်ပါမယ်။

## ကန့်သတ်ချက်များ

- Playwright scraper ကို sandbox မှာ browser မရလို့ live မစမ်းရသေးပါ။ Convert/validate ကိုပဲ စမ်းထားပါတယ်။ Chapter တစ်ခုနဲ့ အရင်စမ်းပါ။
- Tab panel ကို framework က inactive ဆိုရင် DOM ကထုတ်ထားတဲ့ ပုံစံ (unmount) မျိုးဆို ပါမလာနိုင်ပါ။
- Page ပေါ်မှာ render ပြီးသား Mermaid (SVG) ရဲ့ source ကို ပြန်မယူနိုင်ပါ။ Warning ပေးပါမယ်။
- Mermaid syntax အပြည့်အစုံစစ်ခြင်း (`mmdc`) မပါသေးပါ။ Diagram type နဲ့ အရေအတွက်ပဲ စစ်ပါတယ်။
- Login လိုတဲ့ course ဆိုရင် ကိုယ်ဝင်ခွင့်ရှိတဲ့ အကောင့်နဲ့၊ site ရဲ့ terms ကို လိုက်နာပြီးသာ သုံးပါ။
