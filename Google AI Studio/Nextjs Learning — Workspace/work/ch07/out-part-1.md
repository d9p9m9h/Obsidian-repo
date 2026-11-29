---
chapter: 07
title: Fetching Data
title_my: Data Fetch လုပ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/fetching-data
type: translation
status: draft
---
[အခန်း 7](https://nextjs.org/learn/dashboard-app/fetching-data)

# Data Fetch လုပ်ခြင်း (Fetching Data)

အခု database ကို ဖန်တီးပြီး seed လုပ်ပြီးပြီဆိုတော့ application အတွက် data fetch လုပ်နိုင်တဲ့ နည်းလမ်းအမျိုးမျိုးအကြောင်း ဆွေးနွေးပြီး dashboard overview page ကို တည်ဆောက်ကြည့်ကြရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Data fetch လုပ်တဲ့ နည်းလမ်းတချို့ဖြစ်တဲ့ APIs၊ ORMs၊ SQL စတာတွေအကြောင်း လေ့လာပါမယ်။

Server Components တွေက back-end resource တွေကို ပိုပြီး လုံလုံခြုံခြုံ ရယူအသုံးပြုနိုင်အောင် ဘယ်လို ကူညီပေးနိုင်သလဲ။

Network waterfall တွေဆိုတာ ဘာတွေလဲ။

JavaScript pattern တစ်ခုကို သုံးပြီး တစ်ပြိုင်နက်တည်း (in parallel) data fetching ကို ဘယ်လို အကောင်အထည်ဖော်မလဲ။

## Data fetch လုပ်မယ့် နည်းလမ်းကို ရွေးချယ်ခြင်း (Choosing how to fetch data)

### API layer (API layer)

API တွေဆိုတာ application code နဲ့ database ကြားက ကြားခံအလွှာတစ်ခု ဖြစ်ပါတယ်။ API တစ်ခုကို အသုံးပြုနိုင်တဲ့ အခြေအနေတချို့ ရှိပါတယ်-

- API တစ်ခု ထောက်ပံ့ပေးထားတဲ့ third-party service တွေကို အသုံးပြုနေတဲ့အခါ။
- Client ဘက်ကနေ data fetch လုပ်နေတဲ့အခါ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ client ဆီ ပေါက်ကြားမသွားစေဖို့ server ပေါ်မှာ run တဲ့ API layer တစ်ခု ထားရှိချင်တဲ့အခါ။

Next.js မှာတော့ [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) တွေကို သုံးပြီး API endpoint တွေ ဖန်တီးနိုင်ပါတယ်။

### Database query များ (Database queries)

Full-stack application တစ်ခု တည်ဆောက်တဲ့အခါ database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ logic တွေလည်း ရေးသားဖို့ လိုအပ်ပါတယ်။ Postgres လို [relational database](https://aws.amazon.com/relational-database/) တွေအတွက်တော့ ဒါကို SQL ဒါမှမဟုတ် [ORM](https://vercel.com/docs/storage/vercel-postgres/using-an-orm) တစ်ခုခုနဲ့ လုပ်ဆောင်နိုင်ပါတယ်။

Database query တွေ ရေးသားရမယ့် အခြေအနေတချို့ ရှိပါတယ်-

- ကိုယ်ပိုင် API endpoint တွေ ဖန်တီးတဲ့အခါ database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ logic တွေ ရေးသားဖို့ လိုအပ်ပါတယ်။
- React Server Components တွေကို သုံးနေတယ်ဆိုရင် (server ပေါ်မှာ data fetch လုပ်နေတာဆိုရင်) API layer ကို ကျော်လိုက်ပြီး database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားမယ့် အန္တရာယ်မရှိဘဲ database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အောက်ပါ အခြေအနေတွေထဲက ဘယ်အခြေအနေမှာ database ကို တိုက်ရိုက် query မလုပ်သင့်ပါသလဲ?

A

Client ဘက်မှာ data fetch လုပ်နေတဲ့အခါ

B

Server ဘက်မှာ data fetch လုပ်နေတဲ့အခါ

C

Database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ ကိုယ်ပိုင် API layer ဖန်တီးနေတဲ့အခါ

React Server Components တွေအကြောင်း ထပ်ပြီး လေ့လာကြည့်ရအောင်။

### Server Components တွေကို သုံးပြီး data fetch လုပ်ခြင်း (Using Server Components to fetch data)

Default အနေနဲ့ Next.js application တွေက **React Server Components** ကို သုံးပါတယ်။ Server Components တွေနဲ့ data fetch လုပ်တာဟာ အတော်အတန် အသစ်ဖြစ်တဲ့ ချဉ်းကပ်ပုံတစ်ခု ဖြစ်ပြီး အဲဒါတွေကို သုံးခြင်းအားဖြင့် အကျိုးကျေးဇူးတချို့ ရှိပါတယ်-

- Server Components တွေက JavaScript Promises ကို ထောက်ပံ့ပေးတာကြောင့် data fetching လို asynchronous လုပ်ငန်းတွေအတွက် မူရင်းအတိုင်း ဖြေရှင်းချက်တစ်ခု ပေးစွမ်းနိုင်ပါတယ်။ `useEffect`၊ `useState` ဒါမှမဟုတ် တခြား data fetching library တွေ မလိုအပ်ဘဲ `async/await` syntax ကို အသုံးပြုနိုင်ပါတယ်။
- Server Components တွေက server ပေါ်မှာ run တာကြောင့် resource အကုန်အကျများတဲ့ data fetch လုပ်မှုတွေနဲ့ logic တွေကို server ပေါ်မှာပဲ ထားရှိနိုင်ပြီး ရလဒ်ကိုပဲ client ဆီ ပို့ပေးနိုင်ပါတယ်။
- Server Components တွေက server ပေါ်မှာ run တာမို့ API layer အပို မလိုဘဲ database ကို တိုက်ရိုက် query လုပ်လို့ရပါတယ်။ ဒါက code အပိုတွေ ထပ်ရေးသားပြီး ထိန်းသိမ်းနေရတာကနေ သက်သာစေပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Data fetch လုပ်ဖို့ React Server Components တွေကို သုံးခြင်းရဲ့ အားသာချက်တစ်ခုက ဘာလဲ?

A

SQL injection ကနေ အလိုအလျောက် ကာကွယ်ပေးပါတယ်။

B

API layer အပို မလိုဘဲ server ကနေ database ကို တိုက်ရိုက် query လုပ်ခွင့် ပေးပါတယ်။

C

API layer တစ်ခု သုံးပြီး endpoint တွေ ဖန်တီးဖို့ လိုအပ်ပါတယ်။

### SQL အသုံးပြုခြင်း (Using SQL)

Dashboard application အတွက် [postgres.js](https://github.com/porsager/postgres) library နဲ့ SQL ကို သုံးပြီး database query တွေ ရေးသားရပါမယ်။ SQL ကို အသုံးပြုရတဲ့ အကြောင်းရင်းတချို့ ရှိပါတယ်-

- SQL ဟာ relational database တွေကို query လုပ်တဲ့နေရာမှာ လုပ်ငန်းနယ်ပယ် စံနှုန်း ဖြစ်ပါတယ် (ဥပမာ- ORM တွေဟာ နောက်ကွယ်မှာ SQL ကို ထုတ်ပေးတာ ဖြစ်ပါတယ်)။
- SQL အကြောင်း အခြေခံ နားလည်ထားတာက relational database တွေရဲ့ အခြေခံသဘောတရားတွေကို နားလည်စေပြီး ကိုယ့်ရဲ့ ဗဟုသုတကို တခြား tool တွေမှာပါ အသုံးချနိုင်စေပါတယ်။
- SQL က ဘက်စုံအသုံးဝင်တာကြောင့် တိကျတဲ့ data တွေကို fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်နိုင်စေပါတယ်။
- `postgres.js` library က [SQL injection](https://github.com/porsager/postgres?tab=readme-ov-file#query-parameters) တွေကနေ အကာအကွယ် ပေးထားပါတယ်။

အရင်က SQL မသုံးဖူးရင်လည်း စိတ်မပူပါနဲ့ — query တွေကို အဆင်သင့် ထည့်ပေးထားပါတယ်။

`/app/lib/data.ts` ကို သွားပါ။ အဲဒီမှာ `postgres` ကို သုံးထားတာ တွေ့ရပါလိမ့်မယ်။ `sql` [function](https://github.com/porsager/postgres) က database ကို query လုပ်ခွင့် ပေးပါတယ်-

/app/lib/data.ts

@@CODE_1@@

Server Component တစ်ခုလိုမျိုး server ပေါ်က ဘယ်နေရာမှာမဆို `sql` ကို ခေါ်သုံးနိုင်ပါတယ်။ ဒါပေမဲ့ component တွေကို ပိုပြီး အလွယ်တကူ ရှာဖွေကြည့်ရှုနိုင်အောင် data query တွေအားလုံးကို `data.ts` ဖိုင် (file) ထဲမှာ စုထားပေးထားပြီး component တွေထဲကို import လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Data fetch လုပ်တဲ့အပိုင်းမှာ SQL က ဘာတွေ လုပ်ခွင့်ပေးသလဲ?

A

Data အားလုံးကို မခွဲခြားဘဲ fetch လုပ်ခြင်း

B

တိကျတဲ့ data တွေကို fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်ခြင်း

C

ပိုကောင်းတဲ့ စွမ်းဆောင်ရည် (performance) အတွက် data တွေကို အလိုအလျောက် cache လုပ်ခြင်း

D

Database schema ကို ချက်ချင်းလက်ငင်း ပြောင်းလဲခြင်း

> **မှတ်ချက်:** အခန်း 6 မှာ ကိုယ်ပိုင် database provider ကို သုံးခဲ့တယ်ဆိုရင် ကိုယ့် provider နဲ့ အလုပ်လုပ်အောင် database query တွေကို update လုပ်ပေးဖို့ လိုပါလိမ့်မယ်။ Query တွေကို `/app/lib/data.ts` ထဲမှာ ရှာတွေ့နိုင်ပါတယ်။

## Dashboard overview page အတွက် data fetch လုပ်ခြင်း (Fetching data for the dashboard overview page)

အခု data fetch လုပ်တဲ့ နည်းလမ်းအမျိုးမျိုးကို နားလည်သွားပြီဆိုတော့ dashboard overview page အတွက် data fetch လုပ်ကြည့်ကြရအောင်။ `/app/dashboard/page.tsx` ကို သွားပြီး အောက်က code ကို paste လုပ်ကာ ခဏလောက် လေ့လာကြည့်ပါ-

/app/dashboard/page.tsx

@@CODE_2@@

အပေါ်က code ကို တမင် comment ပိတ်ထားတာ ဖြစ်ပါတယ်။ အခု တစ်ပိုင်းချင်းစီကို စတင် လေ့လာစစ်ဆေးကြည့်ကြပါမယ်။

- `page` က **async** server component တစ်ခု ဖြစ်ပါတယ်။ ဒါက data fetch လုပ်ဖို့ `await` ကို အသုံးပြုခွင့် ပေးပါတယ်။
- Data လက်ခံရယူတဲ့ component 3 ခုလည်း ရှိပါတယ်- `<Card>`၊ `<RevenueChart>` နဲ့ `<LatestInvoices>` တို့ ဖြစ်ပါတယ်။ လက်ရှိမှာ အဲဒါတွေကို comment ပိတ်ထားပြီး အကောင်အထည်ဖော်ထားခြင်း မရှိသေးပါဘူး။

## **`<RevenueChart/>`** အတွက် data fetch လုပ်ခြင်း (Fetching data for **`<RevenueChart/>`**)

`<RevenueChart/>` component အတွက် data fetch လုပ်ဖို့ `data.ts` ကနေ `fetchRevenue` function ကို import လုပ်ပြီး component ထဲမှာ ခေါ်သုံးပါ-

/app/dashboard/page.tsx

@@CODE_3@@

နောက်တစ်ဆင့်အနေနဲ့ အောက်ပါအတိုင်း လုပ်ဆောင်ကြည့်ပါ-

1. `<RevenueChart/>` component ကို uncomment လုပ်ပါ။
2. Component ဖိုင် (`/app/ui/dashboard/revenue-chart.tsx`) ကို သွားပြီး အထဲက code ကို uncomment လုပ်ပါ။
3. `localhost:3000/dashboard` ကို စစ်ကြည့်လိုက်ရင် `revenue` data ကို သုံးထားတဲ့ chart တစ်ခုကို မြင်တွေ့ရပါလိမ့်မယ်။

@@IMG_1|alt=ပြီးခဲ့တဲ့ 12 လအတွက် စုစုပေါင်း ဝင်ငွေကို ပြသနေတဲ့ revenue chart@@

နောက်ထပ် data တွေ ဆက်ပြီး import လုပ်ကာ dashboard ပေါ်မှာ ပြသကြည့်ကြရအောင်။

## **`<LatestInvoices/>`** အတွက် data fetch လုပ်ခြင်း (Fetching data for **`<LatestInvoices/>`**)

`<LatestInvoices />` component အတွက်တော့ ရက်စွဲအလိုက် စီထားတဲ့ နောက်ဆုံးရ ငွေတောင်းခံလွှာ (invoice) 5 စောင်ကို ရယူဖို့ လိုအပ်ပါတယ်။

ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ပြီး JavaScript သုံးကာ စီယူလို့လည်း ရပါတယ်။ ကျွန်တော်တို့ရဲ့ data က နည်းသေးတာမို့ ဒါက ပြဿနာမရှိပေမဲ့ application ကြီးထွားလာတာနဲ့အမျှ request တစ်ခုချင်းစီမှာ ပေးပို့ရတဲ့ data ပမာဏနဲ့ အဲဒါကို စီဖို့ လိုအပ်တဲ့ JavaScript ကို သိသိသာသာ တိုးလာစေနိုင်ပါတယ်။

နောက်ဆုံးရ ငွေတောင်းခံလွှာတွေကို memory ထဲမှာ (in-memory) စီမယ့်အစား SQL query တစ်ခု သုံးပြီး နောက်ဆုံး ငွေတောင်းခံလွှာ 5 စောင်ကိုပဲ fetch လုပ်နိုင်ပါတယ်။ ဥပမာအားဖြင့် ဒါဟာ `data.ts` ဖိုင်ထဲက SQL query ဖြစ်ပါတယ်-

/app/lib/data.ts

@@CODE_4@@

Page ထဲမှာ `fetchLatestInvoices` function ကို import လုပ်ပါ-

/app/dashboard/page.tsx

@@CODE_5@@

ပြီးရင် `<LatestInvoices />` component ကို uncomment လုပ်ပါ။ `/app/ui/dashboard/latest-invoices` မှာ ရှိတဲ့ `<LatestInvoices />` component ကိုယ်တိုင်ထဲက သက်ဆိုင်ရာ code ကိုလည်း uncomment လုပ်ဖို့ လိုပါလိမ့်မယ်။

Localhost ကို ဝင်ကြည့်လိုက်ရင် database ကနေ နောက်ဆုံး 5 ခုကိုပဲ ပြန်ပေးထားတာ တွေ့ရပါလိမ့်မယ်။ Database ကို တိုက်ရိုက် query လုပ်ခြင်းရဲ့ အားသာချက်တွေကို စတင်မြင်တွေ့နေပြီလို့ မျှော်လင့်ပါတယ်!

@@IMG_2|alt=Revenue chart နဲ့ ဘေးချင်းယှဉ် တွဲပြထားတဲ့ နောက်ဆုံးရ ငွေတောင်းခံလွှာ component@@

## လေ့ကျင့်ခန်း: `<Card>` component တွေအတွက် data fetch လုပ်ခြင်း (Practice: Fetch data for the `<Card>` components)

အခု `<Card>` component တွေအတွက် data fetch လုပ်ရမယ့် သင့်အလှည့် ဖြစ်ပါတယ်။ Card တွေက အောက်ပါ data တွေကို ပြသပေးပါမယ်-

- ကောက်ခံရရှိပြီး ငွေတောင်းခံလွှာ စုစုပေါင်း ပမာဏ။
- ဆိုင်းငံ့နေတဲ့ (pending) ငွေတောင်းခံလွှာ စုစုပေါင်း ပမာဏ။
- ငွေတောင်းခံလွှာ စုစုပေါင်း အရေအတွက်။
- စုစုပေါင်း ဖောက်သည် (customer) အရေအတွက်။

တစ်ဖန် ငွေတောင်းခံလွှာတွေနဲ့ ဖောက်သည်တွေအားလုံးကို fetch လုပ်ပြီး data ကို JavaScript သုံးကာ ကိုင်တွယ်ပြုပြင်ချင်စိတ် ဖြစ်မိနိုင်ပါတယ်။ ဥပမာ- ငွေတောင်းခံလွှာနဲ့ ဖောက်သည် စုစုပေါင်း အရေအတွက်ကို ရဖို့ `Array.length` ကို သုံးနိုင်ပါတယ်-

@@CODE_6@@

ဒါပေမဲ့ SQL နဲ့ဆိုရင် လိုအပ်တဲ့ data ကိုပဲ fetch လုပ်နိုင်ပါတယ်။ `Array.length` သုံးတာထက်တော့ နည်းနည်း ပိုရှည်ပေမဲ့ request လုပ်နေစဉ်အတွင်း data ပေးပို့ရမှု ပိုနည်းသွားစေပါတယ်။ ဒါကတော့ SQL နဲ့ အစားထိုးလုပ်ဆောင်နည်း ဖြစ်ပါတယ်-

/app/lib/data.ts

@@CODE_7@@

Import လုပ်ဖို့ လိုအပ်မယ့် function နာမည်က `fetchCardData` ဖြစ်ပါတယ်။ အဲဒီ function ကနေ ပြန်ပေးတဲ့ တန်ဖိုးတွေကို destructure လုပ်ဖို့ လိုပါလိမ့်မယ်။

> **အရိပ်အမြွက် (Hint):**
>
> - ဘယ် data တွေ လိုအပ်လဲဆိုတာ သိဖို့ card component တွေကို စစ်ကြည့်ပါ။
> - Function က ဘာတွေ ပြန်ပေးလဲဆိုတာ သိဖို့ `data.ts` ဖိုင်ကို စစ်ကြည့်ပါ။

အဆင်သင့်ဖြစ်ရင် နောက်ဆုံး code ကို ကြည့်ဖို့ အောက်က toggle ကို ဖွင့်ကြည့်ပါ-
**`[SOLUTION-START]`**
/app/dashboard/page.tsx

@@CODE_8@@
**`[SOLUTION-END]`**

အရမ်းကောင်းပါတယ်! အခု dashboard overview page အတွက် data အားလုံးကို fetch လုပ်ပြီးသွားပါပြီ။ Page က အခုလိုမျိုး မြင်ရသင့်ပါတယ်-

@@IMG_3|alt=Data အားလုံး fetch လုပ်ပြီးသား Dashboard page@@

ဒါပေမဲ့... သတိထားရမယ့် အချက် 2 ချက် ရှိပါတယ်-

1. Data request တွေက မရည်ရွယ်ဘဲ တစ်ခုနဲ့တစ်ခု ပိတ်ဆို့ (block) နေကြပြီး **request waterfall** တစ်ခုကို ဖန်တီးနေပါတယ်။
2. Default အနေနဲ့ Next.js ဟာ စွမ်းဆောင်ရည် ပိုကောင်းအောင် route တွေကို **prerender** လုပ်ထားပါတယ်၊ ဒါကို **Static Rendering** လို့ ခေါ်ပါတယ်။ ဒါကြောင့် ကိုယ့်ရဲ့ data ပြောင်းလဲသွားရင် dashboard ထဲမှာ ထင်ဟပ်လာမှာ မဟုတ်ပါဘူး။

ဒီအခန်းမှာ နံပါတ် 1 အကြောင်းကို ဆွေးနွေးပြီး နောက်အခန်းမှာတော့ နံပါတ် 2 အကြောင်းကို အသေးစိတ် ဆက်လက်လေ့လာကြပါမယ်။

<!-- NEW-TERMS
- SQL | KEEP | SQL | Relational database query language
- SQL injection | KEEP | SQL injection | SQL မှတစ်ဆင့် တိုက်ခိုက်မှု
- third-party service | KEEP | third-party service | ပြင်ပ ဝန်ဆောင်မှု
- back-end resource | KEEP | back-end resource | Back-end အရင်းအမြစ်
- syntax | KEEP | syntax | Code ရေးသားပုံ စည်းမျဉ်း
- postgres.js | KEEP | postgres.js | Postgres database library နာမည်
- in-memory | MY+EN | memory ထဲမှာ (in-memory) | Memory ထဲတွင် ယာယီသိမ်းဆည်းလုပ်ဆောင်ခြင်း
- destructure | KEEP | destructure (destructure လုပ်) | Object/Array မှ တန်ဖိုးများ ခွဲထုတ်ရယူခြင်း
- card | KEEP | card | UI card component
- request waterfall | KEEP | request waterfall | Request များ တစ်ခုပြီးမှတစ်ခု စောင့်ဆိုင်းလုပ်ဆောင်ရသည့် waterfall
-->