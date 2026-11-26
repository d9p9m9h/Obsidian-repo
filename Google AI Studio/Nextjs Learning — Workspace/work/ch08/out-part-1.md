---
chapter: 08
title: Static and Dynamic Rendering
title_my: Static နဲ့ Dynamic Rendering
source: https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering
type: translation
status: draft
---
[အခန်း 08](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering)

# Static နဲ့ Dynamic Rendering (Static and Dynamic Rendering)

အရင်အခန်းမှာ Dashboard Overview page အတွက် data တွေကို fetch လုပ်ခဲ့ပါတယ်။ ဒါပေမယ့် လက်ရှိ setup ရဲ့ ကန့်သတ်ချက် နှစ်ခုကို အကျဉ်းချုပ် ဆွေးနွေးခဲ့ကြပါတယ်:

1. Data request တွေက မရည်ရွယ်ဘဲ waterfall တစ်ခုကို ဖန်တီးနေပါတယ်။
2. Dashboard က static ဖြစ်နေတာကြောင့် ဘယ် data update မှ application ပေါ်မှာ ပေါ်လာမှာ မဟုတ်ပါဘူး။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Static rendering ဆိုတာ ဘာလဲနဲ့ application ရဲ့ စွမ်းဆောင်ရည် (performance) ကို ဘယ်လို တိုးတက်စေနိုင်သလဲ။

Dynamic rendering ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးသင့်သလဲ။

Dashboard ကို dynamic ဖြစ်အောင် ပြုလုပ်တဲ့ နည်းလမ်းအမျိုးမျိုး။

နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ပြီး ဘာဖြစ်မလဲ ကြည့်ကြည့်ပါ။

### Static Rendering ဆိုတာ ဘာလဲ? (What is Static Rendering?)

