---
chapter: 11
title: Mutating Data
title_my: Data ပြောင်းလဲပြင်ဆင်ခြင်း
source: https://nextjs.org/learn/dashboard-app/mutating-data
type: translation
status: draft
---
[အခန်း 11](https://nextjs.org/learn/dashboard-app/mutating-data)

# Data ပြောင်းလဲပြင်ဆင်ခြင်း (Mutating Data)

အရင်အခန်းမှာ URL Search Params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) တို့ကို ထည့်သွင်းတည်ဆောက်ခဲ့ပါတယ်။ Invoices page ပေါ်မှာ ငွေတောင်းခံလွှာ (invoice) တွေကို ဖန်တီးနိုင်၊ ပြင်ဆင်နိုင်၊ ဖျက်ပစ်နိုင်တဲ့ လုပ်ဆောင်ချက်ကို ထပ်ထည့်ပြီး ဆက်လက်လုပ်ဆောင်ကြရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

@@IMG_1|alt=@@

React Server Actions ဆိုတာ ဘာလဲနဲ့ data ကို ပြောင်းလဲပြင်ဆင် (mutate) ရာမှာ အဲဒါတွေကို ဘယ်လို အသုံးပြုရမလဲ။

Form တွေနဲ့ Server Components တွေကို ဘယ်လို တွဲဖက်အသုံးပြုရမလဲ။

Type validation အပါအဝင် မူရင်း (native) `FormData` object နဲ့ အလုပ်လုပ်ခြင်းဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းတွေ (best practices)။

`revalidatePath` API ကို သုံးပြီး client cache ကို ဘယ်လို revalidate လုပ်ရမလဲ။

သီးခြား ID တွေနဲ့ dynamic route segment တွေကို ဘယ်လို ဖန်တီးရမလဲ။

## Server Actions ဆိုတာ ဘာလဲ (What are Server Actions?)

React Server Actions တွေက server ပေါ်မှာ asynchronous code တွေကို တိုက်ရိုက် run နိုင်စေပါတယ်။ Data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့အတွက် API endpoint တွေ သီးသန့် ဖန်တီးနေရတဲ့ လိုအပ်ချက်ကို ဖယ်ရှားပေးပါတယ်။ အဲဒီအစား server ပေါ်မှာ အလုပ်လုပ်ပြီး Client ဒါမှမဟုတ် Server Components တွေကနေ ခေါ်ယူအသုံးပြုနိုင်တဲ့ asynchronous function တွေကိုပဲ ရေးသားရတာ ဖြစ်ပါတယ်။

Web application တွေဟာ ခြိမ်းခြောက်မှုအမျိုးမျိုးရဲ့ တိုက်ခိုက်ခံရနိုင်ခြေ ရှိတာကြောင့် လုံခြုံရေး (security) ဟာ ထိပ်တန်း ဦးစားပေးအချက် ဖြစ်ပါတယ်။ ဒီနေရာမှာ Server Actions တွေက အရေးပါလာတာ ဖြစ်ပါတယ်။ အဲဒါတွေထဲမှာ encrypted closures၊ တင်းကျပ်တဲ့ input စစ်ဆေးမှုတွေ (strict input checks)၊ error message hashing၊ host ကန့်သတ်ချက်တွေ (host restrictions) နဲ့ အခြား feature များစွာ ပါဝင်ပြီး အဲဒါတွေအားလုံး ပူးပေါင်းအလုပ်လုပ်ကာ application ရဲ့ လုံခြုံရေးကို သိသိသာသာ မြှင့်တင်ပေးပါတယ်။

## Server Actions တွေနဲ့ form တွေကို တွဲဖက်အသုံးပြုခြင်း (Using forms with Server Actions)

React မှာ action တွေကို ခေါ်ယူအသုံးပြုဖို့ `<form>` element ထဲက `action` attribute ကို သုံးနိုင်ပါတယ်။ အဲဒီ action က ဖမ်းယူရရှိထားတဲ့ data တွေ ပါဝင်တဲ့ မူရင်း [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData) object ကို အလိုအလျောက် လက်ခံရရှိမှာ ဖြစ်ပါတယ်။

ဥပမာ:

@@CODE_1@@

Server Components တွေကနေ Server Actions တွေကို ခေါ်ယူအသုံးပြုတဲ့ form တွေက progressive enhancement ကို ပံ့ပိုးပေးပါတယ်။ Network connection နှေးနေတဲ့အချိန်မျိုးမှာ client ဘက်မှာ JavaScript load မပြီးသေးခင်ကတည်းက အဲဒီ form တွေကို submit လုပ်နိုင်ပါတယ်။

## Next.js နဲ့ Server Actions (Next.js with Server Actions)

Server Actions တွေကို Next.js ရဲ့ [caching](https://nextjs.org/docs/app/building-your-application/caching) စနစ်နဲ့လည်း နက်နက်ရှိုင်းရှိုင်း ချိတ်ဆက်ပေါင်းစပ်ထားပါတယ်။ Server Action ကနေတစ်ဆင့် form တစ်ခုကို submit လုပ်လိုက်တဲ့အခါ အဲဒီ action ကို သုံးပြီး data ကို ပြောင်းလဲပြင်ဆင်နိုင်ရုံသာမက `revalidatePath` နဲ့ `revalidateTag` လို API တွေကို သုံးပြီး သက်ဆိုင်ရာ cache ကိုပါ revalidate လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Server Actions တွေကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

ပိုမိုကောင်းမွန်တဲ့ SEO။

B

Progressive Enhancement။

C

ပိုမိုမြန်ဆန်တဲ့ Website တွေ။

D

Data Encryption။

ဒါတွေအားလုံး ဘယ်လို အတူတကွ အလုပ်လုပ်ကြသလဲဆိုတာ ကြည့်လိုက်ကြရအောင်!

<!-- NEW-TERMS
- API endpoint | KEEP | API endpoint | Server API လမ်းကြောင်း
- security | MY+EN | လုံခြုံရေး (security) | Application လုံခြုံရေး
- encrypted closures | KEEP | encrypted closures | Server Actions လုံခြုံရေး feature
- strict input checks | MY+EN | တင်းကျပ်တဲ့ input စစ်ဆေးမှု (strict input checks) | Server Actions လုံခြုံရေး feature
- error message hashing | KEEP | error message hashing | Server Actions လုံခြုံရေး feature
- host restrictions | MY+EN | host ကန့်သတ်ချက် (host restrictions) | Server Actions လုံခြုံရေး feature
- progressive enhancement | KEEP | progressive enhancement | JavaScript load မပြီးမီကတည်းက အလုပ်လုပ်နိုင်စွမ်း
- type validation | KEEP | type validation | Data type မှန်မမှန် စစ်ဆေးခြင်း
- dynamic route segment | KEEP | dynamic route segment | ID ကဲ့သို့ ပြောင်းလဲနိုင်သော route အပိုင်း
- best practices | MY+EN | အကောင်းဆုံး နည်းလမ်းများ (best practices) | အကြံပြုထားသည့် စံနှုန်းနည်းလမ်းများ
- submit | KEEP | submit (submit လုပ်) | Form ပေးပို့ခြင်း
- feature | KEEP | feature | လုပ်ဆောင်ချက်/အင်္ဂါရပ်
-->