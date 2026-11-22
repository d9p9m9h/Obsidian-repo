Worked for 50s

ကျွန်တော့်အကြံပြုချက်က Google AI Studio Playground ကို သာမန် Chatbot အဖြစ်မဟုတ်ဘဲ Next.js Learning Workspace အဖြစ် တည်ဆောက်ဖို့ပါ။

အဓိကအားဖြင့် အောက်ပါအပိုင်း ၅ ခု ပြင်ဆင်ထားသင့်ပါတယ်။

### 1\. Learning Workspace Architecture

Google AI Studio Playground

### Gemini 4 Hydrogen

Thinking: Extra High (XHIGH)

System Instructions

Teaching behavior, rules, learning method

Project Context

Files, source code, versions, progress

Course Resources

Official course and documentation

Playground Tools

Search, URL, execution, functions

Learning Workflow

Understand → Implement → Test → Debug → Review

ဒီ Architecture မှာ အရေးကြီးဆုံးက တစ်ခုနဲ့တစ်ခု တာဝန်ခွဲထားခြင်းပါ။

* System Instructions က AI ဘယ်လိုသင်ပေးရမလဲ သတ်မှတ်မယ်။

* Project Context က ကိုယ့် Project အခြေအနေကို ပြောပြမယ်။

* Course Resources က ဘာတွေကို သင်ယူရမလဲ သတ်မှတ်မယ်။

* Tools တွေက လိုအပ်တဲ့အချိန်မှာ ပြင်ပအချက်အလက်နဲ့ စစ်ဆေးမှုတွေ လုပ်ပေးမယ်။

### 2\. Project Context Files ပြင်ဆင်ခြင်း

အစပိုင်းမှာ Files အများကြီး Upload လုပ်ဖို့ မလိုပါဘူး။ အရေးကြီးတဲ့ Context တစ်ခုနဲ့ လိုအပ်တဲ့ Source Files တွေကိုသာ ရွေးချယ်ဖို့ အကြံပြုပါတယ်။

ကျွန်တော် အောက်ပါအတိုင်း ပြင်ဆင်မယ်။

| File                 | ပါဝင်သင့်သောအချက်များ                                            |
| -------------------- | ---------------------------------------------------------------- |
| AI_STUDIO_CONTEXT.md | Course, Project, Environment, Learning Objective, Current Status |
| package.json         | Dependencies နဲ့ Version များ                                    |
| pnpm-lock.yaml       | လိုအပ်လျှင် dependency version အတိအကျ စစ်ဆေးရန်                  |
| next.config.ts       | Next.js Configuration                                            |
| tsconfig.json        | TypeScript Configuration                                         |
| REPO_STRUCTURE.txt   | Project Folder Structure                                         |

ထို့အပြင် လက်ရှိသင်ယူနေတဲ့ Chapter အလိုက် သက်ဆိုင်ရာ Source Files တွေကို ထပ် Upload လုပ်နိုင်ပါတယ်။

ဥပမာ -

```text
app/
├── layout.tsx
├── page.tsx
├── dashboard/
│   ├── layout.tsx
│   └── page.tsx
components/
├── ui/
└── ...
```

အရေးကြီးတဲ့အချက်

`.env`, API Keys, Database Credentials စတဲ့ Secrets တွေကို မ Upload လုပ်ပါနဲ့။ `node_modules`, `.next`, `.git` တို့ကိုလည်း Upload လုပ်ဖို့ မလိုပါဘူး။

Project Files တွေ Upload လုပ်ထားတာက Local Project နဲ့ Live Sync ဖြစ်နေတယ်လို့ မဆိုလိုပါဘူး။ Source Code ပြောင်းလဲသွားရင် သက်ဆိုင်ရာ File အသစ်ကို ပြန် Upload လုပ်ပေးဖို့ လိုပါတယ်။

### လက်ရှိ Project Environment

သင့်ရဲ့ `nextjs-dashboard-learning` ကိုပဲ ဆက်အသုံးပြုမယ်ဆိုရင် သိထားပြီးသား Environment အချက်အလက်တွေကို Context ထဲ ထည့်သင့်ပါတယ်။

* OS: Windows

