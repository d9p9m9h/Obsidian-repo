# Automate The Course Translation Workflow With AI Power

လုပ်စရာများလို့ ၃ ပိုင်းခွဲပေးပါမယ်။ အခုက **Part 1: Architecture၊ Folder Structure၊ Workflow** ပါ။

- Part 2: Scripts (scraper၊ validator၊ automation)
- Part 3: Copilot instructions၊ prompt files၊ AI Studio system instruction၊ style guide

**Architecture စည်းမျဉ်း**

ယုံကြည်စိတ်ချရဖို့ လိုတဲ့အလုပ်တွေ (ကူးယူ၊ ခွဲ၊ စစ်) ကို Script က လုပ်ပါမယ်။ AI က ဘာသာပြန်တာနဲ့ ဆုံးဖြတ်ချက်လိုတာကိုပဲ လုပ်ပါမယ်။ အလွှာ ၄ ခုပါ။

1. **Script layer**: scrape၊ clean၊ split၊ validate၊ status tracking
2. **Translation layer**: AI Studio (Gemini) နဲ့ ဘာသာပြန်တာတစ်ခုတည်း
3. **Assistant layer**: Muse Ember 1.1 (Copilot Chat) နဲ့ chores၊ review report၊ format၊ Mermaid
4. **Human gate**: glossary ဆုံးဖြတ်ချက်နဲ့ နောက်ဆုံး approve

**Workflow (Chapter တစ်ခုချင်းစီ)**

1. **Scrape (Script)**: Playwright နဲ့ render ပြီးသား DOM ကိုယူပါ။ Accordion၊ tab၊ folded code block တွေကို expand လုပ်ပြီး raw HTML snapshot သိမ်းပါ။
2. **Clean (Script)**: Markdown ပြောင်းပြီး frontmatter ထည့်ပါ (source URL၊ scrape date၊ content hash)။
3. **Translate (AI Studio)**: system instruction၊ glossary၊ style guide ပုံသေနဲ့ ပြန်ပါ။ Raw output ကို အရင်သိမ်းပါ။
4. **Validate (Script)**: code block၊ link၊ image၊ heading အရေအတွက် ကိုက်မကိုက်၊ Mermaid syntax၊ Zawgyi/Unicode ကို စစ်ပါ။ မကိုက်ရင် `failed` လို့ မှတ်ပါ။
5. **Review (Ember)**: EN နဲ့ MY ယှဉ်ပြီး **report** ထုတ်ခိုင်းပါ (ကျန်ခဲ့တာ၊ မှားပြန်တာ၊ glossary မကိုက်တာ)။
6. **Polish (Ember + ကိုယ်တိုင်)**: report ထဲက fix တွေ၊ Mermaid label၊ Markdown format ကို ပြင်ပါ။
7. **Approve**: Obsidian ထဲသို့ ထည့်ပြီး publish လုပ်ပါ။

`manifest.json` မှာ chapter တစ်ခုချင်းစီရဲ့ status (scraped → translated → validated → reviewed → approved) ကို မှတ်ထားရင် ရပ်သွားလည်း ရပ်ထားတဲ့နေရာကနေ ပြန်စလို့ရပါတယ်။

**Folder Structure**

```
course-translation/
├─ .github/
│  ├─ copilot-instructions.md
│  ├─ instructions/      # *.instructions.md
│  └─ prompts/           # *.prompt.md
├─ config/
│  ├─ system-instruction.md
│  ├─ style-guide.md
│  ├─ glossary.yml       # global
│  └─ new-terms.md
├─ scripts/
│  ├─ scrape/
│  ├─ validate/
│  └─ automation/
└─ courses/<course-slug>/
   ├─ course.yml         # URL, license
   ├─ glossary.yml       # course-specific (freeze)
   ├─ manifest.json
   ├─ 00-raw/
   ├─ 01-source/
   ├─ 02-translated/
   ├─ 03-reviewed/
   ├─ assets/
   └─ reports/
```