Static rendering မှာဆိုရင် data fetching နဲ့ rendering တွေက build time (deploy လုပ်တဲ့အချိန်) ဒါမှမဟုတ် [data ကို revalidate လုပ်တဲ့အချိန်](https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#revalidating-data) မှာ server ပေါ်မှာ လုပ်ဆောင်ပါတယ်။

User တစ်ယောက်က application ဆီ ဝင်ရောက်ကြည့်ရှုတိုင်း cache လုပ်ထားတဲ့ ရလဒ်ကို ထုတ်ပေးပါတယ်။ Static rendering မှာ အကျိုးကျေးဇူးအချို့ ရှိပါတယ်:

- **ပိုမြန်တဲ့ Website များ** - ကြိုတင် prerender လုပ်ထားတဲ့ content ကို [Vercel](https://vercel.com/) လို platform တွေပေါ်မှာ deploy လုပ်တဲ့အခါ cache လုပ်ပြီး ကမ္ဘာအနှံ့ ဖြန့်ဝေထားနိုင်ပါတယ်။ ဒါကြောင့် ကမ္ဘာတစ်ဝှမ်းက user တွေအနေနဲ့ website ရဲ့ content ကို ပိုမြန်မြန်ဆန်ဆန်နဲ့ စိတ်ချယုံကြည်စွာ ဝင်ရောက်ကြည့်ရှုနိုင်စေပါတယ်။
- **Server ဝန်အား လျော့နည်းခြင်း** - Content ကို cache လုပ်ထားပြီးသားဖြစ်တာကြောင့် server အနေနဲ့ user request တစ်ခုချင်းစီအတွက် content ကို dynamic အနေနဲ့ ထုတ်ပေးနေစရာ မလိုပါဘူး။ ဒါက compute ကုန်ကျစရိတ်တွေကို လျှော့ချပေးနိုင်ပါတယ်။
- **SEO** - Page စတင် load လုပ်တဲ့အချိန်မှာကတည်းက content က အသင့်ရှိနေပြီးသားဖြစ်တာကြောင့် search engine crawler တွေအနေနဲ့ prerender လုပ်ထားတဲ့ content ကို index လုပ်ဖို့ ပိုလွယ်ကူပါတယ်။ ဒါက search engine ranking တွေ ပိုတက်လာစေနိုင်ပါတယ်။

Static rendering က static blog post ဒါမှမဟုတ် product page လိုမျိုး **data မပါတဲ့** UI ဒါမှမဟုတ် **user တွေအားလုံး မျှဝေသုံးစွဲတဲ့ data ပါတဲ့** UI တွေအတွက် အသုံးဝင်ပါတယ်။ ပုံမှန် update လုပ်နေတဲ့ တစ်ဦးချင်းစီအတွက် သီးသန့်ဖြစ်တဲ့ (personalized) data တွေပါတဲ့ dashboard တစ်ခုအတွက်တော့ အဆင်ပြေတဲ့ ရွေးချယ်မှု ဖြစ်ချင်မှ ဖြစ်ပါလိမ့်မယ်။

Static rendering ရဲ့ ဆန့်ကျင်ဘက်ကတော့ dynamic rendering ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Dashboard app တစ်ခုအတွက် static rendering က ဘာကြောင့် သင့်တော်မှု မရှိနိုင်တာလဲ?

A

Website ကို ပိုနှေးစေလို့

B

Server load ပိုများလာမှာမို့

C

Application မှာ နောက်ဆုံး data အပြောင်းအလဲတွေ ပေါ်လာမှာ မဟုတ်လို့

D

Content Delivery Network တစ်ခု လိုအပ်လို့

## Dynamic Rendering ဆိုတာ ဘာလဲ? (What is Dynamic Rendering?)

Dynamic rendering မှာဆိုရင် user တစ်ဦးချင်းစီအတွက် content ကို **request time** (user က page ကို ဝင်ကြည့်တဲ့အချိန်) မှာ server ပေါ်မှာ render လုပ်ပေးပါတယ်။ Dynamic rendering မှာ အကျိုးကျေးဇူးအချို့ ရှိပါတယ်:

- **Real-Time Data** - Dynamic rendering က application မှာ real-time data ဒါမှမဟုတ် မကြာခဏ update ဖြစ်နေတဲ့ data တွေကို ပြသနိုင်စေပါတယ်။ Data မကြာခဏ ပြောင်းလဲတတ်တဲ့ application တွေအတွက် အသင့်တော်ဆုံးပါပဲ။
- **User တစ်ဦးချင်းစီအလိုက် Content** - Dashboard တွေ ဒါမှမဟုတ် user profile တွေလိုမျိုး တစ်ဦးချင်းစီနဲ့ သက်ဆိုင်တဲ့ personalized content တွေကို ထုတ်ပေးဖို့နဲ့ user interaction ပေါ်မူတည်ပြီး data ကို update လုပ်ဖို့ ပိုလွယ်ကူပါတယ်။
- **Request Time ဆိုင်ရာ အချက်အလက်များ** - Dynamic rendering က cookie တွေ ဒါမှမဟုတ် URL search parameters တွေလိုမျိုး request time ရောက်မှသာ သိနိုင်တဲ့ အချက်အလက်တွေကို ရယူအသုံးပြုနိုင်စေပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ဘယ်လို အချက်အလက်မျိုးကို ပုံမှန်အားဖြင့် request time ရောက်မှသာ သိနိုင်တာလဲ?

A

Database schema

B

URL Path

C

Cookie တွေနဲ့ URL search params

## နှေးကွေးတဲ့ Data Fetch ကို Simulate လုပ်ကြည့်ခြင်း (Simulating a Slow Data Fetch)

ကျွန်တော်တို့ တည်ဆောက်နေတဲ့ dashboard application က dynamic ဖြစ်ပါတယ်။

ဒါပေမယ့် အရင်အခန်းမှာ ပြောခဲ့တဲ့ ပြဿနာတစ်ခုတော့ ကျန်နေပါသေးတယ်။ Data request တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေရင် ဘာဖြစ်မလဲ?

နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ကြည့်ကြရအောင်။ `app/lib/data.ts` ထဲက `fetchRevenue()` အထဲမှာ ရှိတဲ့ `console.log` နဲ့ `setTimeout` ကို uncomment လုပ်ပေးပါ:

/app/lib/data.ts

@@CODE_1@@

အခု tab အသစ်တစ်ခုမှာ [http://localhost:3000/dashboard/](http://localhost:3000/dashboard/) ကို ဖွင့်ကြည့်ပြီး page load လုပ်ချိန် ဘယ်လောက် ပိုကြာသွားသလဲ သတိထားကြည့်ပါ။ Terminal ထဲမှာလည်း အောက်ပါ message တွေကို မြင်ရပါလိမ့်မယ်:

@@CODE_2@@

ဒီနေရာမှာ နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ဖို့အတွက် 3 စက္ကန့် ကြာနှောင့်နှေးမှုတစ်ခုကို တမင်ဖန်တီးထည့်သွင်းလိုက်တာ ဖြစ်ပါတယ်။ ရလဒ်အနေနဲ့ data ကို fetch လုပ်နေတဲ့အချိန်အတွင်း ဝင်ရောက်ကြည့်ရှုသူဆီ UI ကို မပြသနိုင်ဘဲ page တစ်ခုလုံး ပိတ်ဆို့ခံထားရပါတယ်။ ဒါက developer တွေ ဖြေရှင်းရလေ့ရှိတဲ့ စိန်ခေါ်မှုတစ်ခုဆီ ရောက်လာစေပါတယ်:

Dynamic rendering မှာဆိုရင် **ကိုယ့် application က အနှေးဆုံး data fetch လောက်ပဲ မြန်နိုင်ပါတယ်။**

<!-- NEW-TERMS
- static rendering | KEEP | static rendering | Build time သို့မဟုတ် revalidate လုပ်ချိန်တွင် render လုပ်သည့် ပုံစံ
- dynamic rendering | KEEP | dynamic rendering | Request time တွင် user အလိုက် render လုပ်သည့် ပုံစံ
- waterfall | KEEP | waterfall | ရှေ့ request ပြီးမှ နောက် request စနိုင်သည့် request အစဉ်လိုက်
- deploy | KEEP | deploy (deploy လုပ်) | Application ကို server/platform ပေါ်သို့ တင်ခြင်း
- prerender | KEEP | prerender (prerender လုပ်) | User မဝင်မီ ကြိုတင် render လုပ်ထားခြင်း
- SEO | KEEP | SEO | Search Engine Optimization
- search engine crawler | KEEP | search engine crawler | Search engine များက website data ကောက်ယူသည့် bot
- index | KEEP | index (index လုပ်) | Search engine database ထဲသို့ စာရင်းသွင်းခြင်း
- Content Delivery Network | KEEP | Content Delivery Network | ကမ္ဘာအနှံ့ content ဖြန့်ဝေပေးသည့် server ကွန်ရက် (CDN)
- request time | KEEP | request time | User က page တောင်းဆိုဝင်ရောက်သည့်အချိန်
- real-time data | KEEP | real-time data | အချိန်နှင့်တစ်ပြေးညီ ပြောင်းလဲနေသော data
- cookie | KEEP | cookie | Browser တွင် သိမ်းဆည်းထားသည့် သေးငယ်သော data
- URL Path | KEEP | URL Path | URL လိပ်စာ၏ လမ်းကြောင်းအပိုင်း
- simulate | KEEP | simulate (simulate လုပ်) | လက်တွေ့အခြေအနေကို နမူနာပုံဖော်စမ်းသပ်ခြင်း
- uncomment | KEEP | uncomment (uncomment လုပ်) | Code comment အမှတ်အသားကို ဖြုတ်ပစ်ခြင်း
-->