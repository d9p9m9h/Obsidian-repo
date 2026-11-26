---
chapter: 09
title: Streaming
title_my: Streaming
source: https://nextjs.org/learn/dashboard-app/streaming
type: translation
status: draft
---
[အခန်း 09](https://nextjs.org/learn/dashboard-app/streaming)

# Streaming (Streaming)

အရင်အခန်းမှာ Next.js ရဲ့ မတူညီတဲ့ rendering နည်းလမ်းတွေအကြောင်း လေ့လာခဲ့ကြပါတယ်။ နှေးကွေးတဲ့ data fetch လုပ်မှုတွေက application ရဲ့ စွမ်းဆောင်ရည် (performance) အပေါ် ဘယ်လိုသက်ရောက်မှု ရှိနိုင်သလဲဆိုတာကိုလည်း ဆွေးနွေးခဲ့ပါတယ်။ နှေးကွေးတဲ့ data request တွေ ရှိနေတဲ့အခါ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို ဘယ်လိုတိုးတက်အောင် လုပ်နိုင်မလဲဆိုတာ ကြည့်လိုက်ကြရအောင်ပါ။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Streaming ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးနိုင်သလဲ။

`loading.tsx` နဲ့ Suspense ကိုသုံးပြီး streaming ကို ဘယ်လိုလက်တွေ့ထည့်သွင်းမလဲ။

Loading skeleton တွေဆိုတာ ဘာလဲ။

Next.js Route Groups ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးနိုင်သလဲ။

Application ထဲမှာ React Suspense boundary တွေကို ဘယ်နေရာမှာ ထားသင့်သလဲ။

## Streaming ဆိုတာ ဘာလဲ။ (What is streaming?)

Streaming ဆိုတာ route တစ်ခုကို ပိုသေးငယ်တဲ့ "chunks" အပိုင်းလေးတွေအဖြစ် ခွဲထုတ်ပြီး အဆင်သင့်ဖြစ်လာတာနဲ့အမျှ server ကနေ client ဆီကို တစ်စတစ်စ stream လုပ်ပေးပို့နိုင်တဲ့ data ပေးပို့မှုနည်းပညာတစ်ခု ဖြစ်ပါတယ်။

![sequential data fetching နဲ့ parallel data fetching တို့ရဲ့ ကြာချိန်ကို ပြသထားတဲ့ diagram](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fserver-rendering-with-streaming.png&w=3840&q=75)

Streaming လုပ်ခြင်းအားဖြင့် နှေးကွေးတဲ့ data request တွေက page တစ်ခုလုံးကို ပိတ်ဆို့ထားတာမျိုး မဖြစ်အောင် တားဆီးနိုင်ပါတယ်။ ဒါက user ကို UI တစ်ခုခု ပြသနိုင်ဖို့ data အားလုံး load ပြီးတဲ့အထိ စောင့်နေစရာမလိုဘဲ page ရဲ့ အစိတ်အပိုင်းတချို့ကို မြင်တွေ့ပြီး အသုံးပြုနိုင်စေပါတယ်။

![sequential data fetching နဲ့ parallel data fetching တို့ရဲ့ ကြာချိန်ကို ပြသထားတဲ့ diagram](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fserver-rendering-with-streaming-chart.png&w=3840&q=75)

Component တစ်ခုချင်းစီကို _chunk_ တစ်ခုအဖြစ် သတ်မှတ်နိုင်တာကြောင့် Streaming က React ရဲ့ component ပုံစံနဲ့ ကောင်းကောင်း တွဲဖက်အလုပ်လုပ်ပါတယ်။

Next.js မှာ streaming ကို အကောင်အထည်ဖော်နိုင်တဲ့ နည်းလမ်း နှစ်ခု ရှိပါတယ်:

1. Page အဆင့်မှာ `loading.tsx` ဖိုင် (file) နဲ့ လုပ်ဆောင်ခြင်း (ဒါက သင့်အတွက် `<Suspense>` ကို ဖန်တီးပေးပါတယ်)။
2. ပိုမိုအသေးစိတ် ထိန်းချုပ်နိုင်ဖို့ component အဆင့်မှာ `<Suspense>` နဲ့ လုပ်ဆောင်ခြင်း။

ဒါက ဘယ်လိုအလုပ်လုပ်သလဲဆိုတာ ကြည့်ကြရအောင်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Streaming ရဲ့ အားသာချက်တစ်ခုက ဘာလဲ။

A

Chunk encryption ကြောင့် data request တွေ ပိုပြီးလုံခြုံလာတယ်

B

Chunk တွေအားလုံးကို အပြည့်အစုံ လက်ခံရရှိပြီးမှသာ render လုပ်တယ်

C

Chunk တွေကို ပြိုင်တူ (parallel) render လုပ်တာကြောင့် စုစုပေါင်း load ကြာချိန်ကို လျှော့ချပေးတယ်

## `loading.tsx` နဲ့ page တစ်ခုလုံးကို streaming လုပ်ခြင်း (Streaming a whole page with `loading.tsx`)

`/app/dashboard` folder ထဲမှာ `loading.tsx` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ:

/app/dashboard/loading.tsx

```
export default function Loading() {
  return <div>Loading...</div>;
}
```

[http://localhost:3000/dashboard](http://localhost:3000/dashboard) ကို refresh လုပ်လိုက်ပါ၊ အခုလို မြင်ရပါလိမ့်မယ်:

!['Loading...' စာသားပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-page.png&w=1920&q=75)

ဒီနေရာမှာ အချက်အနည်းငယ် ဖြစ်ပျက်နေပါတယ်:

1. `loading.tsx` ဆိုတာ React Suspense အပေါ်မှာ တည်ဆောက်ထားတဲ့ အထူး Next.js ဖိုင်တစ်ခု ဖြစ်ပါတယ်။ Page အကြောင်းအရာတွေ load နေချိန်မှာ အစားထိုးပြသဖို့ fallback UI ကို ဖန်တီးနိုင်စေပါတယ်။
2. `<SideNav>` က static ဖြစ်တာကြောင့် ချက်ချင်းပြသပေးပါတယ်။ Dynamic အကြောင်းအရာတွေ load နေချိန်မှာပဲ user က `<SideNav>` ကို အသုံးပြုနိုင်ပါတယ်။
3. User အနေနဲ့ တခြားစာမျက်နှာကို မကူးပြောင်းခင် page တစ်ခုလုံး load ပြီးတဲ့အထိ စောင့်စရာ မလိုပါဘူး (ဒါကို interruptable navigation လို့ ခေါ်ပါတယ်)။

ဂုဏ်ယူပါတယ်! Streaming ကို လက်တွေ့ထည့်သွင်းပြီးပါပြီ။ ဒါပေမယ့် အသုံးပြုသူအတွေ့အကြုံကို ပိုကောင်းအောင် ထပ်လုပ်နိုင်ပါသေးတယ်။ `Loading…` စာသားအစား loading skeleton တစ်ခု ပြသကြည့်ရအောင်ပါ။

### Loading skeleton တွေ ထည့်သွင်းခြင်း (Adding loading skeletons)

Loading skeleton ဆိုတာ UI ရဲ့ ရိုးရှင်းအောင် ဖန်တီးထားတဲ့ ပုံစံတစ်ခု ဖြစ်ပါတယ်။ Website အများစုက အကြောင်းအရာတွေ load နေကြောင်း user တွေကို အသိပေးဖို့အတွက် ယာယီအစားထိုး (placeholder) (သို့မဟုတ် fallback) အနေနဲ့ သုံးကြပါတယ်။ `loading.tsx` ထဲမှာ ထည့်လိုက်တဲ့ ဘယ် UI မဆို static ဖိုင်ရဲ့ တစ်စိတ်တစ်ပိုင်းအဖြစ် ထည့်သွင်းခံရပြီး အရင်ဆုံး ပေးပို့ပါလိမ့်မယ်။ အဲဒီနောက်မှ ကျန်တဲ့ dynamic အကြောင်းအရာတွေကို server ကနေ client ဆီကို stream လုပ်ပေးပို့မှာ ဖြစ်ပါတယ်။

`loading.tsx` ဖိုင်ထဲမှာ `<DashboardSkeleton>` လို့ခေါ်တဲ့ component အသစ်တစ်ခုကို import လုပ်ပါ:

/app/dashboard/loading.tsx

```
import DashboardSkeleton from '@/app/ui/skeletons';
 
export default function Loading() {
  return <DashboardSkeleton />;
}
```

ပြီးရင် [http://localhost:3000/dashboard](http://localhost:3000/dashboard) ကို refresh လုပ်လိုက်ပါ၊ အခုလို မြင်ရပါလိမ့်မယ်:

![loading skeleton တွေပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-page-with-skeleton.png&w=1920&q=75)

### Route group တွေနဲ့ loading skeleton bug ကို ဖြေရှင်းခြင်း (Fixing the loading skeleton bug with route groups)

လောလောဆယ်မှာ loading skeleton က ငွေတောင်းခံလွှာ (invoices) တွေမှာပါ သက်ရောက်နေပါလိမ့်မယ်။

`loading.tsx` က file system ထဲမှာ `/invoices/page.tsx` နဲ့ `/customers/page.tsx` တို့ထက် တစ်ဆင့်ပိုမြင့်တဲ့ နေရာမှာ ရှိနေတာကြောင့် အဲဒီ page တွေအပေါ်မှာပါ သက်ရောက်နေတာ ဖြစ်ပါတယ်။

ဒါကို [Route Groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups) နဲ့ ပြောင်းလဲနိုင်ပါတယ်။ Dashboard folder ထဲမှာ `/(overview)` လို့ခေါ်တဲ့ folder အသစ်တစ်ခု ဖန်တီးပါ။ ပြီးရင် `loading.tsx` နဲ့ `page.tsx` ဖိုင်တွေကို အဲဒီ folder ထဲ ရွှေ့ထည့်လိုက်ပါ:

![ကွင်းစကွင်းပိတ်သုံးပြီး route group ဖန်တီးပုံကို ပြသထားတဲ့ Folder structure](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Froute-group.png&w=3840&q=75)

အခုဆိုရင် `loading.tsx` ဖိုင်က dashboard overview page အပေါ်မှာပဲ သက်ရောက်တော့မှာ ဖြစ်ပါတယ်။

Route groups တွေက URL path ဖွဲ့စည်းပုံကို မထိခိုက်စေဘဲ ဖိုင်တွေကို ယုတ္တိကျတဲ့ အုပ်စုတွေအဖြစ် စီစဉ်ခွဲခြားထားနိုင်စေပါတယ်။ ကွင်းစကွင်းပိတ် `()` ကိုသုံးပြီး folder အသစ်ဖန်တီးတဲ့အခါ အဲဒီနာမည်က URL path ထဲမှာ ပါဝင်မှာ မဟုတ်ပါဘူး။ ဒါကြောင့် `/dashboard/(overview)/page.tsx` က `/dashboard` ဖြစ်သွားပါတယ်။

ဒီနေရာမှာ `loading.tsx` ကို dashboard overview page တစ်ခုတည်းမှာပဲ သက်ရောက်စေဖို့ route group ကို သုံးထားတာ ဖြစ်ပါတယ်။ ဒါပေမယ့် ပိုကြီးမားတဲ့ application တွေအတွက် application ကို အပိုင်းတွေခွဲခြားဖို့ (ဥပမာ `(marketing)` routes တွေနဲ့ `(shop)` routes တွေ) ဒါမှမဟုတ် team အလိုက် ခွဲခြားဖို့အတွက်လည်း route groups တွေကို သုံးနိုင်ပါတယ်။

### Component တစ်ခုကို streaming လုပ်ခြင်း (Streaming a component)

အခုအချိန်ထိ page တစ်ခုလုံးကို streaming လုပ်ခဲ့ပါတယ်။ ဒါပေမယ့် React Suspense ကိုသုံးပြီး ပိုအသေးစိတ်ကျကျ သတ်မှတ်ထားတဲ့ component တွေကိုပဲ streaming လုပ်နိုင်ပါသေးတယ်။

Suspense က အခြေအနေတစ်ခု ပြည့်စုံတဲ့အထိ (ဥပမာ data load ပြီးတဲ့အထိ) application ရဲ့ အစိတ်အပိုင်းတွေကို render လုပ်တာ ဆိုင်းငံ့ထားနိုင်စေပါတယ်။ Dynamic component တွေကို Suspense နဲ့ ခြုံပတ်ထားနိုင်ပါတယ်။ ပြီးရင် dynamic component load နေချိန်မှာ ပြသဖို့ fallback component တစ်ခု ထည့်ပေးနိုင်ပါတယ်။

နှေးကွေးတဲ့ data request ဖြစ်တဲ့ `fetchRevenue()` ကို မှတ်မိမယ်ဆိုရင်၊ ဒါက page တစ်ခုလုံးကို နှေးကွေးသွားစေတဲ့ request ဖြစ်ပါတယ်။ Page တစ်ခုလုံးကို ပိတ်ဆို့ထားမယ့်အစား Suspense ကိုသုံးပြီး ဒီ component တစ်ခုတည်းကိုပဲ stream လုပ်ကာ ကျန်တဲ့ page UI ကို ချက်ချင်းပြသထားနိုင်ပါတယ်။

အဲဒီလိုလုပ်ဖို့ data fetch လုပ်တာကို component ထဲကို ရွှေ့ပေးရပါမယ်၊ ဘယ်လိုပုံစံရှိမလဲဆိုတာ ကြည့်ဖို့ code ကို update လုပ်ကြည့်ကြရအောင်:

`/dashboard/(overview)/page.tsx` ထဲက `fetchRevenue()` နဲ့ သူ့ရဲ့ data သုံးထားတာတွေအားလုံးကို ဖျက်လိုက်ပါ:

/app/dashboard/(overview)/page.tsx

```
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchLatestInvoices, fetchCardData } from '@/app/lib/data'; // remove fetchRevenue
 
export default async function Page() {
  const revenue = await fetchRevenue() // delete this line
  const latestInvoices = await fetchLatestInvoices();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    // ...
  );
}
```

ပြီးရင် React ကနေ `<Suspense>` ကို import လုပ်ပြီး `<RevenueChart />` ရဲ့ အပြင်ကနေ ခြုံပတ်ပေးပါ။ `<RevenueChartSkeleton>` လို့ခေါ်တဲ့ fallback component ကို ထည့်ပေးနိုင်ပါတယ်။

/app/dashboard/(overview)/page.tsx

```
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchLatestInvoices, fetchCardData } from '@/app/lib/data';
import { Suspense } from 'react';
import { RevenueChartSkeleton } from '@/app/ui/skeletons';
 
export default async function Page() {
  const latestInvoices = await fetchLatestInvoices();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <RevenueChart />
        </Suspense>
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}
```

နောက်ဆုံးအနေနဲ့ `<RevenueChart>` component ကို ကိုယ်ပိုင် data ကိုယ်တိုင် fetch လုပ်နိုင်အောင် update လုပ်ပြီး သူ့ဆီ ပို့ထားတဲ့ prop ကို ဖယ်ရှားလိုက်ပါ:

/app/ui/dashboard/revenue-chart.tsx

```
import { generateYAxis } from '@/app/lib/utils';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue } from '@/app/lib/data';
 
// ...
 
export default async function RevenueChart() { // Make component async, remove the props
  const revenue = await fetchRevenue(); // Fetch data inside the component
 
  const chartHeight = 350;
  const { yAxisLabels, topLabel } = generateYAxis(revenue);
 
  if (!revenue || revenue.length === 0) {
    return <p className="mt-4 text-gray-400">No data available.</p>;
  }
 
  return (
    // ...
  );
}
 
```

အခု page ကို refresh လုပ်ကြည့်ပါ၊ `<RevenueChart>` အတွက် fallback skeleton ကို ပြသနေချိန်မှာပဲ dashboard အချက်အလက်တွေကို ချက်ချင်းနီးပါး မြင်တွေ့ရပါလိမ့်မယ်:

![revenue chart skeleton နဲ့ load ပြီးသား Card နဲ့ Latest Invoices component တွေပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-revenue-chart.png&w=1920&q=75)

### လေ့ကျင့်ခန်း: `<LatestInvoices>` ကို streaming လုပ်ခြင်း (Practice: Streaming `<LatestInvoices>`)

အခု သင့်အလှည့်ပါ! `<LatestInvoices>` component ကို streaming လုပ်ပြီး အခုလေးတင် လေ့လာခဲ့တာတွေကို လက်တွေ့လေ့ကျင့်ကြည့်ပါ။

`fetchLatestInvoices()` ကို page ကနေ `<LatestInvoices>` component ထဲကို အောက်ဆင်းရွှေ့ပါ။ Component ကို `<LatestInvoicesSkeleton>` လို့ခေါ်တဲ့ fallback ပါတဲ့ `<Suspense>` boundary တစ်ခုနဲ့ ခြုံပတ်ပါ။

အဆင်သင့်ဖြစ်ရင် solution code ကို ကြည့်ဖို့ toggle ကို ဖွင့်ကြည့်ပါ:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> Dashboard Page:
>
> /app/dashboard/(overview)/page.tsx
>
> ```
> import { Card } from '@/app/ui/dashboard/cards';
> import RevenueChart from '@/app/ui/dashboard/revenue-chart';
> import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
> import { lusitana } from '@/app/ui/fonts';
> import { fetchCardData } from '@/app/lib/data'; // Remove fetchLatestInvoices
> import { Suspense } from 'react';
> import {
>   RevenueChartSkeleton,
>   LatestInvoicesSkeleton,
> } from '@/app/ui/skeletons';
>  
> export default async function Page() {
>   // Remove `const latestInvoices = await fetchLatestInvoices()`
>   const {
>     numberOfInvoices,
>     numberOfCustomers,
>     totalPaidInvoices,
>     totalPendingInvoices,
>   } = await fetchCardData();
>  
>   return (
>     <main>
>       <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
>         Dashboard
>       </h1>
>       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
>         <Card title="Collected" value={totalPaidInvoices} type="collected" />
>         <Card title="Pending" value={totalPendingInvoices} type="pending" />
>         <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
>         <Card
>           title="Total Customers"
>           value={numberOfCustomers}
>           type="customers"
>         />
>       </div>
>       <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
>         <Suspense fallback={<RevenueChartSkeleton />}>
>           <RevenueChart />
>         </Suspense>
>         <Suspense fallback={<LatestInvoicesSkeleton />}>
>           <LatestInvoices />
>         </Suspense>
>       </div>
>     </main>
>   );
> }
> ```
>
> `<LatestInvoices>` component။ Component ထဲက props တွေကို ဖယ်ရှားဖို့ မမေ့ပါနဲ့:
>
> /app/ui/dashboard/latest-invoices.tsx
>
> ```
> import { ArrowPathIcon } from '@heroicons/react/24/outline';
> import clsx from 'clsx';
> import Image from 'next/image';
> import { lusitana } from '@/app/ui/fonts';
> import { fetchLatestInvoices } from '@/app/lib/data';
>  
> export default async function LatestInvoices() { // Remove props
>   const latestInvoices = await fetchLatestInvoices();
>  
>   return (
>     // ...
>   );
> }
> ```

## Component တွေကို အုပ်စုဖွဲ့ခြင်း (Grouping components)

ကောင်းပါတယ်! ပြီးခါနီးပါပြီ၊ အခု `<Card>` component တွေကို Suspense နဲ့ ခြုံပတ်ဖို့ လိုပါတယ်။ Card တစ်ခုချင်းစီအတွက် data ကို သီးခြား fetch လုပ်လို့ ရပေမယ့် card တွေ load ဖြစ်လာတဲ့အခါ တစ်ခုချင်း _ဖျတ်ခနဲ ပေါ်လာတဲ့ (popping)_ ပုံစံ ဖြစ်သွားနိုင်ပြီး ဒါက user အတွက် အမြင်ပိုင်းမှာ အဆင်မပြေ ဖြစ်စေနိုင်ပါတယ်။

ဒီတော့ ဒီပြဿနာကို ဘယ်လိုဖြေရှင်းမလဲ။

_အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ ပုံစံမျိုး ပိုဖြစ်စေဖို့ wrapper component တစ်ခုသုံးပြီး card တွေကို အုပ်စုဖွဲ့နိုင်ပါတယ်။ ဆိုလိုတာက static ဖြစ်တဲ့ `<SideNav/>` ကို အရင်ဆုံး ပြသပြီး၊ အဲဒီနောက်မှ card တွေ စသည်ဖြင့် ပေါ်လာမှာ ဖြစ်ပါတယ်။

`page.tsx` ဖိုင်ထဲမှာ:

1. `<Card>` component တွေကို ဖျက်ပါ။
2. `fetchCardData()` function ကို ဖျက်ပါ။
3. `<CardWrapper />` လို့ခေါ်တဲ့ **wrapper** component အသစ်တစ်ခုကို import လုပ်ပါ။
4. `<CardsSkeleton />` လို့ခေါ်တဲ့ **skeleton** component အသစ်တစ်ခုကို import လုပ်ပါ။
5. `<CardWrapper />` ကို Suspense နဲ့ ခြုံပတ်ပါ။

/app/dashboard/(overview)/page.tsx

```
import CardWrapper from '@/app/ui/dashboard/cards';
// ...
import {
  RevenueChartSkeleton,
  LatestInvoicesSkeleton,
  CardsSkeleton,
} from '@/app/ui/skeletons';
 
export default async function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<CardsSkeleton />}>
          <CardWrapper />
        </Suspense>
      </div>
      // ...
    </main>
  );
}
```

ပြီးရင် `/app/ui/dashboard/cards.tsx` ဖိုင်ထဲကို သွားပြီး `fetchCardData()` function ကို import လုပ်ကာ `<CardWrapper/>` component ထဲမှာ ခေါ်သုံး (invoke) လိုက်ပါ။ ဒီ component ထဲမှာ လိုအပ်တဲ့ code တွေကို uncomment လုပ်ဖို့ သေချာစစ်ဆေးပါ။

/app/ui/dashboard/cards.tsx

```
// ...
import { fetchCardData } from '@/app/lib/data';
 
// ...
 
export default async function CardWrapper() {
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    <>
      <Card title="Collected" value={totalPaidInvoices} type="collected" />
      <Card title="Pending" value={totalPendingInvoices} type="pending" />
      <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
      <Card
        title="Total Customers"
        value={numberOfCustomers}
        type="customers"
      />
    </>
  );
}
```

Page ကို refresh လုပ်လိုက်ရင် card တွေအားလုံး တစ်ပြိုင်နက်တည်း load ဖြစ်လာတာကို မြင်ရပါလိမ့်မယ်။ Component အများကြီးကို တစ်ချိန်တည်းမှာ load ဖြစ်စေချင်တဲ့အခါ ဒီပုံစံကို အသုံးပြုနိုင်ပါတယ်။

## Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာ ဆုံးဖြတ်ခြင်း (Deciding where to place your Suspense boundaries)

Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာက အချက်အနည်းငယ်ပေါ်မှာ မူတည်ပါတယ်:

1. Page က stream ဖြစ်နေချိန်မှာ user ကို ဘယ်လိုအတွေ့အကြုံမျိုး ရစေချင်သလဲ။
2. ဘယ်အကြောင်းအရာကို ဦးစားပေး ပြသချင်သလဲ။
3. Component တွေက data fetching အပေါ် မှီခိုနေသလား။

Dashboard page ကို ပြန်ကြည့်လိုက်ပါ၊ မတူညီအောင် လုပ်ခဲ့ချင်တာမျိုး ရှိသလား။

စိတ်မပူပါနဲ့။ တစ်ခုတည်းသော အဖြေမှန်ရယ်လို့ မရှိပါဘူး။

- `loading.tsx` နဲ့ လုပ်ခဲ့သလို **page တစ်ခုလုံး**ကို stream လုပ်နိုင်ပါတယ်... ဒါပေမယ့် component တွေထဲက တစ်ခုမှာ နှေးကွေးတဲ့ data fetch ရှိနေရင် load ကြာချိန် ပိုရှည်သွားစေနိုင်ပါတယ်။
- **Component တိုင်း**ကို တစ်ခုချင်းစီ သီးခြား stream လုပ်နိုင်ပါတယ်... ဒါပေမယ့် အဆင်သင့်ဖြစ်လာတာနဲ့အမျှ UI တွေက screen ပေါ်ကို _ဖျတ်ခနဲ ပေါ်လာတာ (popping)_ မျိုး ဖြစ်စေနိုင်ပါတယ်။
- **Page section တွေ**ကို streaming လုပ်ခြင်းအားဖြင့် _အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ ပုံစံမျိုးလည်း ဖန်တီးနိုင်ပါတယ်။ ဒါပေမယ့် wrapper component တွေ ဖန်တီးပေးဖို့တော့ လိုပါလိမ့်မယ်။

Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာက application အပေါ် မူတည်ပြီး ကွဲပြားပါလိမ့်မယ်။ ယေဘုယျအားဖြင့် data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ထားပြီး အဲဒီ component တွေကို Suspense နဲ့ ခြုံပတ်ထားတာက အလေ့အကျင့်ကောင်းတစ်ခု ဖြစ်ပါတယ်။ ဒါပေမယ့် application ရဲ့ လိုအပ်ချက်အရ section တွေ ဒါမှမဟုတ် page တစ်ခုလုံးကို streaming လုပ်တာကလည်း မှားယွင်းတာမျိုး မရှိပါဘူး။

Suspense နဲ့ စမ်းသပ်ကြည့်ပြီး ဘယ်ဟာက အကောင်းဆုံး အလုပ်ဖြစ်သလဲဆိုတာ ရှာဖွေဖို့ မကြောက်ပါနဲ့၊ ဒါဟာ ပိုမိုနှစ်လိုဖွယ်ကောင်းတဲ့ အသုံးပြုသူအတွေ့အကြုံတွေ ဖန်တီးပေးနိုင်တဲ့ အစွမ်းထက် API တစ်ခု ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ယေဘုယျအားဖြင့် Suspense နဲ့ data fetching ကို တွဲဖက်အသုံးပြုတဲ့အခါ ဘယ်အရာကို အလေ့အကျင့်ကောင်းအဖြစ် သတ်မှတ်သလဲ။

A

Data fetch လုပ်တာတွေကို parent component ဆီ အပေါ်တင်ရွှေ့ခြင်း

B

Data fetching အတွက် Suspense သုံးတာကို ရှောင်ကြဉ်ခြင်း

C

Data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ခြင်း

D

Error boundary တွေအတွက်သာ Suspense ကို အသုံးပြုခြင်း

## ရှေ့ဆက်လေ့လာမယ့် အကြောင်းအရာ (Looking ahead)

Streaming နဲ့ Server Components တွေက data fetching နဲ့ loading state တွေကို ကိုင်တွယ်ဖြေရှင်းဖို့ နည်းလမ်းသစ်တွေ ပေးစွမ်းပြီး အဆုံးစွန်မှာတော့ တကယ်သုံးစွဲမယ့် အသုံးပြုသူအတွေ့အကြုံကို ပိုမိုကောင်းမွန်စေဖို့ ရည်ရွယ်ပါတယ်။

နောက်အခန်းမှာ Next.js API တွေကို သုံးပြီး dashboard application ထဲမှာ search နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လိုထည့်သွင်းမလဲဆိုတာ လေ့လာရပါမယ်။
