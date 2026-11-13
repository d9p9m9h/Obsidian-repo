23s ကြာ စဉ်းစားခဲ့သည်

ကောင်းပါတယ်။ A. Local Playwright Testing ကို ရွေးထားတာကြောင့် အရင်ဆုံး Playwright ကို project ထဲ ဘယ်လိုထည့်မယ်ဆိုတာထက်၊ သူက ဘယ်လိုအလုပ်လုပ်သလဲ၊ လက်ရှိ Next.js project နဲ့ ဘယ်လိုချိတ်ဆက်မလဲဆိုတဲ့ Architecture ကို နားလည်အောင် သင်ပါမယ်။

ဒီဟာကို လက်ရှိ Chapter 7 ရဲ့ checkpoint ကို အစားထိုးတာမဟုတ်ဘဲ supplementary testing skill အနေနဲ့ သင်ယူပါမယ်။ Implementation ကိုတော့ သင်ကိုယ်တိုင်ပိုင်ဆိုင်မယ်။ ဒီအဆင့်မှာ files သို့မဟုတ် configuration ကို မပြင်ပါဘူး။

### အဆင့် 1 — Playwright ရဲ့ အဓိကအလုပ်ကို နားလည်ခြင်း

### Why — ဘာကြောင့် Playwright လိုအပ်တာလဲ

Browser ကို လူကိုယ်တိုင်စမ်းတဲ့အခါ—

* Development server စတင်ရတယ်။

* Browser ဖွင့်ရတယ်။

* URL ရိုက်ရတယ်။

* Navigation link တွေ click လုပ်ရတယ်။

* Page content မှန်မမှန် ကြည့်ရတယ်။

* တစ်ခုခု ပျက်နေရင် ကိုယ်တိုင်မှတ်တမ်းတင်ရတယ်။

ဒီအဆင့်တွေကို ထပ်ခါထပ်ခါ လုပ်ရတာ အချိန်ကုန်ပါတယ်။

Playwright က Browser ကို programmatically control လုပ်ပေးပြီး အဲဒီလုပ်ဆောင်ချက်တွေကို automated test အဖြစ် ပြန်လုပ်နိုင်စေပါတယ်။

အရေးကြီးတဲ့ ခွဲခြားချက်

* TypeScript check က code ရဲ့ type correctness ကို စစ်တယ်။

* Production Build က application build ဖြစ်နိုင်မဖြစ်နိုင် စစ်တယ်။

* Playwright E2E Test က user တစ်ယောက်လို Browser ကနေ application ကို အသုံးပြုလို့ရမရ စစ်တယ်။

ဒီသုံးခုက စစ်ဆေးတဲ့အရာ မတူပါဘူး။

### အဆင့် 2 — Local Playwright Testing Architecture

### Why — ဘာကြောင့် Architecture ကို အရင်နားလည်ရမလဲ

Playwright ဟာ Browser ကိုပဲ စမ်းသပ်တာလို့ ထင်ရပေမဲ့ တကယ်တော့ Application တစ်ခုလုံးရဲ့ user flow ကို စမ်းသပ်တာပါ။

ဥပမာ `/dashboard` ကို စမ်းသပ်မယ်ဆိုရင်—

* Browser က page ကို request လုပ်မယ်။

* Next.js က route ကို ကိုင်တွယ်မယ်။

* Server Component က data fetch လုပ်မယ်။

* Database က data ပြန်ပေးမယ်။

* Next.js က UI ကို render လုပ်မယ်။

* Playwright က Browser ထဲမှာ မြင်ရတဲ့ result ကို စစ်မယ်။

### How — အလုပ်လုပ်ပုံ

1\. Playwright Test Runner

Test files တွေကို ဖတ်ပြီး run လုပ်တယ်။

2\. Browser

Chromium / Firefox / WebKit ကို control လုပ်တယ်။

3\. Local Next.js Server