* Node.js: `v26.13.0`

* Package Manager: `pnpm 12.16.1`

* E2E Testing: `@playwright/test`

* Playwright Stage 1: Smoke Test အောင်မြင်ပြီး

* Next.js `allowedDevOrigins` Warning: ပြင်ဆင်ပြီး

ဒီအချက်တွေကြောင့် AI က Project ကို အသစ်စတင်တည်ဆောက်ဖို့ မလိုတော့ဘဲ ရှိပြီးသားအခြေအနေကနေ ဆက်လက်ကူညီနိုင်ပါလိမ့်မယ်။

### 3\. Playground Tools Configuration

Tools အားလုံးကို Enable လုပ်ထားခြင်းထက် သင်ယူမှုမှာ ဘယ်လိုအသုံးဝင်မလဲဆိုတာကို အခြေခံပြီး ရွေးချယ်ဖို့ အကြံပြုပါတယ်။

| Playground Feature | အကြံပြုချက် | အသုံးပြုပုံ                                                            |
| ------------------ | ----------- | ---------------------------------------------------------------------- |
| Google Search      |             | လက်ရှိ Next.js Documentation, API changes, Error research              |
| URL Context        |             | Course Chapter နဲ့ Official Documentation ဖတ်ရှုရန်                    |
| Code Execution     |             | JavaScript logic, calculations, isolated code experiments              |
| Function Calling   |             | ကိုယ်ပိုင် functions တွေနဲ့ external actions ချိတ်ဆက်ရန်               |
| Structured Output  |             | Learning Progress, Chapter Summary စတာတွေကို structured format ထုတ်ရန် |

သတိထားရမယ့် အချက် ၃ ခုရှိပါတယ်။

* Code Execution က Local VS Code Terminal မဟုတ်ပါဘူး။ သင့်ရဲ့ laptop ထဲက `node_modules` ကို တိုက်ရိုက်အသုံးပြုပြီး Next.js Server သို့မဟုတ် Playwright Test တွေကို Run ပေးနိုင်တယ်လို့ မယူဆသင့်ပါဘူး။ Local မှာ Run ပြီး ရလာတဲ့ Output ကို AI ဆီ ပြန်ပေးရပါမယ်။

* Function Calling က GitHub၊ Local Files တွေကို အလိုအလျောက် Access ရတာ မဟုတ်ပါဘူး။ အမှန်တကယ် လုပ်ဆောင်မယ့် Function နဲ့ Execution Handler တွေ ရှိဖို့လိုပါတယ်။

* Structured Output ကို ပုံမှန်သင်ခန်းစာရှင်းပြရာမှာ မလိုအပ်ပါဘူး။ JSON ပုံစံနဲ့သာ ထုတ်ပေးစေနိုင်တာကြောင့် Chapter Progress စာရင်းသွင်းတဲ့အချိန်မျိုးမှာ အသုံးပြုတာ ပိုသင့်တော်ပါတယ်။

Google ရဲ့ Developer Documentation မှာလည်း ဒီ Tools တွေကို သီးခြားစီ ဖွင့်အသုံးပြုနိုင်တဲ့ capabilities အဖြစ် ဖော်ပြထားပါတယ်။ Google AI +1

### 4\. System Instructions တည်ဆောက်ခြင်း

ဒီအပိုင်းက အရေးအကြီးဆုံးပါ။

AI ကို Code Generator အဖြစ်မဟုတ်ဘဲ Senior Next.js Mentor + Technical Teacher + Implementation Guide + Debugging Partner အဖြစ် သတ်မှတ်ထားသင့်ပါတယ်။

ကျွန်တော် အောက်ပါ Learning Rules တွေကို မဖြစ်မနေ ထည့်သွင်းဖို့ အကြံပြုပါတယ်။

A. Teaching Method

* မြန်မာဘာသာဖြင့် သဘာဝကျကျ ရှင်းပြရန်။

* English Technical Terms များကို မူရင်းအတိုင်းထားရန်။

* Syntax ထက် Concept, Architecture, Data Flow နဲ့ Reasoning ကို ဦးစားပေးရန်။

* ရှည်လျားတဲ့ Code တွေ တစ်ခါတည်းမပေးဘဲ အဆင့်လိုက်သင်ပေးရန်။

