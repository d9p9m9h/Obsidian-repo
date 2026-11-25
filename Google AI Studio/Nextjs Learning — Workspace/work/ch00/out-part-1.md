---
chapter: 00
title: App Router
title_my: App Router
source: https://nextjs.org/learn/dashboard-app
type: translation
status: draft
---
[အခန်း 00](https://nextjs.org/learn/dashboard-app)

# App Router (App Router)

Next.js Foundations course မှ ကြိုဆိုပါတယ်! ဒီအခမဲ့ interactive course ထဲမှာ full-stack web application တစ်ခု တည်ဆောက်ရင်း Next.js ရဲ့ အဓိက feature တွေကို လေ့လာရမှာ ဖြစ်ပါတယ်။

## တည်ဆောက်ကြမယ့်အရာ (What we'll be building)

@@IMG_1|alt=desktop နဲ့ mobile version တွေကို ပြသထားတဲ့ dashboard project ရဲ့ screenshot များ။@@

ဒီ course အတွက် အောက်ပါတို့ ပါဝင်တဲ့ ငွေကြေးဆိုင်ရာ dashboard တစ်ခုကို တည်ဆောက်ကြပါမယ်:

- အများကြည့်ရှုနိုင်တဲ့ public home page တစ်ခု။
- login page တစ်ခု။
- authentication နဲ့ ကာကွယ်ထားတဲ့ dashboard page တွေ။
- user တွေအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) တွေကို ထည့်သွင်းတာ၊ ပြင်ဆင်တာနဲ့ ဖျက်တာတွေ လုပ်နိုင်စွမ်းရှိပါတယ်။