**အကြံပြုချက် ၄ ခု**

1. **AI Studio automation**: Browser UI automation က အလွယ်ဆုံးမဟုတ်ပါဘူး။ UI ပြောင်းရင် ပျက်နိုင်ပြီး login/captcha ပြဿနာရှိနိုင်ပါတယ်။ Terms ကန့်သတ်ချက်ကိုလည်း စစ်သင့်ပါတယ်။ ဦးစားပေးအစီအစဉ်က:
   - (က) AI Studio က ယူတဲ့ API key နဲ့ script ကနေ ခေါ်ပါ။ Free quota လုံလောက်ရင် ဒါအကောင်းဆုံးပါ။
   - (ခ) Playwright ကို login ဝင်ပြီးသား browser နဲ့ ချိတ်ပြီး chapter တစ်ခုချင်း run ပါ။
   - (ဂ) အလုံးစုံ auto ကို နောက်ဆုံးမှ စဉ်းစားပါ။
2. **Ember ကို report ထုတ်ခိုင်းပါ**: ဘာသာပြန်ပြီးသားစာကို တိတ်တိတ်ပြင်သွားနိုင်လို့ report/patch ပဲ ထုတ်ခိုင်းပြီး ကိုယ်တိုင်ကြည့်မှ apply လုပ်ပါ။ Free rate limit ရှိလို့ chapter ကြီးတွေကို အပိုင်းခွဲပေးပါ။
3. **License စစ်ပါ**: Public ဝေမယ်ဆိုရင် ဘာသာပြန်ခွင့်၊ attribution၊ source link ကို `course.yml` မှာ မှတ်ထားပါ။ Paid/proprietary course ဆိုရင် ခွင့်ပြုချက် လိုနိုင်ပါတယ်။
4. **Next.js course ကို template လုပ်ပါ**: အဲဒီအတွက် ဆောက်ထားပြီးသား system instruction၊ glossary၊ register/style sample တွေကို `config/` template အဖြစ် ပြောင်းသုံးပါ။ Glossary ကို course တစ်ခုချင်း freeze လုပ်ပြီး term အသစ်တွေကို `new-terms.md` မှာ စုထားရင် နောက် course တွေမှာ ပြန်သုံးလို့ရပါတယ်။

နောက်တစ်ပိုင်းကို Part 2 (scraper + validator) က စမလား။ ဒါက pipeline ရဲ့ အခြေခံဖြစ်ပြီး ကျန်အပိုင်းတွေက အဲဒါပေါ်မှာ မူတည်နေလို့ ဒီအစီအစဉ်ကို အကြံပြုပါတယ်။

---
Part 2 ကို `course-translation-part2.zip` အဖြစ် ပြီးအောင်လုပ်ထားပါတယ်။ Scraper ကိုတော့ browser မရလို့ တကယ် run မကြည့်ရသေးပါဘူး။

**ထည့်ထားတာတွေ**

- `scrape`: Playwright နဲ့ page ကို render လုပ်ပြီး scroll၊ accordion/tab ကို expand လုပ်ကာ `00-raw` ထဲ HTML သိမ်းပြီး `01-source/*.md` ထုတ်ပေးပါတယ်။ ဒါကြောင့် AI tool တွေမမြင်နိုင်တဲ့ hidden content ကိုပါ ရပါတယ်။
- `convert`: raw HTML ကနေ browser မလိုဘဲ ပြန်ထုတ်ပေးပါတယ်။ `course.yml` selector ပြင်ရင် ဒါနဲ့ပဲ ပြန်ထုတ်လို့ရပါတယ်။
- `validate`: English source နဲ့ Burmese translation ကို structure နှိုင်းယှဉ်စစ်ပါတယ်။
- `status`: chapter တစ်ခုချင်းစီရဲ့ အခြေအနေကို ကြည့်ပါတယ်။

