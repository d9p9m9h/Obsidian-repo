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