dashboard မှာ တွဲဖက်သုံးမယ့် database တစ်ခုလည်း ပါဝင်မှာဖြစ်ပြီး အဲဒါကို [နောက်အခန်းတစ်ခု](https://nextjs.org/learn/dashboard-app/setting-up-your-database) မှာ set up လုပ်ရပါမယ်။

course ပြီးဆုံးတဲ့အခါ full-stack Next.js application တွေကို စတင်တည်ဆောက်ဖို့ မရှိမဖြစ် လိုအပ်တဲ့ ကျွမ်းကျင်မှုတွေကို ရရှိသွားမှာ ဖြစ်ပါတယ်။

## ခြုံငုံသုံးသပ်ချက် (Overview)

ဒီ course မှာ လေ့လာရမယ့် feature တွေရဲ့ ခြုံငုံဖော်ပြချက်ကတော့:

- **Styling**: Next.js မှာ application ကို style ထည့်နိုင်တဲ့ နည်းလမ်းအမျိုးမျိုး။
- **Optimizations**: ပုံတွေ၊ link တွေနဲ့ font တွေကို ဘယ်လို optimize လုပ်မလဲ။
- **Routing**: file-system routing ကို သုံးပြီး nested layout တွေနဲ့ page တွေကို ဘယ်လို ဖန်တီးမလဲ။
- **Data Fetching**: Vercel ပေါ်မှာ Postgres database တစ်ခု ဘယ်လို set up လုပ်မလဲနဲ့ fetch လုပ်တာ၊ streaming လုပ်တာတွေအတွက် အကောင်းဆုံး နည်းလမ်း (best practices) တွေ။
- **Search and Pagination**: URL search params တွေကို သုံးပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လို ထည့်သွင်းတည်ဆောက်မလဲ။
- **Mutating Data:** React Server Actions တွေကို သုံးပြီး data တွေကို ဘယ်လို ပြောင်းလဲပြင်ဆင် (mutate) မလဲ၊ ပြီးတော့ Next.js cache ကို ဘယ်လို revalidate လုပ်မလဲ။
- **Error Handling:** ယေဘုယျ error တွေနဲ့ `404` not found error တွေကို ဘယ်လို ကိုင်တွယ်ဖြေရှင်းမလဲ။
- **Form Validation and Accessibility:** server-side form validation ကို ဘယ်လို လုပ်မလဲနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ပိုကောင်းလာစေဖို့ အကြံပြုချက်တွေ။
- **Authentication**: [`NextAuth.js`](https://next-auth.js.org/) နဲ့ Proxy ကို သုံးပြီး application မှာ authentication ဘယ်လို ထည့်သွင်းမလဲ။
- **Metadata**: metadata ဘယ်လို ထည့်မလဲနဲ့ social sharing အတွက် application ကို ဘယ်လို ပြင်ဆင်မလဲ။

## ကြိုတင်လိုအပ်တဲ့ အသိပညာ (Prerequisite knowledge)

ဒီ course မှာ React နဲ့ JavaScript ကို အခြေခံ နားလည်ထားပြီးသား ဖြစ်မယ်လို့ ယူဆထားပါတယ်။ React ကို အခုမှ စလေ့လာသူ ဖြစ်မယ်ဆိုရင်တော့ components၊ props၊ state နဲ့ hooks တို့လို React ရဲ့ အခြေခံတွေအပြင် Server Components နဲ့ Suspense တို့လို feature အသစ်တွေကို လေ့လာဖို့အတွက် ကျွန်တော်တို့ရဲ့ [React Foundations](https://nextjs.org/learn/react-foundations) course ကို အရင်ဆုံး လေ့လာကြည့်ဖို့ အကြံပြုပါတယ်။

## System လိုအပ်ချက်များ (System requirements)

ဒီ course ကို မစတင်ခင် ကိုယ့် system က အောက်ပါ လိုအပ်ချက်တွေနဲ့ ကိုက်ညီမှုရှိမရှိ သေချာစစ်ဆေးပါ:

- Node.js 20.9 ဒါမှမဟုတ် အဲဒီအထက် version ကို install လုပ်ထားရပါမယ်။ [ဒီမှာ download လုပ်ပါ](https://nodejs.org/en)။
- Operating systems: macOS၊ Windows (WSL အပါအဝင်) ဒါမှမဟုတ် Linux။

ဒါ့အပြင် [GitHub Account](https://github.com/join/) တစ်ခုနဲ့ [Vercel Account](https://vercel.com/signup) တစ်ခုလည်း လိုအပ်ပါလိမ့်မယ်။

<!-- NEW-TERMS
- App Router | KEEP | App Router | Next.js routing architecture နာမည်
- Full-stack | KEEP | full-stack | Front-end နဲ့ back-end နှစ်ခုလုံး ပါဝင်တဲ့ application ပုံစံ
- Dashboard | KEEP | dashboard | အချက်အလက်တွေ စုစည်းပြသတဲ့ interface
- Invoice | MY+EN | ငွေတောင်းခံလွှာ (invoice) | ငွေတောင်းခံလွှာ
- Styling | KEEP | styling | UI ကို အလှဆင်ခြင်း
- Optimization | KEEP | optimization / optimize လုပ် | စွမ်းဆောင်ရည် အကောင်းဆုံးဖြစ်အောင် ပြုပြင်ခြင်း
- Routing | KEEP | routing | Page လမ်းကြောင်းသတ်မှတ်ခြင်း
- File-system routing | KEEP | file-system routing | ဖိုင်ဖွဲ့စည်းပုံအပေါ် အခြေခံတဲ့ routing စနစ်
- Nested layout | KEEP | nested layout | အထပ်လိုက် ထည့်သွင်းထားတဲ့ layout များ
- Postgres | KEEP | Postgres | Database စနစ် နာမည်
- Vercel | KEEP | Vercel | Cloud hosting/deployment platform နာမည်
- Streaming | KEEP | streaming | Data ကို အပိုင်းလိုက် ပေးပို့ပြသခြင်း
- Pagination | MY+EN | စာမျက်နှာခွဲပြသမှု (pagination) | Data များကို စာမျက်နှာအလိုက် ခွဲပြခြင်း
- URL search params | KEEP | URL search params | URL ထဲက query parameter များ
- Mutate | MY+EN | ပြောင်းလဲပြင်ဆင် (mutate) | Data အသစ်ထည့်၊ ပြင်၊ ဖျက်ခြင်း
- Cache | KEEP | cache | Data ယာယီသိမ်းဆည်းမှု
- Revalidate | KEEP | revalidate လုပ် | Cache ထဲက data ကို ပြန်လည်စစ်ဆေး အသစ်ပြုလုပ်ခြင်း
- Error Handling | KEEP | Error Handling | Error များကို ကိုင်တွယ်ဖြေရှင်းခြင်း
- Form Validation | KEEP | form validation | Form အချက်အလက် မှန်မမှန် စစ်ဆေးခြင်း
- Accessibility | MY+EN | အသုံးပြုရလွယ်ကူမှု (accessibility) | လူတိုင်း အလွယ်တကူ အသုံးပြုနိုင်စွမ်း
- NextAuth.js | KEEP | NextAuth.js | Authentication library နာမည်
- Proxy | KEEP | Proxy | Next.js request proxy feature
- Metadata | KEEP | metadata | Page နဲ့ SEO ဆိုင်ရာ အချက်အလက်များ
- Suspense | KEEP | Suspense | React loading state feature
- WSL | KEEP | WSL | Windows Subsystem for Linux
-->