**Validator က ဘာတွေစစ်လဲ**

- code block (အရေအတွက်၊ language၊ content)၊ link၊ image URL၊ table shape၊ heading level
- ဘာသာပြန်ထွက်လာတာ ဖြတ်ပြတ်သွားတာ (truncation)
- AI preamble နဲ့ outer ` ```markdown ` fence
- Zawgyi အသုံးပြုထားခြင်း နဲ့ Burmese မပါတဲ့ စာတိုက်ရိုက်ကျန်ခဲ့ခြင်း
- Source page ပြောင်းသွားလို့ translation ဟောင်းဖြစ်နေခြင်း (`stale source_hash`)

**စမ်းထားတာ**

- Clean unzip ကနေ `npm ci`၊ typecheck နဲ့ offline demo ကို run ကြည့်ပါတယ်။ `_demo` ထဲမှာ `01-good` က pass ဖြစ်ပြီး `02-bad` က error ၉ ခု ပြပါတယ်။
- Zawgyi၊ untranslated၊ wrapped fence နဲ့ lenient code mode ကို edge case အနေနဲ့ စမ်းထားပါတယ်။
- `scrape.ts` ရဲ့ browser အပိုင်း (scroll၊ expand၊ discover) ကိုတော့ ဒီ sandbox မှာ Chromium မရလို့ live မစမ်းရသေးပါ။ ဖိုင်ထဲ ပါပေမယ့် အရင်ဆုံး chapter တစ်ခုတည်းနဲ့ စမ်းပါ။

```bash
npm install && npm run setup:browser
npm run scrape -- --course <slug> --chapter 01-intro --headed
```

`01-source/01-intro.md` ကို ဖွင့်ကြည့်ပြီး code block၊ tab၊ folded content ပြည့်စုံမပြည့်စုံ စစ်ပါ။ မပြည့်စုံရင် `course.yml` ရဲ့ `selectors` ကိုပြင်ပြီး `npm run convert` နဲ့ ပြန်ထုတ်ပါ။ တခြား ကန့်သတ်ချက်တွေ (rendered Mermaid SVG source မယူနိုင်ခြင်း၊ `mmdc` syntax စစ်ခြင်း မပါသေးခြင်း) ကို README မှာ ရေးထားပါတယ်။

Part 3 မှာ Copilot instructions၊ prompt files (`/review-chapter` စတာတွေ)၊ AI Studio system instruction နဲ့ style guide ပါမယ်။ Part 3 စမယ့်အခါ scrape စမ်းတဲ့ရလဒ်ကို သိရရင် selector တွေကိုပါ ညှိပေးနိုင်ပါတယ်။

Files: course-translation-part2.zip, validate.ts, scrape.ts, README.md

---
Part 2 ကို ဖိုင်အားလုံးဖတ်ပြီး scratch ထဲမှာ run စစ်ပြီးပါပြီ။ တကယ်အလုပ်လုပ်ပါတယ်၊ ဒါပေမဲ့ pipeline မပြည့်စုံသေးတဲ့ နေရာ ၄ ခု တွေ့ပါတယ်။

**စစ်ထားတာ**

- zip ထဲက ၃၄ ဖိုင်လုံးကို ဖတ်ပြီး `npm ci` နဲ့ `typecheck` pass ဖြစ်ပါတယ်။
- `_demo` run ကြည့်တော့ 01-good က ok (warning ၁ ခု) ဖြစ်ပြီး 02-bad က error ၉ ခု ပြပါတယ်။ အရင် chat ပြောခဲ့တဲ့ ရလဒ်နဲ့ ထပ်တူပါပဲ။
- Convert ပိုင်းက ကောင်းပါတယ်။ Shiki code block၊ tab label၊ `<details>`၊ lazy image၊ next/image URL၊ Mermaid၊ iframe ကို ကိုင်တွယ်ထားပါတယ်။
- Playwright scraper ကိုတော့ ဒီမှာ Chromium မရလို့ run မစမ်းရဘူး၊ ကုဒ်ဖတ်ပဲ စစ်ထားတာပါ။ ဒါကြောင့် chapter တစ်ခုနဲ့ `--headed` စမ်းဖို့ လိုသေးတယ်။

**တွေ့တဲ့ gap ၄ ခု**

1. **Finalize step မရှိဘူး။** Validator က translation frontmatter ထဲက `source_hash` နဲ့ stale စစ်ပါတယ်။ AI Studio output မှာ frontmatter မပါပါဘူး၊ ထည့်ပေးမယ့် script လည်း မရှိလို့ stale check က အခုချိန်မှာ အလုပ်မလုပ်ဘူး။
2. **Status ပြောင်းမယ့် command မရှိဘူး။** `translated → reviewed → approved` ကို လက်နဲ့ပဲ ပြင်ရမယ်၊ `03-reviewed/` ကိုလည်း script တစ်ခုမှ မသုံးဘူး။
3. **Tab content ပျောက်နိုင်တယ်။** Framework က inactive tab panel ကို DOM ကနေ ဖယ်ထားရင် (npm/pnpm tab လို) ပါမလာဘူး။ Fix က tab တစ်ခုချင်း click ပြီး panel HTML ကို ချက်ချင်းသိမ်းတာပါ။
4. **Obsidian export မရှိဘူး။** Approve ပြီးတဲ့ chapter ကို vault ထဲ ထည့်မယ့်အဆင့်ကို script မရေးရသေးဘူး။ ပုံတွေက `../assets/` relative path သုံးထားလို့ vault ထဲမှာ path ညှိပေးရမယ်။

**Part 3 မစခင် ဆုံးဖြတ်ရမယ့်ဟာ**

Validator default က `codeBlocks: exact` ဆိုတော့ code comment တွေကို မဘာသာပြန်ရဘူး။ Comment ပါ ဘာသာပြန်ချင်ရင် `lenient` ပြောင်းရမယ်။ System instruction ရေးတဲ့အခါ ဒီစည်းမျဉ်းနဲ့ ကိုက်ရမှာမို့ ဘယ်ဟာယူမလဲ ပြောပေးပါ။

**အချိန်ကန့်သတ်ချက်**

Ember free က ၁၅ ရက်နေ့အထိဆိုရင် ဒီနေ့ ၁၁ ရက်ဆိုတော့ ၄ ရက်ပဲ ကျန်ပါတော့မယ်။ ဒါကြောင့် Part 3 ရဲ့ Copilot instructions နဲ့ prompt files တွေကို model တစ်ခုတည်းနဲ့ မချည်နှောင်ဘဲ ရေးပါမယ်။

**အဆိုပြုတဲ့ အစီအစဉ်**

1. Part 2.5: gap ၄ ခုကို ဖာမယ် (`finalize`၊ `mark`၊ tab fix၊ Obsidian export)
2. Part 3: Copilot instructions၊ `/review-chapter` စတဲ့ prompt files၊ AI Studio system instruction၊ style guide၊ glossary template
3. ရွေးချယ်စရာ: Gemini API key နဲ့ translate script (browser automation ထက် ပိုယုံကြည်ရတယ်)

Next.js course အတွက် ဆောက်ထားပြီးသား system instruction၊ glossary၊ style sample တွေကို ပို့ပေးနိုင်မလား။ Part 3 ကို အဲဒါကို အခြေခံပြီး ရေးရင် ရလဒ် အများကြီး ပိုကောင်းပါလိမ့်မယ်။ မပို့ခင်ထိ Part 2.5 ကို အရင်စလုပ်ထားမလား၊ ဒါမှမဟုတ် အစီအစဉ် ပြောင်းချင်ရင် ပြောပါ။

---