localhost:3000 — Routes, Server Components, UI

4\. PostgreSQL / Neon

Data fetching လိုအပ်တဲ့ route တွေအတွက်သာ

5\. Assertions & Test Results

URL မှန်သလား၊ content ပေါ်သလား၊ interaction အလုပ်လုပ်သလား။

ဒီမှာ အရေးကြီးတဲ့ အချက်နှစ်ချက်ရှိပါတယ်။

ပထမအချက် — Playwright က Next.js ကို အစားမထိုးဘူး။

Playwright က Browser ကို ထိန်းချုပ်ပြီး Next.js application ကို အသုံးပြုသူတစ်ယောက်လို စမ်းသပ်တာပါ။

ဒုတိယအချက် — Playwright က Database ကို အလိုအလျောက် ဖန်တီးပေးတာမဟုတ်ဘူး။

Dashboard လို database data လိုအပ်တဲ့ page ကို စမ်းမယ်ဆိုရင် Next.js server အတွက် database connection ရှိဖို့ လိုပါတယ်။

Next.js official guide ကလည်း Playwright ကို E2E testing အတွက် အသုံးပြုပြီး `webServer` နဲ့ test မစခင် local server ကို အလိုအလျောက် စတင်နိုင်ကြောင်း ဖော်ပြထားပါတယ်။ Next.js +1

### Project Example — သင့် Dashboard

လက်ရှိ remote `master` branch မှာ စစ်ထားတဲ့ code အရ—

| Route                | Data fetching               | စမ်းသပ်မယ့်အရာ                 |
| -------------------- | --------------------------- | ------------------------------ |
| /dashboard           | Revenue, Latest Invoices    | Database data နဲ့ UI rendering |
| /dashboard/customers | Page component ထဲမှာ မတွေ့ရ | Navigation နဲ့ page content    |
| /dashboard/invoices  | Page component ထဲမှာ မတွေ့ရ | Navigation နဲ့ page content    |

ဒါကြောင့် ပထမဆုံး Playwright test ကို `/dashboard/customers` လို database data မခေါ်တဲ့ route ကနေ စတင်တာ ပိုလွယ်ပါတယ်။ Shared layout သို့မဟုတ် authentication က database ကို ထပ်မံလိုအပ်ခြင်း ရှိမရှိတော့ မစစ်ရသေးပါဘူး။

နောက်မှ `/dashboard` ကို စမ်းတဲ့အခါ local database configuration ကို သီးခြားစစ်ပါမယ်။

### Learner Exercise — ကိုယ်တိုင် reasoning လုပ်ကြည့်ပါ

အောက်ပါ scenario ကို စဉ်းစားပါ။

* Playwright Test Runner က အောင်မြင်စွာ စတင်တယ်။

* Browser က `http://localhost:3000/dashboard` ကို ဖွင့်တယ်။

* Next.js က `fetchRevenue()` ကို execute လုပ်တယ်။

* Database connection မရလို့ page က error ဖြစ်သွားတယ်။

ဒီအခြေအနေမှာ Playwright test failure ဟာ Playwright ရဲ့ bug လား၊ Application ရဲ့ dependency ပြဿနာလား။ ဘာကြောင့်လဲ။

ကိုယ့်စကားနဲ့ ရှင်းပြပါ။ ဒီ reasoning ကို နားလည်ပြီးမှ နောက်အဆင့်ဖြစ်တဲ့ `playwright.config.ts`, `webServer`, `baseURL`, `tests/` တို့ရဲ့ တာဝန်တွေကို သင်ပါမယ်။

Official references: [Next.js — Testing with Playwright](https://nextjs.org/docs/app/guides/testing/playwright?utm_source=chatgpt.com) · [Playwright — Installation](https://playwright.dev/docs/intro?utm_source=chatgpt.com) · [Playwright — Web Server](https://playwright.dev/docs/test-webserver?utm_source=chatgpt.com)