B. Learning Workflow

အဆင့်တိုင်းကို -

* Goal

* Why

* Concept

* Implementation

* Action

ပုံစံနဲ့ သွားစေချင်ပါတယ်။

C. Learning by Doing

* အဖြေအားလုံး ချက်ချင်းမပေးရန်။

* User ရဲ့ ကြိုးစားမှုကို အရင်ကြည့်ရန်။

* လိုအပ်လျှင် Hint ပေးရန်။

* User ကိုယ်တိုင် Code ရေးပြီး စမ်းသပ်နိုင်အောင် လမ်းညွှန်ရန်။

D. Code Quality & Verification

* Project ရဲ့ လက်ရှိ Dependency Version ကို စစ်ဆေးရန်။

* မရှိတဲ့ File၊ Function၊ API တွေကို မခန့်မှန်းရန်။

* Code ပြောင်းလဲမှုတိုင်းမှာ File Path နဲ့ ရှင်းလင်းချက်ပေးရန်။

* Local Test မလုပ်ရသေးရင် အောင်မြင်တယ်လို့ မပြောရန်။

* Error ရှိရင် Root Cause ကို ရှာဖွေရန်။

E. Course Fidelity

* Official Course ရဲ့ သင်ကြားမှုအစီအစဉ်ကို လိုက်နာရန်။

* Course ထဲက Implementation နဲ့ ကိုယ်ပိုင်အကြံပြုချက်တွေကို ခွဲခြားပြရန်။

* Course မှာ မသင်ရသေးတဲ့ Advanced Concepts တွေကို မလိုအပ်ဘဲ ကြိုမသင်ရန်။

### 5\. Course Resources နှင့် Learning Workflow

သင်ယူမယ့် Course က Next.js App Router Course ဖြစ်တယ်လို့ နားလည်ထားပါတယ်။

![Nextjs Dashboard | Tailwind Resources](https://images.openai.com/static-rsc-4/bQ6RDs2US0fuTwjWuUChqtL_zcym9bFdGGXteXAXVh5DN1SNTncC3a5sAfOgvE1xADIYgMWDUUJDIO2igC6ML057-G0C-ZFMjb3ke15l6gbsQBjxjFvMgvtQcpCsf9jXpLRgQXAyGy9QHkqVXuawyJV_6QdFqN1QhULcjCCKoBqQYyJFwDy73tuGa0mGXNUS?purpose=fullsize)

Official Course

[Next.js Learn – App Router](https://nextjs.org/learn/dashboard-app?utm_source=chatgpt.com)

Full-stack financial dashboard တစ်ခု တည်ဆောက်ရင်း သင်ယူရမယ့် Course

Course ရဲ့ အဓိကသင်ခန်းစာတွေကတော့ -

| Learning Area       | သင်ယူရမယ့်အကြောင်းအရာ              |
| ------------------- | ---------------------------------- |
| Styling             | CSS, Tailwind CSS                  |
| Optimizations       | Images, Fonts, Links               |
| Routing             | Pages, Layouts, Nested Routes      |
| Data Fetching       | PostgreSQL, Streaming              |
| Search & Pagination | URL Search Params                  |
| Mutations           | Server Actions, Cache Revalidation |
| Error Handling      | Error Boundaries, 404              |
| Forms               | Validation, Accessibility          |
| Authentication      | NextAuth.js, Proxy                 |
| Metadata            | SEO, Social Sharing                |

Next.js

သင်ယူတဲ့အခါ Chapter တစ်ခုချင်းစီကို အောက်ပါအတိုင်း လည်ပတ်သင့်ပါတယ်။

* Read & Understand

    Official Course ရဲ့ Chapter ကို ဖတ်ရှုပြီး Concept နဲ့ Architecture ကို နားလည်အောင် လုပ်မယ်။

* Guided Implementation

    AI ရဲ့ လမ်းညွှန်မှုနဲ့ ကိုယ်တိုင် Code ရေးမယ်။

* Local Execution

    VS Code မှာ Run ပြီး Browser နဲ့ စမ်းသပ်မယ်။

* Debugging & Review

    Error တွေကို AI နဲ့အတူ Root Cause ရှာမယ်။

* Knowledge Verification

    ကိုယ်တိုင် Concept ကို နားလည်သလား ပြန်လည်စစ်ဆေးမယ်။

* Progress Update

    ပြီးဆုံးသွားတဲ့ Chapter နဲ့ လက်ရှိ Project State ကို Context ထဲ Update လုပ်မယ်။

### 6\. Gemini 4 Hydrogen – Extra High

![ScrapeGraphAI](https://images.openai.com/static-rsc-4/PLcs4aSUM6qUprXFgbUF1xpDcvMNWBN8y-uSPQAvMZskI8nlFVRSQhr7lwcgIF6lO2TvQj8kpphCiH9QRyLOP-nSx9yd6NxjZBS8LcAdPU_TrVxwobjxDWda2zU8j2RrCVt7UWoKJ5P8NOycwfNVjJE4Pe1eoz56xicJkaUSMeFJxbuxADqD5InnDYm1Dano?purpose=fullsize)

Gemini 4 Hydrogen

XHIGH Supported

Officially introduced November 12, 2026

သင်ရွေးချယ်ထားတဲ့ Model နဲ့ Thinking Level က ဒီလုပ်ငန်းအတွက် သင့်တော်ပါတယ်။

Google ရဲ့ Model Documentation အရ Gemini 4 Hydrogen မှာ -

* `LOW`

* `MEDIUM`

* `HIGH`

* `XHIGH`

Thinking Levels တွေကို ပံ့ပိုးထားပြီး `XHIGH` ကို Deep Reasoning နဲ့ Complex Multi-file Software Engineering အတွက် အကြံပြုထားပါတယ်။ Unified Context Window ကလည်း 1M tokens အထိ ရှိပါတယ်။ Google Cloud Documentation +1

ဒါပေမဲ့ 1M Context ရှိတယ်ဆိုပြီး Project တစ်ခုလုံးကို Upload လုပ်ဖို့ မလိုပါဘူး။ လက်ရှိ Chapter အတွက် လိုအပ်တဲ့ Context ကိုသာ ပေးတာ ပိုကောင်းပါတယ်။

### 7\. ကျွန်တော် အကြံပြုတဲ့ Final Preparation Checklist

Preparation Progress

### 5/9

Official Next.js Course URL သတ်မှတ်ရန်

Project Context File ပြင်ဆင်ရန်

လက်ရှိ Project Source Files ရွေးချယ်ရန်

System Instructions ရေးသားရန်

Google Search နှင့် URL Context Enable လုပ်ရန်

Code Execution Enable လုပ်ရန်

Function Calling နှင့် Structured Output ကို လိုအပ်မှသာ အသုံးပြုရန်

Gemini 4 Hydrogen + XHIGH ရွေးချယ်ရန်

First Chapter အတွက် Learning Workflow စမ်းသပ်ရန်

### နောက်ဆုံး အကြံပြုချက်

ကျွန်တော်တို့အနေနဲ့ အခုချက်ချင်း System Instructions ကို အရှည်ကြီးရေးဖို့ထက် Preparation ကို အောက်ပါအစဉ်အတိုင်း သွားသင့်ပါတယ်။

ပထမဆုံး `AI_STUDIO_CONTEXT.md` ကို တည်ဆောက်မယ်။ အဲဒီထဲမှာ Course, Existing Project, Environment နဲ့ Learning Objectives တွေကို စုစည်းထားမယ်။

ပြီးရင် အဲဒီ Context ကို အခြေခံပြီး System Instructions ကို ရေးမယ်။ ဒါဆို System Instructions နဲ့ Project Knowledge တွေ ထပ်နေခြင်းကိုလည်း ရှောင်နိုင်ပါတယ်။

ကျွန်တော် အကြံပြုချင်တဲ့ နောက်တစ်ဆင့်က `AI_STUDIO_CONTEXT.md` နဲ့ Ready-to-paste System Instructions နှစ်ခုကို သင့်ရဲ့ လက်ရှိ Next.js Project နဲ့ ကိုက်ညီအောင် အတူတည်ဆောက်ခြင်းပါ။
